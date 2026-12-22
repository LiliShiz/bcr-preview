/*! three.js r187 (c) 2010-2026 three.js authors, MIT License. BC-RISE v3d scene. */
(()=>{var Vr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},af=0,Au=1,lf=2;var oo=1,cf=2,ea=3,Wr=0,Zi=1,Xi=2,qi=0,na=1,Xr=2,Cu=3,Ru=4,kc=5;var Ns=100,hf=101,uf=102,df=103,ff=104,ao=200,pf=201,mf=202,gf=203,Pu=204,Iu=205,tl=206,xf=207,el=208,_f=209,vf=210,yf=211,Mf=212,Sf=213,bf=214,cc=0,hc=1,uc=2,Oo=3,dc=4,fc=5,pc=6,mc=7,Du=0,wf=1,Ef=2,rr=0,nl=1,il=2,sl=3,lo=4,rl=5,ol=6,al=7;var Lu=300,co=301,ia=302,Gc=303,Vc=304,Ds=1e3,ir=1001,gc=1002,Ai=1003,Tf=1004;var ll=1005;var hs=1006,Hc=1007;var Tr=1008;var ns=1009,Nu=1010,Uu=1011,sa=1012,Wc=1013,Js=1014,Us=1015,yi=1016,Xc=1017,qc=1018,Ar=1020,Fu=35902,Ou=35899,Bu=1021,zu=1022,ws=1023,Mr=1026,$s=1027,Yc=1028,Zc=1029,qr=1030,Kc=1031;var Jc=1033,cl=33776,hl=33777,ul=33778,dl=33779,$c=35840,jc=35841,Qc=35842,th=35843,eh=36196,nh=37492,ih=37496,sh=37488,rh=37489,fl=37490,oh=37491,ah=37808,lh=37809,ch=37810,hh=37811,uh=37812,dh=37813,fh=37814,ph=37815,mh=37816,gh=37817,xh=37818,_h=37819,vh=37820,yh=37821,Mh=36492,Sh=36494,bh=36495,wh=36283,Eh=36284,pl=36285,Th=36286;var Pa=2300,xc=2301,ac=2302,_u=2303,vu=2400,yu=2401,Mu=2402;var Af=3200;var ml=0,Cf=1,Cr="",ls="srgb",Ia="srgb-linear",Da="linear",Xn="srgb";var lc=7680;var Rf=519,Pf=512,If=513,Df=514,ku=515,Lf=516,Nf=517,Gu=518,Vu=519,Hu=35044,gl=35048;var Wu="300 es",Is=2e3,Bo=2001;function Hp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function La(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=La("canvas");return i.style.display="block",i}var Ed={},zo=null;function Na(...i){let t="THREE."+i.shift();zo?zo("log",t,...i):console.log(t,...i)}function Ff(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=Ff(i);let t="THREE."+i.shift();if(zo)zo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function tn(...i){i=Ff(i);let t="THREE."+i.shift();if(zo)zo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Aa(...i){let t=i.join(" ");t in Ed||(Ed[t]=!0,Ge(...i))}function Of(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bf={[cc]:cc,[uc]:pc,[dc]:dc,[Oo]:fc,[hc]:hc,[pc]:uc,[mc]:mc,[fc]:Oo},Zs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ji=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,Ca=Math.PI/180,ko=180/Math.PI;function Yr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ji[i&255]+Ji[i>>8&255]+Ji[i>>16&255]+Ji[i>>24&255]+"-"+Ji[t&255]+Ji[t>>8&255]+"-"+Ji[t>>16&15|64]+Ji[t>>24&255]+"-"+Ji[e&63|128]+Ji[e>>8&255]+"-"+Ji[e>>16&255]+Ji[e>>24&255]+Ji[n&255]+Ji[n>>8&255]+Ji[n>>16&255]+Ji[n>>24&255]).toLowerCase()}function wn(i,t,e){return Math.max(t,Math.min(e,i))}function Xu(i,t){return(i%t+t)%t}function Xp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function qp(i,t,e){return i!==t?(e-i)/(t-i):0}function Ra(i,t,e){return(1-e)*i+e*t}function Yp(i,t,e,n){return Ra(i,t,1-Math.exp(-e*n))}function Zp(i,t=1){return t-Math.abs(Xu(i,t*2)-t)}function Kp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $p(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jp(i,t){return i+Math.random()*(t-i)}function Qp(i){return i*(.5-Math.random())}function tm(i){i!==void 0&&(Td=i);let t=Td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function em(i){return i*Ca}function nm(i){return i*ko}function im(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function sm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),p=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*p,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*p,a*l);break;case"ZXZ":i.set(c*p,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*h,a*l);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yu(i,t){if(t.constructor===Float32Array)return i;let e=Ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Zu(i,t){if(t.constructor===Float32Array)return i;let e=Ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ui={DEG2RAD:Ca,RAD2DEG:ko,generateUUID:Yr,clamp:wn,euclideanModulo:Xu,mapLinear:Xp,inverseLerp:qp,lerp:Ra,damp:Yp,pingpong:Zp,smoothstep:Kp,smootherstep:Jp,randInt:$p,randFloat:jp,randFloatSpread:Qp,seededRandom:tm,degToRad:em,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:qu,setQuaternionFromProperEuler:rm,normalize:Zu,denormalize:Yu},td=class td{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=wn(this.x,t.x,e.x),this.y=wn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=wn(this.x,t,e),this.y=wn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};td.prototype.isVector2=!0;var ie=td,Ci=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],d=r[o+1],x=r[o+2],y=r[o+3];if(p!==y||c!==u||l!==d||h!==x){let f=c*u+l*d+h*x+p*y;f<0&&(u=-u,d=-d,x=-x,y=-y,f=-f);let m=1-a;if(f<.9995){let M=Math.acos(f),T=Math.sin(M);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T,c=c*m+u*a,l=l*m+d*a,h=h*m+x*a,p=p*m+y*a}else{c=c*m+u*a,l=l*m+d*a,h=h*m+x*a,p=p*m+y*a;let M=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=M,l*=M,h*=M,p*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*p+c*d-l*u,t[e+1]=c*x+h*u+l*p-a*d,t[e+2]=l*x+h*d+a*u-c*p,t[e+3]=h*x-a*p-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),u=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*h*p+l*d*x,this._y=l*d*p-u*h*x,this._z=l*h*x+u*d*p,this._w=l*h*p-u*d*x;break;case"YXZ":this._x=u*h*p+l*d*x,this._y=l*d*p-u*h*x,this._z=l*h*x-u*d*p,this._w=l*h*p+u*d*x;break;case"ZXY":this._x=u*h*p-l*d*x,this._y=l*d*p+u*h*x,this._z=l*h*x+u*d*p,this._w=l*h*p-u*d*x;break;case"ZYX":this._x=u*h*p-l*d*x,this._y=l*d*p+u*h*x,this._z=l*h*x-u*d*p,this._w=l*h*p+u*d*x;break;case"YZX":this._x=u*h*p+l*d*x,this._y=l*d*p+u*h*x,this._z=l*h*x-u*d*p,this._w=l*h*p-u*d*x;break;case"XZY":this._x=u*h*p-l*d*x,this._y=l*d*p-u*h*x,this._z=l*h*x+u*d*p,this._w=l*h*p+u*d*x;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],u=n+a+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ed=class ed{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=wn(this.x,t.x,e.x),this.y=wn(this.y,t.y,e.y),this.z=wn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=wn(this.x,t,e),this.y=wn(this.y,t,e),this.z=wn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yh.copy(this).projectOnVector(t),this.sub(Yh)}reflect(t){return this.sub(Yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ed.prototype.isVector3=!0;var C=ed,Yh=new C,Ad=new Ci,nd=class nd{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],d=n[5],x=n[8],y=s[0],f=s[3],m=s[6],M=s[1],T=s[4],_=s[7],R=s[2],P=s[5],g=s[8];return r[0]=o*y+a*M+c*R,r[3]=o*f+a*T+c*P,r[6]=o*m+a*_+c*g,r[1]=l*y+h*M+p*R,r[4]=l*f+h*T+p*P,r[7]=l*m+h*_+p*g,r[2]=u*y+d*M+x*R,r[5]=u*f+d*T+x*P,r[8]=u*m+d*_+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,u=a*c-h*r,d=l*r-o*c,x=e*p+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=p*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Aa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zh.makeScale(t,e)),this}rotate(t){return Aa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zh.makeRotation(-t)),this}translate(t,e){return Aa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};nd.prototype.isMatrix3=!0;var un=nd,Zh=new un,Cd=new un().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new un().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){let i={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xn&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xn&&(s.r=Fo(s.r),s.g=Fo(s.g),s.b=Fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cr?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ia]:{primaries:t,whitePoint:n,transfer:Da,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ls},outputColorSpaceConfig:{drawingBufferColorSpace:ls}},[ls]:{primaries:t,whitePoint:n,transfer:Xn,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ls}}}),i}var An=om();function yr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _o,_c=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_o===void 0&&(_o=La("canvas")),_o.width=t.width,_o.height=t.height;let s=_o.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_o}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=La("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yr(e[n]/255)*255):e[n]=yr(e[n]);return{data:e,width:t.width,height:t.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},am=0,Go=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kh(s[o].image)):r.push(Kh(s[o]))}else r=Kh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Kh(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?_c.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var lm=0,Jh=new C,us=class i extends Zs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ir,s=ir,r=hs,o=Tr,a=ws,c=ns,l=i.DEFAULT_ANISOTROPY,h=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Yr(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new un,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jh).x}get height(){return this.source.getSize(Jh).y}get depth(){return this.source.getSize(Jh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ds:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ds:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};us.DEFAULT_IMAGE=null;us.DEFAULT_MAPPING=Lu;us.DEFAULT_ANISOTROPY=1;var id=class id{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],u=c[1],d=c[5],x=c[9],y=c[2],f=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-y)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+y)<.1&&Math.abs(x+f)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,_=(d+1)/2,R=(m+1)/2,P=(h+u)/4,g=(p+y)/4,v=(x+f)/4;return T>_&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=P/n,r=g/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=P/s,r=v/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=v/r),this.set(n,s,r,e),this}let M=Math.sqrt((f-x)*(f-x)+(p-y)*(p-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(f-x)/M,this.y=(p-y)/M,this.z=(u-h)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=wn(this.x,t.x,e.x),this.y=wn(this.y,t.y,e.y),this.z=wn(this.z,t.z,e.z),this.w=wn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=wn(this.x,t,e),this.y=wn(this.y,t,e),this.z=wn(this.z,t,e),this.w=wn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};id.prototype.isVector4=!0;var fi=id,vc=class extends Zs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hs,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fi(0,0,t,e),this.scissorTest=!1,this.viewport=new fi(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new us({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hs,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Go(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends vc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ua=class extends us{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends us{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zc=class zc{constructor(t,e,n,s,r,o,a,c,l,h,p,u,d,x,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,u,d,x,y,f)}set(t,e,n,s,r,o,a,c,l,h,p,u,d,x,y,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=p,m[14]=u,m[3]=d,m[7]=x,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vo.setFromMatrixColumn(t,0).length(),r=1/vo.setFromMatrixColumn(t,1).length(),o=1/vo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*p,x=a*h,y=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=d+x*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*p,x=l*h,y=l*p;e[0]=u+y*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=y+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*p,x=l*h,y=l*p;e[0]=u-y*a,e[4]=-o*p,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*p,x=a*h,y=a*p;e[0]=c*h,e[4]=x*l-d,e[8]=u*l+y,e[1]=c*p,e[5]=y*l+u,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=y-u*p,e[8]=x*p+d,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*p+x,e[10]=u-y*p}else if(t.order==="XZY"){let u=o*c,d=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=u*p+y,e[5]=o*h,e[9]=d*p-x,e[2]=x*p-d,e[6]=a*h,e[10]=y*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,hm)}lookAt(t,e,n){let s=this.elements;return ys.subVectors(t,e),ys.lengthSq()===0&&(ys.z=1),ys.normalize(),Ir.crossVectors(n,ys),Ir.lengthSq()===0&&(Math.abs(n.z)===1?ys.x+=1e-4:ys.z+=1e-4,ys.normalize(),Ir.crossVectors(n,ys)),Ir.normalize(),Ll.crossVectors(ys,Ir),s[0]=Ir.x,s[4]=Ll.x,s[8]=ys.x,s[1]=Ir.y,s[5]=Ll.y,s[9]=ys.y,s[2]=Ir.z,s[6]=Ll.z,s[10]=ys.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],d=n[13],x=n[2],y=n[6],f=n[10],m=n[14],M=n[3],T=n[7],_=n[11],R=n[15],P=s[0],g=s[4],v=s[8],F=s[12],w=s[1],B=s[5],k=s[9],Q=s[13],U=s[2],et=s[6],lt=s[10],V=s[14],ct=s[3],q=s[7],j=s[11],it=s[15];return r[0]=o*P+a*w+c*U+l*ct,r[4]=o*g+a*B+c*et+l*q,r[8]=o*v+a*k+c*lt+l*j,r[12]=o*F+a*Q+c*V+l*it,r[1]=h*P+p*w+u*U+d*ct,r[5]=h*g+p*B+u*et+d*q,r[9]=h*v+p*k+u*lt+d*j,r[13]=h*F+p*Q+u*V+d*it,r[2]=x*P+y*w+f*U+m*ct,r[6]=x*g+y*B+f*et+m*q,r[10]=x*v+y*k+f*lt+m*j,r[14]=x*F+y*Q+f*V+m*it,r[3]=M*P+T*w+_*U+R*ct,r[7]=M*g+T*B+_*et+R*q,r[11]=M*v+T*k+_*lt+R*j,r[15]=M*F+T*Q+_*V+R*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],u=t[10],d=t[14],x=t[3],y=t[7],f=t[11],m=t[15],M=c*d-l*u,T=a*d-l*p,_=a*u-c*p,R=o*d-l*h,P=o*u-c*h,g=o*p-a*h;return e*(y*M-f*T+m*_)-n*(x*M-f*R+m*P)+s*(x*T-y*R+m*g)-r*(x*_-y*P+f*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],u=t[10],d=t[11],x=t[12],y=t[13],f=t[14],m=t[15],M=e*a-n*o,T=e*c-s*o,_=e*l-r*o,R=n*c-s*a,P=n*l-r*a,g=s*l-r*c,v=h*y-p*x,F=h*f-u*x,w=h*m-d*x,B=p*f-u*y,k=p*m-d*y,Q=u*m-d*f,U=M*Q-T*k+_*B+R*w-P*F+g*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let et=1/U;return t[0]=(a*Q-c*k+l*B)*et,t[1]=(s*k-n*Q-r*B)*et,t[2]=(y*g-f*P+m*R)*et,t[3]=(u*P-p*g-d*R)*et,t[4]=(c*w-o*Q-l*F)*et,t[5]=(e*Q-s*w+r*F)*et,t[6]=(f*_-x*g-m*T)*et,t[7]=(h*g-u*_+d*T)*et,t[8]=(o*k-a*w+l*v)*et,t[9]=(n*w-e*k-r*v)*et,t[10]=(x*P-y*_+m*M)*et,t[11]=(p*_-h*P-d*M)*et,t[12]=(a*F-o*B-c*v)*et,t[13]=(e*B-n*F+s*v)*et,t[14]=(y*T-x*R-f*M)*et,t[15]=(h*R-p*T+u*M)*et,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,u=r*l,d=r*h,x=r*p,y=o*h,f=o*p,m=a*p,M=c*l,T=c*h,_=c*p,R=n.x,P=n.y,g=n.z;return s[0]=(1-(y+m))*R,s[1]=(d+_)*R,s[2]=(x-T)*R,s[3]=0,s[4]=(d-_)*P,s[5]=(1-(u+m))*P,s[6]=(f+M)*P,s[7]=0,s[8]=(x+T)*g,s[9]=(f-M)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=vo.set(s[0],s[1],s[2]).length(),a=vo.set(s[4],s[5],s[6]).length(),c=vo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xs.copy(this);let l=1/o,h=1/a,p=1/c;return Xs.elements[0]*=l,Xs.elements[1]*=l,Xs.elements[2]*=l,Xs.elements[4]*=h,Xs.elements[5]*=h,Xs.elements[6]*=h,Xs.elements[8]*=p,Xs.elements[9]*=p,Xs.elements[10]*=p,e.setFromRotationMatrix(Xs),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Is,c=!1){let l=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),x,y;if(c)x=r/(o-r),y=o*r/(o-r);else if(a===Is)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Bo)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Is,c=!1){let l=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),x,y;if(c)x=1/(o-r),y=o/(o-r);else if(a===Is)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===Bo)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zc.prototype.isMatrix4=!0;var en=zc,vo=new C,Xs=new en,cm=new C(0,0,0),hm=new C(1,1,1),Ir=new C,Ll=new C,ys=new C,Pd=new en,Id=new Ci,Qi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(wn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(wn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Id.setFromEuler(this),this.setFromQuaternion(Id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},um=0,Dd=new C,yo=new Ci,pr=new en,Nl=new C,xa=new C,dm=new C,fm=new Ci,Ld=new C(1,0,0),Nd=new C(0,1,0),Ud=new C(0,0,1),Fd={type:"added"},pm={type:"removed"},Mo={type:"childadded",child:null},$h={type:"childremoved",child:null},ai=class i extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new Qi,n=new Ci,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new un}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yo.setFromAxisAngle(t,e),this.quaternion.multiply(yo),this}rotateOnWorldAxis(t,e){return yo.setFromAxisAngle(t,e),this.quaternion.premultiply(yo),this}rotateX(t){return this.rotateOnAxis(Ld,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(Ud,t)}translateOnAxis(t,e){return Dd.copy(t).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ld,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(Ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nl.copy(t):Nl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(xa,Nl,this.up):pr.lookAt(Nl,xa,this.up),this.quaternion.setFromRotationMatrix(pr),s&&(pr.extractRotation(s.matrixWorld),yo.setFromRotationMatrix(pr),this.quaternion.premultiply(yo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(tn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null):tn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),$h.child=t,this.dispatchEvent($h),$h.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pr.multiply(t.parent.matrixWorld)),t.applyMatrix4(pr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),u=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ai.DEFAULT_UP=new C(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},Vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,n),m=this._getHandJoint(l,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,x=.005;l.inputState.pinching&&u>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Ul={h:0,s:0,l:0};function jh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ls){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,An.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=An.workingColorSpace){return this.r=t,this.g=e,this.b=n,An.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=An.workingColorSpace){if(t=Xu(t,1),e=wn(e,0,1),n=wn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jh(o,r,t+1/3),this.g=jh(o,r,t),this.b=jh(o,r,t-1/3)}return An.colorSpaceToWorking(this,s),this}setStyle(t,e=ls){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ls){let n=zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}copyLinearToSRGB(t){return this.r=Fo(t.r),this.g=Fo(t.g),this.b=Fo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ls){return An.workingToColorSpace($i.copy(this),t),Math.round(wn($i.r*255,0,255))*65536+Math.round(wn($i.g*255,0,255))*256+Math.round(wn($i.b*255,0,255))}getHexString(t=ls){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=An.workingColorSpace){An.workingToColorSpace($i.copy(this),e);let n=$i.r,s=$i.g,r=$i.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=An.workingColorSpace){return An.workingToColorSpace($i.copy(this),e),t.r=$i.r,t.g=$i.g,t.b=$i.b,t}getStyle(t=ls){An.workingToColorSpace($i.copy(this),t);let e=$i.r,n=$i.g,s=$i.b;return t!==ls?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dr),this.setHSL(Dr.h+t,Dr.s+e,Dr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dr),t.getHSL(Ul);let n=Ra(Dr.h,Ul.h,e),s=Ra(Dr.s,Ul.s,e),r=Ra(Dr.l,Ul.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$i=new Ot;Ot.NAMES=zf;var Oa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ho=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qs=new C,mr=new C,Qh=new C,gr=new C,So=new C,bo=new C,Od=new C,tu=new C,eu=new C,nu=new C,iu=new fi,su=new fi,ru=new fi,vr=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qs.subVectors(t,e),s.cross(qs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qs.subVectors(s,e),mr.subVectors(n,e),Qh.subVectors(t,e);let o=qs.dot(qs),a=qs.dot(mr),c=qs.dot(Qh),l=mr.dot(mr),h=mr.dot(Qh),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(l*c-a*h)*u,x=(o*h-a*c)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,gr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gr.x),c.addScaledVector(o,gr.y),c.addScaledVector(a,gr.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(t,e),su.fromBufferAttribute(t,n),ru.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(iu,r.x),o.addScaledVector(su,r.y),o.addScaledVector(ru,r.z),o}static isFrontFacing(t,e,n,s){return qs.subVectors(n,e),mr.subVectors(t,e),qs.cross(mr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qs.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),qs.cross(mr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;So.subVectors(s,n),bo.subVectors(r,n),tu.subVectors(t,n);let c=So.dot(tu),l=bo.dot(tu);if(c<=0&&l<=0)return e.copy(n);eu.subVectors(t,s);let h=So.dot(eu),p=bo.dot(eu);if(h>=0&&p<=h)return e.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(So,o);nu.subVectors(t,r);let d=So.dot(nu),x=bo.dot(nu);if(x>=0&&d<=x)return e.copy(r);let y=d*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(bo,a);let f=h*x-d*p;if(f<=0&&p-h>=0&&d-x>=0)return Od.subVectors(r,s),a=(p-h)/(p-h+(d-x)),e.copy(s).addScaledVector(Od,a);let m=1/(f+y+u);return o=y*m,a=u*m,e.copy(n).addScaledVector(So,o).addScaledVector(bo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ss=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ys.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ys.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ys.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ys):Ys.fromBufferAttribute(r,o),Ys.applyMatrix4(t.matrixWorld),this.expandByPoint(Ys);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fl.copy(n.boundingBox)),Fl.applyMatrix4(t.matrixWorld),this.union(Fl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ys),Ys.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_a),Ol.subVectors(this.max,_a),wo.subVectors(t.a,_a),Eo.subVectors(t.b,_a),To.subVectors(t.c,_a),Lr.subVectors(Eo,wo),Nr.subVectors(To,Eo),Qr.subVectors(wo,To);let e=[0,-Lr.z,Lr.y,0,-Nr.z,Nr.y,0,-Qr.z,Qr.y,Lr.z,0,-Lr.x,Nr.z,0,-Nr.x,Qr.z,0,-Qr.x,-Lr.y,Lr.x,0,-Nr.y,Nr.x,0,-Qr.y,Qr.x,0];return!ou(e,wo,Eo,To,Ol)||(e=[1,0,0,0,1,0,0,0,1],!ou(e,wo,Eo,To,Ol))?!1:(Bl.crossVectors(Lr,Nr),e=[Bl.x,Bl.y,Bl.z],ou(e,wo,Eo,To,Ol))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ys).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ys).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xr=[new C,new C,new C,new C,new C,new C,new C,new C],Ys=new C,Fl=new Ss,wo=new C,Eo=new C,To=new C,Lr=new C,Nr=new C,Qr=new C,_a=new C,Ol=new C,Bl=new C,to=new C;function ou(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){to.fromArray(i,r);let a=s.x*Math.abs(to.x)+s.y*Math.abs(to.y)+s.z*Math.abs(to.z),c=t.dot(to),l=e.dot(to),h=n.dot(to);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Di=new C,zl=new ie,gm=0,gs=class extends Zs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hu,this.updateRanges=[],this.gpuType=Us,this.version=0,this._normalizationScale=t!==void 0?Ah(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zl.fromBufferAttribute(this,e),zl.applyMatrix3(t),this.setXY(e,zl.x,zl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Di.fromBufferAttribute(this,e),Di.applyMatrix3(t),this.setXYZ(e,Di.x,Di.y,Di.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Di.fromBufferAttribute(this,e),Di.applyMatrix4(t),this.setXYZ(e,Di.x,Di.y,Di.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Di.fromBufferAttribute(this,e),Di.applyNormalMatrix(t),this.setXYZ(e,Di.x,Di.y,Di.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Di.fromBufferAttribute(this,e),Di.transformDirection(t),this.setXYZ(e,Di.x,Di.y,Di.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zu(t,this.array)}};var Ba=class extends gs{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var za=class extends gs{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var rn=class extends gs{constructor(t,e,n){super(new Float32Array(t),e,n)}},xm=new Ss,va=new C,au=new C,sr=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;va.subVectors(t,this.center);let e=va.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(va,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(au.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(va.copy(t.center).add(au)),this.expandByPoint(va.copy(t.center).sub(au))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_m=0,Ps=new en,lu=new ai,Ao=new C,Ms=new Ss,ya=new Ss,Hi=new C,Zn=class i extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hp(t)?za:Ba)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new un().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ps.makeRotationFromQuaternion(t),this.applyMatrix4(Ps),this}rotateX(t){return Ps.makeRotationX(t),this.applyMatrix4(Ps),this}rotateY(t){return Ps.makeRotationY(t),this.applyMatrix4(Ps),this}rotateZ(t){return Ps.makeRotationZ(t),this.applyMatrix4(Ps),this}translate(t,e,n){return Ps.makeTranslation(t,e,n),this.applyMatrix4(Ps),this}scale(t,e,n){return Ps.makeScale(t,e,n),this.applyMatrix4(Ps),this}lookAt(t){return lu.lookAt(t),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ao).negate(),this.translate(Ao.x,Ao.y,Ao.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){tn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ms.setFromBufferAttribute(r),this.morphTargetsRelative?(Hi.addVectors(this.boundingBox.min,Ms.min),this.boundingBox.expandByPoint(Hi),Hi.addVectors(this.boundingBox.max,Ms.max),this.boundingBox.expandByPoint(Hi)):(this.boundingBox.expandByPoint(Ms.min),this.boundingBox.expandByPoint(Ms.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){tn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Ms.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(Hi.addVectors(Ms.min,ya.min),Ms.expandByPoint(Hi),Hi.addVectors(Ms.max,ya.max),Ms.expandByPoint(Hi)):(Ms.expandByPoint(ya.min),Ms.expandByPoint(ya.max))}Ms.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Hi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Hi.fromBufferAttribute(a,l),c&&(Ao.fromBufferAttribute(t,l),Hi.add(Ao)),s=Math.max(s,n.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){tn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gs(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new C,c[F]=new C;let h=new C,p=new C,u=new C,d=new ie,x=new ie,y=new ie,f=new C,m=new C;function M(F,w,B){l[F]=l[w]=l[B]=1,h.fromBufferAttribute(n,F),p.fromBufferAttribute(n,w),u.fromBufferAttribute(n,B),d.fromBufferAttribute(r,F),x.fromBufferAttribute(r,w),y.fromBufferAttribute(r,B),p.sub(h),u.sub(h),x.sub(d),y.sub(d);let k=1/(x.x*y.y-y.x*x.y);isFinite(k)&&(f.copy(p).multiplyScalar(y.y).addScaledVector(u,-x.y).multiplyScalar(k),m.copy(u).multiplyScalar(x.x).addScaledVector(p,-y.x).multiplyScalar(k),a[F].add(f),a[w].add(f),a[B].add(f),c[F].add(m),c[w].add(m),c[B].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,w=T.length;F<w;++F){let B=T[F],k=B.start,Q=B.count;for(let U=k,et=k+Q;U<et;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new C,R=new C,P=new C,g=new C;function v(F){P.fromBufferAttribute(s,F),g.copy(P);let w=a[F];_.copy(w),_.sub(P.multiplyScalar(P.dot(w))).normalize(),R.crossVectors(g,w);let k=R.dot(c[F])<0?-1:1;o.setXYZW(F,_.x,_.y,_.z,k)}for(let F=0,w=n.count;F<w;++F)l[F]&&v(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gs(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,p=new C;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),y=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,f),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,f),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Hi.fromBufferAttribute(t,e),Hi.normalize(),t.setXYZ(e,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,p=a.normalized,u=new l.constructor(c.length*h),d=0,x=0;for(let y=0,f=c.length;y<f;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let m=0;m<h;m++)u[x++]=l[d++]}return new gs(u,h,p)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let d=l[p];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ka=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hu,this.updateRanges=[],this.version=0,this.uuid=Yr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Yr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var as=new C,Wo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ah(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyMatrix4(t),this.setXYZ(e,as.x,as.y,as.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyNormalMatrix(t),this.setXYZ(e,as.x,as.y,as.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.transformDirection(t),this.setXYZ(e,as.x,as.y,as.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new gs(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zu(t,this.data.array)}},cu=new C,vm=new C,ym=new un,cs=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cu.subVectors(n,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ym.getNormalMatrix(t),s=this.coplanarPoint(cu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mm=0,Ls=class extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=na,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Iu,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lc,this.stencilZFail=lc,this.stencilZPass=lc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ge(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},io=class extends Ls{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Co,Ma=new C,Ro=new C,Po=new C,Io=new ie,Sa=new ie,kf=new en,kl=new C,ba=new C,Gl=new C,zd=new ie,hu=new ie,kd=new ie,Xo=class extends ai{constructor(t=new io){if(super(),this.isSprite=!0,this.type="Sprite",Co===void 0){Co=new Zn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ka(e,5);Co.setIndex([0,1,2,0,2,3]),Co.setAttribute("position",new Wo(n,3,0,!1)),Co.setAttribute("uv",new Wo(n,2,3,!1))}this.geometry=Co,this.material=t,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&tn('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ro.setFromMatrixScale(this.matrixWorld),kf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Po.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ro.multiplyScalar(-Po.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Vl(kl.set(-.5,-.5,0),Po,o,Ro,s,r),Vl(ba.set(.5,-.5,0),Po,o,Ro,s,r),Vl(Gl.set(.5,.5,0),Po,o,Ro,s,r),zd.set(0,0),hu.set(1,0),kd.set(1,1);let a=t.ray.intersectTriangle(kl,ba,Gl,!1,Ma);if(a===null&&(Vl(ba.set(-.5,.5,0),Po,o,Ro,s,r),hu.set(0,1),a=t.ray.intersectTriangle(kl,Gl,ba,!1,Ma),a===null))return;let c=t.ray.origin.distanceTo(Ma);c<t.near||c>t.far||e.push({distance:c,point:Ma.clone(),uv:vr.getInterpolation(Ma,kl,ba,Gl,zd,hu,kd,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Vl(i,t,e,n,s,r){Io.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sa.x=r*Io.x-s*Io.y,Sa.y=s*Io.x+r*Io.y):Sa.copy(Io),i.copy(t),i.x+=Sa.x,i.y+=Sa.y,i.applyMatrix4(kf)}var _r=new C,uu=new C,Hl=new C,Wl=new C,Fr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_r)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_r.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_r.copy(this.origin).addScaledVector(this.direction,e),_r.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uu.copy(t).add(e).multiplyScalar(.5),Hl.copy(e).sub(t).normalize(),Wl.copy(this.origin).sub(uu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Hl),a=Wl.dot(this.direction),c=-Wl.dot(Hl),l=Wl.lengthSq(),h=Math.abs(1-o*o),p,u,d,x;if(h>0)if(p=o*c-a,u=o*a-c,x=r*h,p>=0)if(u>=-x)if(u<=x){let y=1/h;p*=y,u*=y,d=p*(p+o*u+2*a)+u*(o*p+u+2*c)+l}else u=r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u<=-x?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l):u<=x?(p=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(uu).addScaledVector(Hl,u),d}intersectSphere(t,e){if(t.radius<0)return null;_r.subVectors(t.center,this.origin);let n=_r.dot(this.direction),s=_r.dot(_r)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_r)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,p=t.x-o.x,u=t.y-o.y,d=t.z-o.z,x=e.x-o.x,y=e.y-o.y,f=e.z-o.z,m=n.x-o.x,M=n.y-o.y,T=n.z-o.z,_=Math.abs(c),R=Math.abs(l),P=Math.abs(h),g,v,F,w,B,k,Q,U,et,lt,V,ct;if(_>=R&&_>=P?(F=c,k=p,et=x,ct=m,c>=0?(g=l,v=h,w=u,B=d,Q=y,U=f,lt=M,V=T):(g=h,v=l,w=d,B=u,Q=f,U=y,lt=T,V=M)):R>=P?(F=l,k=u,et=y,ct=M,l>=0?(g=h,v=c,w=d,B=p,Q=f,U=x,lt=T,V=m):(g=c,v=h,w=p,B=d,Q=x,U=f,lt=m,V=T)):(F=h,k=d,et=f,ct=T,h>=0?(g=c,v=l,w=p,B=u,Q=x,U=y,lt=m,V=M):(g=l,v=c,w=u,B=p,Q=y,U=x,lt=M,V=m)),F===0)return null;let q=g/F,j=v/F,it=1/F,Mt=w-q*k,te=B-j*k,tt=Q-q*et,rt=U-j*et,qt=lt-q*ct,ae=V-j*ct,St=qt*rt-ae*tt,xe=Mt*ae-te*qt,He=tt*te-rt*Mt;if(s){if(St<0||xe<0||He<0)return null}else if((St<0||xe<0||He<0)&&(St>0||xe>0||He>0))return null;let de=St+xe+He;if(de===0)return null;let We=it*(St*k+xe*et+He*ct);return(de>0?We<0:We>0)?null:this.at(We/de,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gd=new en,eo=new Fr,Xl=new sr,Vd=new C,ql=new C,Yl=new C,Zl=new C,du=new C,Kl=new C,Hd=new C,Jl=new C,ke=class extends ai{constructor(t=new Zn,e=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Kl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],p=r[c];h!==0&&(du.fromBufferAttribute(p,t),o?Kl.addScaledVector(du,h):Kl.addScaledVector(du.sub(e),h))}e.add(Kl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(r),eo.copy(t.ray).recast(t.near),!(Xl.containsPoint(eo.origin)===!1&&(eo.intersectSphere(Xl,Vd)===null||eo.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(Gd.copy(r).invert(),eo.copy(t.ray).applyMatrix4(Gd),!(n.boundingBox!==null&&eo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,eo)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let f=u[x],m=o[f.materialIndex],M=Math.max(f.start,d.start),T=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let _=M,R=T;_<R;_+=3){let P=a.getX(_),g=a.getX(_+1),v=a.getX(_+2);s=$l(this,m,t,n,l,h,p,P,g,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let f=x,m=y;f<m;f+=3){let M=a.getX(f),T=a.getX(f+1),_=a.getX(f+2);s=$l(this,o,t,n,l,h,p,M,T,_),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let f=u[x],m=o[f.materialIndex],M=Math.max(f.start,d.start),T=Math.min(c.count,Math.min(f.start+f.count,d.start+d.count));for(let _=M,R=T;_<R;_+=3){let P=_,g=_+1,v=_+2;s=$l(this,m,t,n,l,h,p,P,g,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let f=x,m=y;f<m;f+=3){let M=f,T=f+1,_=f+2;s=$l(this,o,t,n,l,h,p,M,T,_),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Sm(i,t,e,n,s,r,o,a){let c;if(t.side===Zi?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Wr,a),c===null)return null;Jl.copy(a),Jl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Jl);return l<e.near||l>e.far?null:{distance:l,point:Jl.clone(),object:i}}function $l(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ql),i.getVertexPosition(c,Yl),i.getVertexPosition(l,Zl);let h=Sm(i,t,e,n,ql,Yl,Zl,Hd);if(h){let p=new C;vr.getBarycoord(Hd,ql,Yl,Zl,p),s&&(h.uv=vr.getInterpolatedAttribute(s,a,c,l,p,new ie)),r&&(h.uv1=vr.getInterpolatedAttribute(r,a,c,l,p,new ie)),o&&(h.normal=vr.getInterpolatedAttribute(o,a,c,l,p,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new C,materialIndex:0};vr.getNormal(ql,Yl,Zl,u.normal),h.face=u,h.barycoord=p}return h}var Sr=class extends us{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ai,h=Ai,p,u){super(null,o,a,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qo=class extends gs{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Do=new en,Wd=new en,jl=[],Xd=new Ss,bm=new en,wa=new ke,Ea=new sr,Li=class extends ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Do),Xd.copy(t.boundingBox).applyMatrix4(Do),this.boundingBox.union(Xd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new sr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Do),Ea.copy(t.boundingSphere).applyMatrix4(Do),this.boundingSphere.union(Ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),t.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Do),Wd.multiplyMatrices(n,Do),wa.matrixWorld=Wd,wa.raycast(t,jl);for(let o=0,a=jl.length;o<a;o++){let c=jl[o];c.instanceId=r,c.object=this,e.push(c)}jl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sr(new Float32Array(s*this.count),s,this.count,Yc,Us));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},no=new sr,wm=new ie(.5,.5),Ql=new C,Or=class{constructor(t=new cs,e=new cs,n=new cs,s=new cs,r=new cs,o=new cs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Is,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],p=r[5],u=r[6],d=r[7],x=r[8],y=r[9],f=r[10],m=r[11],M=r[12],T=r[13],_=r[14],R=r[15];if(s[0].setComponents(l-o,d-h,m-x,R-M).normalize(),s[1].setComponents(l+o,d+h,m+x,R+M).normalize(),s[2].setComponents(l+a,d+p,m+y,R+T).normalize(),s[3].setComponents(l-a,d-p,m-y,R-T).normalize(),n)s[4].setComponents(c,u,f,_).normalize(),s[5].setComponents(l-c,d-u,m-f,R-_).normalize();else if(s[4].setComponents(l-c,d-u,m-f,R-_).normalize(),e===Is)s[5].setComponents(l+c,d+u,m+f,R+_).normalize();else if(e===Bo)s[5].setComponents(c,u,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),no.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),no.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(no)}intersectsSprite(t){no.center.set(0,0,0);let e=wm.distanceTo(t.center);return no.radius=.7071067811865476+e,no.applyMatrix4(t.matrixWorld),this.intersectsSphere(no)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ql.x=s.normal.x>0?t.max.x:t.min.x,Ql.y=s.normal.y>0?t.max.y:t.min.y,Ql.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qd=new en,Mc=class i{constructor(){this.coordinateSystem=Is,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Or),n[s].setFromProjectionMatrix(qd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Or),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Yo=class extends Ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sc=new C,bc=new C,Yd=new en,Ta=new Fr,tc=new sr,fu=new C,Zd=new C,Ga=class extends ai{constructor(t=new Zn,e=new Yo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Sc.fromBufferAttribute(e,s-1),bc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Sc.distanceTo(bc);t.setAttribute("lineDistance",new rn(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;Yd.copy(s).invert(),Ta.copy(t.ray).applyMatrix4(Yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let y=d,f=x-1;y<f;y+=l){let m=h.getX(y),M=h.getX(y+1),T=ec(this,t,Ta,c,m,M,y);T&&e.push(T)}if(this.isLineLoop){let y=h.getX(x-1),f=h.getX(d),m=ec(this,t,Ta,c,y,f,x-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=d,f=x-1;y<f;y+=l){let m=ec(this,t,Ta,c,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=ec(this,t,Ta,c,x-1,d,x-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ec(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Sc.fromBufferAttribute(a,s),bc.fromBufferAttribute(a,r),e.distanceSqToSegment(Sc,bc,fu,Zd)>n)return;fu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(fu);if(!(l<t.near||l>t.far))return{distance:l,point:Zd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var br=class extends Ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kd=new en,Su=new Fr,nc=new sr,ic=new C,Br=class extends ai{constructor(t=new Zn,e=new br){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(s),nc.radius+=r,t.ray.intersectsSphere(nc)===!1)return;Kd.copy(s).invert(),Su.copy(t.ray).applyMatrix4(Kd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,p=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=u,y=d;x<y;x++){let f=l.getX(x);ic.fromBufferAttribute(p,f),Jd(ic,f,c,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let x=u,y=d;x<y;x++)ic.fromBufferAttribute(p,x),Jd(ic,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jd(i,t,e,n,s,r,o){let a=Su.distanceSqToPoint(i);if(a<e){let c=new C;Su.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Va=class extends us{constructor(t=[],e=co,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wr=class extends us{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ks=class extends us{constructor(t,e,n=Js,s,r,o,a=Ai,c=Ai,l,h=Mr,p=1){if(h!==Mr&&h!==$s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ha=class extends Ks{constructor(t,e=Js,n=co,s,r,o=Ai,a=Ai,c,l=Mr){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wa=class extends us{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ne=class i extends Zn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],u=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(h,3)),this.setAttribute("uv",new rn(p,2));function x(y,f,m,M,T,_,R,P,g,v,F){let w=_/g,B=R/v,k=_/2,Q=R/2,U=P/2,et=g+1,lt=v+1,V=0,ct=0,q=new C;for(let j=0;j<lt;j++){let it=j*B-Q;for(let Mt=0;Mt<et;Mt++){let te=Mt*w-k;q[y]=te*M,q[f]=it*T,q[m]=U,l.push(q.x,q.y,q.z),q[y]=0,q[f]=0,q[m]=P>0?1:-1,h.push(q.x,q.y,q.z),p.push(Mt/g),p.push(1-j/v),V+=1}}for(let j=0;j<v;j++)for(let it=0;it<g;it++){let Mt=u+it+et*j,te=u+it+et*(j+1),tt=u+(it+1)+et*(j+1),rt=u+(it+1)+et*j;c.push(Mt,te,rt),c.push(te,tt,rt),ct+=6}a.addGroup(d,ct,F),d+=ct,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Zo=class i extends Zn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,p=Math.PI/2*t,u=e,d=2*p+u,x=n*2+r,y=s+1,f=new C,m=new C;for(let M=0;M<=x;M++){let T=0,_=0,R=0,P=0;if(M<=n){let F=M/n,w=F*Math.PI/2;_=-h-t*Math.cos(w),R=t*Math.sin(w),P=-t*Math.cos(w),T=F*p}else if(M<=n+r){let F=(M-n)/r;_=-h+F*e,R=t,P=0,T=p+F*u}else{let F=(M-n-r)/n,w=F*Math.PI/2;_=h+t*Math.sin(w),R=t*Math.cos(w),P=t*Math.sin(w),T=p+u+F*p}let g=Math.max(0,Math.min(1,T/d)),v=0;M===0?v=.5/s:M===x&&(v=-.5/s);for(let F=0;F<=s;F++){let w=F/s,B=w*Math.PI*2,k=Math.sin(B),Q=Math.cos(B);m.x=-R*Q,m.y=_,m.z=R*k,a.push(m.x,m.y,m.z),f.set(-R*Q,P,R*k),f.normalize(),c.push(f.x,f.y,f.z),l.push(w+v,g)}if(M>0){let F=(M-1)*y;for(let w=0;w<s;w++){let B=F+w,k=F+w+1,Q=M*y+w,U=M*y+w+1;o.push(B,k,Q),o.push(k,U,Q)}}}this.setIndex(o),this.setAttribute("position",new rn(a,3)),this.setAttribute("normal",new rn(c,3)),this.setAttribute("uv",new rn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xa=class i extends Zn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new C,h=new ie;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let d=n+p/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new rn(o,3)),this.setAttribute("normal",new rn(a,3)),this.setAttribute("uv",new rn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},On=class i extends Zn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],d=[],x=0,y=[],f=n/2,m=0;M(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new rn(p,3)),this.setAttribute("normal",new rn(u,3)),this.setAttribute("uv",new rn(d,2));function M(){let _=new C,R=new C,P=0,g=(e-t)/n;for(let v=0;v<=r;v++){let F=[],w=v/r,B=w*(e-t)+t;for(let k=0;k<=s;k++){let Q=k/s,U=Q*c+a,et=Math.sin(U),lt=Math.cos(U);R.x=B*et,R.y=-w*n+f,R.z=B*lt,p.push(R.x,R.y,R.z),_.set(et,g,lt).normalize(),u.push(_.x,_.y,_.z),d.push(Q,1-w),F.push(x++)}y.push(F)}for(let v=0;v<s;v++)for(let F=0;F<r;F++){let w=y[F][v],B=y[F+1][v],k=y[F+1][v+1],Q=y[F][v+1];(t>0||F!==0)&&(h.push(w,B,Q),P+=3),(e>0||F!==r-1)&&(h.push(B,k,Q),P+=3)}l.addGroup(m,P,0),m+=P}function T(_){let R=x,P=new ie,g=new C,v=0,F=_===!0?t:e,w=_===!0?1:-1;for(let k=1;k<=s;k++)p.push(0,f*w,0),u.push(0,w,0),d.push(.5,.5),x++;let B=x;for(let k=0;k<=s;k++){let U=k/s*c+a,et=Math.cos(U),lt=Math.sin(U);g.x=F*lt,g.y=f*w,g.z=F*et,p.push(g.x,g.y,g.z),u.push(0,w,0),P.x=et*.5+.5,P.y=lt*.5*w+.5,d.push(P.x,P.y),x++}for(let k=0;k<s;k++){let Q=R+k,U=B+k;_===!0?h.push(U,U+1,Q):h.push(U+1,U,Q),v+=3}l.addGroup(m,v,_===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},so=class i extends On{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wc=class i extends Zn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new rn(r,3)),this.setAttribute("normal",new rn(r.slice(),3)),this.setAttribute("uv",new rn(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new C,_=new C,R=new C;for(let P=0;P<e.length;P+=3)d(e[P+0],T),d(e[P+1],_),d(e[P+2],R),c(T,_,R,M)}function c(M,T,_,R){let P=R+1,g=[];for(let v=0;v<=P;v++){g[v]=[];let F=M.clone().lerp(_,v/P),w=T.clone().lerp(_,v/P),B=P-v;for(let k=0;k<=B;k++)k===0&&v===P?g[v][k]=F:g[v][k]=F.clone().lerp(w,k/B)}for(let v=0;v<P;v++)for(let F=0;F<2*(P-v)-1;F++){let w=Math.floor(F/2);F%2===0?(u(g[v][w+1]),u(g[v+1][w]),u(g[v][w])):(u(g[v][w+1]),u(g[v+1][w+1]),u(g[v+1][w]))}}function l(M){let T=new C;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(M),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function h(){let M=new C;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let _=f(M)/2/Math.PI+.5,R=m(M)/Math.PI+.5;o.push(_,1-R)}x(),p()}function p(){for(let M=0;M<o.length;M+=6){let T=o[M+0],_=o[M+2],R=o[M+4],P=Math.max(T,_,R),g=Math.min(T,_,R);P>.9&&g<.1&&(T<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,T){let _=M*3;T.x=t[_+0],T.y=t[_+1],T.z=t[_+2]}function x(){let M=new C,T=new C,_=new C,R=new C,P=new ie,g=new ie,v=new ie;for(let F=0,w=0;F<r.length;F+=9,w+=6){M.set(r[F+0],r[F+1],r[F+2]),T.set(r[F+3],r[F+4],r[F+5]),_.set(r[F+6],r[F+7],r[F+8]),P.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),v.set(o[w+4],o[w+5]),R.copy(M).add(T).add(_).divideScalar(3);let B=f(R);y(P,w+0,M,B),y(g,w+2,T,B),y(v,w+4,_,B)}}function y(M,T,_,R){R<0&&M.x===1&&(o[T]=M.x-1),_.x===0&&_.z===0&&(o[T]=R/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ec=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ie:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,s=[],r=[],o=[],a=new C,c=new en;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(wn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(wn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Ku(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,p){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+p)+(c-a)/p;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var $d=new C,jd=new C,pu=new Ku,mu=new Ku,gu=new Ku,Ko=class extends Ec{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(jd.subVectors(s[0],s[1]).add(s[0]),l=jd);let p=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($d.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$d),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(p),d),y=Math.pow(p.distanceToSquared(u),d),f=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),x<1e-4&&(x=y),f<1e-4&&(f=y),pu.initNonuniformCatmullRom(l.x,p.x,u.x,h.x,x,y,f),mu.initNonuniformCatmullRom(l.y,p.y,u.y,h.y,x,y,f),gu.initNonuniformCatmullRom(l.z,p.z,u.z,h.z,x,y,f)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(l.x,p.x,u.x,h.x,this.tension),mu.initCatmullRom(l.y,p.y,u.y,h.y,this.tension),gu.initCatmullRom(l.z,p.z,u.z,h.z,this.tension));return n.set(pu.calc(c),mu.calc(c),gu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Jo=class i extends wc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Wi=class i extends Zn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,u=e/c,d=[],x=[],y=[],f=[];for(let m=0;m<h;m++){let M=m*u-o;for(let T=0;T<l;T++){let _=T*p-r;x.push(_,-M,0),y.push(0,0,1),f.push(T/a),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let T=M+l*m,_=M+l*(m+1),R=M+1+l*(m+1),P=M+1+l*m;d.push(T,_,P),d.push(_,R,P)}this.setIndex(d),this.setAttribute("position",new rn(x,3)),this.setAttribute("normal",new rn(y,3)),this.setAttribute("uv",new rn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var es=class i extends Zn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new C,u=new C,d=[],x=[],y=[],f=[];for(let m=0;m<=n;m++){let M=[],T=m/n,_=o+T*a,R=t*Math.cos(_),P=Math.sqrt(t*t-R*R),g=0;m===0&&o===0?g=.5/e:m===n&&c===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let F=v/e,w=s+F*r;p.x=-P*Math.cos(w),p.y=R,p.z=P*Math.sin(w),x.push(p.x,p.y,p.z),u.copy(p).normalize(),y.push(u.x,u.y,u.z),f.push(F+g,1-T),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let T=h[m][M+1],_=h[m][M],R=h[m+1][M],P=h[m+1][M+1];(m!==0||o>0)&&d.push(T,_,P),(m!==n-1||c<Math.PI)&&d.push(_,R,P)}this.setIndex(d),this.setAttribute("position",new rn(x,3)),this.setAttribute("normal",new rn(y,3)),this.setAttribute("uv",new rn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ho(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qd(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function is(i){let t={};for(let e=0;e<i.length;e++){let n=ho(i[e]);for(let s in n)t[s]=n[s]}return t}function Qd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Em(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ju(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:An.workingColorSpace}var ds={clone:ho,merge:is},Tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tm,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ho(t.uniforms),this.uniformsGroups=Em(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fi().fromArray(s.value);break;case"m3":this.uniforms[n].value=new un().fromArray(s.value);break;case"m4":this.uniforms[n].value=new en().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$o=class extends li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ht=class extends Ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qa=class extends Ls{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Tc=class extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ac=class extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Lo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cc=class extends zr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yu:r=t,a=2*e-n;break;case Mu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yu:o=t,c=2*n-e;break;case Mu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),y=x*x,f=y*x,m=-u*f+2*u*y-u*x,M=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*x+1,T=(-1-d)*f+(1.5+d)*y+.5*x,_=d*f-d*y;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+M*o[l+R]+T*o[c+R]+_*o[p+R];return r}},Rc=class extends zr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*p+o[c+u]*h;return r}},Pc=class extends zr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ic=class extends zr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-e)/(s-e),y=1-x;for(let f=0;f!==a;++f)r[f]=o[l+f]*y+o[c+f]*x;return r}let u=a*2,d=t-1;for(let x=0;x!==a;++x){let y=o[l+x],f=o[c+x],m=d*u+x*2,M=p[m],T=p[m+1],_=t*u+x*2,R=h[_],P=h[_+1],g=Rm(n,e,M,R,s);r[x]=Gf(g,y,T,P,f)}return r}};function Gf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Cm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Gf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Cm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var bs=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lo(e,this.TimeBufferType),this.values=Lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lo(t.times,Array),values:Lo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),sc(t.settings)&&(n.settings={inTangents:Lo(t.settings.inTangents,Array),outTangents:Lo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ic(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case xc:e=this.InterpolantFactoryMethodLinear;break;case ac:e=this.InterpolantFactoryMethodSmooth;break;case _u:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return ac;case this.InterpolantFactoryMethodBezier:return _u}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;sc(this.settings)&&(tf(this.settings.inTangents,t),tf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;sc(this.settings)&&(ef(this.settings.inTangents,t),ef(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(tn("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tn("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){tn("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){tn("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Wp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){tn("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ac,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,u=p-n,d=p+n;for(let x=0;x!==n;++x){let y=e[p+x];if(y!==e[u+x]||y!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}bs.prototype.ValueTypeName="";bs.prototype.TimeBufferType=Float32Array;bs.prototype.ValueBufferType=Float32Array;bs.prototype.DefaultInterpolation=xc;var kr=class extends bs{constructor(t,e,n){super(t,e,n)}};kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Pa;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}};Dc.prototype.ValueTypeName="color";var Lc=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}};Lc.prototype.ValueTypeName="number";var Nc=class extends zr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ci.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ya=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends bs{constructor(t,e,n){super(t,e,n)}};Gr.prototype.ValueTypeName="string";Gr.prototype.ValueBufferType=Array;Gr.prototype.DefaultInterpolation=Pa;Gr.prototype.InterpolantFactoryMethodLinear=void 0;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}};Uc.prototype.ValueTypeName="vector";var Fc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let d=l[p],x=l[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vf=new Fc,Oc=class{constructor(t){this.manager=t!==void 0?t:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var jo=class extends ai{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Za=class extends jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xu=new en,nf=new C,sf=new C,Ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=ns,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new fi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(nf),sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){xu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Bo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(xu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rc=new C,oc=new Ci,nr=new C,Ja=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Is,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rc,oc,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,oc,nr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(rc,oc,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,oc,nr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ur=new C,rf=new ie,of=new ie,ji=class extends Ja{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ur.x,Ur.y).multiplyScalar(-t/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ur.x,Ur.y).multiplyScalar(-t/Ur.z)}getViewSize(t,e){return this.getViewBounds(t,rf,of),e.subVectors(of,rf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ca*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bu=class extends Ka{constructor(){super(new ji(90,1,.5,500)),this.isPointLightShadow=!0}},Qo=class extends jo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ro=class extends Ja{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wu=class extends Ka{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$a=class extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.target=new ai,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var No=-90,Uo=1,ta=class extends ai{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ji(No,Uo,t,e);s.layers=this.layers,this.add(s);let r=new ji(No,Uo,t,e);r.layers=this.layers,this.add(r);let o=new ji(No,Uo,t,e);o.layers=this.layers,this.add(o);let a=new ji(No,Uo,t,e);a.layers=this.layers,this.add(a);let c=new ji(No,Uo,t,e);c.layers=this.layers,this.add(c);let l=new ji(No,Uo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Is)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Bc=class extends ji{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ja=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Pm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Pm(){this._document.hidden===!1&&this.reset()}var $u="\\[\\]\\.:\\/",Im=new RegExp("["+$u+"]","g"),ju="[^"+$u+"]",Dm="[^"+$u.replace("\\.","")+"]",Lm=/((?:WC+[\/:])*)/.source.replace("WC",ju),Nm=/(WCOD+)?/.source.replace("WCOD",Dm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),Fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),Om=new RegExp("^"+Lm+Nm+Um+Fm+"$"),Bm=["material","materials","bones","map"],Eu=class{constructor(t,e,n){let s=n||hi.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},hi=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(t){let e=Om.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){tn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){tn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){tn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){tn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){tn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){tn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){tn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;tn("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){tn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){tn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hi.Composite=Eu;hi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hi.prototype.GetterByBindingType=[hi.prototype._getValue_direct,hi.prototype._getValue_array,hi.prototype._getValue_arrayElement,hi.prototype._getValue_toArray];hi.prototype.SetterByBindingTypeAndVersioning=[[hi.prototype._setValue_direct,hi.prototype._setValue_direct_setNeedsUpdate,hi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hi.prototype._setValue_array,hi.prototype._setValue_array_setNeedsUpdate,hi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hi.prototype._setValue_arrayElement,hi.prototype._setValue_arrayElement_setNeedsUpdate,hi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hi.prototype._setValue_fromArray,hi.prototype._setValue_fromArray_setNeedsUpdate,hi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jv=new Float32Array(1);var Er=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=wn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(wn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var sd=class sd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};sd.prototype.isMatrix2=!0;var Tu=sd;var Qa=class extends Zs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Qu(i,t,e,n){let s=zm(n);switch(e){case Bu:return i*t;case Yc:return i*t/s.components*s.byteLength;case Zc:return i*t/s.components*s.byteLength;case qr:return i*t*2/s.components*s.byteLength;case Kc:return i*t*2/s.components*s.byteLength;case zu:return i*t*3/s.components*s.byteLength;case ws:return i*t*4/s.components*s.byteLength;case Jc:return i*t*4/s.components*s.byteLength;case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:case th:return Math.max(i,16)*Math.max(t,8)/4;case $c:case Qc:return Math.max(i,8)*Math.max(t,8)/2;case eh:case nh:case sh:case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ih:case fl:case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mh:case Sh:case bh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wh:case Eh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pl:case Th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zm(i){switch(i){case ns:case Nu:return{byteLength:1,components:1};case sa:case Uu:case yi:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case Js:case Wc:case Us:return{byteLength:4,components:1};case Fu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,h);else{p.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<p.length;d++){let x=p[u],y=p[d];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++u,p[u]=y)}p.length=u+1;for(let d=0,x=p.length;d<x;d++){let y=p[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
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
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qm=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p0=`#define PI 3.141592653589793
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
} // validated`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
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
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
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
#endif`,V0=`uniform sampler2D dfgLUT;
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
}`,H0=`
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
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
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rg=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform float backgroundBlurriness;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,dx=`#define PHONG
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
}`,fx=`#define PHONG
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
}`,gx=`#define TOON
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
}`,xx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,bx=`uniform vec3 diffuse;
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
}`,En={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:Zm,alphatest_fragment:Km,alphatest_pars_fragment:Jm,aomap_fragment:$m,aomap_pars_fragment:jm,batching_pars_vertex:Qm,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:d0,color_vertex:f0,common:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:x0,emissivemap_fragment:_0,emissivemap_pars_fragment:v0,colorspace_fragment:y0,colorspace_pars_fragment:M0,envmap_fragment:S0,envmap_common_pars_fragment:b0,envmap_pars_fragment:w0,envmap_pars_vertex:E0,envmap_physical_pars_fragment:F0,envmap_vertex:T0,fog_vertex:A0,fog_pars_vertex:C0,fog_fragment:R0,fog_pars_fragment:P0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:D0,lights_lambert_fragment:L0,lights_lambert_pars_fragment:N0,lights_pars_begin:U0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:z0,lights_phong_pars_fragment:k0,lights_physical_fragment:G0,lights_physical_pars_fragment:V0,lights_fragment_begin:H0,lights_fragment_maps:W0,lights_fragment_end:X0,lightprobes_pars_fragment:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:K0,logdepthbuf_vertex:J0,map_fragment:$0,map_pars_fragment:j0,map_particle_fragment:Q0,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:dg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:_g,packing:vg,premultiplied_alpha_fragment:yg,project_vertex:Mg,dithering_fragment:Sg,dithering_pars_fragment:bg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Cg,shadowmask_pars_fragment:Rg,skinbase_vertex:Pg,skinning_pars_vertex:Ig,skinning_vertex:Dg,skinnormal_vertex:Lg,specularmap_fragment:Ng,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:zg,uv_pars_fragment:kg,uv_pars_vertex:Gg,uv_vertex:Vg,worldpos_vertex:Hg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:Zg,cube_frag:Kg,depth_vert:Jg,depth_frag:$g,distance_vert:jg,distance_frag:Qg,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ox,meshlambert_frag:ax,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:dx,meshphong_frag:fx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:_x,points_frag:vx,shadow_vert:yx,shadow_frag:Mx,sprite_vert:Sx,sprite_frag:bx},ce={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new un},alphaMap:{value:null},alphaMapTransform:{value:new un},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new un}},envmap:{envMap:{value:null},envMapRotation:{value:new un},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new un}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new un}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new un},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new un},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new un},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new un}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new un}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new un}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new un},alphaTest:{value:0},uvTransform:{value:new un}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new un},alphaMap:{value:null},alphaMapTransform:{value:new un},alphaTest:{value:0}}},ar={basic:{uniforms:is([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:En.meshbasic_vert,fragmentShader:En.meshbasic_frag},lambert:{uniforms:is([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:En.meshlambert_vert,fragmentShader:En.meshlambert_frag},phong:{uniforms:is([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:En.meshphong_vert,fragmentShader:En.meshphong_frag},standard:{uniforms:is([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:En.meshphysical_vert,fragmentShader:En.meshphysical_frag},toon:{uniforms:is([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ot(0)}}]),vertexShader:En.meshtoon_vert,fragmentShader:En.meshtoon_frag},matcap:{uniforms:is([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:En.meshmatcap_vert,fragmentShader:En.meshmatcap_frag},points:{uniforms:is([ce.points,ce.fog]),vertexShader:En.points_vert,fragmentShader:En.points_frag},dashed:{uniforms:is([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:En.linedashed_vert,fragmentShader:En.linedashed_frag},depth:{uniforms:is([ce.common,ce.displacementmap]),vertexShader:En.depth_vert,fragmentShader:En.depth_frag},normal:{uniforms:is([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:En.meshnormal_vert,fragmentShader:En.meshnormal_frag},sprite:{uniforms:is([ce.sprite,ce.fog]),vertexShader:En.sprite_vert,fragmentShader:En.sprite_frag},background:{uniforms:{uvTransform:{value:new un},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:En.background_vert,fragmentShader:En.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new un}},vertexShader:En.backgroundCube_vert,fragmentShader:En.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:En.cube_vert,fragmentShader:En.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:En.equirect_vert,fragmentShader:En.equirect_frag},distance:{uniforms:is([ce.common,ce.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:En.distance_vert,fragmentShader:En.distance_frag},shadow:{uniforms:is([ce.lights,ce.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:En.shadow_vert,fragmentShader:En.shadow_frag}};ar.physical={uniforms:is([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new un},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new un},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new un},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new un},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new un},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new un},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new un},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new un},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new un},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new un},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new un},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new un},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new un}}]),vertexShader:En.meshphysical_vert,fragmentShader:En.meshphysical_frag};var Ch={r:0,b:0,g:0},wx=new en,up=new un;up.set(-1,0,0,0,1,0,0,0,1);function Ex(i,t,e,n,s,r){let o=new Ot(0),a=s===!0?0:1,c,l,h=null,p=0,u=null;function d(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let _=M.backgroundBlurriness>0;T=t.get(T,_)}return T}function x(M){let T=!1,_=d(M);_===null?f(o,a):_&&_.isColor&&(f(_,1),T=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,T){let _=d(T);_&&_.isCubeTexture?(l===void 0&&(l=new ke(new Ne(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:ho(ar.backgroundCube.uniforms),vertexShader:ar.backgroundCube.vertexShader,fragmentShader:ar.backgroundCube.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,P,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(up),l.material.toneMapped=An.getTransfer(_.colorSpace)!==Xn,(h!==_||p!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,p=_.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ke(new Wi(2,2),new li({name:"BackgroundMaterial",uniforms:ho(ar.background.uniforms),vertexShader:ar.background.vertexShader,fragmentShader:ar.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=An.getTransfer(_.colorSpace)!==Xn,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||p!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,p=_.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,T){M.getRGB(Ch,Ju(i)),e.buffers.color.setClear(Ch.r,Ch.g,Ch.b,T,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),a=T,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,f(o,a)},render:x,addToRenderList:y,dispose:m}}function Tx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(B,k,Q,U,et){let lt=!1,V=p(B,U,Q,k);r!==V&&(r=V,l(r.object)),lt=d(B,U,Q,et),lt&&x(B,U,Q,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(lt||o)&&(o=!1,_(B,k,Q,U),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function p(B,k,Q,U){let et=U.wireframe===!0,lt=n[k.id];lt===void 0&&(lt={},n[k.id]=lt);let V=B.isInstancedMesh===!0?B.id:0,ct=lt[V];ct===void 0&&(ct={},lt[V]=ct);let q=ct[Q.id];q===void 0&&(q={},ct[Q.id]=q);let j=q[et];return j===void 0&&(j=u(c()),q[et]=j),j}function u(B){let k=[],Q=[],U=[];for(let et=0;et<e;et++)k[et]=0,Q[et]=0,U[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:Q,attributeDivisors:U,object:B,attributes:{},index:null}}function d(B,k,Q,U){let et=r.attributes,lt=k.attributes,V=0,ct=Q.getAttributes();for(let q in ct)if(ct[q].location>=0){let it=et[q],Mt=lt[q];if(Mt===void 0&&(q==="instanceMatrix"&&B.instanceMatrix&&(Mt=B.instanceMatrix),q==="instanceColor"&&B.instanceColor&&(Mt=B.instanceColor)),it===void 0||it.attribute!==Mt||Mt&&it.data!==Mt.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function x(B,k,Q,U){let et={},lt=k.attributes,V=0,ct=Q.getAttributes();for(let q in ct)if(ct[q].location>=0){let it=lt[q];it===void 0&&(q==="instanceMatrix"&&B.instanceMatrix&&(it=B.instanceMatrix),q==="instanceColor"&&B.instanceColor&&(it=B.instanceColor));let Mt={};Mt.attribute=it,it&&it.data&&(Mt.data=it.data),et[q]=Mt,V++}r.attributes=et,r.attributesNum=V,r.index=U}function y(){let B=r.newAttributes;for(let k=0,Q=B.length;k<Q;k++)B[k]=0}function f(B){m(B,0)}function m(B,k){let Q=r.newAttributes,U=r.enabledAttributes,et=r.attributeDivisors;Q[B]=1,U[B]===0&&(i.enableVertexAttribArray(B),U[B]=1),et[B]!==k&&(i.vertexAttribDivisor(B,k),et[B]=k)}function M(){let B=r.newAttributes,k=r.enabledAttributes;for(let Q=0,U=k.length;Q<U;Q++)k[Q]!==B[Q]&&(i.disableVertexAttribArray(Q),k[Q]=0)}function T(B,k,Q,U,et,lt,V){V===!0?i.vertexAttribIPointer(B,k,Q,et,lt):i.vertexAttribPointer(B,k,Q,U,et,lt)}function _(B,k,Q,U){y();let et=U.attributes,lt=Q.getAttributes(),V=k.defaultAttributeValues;for(let ct in lt){let q=lt[ct];if(q.location>=0){let j=et[ct];if(j===void 0&&(ct==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),ct==="instanceColor"&&B.instanceColor&&(j=B.instanceColor)),j!==void 0){let it=j.normalized,Mt=j.itemSize,te=t.get(j);if(te===void 0)continue;let tt=te.buffer,rt=te.type,qt=te.bytesPerElement,ae=rt===i.INT||rt===i.UNSIGNED_INT||j.gpuType===Wc;if(j.isInterleavedBufferAttribute){let St=j.data,xe=St.isInterleavedBuffer===!0?St.stride:St.itemSize,He=j.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)m(q.location+de,St.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let de=0;de<q.locationSize;de++)f(q.location+de);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let de=0;de<q.locationSize;de++)T(q.location+de,Mt/q.locationSize,rt,it,xe*qt,(He+Mt/q.locationSize*de)*qt,ae)}else{if(j.isInstancedBufferAttribute){for(let St=0;St<q.locationSize;St++)m(q.location+St,j.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let St=0;St<q.locationSize;St++)f(q.location+St);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let St=0;St<q.locationSize;St++)T(q.location+St,Mt/q.locationSize,rt,it,Mt*qt,Mt/q.locationSize*St*qt,ae)}}else if(V!==void 0){let it=V[ct];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(q.location,it);break;case 3:i.vertexAttrib3fv(q.location,it);break;case 4:i.vertexAttrib4fv(q.location,it);break;default:i.vertexAttrib1fv(q.location,it)}}}}M()}function R(){F();for(let B in n){let k=n[B];for(let Q in k){let U=k[Q];for(let et in U){let lt=U[et];for(let V in lt)h(lt[V].object),delete lt[V];delete U[et]}}delete n[B]}}function P(B){if(n[B.id]===void 0)return;let k=n[B.id];for(let Q in k){let U=k[Q];for(let et in U){let lt=U[et];for(let V in lt)h(lt[V].object),delete lt[V];delete U[et]}}delete n[B.id]}function g(B){for(let k in n){let Q=n[k];for(let U in Q){let et=Q[U];if(et[B.id]===void 0)continue;let lt=et[B.id];for(let V in lt)h(lt[V].object),delete lt[V];delete et[B.id]}}}function v(B){for(let k in n){let Q=n[k],U=B.isInstancedMesh===!0?B.id:0,et=Q[U];if(et!==void 0){for(let lt in et){let V=et[lt];for(let ct in V)h(V[ct].object),delete V[ct];delete et[lt]}delete Q[U],Object.keys(Q).length===0&&delete n[k]}}}function F(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:P,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:f,disableUnusedAttributes:M}}function Ax(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Cx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ws&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let v=g===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ns&&g!==Us&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ge("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:_,maxSamples:R,samples:P}}function Rx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new cs,a=new un,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,d){let x=p.clippingPlanes,y=p.clipIntersection,f=p.clipShadows,m=i.get(p);if(!s||x===null||x.length===0||r&&!f)r?h(null):l();else{let M=r?0:n,T=M*4,_=m.clippingState||null;c.value=_,_=h(x,u,T,d);for(let R=0;R!==T;++R)_[R]=e[R];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,d,x){let y=p!==null?p.length:0,f=null;if(y!==0){if(f=c.value,x!==!0||f===null){let m=d+y*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let T=0,_=d;T!==y;++T,_+=4)o.copy(p[T]).applyMatrix4(M,a),o.normal.toArray(f,_),f[_+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var vl=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Va(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zi,blending:qi});r.uniforms.tEquirect.value=e;let o=new ke(s,r),a=e.minFilter;return e.minFilter===Tr&&(e.minFilter=hs),new ta(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Hf=256,Px=3,Ix=20,dp=256,fp=16,Dx=3,Lx=new C,Nx=new Ot,oa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ta(1,10,null),this._boxMesh=new ke(new Ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Lx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,x=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Nx));let f=new ta(n,s,h);return f.position.copy(a),f.update(c,t),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=x,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hf,qu(t))}_fromTexture(t,e){t.mapping===co||t.mapping===ia?this._setSize(t.image.length===0?Hf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wf(t,!1,!1),n=Math.log2(t)-Px;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===co||t.mapping===ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ux(),this._integrationMaterial=Fx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Dx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ox());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Wf(i,t,e){return new vl(i,{minFilter:Tr,generateMipmaps:t,type:yi,colorSpace:Ia,depthBuffer:e})}function yl(i,t,e){return new li({name:i,uniforms:t,vertexShader:En.cube_vert,fragmentShader:e,side:Zi,blending:qi,depthTest:!1,depthWrite:!1})}function Ux(){return yl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function Fx(){return yl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function Ox(){return yl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ix}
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
	`)}function Xf(){return yl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qf(){return yl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Gc||d===Vc)if(t.has(u)){let x=t.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new vl(x.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",l),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===Gc||d===Vc,y=d===co||d===ia;if(x||y){let f=e.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new oa(i)),f=x?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let M=u.image;return x&&M&&M.height>0||y&&M&&c(M)?(n===null&&(n=new oa(i)),f=x?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function a(u,d){return d===Gc?u.mapping=co:d===Vc&&(u.mapping=ia),u}function c(u){let d=0,x=6;for(let y=0;y<x;y++)u[y]!==void 0&&d++;return d===x}function l(u){let d=u.target;d.removeEventListener("dispose",l);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function zx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Aa("WebGLRenderer: "+n+" extension not supported."),s}}}function kx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(x){let y=x.attributes;for(let f in y)t.update(y[f],i.ARRAY_BUFFER)}function p(x){let y=x.index,f=x.attributes.position,m=0;if(f===void 0)return;let M=y!==null?y.array.length:f.array.length/3-1,T=f.count>=65535?za:Ba,_=new T(Math.ceil(M/3)*6,1),R=_.array;if(y!==null){let g=y.array;m=y.version;for(let v=0,F=0;v<M;v+=3){let w=g[v+0],B=g[v+1],k=g[v+2];R[F++]=w,R[F++]=B,R[F++]=B,R[F++]=k,R[F++]=k,R[F++]=w}}else{m=f.version;for(let g=0,v=0;g<M;g+=3){let F=g+0,w=g+1,B=g+2;R[v++]=F,R[v++]=w,R[v++]=w,R[v++]=B,R[v++]=B,R[v++]=F}}_.version=m;let P=r.get(x);P&&t.remove(P),r.set(x,_)}function u(x){let y=r.get(x);if(y){let f=x.index;f!==null&&y.version<f.version&&p(x)}else p(x);return r.get(x)}function d(){for(let x in s){let y=s[x].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function Gx(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*o),e.update(u,n,1)}function l(p,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,p*o,d),e.update(u,n,d))}function h(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,d);let y=0;for(let f=0;f<d;f++)y+=u[f];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Vx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:tn("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hx(i,t,e){let n=new WeakMap,s=new fi;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==p){let F=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;d===!0&&(T=1),x===!0&&(T=2),y===!0&&(T=3);let _=a.attributes.position.count*T,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let P=new Float32Array(_*R*4*p),g=new Ua(P,_,R,p);g.type=Us,g.needsUpdate=!0;let v=T*4;for(let w=0;w<p;w++){let B=f[w],k=m[w],Q=M[w],U=_*R*4*w;for(let et=0;et<B.count;et++){let lt=et*v;d===!0&&(s.fromBufferAttribute(B,et),P[U+lt+0]=s.x,P[U+lt+1]=s.y,P[U+lt+2]=s.z,P[U+lt+3]=0),x===!0&&(s.fromBufferAttribute(k,et),P[U+lt+4]=s.x,P[U+lt+5]=s.y,P[U+lt+6]=s.z,P[U+lt+7]=0),y===!0&&(s.fromBufferAttribute(Q,et),P[U+lt+8]=s.x,P[U+lt+9]=s.y,P[U+lt+10]=s.z,P[U+lt+11]=Q.itemSize===4?s.w:1)}}u={count:p,texture:g,size:new ie(_,R)},n.set(a,u),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Wx(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,p=l.geometry,u=t.get(l,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Xx={[nl]:"LINEAR_TONE_MAPPING",[il]:"REINHARD_TONE_MAPPING",[sl]:"CINEON_TONE_MAPPING",[lo]:"ACES_FILMIC_TONE_MAPPING",[ol]:"AGX_TONE_MAPPING",[al]:"NEUTRAL_TONE_MAPPING",[rl]:"CUSTOM_TONE_MAPPING"};function qx(i,t,e,n,s,r){let o=new pi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Zn;h.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rn([0,2,0,0,2,0],2));let p=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ke(h,p),d=new ro(-1,1,1,-1,0,1),x=null,y=null,f=!1,m,M=null,T=[],_=!1;this.setSize=function(R,P){o.setSize(R,P),a!==null&&a.setSize(R,P),c!==null&&c.setSize(R,P);for(let g=0;g<T.length;g++){let v=T[g];v.setSize&&v.setSize(R,P)}},this.setEffects=function(R){T=R,_=T.length>0&&T[0].isRenderPass===!0;let P=o.width,g=o.height;T.length>0&&a===null&&(a=new pi(P,g,{type:yi,depthBuffer:!1,stencilBuffer:!1}),c=new pi(P,g,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&T.some(F=>F.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&l===null&&(l=new Ks(P,g),r===!0&&(l.format=$s,l.type=Ar)),o.dispose(),o.depthTexture=v?l:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let F=0;F<T.length;F++){let w=T[F];w.setSize&&w.setSize(P,g),v&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(R,P){if(f||R.toneMapping===rr&&T.length===0)return!1;if(M=P,P!==null){let g=P.width,v=P.height;(o.width!==g||o.height!==v)&&this.setSize(g,v)}return _===!1&&R.setRenderTarget(o),m=R.toneMapping,R.toneMapping=rr,!0},this.hasRenderPass=function(){return _},this.end=function(R,P){R.toneMapping=m,f=!0;let g=o,v=a;for(let F=0;F<T.length;F++){let w=T[F];w.enabled!==!1&&(w.render(R,v,g,P),w.needsSwap!==!1&&(g=v,v=v===a?c:a))}if(x!==R.outputColorSpace||y!==R.toneMapping){x=R.outputColorSpace,y=R.toneMapping,p.defines={},An.getTransfer(x)===Xn&&(p.defines.SRGB_TRANSFER="");let F=Xx[y];F&&(p.defines[F]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(M),R.render(u,d),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var pp=new us,mp=new Ks(1,1),gp=new Ha(1),xp=new Ua,_p=new yc,vp=new Va,Yf=[],Zf=[],Kf=new Float32Array(16),Jf=new Float32Array(9),$f=new Float32Array(4);function aa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ih(i,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fi(e,t))return;i.uniform2fv(this.addr,t),Oi(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fi(e,t))return;i.uniform3fv(this.addr,t),Oi(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fi(e,t))return;i.uniform4fv(this.addr,t),Oi(e,t)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oi(e,t)}else{if(Fi(e,n))return;$f.set(n),i.uniformMatrix2fv(this.addr,!1,$f),Oi(e,n)}}function jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oi(e,t)}else{if(Fi(e,n))return;Jf.set(n),i.uniformMatrix3fv(this.addr,!1,Jf),Oi(e,n)}}function Qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oi(e,t)}else{if(Fi(e,n))return;Kf.set(n),i.uniformMatrix4fv(this.addr,!1,Kf),Oi(e,n)}}function t_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fi(e,t))return;i.uniform2iv(this.addr,t),Oi(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fi(e,t))return;i.uniform3iv(this.addr,t),Oi(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fi(e,t))return;i.uniform4iv(this.addr,t),Oi(e,t)}}function s_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fi(e,t))return;i.uniform2uiv(this.addr,t),Oi(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fi(e,t))return;i.uniform3uiv(this.addr,t),Oi(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fi(e,t))return;i.uniform4uiv(this.addr,t),Oi(e,t)}}function Dh(i){return i.version===0&&(i.compareFunction=Vu,i.needsUpdate=!0),i}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Dh(mp):r=pp,e.setTexture2D(t||r,s)}function c_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_p,s)}function h_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dh(gp):r=vp,e.setTextureCube(t||r,s)}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xp,s)}function d_(i){switch(i){case 5126:return Yx;case 35664:return Zx;case 35665:return Kx;case 35666:return Jx;case 35674:return $x;case 35675:return jx;case 35676:return Qx;case 5124:case 35670:return t_;case 35667:case 35671:return e_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}function f_(i,t){i.uniform1fv(this.addr,t)}function p_(i,t){let e=aa(t,this.size,2);i.uniform2fv(this.addr,e)}function m_(i,t){let e=aa(t,this.size,3);i.uniform3fv(this.addr,e)}function g_(i,t){let e=aa(t,this.size,4);i.uniform4fv(this.addr,e)}function x_(i,t){let e=aa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function __(i,t){let e=aa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function v_(i,t){let e=aa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y_(i,t){i.uniform1iv(this.addr,t)}function M_(i,t){i.uniform2iv(this.addr,t)}function S_(i,t){i.uniform3iv(this.addr,t)}function b_(i,t){i.uniform4iv(this.addr,t)}function w_(i,t){i.uniform1uiv(this.addr,t)}function E_(i,t){i.uniform2uiv(this.addr,t)}function T_(i,t){i.uniform3uiv(this.addr,t)}function A_(i,t){i.uniform4uiv(this.addr,t)}function C_(i,t,e){let n=this.cache,s=t.length,r=Ih(e,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Oi(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Dh(mp):o=pp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function R_(i,t,e){let n=this.cache,s=t.length,r=Ih(e,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Oi(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_p,r[o])}function P_(i,t,e){let n=this.cache,s=t.length,r=Ih(e,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Oi(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Dh(gp):o=vp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function I_(i,t,e){let n=this.cache,s=t.length,r=Ih(e,s);Fi(n,r)||(i.uniform1iv(this.addr,r),Oi(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xp,r[o])}function D_(i){switch(i){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return w_;case 36294:return E_;case 36295:return T_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}var ad=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d_(e.type)}},ld=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D_(e.type)}},cd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},rd=/(\w+)(\])?(\[|\.)?/g;function jf(i,t){i.seq.push(t),i.map[t.id]=t}function L_(i,t,e){let n=i.name,s=n.length;for(rd.lastIndex=0;;){let r=rd.exec(n),o=rd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){jf(e,l===void 0?new ad(a,i,t):new ld(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new cd(a),jf(e,p)),e=p}}}var ra=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);L_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var N_=37297,U_=0;function F_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var tp=new un;function O_(i){An._getMatrix(tp,An.workingColorSpace,i);let t=`mat3( ${tp.elements.map(e=>e.toFixed(4))} )`;switch(An.getTransfer(i)){case Da:return[t,"LinearTransferOETF"];case Xn:return[t,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ep(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+F_(i.getShaderSource(t),a)}else return r}function B_(i,t){let e=O_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z_={[nl]:"Linear",[il]:"Reinhard",[sl]:"Cineon",[lo]:"ACESFilmic",[ol]:"AgX",[al]:"Neutral",[rl]:"Custom"};function k_(i,t){let e=z_[t];return e===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rh=new C;function G_(){An.getLuminanceCoefficients(Rh);let i=Rh.x.toFixed(4),t=Rh.y.toFixed(4),e=Rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function H_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _l(i){return i!==""}function np(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ip(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(i){return i.replace(X_,q_)}function q_(i,t){let e=En[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hd(e)}var Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(i){return i.replace(Y_,Z_)}function Z_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var K_={[oo]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function J_(i){return K_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $_={[ia]:"ENVMAP_MODE_REFRACTION"};function j_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q_={[Du]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Ef]:"ENVMAP_BLENDING_ADD"};function tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Q_[i.combine]||"ENVMAP_BLENDING_NONE"}function ev(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=J_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=j_(e),p=tv(e),u=V_(e),d=H_(r),x=s.createProgram(),y,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_l).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_l).join(`
`),f.length>0&&(f+=`
`)):(y=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),f=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rr?"#define TONE_MAPPING":"",e.toneMapping!==rr?En.tonemapping_pars_fragment:"",e.toneMapping!==rr?k_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",En.colorspace_pars_fragment,B_("linearToOutputTexel",e.outputColorSpace),G_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_l).join(`
`)),o=hd(o),o=np(o,e),o=ip(o,e),a=hd(a),a=np(a,e),a=ip(a,e),o=sp(o),a=sp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=m+y+o,T=m+f+a,_=Qf(s,s.VERTEX_SHADER,M),R=Qf(s,s.FRAGMENT_SHADER,T);s.attachShader(x,_),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(w){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(_)||"",Q=s.getShaderInfoLog(R)||"",U=B.trim(),et=k.trim(),lt=Q.trim(),V=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,R);else{let q=ep(s,_,"vertex"),j=ep(s,R,"fragment");tn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+q+`
`+j)}else U!==""?Ge("WebGLProgram: Program Info Log:",U):(et===""||lt==="")&&(ct=!1);ct&&(w.diagnostics={runnable:V,programLog:U,vertexShader:{log:et,prefix:y},fragmentShader:{log:lt,prefix:f}})}s.deleteShader(_),s.deleteShader(R),g=new ra(s,x),v=W_(s,x)}let g;this.getUniforms=function(){return g===void 0&&P(this),g};let v;this.getAttributes=function(){return v===void 0&&P(this),v};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(x,N_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=R,this}var nv=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dd(t),e.set(t,n)),n}},dd=class{constructor(t){this.id=nv++,this.code=t,this.usedTimes=0}};function iv(i){return i===qr||i===fl||i===pl}function sv(i,t,e,n,s,r){let o=new Fa,a=new ud,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,v,F,w,B,k){let Q=w.fog,U=B.geometry,et=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,lt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||et,lt),ct=u[g.type],q=n.precision;g.precision!==null&&(q=n.getMaxPrecision(g.precision),q!==g.precision&&Ge("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,it=j!==void 0?j.length:0,Mt=0;U.morphAttributes.position!==void 0&&(Mt=1),U.morphAttributes.normal!==void 0&&(Mt=2),U.morphAttributes.color!==void 0&&(Mt=3);let te,tt,rt,qt;if(ct){let ee=ar[ct];te=ee.vertexShader,tt=ee.fragmentShader}else{te=g.vertexShader,tt=g.fragmentShader;let ee=a.getVertexShaderStage(g),In=a.getFragmentShaderStage(g);a.update(g,ee,In),rt=ee.id,qt=In.id}let ae=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),xe=B.isInstancedMesh===!0,He=B.isBatchedMesh===!0,de=!!g.map,We=!!g.matcap,yt=!!V,an=yt&&V.isPMREMTexture===!0,ti=!!g.aoMap,Sn=!!g.lightMap,Wn=!!g.bumpMap&&g.wireframe===!1,pn=!!g.normalMap,oi=!!g.displacementMap,qn=!!g.emissiveMap,Gn=!!g.metalnessMap,me=!!g.roughnessMap,nn=g.anisotropy>0,D=g.clearcoat>0,It=g.diffuseRoughness>0,ln=g.dispersion>0,kt=g.retroreflectivity>0,ot=g.iridescence>0,Te=g.sheen>0,Se=g.transmission>0,ve=nn&&!!g.anisotropyMap,A=D&&!!g.clearcoatMap,S=D&&!!g.clearcoatNormalMap,K=D&&!!g.clearcoatRoughnessMap,Ct=It&&!!g.diffuseRoughnessMap,ft=ot&&!!g.iridescenceMap,Nt=ot&&!!g.iridescenceThicknessMap,wt=Te&&!!g.sheenColorMap,dt=Te&&!!g.sheenRoughnessMap,at=!!g.specularMap,Rt=!!g.specularColorMap,O=!!g.specularIntensityMap,ht=Se&&!!g.transmissionMap,st=Se&&!!g.thicknessMap,Yt=!!g.gradientMap,At=!!g.alphaMap,Ft=g.alphaTest>0,ye=!!g.alphaHash,De=!!g.extensions,_t=rr;g.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Ae=an?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,je={shaderID:ct,shaderType:g.type,shaderName:g.name,vertexShader:te,fragmentShader:tt,defines:g.defines,customVertexShaderID:rt,customFragmentShaderID:qt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:He,batchingColor:He&&B._colorsTexture!==null,instancing:xe,instancingColor:xe&&B.instanceColor!==null,instancingMorph:xe&&B.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:An.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:de,matcap:We,envMap:yt,envMapMode:yt&&V.mapping,envMapPMREM:an,envMapMaxLod:an?Ae.length-1:null,envMapSize:an?Ae[0].width:null,aoMap:ti,lightMap:Sn,bumpMap:Wn,normalMap:pn,displacementMap:oi,emissiveMap:qn,normalMapObjectSpace:pn&&g.normalMapType===Cf,normalMapTangentSpace:pn&&g.normalMapType===ml,packedNormalMap:pn&&g.normalMapType===ml&&iv(g.normalMap.format),metalnessMap:Gn,roughnessMap:me,anisotropy:nn,anisotropyMap:ve,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:K,diffuseRoughness:It,diffuseRoughnessMap:Ct,dispersion:ln,retroreflection:kt,iridescence:ot,iridescenceMap:ft,iridescenceThicknessMap:Nt,sheen:Te,sheenColorMap:wt,sheenRoughnessMap:dt,specularMap:at,specularColorMap:Rt,specularIntensityMap:O,transmission:Se,transmissionMap:ht,thicknessMap:st,gradientMap:Yt,opaque:g.transparent===!1&&g.blending===na&&g.alphaToCoverage===!1,alphaMap:At,alphaTest:Ft,alphaHash:ye,combine:g.combine,mapUv:de&&d(g.map.channel),aoMapUv:ti&&d(g.aoMap.channel),lightMapUv:Sn&&d(g.lightMap.channel),bumpMapUv:Wn&&d(g.bumpMap.channel),normalMapUv:pn&&d(g.normalMap.channel),displacementMapUv:oi&&d(g.displacementMap.channel),emissiveMapUv:qn&&d(g.emissiveMap.channel),metalnessMapUv:Gn&&d(g.metalnessMap.channel),roughnessMapUv:me&&d(g.roughnessMap.channel),anisotropyMapUv:ve&&d(g.anisotropyMap.channel),clearcoatMapUv:A&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:dt&&d(g.sheenRoughnessMap.channel),specularMapUv:at&&d(g.specularMap.channel),specularColorMapUv:Rt&&d(g.specularColorMap.channel),specularIntensityMapUv:O&&d(g.specularIntensityMap.channel),transmissionMapUv:ht&&d(g.transmissionMap.channel),thicknessMapUv:st&&d(g.thicknessMap.channel),alphaMapUv:At&&d(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pn||nn),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(de||At),fog:!!Q,useFog:g.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&pn===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:St,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Mt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:k.filter(ee=>ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:de&&g.map.isVideoTexture===!0&&An.getTransfer(g.map.colorSpace)===Xn,decodeVideoTextureEmissive:qn&&g.emissiveMap.isVideoTexture===!0&&An.getTransfer(g.emissiveMap.colorSpace)===Xn,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xi,flipSided:g.side===Zi,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:De&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&g.extensions.multiDraw===!0||He)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function y(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)v.push(F),v.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(f(v,g),m(v,g),v.push(i.outputColorSpace)),v.push(g.customProgramCacheKey),v.join()}function f(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function m(g,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let v=u[g.type],F;if(v){let w=ar[v];F=ds.clone(w.uniforms)}else F=g.uniforms;return F}function T(g,v){let F=h.get(v);return F!==void 0?++F.usedTimes:(F=new ev(i,v,g,s),l.push(F),h.set(v,F)),F}function _(g){if(--g.usedTimes===0){let v=l.indexOf(g);l[v]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function P(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:M,acquireProgram:T,releaseProgram:_,releaseShaderCache:R,programs:l,dispose:P}}function rv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ov(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function op(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ap(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,x,y,f,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:x,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:f,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=x,M.materialVariant=o(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=f,M.group=m),t++,M}function c(u,d,x,y,f,m,M){M.reversedDepth===!0&&(f=-f);let T=a(u,d,x,y,f,m);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):e.push(T)}function l(u,d,x,y,f,m){let M=a(u,d,x,y,f,m);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||ov),n.length>1&&n.sort(d||op),s.length>1&&s.sort(d||op)}function p(){for(let u=t,d=i.length;u<d;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function av(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ap,i.set(n,[o])):s>=r.length?(o=new ap,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function lv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Ot};break;case"SpotLight":e={position:new C,direction:new C,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hv=0;function uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dv(i){let t=new lv,e=cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new en,o=new en;function a(l){let h=0,p=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,x=0,y=0,f=0,m=0,M=0,T=0,_=0,R=0,P=0,g=0,v=0,F=0,w=0;l.sort(uv);for(let k=0,Q=l.length;k<Q;k++){let U=l[k],et=U.color,lt=U.intensity,V=U.distance,ct=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===qr?ct=U.shadow.map.texture:ct=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=et.r*lt,p+=et.g*lt,u+=et.b*lt;else if(U.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(U.sh.coefficients[q],lt);w++}else if(U.isSunLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,it=e.get(U);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[x]=it,n.sunShadowMap[x]=ct;let Mt=j.getViewportCount();for(let te=0;te<Mt;te++)n.sunShadowMatrix[y+te]=j.getMatrix(te),n.sunShadowCascade[y+te]=j._cascadeData[te];y+=Mt,x++}n.sun[d]=q,d++}else if(U.isDirectionalLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,it=e.get(U);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,n.directionalShadow[f]=it,n.directionalShadowMap[f]=ct,n.directionalShadowMatrix[f]=U.shadow.matrix,R++}n.directional[f]=q,f++}else if(U.isSpotLight){let q=t.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(et).multiplyScalar(lt),q.distance=V,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,n.spot[M]=q;let j=U.shadow;if(U.map&&(n.spotLightMap[v]=U.map,v++,j.updateMatrices(U),U.castShadow&&F++),n.spotLightMatrix[M]=j.matrix,U.castShadow){let it=e.get(U);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,n.spotShadow[M]=it,n.spotShadowMap[M]=ct,g++}M++}else if(U.isRectAreaLight){let q=t.get(U);q.color.copy(et).multiplyScalar(lt),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=q,T++}else if(U.isPointLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){let j=U.shadow,it=e.get(U);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,it.shadowCameraNear=j.camera.near,it.shadowCameraFar=j.camera.far,n.pointShadow[m]=it,n.pointShadowMap[m]=ct,n.pointShadowMatrix[m]=U.shadow.matrix,P++}n.point[m]=q,m++}else if(U.isHemisphereLight){let q=t.get(U);q.skyColor.copy(U.color).multiplyScalar(lt),q.groundColor.copy(U.groundColor).multiplyScalar(lt),n.hemi[_]=q,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let B=n.hash;(B.sunLength!==d||B.directionalLength!==f||B.pointLength!==m||B.spotLength!==M||B.rectAreaLength!==T||B.hemiLength!==_||B.numSunShadows!==x||B.numDirectionalShadows!==R||B.numPointShadows!==P||B.numSpotShadows!==g||B.numSpotMaps!==v||B.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=f,n.spot.length=M,n.rectArea.length=T,n.point.length=m,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-F,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=w,B.sunLength=d,B.directionalLength=f,B.pointLength=m,B.spotLength=M,B.rectAreaLength=T,B.hemiLength=_,B.numSunShadows=x,B.numDirectionalShadows=R,B.numPointShadows=P,B.numSpotShadows=g,B.numSpotMaps=v,B.numLightProbes=w,n.version=hv++)}function c(l,h){let p=0,u=0,d=0,x=0,y=0,f=0,m=h.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){let _=l[M];if(_.isSunLight){let R=n.sun[p];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(m),p++}else if(_.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(_.isSpotLight){let R=n.spot[x];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),x++}else if(_.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),R.halfWidth.set(_.width*.5,0,0),R.halfHeight.set(0,_.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let R=n.hemi[f];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:a,setupView:c,state:n}}function lp(i){let t=new dv(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function c(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function l(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function fv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lp(i),t.set(s,[a])):r>=o.length?(a=new lp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`,gv=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],xv=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],cp=new en,xl=new C,od=new C;function _v(i,t,e){let n=new Or,s=new ie,r=new ie,o=new fi,a=new Tc,c=new Ac,l={},h=e.maxTextureSize,p={[Wr]:Zi,[Zi]:Wr,[Xi]:Xi},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new Zn;x.setAttribute("position",new gs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ke(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let m=this.type;this.render=function(P,g,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||P.length===0)return;this.type===cf&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oo);let F=i.getRenderTarget(),w=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),k=i.state;k.setBlending(qi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Q=m!==this.type;Q&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(et=>et.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,et=P.length;U<et;U++){let lt=P[U],V=lt.shadow;if(V===void 0){Ge("WebGLShadowMap:",lt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ct=V.getFrameExtents();s.multiply(ct),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,V.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||Q===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ea){if(lt.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new pi(s.x,s.y,{format:qr,type:yi,minFilter:hs,magFilter:hs,generateMipmaps:!1}),V.map.texture.name=lt.name+".shadowMap",V.map.depthTexture=new Ks(s.x,s.y,Us),V.map.depthTexture.name=lt.name+".shadowMapDepth",V.map.depthTexture.format=Mr,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ai,V.map.depthTexture.magFilter=Ai}else lt.isPointLight?(V.map=new vl(s.x),V.map.depthTexture=new Ha(s.x,Js)):(V.map=new pi(s.x,s.y),V.map.depthTexture=new Ks(s.x,s.y,Js)),V.map.depthTexture.name=lt.name+".shadowMap",V.map.depthTexture.format=Mr,this.type===oo?(V.map.depthTexture.compareFunction=q?Gu:ku,V.map.depthTexture.minFilter=hs,V.map.depthTexture.magFilter=hs):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ai,V.map.depthTexture.magFilter=Ai);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();lt.isPointLight!==!0&&V.updateMatrices(lt,v);let it=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:v.layers;for(let Mt=0;Mt<j;Mt++){let te=V.getCamera(Mt);if(lt.isPointLight){let tt=V.camera,rt=V.matrix,qt=lt.distance||tt.far;qt!==tt.far&&(tt.far=qt,tt.updateProjectionMatrix()),xl.setFromMatrixPosition(lt.matrixWorld),tt.position.copy(xl),od.copy(tt.position),od.add(gv[Mt]),tt.up.copy(xv[Mt]),tt.lookAt(od),tt.updateMatrixWorld(),rt.makeTranslation(-xl.x,-xl.y,-xl.z),cp.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),V._frustum.setFromProjectionMatrix(cp,tt.coordinateSystem,tt.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(V.map),i.clear());let tt=V.getViewport(Mt);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),k.viewport(o)}n=V.getFrustum(Mt),_(g,v,te,lt,it,this.type)}V.isPointLightShadow!==!0&&this.type===ea&&M(V,v),V.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(F,w,B)};function M(P,g){let v=t.update(y);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null?P.mapPass=new pi(s.x,s.y,{format:qr,type:yi}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),u.uniforms.shadow_pass.value=P.map.depthTexture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(g,null,v,u,y,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(g,null,v,d,y,null)}function T(P,g,v,F){let w=null,B=v.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(B!==void 0)w=B;else if(w=v.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=w.uuid,Q=g.uuid,U=l[k];U===void 0&&(U={},l[k]=U);let et=U[Q];et===void 0&&(et=w.clone(),U[Q]=et,g.addEventListener("dispose",R)),w=et}if(w.visible=g.visible,w.wireframe=g.wireframe,F===ea?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:p[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let k=i.properties.get(w);k.light=v}return w}function _(P,g,v,F,w,B){if(P.visible===!1)return;if(P.layers.test(w)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&B===ea)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,P.matrixWorld);let U=t.update(P),et=P.material;if(Array.isArray(et)){let lt=U.groups;for(let V=0,ct=lt.length;V<ct;V++){let q=lt[V],j=et[q.materialIndex];if(j&&j.visible){let it=T(P,j,F,B);P.onBeforeShadow(i,P,g,v,U,it,q),i.renderBufferDirect(v,null,U,it,P,q),P.onAfterShadow(i,P,g,v,U,it,q)}}}else if(et.visible){let lt=T(P,et,F,B);P.onBeforeShadow(i,P,g,v,U,lt,null),i.renderBufferDirect(v,null,U,lt,P,null),P.onAfterShadow(i,P,g,v,U,lt,null)}}let Q=P.children;for(let U=0,et=Q.length;U<et;U++)_(Q[U],g,v,F,w,B)}function R(P){P.target.removeEventListener("dispose",R);for(let v in l){let F=l[v],w=P.target.uuid;w in F&&(F[w].dispose(),delete F[w])}}}function vv(i,t){function e(){let O=!1,ht=new fi,st=null,Yt=new fi(0,0,0,0);return{setMask:function(At){st!==At&&!O&&(i.colorMask(At,At,At,At),st=At)},setLocked:function(At){O=At},setClear:function(At,Ft,ye,De,_t){_t===!0&&(At*=De,Ft*=De,ye*=De),ht.set(At,Ft,ye,De),Yt.equals(ht)===!1&&(i.clearColor(At,Ft,ye,De),Yt.copy(ht))},reset:function(){O=!1,st=null,Yt.set(-1,0,0,0)}}}function n(){let O=!1,ht=!1,st=null,Yt=null,At=null;return{setReversed:function(Ft){if(ht!==Ft){let ye=t.get("EXT_clip_control");Ft?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),ht=Ft;let De=At;At=null,this.setClear(De)}},getReversed:function(){return ht},setTest:function(Ft){Ft?St(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(Ft){st!==Ft&&!O&&(i.depthMask(Ft),st=Ft)},setFunc:function(Ft){if(ht&&(Ft=Bf[Ft]),Yt!==Ft){switch(Ft){case cc:i.depthFunc(i.NEVER);break;case hc:i.depthFunc(i.ALWAYS);break;case uc:i.depthFunc(i.LESS);break;case Oo:i.depthFunc(i.LEQUAL);break;case dc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case pc:i.depthFunc(i.GREATER);break;case mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Yt=Ft}},setLocked:function(Ft){O=Ft},setClear:function(Ft){At!==Ft&&(At=Ft,ht&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){O=!1,st=null,Yt=null,At=null,ht=!1}}}function s(){let O=!1,ht=null,st=null,Yt=null,At=null,Ft=null,ye=null,De=null,_t=null;return{setTest:function(Ae){O||(Ae?St(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(Ae){ht!==Ae&&!O&&(i.stencilMask(Ae),ht=Ae)},setFunc:function(Ae,je,ee){(st!==Ae||Yt!==je||At!==ee)&&(i.stencilFunc(Ae,je,ee),st=Ae,Yt=je,At=ee)},setOp:function(Ae,je,ee){(Ft!==Ae||ye!==je||De!==ee)&&(i.stencilOp(Ae,je,ee),Ft=Ae,ye=je,De=ee)},setLocked:function(Ae){O=Ae},setClear:function(Ae){_t!==Ae&&(i.clearStencil(Ae),_t=Ae)},reset:function(){O=!1,ht=null,st=null,Yt=null,At=null,Ft=null,ye=null,De=null,_t=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},p={},u={},d=new WeakMap,x=[],y=null,f=!1,m=null,M=null,T=null,_=null,R=null,P=null,g=null,v=new Ot(0,0,0),F=0,w=!1,B=null,k=null,Q=null,U=null,et=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ct=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=ct>=1):q.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=ct>=2);let j=null,it={},Mt=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),tt=new fi().fromArray(Mt),rt=new fi().fromArray(te);function qt(O,ht,st,Yt){let At=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(O,Ft),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<st;ye++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Yt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(ht+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Ft}let ae={};ae[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(i.DEPTH_TEST),o.setFunc(Oo),Wn(!1),pn(Au),St(i.CULL_FACE),ti(qi);function St(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function xe(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function He(O,ht){return u[O]!==ht?(i.bindFramebuffer(O,ht),u[O]=ht,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function de(O,ht){let st=x,Yt=!1;if(O){st=d.get(ht),st===void 0&&(st=[],d.set(ht,st));let At=O.textures;if(st.length!==At.length||st[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ye=At.length;Ft<ye;Ft++)st[Ft]=i.COLOR_ATTACHMENT0+Ft;st.length=At.length,Yt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,Yt=!0);Yt&&i.drawBuffers(st)}function We(O){return y!==O?(i.useProgram(O),y=O,!0):!1}let yt={[Ns]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};yt[df]=i.MIN,yt[ff]=i.MAX;let an={[ao]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[Pu]:i.SRC_ALPHA,[vf]:i.SRC_ALPHA_SATURATE,[el]:i.DST_COLOR,[tl]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[Iu]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function ti(O,ht,st,Yt,At,Ft,ye,De,_t,Ae){if(O===qi){f===!0&&(xe(i.BLEND),f=!1);return}if(f===!1&&(St(i.BLEND),f=!0),O!==kc){if(O!==m||Ae!==w){if((M!==Ns||R!==Ns)&&(i.blendEquation(i.FUNC_ADD),M=Ns,R=Ns),Ae)switch(O){case na:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tn("WebGLState: Invalid blending: ",O);break}else switch(O){case na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cu:tn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:tn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tn("WebGLState: Invalid blending: ",O);break}T=null,_=null,P=null,g=null,v.set(0,0,0),F=0,m=O,w=Ae}return}At=At||ht,Ft=Ft||st,ye=ye||Yt,(ht!==M||At!==R)&&(i.blendEquationSeparate(yt[ht],yt[At]),M=ht,R=At),(st!==T||Yt!==_||Ft!==P||ye!==g)&&(i.blendFuncSeparate(an[st],an[Yt],an[Ft],an[ye]),T=st,_=Yt,P=Ft,g=ye),(De.equals(v)===!1||_t!==F)&&(i.blendColor(De.r,De.g,De.b,_t),v.copy(De),F=_t),m=O,w=!1}function Sn(O,ht){O.side===Xi?xe(i.CULL_FACE):St(i.CULL_FACE);let st=O.side===Zi;ht&&(st=!st),Wn(st),O.blending===na&&O.transparent===!1?ti(qi):ti(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Yt=O.stencilWrite;a.setTest(Yt),Yt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),qn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wn(O){B!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),B=O)}function pn(O){O!==af?(St(i.CULL_FACE),O!==k&&(O===Au?i.cullFace(i.BACK):O===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),k=O}function oi(O){O!==Q&&(V&&i.lineWidth(O),Q=O)}function qn(O,ht,st){O?(St(i.POLYGON_OFFSET_FILL),(U!==ht||et!==st)&&(U=ht,et=st,o.getReversed()&&(ht=-ht,st=-st),i.polygonOffset(ht,st))):xe(i.POLYGON_OFFSET_FILL)}function Gn(O){O?St(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function me(O){O===void 0&&(O=i.TEXTURE0+lt-1),j!==O&&(i.activeTexture(O),j=O)}function nn(O,ht,st){st===void 0&&(j===null?st=i.TEXTURE0+lt-1:st=j);let Yt=it[st];Yt===void 0&&(Yt={type:void 0,texture:void 0},it[st]=Yt),(Yt.type!==O||Yt.texture!==ht)&&(j!==st&&(i.activeTexture(st),j=st),i.bindTexture(O,ht||ae[O]),Yt.type=O,Yt.texture=ht)}function D(){let O=it[j];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(O){tn("WebGLState:",O)}}function ln(){try{i.compressedTexImage3D(...arguments)}catch(O){tn("WebGLState:",O)}}function kt(){try{i.texSubImage2D(...arguments)}catch(O){tn("WebGLState:",O)}}function ot(){try{i.texSubImage3D(...arguments)}catch(O){tn("WebGLState:",O)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(O){tn("WebGLState:",O)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(O){tn("WebGLState:",O)}}function ve(){try{i.texStorage2D(...arguments)}catch(O){tn("WebGLState:",O)}}function A(){try{i.texStorage3D(...arguments)}catch(O){tn("WebGLState:",O)}}function S(){try{i.texImage2D(...arguments)}catch(O){tn("WebGLState:",O)}}function K(){try{i.texImage3D(...arguments)}catch(O){tn("WebGLState:",O)}}function Ct(O){return p[O]!==void 0?p[O]:i.getParameter(O)}function ft(O,ht){p[O]!==ht&&(i.pixelStorei(O,ht),p[O]=ht)}function Nt(O){tt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),tt.copy(O))}function wt(O){rt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),rt.copy(O))}function dt(O,ht){let st=l.get(ht);st===void 0&&(st=new WeakMap,l.set(ht,st));let Yt=st.get(O);Yt===void 0&&(Yt=i.getUniformBlockIndex(ht,O.name),i.uniformBlockBinding(ht,Yt,Yt),st.set(O,Yt))}function at(O,ht,st){let At=l.get(ht).get(O);c[At]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,st),c[At]=st)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},j=null,it={},u={},c={},d=new WeakMap,x=[],y=null,f=!1,m=null,M=null,T=null,_=null,R=null,P=null,g=null,v=new Ot(0,0,0),F=0,w=!1,B=null,k=null,Q=null,U=null,et=null,tt.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:xe,bindFramebuffer:He,drawBuffers:de,useProgram:We,setBlending:ti,setMaterial:Sn,setFlipSided:Wn,setCullFace:pn,setLineWidth:oi,setPolygonOffset:qn,setScissorTest:Gn,activeTexture:me,bindTexture:nn,unbindTexture:D,compressedTexImage2D:It,compressedTexImage3D:ln,texImage2D:S,texImage3D:K,pixelStorei:ft,getParameter:Ct,updateUBOMapping:dt,uniformBlockBinding:at,texStorage2D:ve,texStorage3D:A,texSubImage2D:kt,texSubImage3D:ot,compressedTexSubImage2D:Te,compressedTexSubImage3D:Se,scissor:Nt,viewport:wt,reset:Rt}}function yv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap,p=new Set,u,d=new WeakMap,x=new Set,y=new FinalizationRegistry(A=>x.delete(A)),f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return f?new OffscreenCanvas(A,S):La("canvas")}function M(A,S,K){let Ct=1,ft=ve(A);if((ft.width>K||ft.height>K)&&(Ct=K/Math.max(ft.width,ft.height)),Ct<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let Nt=Math.floor(Ct*ft.width),wt=Math.floor(Ct*ft.height);u===void 0&&(u=m(Nt,wt));let dt=S?m(Nt,wt):u;return dt.width=Nt,dt.height=wt,dt.getContext("2d").drawImage(A,0,0,Nt,wt),Ge("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Nt+"x"+wt+")."),dt}else return"data"in A&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),A;return A}function T(A){return A.generateMipmaps}function _(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(A,S,K,Ct,ft,Nt=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let wt;Ct&&(wt=t.get("EXT_texture_norm16"),wt||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=S;if(S===i.RED&&(K===i.FLOAT&&(dt=i.R32F),K===i.HALF_FLOAT&&(dt=i.R16F),K===i.UNSIGNED_BYTE&&(dt=i.R8),K===i.UNSIGNED_SHORT&&wt&&(dt=wt.R16_EXT),K===i.SHORT&&wt&&(dt=wt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(dt=i.R8UI),K===i.UNSIGNED_SHORT&&(dt=i.R16UI),K===i.UNSIGNED_INT&&(dt=i.R32UI),K===i.BYTE&&(dt=i.R8I),K===i.SHORT&&(dt=i.R16I),K===i.INT&&(dt=i.R32I)),S===i.RG&&(K===i.FLOAT&&(dt=i.RG32F),K===i.HALF_FLOAT&&(dt=i.RG16F),K===i.UNSIGNED_BYTE&&(dt=i.RG8),K===i.UNSIGNED_SHORT&&wt&&(dt=wt.RG16_EXT),K===i.SHORT&&wt&&(dt=wt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(dt=i.RG8UI),K===i.UNSIGNED_SHORT&&(dt=i.RG16UI),K===i.UNSIGNED_INT&&(dt=i.RG32UI),K===i.BYTE&&(dt=i.RG8I),K===i.SHORT&&(dt=i.RG16I),K===i.INT&&(dt=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),K===i.UNSIGNED_INT&&(dt=i.RGB32UI),K===i.BYTE&&(dt=i.RGB8I),K===i.SHORT&&(dt=i.RGB16I),K===i.INT&&(dt=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),K===i.UNSIGNED_INT&&(dt=i.RGBA32UI),K===i.BYTE&&(dt=i.RGBA8I),K===i.SHORT&&(dt=i.RGBA16I),K===i.INT&&(dt=i.RGBA32I)),S===i.RGB&&(K===i.UNSIGNED_SHORT&&wt&&(dt=wt.RGB16_EXT),K===i.SHORT&&wt&&(dt=wt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),S===i.RGBA){let at=Nt?Da:An.getTransfer(ft);K===i.FLOAT&&(dt=i.RGBA32F),K===i.HALF_FLOAT&&(dt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(dt=at===Xn?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&wt&&(dt=wt.RGBA16_EXT),K===i.SHORT&&wt&&(dt=wt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function g(A,S){let K;return A?S===null||S===Js||S===Ar?K=i.DEPTH24_STENCIL8:S===Us?K=i.DEPTH32F_STENCIL8:S===sa&&(K=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Js||S===Ar?K=i.DEPTH_COMPONENT24:S===Us?K=i.DEPTH_COMPONENT32F:S===sa&&(K=i.DEPTH_COMPONENT16),K}function v(A,S){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ai&&A.minFilter!==hs?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function F(A){let S=new WeakRef(A);n.get(A).__ref=S,x.add(S),y.register(A,S,S)}function w(A){let S=n.get(A).__ref;S!==void 0&&(x.delete(S),y.unregister(S))}function B(A){Q(A.target)}function k(A){U(A.target)}function Q(A){A.removeEventListener("dispose",B),w(A),lt(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&p.delete(A)}function U(A){A.removeEventListener("dispose",k),w(A),ct(A)}function et(){for(let A of x){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):Q(S))}x.clear(),p.clear()}function lt(A){let S=n.get(A);if(S.__webglInit===void 0)return;let K=A.source,Ct=d.get(K);if(Ct){let ft=Ct[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&V(A),Object.keys(Ct).length===0&&d.delete(K)}n.remove(A)}function V(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let K=A.source,Ct=d.get(K);delete Ct[S.__cacheKey],o.memory.textures--}function ct(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let K=A.depthTexture;if(K&&K.renderTarget===A&&Q(K),A.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(S.__webglFramebuffer[ft]))for(let Nt=0;Nt<S.__webglFramebuffer[ft].length;Nt++)i.deleteFramebuffer(S.__webglFramebuffer[ft][Nt]);else i.deleteFramebuffer(S.__webglFramebuffer[ft]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ft])}else{if(Array.isArray(S.__webglFramebuffer))for(let ft=0;ft<S.__webglFramebuffer.length;ft++)i.deleteFramebuffer(S.__webglFramebuffer[ft]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ft=0;ft<S.__webglColorRenderbuffer.length;ft++)S.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ft]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Ct=A.textures;for(let ft=0,Nt=Ct.length;ft<Nt;ft++){let wt=n.get(Ct[ft]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(Ct[ft])}n.remove(A)}let q=0;function j(){q=0}function it(){return q}function Mt(A){q=A}function te(){let A=q;return A>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function tt(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function rt(A,S){let K=n.get(A);if(A.isVideoTexture&&Te(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&K.__version!==A.version){let Ct=A.image;if(Ct===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Sn(K,A,S);return}}else A.isExternalTexture&&(K.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function qt(A,S){let K=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&K.__version!==A.version){Sn(K,A,S);return}else A.isExternalTexture&&(K.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function ae(A,S){let K=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&K.__version!==A.version){Sn(K,A,S);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function St(A,S){let K=n.get(A);if(A.version>0&&K.__version!==A.version){Wn(K,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}let xe={[Ds]:i.REPEAT,[ir]:i.CLAMP_TO_EDGE,[gc]:i.MIRRORED_REPEAT},He={[Ai]:i.NEAREST,[Tf]:i.NEAREST_MIPMAP_NEAREST,[ll]:i.NEAREST_MIPMAP_LINEAR,[hs]:i.LINEAR,[Hc]:i.LINEAR_MIPMAP_NEAREST,[Tr]:i.LINEAR_MIPMAP_LINEAR},de={[Pf]:i.NEVER,[Vu]:i.ALWAYS,[If]:i.LESS,[ku]:i.LEQUAL,[Df]:i.EQUAL,[Gu]:i.GEQUAL,[Lf]:i.GREATER,[Nf]:i.NOTEQUAL};function We(A,S){if(S.type===Us&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===hs||S.magFilter===Hc||S.magFilter===ll||S.magFilter===Tr||S.minFilter===hs||S.minFilter===Hc||S.minFilter===ll||S.minFilter===Tr)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,xe[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,xe[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,xe[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,He[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,He[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,de[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ai||S.minFilter!==ll&&S.minFilter!==Tr||S.type===Us&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function yt(A,S){let K=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",B),F(S));let Ct=S.source,ft=d.get(Ct);ft===void 0&&(ft={},d.set(Ct,ft));let Nt=tt(S);if(Nt!==A.__cacheKey){ft[Nt]===void 0&&(ft[Nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ft[Nt].usedTimes++;let wt=ft[A.__cacheKey];wt!==void 0&&(ft[A.__cacheKey].usedTimes--,wt.usedTimes===0&&V(S)),A.__cacheKey=Nt,A.__webglTexture=ft[Nt].texture}return K}function an(A,S,K){return Math.floor(Math.floor(A/K)/S)}function ti(A,S,K,Ct){let Nt=A.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,K,Ct,S.data);else{Nt.sort((O,ht)=>O.start-ht.start);let wt=0;for(let O=1;O<Nt.length;O++){let ht=Nt[wt],st=Nt[O],Yt=ht.start+ht.count,At=an(st.start,S.width,4),Ft=an(ht.start,S.width,4);st.start<=Yt+1&&At===Ft&&an(st.start+st.count-1,S.width,4)===At?ht.count=Math.max(ht.count,st.start+st.count-ht.start):(++wt,Nt[wt]=st)}Nt.length=wt+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let O=0,ht=Nt.length;O<ht;O++){let st=Nt[O],Yt=Math.floor(st.start/4),At=Math.ceil(st.count/4),Ft=Yt%S.width,ye=Math.floor(Yt/S.width),De=At,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,ye),e.texSubImage2D(i.TEXTURE_2D,0,Ft,ye,De,_t,K,Ct,S.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function Sn(A,S,K){let Ct=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Ct=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Ct=i.TEXTURE_3D);let ft=yt(A,S),Nt=S.source;e.bindTexture(Ct,A.__webglTexture,i.TEXTURE0+K);let wt=n.get(Nt);if(Nt.version!==wt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let _t=An.getPrimaries(An.workingColorSpace),Ae=S.colorSpace===Cr?null:An.getPrimaries(S.colorSpace),je=S.colorSpace===Cr||_t===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let at=M(S.image,!1,s.maxTextureSize);at=Se(S,at);let Rt=r.convert(S.format,S.colorSpace),O=r.convert(S.type),ht=P(S.internalFormat,Rt,O,S.normalized,S.colorSpace,S.isVideoTexture);We(Ct,S);let st,Yt=S.mipmaps,At=S.isVideoTexture!==!0,Ft=wt.__version===void 0||ft===!0,ye=Nt.dataReady,De=v(S,at);if(S.isDepthTexture)ht=g(S.format===$s,S.type),Ft&&(At?e.texStorage2D(i.TEXTURE_2D,1,ht,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,ht,at.width,at.height,0,Rt,O,null));else if(S.isDataTexture)if(Yt.length>0){At&&Ft&&e.texStorage2D(i.TEXTURE_2D,De,ht,Yt[0].width,Yt[0].height);for(let _t=0,Ae=Yt.length;_t<Ae;_t++)st=Yt[_t],At?ye&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,st.width,st.height,Rt,O,st.data):e.texImage2D(i.TEXTURE_2D,_t,ht,st.width,st.height,0,Rt,O,st.data);S.generateMipmaps=!1}else At?(Ft&&e.texStorage2D(i.TEXTURE_2D,De,ht,at.width,at.height),ye&&ti(S,at,Rt,O)):e.texImage2D(i.TEXTURE_2D,0,ht,at.width,at.height,0,Rt,O,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){At&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,De,ht,Yt[0].width,Yt[0].height,at.depth);for(let _t=0,Ae=Yt.length;_t<Ae;_t++)if(st=Yt[_t],S.format!==ws)if(Rt!==null)if(At){if(ye)if(S.layerUpdates.size>0){let je=Qu(st.width,st.height,S.format,S.type);for(let ee of S.layerUpdates){let In=st.data.subarray(ee*je/st.data.BYTES_PER_ELEMENT,(ee+1)*je/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,ee,st.width,st.height,1,Rt,In)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,st.width,st.height,at.depth,Rt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,ht,st.width,st.height,at.depth,0,st.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?ye&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,st.width,st.height,at.depth,Rt,O,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,ht,st.width,st.height,at.depth,0,Rt,O,st.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{At&&Ft&&e.texStorage2D(i.TEXTURE_2D,De,ht,Yt[0].width,Yt[0].height);for(let _t=0,Ae=Yt.length;_t<Ae;_t++)st=Yt[_t],S.format!==ws?Rt!==null?At?ye&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,st.width,st.height,Rt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,ht,st.width,st.height,0,st.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?ye&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,st.width,st.height,Rt,O,st.data):e.texImage2D(i.TEXTURE_2D,_t,ht,st.width,st.height,0,Rt,O,st.data)}else if(S.isDataArrayTexture)if(At){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,De,ht,at.width,at.height,at.depth),ye)if(S.layerUpdates.size>0){let _t=Qu(at.width,at.height,S.format,S.type);for(let Ae of S.layerUpdates){let je=at.data.subarray(Ae*_t/at.data.BYTES_PER_ELEMENT,(Ae+1)*_t/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ae,at.width,at.height,1,Rt,O,je)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Rt,O,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,at.width,at.height,at.depth,0,Rt,O,at.data);else if(S.isData3DTexture)At?(Ft&&e.texStorage3D(i.TEXTURE_3D,De,ht,at.width,at.height,at.depth),ye&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Rt,O,at.data)):e.texImage3D(i.TEXTURE_3D,0,ht,at.width,at.height,at.depth,0,Rt,O,at.data);else if(S.isFramebufferTexture){if(Ft)if(At)e.texStorage2D(i.TEXTURE_2D,De,ht,at.width,at.height);else{let _t=at.width,Ae=at.height;for(let je=0;je<De;je++)e.texImage2D(i.TEXTURE_2D,je,ht,_t,Ae,0,Rt,O,null),_t>>=1,Ae>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),at.parentNode!==_t){_t.appendChild(at),p.add(S),_t.onpaint=Ae=>{let je=Ae.changedElements;for(let ee of p)je.includes(ee.image)&&(ee.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let je=i.RGBA,ee=i.RGBA,In=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,ee,In,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Yt.length>0){if(At&&Ft){let _t=ve(Yt[0]);e.texStorage2D(i.TEXTURE_2D,De,ht,_t.width,_t.height)}for(let _t=0,Ae=Yt.length;_t<Ae;_t++)st=Yt[_t],At?ye&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Rt,O,st):e.texImage2D(i.TEXTURE_2D,_t,ht,Rt,O,st);S.generateMipmaps=!1}else if(At){if(Ft){let _t=ve(at);e.texStorage2D(i.TEXTURE_2D,De,ht,_t.width,_t.height)}ye&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,O,at)}else e.texImage2D(i.TEXTURE_2D,0,ht,Rt,O,at);T(S)&&S.mipmapsAutoUpdate===!0&&_(Ct),wt.__version=Nt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Wn(A,S,K){if(S.image.length!==6)return;let Ct=yt(A,S),ft=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+K);let Nt=n.get(ft);if(ft.version!==Nt.__version||Ct===!0){e.activeTexture(i.TEXTURE0+K);let wt=An.getPrimaries(An.workingColorSpace),dt=S.colorSpace===Cr?null:An.getPrimaries(S.colorSpace),at=S.colorSpace===Cr||wt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Rt=S.isCompressedTexture||S.image[0].isCompressedTexture,O=S.image[0]&&S.image[0].isDataTexture,ht=[];for(let ee=0;ee<6;ee++)!Rt&&!O?ht[ee]=M(S.image[ee],!0,s.maxCubemapSize):ht[ee]=O?S.image[ee].image:S.image[ee],ht[ee]=Se(S,ht[ee]);let st=ht[0],Yt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),Ft=P(S.internalFormat,Yt,At,S.normalized,S.colorSpace),ye=S.isVideoTexture!==!0,De=Nt.__version===void 0||Ct===!0,_t=ft.dataReady,Ae=v(S,st);We(i.TEXTURE_CUBE_MAP,S);let je;if(S.isDepthTexture){if(Ft=g(S.format===$s,S.type),De)if(ye)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,st.width,st.height);else for(let ee=0;ee<6;ee++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ft,st.width,st.height,0,Yt,At,null)}else if(Rt){ye&&De&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Ft,st.width,st.height);for(let ee=0;ee<6;ee++){je=ht[ee].mipmaps;for(let In=0;In<je.length;In++){let Nn=je[In];S.format!==ws?Yt!==null?ye?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,In,0,0,Nn.width,Nn.height,Yt,Nn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,In,Ft,Nn.width,Nn.height,0,Nn.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,In,0,0,Nn.width,Nn.height,Yt,At,Nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,In,Ft,Nn.width,Nn.height,0,Yt,At,Nn.data)}}}else{if(je=S.mipmaps,ye&&De){je.length>0&&Ae++;let ee=ve(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Ft,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(O){ye?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ht[ee].width,ht[ee].height,Yt,At,ht[ee].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ft,ht[ee].width,ht[ee].height,0,Yt,At,ht[ee].data);for(let In=0;In<je.length;In++){let ei=je[In].image[ee].image;ye?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,In+1,0,0,ei.width,ei.height,Yt,At,ei.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,In+1,Ft,ei.width,ei.height,0,Yt,At,ei.data)}}else{ye?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Yt,At,ht[ee]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ft,Yt,At,ht[ee]);for(let In=0;In<je.length;In++){let Nn=je[In];ye?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,In+1,0,0,Yt,At,Nn.image[ee]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,In+1,Ft,Yt,At,Nn.image[ee])}}}T(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Nt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function pn(A,S,K,Ct,ft,Nt){let wt=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),at=P(K.internalFormat,wt,dt,K.normalized,K.colorSpace),Rt=n.get(S),O=n.get(K);if(O.__renderTarget=S,!Rt.__hasExternalTextures){let ht=Math.max(1,S.width>>Nt),st=Math.max(1,S.height>>Nt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Nt,at,ht,st,S.depth,0,wt,dt,null):e.texImage2D(ft,Nt,at,ht,st,0,wt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ft,O.__webglTexture,0,kt(S)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ft,O.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oi(A,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let Ct=S.depthTexture,ft=Ct&&Ct.isDepthTexture?Ct.type:null,Nt=g(S.stencilBuffer,ft),wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(S),Nt,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(S),Nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,A)}else{let Ct=S.textures;for(let ft=0;ft<Ct.length;ft++){let Nt=Ct[ft],wt=r.convert(Nt.format,Nt.colorSpace),dt=r.convert(Nt.type),at=P(Nt.internalFormat,wt,dt,Nt.normalized,Nt.colorSpace);ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(S),at,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(S),at,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,at,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qn(A,S,K){let Ct=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(S.depthTexture);ft.__renderTarget=S;let Nt=Ct?S.depthTexture.image[0]:S.depthTexture.image;(!ft.__webglTexture||Nt.width!==S.width||Nt.height!==S.height)&&(Nt.width=S.width,Nt.height=S.height,S.depthTexture.needsUpdate=!0),Ct?St(S.depthTexture,0):rt(S.depthTexture,0);let wt=ft.__webglTexture,dt=kt(S),at=Ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Rt=S.depthTexture.format===$s?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Mr)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,at,wt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,at,wt,0);else if(S.depthTexture.format===$s)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,at,wt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,at,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gn(A){let S=n.get(A),K=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let Ct=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Ct){let ft=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Ct.removeEventListener("dispose",ft)};Ct.addEventListener("dispose",ft),S.__depthDisposeCallback=ft}S.__boundDepthTexture=Ct}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(K)for(let Ct=0;Ct<6;Ct++)qn(S.__webglFramebuffer[Ct],A,Ct);else A.texture.mipmaps.length>0?qn(S.__webglFramebuffer[0],A,0):qn(S.__webglFramebuffer,A,0);else if(K){S.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Ct]),S.__webglDepthbuffer[Ct]===void 0)S.__webglDepthbuffer[Ct]=i.createRenderbuffer(),oi(S.__webglDepthbuffer[Ct],A,!1);else{let ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=S.__webglDepthbuffer[Ct];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Nt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),oi(S.__webglDepthbuffer,A,!1);else{let ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(A,S,K){let Ct=n.get(A);S!==void 0&&pn(Ct.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Gn(A)}function nn(A){let S=A.texture,K=n.get(A),Ct=n.get(S);A.addEventListener("dispose",k),F(A);let ft=A.textures,Nt=A.isWebGLCubeRenderTarget===!0,wt=ft.length>1;if(wt||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture()),Ct.__version=S.version,o.memory.textures++),Nt){K.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps.length>0){K.__webglFramebuffer[dt]=[];for(let at=0;at<S.mipmaps.length;at++)K.__webglFramebuffer[dt][at]=i.createFramebuffer()}else K.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){K.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)K.__webglFramebuffer[dt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(wt)for(let dt=0,at=ft.length;dt<at;dt++){let Rt=n.get(ft[dt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ot(A)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let dt=0;dt<ft.length;dt++){let at=ft[dt];K.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[dt]);let Rt=r.convert(at.format,at.colorSpace),O=r.convert(at.type),ht=P(at.internalFormat,Rt,O,at.normalized,at.colorSpace,A.isXRRenderTarget===!0),st=kt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,ht,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,K.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),oi(K.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ct.__webglTexture),We(i.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps.length>0)for(let at=0;at<S.mipmaps.length;at++)pn(K.__webglFramebuffer[dt][at],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,at);else pn(K.__webglFramebuffer[dt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);T(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let dt=0,at=ft.length;dt<at;dt++){let Rt=ft[dt],O=n.get(Rt),ht=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,O.__webglTexture),We(ht,Rt),pn(K.__webglFramebuffer,A,Rt,i.COLOR_ATTACHMENT0+dt,ht,0),T(Rt)&&_(ht)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(dt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Ct.__webglTexture),We(dt,S),S.mipmaps.length>0)for(let at=0;at<S.mipmaps.length;at++)pn(K.__webglFramebuffer[at],A,S,i.COLOR_ATTACHMENT0,dt,at);else pn(K.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,dt,0);T(S)?_(dt):S.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Gn(A)}function D(A){let S=A.textures;for(let K=0,Ct=S.length;K<Ct;K++){let ft=S[K];if(T(ft)&&ft.mipmapsAutoUpdate===!0){let Nt=R(A),wt=n.get(ft).__webglTexture;e.bindTexture(Nt,wt),_(Nt),e.unbindTexture()}}}let It=[];function ln(A){if(A.samples>0){if(ot(A)===!1){let S=A.textures,K=A.width,Ct=A.height,ft=i.COLOR_BUFFER_BIT,Nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(A),dt=S.length>1;if(dt)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);let O=n.get(S[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,K,Ct,0,0,K,Ct,ft,i.NEAREST),c===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+Rt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&It.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);let O=n.get(S[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function kt(A){return Math.min(s.maxSamples,A.samples)}function ot(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Te(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Se(A,S){let K=A.colorSpace,Ct=A.format,ft=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||K!==Ia&&K!==Cr&&(An.getTransfer(K)===Xn?(Ct!==ws||ft!==ns)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tn("WebGLTextures: Unsupported texture color space:",K)),S}function ve(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=te,this.resetTextureUnits=j,this.getTextureUnits=it,this.setTextureUnits=Mt,this.setTexture2D=rt,this.setTexture2DArray=qt,this.setTexture3D=ae,this.setTextureCube=St,this.rebindTextures=me,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Gn,this.setupFrameBufferTexture=pn,this.useMultisampledRTT=ot,this.dispose=et}function Mv(i,t){function e(n,s=Cr){let r,o=An.getTransfer(s);if(n===ns)return i.UNSIGNED_BYTE;if(n===Xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return i.BYTE;if(n===Uu)return i.SHORT;if(n===sa)return i.UNSIGNED_SHORT;if(n===Wc)return i.INT;if(n===Js)return i.UNSIGNED_INT;if(n===Us)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===Bu)return i.ALPHA;if(n===zu)return i.RGB;if(n===ws)return i.RGBA;if(n===Mr)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===Yc)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===qr)return i.RG;if(n===Kc)return i.RG_INTEGER;if(n===Jc)return i.RGBA_INTEGER;if(n===cl||n===hl||n===ul||n===dl)if(o===Xn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$c||n===jc||n===Qc||n===th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eh||n===nh||n===ih||n===sh||n===rh||n===fl||n===oh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eh||n===nh)return o===Xn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ih)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sh)return r.COMPRESSED_R11_EAC;if(n===rh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fl)return r.COMPRESSED_RG11_EAC;if(n===oh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ah||n===lh||n===ch||n===hh||n===uh||n===dh||n===fh||n===ph||n===mh||n===gh||n===xh||n===_h||n===vh||n===yh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ah)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lh)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ch)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hh)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uh)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dh)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fh)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ph)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mh)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gh)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xh)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yh)return o===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mh||n===Sh||n===bh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mh)return o===Xn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Eh||n===pl||n===Th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new li({vertexShader:Sv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pd=class extends Zs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,u=null,d=null,x=null,y=typeof XRWebGLBinding!="undefined",f=new fd,m={},M=e.getContextAttributes(),T=null,_=null,R=[],P=[],g=new ie,v=null,F=null,w=new ji;w.viewport=new fi;let B=new ji;B.viewport=new fi;let k=[w,B],Q=new Bc,U=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let rt=R[tt];return rt===void 0&&(rt=new Vo,R[tt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(tt){let rt=R[tt];return rt===void 0&&(rt=new Vo,R[tt]=rt),rt.getGripSpace()},this.getHand=function(tt){let rt=R[tt];return rt===void 0&&(rt=new Vo,R[tt]=rt),rt.getHandSpace()};function lt(tt){let rt=P.indexOf(tt.inputSource);if(rt===-1)return;let qt=R[rt];qt!==void 0&&(qt.update(tt.inputSource,tt.frame,l||o),qt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function V(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ct);for(let tt=0;tt<R.length;tt++){let rt=P[tt];rt!==null&&(P[tt]=null,R[tt].disconnect(rt))}U=null,et=null,f.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(T),d=null,u=null,p=null,s=null,_=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),F!==null){let tt=F.camera;tt.fov=F.fov,tt.zoom=F.zoom,tt.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ct),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let qt=null,ae=null,St=null;M.depth&&(St=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,qt=M.stencil?$s:Mr,ae=M.stencil?Ar:Js);let xe={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(xe),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new pi(u.textureWidth,u.textureHeight,{format:ws,type:ns,depthTexture:new Ks(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,qt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let qt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,qt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new pi(d.framebufferWidth,d.framebufferHeight,{format:ws,type:ns,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ct(tt){for(let rt=0;rt<tt.removed.length;rt++){let qt=tt.removed[rt],ae=P.indexOf(qt);ae>=0&&(P[ae]=null,R[ae].disconnect(qt))}for(let rt=0;rt<tt.added.length;rt++){let qt=tt.added[rt],ae=P.indexOf(qt);if(ae===-1){for(let xe=0;xe<R.length;xe++)if(xe>=P.length){P.push(qt),ae=xe;break}else if(P[xe]===null){P[xe]=qt,ae=xe;break}if(ae===-1)break}let St=R[ae];St&&St.connect(qt)}}function q(tt,rt){rt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(rt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let rt=tt.near,qt=tt.far;f.texture!==null&&(f.depthNear>0&&(rt=f.depthNear),f.depthFar>0&&(qt=f.depthFar)),Q.near=B.near=w.near=rt,Q.far=B.far=w.far=qt,(U!==Q.near||et!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),U=Q.near,et=Q.far),Q.layers.mask=tt.layers.mask|6,w.layers.mask=Q.layers.mask&-5,B.layers.mask=Q.layers.mask&-3;let ae=tt.parent,St=Q.cameras;q(Q,ae);for(let xe=0;xe<St.length;xe++)q(St[xe],ae);Q.projectionMatrix.copy(w.projectionMatrix),Q.projectionMatrixInverse.copy(w.projectionMatrixInverse),F===null&&tt.isPerspectiveCamera&&(F={camera:tt,fov:tt.fov,zoom:tt.zoom}),j(tt,Q,ae)};function j(tt,rt,qt){qt===null?tt.matrix.copy(rt.matrixWorld):(tt.matrix.copy(qt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(rt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=ko*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(tt){c=tt,u!==null&&(u.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(Q)},this.getCameraTexture=function(tt){return m[tt]};let it=null;function Mt(tt,rt){if(h=rt.getViewerPose(l||o),x=rt,h!==null){let qt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let ae=!1;qt.length!==Q.cameras.length&&(Q.cameras.length=0,ae=!0);for(let de=0;de<qt.length;de++){let We=qt[de],yt=null;if(d!==null)yt=d.getViewport(We);else{let ti=p.getViewSubImage(u,We);yt=ti.viewport,de===0&&(t.setRenderTargetTextures(_,ti.colorTexture,ti.depthStencilTexture),t.setRenderTarget(_))}let an=k[de];an===void 0&&(an=new ji,an.layers.enable(de),an.viewport=new fi,k[de]=an),an.matrix.fromArray(We.transform.matrix),an.matrix.decompose(an.position,an.quaternion,an.scale),an.projectionMatrix.fromArray(We.projectionMatrix),an.projectionMatrixInverse.copy(an.projectionMatrix).invert(),an.viewport.set(yt.x,yt.y,yt.width,yt.height),de===0&&(Q.matrix.copy(an.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),ae===!0&&Q.cameras.push(an)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let de=p.getDepthInformation(qt[0]);de&&de.isValid&&de.texture&&f.init(de,s.renderState)}if(St&&St.includes("camera-access")&&y){t.state.unbindTexture(),p=n.getBinding();for(let de=0;de<qt.length;de++){let We=qt[de].camera;if(We){let yt=m[We];yt||(yt=new Wa,m[We]=yt);let an=p.getCameraImage(We);yt.sourceTexture=an}}}}for(let qt=0;qt<R.length;qt++){let ae=P[qt],St=R[qt];ae!==null&&St!==void 0&&St.update(ae,rt,l||o)}it&&it(tt,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),x=null}let te=new hp;te.setAnimationLoop(Mt),this.setAnimationLoop=function(tt){it=tt},this.dispose=function(){}}},wv=new en,yp=new un;yp.set(-1,0,0,0,1,0,0,0,1);function Ev(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Ju(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,M,T,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),p(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&d(f,m,_)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?c(f,m,M,T):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Zi&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Zi&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let M=t.get(m),T=M.envMap,_=M.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(wv.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(yp),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,M,T){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=T*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function d(f,m,M){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zi&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let M=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tv(i,t,e,n){let s={},r={};function o(M,T){let _=T.program;n.uniformBlockBinding(M,_,s[M.id])}function a(M,T){let _=s[M.id];_===void 0&&(x(M),_=c(M),s[M.id]=_,M.addEventListener("dispose",f));let R=T.program;n.updateUBOMapping(M,R);let P=t.render.frame;r[M.id]!==P&&(l(M),r[M.id]=P)}function c(M){let T=i.createBuffer(),_=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(M){let T=s[M.id],_=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let P=0,g=_.length;P<g;P++){let v=_[P];if(Array.isArray(v))for(let F=0,w=v.length;F<w;F++)h(v[F],P,F,R);else h(v,P,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,_,R){if(u(M,T,_,R)===!0){let P=M.__offset,g=M.value;if(Array.isArray(g)){let v=0;for(let F=0;F<g.length;F++){let w=g[F],B=y(w,!0);p(w,M.__data,v),v+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,M.__data)}}function p(M,T,_){typeof M=="number"||typeof M=="boolean"?T[_]=M:M.isMatrix3?(T[_]=M.elements[0],T[_+1]=M.elements[1],T[_+2]=M.elements[2],T[_+3]=0,T[_+4]=M.elements[3],T[_+5]=M.elements[4],T[_+6]=M.elements[5],T[_+7]=0,T[_+8]=M.elements[6],T[_+9]=M.elements[7],T[_+10]=M.elements[8],T[_+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-_),_):M.toArray(T,_)}function u(M,T,_,R){let P=M.value,g=T+"_"+_;if(Array.isArray(P)){R[g]===void 0&&(R[g]=[]);let v=R[g],F=!1;for(let w=0;w<P.length;w++)d(P[w],v,w)===!0&&(F=!0);return F}return d(P,R,g)}function d(M,T,_){if(T[_]===void 0)return typeof M=="number"||typeof M=="boolean"?T[_]=M:ArrayBuffer.isView(M)?T[_]=M.slice():T[_]=M.clone(),!0;{let R=T[_];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function x(M){let T=M.uniforms,_=0,R=16;for(let g=0,v=T.length;g<v;g++){let F=Array.isArray(T[g])?T[g]:[T[g]];for(let w=0,B=F.length;w<B;w++){let k=F[w],Q=Array.isArray(k.value)?k.value:[k.value],U=Array.isArray(T[g])||Array.isArray(k.value),et=_;for(let V=0,ct=Q.length;V<ct;V++){let q=Q[V],j=y(q,U),it=_%R,Mt=it%j.boundary,te=it+Mt;_+=Mt,te!==0&&R-te<j.storage&&(_+=R-te),V===0&&(et=_),_+=j.storage}let lt=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new lt((_-et)/Float32Array.BYTES_PER_ELEMENT),k.__offset=et}}let P=_%R;return P>0&&(_+=R-P),M.__size=_,M.__cache={},this}function y(M,T){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function f(M){let T=M.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var Av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),or=null;function Cv(){return or===null&&(or=new Sr(Av,16,16,qr,yi),or.name="DFG_LUT",or.minFilter=hs,or.magFilter=hs,or.wrapS=ir,or.wrapT=ir,or.generateMipmaps=!1,or.needsUpdate=!0),or}var Ph=class{constructor(t={}){let{canvas:e=Uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ns}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let y=d,f=new Set([Jc,Kc,Zc]),m=new Set([ns,Js,sa,Ar,Xc,qc]),M=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},R=null,P=null,g=[],v=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,B=!1,k=null,Q=null,U=null,et=null;this._outputColorSpace=ls;let lt=0,V=0,ct=null,q=-1,j=null,it=new fi,Mt=new fi,te=null,tt=new Ot(0),rt=0,qt=e.width,ae=e.height,St=1,xe=null,He=null,de=new fi(0,0,qt,ae),We=new fi(0,0,qt,ae),yt=!1,an=new Or,ti=new Mc,Sn=!1,Wn=!1,pn=new en,oi=new C,qn=new fi,Gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function nn(){return ct===null?St:1}let D=n;function It(E,G){return e.getContext(E,G)}let ln,kt,ot,Te,Se,ve,A,S,K,Ct,ft,Nt,wt,dt,at,Rt,O,ht,st,Yt,At,Ft,ye;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",je,!1),e.addEventListener("webglcontextcreationerror",ee,!1),D===null){let G="webgl2";if(D=It(G,E),D===null)throw It(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(E){throw e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",je,!1),e.removeEventListener("webglcontextcreationerror",ee,!1),tn("WebGLRenderer: "+E.message),E}function De(){ln=new zx(D),ln.init(),At=new Mv(D,ln),kt=new Cx(D,ln,t,At),ot=new vv(D,ln),kt.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),Q=D.createFramebuffer(),U=D.createFramebuffer(),et=D.createFramebuffer(),Te=new Vx(D),Se=new rv,ve=new yv(D,ln,ot,Se,kt,At,Te),A=new Bx(w),S=new Wm(D),Ft=new Tx(D,S),K=new kx(D,S,Te,Ft),Ct=new Wx(D,K,S,Ft,Te),ht=new Hx(D,kt,ve),at=new Rx(Se),ft=new sv(w,A,ln,kt,Ft,at),Nt=new Ev(w,Se),wt=new av,dt=new fv(ln),O=new Ex(w,A,ot,Ct,x,c),Rt=new _v(w,Ct,kt),ye=new Tv(D,Te,kt,ot),st=new Ax(D,ln,Te),Yt=new Gx(D,ln,Te),Te.programs=ft.programs,w.capabilities=kt,w.extensions=ln,w.properties=Se,w.renderLists=wt,w.shadowMap=Rt,w.state=ot,w.info=Te}y!==ns&&(F=new qx(y,e.width,e.height,a,s,r));let _t=new pd(w,D);this.xr=_t,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=ln.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ln.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E!==void 0&&(St=E,this.setSize(qt,ae,!1))},this.getSize=function(E){return E.set(qt,ae)},this.setSize=function(E,G,nt=!0){if(_t.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}qt=E,ae=G,e.width=Math.floor(E*St),e.height=Math.floor(G*St),nt===!0&&(e.style.width=E+"px",e.style.height=G+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(qt*St,ae*St).floor()},this.setDrawingBufferSize=function(E,G,nt){qt=E,ae=G,St=nt,e.width=Math.floor(E*nt),e.height=Math.floor(G*nt),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(y===ns){tn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(it)},this.getViewport=function(E){return E.copy(de)},this.setViewport=function(E,G,nt,Z){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,G,nt,Z),ot.viewport(it.copy(de).multiplyScalar(nn()).round())},this.getScissor=function(E){return E.copy(We)},this.setScissor=function(E,G,nt,Z){E.isVector4?We.set(E.x,E.y,E.z,E.w):We.set(E,G,nt,Z),ot.scissor(Mt.copy(We).multiplyScalar(nn()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(E){ot.setScissorTest(yt=E)},this.setOpaqueSort=function(E){xe=E},this.setTransparentSort=function(E){He=E},this.getClearColor=function(E){return E.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,nt=!0){let Z=0;if(E){let J=!1;if(ct!==null){let Bt=ct.texture.format;J=f.has(Bt)}if(J){let Bt=ct.texture.type,re=m.has(Bt),Pt=O.getClearColor(),jt=O.getClearAlpha(),be=Pt.r,Xe=Pt.g,yn=Pt.b;re?(M[0]=be,M[1]=Xe,M[2]=yn,M[3]=jt,D.clearBufferuiv(D.COLOR,0,M)):(T[0]=be,T[1]=Xe,T[2]=yn,T[3]=jt,D.clearBufferiv(D.COLOR,0,T))}else Z|=D.COLOR_BUFFER_BIT}G&&(Z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",je,!1),e.removeEventListener("webglcontextcreationerror",ee,!1),O.dispose(),wt.dispose(),dt.dispose(),ve.dispose(),Se.dispose(),A.dispose(),Ct.dispose(),K.dispose(),Ft.dispose(),ye.dispose(),ft.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Fs),_t.removeEventListener("sessionend",Ki),Ii.stop()};function Ae(E){E.preventDefault(),Na("WebGLRenderer: Context Lost."),B=!0}function je(){Na("WebGLRenderer: Context Restored."),B=!1;let E=Te.autoReset,G=Rt.enabled,nt=Rt.autoUpdate,Z=Rt.needsUpdate,J=Rt.type;De(),Te.autoReset=E,Rt.enabled=G,Rt.autoUpdate=nt,Rt.needsUpdate=Z,Rt.type=J}function ee(E){tn("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function In(E){let G=E.target;G.removeEventListener("dispose",In),Nn(G)}function Nn(E){ei(E),Se.remove(E)}function ei(E){let G=Se.get(E).programs;G!==void 0&&(G.forEach(function(nt){ft.releaseProgram(nt)}),E.isShaderMaterial&&ft.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,nt,Z,J,Bt){G===null&&(G=Gn);let re=J.isMesh&&J.matrixWorld.determinantAffine()<0,Pt=tr(E,G,nt,Z,J);ot.setMaterial(Z,re);let jt=nt.index,be=1;if(Z.wireframe===!0){if(jt=K.getWireframeAttribute(nt),jt===void 0)return;be=2}let Xe=nt.drawRange,yn=nt.attributes.position,$t=Xe.start*be,_n=(Xe.start+Xe.count)*be;Bt!==null&&($t=Math.max($t,Bt.start*be),_n=Math.min(_n,(Bt.start+Bt.count)*be)),jt!==null?($t=Math.max($t,0),_n=Math.min(_n,jt.count)):yn!=null&&($t=Math.max($t,0),_n=Math.min(_n,yn.count));let ni=_n-$t;if(ni<0||ni===1/0)return;Ft.setup(J,Z,Pt,nt,jt);let Un,Dn=st;if(jt!==null&&(Un=S.get(jt),Dn=Yt,Dn.setIndex(Un)),J.isMesh)Z.wireframe===!0?(ot.setLineWidth(Z.wireframeLinewidth*nn()),Dn.setMode(D.LINES)):Dn.setMode(D.TRIANGLES);else if(J.isLine){let Si=Z.linewidth;Si===void 0&&(Si=1),ot.setLineWidth(Si*nn()),J.isLineSegments?Dn.setMode(D.LINES):J.isLineLoop?Dn.setMode(D.LINE_LOOP):Dn.setMode(D.LINE_STRIP)}else J.isPoints?Dn.setMode(D.POINTS):J.isSprite&&Dn.setMode(D.TRIANGLES);if(J.isBatchedMesh)if(ln.get("WEBGL_multi_draw"))Dn.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Si=J._multiDrawStarts,fe=J._multiDrawCounts,bi=J._multiDrawCount,mn=jt?S.get(jt).bytesPerElement:1,pe=Se.get(Z).currentProgram.getUniforms();for(let Pe=0;Pe<bi;Pe++)pe.setValue(D,"_gl_DrawID",Pe),Dn.render(Si[Pe]/mn,fe[Pe])}else if(J.isInstancedMesh)Dn.renderInstances($t,ni,J.count);else if(nt.isInstancedBufferGeometry){let Si=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,fe=Math.min(nt.instanceCount,Si);Dn.renderInstances($t,ni,fe)}else Dn.render($t,ni)};function Qs(E,G,nt,Z){k!==null&&E.isNodeMaterial&&k.setObject(Z,E),Sn===!0&&at.setState(E,nt,!1),E.transparent===!0&&E.side===Xi&&E.forceSinglePass===!1?(E.side=Zi,E.needsUpdate=!0,xn(E,G,Z),E.side=Wr,E.needsUpdate=!0,xn(E,G,Z),E.side=Xi):xn(E,G,Z)}this.compile=function(E,G,nt=null){nt===null&&(nt=E),k!==null&&k.renderStart(E,G,nt),P=dt.get(nt),P.init(G),v.push(P),nt.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(P.pushLight(J),J.castShadow&&P.pushShadow(J))}),E!==nt&&E.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(P.pushLight(J),J.castShadow&&P.pushShadow(J))}),P.setupLights(),k!==null&&k.updateLights(P.state.lightsArray),Wn=this.localClippingEnabled,Sn=at.init(this.clippingPlanes,Wn),Sn===!0&&at.setGlobalState(this.clippingPlanes,G),k!==null&&Rt.render(P.state.shadowsArray,nt,G);let Z=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Bt=J.material;if(Bt)if(Array.isArray(Bt))for(let re=0;re<Bt.length;re++){let Pt=Bt[re];Qs(Pt,nt,G,J),Z.add(Pt)}else Qs(Bt,nt,G,J),Z.add(Bt)}),P=v.pop(),k!==null&&k.renderEnd(),Z},this.compileAsync=function(E,G,nt=null){let Z=this.compile(E,G,nt);return new Promise(J=>{function Bt(){if(Z.forEach(function(re){let jt=Se.get(re).currentProgram;(jt===void 0||jt.isReady())&&Z.delete(re)}),Z.size===0){J(E);return}setTimeout(Bt,10)}ln.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Yi=null;function $r(E){Yi&&Yi(E)}function Fs(){Ii.stop()}function Ki(){Ii.start()}let Ii=new hp;Ii.setAnimationLoop($r),typeof self!="undefined"&&Ii.setContext(self),this.setAnimationLoop=function(E){Yi=E,_t.setAnimationLoop(E),E===null?Ii.stop():Ii.start()},_t.addEventListener("sessionstart",Fs),_t.addEventListener("sessionend",Ki),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){tn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(E,G);let nt=_t.enabled===!0&&_t.isPresenting===!0,Z=F!==null&&(ct===null||nt)&&F.begin(w,ct);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(G),G=_t.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,G,ct),P=dt.get(E,v.length),P.init(G),P.state.textureUnits=ve.getTextureUnits(),v.push(P),pn.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ti.setFromArrayCamera(G):an.setFromProjectionMatrix(pn,Is,G.reversedDepth),Wn=this.localClippingEnabled,Sn=at.init(this.clippingPlanes,Wn),R=wt.get(E,g.length),R.init(),g.push(R),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let re=w.xr.getDepthSensingMesh();re!==null&&Os(re,G,-1/0,w.sortObjects)}Os(E,G,0,w.sortObjects),R.finish(),k!==null&&k.updateLights(P.state.lightsArray),w.sortObjects===!0&&R.sort(xe,He),me=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,me&&O.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Sn===!0&&at.beginShadows();let J=P.state.shadowsArray;if(Rt.render(J,E,G),Sn===!0&&at.endShadows(),(Z&&F.hasRenderPass())===!1){let re=R.opaque,Pt=R.transmissive;if(P.setupLights(),G.isArrayCamera){let jt=G.cameras;if(Pt.length>0)for(let be=0,Xe=jt.length;be<Xe;be++){let yn=jt[be];ss(re,Pt,E,yn)}me&&O.render(E);for(let be=0,Xe=jt.length;be<Xe;be++){let yn=jt[be];gi(R,E,yn,yn.viewport)}}else Pt.length>0&&ss(re,Pt,E,G),me&&O.render(E),gi(R,E,G)}ct!==null&&V===0&&(ve.updateMultisampleRenderTarget(ct),ve.updateRenderTargetMipmap(ct)),Z&&F.end(w),E.isScene===!0&&E.onAfterRender(w,E,G),Ft.resetDefaultState(),q=-1,j=null,v.pop(),v.length>0?(P=v[v.length-1],ve.setTextureUnits(P.state.textureUnits),Sn===!0&&at.setGlobalState(w.clippingPlanes,P.state.camera)):P=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,k!==null&&k.renderEnd()};function Os(E,G,nt,Z){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)nt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)P.pushLight(E),E.castShadow&&P.pushShadow(E);else if(E.isSprite){let re=G.isArrayCamera?ti:an;if(!E.frustumCulled||E.intersectsFrustum(re)){Z&&qn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pn);let Pt=Ct.update(E),jt=E.material;jt.visible&&R.push(E,Pt,jt,nt,qn.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let re=G.isArrayCamera?ti:an;if(!E.frustumCulled||E.intersectsFrustum(re)){let Pt=Ct.update(E),jt=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qn.copy(E.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),qn.copy(Pt.boundingSphere.center)),qn.applyMatrix4(E.matrixWorld).applyMatrix4(pn)),Array.isArray(jt)){let be=Pt.groups;for(let Xe=0,yn=be.length;Xe<yn;Xe++){let $t=be[Xe],_n=jt[$t.materialIndex];_n&&_n.visible&&R.push(E,Pt,_n,nt,qn.z,$t,G)}}else jt.visible&&R.push(E,Pt,jt,nt,qn.z,null,G)}}}let Bt=E.children;for(let re=0,Pt=Bt.length;re<Pt;re++)Os(Bt[re],G,nt,Z)}function gi(E,G,nt,Z){let{opaque:J,transmissive:Bt,transparent:re}=E;P.setupLightsView(nt),Sn===!0&&at.setGlobalState(w.clippingPlanes,nt),Z&&ot.viewport(it.copy(Z)),J.length>0&&H(J,G,nt),Bt.length>0&&H(Bt,G,nt),re.length>0&&H(re,G,nt),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function ss(E,G,nt,Z){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[Z.id]===void 0){let $t=ln.has("EXT_color_buffer_half_float")||ln.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[Z.id]=new pi(1,1,{generateMipmaps:!0,type:$t?yi:ns,minFilter:Tr,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:An.workingColorSpace})}let Bt=P.state.transmissionRenderTarget[Z.id],re=Z.viewport||it;Bt.setSize(re.z*w.transmissionResolutionScale,re.w*w.transmissionResolutionScale);let Pt=w.getRenderTarget(),jt=w.getActiveCubeFace(),be=w.getActiveMipmapLevel();w.setRenderTarget(Bt),w.getClearColor(tt),rt=w.getClearAlpha(),rt<1&&w.setClearColor(16777215,.5),w.clear(),me&&O.render(nt);let Xe=w.toneMapping;w.toneMapping=rr;let yn=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),P.setupLightsView(Z),Sn===!0&&at.setGlobalState(w.clippingPlanes,Z),H(E,nt,Z),ve.updateMultisampleRenderTarget(Bt),ve.updateRenderTargetMipmap(Bt),ln.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let _n=0,ni=G.length;_n<ni;_n++){let Un=G[_n],{object:Dn,geometry:Si,material:fe,group:bi}=Un;if(fe.side===Xi&&Dn.layers.test(Z.layers)){let mn=fe.side;fe.side=Zi,fe.needsUpdate=!0,Ue(Dn,nt,Z,Si,fe,bi),fe.side=mn,fe.needsUpdate=!0,$t=!0}}$t===!0&&(ve.updateMultisampleRenderTarget(Bt),ve.updateRenderTargetMipmap(Bt))}w.setRenderTarget(Pt,jt,be),w.setClearColor(tt,rt),yn!==void 0&&(Z.viewport=yn),w.toneMapping=Xe}function H(E,G,nt){let Z=G.isScene===!0?G.overrideMaterial:null;for(let J=0,Bt=E.length;J<Bt;J++){let re=E[J],{object:Pt,geometry:jt,group:be}=re,Xe=re.material;Xe.allowOverride===!0&&Z!==null&&(Xe=Z),Pt.layers.test(nt.layers)&&Ue(Pt,G,nt,jt,Xe,be)}}function Ue(E,G,nt,Z,J,Bt){k!==null&&J.isNodeMaterial&&k.setObject(E,J),E.onBeforeRender(w,G,nt,Z,J,Bt),E.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(w,G,nt,Z,E,Bt),J.transparent===!0&&J.side===Xi&&J.forceSinglePass===!1?(J.side=Zi,J.needsUpdate=!0,w.renderBufferDirect(nt,G,Z,J,E,Bt),J.side=Wr,J.needsUpdate=!0,w.renderBufferDirect(nt,G,Z,J,E,Bt),J.side=Xi):w.renderBufferDirect(nt,G,Z,J,E,Bt),E.onAfterRender(w,G,nt,Z,J,Bt)}function jn(E){let G=0;for(let nt of E)nt.texture!==null&&G++;return G}function xn(E,G,nt){G.isScene!==!0&&(G=Gn);let Z=Se.get(E),J=P.state.lights,Bt=P.state.shadowsArray,re=J.state.version,Pt=ft.getParameters(E,J.state,Bt,G,nt,P.state.lightProbeGridArray),jt=ft.getProgramCacheKey(Pt),be=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let Xe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=A.get(E.envMap||Z.environment,Xe),Z.envMapRotation=Z.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,be===void 0&&(E.addEventListener("dispose",In),be=new Map,Z.programs=be,Z.programVariants=new Map);let yn=be.get(jt);if(yn!==void 0){if(Z.currentProgram===yn&&Z.lightsStateVersion===re)return Bn(E,Pt),yn}else Pt.uniforms=ft.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,nt,Pt),E.onBeforeCompile(Pt,w),yn=ft.acquireProgram(Pt,jt),be.set(jt,yn),Z.uniforms=Pt.uniforms;let $t=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&($t.clippingPlanes=at.uniform),Bn(E,Pt),Z.needsLights=_s(E),Z.lightsStateVersion=re,Z.needsLights&&($t.ambientLightColor.value=J.state.ambient,$t.lightProbe.value=J.state.probe,$t.sunLights.value=J.state.sun,$t.sunLightShadows.value=J.state.sunShadow,$t.directionalLights.value=J.state.directional,$t.directionalLightShadows.value=J.state.directionalShadow,$t.spotLights.value=J.state.spot,$t.spotLightShadows.value=J.state.spotShadow,$t.rectAreaLights.value=J.state.rectArea,$t.ltc_1.value=J.state.rectAreaLTC1,$t.ltc_2.value=J.state.rectAreaLTC2,$t.pointLights.value=J.state.point,$t.pointLightShadows.value=J.state.pointShadow,$t.hemisphereLights.value=J.state.hemi,$t.sunShadowMatrix.value=J.state.sunShadowMatrix,$t.sunShadowCascade.value=J.state.sunShadowCascade,$t.directionalShadowMatrix.value=J.state.directionalShadowMatrix,$t.spotLightMatrix.value=J.state.spotLightMatrix,$t.spotLightMap.value=J.state.spotLightMap,$t.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=jn(P.state.lightProbeGridArray),Z.currentProgram=yn,Z.uniformsList=null,yn}function Rn(E,G,nt,Z,J){let Bt=Se.get(E),re=Bt.currentProgram.id+","+Z+","+J,Pt=Bt.programVariants.get(re);return Pt===void 0?(Pt=xn(E,G,nt),Bt.programVariants.set(re,Pt)):(Bt.currentProgram=Pt,Bt.uniformsList=null,Bt.outputColorSpace=Z,Bt.toneMapping=J),Pt}function Bs(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=ra.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Bn(E,G){let nt=Se.get(E);nt.outputColorSpace=G.outputColorSpace,nt.batching=G.batching,nt.batchingColor=G.batchingColor,nt.instancing=G.instancing,nt.instancingColor=G.instancingColor,nt.instancingMorph=G.instancingMorph,nt.skinning=G.skinning,nt.morphTargets=G.morphTargets,nt.morphNormals=G.morphNormals,nt.morphColors=G.morphColors,nt.morphTargetsCount=G.morphTargetsCount,nt.numClippingPlanes=G.numClippingPlanes,nt.numIntersection=G.numClipIntersection,nt.vertexAlphas=G.vertexAlphas,nt.vertexTangents=G.vertexTangents,nt.toneMapping=G.toneMapping}function tr(E,G,nt,Z,J){G.isScene!==!0&&(G=Gn),ve.resetTextureUnits();let Bt=G.fog,re=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Pt=ct===null?w.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:An.workingColorSpace,jt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,be=A.get(Z.envMap||re,jt),Xe=Z.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,yn=!!nt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),$t=!!nt.morphAttributes.position,_n=!!nt.morphAttributes.normal,ni=!!nt.morphAttributes.color,Un=rr;Z.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Un=w.toneMapping);let Dn=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Si=Dn!==void 0?Dn.length:0,fe=Se.get(Z),bi=P.state.lights;if(Sn===!0&&(Wn===!0||E!==j)){let Ze=E===j&&Z.id===q;at.setState(Z,E,Ze)}let mn=!1,pe=!1;Z.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==bi.state.version||J.isBatchedMesh&&fe.batching===!1||!J.isBatchedMesh&&fe.batching===!0||J.isBatchedMesh&&fe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&fe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&fe.instancing===!1||!J.isInstancedMesh&&fe.instancing===!0||J.isSkinnedMesh&&fe.skinning===!1||!J.isSkinnedMesh&&fe.skinning===!0||J.isInstancedMesh&&fe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&fe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&fe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&fe.instancingMorph===!1&&J.morphTexture!==null||fe.envMap!==be||Z.fog===!0&&fe.fog!==Bt||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==at.numPlanes||fe.numIntersection!==at.numIntersection)||fe.vertexAlphas!==Xe||fe.vertexTangents!==yn||fe.morphTargets!==$t||fe.morphNormals!==_n||fe.morphColors!==ni||fe.morphTargetsCount!==Si||fe.numLightProbeGrids!==jn(P.state.lightProbeGridArray)?mn=!0:(fe.outputColorSpace!==Pt||fe.toneMapping!==Un)&&(pe=!0):(mn=!0,fe.__version=Z.version);let Pe=fe.currentProgram;(mn===!0||pe===!0)&&(Pe=pe===!0?Rn(Z,G,J,Pt,Un):xn(Z,G,J),k&&Z.isNodeMaterial&&k.onUpdateProgram(Z,Pe,fe));let Mn=!1,ze=!1,ii=!1,Dt=Pe.getUniforms(),si=fe.uniforms;if(ot.useProgram(Pe.program)&&(Mn=!0,ze=!0,ii=!0),Z.id!==q&&(q=Z.id,ze=!0),Mn||j!==E){ot.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Dt.setValue(D,"projectionMatrix",E.projectionMatrix),Dt.setValue(D,"viewMatrix",E.matrixWorldInverse);let vn=Dt.map.cameraPosition;vn!==void 0&&vn.setValue(D,oi.setFromMatrixPosition(E.matrixWorld)),kt.logarithmicDepthBuffer&&Dt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Dt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,ze=!0,ii=!0)}if(fe.needsLights&&(bi.state.sunShadowMap.length>0&&Dt.setValue(D,"sunShadowMap",bi.state.sunShadowMap,ve),bi.state.directionalShadowMap.length>0&&Dt.setValue(D,"directionalShadowMap",bi.state.directionalShadowMap,ve),bi.state.spotShadowMap.length>0&&Dt.setValue(D,"spotShadowMap",bi.state.spotShadowMap,ve),bi.state.pointShadowMap.length>0&&Dt.setValue(D,"pointShadowMap",bi.state.pointShadowMap,ve)),J.isSkinnedMesh){Dt.setOptional(D,J,"bindMatrix"),Dt.setOptional(D,J,"bindMatrixInverse");let Ze=J.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Dt.setValue(D,"boneTexture",Ze.boneTexture,ve))}J.isBatchedMesh&&(Dt.setOptional(D,J,"batchingTexture"),Dt.setValue(D,"batchingTexture",J._matricesTexture,ve),Dt.setOptional(D,J,"batchingIdTexture"),Dt.setValue(D,"batchingIdTexture",J._indirectTexture,ve),Dt.setOptional(D,J,"batchingColorTexture"),J._colorsTexture!==null&&Dt.setValue(D,"batchingColorTexture",J._colorsTexture,ve));let ki=nt.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&ht.update(J,nt,Pe),(ze||fe.receiveShadow!==J.receiveShadow)&&(fe.receiveShadow=J.receiveShadow,Dt.setValue(D,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(si.envMapIntensity.value=G.environmentIntensity),si.dfgLUT!==void 0&&(si.dfgLUT.value=Cv()),ze){if(Dt.setValue(D,"toneMappingExposure",w.toneMappingExposure),fe.needsLights&&cn(si,ii),Bt&&Z.fog===!0&&Nt.refreshFogUniforms(si,Bt),Nt.refreshMaterialUniforms(si,Z,St,ae,P.state.transmissionRenderTarget[E.id]),fe.needsLights&&fe.numLightProbeGrids>0){let Ze=_,vn=0;for(let Gi of P.state.lightProbeGridArray)Gi.texture!==null&&(Ze.textures[vn]=Gi.texture,Ze.min[vn]=Gi.boundingBox.min,Ze.max[vn]=Gi.boundingBox.max,Ze.resolution[vn]=Gi.resolution,vn++);for(let Gi in Ze)Ze[Gi].length=vn;si.probesSH.value=Ze.textures,si.probesMin.value=Ze.min,si.probesMax.value=Ze.max,si.probesResolution.value=Ze.resolution}ra.upload(D,Bs(fe),si,ve)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ra.upload(D,Bs(fe),si,ve),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Dt.setValue(D,"center",J.center),Dt.setValue(D,"modelViewMatrix",J.modelViewMatrix),Dt.setValue(D,"normalMatrix",J.normalMatrix),Dt.setValue(D,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Ze=Z.uniformsGroups;for(let vn=0,Gi=Ze.length;vn<Gi;vn++){let Ui=Ze[vn];ye.update(Ui,Pe),ye.bind(Ui,Pe)}}return Pe}function cn(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function _s(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return lt},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(E,G,nt){let Z=Se.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Se.get(E.texture).__webglTexture=G,Se.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:nt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let nt=Se.get(E);nt.__webglFramebuffer=G,nt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,nt=0){ct=E,lt=G,V=nt;let Z=null,J=!1,Bt=!1;if(E){let Pt=Se.get(E);if(Pt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(D.FRAMEBUFFER,Pt.__webglFramebuffer),it.copy(E.viewport),Mt.copy(E.scissor),te=E.scissorTest,ot.viewport(it),ot.scissor(Mt),ot.setScissorTest(te),q=-1;return}else if(Pt.__webglFramebuffer===void 0)ve.setupRenderTarget(E);else if(Pt.__hasExternalTextures)ve.rebindTextures(E,Se.get(E.texture).__webglTexture,Se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xe=E.depthTexture;if(Pt.__boundDepthTexture!==Xe){if(Xe!==null&&Se.has(Xe)&&(E.width!==Xe.image.width||E.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(E)}}let jt=E.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Bt=!0);let be=Se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(be[G])?Z=be[G][nt]:Z=be[G],J=!0):E.samples>0&&ve.useMultisampledRTT(E)===!1?Z=Se.get(E).__webglMultisampledFramebuffer:Array.isArray(be)?Z=be[nt]:Z=be,it.copy(E.viewport),Mt.copy(E.scissor),te=E.scissorTest}else it.copy(de).multiplyScalar(St).floor(),Mt.copy(We).multiplyScalar(St).floor(),te=yt;if(nt!==0&&(Z=Q),ot.bindFramebuffer(D.FRAMEBUFFER,Z)&&ot.drawBuffers(E,Z),ot.viewport(it),ot.scissor(Mt),ot.setScissorTest(te),J){let Pt=Se.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pt.__webglTexture,nt)}else if(Bt){let Pt=G;for(let jt=0;jt<E.textures.length;jt++){let be=Se.get(E.textures[jt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+jt,be.__webglTexture,nt,Pt)}}else if(E!==null&&nt!==0){let Pt=Se.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pt.__webglTexture,nt)}q=-1};function ur(E){let G=Se.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=kt.textureFormatReadable(E.format),G.__typeReadable=kt.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,nt,Z,J,Bt,re,Pt=0){if(!(E&&E.isWebGLRenderTarget)){tn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&re!==void 0&&(jt=jt[re],Array.isArray(jt)&&(jt=jt[0])),jt){ot.bindFramebuffer(D.FRAMEBUFFER,jt);try{let be=E.textures[Pt],Xe=be.format,yn=be.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Pt);let $t=ur(be);if($t.__formatReadable===!1){tn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){tn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-Z&&nt>=0&&nt<=E.height-J&&D.readPixels(G,nt,Z,J,At.convert(Xe),At.convert(yn),Bt)}finally{let be=ct!==null?Se.get(ct).__webglFramebuffer:null;ot.bindFramebuffer(D.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(E,G,nt,Z,J,Bt,re,Pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&re!==void 0&&(jt=jt[re],Array.isArray(jt)&&(jt=jt[0])),jt)if(G>=0&&G<=E.width-Z&&nt>=0&&nt<=E.height-J){ot.bindFramebuffer(D.FRAMEBUFFER,jt);let be=E.textures[Pt],Xe=be.format,yn=be.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Pt);let $t=ur(be);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _n=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,_n),D.bufferData(D.PIXEL_PACK_BUFFER,Bt.byteLength,D.STREAM_READ),D.readPixels(G,nt,Z,J,At.convert(Xe),At.convert(yn),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let ni=ct!==null?Se.get(ct).__webglFramebuffer:null;ot.bindFramebuffer(D.FRAMEBUFFER,ni);let Un=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Of(D,Un,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,_n),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Bt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(_n),D.deleteSync(Un),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,nt=0){let Z=Math.pow(2,-nt),J=Math.floor(E.image.width*Z),Bt=Math.floor(E.image.height*Z),re=G!==null?G.x:0,Pt=G!==null?G.y:0;ve.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,nt,0,0,re,Pt,J,Bt),ot.unbindTexture()},this.copyTextureToTexture=function(E,G,nt=null,Z=null,J=0,Bt=0){let re,Pt,jt,be,Xe,yn,$t,_n,ni,Un=E.isCompressedTexture?E.mipmaps[Bt]:E.image;if(nt!==null)re=nt.max.x-nt.min.x,Pt=nt.max.y-nt.min.y,jt=nt.isBox3?nt.max.z-nt.min.z:1,be=nt.min.x,Xe=nt.min.y,yn=nt.isBox3?nt.min.z:0;else{let Dt=Math.pow(2,-J);re=Math.floor(Un.width*Dt),Pt=Math.floor(Un.height*Dt),E.isDataArrayTexture?jt=Un.depth:E.isData3DTexture?jt=Math.floor(Un.depth*Dt):jt=1,be=0,Xe=0,yn=0}Z!==null?($t=Z.x,_n=Z.y,ni=Z.z):($t=0,_n=0,ni=0);let Dn=At.convert(G.format),Si=At.convert(G.type),fe;G.isData3DTexture?(ve.setTexture3D(G,0),fe=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ve.setTexture2DArray(G,0),fe=D.TEXTURE_2D_ARRAY):(ve.setTexture2D(G,0),fe=D.TEXTURE_2D),ot.activeTexture(D.TEXTURE0),ot.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),ot.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ot.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let bi=ot.getParameter(D.UNPACK_ROW_LENGTH),mn=ot.getParameter(D.UNPACK_IMAGE_HEIGHT),pe=ot.getParameter(D.UNPACK_SKIP_PIXELS),Pe=ot.getParameter(D.UNPACK_SKIP_ROWS),Mn=ot.getParameter(D.UNPACK_SKIP_IMAGES);ot.pixelStorei(D.UNPACK_ROW_LENGTH,Un.width),ot.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Un.height),ot.pixelStorei(D.UNPACK_SKIP_PIXELS,be),ot.pixelStorei(D.UNPACK_SKIP_ROWS,Xe),ot.pixelStorei(D.UNPACK_SKIP_IMAGES,yn);let ze=E.isDataArrayTexture||E.isData3DTexture,ii=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let Dt=Se.get(E),si=Se.get(G),ki=Se.get(Dt.__renderTarget),Ze=Se.get(si.__renderTarget);ot.bindFramebuffer(D.READ_FRAMEBUFFER,ki.__webglFramebuffer),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let vn=0;vn<jt;vn++)ze&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(E).__webglTexture,J,yn+vn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(G).__webglTexture,Bt,ni+vn)),D.blitFramebuffer(be,Xe,be+re,Xe+Pt,$t,_n,$t+re,_n+Pt,D.DEPTH_BUFFER_BIT,D.NEAREST);ot.bindFramebuffer(D.READ_FRAMEBUFFER,null),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||Se.has(E)){let Dt=Se.get(E),si=Se.get(G);ot.bindFramebuffer(D.READ_FRAMEBUFFER,U),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,et);for(let ki=0;ki<jt;ki++)ze?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.__webglTexture,J,yn+ki):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dt.__webglTexture,J),ii?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,si.__webglTexture,Bt,ni+ki):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,si.__webglTexture,Bt),J!==0?D.blitFramebuffer(be,Xe,be+re,Xe+Pt,$t,_n,$t+re,_n+Pt,D.COLOR_BUFFER_BIT,D.NEAREST):ii?D.copyTexSubImage3D(fe,Bt,$t,_n,ni+ki,be,Xe,re,Pt):D.copyTexSubImage2D(fe,Bt,$t,_n,be,Xe,re,Pt);ot.bindFramebuffer(D.READ_FRAMEBUFFER,null),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ii?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(fe,Bt,$t,_n,ni,re,Pt,jt,Dn,Si,Un.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(fe,Bt,$t,_n,ni,re,Pt,jt,Dn,Un.data):D.texSubImage3D(fe,Bt,$t,_n,ni,re,Pt,jt,Dn,Si,Un):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Bt,$t,_n,re,Pt,Dn,Si,Un.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Bt,$t,_n,Un.width,Un.height,Dn,Un.data):D.texSubImage2D(D.TEXTURE_2D,Bt,$t,_n,re,Pt,Dn,Si,Un);ot.pixelStorei(D.UNPACK_ROW_LENGTH,bi),ot.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mn),ot.pixelStorei(D.UNPACK_SKIP_PIXELS,pe),ot.pixelStorei(D.UNPACK_SKIP_ROWS,Pe),ot.pixelStorei(D.UNPACK_SKIP_IMAGES,Mn),Bt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&D.generateMipmap(fe),ot.unbindTexture()},this.initRenderTarget=function(E){Se.get(E).__webglFramebuffer===void 0&&ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ve.setTextureCube(E,0):E.isData3DTexture?ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ve.setTexture2DArray(E,0):ve.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){lt=0,V=0,ct=null,ot.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=An._getDrawingBufferColorSpace(t),e.unpackColorSpace=An._getUnpackColorSpace()}};var Mp={type:"change"},gd={type:"start"},bp={type:"end"},Lh=new Fr,Sp=new cs,Rv=Math.cos(70*ui.DEG2RAD),Bi=new C,xs=2*Math.PI,Kn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},md=1e-6,Nh=class extends Qa{constructor(t,e=null){super(t,e),this.state=Kn.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vr.ROTATE,MIDDLE:Vr.DOLLY,RIGHT:Vr.PAN},this.touches={ONE:Hr.ROTATE,TWO:Hr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Ci,this._lastTargetPosition=new C,this._quat=new Ci().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Er,this._sphericalDelta=new Er,this._scale=1,this._panOffset=new C,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new C,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Iv.bind(this),this._onPointerDown=Pv.bind(this),this._onPointerUp=Dv.bind(this),this._onContextMenu=zv.bind(this),this._onMouseWheel=Uv.bind(this),this._onKeyDown=Fv.bind(this),this._onTouchStart=Ov.bind(this),this._onTouchMove=Bv.bind(this),this._onMouseDown=Lv.bind(this),this._onMouseMove=Nv.bind(this),this._interceptControlDown=kv.bind(this),this._interceptControlUp=Gv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Kn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Mp),this.update(),this.state=Kn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Bi.copy(e).sub(this.target),Bi.applyQuaternion(this._quat),this._spherical.setFromVector3(Bi),this.autoRotate&&this.state===Kn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=xs:n>Math.PI&&(n-=xs),s<-Math.PI?s+=xs:s>Math.PI&&(s-=xs),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Bi.setFromSpherical(this._spherical),Bi.applyQuaternion(this._quatInverse),e.copy(this.target).add(Bi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Bi.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new C(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Bi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Lh.origin.copy(this.object.position),Lh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lh.direction))<Rv?this.object.lookAt(this.target):(Sp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lh.intersectPlane(Sp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>md||8*(1-this._lastQuaternion.dot(this.object.quaternion))>md||this._lastTargetPosition.distanceToSquared(this.target)>md?(this.dispatchEvent(Mp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xs/60*this.autoRotateSpeed*t:xs/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Bi.setFromMatrixColumn(e,0),Bi.multiplyScalar(-t),this._panOffset.add(Bi)}_panUp(t,e){this.screenSpacePanning===!0?Bi.setFromMatrixColumn(e,1):(Bi.setFromMatrixColumn(e,0),Bi.crossVectors(this.object.up,Bi)),Bi.multiplyScalar(t),this._panOffset.add(Bi)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Bi.copy(s).sub(this.target);let r=Bi.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xs*this._rotateDelta.x/e.clientHeight),this._rotateUp(xs*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(xs*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-xs*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(xs*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-xs*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xs*this._rotateDelta.x/e.clientHeight),this._rotateUp(xs*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ie,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Pv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Iv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Dv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bp),this.state=Kn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Lv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Kn.DOLLY;break;case Vr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Kn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Kn.ROTATE}break;case Vr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Kn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Kn.PAN}break;default:this.state=Kn.NONE}this.state!==Kn.NONE&&this.dispatchEvent(gd)}function Nv(i){switch(this.state){case Kn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Kn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Uv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Kn.NONE||(i.preventDefault(),this.dispatchEvent(gd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(bp))}function Fv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ov(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Hr.ROTATE:if(this.enableRotate===!1){this.state=Kn.NONE;break}this._handleTouchStartRotate(i),this.state=Kn.TOUCH_ROTATE;break;case Hr.PAN:if(this.enablePan===!1){this.state=Kn.NONE;break}this._handleTouchStartPan(i),this.state=Kn.TOUCH_PAN;break;default:this.state=Kn.NONE}break;case 2:switch(this.touches.TWO){case Hr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Kn.TOUCH_DOLLY_PAN;break;case Hr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Kn.TOUCH_DOLLY_ROTATE;break;default:this.state=Kn.NONE}break;default:this.state=Kn.NONE}this.state!==Kn.NONE&&this.dispatchEvent(gd)}function Bv(i){switch(this._trackPointer(i),this.state){case Kn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Kn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Kn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Kn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Kn.NONE}}function zv(i){this.enabled!==!1&&i.preventDefault()}function kv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ml(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Zn;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let p=i[h],u=0,d=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in p.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(p.attributes[x]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in p.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(p.morphAttributes[x]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=p.index.count;else if(p.attributes.position!==void 0)x=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,h),l+=x}}if(e){let h=0,p=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let x=0;x<d.count;++x)p.push(d.getX(x)+h);h+=i[u].attributes.position.count}c.setIndex(p)}for(let h in r){let p=wp(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<p;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let x=wp(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}}return c}function wp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new gs(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let p=c/e;for(let u=0,d=h.count;u<d;u++)for(let x=0;x<e;x++){let y=h.getComponent(u,x);a.setComponent(u+p,x,y)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function lr(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function Zr(i){let t=i>>>0||1;return()=>(t=t*16807%2147483647)/2147483647}function Sl(i,t,e,n){let s=i.attributes.position.count,r=new Float32Array(s*3),o=i.attributes.position;for(let a=0;a<s;a++){let c=1+(lr(a*3.1+n+o.getY(a)*7)-.5)*e;r[a*3]=t.r*c,r[a*3+1]=t.g*c,r[a*3+2]=t.b*c}return i.setAttribute("color",new rn(r,3)),i}function uo(i){let t=i.index?i.toNonIndexed():i;return t.attributes.uv||t.setAttribute("uv",new rn(new Float32Array(t.attributes.position.count*2),2)),t}function xd(i){let t=Zr(i*977+13),e=[],n=new On(.018,.03,.22,6,1);n.translate(0,.11,0),e.push(Sl(uo(n),new Ot("#4A3A2E"),.2,i));let s=8;for(let o=0;o<s;o++){let a=o/(s-1),c=.27*(1-a*.86)*(.9+t()*.2),l=.2*(1-a*.35),h=new so(c,l,11,2,!0),p=h.attributes.position;for(let d=0;d<p.count;d++){let x=p.getY(d);if(x<l/2-.001){let y=p.getX(d),f=p.getZ(d),m=Math.atan2(f,y),M=1+(lr(m*5.3+o*17+i)-.5)*.45;p.setX(d,y*M),p.setZ(d,f*M),p.setY(d,x-(x<-l/2+.001?.035*M:0))}}h.rotateY(t()*6.28),h.translate((t()-.5)*.01,.16+a*.72+l/2,(t()-.5)*.01),h.computeVertexNormals();let u=new Ot("#2E4536").lerp(new Ot("#3D5A45"),a*.6);e.push(Sl(uo(h),u,.22,i+o))}let r=Ml(e);return r.computeBoundingSphere(),r}function Ep(i){let t=Zr(i*31+7),e=[],n=new On(.022,.04,.78,7,14);n.translate(0,.39,0);let s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=s.getY(o),c=Math.atan2(s.getZ(o),s.getX(o)),h=lr(Math.floor(a*26)*3.7+Math.floor((c+3.2)*1.4)*11+i)>.8||a<.05?.16:.9+lr(o+i)*.06;r.push(h,h*.985,h*.96)}n.setAttribute("color",new rn(r,3)),e.push(uo(n));for(let o=0;o<3;o++){let a=new On(.006,.012,.28,5,1);a.translate(0,.14,0),a.rotateZ(.7+t()*.3),a.rotateY(o*2.1+t()),a.translate(0,.42+o*.1,0),e.push(Sl(uo(a),new Ot("#D9D4CA"),.2,i+o))}return Ml(e)}function Uh(i,t,e,n,s){let r=Zr(i*53+3),o=[];for(let a=0;a<t;a++){let c=new Jo(n*(.7+r()*.45),1),l=c.attributes.position;for(let u=0;u<l.count;u++){let d=1+(lr(l.getX(u)*13+l.getY(u)*7+l.getZ(u)*5+a+i)-.5)*.35;l.setXYZ(u,l.getX(u)*d,l.getY(u)*d*.9,l.getZ(u)*d)}let h=r()*6.28,p=e*Math.sqrt(r());c.translate(Math.cos(h)*p,s+r()*e*1.3,Math.sin(h)*p),c.computeVertexNormals(),o.push(Sl(uo(c),new Ot(1,1,1),.25,i+a))}return Ml(o)}function Tp(){let i=new Wi(.075,.2,1,3),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=(t.getY(e)+.1)/.2;t.setX(e,t.getX(e)*(1-n*.85)),t.setZ(e,n*n*.05),t.setY(e,n*.2)}return i.computeVertexNormals(),i}function _d(i,t,e,n,s){let r=[],o=[],a=Zr(n);for(let l=0;l<=s;l++){let h=l/s*Math.PI*2,p=Math.sin(h*3+n)*.5+Math.sin(h*7.3+n*2)*.3,u=(l%2?.35:1)*(.6+a()*.6),d=t+p*e+u*e*.9,x=Math.cos(h)*i,y=Math.sin(h)*i;r.push(x,-4,y,x,d,y)}for(let l=0;l<s;l++){let h=l*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}let c=new Zn;return c.setAttribute("position",new rn(r,3)),c.setIndex(o),c.computeVertexNormals(),c}function Ap(i){let t=Zr(i*71+5),e=[],n=new C(0,1,0),s=new Ot("#E4E8EC"),r=new Ot("#6E655E"),o=new Ot("#F4F6F8"),a=(l,h,p,u,d)=>{let x=new C().subVectors(h,l),y=x.length(),f=new On(u,p,y,5,1,!0);f.translate(0,y/2,0);let m=new C().copy(x).normalize(),M=new C().crossVectors(n,m),T=Math.acos(ui.clamp(n.dot(m),-1,1));M.lengthSq()>1e-8&&f.applyMatrix4(new en().makeRotationAxis(M.normalize(),T)),f.translate(l.x,l.y,l.z);let _=f.attributes.position,R=[];for(let P=0;P<_.count;P++){let g=ui.clamp((_.getY(P)-l.y)/Math.max(.001,h.y-l.y+.001),0,1),v=d.clone().lerp(s,.35+g*.6);R.push(v.r,v.g,v.b)}f.setAttribute("color",new rn(R,3)),e.push(uo(f))},c=4;for(let l=0;l<c;l++){let h=l/c*Math.PI*2+t()*.6,p=new C(0,.46+l*.05,0),u=new C(Math.cos(h)*.2,.86+t()*.1,Math.sin(h)*.2);a(p,u,.011,.004,r);for(let d=0;d<9;d++){let x=.25+d/9*.7,y=new C().lerpVectors(p,u,x),f=h+(t()-.5)*2.2,m=.09+t()*.1,M=new C(y.x+Math.cos(f)*m,y.y+.03+t()*.09,y.z+Math.sin(f)*m);a(y,M,.0045,.0015,r);let T=new C(M.x+Math.cos(f)*.03,M.y-.08-t()*.06,M.z+Math.sin(f)*.03);if(a(M,T,.0016,8e-4,r),d%3===1){let _=new Jo(.018+t()*.012,0);_.scale(1.4,.6,1.4),_.translate(y.x,y.y+.012,y.z),e.push(Sl(uo(_),o,.04,d))}}}return Ml(e)}var Rr=i=>i<=0?0:i>=1?1:i*i*(3-2*i),fo=(i,t,e)=>Rr((i-t)/(e-t)),Fh=(i,t,e)=>i+(t-i)*e,Cp=[.55,-.75,-2.05,-3.35];function Rp(i,t){let e={crane:new Ht({color:new Ot("#FFC014"),roughness:.45,metalness:.25}),cab:new Ht({color:new Ot("#ECEBE6"),roughness:.35,metalness:.2}),dark:new Ht({color:new Ot("#26282C"),roughness:.6,metalness:.3}),tyre:new Ht({color:new Ot("#1C1D20"),roughness:.9}),rim:new Ht({color:new Ot("#B9BDC3"),roughness:.3,metalness:.8}),glass:new Ht({color:new Ot("#3A4A58"),roughness:.05,metalness:.7}),bed:new Ht({color:new Ot("#6F7378"),roughness:.7,metalness:.3}),wood:new Ht({color:new Ot("#9B7350"),roughness:.85}),light:new Ht({color:new Ot("#FFF6DC"),emissive:new Ot("#FFE7B0"),emissiveIntensity:.6}),stripe:new Ht({color:new Ot("#D9442E"),roughness:.6}),cable:new Ht({color:new Ot("#2A2A2A"),roughness:.6})},n=(V,ct,q,j,it,Mt,te,tt)=>{let rt=new ke(new Ne(V,ct,q),te);return rt.position.set(j,it,Mt),rt.castShadow=rt.receiveShadow=!0,(tt||r).add(rt),rt},s=new $e,r=new $e;s.add(r),n(1,.28,8.2,0,.82,-.2,e.dark),n(2.35,1.45,1.75,0,1.75,3.25,e.cab),n(2.35,.35,1.85,0,1,3.3,e.dark),n(2.2,.62,.05,0,2.05,4.14,e.glass),n(.05,.5,1,1.18,2.1,3.35,e.glass),n(.05,.5,1,-1.18,2.1,3.35,e.glass),n(2,.32,.06,0,1.25,4.16,e.dark),n(2.45,.22,.25,0,.82,4.2,e.dark),n(.3,.14,.05,-.85,1.12,4.18,e.light),n(.3,.14,.05,.85,1.12,4.18,e.light),n(2.35,.08,1.75,0,2.5,3.25,e.crane),n(.06,.3,.2,1.3,2.2,3.9,e.dark),n(.06,.3,.2,-1.3,2.2,3.9,e.dark),n(2.4,.16,5.7,0,1.22,-1.55,e.bed);for(let V of[-1,1])n(.06,.42,5.7,V*1.17,1.5,-1.55,e.bed);n(2.4,.42,.06,0,1.5,-4.38,e.bed),n(2.4,.06,.06,0,1.72,-4.38,e.stripe);let o=[];for(let V of[3.2,-2.1,-3.45])for(let ct of[-1,1]){let q=new $e;q.position.set(ct*1.05,.52,V);let j=new ke(new On(.52,.52,.36,18),e.tyre);j.rotation.z=Math.PI/2,j.castShadow=!0;let it=new ke(new On(.28,.28,.38,10),e.rim);it.rotation.z=Math.PI/2,q.add(j,it),r.add(q),o.push(q)}let a=Cp.map(V=>{let ct=bl(e.wood,i,t);return ct.position.set(0,1.3,V),r.add(ct),ct}),c=[];for(let V of[-1,1]){let ct=new $e;ct.position.set(0,.9,1.95);let q=new ke(new Ne(1.3,.2,.24),e.crane);q.position.x=V*.65,q.castShadow=!0;let j=new ke(new Ne(.14,.9,.14),e.crane);j.position.set(V*1.25,-.45,0);let it=new ke(new Ne(.42,.06,.42),e.dark);it.position.set(V*1.25,-.88,0);let Mt=new ke(new Ne(.32,.21,.05),e.stripe);Mt.position.set(V*1.2,0,.13),ct.add(q,j,it,Mt),ct.userData.sx=V,ct.userData.leg=j,ct.userData.pad=it,r.add(ct),c.push(ct)}let l=new $e;l.position.set(0,1.35,2.15),r.add(l),n(.9,.35,.9,0,.17,0,e.crane,l);let h=new ke(new On(.2,.26,1.3,14),e.crane);h.position.y=.95,h.castShadow=!0,l.add(h);let p=1.55,u=new $e;u.position.set(0,p,0),l.add(u);let d=new ke(new Ne(.26,.3,3.6),e.crane);d.position.z=-1.8,d.castShadow=!0,u.add(d);let x=new $e;x.position.z=-3.4,u.add(x);let y=new ke(new Ne(.18,.2,4.4),e.crane);y.position.z=-.2,y.castShadow=!0,x.add(y);let f=2.4,m=new $e;m.position.z=-f,x.add(m);let M=new $e;m.add(M);let T=new ke(new Ne(.025,1,.025),e.cable);M.add(T);let _=new ke(new Ne(.16,.22,.12),e.dark);M.add(_);let R=new $e;M.add(R);let P=new ke(new On(.06,.06,1.2,8),e.rim);P.castShadow=!0,l.add(P);let g=0,v=null,F=0;function w(V,ct){let q=0,j=[];for(let Mt=1;Mt<V.length;Mt++){let te=Math.hypot(V[Mt][0]-V[Mt-1][0],V[Mt][1]-V[Mt-1][1]);j.push(te),q+=te}let it=ct*q;for(let Mt=0;Mt<j.length;Mt++){if(it<=j[Mt]||Mt===j.length-1){let te=j[Mt]?Math.min(1,it/j[Mt]):0,tt=V[Mt],rt=V[Mt+1];return[tt[0]+(rt[0]-tt[0])*te,tt[1]+(rt[1]-tt[1])*te,Mt,te,ct*q]}it-=j[Mt]}}let B=(V,ct,q)=>{let j=ct-V;for(;j>Math.PI;)j-=2*Math.PI;for(;j<-Math.PI;)j+=2*Math.PI;return V+j*q};function k(V,ct,q,j){v===null&&(v=s.position.x);let it=j+1.05,Mt=v;s.visible=V>.001&&ct<.999;let te=Mt,tt=q,rt=0,qt=0;if(ct>.4){let St=fo(ct,.4,1),xe=Math.min(1,St/.45),He=Math.min(1,Math.max(0,(St-.45)/.15)),de=Math.max(0,(St-.6)/.4);tt=q+(it-2.5-q)*Rr(xe),He>0&&(rt=B(0,-Math.PI/2+Math.PI,Rr(He)),te=Mt+2.5*Rr(He),tt=it-2.5+2.5*Math.sin(Rr(He)*Math.PI/2)),de>0&&(rt=Math.PI/2,te=Mt+2.5+70*de*de,tt=it),qt=Math.abs(tt-q)+Math.abs(te-Mt)}else if(V<.65){let St=fo(V,0,.65),xe=Math.min(1,St/.45),He=Math.min(1,Math.max(0,(St-.45)/.15)),de=Math.max(0,(St-.6)/.4);rt=-Math.PI/2,te=Mt+2.5+70*(1-xe)*(1-xe),tt=it,He>0&&(rt=B(-Math.PI/2,0,Rr(He)),te=Mt+2.5*(1-Math.sin(Rr(He)*Math.PI/2)),tt=it+2.5*(1-Math.cos(Rr(He)*Math.PI/2))),de>0&&(rt=0,te=Mt,tt=it+2.5+(q-it-2.5)*Rr(de)),qt=100-(Math.abs(te-Mt)+Math.abs(tt-q))}s.position.x=te,s.position.z=tt,s.rotation.y=rt,o.forEach(St=>St.rotation.x=qt/.52);let ae=fo(V,.65,1)*(1-fo(ct,0,.4));return c.forEach(St=>{let xe=fo(ae,0,.5);St.position.x=St.userData.sx*.95*xe,St.userData.leg.scale.y=.2+.8*fo(ae,.3,.6),St.userData.leg.position.y=-.45*St.userData.leg.scale.y,St.userData.pad.position.y=-.9*St.userData.leg.scale.y+.02}),g=fo(ae,.4,1),g}let Q=new C,U=new C;function et(V,ct,q){s.updateMatrixWorld(!0),l.updateMatrixWorld(!0);let j=0,it=ui.degToRad(3),Mt=0,te=.35;if(V){Q.copy(V),r.worldToLocal(Q),U.set(l.position.x,l.position.y+p,l.position.z);let ae=Q.x-U.x,St=Q.z-U.z;j=Math.atan2(-ae,-St);let xe=Math.max(.5,Math.hypot(ae,St)),He=Q.y+ct-U.y,de=Math.hypot(xe,Math.max(.3,He));Mt=ui.clamp(de-(3.4+f),0,2);let We=3.4+f+Mt;it=Math.acos(Math.min(1,xe/We));let yt=U.y+Math.sin(it)*We;te=Math.max(.3,yt-Q.y-.2)}let tt=q;l.rotation.y=Fh(0,j,tt),u.rotation.x=Fh(ui.degToRad(3),it,tt);let rt=Fh(0,Mt,tt);x.position.z=-3.4-rt;let qt=Fh(.35,te,tt);M.rotation.x=-u.rotation.x,T.scale.y=qt,T.position.y=-qt/2,_.position.y=-qt-.08,R.position.y=-qt-.2,P.position.set(0,1.1+Math.sin(u.rotation.x)*.6,-.55),P.rotation.x=-.6+u.rotation.x*.7}let lt=new C;return{group:s,pose:k,aim:et,sling:R,setBase(V){v=V,s.position.x=V},setCargo(V){a.forEach((ct,q)=>ct.visible=q<V)},cargoVis(V){a.forEach((ct,q)=>ct.visible=V(q))},bedSlot(V,ct){return(ct||lt).set(0,1.3,Cp[V]).applyMatrix4((s.updateMatrixWorld(!0),r.matrixWorld))},hookPoint(V){return R.updateWorldMatrix(!0,!1),(V||lt).setFromMatrixPosition(R.matrixWorld)},boomPoints(){s.updateMatrixWorld(!0);let V=[];for(let ct=0;ct<=12;ct++){let q=ct/12,j=3.4+f+(-3.4-x.position.z);V.push(new C(0,0,-j*q).applyMatrix4(u.matrixWorld))}return V}}}function bl(i,t,e){let n=new $e,s=new ke(new Ne(1.2,.14,1),i);s.position.y=.07,s.castShadow=s.receiveShadow=!0;let r=new $e;r.position.y=.14,n.add(s,r);let o=new ke(new Ne(1.15,.95,.95),t);o.position.y=.475,o.castShadow=o.receiveShadow=!0;let a=new ke(new Ne(1.2,1,1),e);return a.position.y=.5,r.add(o,a),n.userData.stack=r,n.userData.film=a,n}var fs=(i,t,e)=>i+(t-i)*e,Oh=(i,t,e)=>{let n=t-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*e},Bh=i=>i<0?0:i>1?1:i,Ln=i=>(i=Bh(i),i*i*(3-2*i)),fn=(i,t,e)=>Bh((i-t)/(e-t)),Tn=i=>new Ot(i),Vv=new C(0,-1,0);function Pp(){let i=new $e;i.name="life";let t=new Zo(.5,1,4,10),e=new es(.5,14,10),n=new On(.5,.43,1,10,1),s=160,r=new Ht({color:16777215,roughness:.82}),o=new Li(t,r,s),a=new Li(e,r,s),c=new Li(n,r,s);[o,a,c].forEach(b=>{b.instanceMatrix.setUsage(gl),b.frustumCulled=!1,b.castShadow=!0,b.receiveShadow=!0,b.count=0}),i.add(o,a,c);let l={cap:[],sph:[],cyl:[]},h=new en,p=new en,u=new Ci,d=new en().makeScale(0,0,0),x=null;function y(b,I,N,$,ut,bt){let Gt={node:I,off:new C(...N),scl:new C(...$),rot:bt?new Qi(...bt):null,color:Tn(ut),idx:l[b].length,kind:b,owner:x};return l[b].push(Gt),Gt}let f=(b,I,N,$)=>{let ut=new ai;return ut.position.set(I||0,N||0,$||0),b.add(ut),ut};function m(b,I,N,$){let ut=new ai;ut.name=b,i.add(ut),x=ut;let bt=!!N.kid,Gt=!!N.female,Wt=I*N.leg,pt=I*N.head,zt=I*N.neck,Ie=I-Wt-zt-1.02*pt,Le=I*(bt?.2:Gt?.185:.205),dn=I*(bt?.13:.12),Ke=f(ut,0,Wt,0),Vn=f(Ke,0,0,0);y("sph",Ke,[0,.012*I,0],[Le*.94,.13*I,dn*1.04],$.bottom),y("cap",Vn,[0,(Ie+.03*I)/2,0],[Le,(Ie-.03*I)/2,dn],$.top),y("cap",Vn,[0,Ie+zt*.4,0],[.062*I,(zt+.05*I)/2,.062*I],$.skin);let Fn=f(Vn,0,Ie+zt+pt/2,0);Fn.rotation.order="YXZ",y("sph",Fn,[0,0,0],[pt*.95,pt*1.04,pt],$.skin),$.hat?y("sph",Fn,[0,pt*.18,-pt*.02],[pt*1.08,pt*.78,pt*1.08],$.hat):(y("sph",Fn,[0,pt*.14,-pt*.07],[pt*1.02,pt*.82,pt*1.07],$.hair),Gt&&y("cap",Fn,[0,-pt*.25,-pt*.34],[pt*.8,pt*.38,pt*.4],$.hair)),y("sph",Fn,[0,-pt*.06,pt*.48],[pt*.13,pt*.16,pt*.14],$.skin);for(let Cs of[-1,1])y("sph",Fn,[Cs*pt*.17,pt*.06,pt*.43],[pt*.1,pt*.1,pt*.06],"#2A2220");let Je=N.arm||1,we=.19*I*Je,Pn=.155*I*Je,bn=.045*I*Je,Yn=I*(bt?.064:.058),hn=Yn*.84,ri=[],_i=[];for(let Cs of[-1,1]){let vi=f(Vn,Cs*(Le*.42+Yn*.3),Ie*.87,0);y("sph",vi,[0,0,0],[Yn*1.15,Yn*1.15,Yn*1.15],$.top),y("cyl",vi,[0,-we/2,0],[Yn,we,Yn],$.top);let Rs=f(vi,0,-we,0);y("sph",Rs,[0,0,0],[hn*1.12,hn*1.12,hn*1.12],$.top),y("cyl",Rs,[0,-Pn/2,0],[hn,Pn,hn],$.sleeve||$.top),y("sph",Rs,[0,-(Pn+bn),0],[.032*I*Je,.095*I*Je,.052*I*Je],$.skin),ri.push(vi),_i.push(Rs)}let wi=Wt*.5,Kt=.04*I,gn=Wt-wi-Kt,Oe=I*(bt?.1:.09),Ei=Oe*.74,rs=[],Ti=[],fr=[];for(let Cs of[-1,1]){let vi=f(Ke,Cs*I*.053,0,0);y("cyl",vi,[0,-wi/2,0],[Oe,wi,Oe],$.bottom);let Rs=f(vi,0,-wi,0);y("sph",Rs,[0,0,0],[Ei*1.12,Ei*1.12,Ei*1.12],$.bottom),y("cyl",Rs,[0,-gn/2,0],[Ei,gn,Ei],$.bottom);let xi=f(Rs,0,-gn,0),ga=.055*I;y("sph",xi,[0,-Kt+ga/2,.035*I],[.062*I,ga,.16*I],$.shoe),rs.push(vi),Ti.push(Rs),fr.push(xi)}return{root:ut,hips:Ke,torso:Vn,head:Fn,sh:ri,el:_i,hip:rs,knee:Ti,ank:fr,H:I,legL:Wt,torsoL:Ie,neckL:zt,headD:pt,tw:Le,td:dn,U:we,F:Pn,G:Pn+bn,T:wi,Sn:gn,ankleH:Kt,kid:bt,name:b,homeY:Wt}}function M(){let b=new ai;b.name="dog",i.add(b),x=b;let I=f(b,0,.36,0),N="#C9974F",$="#8E6532",ut=[];y("cap",I,[0,0,0],[.25,.3,.23],N,[Math.PI/2,0,0]),y("cap",I,[0,.07,.25],[.15,.12,.13],N,[.9,0,0]);let bt=f(I,0,.16,.36);y("sph",bt,[0,0,0],[.2,.19,.21],N),y("cap",bt,[0,-.01,.11],[.1,.07,.09],N,[Math.PI/2,0,0]),y("sph",bt,[0,.005,.2],[.045,.04,.04],"#1E1A17");for(let zt of[-1,1])y("sph",bt,[zt*.09,-.02,-.01],[.05,.13,.08],$,[0,0,zt*.2]),ut.push(y("sph",bt,[zt*.05,.04,.08],[.025,.025,.02],"#1E1A17"));let Gt=f(bt,0,-.045,.04);y("cap",Gt,[0,0,.07],[.08,.06,.05],N,[Math.PI/2,0,0]);let Wt=[];for(let[zt,Ie]of[[-.08,.22],[.08,.22],[-.08,-.2],[.08,-.2]]){let Le=f(I,zt,-.02,Ie);y("cap",Le,[0,-.17,0],[.075,.17,.075],N),y("sph",Le,[0,-.325,.02],[.08,.05,.1],N),Wt.push(Le)}let pt=f(I,0,.06,-.33);return y("cap",pt,[0,.12,-.04],[.06,.13,.06],N,[-.6,0,0]),{root:b,body:I,head:bt,jaw:Gt,legs:Wt,tail:pt,eyes:ut}}let T={dad:m("dad",1.75,{leg:.48,head:.145,neck:.035},{top:"#3D5873",bottom:"#2E3137",skin:"#E2B896",hair:"#4A3528",shoe:"#2A2420"}),mom:m("mom",1.65,{leg:.48,head:.145,neck:.035,female:!0},{top:"#C66B4B",bottom:"#3A3F47",skin:"#EAC4A2",hair:"#6B4430",shoe:"#2A2420"}),kid1:m("kid1",1.3,{leg:.46,head:.17,neck:.03,kid:!0},{top:"#FFC014",bottom:"#33506B",skin:"#EBC6A5",hair:"#7A5636",shoe:"#C23C2A"}),kid2:m("kid2",1,{leg:.42,head:.2,neck:.03,kid:!0,female:!0,arm:.97},{top:"#3E8C86",bottom:"#5B4E7A",skin:"#EBC6A5",hair:"#9A6B3F",shoe:"#F2EEE6"})},_=M(),R=[T.dad,T.mom,T.kid1,T.kid2];for(let b of["cap","sph","cyl"]){let I={cap:o,sph:a,cyl:c}[b];I.count=l[b].length,l[b].forEach(N=>I.setColorAt(N.idx,N.color))}let P=[];R.forEach((b,I)=>{let N=l.sph.find($=>$.node===b.head&&$.off.y>.1*b.headD);N&&P.push({p:N,base:N.color.clone(),hat:Tn(["#B7392C","#E9E1D2","#2E6E8E","#D94E7A"][I])})});let g={wood:new Ht({color:Tn("#9B7350"),roughness:.8}),cushion:new Ht({color:Tn("#D8D2C6"),roughness:.95}),plaid1:new Ht({color:Tn("#B6463A"),roughness:.95}),plaid2:new Ht({color:Tn("#D9C39A"),roughness:.95}),mug:new Ht({color:Tn("#F2EEE6"),roughness:.5}),snow:new Ht({color:Tn("#F4F6F8"),roughness:.9}),carrot:new Ht({color:Tn("#E2772C"),roughness:.7}),coal:new Ht({color:Tn("#222222"),roughness:.8}),stick:new Ht({color:Tn("#5A4232"),roughness:.9}),soil:new Ht({color:Tn("#4E3B2C"),roughness:1}),pot:new Ht({color:Tn("#B8653F"),roughness:.85}),green:new Ht({color:Tn("#5E8F3E"),roughness:.9}),can:new Ht({color:Tn("#3E8C86"),roughness:.5,metalness:.3}),kite:new Ht({color:Tn("#E8473A"),roughness:.6,side:Xi}),kite2:new Ht({color:Tn("#FFC014"),roughness:.6,side:Xi}),ribbon:new Ht({color:Tn("#3E8CC9"),roughness:.6,side:Xi}),frame:new Ht({color:Tn("#2B2D31"),roughness:.5,metalness:.4}),steel:new Ht({color:Tn("#B9BDC2"),roughness:.35,metalness:.8}),lounger:new Ht({color:Tn("#EDE6D8"),roughness:.9}),book:new Ht({color:Tn("#2E6E8E"),roughness:.8}),page:new Ht({color:Tn("#F7F3EA"),roughness:.9,side:Xi}),grill:new Ht({color:Tn("#1F2124"),roughness:.45,metalness:.5}),coals:new Ht({color:Tn("#3A1A10"),emissive:Tn("#FF6A2A"),emissiveIntensity:.8}),sausage:new Ht({color:Tn("#9E4A2C"),roughness:.55}),frisbee:new Ht({color:Tn("#FF5A3C"),roughness:.5}),glass:new Ht({color:Tn("#1B1D20"),roughness:.1,metalness:.6}),drink:new Ht({color:Tn("#F2C25B"),roughness:.2,transparent:!0,opacity:.85})},v=(b,I,N,$,ut,bt)=>{let Gt=new ke(b,I);return Gt.position.set($||0,ut||0,bt||0),Gt.castShadow=Gt.receiveShadow=!0,(N||i).add(Gt),Gt},F=new Ne(1,1,1),w={winter:new $e,spring:new $e,summer:new $e};Object.values(w).forEach(b=>{b.visible=!1,i.add(b)});let B=w.winter,k=new $e;B.add(k);let Q=.44;v(new Ne(1.9,.2,.8),g.wood,k,0,.2,0),v(new Ne(1.7,.14,.66),g.cushion,k,0,.37,.05),v(new Ne(1.9,.62,.14),g.wood,k,0,.51,-.33),v(new Ne(1.7,.36,.12),g.cushion,k,0,.62,-.21).rotation.x=-.12;for(let b of[-1,1])v(new Ne(.12,.5,.8),g.wood,k,b*.9,.35,0),v(new Ne(.08,.1,.08),g.wood,k,b*.85,.05,.3);let U=12,et=9,lt=[0,1].map(b=>{let I=new Zn;I.setAttribute("position",new rn(new Float32Array(U*et*3),3));let N=[];for(let ut=0;ut<U-1;ut++)for(let bt=0;bt<et-1;bt++){let Gt=ut*et+bt;N.push(Gt,Gt+et,Gt+1,Gt+1,Gt+et,Gt+et+1)}I.setIndex(N);let $=new ke(I,new Ht({color:Tn(b?"#D9C39A":"#B6463A"),roughness:.95,side:Xi}));return $.castShadow=$.receiveShadow=!0,$.frustumCulled=!1,B.add($),$}),V=[new C,new C,new C,new C];function ct(b,I,N,$,ut){let bt=b.geometry.attributes.position.array,Gt=I[0].distanceTo(I[1]),Wt=I[1].distanceTo(I[2]),pt=Gt+Wt;for(let zt=0;zt<U;zt++){let Ie=zt/(U-1)*pt,Le=Ie<Gt?V[3].lerpVectors(I[0],I[1],Ie/Gt):V[3].lerpVectors(I[1],I[2],(Ie-Gt)/Wt);for(let dn=0;dn<et;dn++){let Ke=dn/(et-1)*2-1,Vn=Math.max(0,Math.abs(Ke)-.45)/.55,Fn=(zt*et+dn)*3;bt[Fn]=Le.x+N.x*Ke*$*.5*(1-Vn*.25),bt[Fn+1]=Le.y-Vn*Vn*ut+Math.cos(Ke*3.1)*.012,bt[Fn+2]=Le.z+N.z*Ke*$*.5*(1-Vn*.25)}}b.geometry.attributes.position.needsUpdate=!0,b.geometry.computeVertexNormals()}let q=[0,1].map(()=>{let b=new $e;return B.add(b),v(new On(.042,.038,.1,12),g.mug,b),v(new On(.036,.036,.005,12),g.coal,b,0,.046,0),b}),j=new $e;B.add(j),[[.42,.42],[.31,1.06],[.22,1.52]].forEach(([b,I])=>v(new es(b,18,12),g.snow,j,0,I,0)),v(new so(.045,.2,8),g.carrot,j,0,1.52,.29).rotation.x=Math.PI/2;for(let b of[-1,1])v(new es(.028,6,5),g.coal,j,b*.08,1.6,.19);for(let b of[-1,1]){let I=v(new On(.015,.02,.6,5),g.stick,j,b*.48,1.2,0);I.rotation.z=b*1}v(new On(.24,.26,.07,14),g.plaid1,j,0,1.33,0);let it=v(new es(.065,10,8),g.snow,B),Mt=[0,1,2].map(()=>v(new es(.09,10,7),g.snow,B)),te=w.spring,tt=new $e;te.add(tt),v(new Ne(2.2,.16,.6),g.soil,tt,0,.08,0),v(new Ne(2.3,.18,.08),g.wood,tt,0,.09,.34),v(new Ne(2.3,.18,.08),g.wood,tt,0,.09,-.34);for(let b of[-1,1])v(new Ne(.08,.18,.6),g.wood,tt,b*1.11,.09,0);let rt=["#F2C14E","#E85D75","#FFFFFF","#B57BD6","#F28C38"],qt=new Li(new es(.045,8,6),new Ht({color:16777215,roughness:.7}),30),ae=new Li(new On(.008,.01,.16,4),g.green,30);{let b=new ai;for(let I=0;I<30;I++){let N=-1+I%6*.17+I*37%7*.01,$=-.2+Math.floor(I/6)*.1;b.position.set(N,.24,$),b.scale.setScalar(.8+I*13%5*.1),b.updateMatrix(),qt.setMatrixAt(I,b.matrix),qt.setColorAt(I,Tn(rt[I%rt.length])),b.position.set(N,.16,$),b.scale.setScalar(1),b.updateMatrix(),ae.setMatrixAt(I,b.matrix)}tt.add(qt,ae)}let St=new On(.075,.055,.12,10),xe=[];for(let b=0;b<3;b++){let I=v(St,g.pot,te);v(new es(.07,8,6),g.green,I,0,.09,0),xe.push(I)}let He=new $e;te.add(He),v(new es(.06,8,6),g.green,He,0,.07,0),v(new es(.035,8,6),new Ht({color:Tn("#E85D75"),roughness:.7}),He,.02,.13,.01),v(new On(.05,.04,.05,8),g.soil,He,0,.02,0);let de=new $e;te.add(de),v(new On(.1,.11,.22,12),g.can,de,0,.11,0),v(new On(.012,.018,.3,6),g.can,de,.17,.2,0).rotation.z=-.9;{let b=v(new Ne(.02,.03,.16),g.can,de,0,.25,0);b.rotation.z=0}let We=new $e;te.add(We),v(new On(.016,.018,.11,8),g.wood,We,0,0,0),v(new Ne(.065,.12,.012),g.steel,We,0,-.115,0);let yt=new $e;te.add(yt);{let b=new Zn;b.setAttribute("position",new rn([0,.5,0,-.38,0,0,0,-.75,0,0,.5,0,0,-.75,0,.38,0,0],3)),b.computeVertexNormals(),yt.add(new ke(b,g.kite));let I=new Zn;I.setAttribute("position",new rn([0,.5,.01,.38,0,.01,0,0,.01,0,0,.01,-.38,0,.01,0,-.75,.01],3)),I.computeVertexNormals(),yt.add(new ke(I,g.kite2))}let an=[];for(let b=0;b<2;b++){let I=new Wi(.07,1.8,1,10);I.translate(0,-.9,0);let N=new ke(I,b?g.kite2:g.ribbon);te.add(N),an.push(N),I.userData.base=I.attributes.position.array.slice()}let ti=14,Sn=new Ga(new Zn().setAttribute("position",new rn(new Float32Array(ti*3),3)),new Yo({color:16119285,transparent:!0,opacity:.85}));Sn.frustumCulled=!1,te.add(Sn);let Wn=w.summer,pn=new $e;Wn.add(pn);let oi=.4,qn=.86;v(new Ne(.62,.07,1.2),g.lounger,pn,0,oi-.035,.35);{let I=v(new Ne(.62,.07,.85),g.lounger,pn);I.rotation.x=qn,I.position.set(0,oi-.035+Math.sin(qn)*.85/2,-.25-Math.cos(qn)*.85/2)}for(let[b,I,N]of[[-.27,.9,oi-.07],[.27,.9,oi-.07],[-.27,-.2,oi-.07],[.27,-.2,oi-.07]])v(new Ne(.05,N,.05),g.frame,pn,b,N/2,I);for(let b of[-.27,.27]){let I=v(new Ne(.04,.04,.66),g.frame,pn,b,.3,-.52);I.rotation.x=-.55}let Gn=new $e;Wn.add(Gn),v(new On(.24,.24,.04,16),g.wood,Gn,0,.5,0),v(new On(.03,.04,.5,8),g.frame,Gn,0,.25,0),v(new On(.04,.035,.14,10),g.drink,Gn,.06,.59,0);let me=new $e;Wn.add(me);for(let b of[-1,1])v(new On(.024,.024,.008,12),g.glass,me,b*.034,0,0).rotation.x=Math.PI/2;v(new Ne(.03,.006,.006),g.glass,me,0,.004,0);let nn=new $e;Wn.add(nn);let D=.15,It=.22,ln=.22;for(let b of[-1,1]){let I=new $e;nn.add(I),I.rotation.y=-b*ln,v(new Ne(D,It,.006),g.book,I,b*D/2,0,-.012),v(new Ne(D-.008,It-.01,.016),g.page,I,b*(D/2-.004),0,0)}let kt=new $e;nn.add(kt),v(new Wi(D-.01,It-.012),g.page,kt,(D-.01)/2,0,0);let ot=new $e;Wn.add(ot),v(new Ne(.75,.28,.45),g.grill,ot,0,.82,0),v(new Ne(.7,.03,.4),g.coals,ot,0,.95,0);{let b=v(new Ne(.75,.42,.04),g.grill,ot,0,1.12,.3);b.rotation.x=.55}for(let[b,I]of[[-.32,.18],[.32,.18],[-.32,-.18],[.32,-.18]])v(new Ne(.04,.7,.04),g.grill,ot,b,.35,I);v(new Ne(.75,.02,.4),g.grill,ot,0,.3,0);let Te=[0,1,2,3].map(b=>{let I=v(new Zo(.018,.11,3,6),g.sausage,Wn);return I.userData.i=b,I}),Se=new $e;Wn.add(Se);for(let b of[-1,1]){let I=v(new Ne(.012,.006,.34),g.steel,Se,b*.012,0,.17);I.rotation.y=-b*.035}let ve=v(new On(.12,.11,.028,18),g.frisbee,Wn),A=new $e;A.name="car",i.add(A);let S=new Ht({color:Tn("#6F8C9E"),roughness:.38,metalness:.35}),K=new Ht({color:Tn("#1E2730"),roughness:.08,metalness:.6}),Ct=new Ht({color:Tn("#24262A"),roughness:.8}),ft=new Ht({color:Tn("#FFF4D8"),emissive:Tn("#FFE9B8"),emissiveIntensity:.4}),Nt=new Ht({color:Tn("#B3261E"),roughness:.4});v(new Ne(1.72,.55,3.95),S,A,0,.55,0),v(new Ne(1.74,.16,3.99),Ct,A,0,.32,0);{let b=v(new Ne(1.6,.06,1.05),S,A,0,.85,1.35);b.rotation.x=.12}v(new Ne(1.56,.5,2.15),K,A,0,1.06,-.45),v(new Ne(1.6,.07,2),S,A,0,1.33,-.52);for(let b of[-1,1])v(new Ne(.06,.5,.08),S,A,b*.79,1.06,.62),v(new Ne(.06,.5,.1),S,A,b*.79,1.06,-.4),v(new Ne(.06,.5,.12),S,A,b*.79,1.06,-1.48),v(new Ne(.3,.12,.04),ft,A,b*.6,.66,1.98),v(new Ne(.28,.12,.04),Nt,A,b*.62,.72,-1.98);let wt=[];for(let[b,I]of[[-.8,1.25],[.8,1.25],[-.8,-1.25],[.8,-1.25]]){let N=new $e;N.position.set(b,.32,I),A.add(N),wt.push(N);let $=v(new On(.32,.32,.22,16),Ct,N);$.rotation.z=Math.PI/2;let ut=v(new On(.17,.17,.23,10),g.steel,N);ut.rotation.z=Math.PI/2}A.visible=!1;let dt=(()=>{let b=document.createElement("canvas");b.width=b.height=64;let I=b.getContext("2d"),N=I.createRadialGradient(32,32,0,32,32,32);return N.addColorStop(0,"rgba(0,0,0,0.55)"),N.addColorStop(.5,"rgba(0,0,0,0.3)"),N.addColorStop(1,"rgba(0,0,0,0)"),I.fillStyle=N,I.fillRect(0,0,64,64),new wr(b)})(),at=new Li(new Wi(1,1).rotateX(-Math.PI/2),new ts({map:dt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),6);at.frustumCulled=!1,at.renderOrder=1,i.add(at);let Rt=new en,O=new C,ht=new Ci;function st(){R.map(I=>[I.root,I.hips,I.H*.34,I.H*.3]).concat([[_.root,_.body,.55,.75]]).forEach(([I,N,$,ut],bt)=>{if(I.userData.hidden){at.setMatrixAt(bt,d);return}N.getWorldPosition(O);let Gt=Math.max(0,O.y-I.position.y-.6),Wt=1/(1+Gt*1.5);ht.setFromEuler(new Qi(0,I.rotation.y,0)),Rt.compose(new C(O.x,I.position.y+.012,O.z),ht,new C($*Wt,1,ut*Wt)),at.setMatrixAt(bt,Rt)}),A.visible?(Rt.compose(new C(A.position.x,A.position.y+.012,A.position.z),ht.setFromEuler(new Qi(0,A.rotation.y,0)),new C(2.3,1,4.6)),at.setMatrixAt(5,Rt)):at.setMatrixAt(5,d),at.instanceMatrix.needsUpdate=!0,at.material.opacity=ks}let Yt=(()=>{let b=document.createElement("canvas");b.width=b.height=32;let I=b.getContext("2d"),N=I.createRadialGradient(16,16,0,16,16,16);return N.addColorStop(0,"rgba(255,255,255,0.9)"),N.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=N,I.fillRect(0,0,32,32),new wr(b)})();function At(b,I,N,$){let ut=new Zn;ut.setAttribute("position",new rn(new Float32Array(b*3),3));let bt=new Br(ut,new br({size:I,map:Yt,transparent:!0,opacity:$,depthWrite:!1,color:Tn(N)}));return bt.frustumCulled=!1,bt.userData.n=b,bt}let Ft=At(24,.1,"#FFFFFF",.5);B.add(Ft);let ye=At(28,.45,"#D9D6D0",.38);Wn.add(ye);let De=null,_t={};function Ae(b){De=b;let I=b.terr,N=I.z1-I.z0;b.roadZ=-(b.Dm/2+12)-3.4,b.famC=new C(b.Wm/2-2.5,0,b.Dm/2+2.2),b.carP=new C(b.Wm/2+3.3,0,-(b.Dm/2)-3.6),b.carF=new C(-b.Wm/2-2.6,0,-b.Dm/2-6),fa.clear(),As=null,k.position.set(I.x0+1.25,I.y,I.z0+.5),j.position.set(I.x0+.6,0,I.z1+2.6),Mt.forEach(($,ut)=>$.position.set(j.position.x+.55+ut*.16,.07,j.position.z-.35+ut%2*.13)),tt.position.set(I.x0+.9,0,I.z1+.6),xe.forEach(($,ut)=>$.position.set(tt.position.x+1.55+ut*.2,.06,tt.position.z+.75+ut%2*.12)),de.position.set(tt.position.x-1.45,0,tt.position.z+.75),de.rotation.y=2.4,pn.position.set(I.x0+.9,I.y,I.z0+Math.min(.95,N/2-.2)),Gn.position.set(pn.position.x+.75,I.y,pn.position.z+.1),ot.position.set(I.x1-.6,I.y,I.z0+Math.min(1.75,N-.45)),Te.forEach(($,ut)=>{$.userData.home=new C(ot.position.x-.18+ut*.12,ot.position.y+.985,ot.position.z+.02),$.rotation.set(Math.PI/2,0,0)}),_t.A=new C(I.x0-.6,0,I.z1+3),_t.B=new C(I.x1+2.2,0,I.z1+3.6),_t.dirAB=new C().subVectors(_t.B,_t.A).normalize(),_t.Wt=new C().lerpVectors(_t.A,_t.B,.5).add(new C(0,0,-.6)),_t.Dc=new C().lerpVectors(_t.B,_t.A,.42).add(new C(0,0,.9)),_t.Ad=new C().copy(_t.A).addScaledVector(_t.dirAB,.86)}let je=new Ci,ee=new Qi;function In(b){b.root.rotation.set(0,b.root.rotation.y,0),b.hips.position.set(0,b.homeY,0),b.hips.rotation.set(0,0,0),b.torso.rotation.set(0,0,0),b.head.rotation.set(0,0,0),b.sh.forEach((I,N)=>I.rotation.set(.03,0,(N?1:-1)*.09)),b.el.forEach(I=>I.rotation.set(-.16,0,0)),b.hip.forEach(I=>I.rotation.set(0,0,0)),b.knee.forEach(I=>I.rotation.set(0,0,0)),b.ank.forEach(I=>I.rotation.set(0,0,0))}function Nn(b,I,N,$,ut){b.root.position.set(I,ut||0,N),b.root.rotation.set(0,$,0)}let ei=(b,I,N,$)=>Math.atan2(N-b,$-I),Qs=new en,Yi=new en,$r=new Ci,Fs=new C,Ki=new C,Ii=new C,Os=new C,gi=new C,ss=new C,H=new C,Ue=new C;function jn(b,I,N,$,ut,bt,Gt){b.parent.updateWorldMatrix(!0,!1),Qs.copy(b.parent.matrixWorld).invert(),Fs.copy(ut).applyMatrix4(Qs);let Wt=b.position;Ki.subVectors(Fs,Wt);let pt=Ki.length();pt<1e-6?Ki.set(0,-1,0):Ki.divideScalar(pt),pt=Math.min(Math.max(pt,Math.abs(N-$)+.001),(N+$)*.999);let zt=(N*N-$*$+pt*pt)/(2*pt),Ie=Math.sqrt(Math.max(0,N*N-zt*zt));Ii.copy(bt).transformDirection(Qs),Ii.addScaledVector(Ki,-Ii.dot(Ki)),Ii.lengthSq()<1e-8&&Ii.set(0,0,Gt?1:-1),Ii.normalize(),Os.copy(Wt).addScaledVector(Ki,zt).addScaledVector(Ii,Ie),Fs.copy(Wt).addScaledVector(Ki,pt),gi.subVectors(Wt,Os).normalize(),Ue.subVectors(Fs,Os),ss.copy(Ue).addScaledVector(gi,-Ue.dot(gi)),ss.lengthSq()<1e-8&&ss.copy(Ii).negate(),ss.normalize(),Gt&&ss.negate(),H.crossVectors(gi,ss),Yi.makeBasis(H,gi,ss),b.quaternion.setFromRotationMatrix(Yi),$r.copy(b.quaternion).invert(),Ue.normalize().applyQuaternion($r),I.quaternion.setFromUnitVectors(Vv,Ue)}let xn=(b,I,N,$,ut)=>ut.set(I,N,$).applyAxisAngle(H.set(0,1,0),b.root.rotation.y),Rn=(b,I,N,$,ut)=>(b.torso.updateWorldMatrix(!0,!1),ut.set(I,N,$).applyMatrix4(b.torso.matrixWorld)),Bs=(b,I,N,$,ut)=>ut.set(I,N,$).applyAxisAngle(H.set(0,1,0),b.root.rotation.y).add(b.root.position),Bn=new C,tr=new C;function cn(b,I,N,$){let ut=I?1:-1;jn(b.sh[I],b.el[I],b.U,b.G,N,$||xn(b,ut*.55,-.45,-.7,Bn),!1)}function _s(b,I,N,$){jn(b.hip[I],b.knee[I],b.T,b.Sn,N,$||xn(b,0,.15,1,tr),!0)}let ur=new Ci,E=new Ci,G=new Qi;function nt(b,I,N){b.knee[I].getWorldQuaternion(ur),ur.invert(),E.setFromEuler(G.set(N||0,b.root.rotation.y,0,"YXZ")),b.ank[I].quaternion.copy(ur).multiply(E)}let Z=new C;function J(b,I,N,$,ut){b.hips.position.set(0,b.homeY+(I||0),N||0);for(let bt=0;bt<2;bt++)Bs(b,(bt?1:-1)*(b.H*.053+($||0)),(ut||0)+b.ankleH,0,Z),Z.y=b.root.position.y+b.ankleH,_s(b,bt,Z),nt(b,bt,0)}function Bt(b,I,N){return b.el[I].updateWorldMatrix(!0,!1),N.set(0,-b.G,0).applyMatrix4(b.el[I].matrixWorld)}let re=new C;function Pt(b,I,N){b.torso.updateWorldMatrix(!0,!1),re.copy(I),b.torso.worldToLocal(re),re.sub(b.head.position);let $=Math.max(-1.1,Math.min(1.1,Math.atan2(re.x,re.z))),ut=Math.max(-.6,Math.min(.75,-Math.atan2(re.y,Math.hypot(re.x,re.z)))),bt=N==null?1:N;b.head.rotation.set(ut*bt,$*bt,0)}function jt(b,I,N,$){let ut=($?.62:.42)*N;for(let Gt=0;Gt<2;Gt++){let Wt=I+(Gt?Math.PI:0);b.hip[Gt].rotation.set(-Math.sin(Wt)*ut,0,0),b.knee[Gt].rotation.set((.12+($?1.25:.75)*Math.max(0,Math.cos(Wt)))*N,0,0),b.ank[Gt].rotation.set(-.15*Math.max(0,-Math.sin(Wt))*N,0,0),b.sh[Gt].rotation.set(Math.sin(Wt)*ut*.9,0,(Gt?1:-1)*.1),b.el[Gt].rotation.set(-($?.95:.3)*N-.1-($?.25*Math.max(0,Math.sin(Wt)):0),0,0)}let bt=Math.cos(I*2);b.hips.position.y=b.homeY-b.legL*($?.015:.008)*N+(bt*.5+.5)*b.H*($?.03:.012)*N,b.torso.rotation.x=($?.16:.04)*N,b.torso.rotation.y=Math.sin(I)*.08*N}function be(b,I,N){b.torso.rotation.z=Math.sin(I*.9+N)*.015,b.head.rotation.y=Math.sin(I*.5+N*2)*.25,b.sh[0].rotation.z=-.09-Math.sin(I*1.1+N)*.015,b.sh[1].rotation.z=.09+Math.sin(I*1.1+N)*.015}function Xe(b,I,N,$){b.hips.position.set(0,I+b.H*.055,0);for(let ut=0;ut<2;ut++)Bs(b,(ut?1:-1)*(b.H*.053+($||.03)),b.ankleH,N,Z),_s(b,ut,Z,xn(b,0,.6,1,tr)),nt(b,ut,0)}let yn=()=>{_.root.rotation.set(0,_.root.rotation.y,0),_.body.position.set(0,.36,0),_.body.rotation.set(0,0,0),_.head.rotation.set(0,0,0),_.jaw.rotation.set(0,0,0),_.legs.forEach(b=>{b.rotation.set(0,0,0),b.scale.set(1,1,1)}),_.tail.rotation.set(0,0,0),_.body.scale.set(1,1,1),_.head.position.set(0,.16,.36),_.eyes.forEach(b=>b.scl.y=.025)};function $t(b,I){let N=.75*I;_.legs[0].rotation.x=Math.sin(b)*N,_.legs[1].rotation.x=Math.sin(b+.4)*N,_.legs[2].rotation.x=-Math.sin(b)*N,_.legs[3].rotation.x=-Math.sin(b+.4)*N,_.body.rotation.x=Math.sin(b)*.08*I,_.body.position.y=.36+Math.abs(Math.sin(b))*.03*I;let $=[Math.cos(b),Math.cos(b+.4),-Math.cos(b),-Math.cos(b+.4)];_.legs.forEach((ut,bt)=>ut.scale.set(1,1-.32*I*Math.max(0,-$[bt]),1)),_.tail.rotation.x=.5+Math.sin(b*2)*.3}function _n(){_.body.rotation.x=-.6,_.body.position.y=.3,_.body.position.z=.05,_.legs[0].rotation.x=.6,_.legs[1].rotation.x=.6,_.legs[2].rotation.x=-1,_.legs[3].rotation.x=-1,_.head.rotation.x=.5}function ni(b){let I=(b%9+9)%9,N=Ln(fn(I,5,5.8)),$=Ln(fn(I,7,7.8)),ut=Math.PI*(N+$),bt=Math.sin(ut*.5)**2;_.body.rotation.z=ut,_.body.position.y=.15+.08*bt;let Gt=I>5.8&&I<7?Math.sin((I-5.8)*9)*.35*Math.sin(Math.PI*fn(I,5.8,7)):0,Wt=[-1.45,-1.35,-1.4,-1.5];_.legs.forEach((zt,Ie)=>{zt.rotation.x=fs(Wt[Ie],Ie<2?-.5:.6,bt)+(Ie%2?Gt:-Gt),zt.rotation.z=Ie<2?0:(Ie===2?.3:-.3)*(1-bt)}),_.head.position.set(.02,0+.06*bt,.42),_.head.rotation.x=fs(.2,-.3,bt),_.head.rotation.z=.25;let pt=Math.max(0,Math.sin(Math.PI*fn(I,2.5,2.8)))*.4;_.head.rotation.y=pt*.15,_.eyes.forEach(zt=>zt.scl.y=.004),_.body.scale.set(1+Math.sin(b*1.6)*.025,1+Math.sin(b*1.6)*.035,1),_.tail.rotation.x=-1.6+Math.sin(b*.7)*.06+Math.max(0,Math.sin(Math.PI*fn(I,3.6,4)))*.5}function Un(b){_.body.rotation.x=-.5*b,_.legs[0].rotation.x=-1*b,_.legs[1].rotation.x=-1*b,_.legs[2].rotation.x=.8*b,_.legs[3].rotation.x=.8*b,_.head.rotation.x=-.25*b,_.tail.rotation.x=.2}let Dn=4*.34*Math.sin(.75);function Si(b){if(b<=0)return;let I=[.6,.6,-1,-1];_.body.rotation.x=fs(_.body.rotation.x,-.6,b),_.body.position.y=fs(_.body.position.y,.3,b),_.body.position.z=fs(_.body.position.z,.05,b),_.legs.forEach((N,$)=>N.rotation.x=fs(N.rotation.x,I[$],b)),_.head.rotation.x=fs(_.head.rotation.x,.5,b)}let fe=b=>(_.head.updateWorldMatrix(!0,!1),b.set(0,-.055,.2).applyMatrix4(_.head.matrixWorld)),bi=b=>b.set(Math.sin(_.root.rotation.y),0,Math.cos(_.root.rotation.y)),mn=(b,I,N,$)=>{_.root.position.set(b,I,N),_.root.rotation.set(0,$,0)},pe=new C,Pe=new C,Mn=new C,ze=new C,ii=new C,Dt=new C,si=new Ci,ki=new Qi,Ze=new C(0,1,0);function vn(b,I,N,$,ut,bt){b.position.lerpVectors(I,N,.5),b.up.copy(bt||Ze),b.lookAt(N),b.scale.set($,ut,I.distanceTo(N))}function Gi(b){let I=De.terr,N=k.position.x,$=k.position.z;[[T.dad,-.42,0],[T.mom,.43,1]].forEach(([Kt,gn,Oe])=>{Nn(Kt,N+gn,$-.04,Oe?-.1:.06,I.y),Xe(Kt,Q,.5,.02),Kt.torso.rotation.x=-.14;let Ei=Ln(Math.sin(b*.55+Oe*2.2)*3-2),rs=Kt.torsoL+Kt.neckL+Kt.headD/2;Rn(Kt,0,fs(Kt.torsoL*.7,rs-Kt.headD*.48,Ei),fs(Kt.td/2+.13,Kt.td/2+Kt.headD*.42+.04,Ei),pe);let Ti=q[Oe];Ti.position.copy(pe),Kt.torso.getWorldQuaternion(si),Ti.quaternion.copy(si).multiply($r.setFromEuler(ki.set(.14+Ei*.55,0,0))),Ti.updateMatrixWorld(),cn(Kt,0,Pe.set(-.068,-.005,-.008).applyMatrix4(Ti.matrixWorld),xn(Kt,-.3,-1,-.2,Bn)),cn(Kt,1,Mn.set(.068,-.005,-.008).applyMatrix4(Ti.matrixWorld),xn(Kt,.3,-1,-.2,Bn)),Kt.head.rotation.set(-.02-Ei*.18,Math.sin(b*.3+Oe)*.25*(1-Ei)+(Oe?-.12:.12),0),Kt.root.updateMatrixWorld(!0),pe.setFromMatrixPosition(Kt.hip[0].matrixWorld).add(ze.setFromMatrixPosition(Kt.hip[1].matrixWorld)).multiplyScalar(.5),Pe.setFromMatrixPosition(Kt.knee[0].matrixWorld).add(ze.setFromMatrixPosition(Kt.knee[1].matrixWorld)).multiplyScalar(.5),Mn.setFromMatrixPosition(Kt.ank[0].matrixWorld).add(ze.setFromMatrixPosition(Kt.ank[1].matrixWorld)).multiplyScalar(.5);let fr=xn(Kt,0,0,1,ii),Cs=Kt.H*.09;pe.y+=Cs*.62,pe.addScaledVector(fr,.02),Pe.y+=Cs*.62,Pe.addScaledVector(fr,Cs*.45),Mn.addScaledVector(fr,Cs*.62),Mn.y=I.y+.14;let vi=xn(Kt,1,0,0,Dt);ct(lt[Oe],[pe,Pe,Mn],vi,Kt.H*.3,.16)});let ut=j.position,bt=T.kid2,Gt=.75,Wt=ut.x+Math.sin(Gt)*.68,pt=ut.z+Math.cos(Gt)*.68;Nn(bt,Wt,pt,ei(Wt,pt,ut.x,ut.z)),J(bt,-.015,0,.03),bt.torso.rotation.x=.12;for(let Kt=0;Kt<2;Kt++){let gn=Math.max(0,Math.sin(b*5+Kt*Math.PI)),Oe=ei(ut.x,ut.z,Wt,pt)+(Kt?.3:-.3),Ei=.6+(Kt?.04:-.02),rs=Math.sqrt(.42*.42-(Ei-.42)*(Ei-.42))+.035+gn*.07;cn(bt,Kt,pe.set(ut.x+Math.sin(Oe)*rs,Ei+gn*.02,ut.z+Math.cos(Oe)*rs),xn(bt,(Kt?1:-1)*.5,-1,-.3,Bn))}Pt(bt,pe.set(ut.x,.8,ut.z));let zt=T.kid1,Ie=ut.x+2.1,Le=ut.z+.6,dn=ut.x+4.3,Ke=ut.z+1.7,Vn=4,Fn=.36,Je=.66,we=Kt=>{Nn(zt,Ie,Le,ei(Ie,Le,dn,Ke));let gn=Math.sin(Math.PI*fn(Kt,.78,.98));J(zt,-zt.legL*.32*gn,-.12*gn,.03),zt.torso.rotation.x=.85*gn;let Oe=Ln(fn(Kt,0,.3))*(1-Ln(fn(Kt,.3,.38))),Ei=Ln(fn(Kt,.3,.38)),rs=Ln(fn(Kt,.38,.6));zt.torso.rotation.y=-.35*Oe+.3*Ei*(1-rs);let Ti=zt.torsoL;gn>.01?(Bs(zt,-.14,.09,.32,pe),Pe.copy(pe),Rn(zt,-.16,zt.torsoL*.35,.12,Mn),pe.lerpVectors(Mn,Pe,Ln(gn*1.3))):(Rn(zt,-.17,Ti*.38,.12,Pe),Rn(zt,-.2,Ti*1.12,-.16,Mn),Rn(zt,-.14,Ti*.95,.38,ze),Rn(zt,-.1,Ti*.45,.3,ii),Kt<.3?pe.lerpVectors(Pe,Mn,Oe):Kt<.38?pe.lerpVectors(Mn,ze,Ei):Kt<.6?pe.lerpVectors(ze,ii,Ln(fn(Kt,.38,.5))).lerp(Pe,Ln(fn(Kt,.5,.6))):pe.copy(Pe)),cn(zt,0,pe,xn(zt,-.8,-.5,-.3,Bn)),Rn(zt,.16,Ti*.42+.1*Oe,.14+.15*Oe,Dt),cn(zt,1,Dt,xn(zt,.8,-.5,-.3,Bn)),Pt(zt,Dt.set(dn,.6,Ke),1-gn*.5)},Pn=Kt=>{let gn=Math.sin(Math.PI*fn(Kt,Je-.14,Je+.14));mn(dn,gn*.5,Ke,ei(dn,Ke,Ie,Le)),gn>0?Un(gn):(_n(),_.tail.rotation.x=.6+Math.sin(b*7)*.35),_.jaw.rotation.x=.35*Math.sin(Math.PI*fn(Kt,Je-.08,Je+.06))},bn=(b/Vn%1+1)%1,Yn=b-bn*Vn;we(Fn),Bt(zt,0,pe);let hn=pe.clone();Pn(Je),fe(Pe);let ri=Pe.clone();if(we(bn),Pn(bn),it.visible=!0,it.scale.setScalar(1),bn>=.9||bn<Fn)Bt(zt,0,it.position),bn>=.9&&it.scale.setScalar(Ln(fn(bn,.9,.95)));else if(bn<Je){let Kt=fn(bn,Fn,Je);it.position.lerpVectors(hn,ri,Kt),it.position.y+=Math.sin(Kt*Math.PI)*.55}else bn<.8?(fe(it.position),it.scale.setScalar(1-Ln(fn(bn,.72,.8)))):it.visible=!1;let _i=Ft.geometry.attributes.position.array,wi=Ft.userData.n;for(let Kt=0;Kt<wi;Kt++){let gn=q[Kt%2].position,Oe=(b*.45+Kt/wi)%1;_i[Kt*3]=gn.x+Math.sin(b*2+Kt)*.04*Oe,_i[Kt*3+1]=gn.y+.07+Oe*.38,_i[Kt*3+2]=gn.z+Math.cos(b*1.7+Kt)*.03*Oe}Ft.geometry.attributes.position.needsUpdate=!0}function Ui(b){let I=De.terr;mn(I.x1-1,I.y,I.z0+1.45,1.9),ni(b);let N=tt.position,$=N.z+.38,ut=(hn,ri)=>{let _i=$+.1+hn.T*.35;Nn(hn,ri,_i+hn.T*.34,Math.PI);let wi=hn.H*.035;hn.hips.position.set(0,wi+hn.T*.92,0);for(let Kt=0;Kt<2;Kt++)Bs(hn,(Kt?1:-1)*hn.H*.06,0,-(hn.Sn*.97-hn.T*.36),pe),pe.y=wi+.015,_s(hn,Kt,pe,xn(hn,0,-.35,1,tr)),nt(hn,Kt,Math.PI*.92);hn.torso.rotation.x=.7},bt=T.dad,Gt=T.mom;ut(bt,N.x+.42);let Wt=b*.8%1,pt=Math.sin(Wt*Math.PI*2);pe.set(N.x+.32+pt*.03,.2+Math.max(0,pt)*.07,N.z+.06-pt*.06),Pe.set(0,.09+Math.max(0,-pt)*.04,.13).add(pe),We.position.copy(Pe),We.up.set(0,0,-1),We.lookAt(pe),We.rotateX(-Math.PI/2),We.updateMatrixWorld(),cn(bt,0,Mn.set(0,.015,0).applyMatrix4(We.matrixWorld)),cn(bt,1,ze.set(N.x+.75,.2,$-.02),xn(bt,.9,-.3,-.3,Bn)),Pt(bt,pe),ut(Gt,N.x+.98-.2);let zt=(b*.35+.3)%1,Ie=Ln(fn(zt,.1,.45))*(1-Ln(fn(zt,.85,1)));ii.set(N.x+.75,fs(.42,.17,Ie),fs($+.02,N.z+.08,Ie)),He.position.copy(ii),cn(Gt,0,pe.copy(ii).add(Pe.set(.075,.03,.01)),xn(Gt,-.9,-.4,-.3,Bn)),cn(Gt,1,pe.copy(ii).add(Pe.set(-.075,.03,.01)),xn(Gt,.9,-.4,-.3,Bn)),Pt(Gt,ii);let Le=I.x1+2,dn=I.z1+3.2,Ke=1.6,Vn=.72,Fn=b*Vn,Je=b*Vn-.6,we=T.kid1,Pn=T.kid2;Nn(we,Le+Math.cos(Fn)*Ke,dn+Math.sin(Fn)*Ke,Math.atan2(-Math.sin(Fn),Math.cos(Fn))),jt(we,Fn*Ke/(4*we.legL*Math.sin(.62*.9))*2*Math.PI,.9,!0),Nn(Pn,Le+Math.cos(Je)*(Ke+.6),dn+Math.sin(Je)*(Ke+.6),Math.atan2(-Math.sin(Je),Math.cos(Je))),jt(Pn,Je*(Ke+.6)/(4*Pn.legL*Math.sin(.62))*2*Math.PI+1,1,!0),yt.position.set(Le+2.2+Math.sin(b*.7)*.6,5.2+Math.sin(b*1.1)*.35,dn-2.2+Math.cos(b*.6)*.4),yt.rotation.set(-.35+Math.sin(b*1.3)*.1,-.5,Math.sin(b*.9)*.22),yt.updateMatrixWorld(),Pe.set(0,-.12,.02).applyMatrix4(yt.matrixWorld),we.root.updateMatrixWorld(!0),pe.setFromMatrixPosition(we.sh[1].matrixWorld),Mn.subVectors(Pe,pe).normalize(),ze.copy(pe).addScaledVector(Mn,we.U+we.G*.92),cn(we,1,ze,xn(we,.6,-.8,.1,Bn)),Pt(we,Pe,.8),Pt(Pn,yt.position,.6),Bt(we,1,pe);let bn=Sn.geometry.attributes.position.array,Yn=pe.distanceTo(Pe);for(let hn=0;hn<ti;hn++){let ri=hn/(ti-1);bn[hn*3]=fs(pe.x,Pe.x,ri),bn[hn*3+1]=fs(pe.y,Pe.y,ri)-Math.sin(ri*Math.PI)*Yn*.05,bn[hn*3+2]=fs(pe.z,Pe.z,ri)}Sn.geometry.attributes.position.needsUpdate=!0,Mn.set(0,-.75,0).applyMatrix4(yt.matrixWorld),an.forEach((hn,ri)=>{let _i=hn.geometry,wi=_i.userData.base,Kt=_i.attributes.position.array;for(let gn=0;gn<Kt.length;gn+=3){let Oe=-wi[gn+1]/1.8;Kt[gn]=wi[gn]+Math.sin(b*6+Oe*6+ri)*.18*Oe,Kt[gn+2]=Math.cos(b*5+Oe*5+ri)*.12*Oe}_i.attributes.position.needsUpdate=!0,hn.position.copy(Mn).add(ii.set(ri?.03:-.03,0,0)),hn.rotation.set(0,-.6,.35+Math.sin(b*1.5+ri)*.12)})}function Rl(b){let I=De.terr,N=T.mom,$=pn.position;Nn(N,$.x,$.z-.1,0,I.y),N.hips.position.set(0,oi+N.H*.05,0),N.torso.rotation.x=-(Math.PI/2-qn)-.06;for(let Je=0;Je<2;Je++){let we=Je?1:-1,Pn=Je===1;Bs(N,we*N.H*.06,0,Pn?.5:.72,pe),pe.y=I.y+oi+(Pn?N.ankleH:N.ankleH*1.6),_s(N,Je,pe,xn(N,we*.15,1,.3,tr)),nt(N,Je,Pn?0:-.9)}let ut=N.torsoL+N.neckL+N.headD/2,bt=Math.sin(b*1.2)*.004;Rn(N,.02,N.torsoL*.82+bt,N.td/2+.26,pe),Rn(N,0,ut+N.headD*.06,N.headD*.43,Pe),nn.position.copy(pe),Mn.subVectors(Pe,pe).normalize(),N.torso.updateWorldMatrix(!0,!1),ze.set(0,1,0).transformDirection(N.torso.matrixWorld),ze.addScaledVector(Mn,-ze.dot(Mn)).normalize(),ii.crossVectors(ze,Mn),Yi.makeBasis(ii,ze,Mn),nn.quaternion.setFromRotationMatrix(Yi),nn.updateMatrixWorld();let Gt=b/6%1,Wt=Ln(fn(Gt,.82,.97));if(kt.visible=Wt>0&&Wt<1,kt.rotation.set(0,-ln-Wt*(Math.PI-2*ln),0),kt.position.set(0,0,.012+Math.sin(Wt*Math.PI)*.01),cn(N,0,pe.set(D*.88,-It*.32,-.03).applyMatrix4(nn.matrixWorld),xn(N,-.35,-1,-.15,Bn)),cn(N,1,pe.set(-D*.88,-It*.32,-.03).applyMatrix4(nn.matrixWorld),xn(N,.35,-1,-.15,Bn)),Wt>0&&Wt<1){let Je=Math.sin(Math.PI*fn(Wt,0,.7));pe.set(D*.88,-It*.32,-.03).applyMatrix4(nn.matrixWorld),Pe.set(D-.03,It*.18,.03).applyMatrix4(kt.matrixWorld),cn(N,0,Dt.lerpVectors(pe,Pe,Je),xn(N,-.35,-1,-.15,Bn))}Pt(N,nn.position),N.head.updateWorldMatrix(!0,!1),me.position.set(0,N.headD*.06,N.headD*.5).applyMatrix4(N.head.matrixWorld),N.head.getWorldQuaternion(me.quaternion);let pt=T.dad,zt=ot.position;Nn(pt,zt.x-.05,zt.z-.6,0,I.y),J(pt,-.01,0,.04),pt.torso.rotation.x=.16;let Ie=b/2.2%1,Le=(Math.floor(b/2.2)%4+4)%4,dn=Math.sin(Math.PI*fn(Ie,.25,.75));Te.forEach((Je,we)=>{Je.position.copy(Je.userData.home),Je.rotation.set(Math.PI/2,0,we===Le?Math.PI*Ln(fn(Ie,.3,.7))*0:0)});let Ke=Te[Le];pe.copy(Ke.userData.home),pe.y+=dn*.09,Ke.position.copy(pe),Ke.rotation.set(Math.PI/2+Math.PI*Ln(fn(Ie,.3,.7)),0,0),Pe.copy(pe).add(Mn.set(.04,.15,-.28)),Se.position.copy(Pe),Se.up.set(0,1,0),Se.lookAt(pe),cn(pt,0,Pe,xn(pt,-.8,-.6,-.2,Bn)),Rn(pt,.2,pt.torsoL*.12,.05,ze),cn(pt,1,ze,xn(pt,1,-.1,-.4,Bn)),Pt(pt,pe);let Vn=ye.geometry.attributes.position.array,Fn=ye.userData.n;for(let Je=0;Je<Fn;Je++){let we=(b*.3+Je/Fn)%1;Vn[Je*3]=zt.x+Math.sin(b+Je*1.3)*.1+we*.6,Vn[Je*3+1]=zt.y+1+we*2.4,Vn[Je*3+2]=zt.z+Math.cos(b*.8+Je)*.1+we*.2}ye.geometry.attributes.position.needsUpdate=!0,ua(b)}let Ce={CYC:9,R1:.6,C1:2,R2:3.2,C2:4.45,RUN:4.85,GIVE:6.7,TAKE:7.3,BACK:7.6},Pl=(b,I)=>xn(b,0,0,.1,I);function jr(b,I,N,$){let ut=b.torsoL,bt=Ln(fn(I,N-.6,N-.12)),Gt=Ln(fn(I,N-.12,N)),Wt=Ln(fn(I,N,N+.35)),pt=Ln(fn(I,N+.35,N+.9));return Rn(b,-.08,ut*.55,.26,Mn),Rn(b,.16,ut*.62,.2,ze),Rn(b,-.26,ut*.7,.38,ii),Rn(b,-.34,ut*.72,.18,Dt),$.copy(Mn).lerp(ze,bt).lerp(ii,Gt).lerp(Dt,Wt).lerp(Mn,pt),b.torso.rotation.y+=.45*bt-.75*Gt*(1-pt),$}let ci=new C,Vi=new C,Ts=new C;function vs(b,I){let N=T.kid1,$=T.kid2,ut=_t.A,bt=_t.B;Nn(N,ut.x,ut.z,ei(ut.x,ut.z,bt.x,bt.z));let Gt=Math.sin(Math.PI*fn(b,Ce.GIVE-.3,Ce.TAKE+.6));J(N,-N.legL*.3*Gt,-.1*Gt,.04),N.torso.rotation.x=.7*Gt,Gt>.01?(fe(ci),bi(Vi),ci.addScaledVector(Vi,.1),Pl(N,Vi),Ts.copy(ci).sub(Vi),Rn(N,-.1,N.torsoL*.5,.25,Vi),Ts.lerpVectors(Vi,Ts,Ln(Gt*1.4)),cn(N,0,Ts)):cn(N,0,jr(N,b<Ce.CYC/2?b:b-Ce.CYC,Ce.R1,ci)),Rn(N,.2,N.torsoL*.08,.07,Vi),cn(N,1,Vi,xn(N,.5,-.2,-1,Bn)),Nn($,bt.x,bt.z,ei(bt.x,bt.z,ut.x,ut.z)),J($,-.006,0,.03);let Wt=Ln(fn(b,Ce.C1-.6,Ce.C1-.1))*(1-Ln(fn(b,Ce.C1+.2,Ce.C1+.7)));b<Ce.C1+.7&&Wt>.001?(Rn($,-.08,$.torsoL*.55,.26,ci),Rn($,-.12,$.torsoL*.85,.36,Vi),cn($,0,Ts.lerpVectors(ci,Vi,Wt)),Rn($,.12,$.torsoL*.8,.34,Vi),Rn($,.14,$.torsoL*.4,.1,ci),cn($,1,Ts.lerpVectors(ci,Vi,Wt))):(cn($,0,jr($,b,Ce.R2,ci)),Rn($,.19,$.torsoL*.1,.08,Vi),cn($,1,Vi,xn($,.5,-.2,-1,Bn)));let pt=_t.Wt,zt=_t.Dc,Ie=_t.Ad,Le=I;if(Le<Ce.R2){let dn=Ln(Le/.8);mn(pt.x,0,pt.z,Oh(ei(Ie.x,Ie.z,pt.x,pt.z),ei(pt.x,pt.z,bt.x,bt.z),dn)),_n(),_.tail.rotation.x=.6+Math.sin(er*6)*.35}else if(Le<Ce.RUN){let dn=Ln(fn(Le,Ce.R2,Ce.C2-.25));ci.lerpVectors(pt,zt,dn);let Ke=Math.sin(Math.PI*fn(Le,Ce.C2-.35,Ce.C2+.35)),Vn=Oh(ei(pt.x,pt.z,bt.x,bt.z),ei(pt.x,pt.z,zt.x,zt.z),Ln(fn(Le,Ce.R2,Ce.R2+.35)));mn(ci.x,Ke*.45,ci.z,Oh(Vn,ei(zt.x,zt.z,bt.x,bt.z),Ln(fn(Le,Ce.C2-.6,Ce.C2-.3)))),Ke>0?Un(Ke):($t(dn*pt.distanceTo(zt)/Dn*2*Math.PI,1),Si(1-Ln(fn(Le,Ce.R2,Ce.R2+.35)))),_.jaw.rotation.x=.35*Math.sin(Math.PI*fn(Le,Ce.C2-.3,Ce.C2+.05))}else if(Le<Ce.GIVE){let dn=Ln(fn(Le,Ce.RUN,Ce.GIVE));ci.lerpVectors(zt,Ie,dn),mn(ci.x,0,ci.z,Oh(ei(zt.x,zt.z,Ie.x,Ie.z),ei(Ie.x,Ie.z,ut.x,ut.z),Ln(fn(dn,.8,1)))),$t(dn*zt.distanceTo(Ie)/Dn*2*Math.PI,1-Ln(fn(dn,.85,1))),_.jaw.rotation.x=.12}else if(mn(Ie.x,0,Ie.z,ei(Ie.x,Ie.z,ut.x,ut.z)),_.body.position.y=.34,_.head.rotation.x=-.1,_.jaw.rotation.x=Le<Ce.TAKE?.12:.3,_.tail.rotation.x=.6+Math.sin(er*8)*.4,Le>Ce.BACK){let dn=Ln(fn(Le,Ce.BACK,Ce.CYC-.35)),Ke=Ln(fn(Le,Ce.CYC-.45,Ce.CYC));ci.lerpVectors(Ie,pt,dn),yn(),mn(ci.x,0,ci.z,ei(Ie.x,Ie.z,pt.x,pt.z)),Ke>0?(_n(),_.body.rotation.x*=Ke,_.body.position.y=fs(.36,.3,Ke),_.body.position.z=.05*Ke,_.legs.forEach(Vn=>Vn.rotation.x*=Ke),_.head.rotation.x*=Ke):$t(dn*Ie.distanceTo(pt)/Dn*2*Math.PI,1-Ln(fn(Le,Ce.CYC-.7,Ce.CYC-.35))*.5),_.jaw.rotation.x=0,_.tail.rotation.x=.6+Math.sin(er*6)*.35}}let er=0;function ua(b){er=b;let I=Ce.CYC,N=(b%I+I)%I,$=new C,ut=new C,bt=T.kid1,Gt=T.kid2,Wt=(Le,dn)=>Bt(Le,0,dn).add(Pl(Le,pe)),pt=Le=>(fe(Le),Le.add(bi(pe).multiplyScalar(.1))),zt=(Le,dn,Ke,Vn,Fn)=>{ve.position.lerpVectors(Le,dn,Ke),ve.position.y+=Math.sin(Ke*Math.PI)*Vn,Pe.subVectors(dn,Le),Pe.set(-Pe.z,0,Pe.x).normalize(),ve.position.addScaledVector(Pe,Math.sin(Ke*Math.PI)*Fn)};N<Ce.R1||N>=Ce.TAKE?(vs(N,N),Wt(bt,ve.position)):N<Ce.C1?(vs(Ce.R1,Ce.R1),Wt(bt,$),vs(Ce.C1,Ce.C1),Wt(Gt,ut),vs(N,N),zt($,ut,1-Math.pow(1-fn(N,Ce.R1,Ce.C1),1.25),.7,.5)):N<Ce.R2?(vs(N,N),Wt(Gt,ve.position)):N<Ce.C2?(vs(Ce.R2,Ce.R2),Wt(Gt,$),vs(Ce.C2,Ce.C2),pt(ut),vs(N,N),zt($,ut,1-Math.pow(1-fn(N,Ce.R2,Ce.C2),1.25),.8,-.4)):(vs(N,N),pt(ve.position));let Ie=N>=Ce.R1&&N<Ce.C1||N>=Ce.R2&&N<Ce.C2;ve.rotation.set(Ie?.12*Math.sin(b*3):0,Ie?b*18:0,Ie?.1:0),Pt(bt,ve.position,N>=Ce.R1+.1&&N<Ce.GIVE-.4?.8:1),Pt(Gt,ve.position,.9)}let da=14,fa=new Map,As=null;function ms(b,I,N,$,ut,bt){let Gt=b.x.toFixed(2)+b.z.toFixed(2)+I.x.toFixed(2)+I.z.toFixed(2)+N,Wt=fa.get(Gt);if(!Wt){let pt=De.Wm/2+2+N*.3,zt=De.Dm/2+2.3+N*.3;Wt=new Ko([b.clone(),new C((b.x+pt)/2,0,zt),new C(pt,0,De.Dm/2+.6),new C(pt,0,-De.Dm/2-.8),I.clone()],!1,"centripetal"),Wt.arcLengthDivisions=80,Wt.userData={len:Wt.getLength()},fa.set(Gt,Wt)}return $>0?(Wt.getPointAt(Math.min(1,$),ut),bt&&Wt.getTangentAt(Math.min(1,$),bt)):(ut.copy(b),bt&&Wt.getTangentAt(0,bt)),ut.y=0,Wt.userData.len}let zs=new C,sn={dad:.15,mom:.75,kid1:.45,kid2:1.05},dr=(b,I,N)=>N.set(b,0,I).applyAxisAngle(H.set(0,1,0),A.rotation.y).add(A.position),Il=()=>[[T.dad,-.27,-.2,.95,.35,0,2.4],[T.mom,.27,-.24,.95,-.5,.15,2.35],[T.kid1,-.28,.22,.95,-.62,.3,2.6],[T.kid2,.2,.2,.95,-.45,.4,2.55]];function pa(b,I){let N=De.famC,$=.28,ut=Math.cos($),bt=Math.sin($),Gt=(we,Pn,bn)=>bn.set(N.x+we*ut+Pn*bt,0,N.z-we*bt+Pn*ut);A.visible=!0,A.position.copy(De.carP),A.rotation.set(0,Math.PI,0),wt.forEach(we=>we.rotation.set(0,0,0));let Wt=I.famGo,pt=Wt*da,zt=Il(),Ie=0,Le=new C,dn=new C;zt.forEach(([we,Pn,bn,Yn,hn,ri,_i])=>{Gt(Pn,bn,Le),dr(Yn+.55,hn,dn);let wi=ri+ms(Le,dn,sn[we.name],0,Dt)/_i;Ie=Math.max(Ie,wi),we.root.userData.hidden=Wt>0&&pt>wi+.25});let Ke=Gt(.72,.36,new C),Vn=dr(1.4,-.55,new C),Fn=.3+ms(Ke,Vn,1.3,0,Dt)/3;Ie=Math.max(Ie,Fn+.4);let Je=Ie+.9;if(Wt<=0){zt.forEach(([we,Pn,bn],Yn)=>{Gt(Pn,bn,Dt),Nn(we,Dt.x,Dt.z,$+(Yn===0?.12:Yn===1?-.12:0)),be(we,b,Yn),we.head.rotation.y*=.4}),mn(Ke.x,0,Ke.z,$-.35),_n(),_.tail.rotation.x=.6+Math.sin(b*6)*.35,_.head.rotation.y=Math.sin(b*.7)*.3,_.root.userData.hidden=!1,qh(b);return}zt.forEach(([we,Pn,bn,Yn,hn,ri,_i],wi)=>{Gt(Pn,bn,Le),dr(Yn+.55,hn,dn);let Kt=ms(Le,dn,sn[we.name],0,Dt),gn=Math.max(0,Math.min(Kt,(pt-ri)*_i));if(ms(Le,dn,sn[we.name],Kt>0?gn/Kt:1,Dt,zs),pt<ri){Nn(we,Dt.x,Dt.z,$),be(we,b,wi);return}if(gn>=Kt){Nn(we,Dt.x,Dt.z,ei(Dt.x,Dt.z,A.position.x,A.position.z));let Oe=Bh((pt-ri-Kt/_i)/.25);J(we,-we.legL*.35*Oe,-.08*Oe,.03),we.torso.rotation.x=.5*Oe;return}Nn(we,Dt.x,Dt.z,Math.atan2(zs.x,zs.z)),jt(we,gn/(4*we.legL*Math.sin(_i>2?.62:.42))*2*Math.PI,1,_i>2)});{let we=ms(Ke,Vn,1.3,0,Dt),Pn=Math.max(0,Math.min(we,(pt-.3)*3));if(ms(Ke,Vn,1.3,Pn/we,Dt,zs),Pn<we)mn(Dt.x,0,Dt.z,Math.atan2(zs.x,zs.z)),$t(b*12,1);else{let bn=Bh((pt-Fn)/.4);dr(1.4-.9*bn,-.55,Dt),mn(Dt.x,Math.sin(bn*Math.PI)*.45+bn*.2,Dt.z,A.rotation.y-Math.PI/2),Un(Math.sin(bn*Math.PI))}_.root.userData.hidden=pt>Fn+.4}if(pt>Je){let we=pt-Je,Pn=1.5*Math.min(we,3.7)**2+Math.max(0,we-3.7)*11.1;if(!As){let Yn=De.carP,hn=De.roadZ+1.05;As=new Ko([Yn.clone(),new C(Yn.x,0,hn+4.5),new C(Yn.x-1.2,0,hn+1.6),new C(Yn.x-4.5,0,hn),new C(Yn.x-90,0,hn)],!1,"centripetal"),As.arcLengthDivisions=120,As.userData={len:As.getLength()}}let bn=Math.min(1,Pn/As.userData.len);As.getPointAt(bn,A.position),As.getTangentAt(bn,zs),A.rotation.set(0,Math.atan2(zs.x,zs.z),0),wt.forEach(Yn=>Yn.rotation.x=Pn/.32),A.visible=Pn<75}}function qh(b){let I=T.dad,N=T.mom,$=T.kid1,ut=T.kid2;i.updateMatrixWorld(!0);let bt=Math.sin(b*1.1)*.004;cn(I,1,Rn(N,.07,N.torsoL*.86+bt,-.08,pe),xn(I,.3,-.6,-1,Bn)),cn(I,0,Rn($,-.05,$.torsoL*.93,0,pe),xn(I,-.8,-.5,-.3,Bn)),cn(N,0,Rn(I,.06,I.torsoL*.35,-.1,pe),xn(N,-.2,-.6,-1,Bn)),cn(N,1,Rn(ut,.06,ut.torsoL*.93,0,pe),xn(N,.8,-.5,-.3,Bn)),$.root.updateMatrixWorld(!0),ut.root.updateMatrixWorld(!0),pe.setFromMatrixPosition($.sh[1].matrixWorld),Pe.setFromMatrixPosition(ut.sh[0].matrixWorld),Mn.lerpVectors(pe,Pe,.5),Mn.y=Math.min(pe.y-$.U-$.F*.6,Pe.y-ut.U-ut.F*.5),Mn.addScaledVector(xn($,0,0,1,ze),.06),cn($,1,ii.copy(Mn).add(ze.set(-.025,0,0)),xn($,.6,-.6,-.4,Bn)),cn(ut,0,ii.copy(Mn).add(ze.set(.025,0,0)),xn(ut,-.6,-.6,-.4,Bn))}let ks=1;function ma(b,I){if(!De)return;let N=I.life,$=I.fam>.001&&I.famGo<.999,ut=N>.001?"life":$?"fam":null,bt=!!I.car&&ut!=="fam";if(i.visible=!!ut||bt,A.visible=bt&&!I.carOff,A.visible&&(A.position.copy(De.carF),A.rotation.set(0,Math.PI,0),wt.forEach(Wt=>Wt.rotation.set(0,0,0))),R.concat([_]).forEach(Wt=>Wt.root.userData.hidden=!ut||!!(I.peopleOff&&ut==="life")),Object.entries(w).forEach(([Wt,pt])=>pt.visible=ut==="life"&&I.scene===Wt&&!I.peopleOff),!ut&&!bt)return!1;if(!ut)return i.updateMatrixWorld(!0),[[l.cap,o],[l.sph,a],[l.cyl,c]].forEach(([Wt,pt])=>{Wt.forEach(zt=>pt.setMatrixAt(zt.idx,d)),pt.instanceMatrix.needsUpdate=!0}),st(),!0;P.forEach(Wt=>{let pt=I.scene==="winter"&&ut==="life"?Wt.hat:Wt.base;Wt.p.color.equals(pt)||(Wt.p.color.copy(pt),a.setColorAt(Wt.p.idx,pt),a.instanceColor.needsUpdate=!0)}),R.forEach(In),yn(),ks=ut==="life"?Ln(N/.5):1,ut==="fam"?pa(b,I):I.scene==="winter"?Gi(b):I.scene==="spring"?Ui(b):I.scene==="summer"&&Rl(b),i.updateMatrixWorld(!0);let Gt=(Wt,pt)=>{for(let zt of Wt){if(zt.owner&&zt.owner.userData.hidden){pt.setMatrixAt(zt.idx,d);continue}h.compose(zt.off,zt.rot?u.setFromEuler(zt.rot):u.identity(),zt.scl),p.multiplyMatrices(zt.node.matrixWorld,h),pt.setMatrixAt(zt.idx,p)}pt.instanceMatrix.needsUpdate=!0};return Gt(l.cap,o),Gt(l.sph,a),Gt(l.cyl,c),st(),r.transparent=ks<.999,r.opacity=ks,!0}return{group:i,layout:Ae,update:ma,setShadows(b){o.castShadow=a.castShadow=c.castShadow=b},heights(){i.updateMatrixWorld(!0);let b={};return R.forEach(I=>{I.head.updateWorldMatrix(!0,!1);let N=pe.set(0,I.headD*.52,0).applyMatrix4(I.head.matrixWorld).y;b[I.name]=+(N-I.root.position.y).toFixed(3)}),_.body.updateWorldMatrix(!0,!1),b.dog=+(pe.set(0,.125,0).applyMatrix4(_.body.matrixWorld).y-_.root.position.y).toFixed(3),b},points(){i.updateMatrixWorld(!0);let b={},I=N=>{let $=new C;return N.getWorldPosition($),[+$.x.toFixed(3),+$.y.toFixed(3),+$.z.toFixed(3)]};return R.forEach(N=>{b[N.name]={root:I(N.root),head:I(N.head),torso:I(N.torso),yaw:N.root.rotation.y}}),R.forEach(N=>{b[N.name].feet=N.ank.map(I),b[N.name].hidden=!!N.root.userData.hidden}),b.dog={root:I(_.root),head:I(_.head),yaw:_.root.rotation.y,feet:_.legs.map(N=>{let $=new C(0,-.34,.02);return N.localToWorld($),[+$.x.toFixed(3),+$.y.toFixed(3),+$.z.toFixed(3)]})},b.frisbee=I(ve),b.snowball=I(it),b.kite=I(yt),b.book=I(nn),b.grill=I(ot),b.lounger=I(pn),b.sofa=I(k),b.snowman=I(j),b.bed=I(tt),b},info(){return{visible:i.visible,car:A.visible&&i.visible,people:i.visible&&!T.dad.root.userData.hidden,opacity:ks,scenes:Object.fromEntries(Object.entries(w).map(([b,I])=>[b,I.visible]))}}}}var Hv=`
float h3d_hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float h3d_noise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3d_hash(i), h3d_hash(i + vec3(1,0,0)), f.x), mix(h3d_hash(i + vec3(0,1,0)), h3d_hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3d_hash(i + vec3(0,0,1)), h3d_hash(i + vec3(1,0,1)), f.x), mix(h3d_hash(i + vec3(0,1,1)), h3d_hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;function zh(i){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
`+Hv)}function Ip(i){i.onBeforeCompile=t=>{zh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 e = min(vH3dUv, 1.0 - vH3dUv);
      float seam = smoothstep(0.012, 0.045, min(e.x, e.y));
      float pores = h3d_noise(vH3dW * 55.0);
      float big = h3d_noise(vH3dW * 2.3);
      diffuseColor.rgb *= (0.93 + 0.07 * big) * (0.95 + 0.06 * pores);
      diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.80, 0.80, 0.81), diffuseColor.rgb, seam);`)},i.customProgramCacheKey=()=>"h3d-block"}function Dp(i){i.onBeforeCompile=t=>{zh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float n1 = h3d_noise(vH3dW * 70.0), n2 = h3d_noise(vH3dW * 1.7);
      diffuseColor.rgb *= 0.965 + 0.045 * n1 + 0.03 * (n2 - 0.5);`)},i.customProgramCacheKey=()=>"h3d-plaster"}function Lp(i){i.onBeforeCompile=t=>{zh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float g1 = h3d_noise(vH3dW * 0.11), g2 = h3d_noise(vH3dW * 0.9), g3 = h3d_noise(vH3dW * 7.0);
      diffuseColor.rgb *= 0.86 + 0.16 * g1 + 0.07 * g2 + 0.06 * g3;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 1.0, 0.86), smoothstep(0.55, 0.8, g1) * 0.5);`)},i.customProgramCacheKey=()=>"h3d-ground"}function Np(i){i.onBeforeCompile=t=>{zh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb *= 0.94 + 0.08 * h3d_noise(vec3(vH3dW.x * 9.0, vH3dW.y * 0.5, vH3dW.z * 0.5));`)},i.customProgramCacheKey=()=>"h3d-metal"}function Up(i,t){i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
 diffuseColor.rgb *= mix(0.72, 1.04, vTip);`)},i.customProgramCacheKey=()=>"h3d-grass"}var cr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ps=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Wv=new ro(-1,1,1,-1,0,1),vd=class extends Zn{constructor(){super(),this.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rn([0,2,0,0,2,0],2))}},Xv=new vd,hr=class{constructor(t){this._mesh=new ke(Xv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Wv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var la=class extends ps{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof li?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ds.clone(t.uniforms),this.material=new li({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new hr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var wl=class extends ps{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},kh=class extends ps{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Gh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ie);this._width=n.width,this._height=n.height,e=new pi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new la(cr),this.copyPass.material.blending=qi,this.timer=new ja}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wl!==void 0&&(o instanceof wl?n=!0:o instanceof kh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vh=class extends ps{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ot}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Fp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ot(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ca=class i extends ps{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ie(t.x,t.y):new ie(256,256),this.clearColor=new Ot(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new pi(r,o,{type:yi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new pi(r,o,{type:yi,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new pi(r,o,{type:yi,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Fp;this.highPassUniforms=ds.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new li({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ds.clone(cr.uniforms),this.blendMaterial=new li({uniforms:this.copyUniforms,vertexShader:cr.vertexShader,fragmentShader:cr.fragmentShader,premultipliedAlpha:!0,blending:Xr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ot,this._oldClearAlpha=1,this._basic=new ts,this._fsQuad=new hr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new li({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new li({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ca.BlurDirectionX=new ie(1,0);ca.BlurDirectionY=new ie(0,1);var El={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Hh=class extends ps{constructor(){super(),this.isOutputPass=!0,this.uniforms=ds.clone(El.uniforms),this.material=new $o({name:El.name,uniforms:this.uniforms,vertexShader:El.vertexShader,fragmentShader:El.fragmentShader}),this._fsQuad=new hr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},An.getTransfer(this._outputColorSpace)===Xn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===il?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ol?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===al?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===rl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Tl={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ie},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new en},cameraProjectionMatrixInverse:{value:new en},cameraWorldMatrix:{value:new en},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new C(-1,-1,-1)},sceneBoxMax:{value:new C(1,1,1)}},vertexShader:`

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
		}`},Al={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Wh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Op(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=qv(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],c=2*Math.PI*a/n,l=new C(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Sr(s,t,t);return r.wrapS=Ds,r.wrapT=Ds,r.needsUpdate=!0,r}function qv(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var Cl={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:yd(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ie},cameraProjectionMatrixInverse:{value:new en},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function yd(i,t,e){let n=Yv(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Yv(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new C(Math.cos(r),Math.sin(r),o))}return n}var Xh=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,p=(c+l)*h,u=c-p,d=l-p,x=t-u,y=e-d,f,m;x>y?(f=1,m=0):(f=0,m=1);let M=x-f+h,T=y-m+h,_=x-1+2*h,R=y-1+2*h,P=c&255,g=l&255,v=this.perm[P+this.perm[g]]%12,F=this.perm[P+f+this.perm[g+m]]%12,w=this.perm[P+1+this.perm[g+1]]%12,B=.5-x*x-y*y;B<0?n=0:(B*=B,n=B*B*this._dot(this.grad3[v],x,y));let k=.5-M*M-T*T;k<0?s=0:(k*=k,s=k*k*this._dot(this.grad3[F],M,T));let Q=.5-_*_-R*R;return Q<0?r=0:(Q*=Q,r=Q*Q*this._dot(this.grad3[w],_,R)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),p=Math.floor(e+l),u=Math.floor(n+l),d=1/6,x=(h+p+u)*d,y=h-x,f=p-x,m=u-x,M=t-y,T=e-f,_=n-m,R,P,g,v,F,w;M>=T?T>=_?(R=1,P=0,g=0,v=1,F=1,w=0):M>=_?(R=1,P=0,g=0,v=1,F=0,w=1):(R=0,P=0,g=1,v=1,F=0,w=1):T<_?(R=0,P=0,g=1,v=0,F=1,w=1):M<_?(R=0,P=1,g=0,v=0,F=1,w=1):(R=0,P=1,g=0,v=1,F=1,w=0);let B=M-R+d,k=T-P+d,Q=_-g+d,U=M-v+2*d,et=T-F+2*d,lt=_-w+2*d,V=M-1+3*d,ct=T-1+3*d,q=_-1+3*d,j=h&255,it=p&255,Mt=u&255,te=this.perm[j+this.perm[it+this.perm[Mt]]]%12,tt=this.perm[j+R+this.perm[it+P+this.perm[Mt+g]]]%12,rt=this.perm[j+v+this.perm[it+F+this.perm[Mt+w]]]%12,qt=this.perm[j+1+this.perm[it+1+this.perm[Mt+1]]]%12,ae=.6-M*M-T*T-_*_;ae<0?s=0:(ae*=ae,s=ae*ae*this._dot3(this.grad3[te],M,T,_));let St=.6-B*B-k*k-Q*Q;St<0?r=0:(St*=St,r=St*St*this._dot3(this.grad3[tt],B,k,Q));let xe=.6-U*U-et*et-lt*lt;xe<0?o=0:(xe*=xe,o=xe*xe*this._dot3(this.grad3[rt],U,et,lt));let He=.6-V*V-ct*ct-q*q;return He<0?a=0:(He*=He,a=He*He*this._dot3(this.grad3[qt],V,ct,q)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,p,u,d,x,y=(t+e+n+s)*c,f=Math.floor(t+y),m=Math.floor(e+y),M=Math.floor(n+y),T=Math.floor(s+y),_=(f+m+M+T)*l,R=f-_,P=m-_,g=M-_,v=T-_,F=t-R,w=e-P,B=n-g,k=s-v,Q=F>w?32:0,U=F>B?16:0,et=w>B?8:0,lt=F>k?4:0,V=w>k?2:0,ct=B>k?1:0,q=Q+U+et+lt+V+ct,j=o[q][0]>=3?1:0,it=o[q][1]>=3?1:0,Mt=o[q][2]>=3?1:0,te=o[q][3]>=3?1:0,tt=o[q][0]>=2?1:0,rt=o[q][1]>=2?1:0,qt=o[q][2]>=2?1:0,ae=o[q][3]>=2?1:0,St=o[q][0]>=1?1:0,xe=o[q][1]>=1?1:0,He=o[q][2]>=1?1:0,de=o[q][3]>=1?1:0,We=F-j+l,yt=w-it+l,an=B-Mt+l,ti=k-te+l,Sn=F-tt+2*l,Wn=w-rt+2*l,pn=B-qt+2*l,oi=k-ae+2*l,qn=F-St+3*l,Gn=w-xe+3*l,me=B-He+3*l,nn=k-de+3*l,D=F-1+4*l,It=w-1+4*l,ln=B-1+4*l,kt=k-1+4*l,ot=f&255,Te=m&255,Se=M&255,ve=T&255,A=a[ot+a[Te+a[Se+a[ve]]]]%32,S=a[ot+j+a[Te+it+a[Se+Mt+a[ve+te]]]]%32,K=a[ot+tt+a[Te+rt+a[Se+qt+a[ve+ae]]]]%32,Ct=a[ot+St+a[Te+xe+a[Se+He+a[ve+de]]]]%32,ft=a[ot+1+a[Te+1+a[Se+1+a[ve+1]]]]%32,Nt=.6-F*F-w*w-B*B-k*k;Nt<0?h=0:(Nt*=Nt,h=Nt*Nt*this._dot4(r[A],F,w,B,k));let wt=.6-We*We-yt*yt-an*an-ti*ti;wt<0?p=0:(wt*=wt,p=wt*wt*this._dot4(r[S],We,yt,an,ti));let dt=.6-Sn*Sn-Wn*Wn-pn*pn-oi*oi;dt<0?u=0:(dt*=dt,u=dt*dt*this._dot4(r[K],Sn,Wn,pn,oi));let at=.6-qn*qn-Gn*Gn-me*me-nn*nn;at<0?d=0:(at*=at,d=at*at*this._dot4(r[Ct],qn,Gn,me,nn));let Rt=.6-D*D-It*It-ln*ln-kt*kt;return Rt<0?x=0:(Rt*=Rt,x=Rt*Rt*this._dot4(r[ft],D,It,ln,kt)),27*(h+p+u+d+x)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var ha=class i extends ps{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Op(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new pi(this.width,this.height,{type:yi,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new li({defines:Object.assign({},Tl.defines),uniforms:ds.clone(Tl.uniforms),vertexShader:Tl.vertexShader,fragmentShader:Tl.fragmentShader,blending:qi,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new qa,this.normalMaterial.blending=qi,this.pdMaterial=new li({defines:Object.assign({},Cl.defines),uniforms:ds.clone(Cl.uniforms),vertexShader:Cl.vertexShader,fragmentShader:Cl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new li({defines:Object.assign({},Al.defines),uniforms:ds.clone(Al.uniforms),vertexShader:Al.vertexShader,fragmentShader:Al.fragmentShader,blending:qi}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new li({uniforms:ds.clone(cr.uniforms),vertexShader:cr.vertexShader,fragmentShader:cr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:el,blendDst:ao,blendEquation:Ns,blendSrcAlpha:tl,blendDstAlpha:ao,blendEquationAlpha:Ns}),this.blendMaterial=new li({uniforms:ds.clone(Wh.uniforms),vertexShader:Wh.vertexShader,fragmentShader:Wh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:kc,blendSrc:el,blendDst:ao,blendEquation:Ns,blendSrcAlpha:tl,blendDstAlpha:ao,blendEquationAlpha:Ns}),this._fsQuad=new hr(null),this._originalClearColor=new Ot,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Ks;s.format=$s,s.type=Ar,this.normalRenderTarget=new pi(this.width,this.height,{minFilter:Ai,magFilter:Ai,type:yi,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=yd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=qi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=qi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=qi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=qi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=qi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Xh,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new Sr(s,t,t,ws,ns);return r.wrapS=Ds,r.wrapT=Ds,r.needsUpdate=!0,r}};ha.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Zv={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.32},uGrain:{value:.035},uNight:{value:0},uRes:{value:new ie(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Bp(i,t,e,n,s,r){if(n==="low")return null;let o=new pi(s,r,{type:yi,samples:n==="high"?4:0}),a=new Gh(i,o);a.addPass(new Vh(t,e));let c=null;if(n==="high"){c=new ha(t,e,s,r),c.output=ha.OUTPUT.Default,c.blendIntensity=.85,c.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),c.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});let p=c.setSize.bind(c);c.setSize=(u,d)=>p(Math.max(1,u>>1),Math.max(1,d>>1)),a.addPass(c)}let l=new ca(new ie(s/2,r/2),0,.55,1.6);l.enabled=!1,a.addPass(l),a.addPass(new Hh);let h=new la(Zv);return a.addPass(h),{composer:a,bloom:l,grade:h,gtao:c,setSize(p,u,d){a.setPixelRatio(d),a.setSize(p,u),l.resolution.set(p*d/2,u*d/2),h.uniforms.uRes.value.set(p*d,u*d)},dispose(){a.dispose(),c&&c.dispose()}}}var Es=window.gsap,Jn=i=>i<0?0:i>1?1:i,Kr=i=>1-Math.pow(1-i,3),zp=i=>1+2.4*Math.pow(i-1,3)+1.4*Math.pow(i-1,2),Cn=(i,t,e)=>i+(t-i)*e,Ut=i=>new Ot(i),Md=(i,t,e,n)=>i.copy(t).lerp(e,n),Ri=12400,mi=1e4,Mi=400,Kv=[[2400,400,2500,3300],[4e3,400,4100,2e3],[5700,400,5800,2e3],[2500,2e3,8700,2100],[400,3300,7600,3400],[6e3,3400,6100,9600],[7500,3400,7600,5900],[6100,5900,8700,6e3],[8700,400,8800,9600],[8800,3300,12e3,3400],[8800,5e3,12e3,5100]],Sd=[["N",900,1800,"wh"],["N",7300,8100,"wh"],["N",9700,11100,"w"],["N",3e3,4e3,"d"],["E",3700,4700,"w"],["E",6400,7800,"w"],["S",9700,11300,"w"],["S",6700,8100,"w"],["S",800,2400,"w"],["S",3300,5100,"d"],["W",7300,8900,"w"],["W",4300,5700,"w"]],Jv=[["h",2700,800,2050],["h",4600,700,2050],["h",6100,700,2050],["v",2350,800,2450],["v",2350,800,8750],["v",3550,800,8750],["v",5150,700,8750],["v",5050,700,7550],["h",7800,800,5950],["h",2700,1600,3350]],Jr=[8800,3400,12e3,5e3],Pr=[800,1e4,5800,12500],po=[2500,-1400,4500,0],Ve=.4,Ni=.25,mo=11,go=.25,js=Ve+mo*Ni+go,Pi=ui.degToRad(30),zi=.5,on={block:Ut("#DAD7D0"),concrete:Ut("#A9A7A1"),sand:Ut("#C9B28C"),earth:Ut("#5E5042"),xps:Ut("#B8C3C4"),pile:Ut("#3A3C41"),wood:Ut("#B08D66"),yellow:Ut("#FFC014"),metal:Ut("#555B64"),plaster:Ut("#E9E3D7"),plinth:Ut("#3B3C40"),frame:Ut("#26282C"),glass:Ut("#56677A"),deck:Ut("#8A684A"),picket:Ut("#7E6853"),paver:Ut("#A6A197"),spruce:Ut("#FFFFFF"),grassDry:Ut("#95A178"),grass:Ut("#6F8A4E"),snow:Ut("#F1F3F5"),autumnGrass:Ut("#B09A62"),birchLeaf:Ut("#86A05E"),autumnLeaf:Ut("#D99A35"),bush:Ut("#56714A"),warm:Ut("#FFB46A"),soffit:Ut("#D9D3C7"),sill:Ut("#A3A7AD")};function $v(i,t){t=t||{};let e=!!t.reduce;Es&&Es.ticker.lagSmoothing(250,50);let n=t.onEvent||function(){},s=Math.min(window.innerWidth,window.innerHeight)<600||/Mobi|Android/i.test(navigator.userAgent),r=new Ph({antialias:!0,alpha:!1,powerPreference:"high-performance"}),o=r.getContext(),a=o.getExtension("WEBGL_debug_renderer_info"),c=a?String(o.getParameter(a.UNMASKED_RENDERER_WEBGL)):"",l=new URLSearchParams(location.search).get("q"),h=/SwiftShader|llvmpipe|Mali-(4|T[67])|Adreno \(TM\) [345]\d\d|PowerVR SGX|Intel\(R\) HD Graphics [2-5]\d{2,3}\b/i.test(c),p=/Radeon\(TM\) Vega \d|Vega \d Graphics|UHD Graphics|HD Graphics|Iris/i.test(c),u=l||(h?"low":s||p?"medium":"high"),d={high:1.5,medium:s?1.5:1.25,low:1},x=Math.min(window.devicePixelRatio||1,d[u]);r.setPixelRatio(x),r.outputColorSpace=ls,r.toneMapping=lo,r.toneMappingExposure=1,r.shadowMap.enabled=!0,r.shadowMap.type=oo,r.shadowMap.autoUpdate=!1,r.localClippingEnabled=!0;let y=r.domElement;y.className="h3d__canvas",i.appendChild(y),i.classList.add("q-"+u);let f=new Ho,m=new ji(30,1,.5,600),M={top:{value:Ut("#9DB4C8")},hor:{value:Ut("#E8E3D8")},sunDir:{value:new C(.5,.4,.6).normalize()},sunCol:{value:Ut("#FFE2B8")},sunAmt:{value:.35}},T=new li({side:Zi,depthWrite:!1,fog:!1,uniforms:M,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt; varying vec3 vP;void main(){ float h = clamp(vP.y, 0.0, 1.0); vec3 c = mix(hor, top, pow(h, 0.5));float s = max(dot(normalize(vP), sunDir), 0.0); c += sunCol * (pow(s, 6.0) * 0.4 + pow(s, 900.0) * 2.0) * sunAmt;gl_FragColor = vec4(c, 1.0); }"});f.add(new ke(new es(500,32,16),T)),f.fog=new Oa(Ut("#E6D7C2"),75,300);let _=new Za(Ut("#C9D7E4"),Ut("#857A69"),1.25);f.add(_);let R=new $a(Ut("#FFF1DE"),2.4);R.castShadow=!0;let P=u==="high"&&!s?2048:1024;R.shadow.mapSize.set(P,P),R.shadow.bias=-4e-4,R.shadow.normalBias=.03,R.shadow.radius=4;let g=R.shadow.camera;g.left=-21,g.right=21,g.top=21,g.bottom=-21,g.near=5,g.far=100,f.add(R,R.target);let v=new Qo(Ut("#FFB46A"),0,8,1.6),F=new Qo(Ut("#FFB46A"),0,9,1.6);f.add(v,F);let w={block:new Ht({color:16777215,roughness:.95}),concrete:new Ht({color:on.concrete,roughness:.9}),sand:new Ht({color:on.sand,roughness:1}),earth:new Ht({color:on.earth,roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),xps:new Ht({color:on.xps,roughness:.8}),pile:new Ht({color:on.pile,roughness:.45,metalness:.6}),wood:new Ht({color:on.wood,roughness:.85}),yellow:new Ht({color:on.yellow,roughness:.6,emissive:on.yellow,emissiveIntensity:.15}),metal:new Ht({color:on.metal,roughness:.5,metalness:.2}),rib:new Ht({color:Ut("#7E858F"),roughness:.3,metalness:.35}),plaster:new Ht({color:on.plaster.clone(),roughness:.93,clippingPlanes:[new cs(new C(0,-1,0),0)]}),plinth:new Ht({color:on.plinth,roughness:.8}),frame:new Ht({color:on.frame,roughness:.55,metalness:.25}),glass:new Ht({color:on.glass,roughness:.04,metalness:.65,emissive:on.warm,emissiveIntensity:0}),deck:new Ht({color:16777215,roughness:.82}),picket:new Ht({color:on.picket,roughness:.85}),post:new Ht({color:on.frame,roughness:.5,metalness:.4}),paver:new Ht({color:16777215,roughness:.95}),spruce:new Ht({color:16777215,roughness:1,vertexColors:!0}),trunk:new Ht({color:16777215,roughness:.9,vertexColors:!0}),leaf:new Ht({color:on.birchLeaf.clone(),roughness:1,vertexColors:!0}),bush:new Ht({color:on.bush.clone(),roughness:1,vertexColors:!0}),twig:new Ht({color:16777215,roughness:.85,vertexColors:!0}),haze:new Ht({color:Ut("#B9B2AA"),roughness:1,transparent:!0,opacity:.34,depthWrite:!1}),office:new ts({color:on.yellow,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),roofSnow:new Ht({color:on.snow,roughness:.9,transparent:!0,opacity:0}),soffit:new Ht({color:on.soffit,roughness:.9}),sill:new Ht({color:on.sill,roughness:.4,metalness:.5}),chrome:new Ht({color:Ut("#D2D5DA"),roughness:.25,metalness:.9}),lamp:new Ht({color:Ut("#FFF0D8"),emissive:on.warm,emissiveIntensity:0,roughness:.5}),film:new Ht({color:Ut("#DCE5EA"),roughness:.12,metalness:.1,transparent:!0,opacity:.32,depthWrite:!1}),bag:new Ht({color:Ut("#E6E2DA"),roughness:.9}),truck:new Ht({color:16777215,roughness:.5,metalness:.15,vertexColors:!0})};Ip(w.block),Dp(w.plaster),Np(w.metal),w.plinth.clippingPlanes=w.plaster.clippingPlanes;{let L=document.createElement("canvas");L.width=64,L.height=8;let z=L.getContext("2d");z.fillStyle="#808080",z.fillRect(0,0,64,8),z.fillStyle="#9a9a9a",z.fillRect(30,0,4,8);let W=new wr(L);W.wrapS=W.wrapT=Ds,w.metal.bumpMap=W,w.metal.bumpScale=.6}let B=u==="low"?80:140,k=new Wi(640,640,B,B);k.rotateX(-Math.PI/2);let Q=(L,z)=>{let W=Math.hypot(L,z),X=ui.smoothstep(W,26,70);return(Math.sin(L*.04)*Math.cos(z*.045)*3+Math.sin(L*.09+z*.06)*1.1)*X};{let L=k.attributes.position;for(let z=0;z<L.count;z++)L.setY(z,Q(L.getX(z),L.getZ(z)));k.computeVertexNormals()}let U=new Ht({color:on.grassDry.clone(),roughness:1});Lp(U);let et=new ke(k,U);et.receiveShadow=!0,f.add(et);let lt=(L,z)=>{let W=document.createElement("canvas");W.width=W.height=z;let X=W.getContext("2d"),Vt=X.createRadialGradient(z/2,z/2,0,z/2,z/2,z/2);return L.forEach(([se,ne])=>Vt.addColorStop(se,ne)),X.fillStyle=Vt,X.fillRect(0,0,z,z),new wr(W)},V=lt([[0,"rgba(0,0,0,0.55)"],[.15,"rgba(0,0,0,0.5)"],[1,"rgba(0,0,0,0)"]],128),ct=lt([[0,"rgba(255,200,130,1)"],[.35,"rgba(255,170,90,0.35)"],[1,"rgba(255,150,70,0)"]],64),q=lt([[0,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]],32),j=new ke(new Wi(1,1),new ts({map:V,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-3}));j.rotation.x=-Math.PI/2,j.position.y=.02,f.add(j);let it=[new ts({color:Ut("#3E5548"),fog:!0}),new ts({color:Ut("#6E8584"),fog:!0})],Mt=[Ut("#3E5548"),Ut("#738A88")],te=new ke(_d(190,8,7,3,260),it[0]),tt=new ke(_d(290,16,12,9,200),it[1]);f.add(te,tt);let rt=new Ne(1,1,1),qt=new On(.5,.5,1,12),ae=[xd(1),xd(2)],St=Ep(5),xe=Uh(7,7,.17,.13,.6),He=Uh(11,4,.35,.42,.3),de=Ap(9),We=Uh(13,5,.15,.12,.62),yt=new ai,an=null,ti=[];{let L=u==="low"?80:u==="medium"?120:170,z=new Li(ae[0],w.spruce,L),W=new Li(St,w.trunk,40),X=new Li(xe,w.leaf,40),Vt=new Li(de,w.twig,40),se=new Li(We,w.haze,40),ne=Zr(17),Re=0,ge=0;for(let Y=0;Y<L*2&&Re<L;Y++){let Zt=ne()*Math.PI*2,Qt=38+Math.pow(ne(),.7)*95,mt=Math.sin(Zt),gt=Math.cos(Zt);if(gt>.15&&Qt<110)continue;let oe=mt*Qt,xt=gt*Qt,Tt=Q(oe,xt);if(ne()<.18&&ge<40&&Qt<80){let vt=9+ne()*5;yt.position.set(oe,Tt,xt),yt.scale.set(vt,vt,vt),yt.rotation.set(0,ne()*6,0),yt.updateMatrix(),W.setMatrixAt(ge,yt.matrix),X.setMatrixAt(ge,yt.matrix),Vt.setMatrixAt(ge,yt.matrix),se.setMatrixAt(ge,yt.matrix),ge++;continue}let le=11+ne()*10;yt.position.set(oe,Tt-.3,xt),yt.scale.set(le*(.9+ne()*.3),le,le*(.9+ne()*.3)),yt.rotation.set(0,ne()*6,0),yt.updateMatrix(),z.setMatrixAt(Re++,yt.matrix)}z.count=Re,W.count=ge,X.count=ge,Vt.count=ge,se.count=ge,Vt.visible=se.visible=!1,f.add(z,W,X,Vt,se),an=X,ti=[Vt,se]}let Sn={uTime:{value:0},uWind:{value:u==="low"?0:1},uZone:{value:[0,0,1,1]},uZoneK:{value:0},uHouse:{value:[0,0,1,1]},uHouseK:{value:0},uSnow:{value:0},uGrow:{value:1},uPath:{value:[0,0,.1,.1]},uPathK:{value:0}},Wn=new Ht({color:Ut("#FFFFFF"),roughness:.95,side:Xi});Up(Wn,Sn);let pn=s?5e3:26e3,oi={high:pn,medium:s?pn:Math.round(pn*.55),low:s?2200:2500},qn=Tp();{let L=qn.attributes.normal;for(let z=0;z<L.count;z++)L.setXYZ(z,0,1,0)}let Gn=new Li(qn,Wn,pn);{let L=Zr(99),z=new Ot,W=[Ut("#7C9457"),Ut("#718C4E"),Ut("#87995D"),Ut("#93A062"),Ut("#6A8449")];for(let X=0;X<pn;X++){let Vt,se,ne=s?30:34,Re=s?-19:-21,ge=s?35:38,Y=s?12:14,Zt=s?16:22;if(X%3)Vt=(L()-.5)*ne,se=Re+L()*ge;else{let mt=L()*6.283,gt=Y+L()*Zt;Vt=Math.cos(mt)*gt,se=Math.sin(mt)*gt}let Qt=.8+L()*.5;yt.position.set(Vt,Q(Vt,se),se),yt.rotation.set((L()-.5)*.3,L()*6.28,0),yt.scale.set(Qt,Qt*(.75+L()*.5),Qt),yt.updateMatrix(),Gn.setMatrixAt(X,yt.matrix),Gn.setColorAt(X,z.copy(W[L()*W.length|0]).multiplyScalar(.94+L()*.14))}Gn.count=oi[u],Gn.frustumCulled=!1,Gn.receiveShadow=!0,f.add(Gn)}class me{constructor(z,W,X,Vt,se){se=se||{},this.items=X,this.mode=Vt,this.d=se.d||.12,this.h=se.h||1.6,this.mesh=new Li(z,W,Math.max(1,X.length)),this.mesh.count=X.length,this.mesh.instanceMatrix.setUsage(gl),this.mesh.castShadow=se.cast!==!1,this.mesh.receiveShadow=se.receive!==!1,this.mesh.frustumCulled=!1,se.colors&&X.forEach((ne,Re)=>this.mesh.setColorAt(Re,ne.c)),this.last=-1,this.update(0,!0)}update(z,W){if(!W&&Math.abs(z-this.last)<1e-5)return!1;this.last=z;let X=this.d,Vt=this.items,se=this.mode,ne=!1,Re=!1;for(let ge=0;ge<Vt.length;ge++){let Y=Vt[ge],Zt=Jn((z-Y.t*(1-X))/X),Qt=Zt<=.001?0:Zt>=1?2:1;if(Qt!==0&&(ne=!0),!(!W&&Qt!==1&&Y._s===Qt)){if(Y._s=Qt,Re=!0,Zt<=.001)yt.scale.set(0,0,0),yt.position.set(Y.x,Y.y,Y.z),yt.rotation.set(0,0,0);else if(yt.rotation.set(Y.rx||0,Y.ry||0,Y.rz||0,"YXZ"),se==="drop"){let mt=Kr(Math.min(1,Zt/.8)),gt=Zt>.72?Math.sin((Zt-.72)/.28*Math.PI)*.06:0;yt.position.set(Y.x,Y.y+(1-mt)*this.h-Y.sy*gt/2,Y.z),yt.scale.set(Y.sx*(1+gt*.4),Y.sy*(1-gt),Y.sz*(1+gt*.4))}else if(se==="grow"){let mt=Kr(Zt);yt.position.set(Y.x,Y.y-Y.sy/2+Y.sy*mt/2,Y.z),yt.scale.set(Y.sx,Math.max(1e-4,Y.sy*mt),Y.sz)}else if(se==="growBase"){let mt=zp(Zt);yt.position.set(Y.x,Y.y,Y.z),yt.scale.set(Y.sx*mt,Y.sy*mt,Y.sz*mt)}else if(se==="screw"){let mt=Kr(Zt);yt.position.set(Y.x,Y.y+(1-mt)*this.h,Y.z),yt.rotation.y=(1-mt)*14,yt.scale.set(Y.sx,Y.sy,Y.sz)}else if(se==="slideX"){let mt=Kr(Zt);yt.position.set(Y.x-Y.sx/2+Y.sx*mt/2,Y.y,Y.z),yt.scale.set(Math.max(1e-4,Y.sx*mt),Y.sy,Y.sz)}else{let mt=zp(Zt);yt.position.set(Y.x,Y.y,Y.z),yt.scale.set(Y.sx*mt,Y.sy*mt,Y.sz*mt)}yt.updateMatrix(),this.mesh.setMatrixAt(ge,yt.matrix)}}return Re&&(this.mesh.instanceMatrix.needsUpdate=!0),this.mesh.visible=ne,!0}}let nn=null,D={},It={},ln={},kt=1,ot=L=>(L-Ri/2)/1e3*kt,Te=L=>(L-mi/2)/1e3*kt,Se=new Set([rt,qt,qn,St,xe,He,de,We,...ae]);function ve(L,z,W,X,Vt){let se=[],ne=L,Re=Vt.slice().sort((Y,Zt)=>Y[0]-Zt[0]);for(let Y of Re)Y[1]<=ne||Y[0]>=z||(Y[0]>ne&&se.push([ne,Y[0]]),ne=Math.max(ne,Y[1]));ne<z&&se.push([ne,z]);let ge=[];for(let[Y,Zt]of se){let Qt=Y,mt=L+X+Math.ceil((Qt-L-X)/W+1e-6)*W;for(mt-Qt<.08*W&&(mt+=W);Qt<Zt-1e-4;){let gt=Math.min(mt,Zt);gt-Qt>.02&&ge.push([Qt,gt]),Qt=gt,mt+=W}}return ge}let A=L=>L==="d"?[0,8]:L==="wh"?[5,8]:[3,8];function S(L){nn&&(f.remove(nn),nn.traverse(xt=>{xt.geometry&&!Se.has(xt.geometry)&&xt.geometry.dispose(),xt.isInstancedMesh&&xt.dispose()})),kt=L,nn=new $e,D={},It={},ln={};let z=Ri/1e3*kt,W=mi/1e3*kt,X=Mi/1e3*kt,Vt={N:{fixed:"z",c:Te(Mi/2)},S:{fixed:"z",c:Te(mi-Mi/2)},W:{fixed:"x",c:ot(Mi/2)},E:{fixed:"x",c:ot(Ri-Mi/2)}};{let Tt=[[-z/2,-W/2],[z/2,-W/2],[z/2,W/2],[-z/2,W/2]],le=[],vt=[];Tt.forEach(([Fe,Ee],ue)=>{let Xt=Math.sign(Fe),Et=Math.sign(Ee);[[Fe+Xt*1.2,Ee],[Fe,Ee+Et*1.2]].forEach(([he,Be],Me)=>{let _e=(ue*2+Me)/8;le.push({x:he,y:.3,z:Be,sx:.06,sy:.6,sz:.06,t:_e}),vt.push({x:he,y:.62,z:Be,sx:.07,sy:.06,sz:.07,t:_e})})}),D.stake=new me(rt,w.wood,le,"grow",{d:.3}),D.stakeTip=new me(rt,w.yellow,vt,"pop",{d:.3});let Lt=.5,Jt=.014;D.string=new me(rt,w.yellow,[{x:0,y:Lt,z:-W/2,sx:z+2*1.2,sy:Jt,sz:Jt,t:.2},{x:z/2,y:Lt,z:0,sx:Jt,sy:Jt,sz:W+2*1.2,t:.4},{x:0,y:Lt,z:W/2,sx:z+2*1.2,sy:Jt,sz:Jt,t:.6},{x:-z/2,y:Lt,z:0,sx:Jt,sy:Jt,sz:W+2*1.2,t:.8}],"slideX",{d:.35,cast:!1}),D.lime=new me(rt,new ts({color:15987178}),[{x:0,y:.012,z:-W/2,sx:z,sy:.01,sz:.05,t:.3},{x:z/2,y:.012,z:0,sx:.05,sy:.01,sz:W,t:.5},{x:0,y:.012,z:W/2,sx:z,sy:.01,sz:.05,t:.7},{x:-z/2,y:.012,z:0,sx:.05,sy:.01,sz:W,t:.9}],"slideX",{d:.4,cast:!1}),ln.dimW=new C(-z*.3,.5,W/2+1.2+.2),ln.dimD=new C(z/2+1.2+.2,.5,0),ln.found=new C(z/2,Ve,W/2)}It.earth=new ke(new Wi(z+3,W+3),w.earth),It.earth.rotation.x=-Math.PI/2,It.earth.position.y=.015,It.earth.receiveShadow=!0,nn.add(It.earth),It.sand=new ke(rt,w.sand),It.sand.receiveShadow=!0,nn.add(It.sand);{let xt=[],Tt=1.2*kt,le=.6*kt,vt=z+.3,Lt=W+.3,Jt=Math.ceil(vt/Tt)+1,Fe=Math.ceil(Lt/le);for(let Ee=0;Ee<Jt;Ee++)for(let ue=0;ue<Fe;ue++){let Xt=ue%2*Tt*.5,Et=Math.max(-vt/2,-vt/2+Ee*Tt-Xt),he=Math.min(-vt/2+(Ee+1)*Tt-Xt,vt/2);if(he-Et<.05)continue;let Be=-Lt/2+ue*le,Me=Math.min(Be+le,Lt/2),_e=(Et+he)/2,qe=(Be+Me)/2;xt.push({x:_e,y:.21,z:qe,sx:he-Et-.015,sy:.1,sz:Me-Be-.015,t:Jn((_e+vt/2)/vt*.75+(qe+Lt/2)/Lt*.25)})}D.xps=new me(rt,w.xps,xt,"drop",{d:.12,h:1.2})}It.slab=new ke(rt,w.concrete),It.slab.castShadow=It.slab.receiveShadow=!0,nn.add(It.slab);{let xt=[],Tt=[],le=(ue,Xt,Et,he,Be)=>{let Me=Math.hypot(Et-ue,he-Xt),_e=Math.max(1,Math.round(Me/Be));for(let qe=0;qe<=_e;qe++)Tt.push([Cn(ue,Et,qe/_e),Cn(Xt,he,qe/_e)])},vt=z/2-X/2,Lt=W/2-X/2;le(-vt,-Lt,vt,-Lt,2.1*kt),le(-vt,Lt,vt,Lt,2.1*kt),le(-vt,-Lt,-vt,Lt,2.1*kt),le(vt,-Lt,vt,Lt,2.1*kt),le(ot(8750),-Lt,ot(8750),Lt,2.1*kt),le(-vt,Te(3350),ot(8750),Te(3350),2.1*kt);let Jt=new Set;Tt.forEach(([ue,Xt])=>{let Et=Math.round(ue*4)+":"+Math.round(Xt*4);Jt.has(Et)||(Jt.add(Et),xt.push({x:ue,y:.15-1.4,z:Xt,sx:.12,sy:2.8,sz:.12,t:Jn((ue+z/2)/z*.7+(Xt+W/2)/W*.3)}))}),D.piles=new me(qt,w.pile,xt,"screw",{d:.1,h:2.6});let Fe=.25,Ee=.3;D.grill=new me(rt,w.concrete,[{x:0,y:Fe,z:-Lt,sx:z,sy:Ee,sz:X,t:0},{x:vt,y:Fe,z:0,sx:X,sy:Ee,sz:W,t:.2},{x:0,y:Fe,z:Lt,sx:z,sy:Ee,sz:X,t:.4},{x:-vt,y:Fe,z:0,sx:X,sy:Ee,sz:W,t:.6},{x:ot(8750),y:Fe,z:0,sx:.3*kt,sy:Ee,sz:W-X,t:.8},{x:(ot(8750)-vt)/2,y:Fe,z:Te(3350),sx:ot(8750)+vt,sy:Ee,sz:.3*kt,t:.9}],"slideX",{d:.35}),It.floor=new ke(rt,w.concrete),It.floor.castShadow=It.floor.receiveShadow=!0,nn.add(It.floor)}It.office=new ke(new Wi(1,1),w.office),It.office.rotation.x=-Math.PI/2,It.office.position.set((ot(Jr[0])+ot(Jr[2]))/2,Ve+.012,(Te(Jr[1])+Te(Jr[3]))/2),It.office.scale.set(ot(Jr[2])-ot(Jr[0]),Te(Jr[3])-Te(Jr[1]),1),nn.add(It.office),ln.office=It.office.position.clone().setY(Ve+.3);let se=[],ne=[],Re=(xt,Tt)=>new Ot(on.block).multiplyScalar(.93+.09*lr(xt*.013+Tt*7.7));for(let xt=0;xt<mo;xt++){let Tt=Ve+xt*Ni+Ni/2,le=xt%2===1;for(let vt of["N","S","W","E"]){let Lt=Vt[vt],Jt,Fe;vt==="N"||vt==="S"?(Jt=le?Mi:0,Fe=le?Ri-Mi:Ri):(Jt=le?0:Mi,Fe=le?mi:mi-Mi);let Ee=[],ue=[];Sd.filter(Xt=>Xt[0]===vt).forEach(Xt=>{let[Et,he]=A(Xt[3]);xt>=Et&&xt<=he&&Ee.push([Xt[1],Xt[2]]),xt===he+1&&ue.push([Xt[1]-250,Xt[2]+250])}),ve(Jt,Fe,600,le?300:0,Ee.concat(ue)).forEach(([Xt,Et])=>{let he=(Xt+Et)/2,Be=(Et-Xt)/1e3*kt,Me=vt==="N"?he/Ri*.25:vt==="E"?.25+he/mi*.25:vt==="S"?.5+(1-he/Ri)*.25:.75+(1-he/mi)*.25,_e=Jn((xt+Me*.9)/(mo+.2)),qe=Lt.fixed==="z"?{x:ot(he),y:Tt,z:Lt.c,sx:Be-.01,sy:Ni-.01,sz:X,t:_e}:{x:Lt.c,y:Tt,z:Te(he),sx:X,sy:Ni-.01,sz:Be-.01,t:_e};qe.c=Re(he+vt.charCodeAt(0)*97,xt),se.push(qe)}),ue.forEach(([Xt,Et])=>{let he=(Xt+Et)/2,Be=(Et-Xt)/1e3*kt,Me=Lt.fixed==="z"?{x:ot(he),y:Tt,z:Lt.c,sx:Be,sy:Ni,sz:X*.98}:{x:Lt.c,y:Tt,z:Te(he),sx:X*.98,sy:Ni,sz:Be};Me.t=ne.length%13/13,ne.push(Me)})}Kv.forEach((vt,Lt)=>{let Jt=vt[2]-vt[0]>vt[3]-vt[1],Fe=Jt?vt[0]:vt[1],Ee=Jt?vt[2]:vt[3],ue=Jt?(vt[1]+vt[3])/2:(vt[0]+vt[2])/2,Xt=[];Jv.forEach(Et=>{Et[0]==="h"!==Jt||Math.abs(Et[3]-ue)>60||xt<=8&&Xt.push([Et[1],Et[1]+Et[2]])}),ve(Fe,Ee,600,le?300:0,Xt).forEach(([Et,he])=>{let Be=(Et+he)/2,Me=(he-Et)/1e3*kt,_e=Jn((xt+.95)/(mo+.2)),qe=Jt?{x:ot(Be),y:Tt,z:Te(ue),sx:Me-.01,sy:Ni-.01,sz:.1*kt,t:_e}:{x:ot(ue),y:Tt,z:Te(Be),sx:.1*kt,sy:Ni-.01,sz:Me-.01,t:_e};qe.c=Re(Be+Lt*31,xt).multiplyScalar(1.02),se.push(qe)})})}D.walls=new me(rt,w.block,se,"drop",{d:.06,h:1.4,colors:!0}),D.lintel=new me(rt,w.concrete,ne,"drop",{d:.25,h:.8});{let xt=Ve+mo*Ni+go/2;D.belt=new me(rt,w.concrete,[{x:0,y:xt,z:Te(Mi/2),sx:z,sy:go,sz:X,t:0},{x:ot(Ri-Mi/2),y:xt,z:0,sx:X,sy:go,sz:W-2*X,t:.25},{x:0,y:xt,z:Te(mi-Mi/2),sx:z,sy:go,sz:X,t:.5},{x:ot(Mi/2),y:xt,z:0,sx:X,sy:go,sz:W-2*X,t:.75}],"grow",{d:.3}),ln.belt=new C(ot(Ri-Mi/2),xt+.2,Te(mi-Mi/2)),ln.walls=new C(ot(Ri*.62),Ve+1.6,Te(mi))}{let xt=[];for(let Tt=0;Tt<12;Tt++){let le=mi/2e3*kt-(Tt+1)*Ni/Math.tan(Pi)-.05;if(le<.15)break;let vt=js+Tt*Ni+Ni/2;for(let Lt of[ot(Mi/2),ot(Ri-Mi/2)])ve(-le*1e3,le*1e3,600*kt,Tt%2?300*kt:0,[]).forEach(([Jt,Fe])=>{xt.push({x:Lt,y:vt,z:(Jt+Fe)/2e3,sx:X,sy:Ni-.01,sz:(Fe-Jt)/1e3-.01,t:Jn(Tt/11+(Lt>0?.04:0)),c:Re(Jt+Lt*7,Tt+20)})})}D.gable=new me(rt,w.block,xt,"drop",{d:.12,h:1,colors:!0})}let ge=mi/2e3*kt,Y=(ge+zi)/Math.cos(Pi),Zt=-z/2-zi,Qt=z/2+zi,mt=js+ge*Math.tan(Pi),gt=mt-(ge+zi)*Math.tan(Pi),oe=(xt,Tt)=>{let le=xt*(ge+zi)/2;return{y:mt-(ge+zi)/2*Math.tan(Pi)+Math.cos(Pi)*Tt,z:le+xt*Math.sin(Pi)*Tt}};{let xt=[],Tt=[],le=[],vt=[],Lt=[];for(let Xt of[1,-1]){let Et=Math.round((Qt-Zt)/.6);for(let _e=0;_e<=Et;_e++){let qe=Cn(Zt+.05,Qt-.05,_e/Et),Qe=oe(Xt,.1);xt.push({x:qe,y:Qe.y,z:Qe.z,sx:.06,sy:.2,sz:Y,rx:Xt*Pi,t:Jn(_e/Et*.85+(Xt<0?.1:0))})}let he=.5,Be=Math.ceil((Qt-Zt)/he);for(let _e=0;_e<Be;_e++){let qe=Zt+_e*he,Qe=Math.min(qe+he,Qt),Qn=Jn(_e/Be*.9+(Xt<0?.06:0)),Ye=oe(Xt,.215),zn=oe(Xt,.245),kn=oe(Xt,.27);Tt.push({x:(qe+Qe)/2,y:Ye.y,z:Ye.z,sx:Qe-qe-.004,sy:.02,sz:Y+.06,rx:Xt*Pi,t:Qn}),le.push({x:Qe,y:zn.y,z:zn.z,sx:.05,sy:.055,sz:Y+.06,rx:Xt*Pi,t:Qn}),vt.push({x:(qe+Qe)/2,y:kn.y+.02,z:kn.z,sx:Qe-qe,sy:.08,sz:Y-.35,rx:Xt*Pi,t:0})}let Me=.9;for(let _e of[0,.1]){let qe=Xt*(ge+zi-(Me+_e)*Math.cos(Pi)),Qe=gt+(Me+_e)*Math.sin(Pi)+.3;Lt.push({x:0,y:Qe-.02,z:qe,sx:z*.9,sy:.018,sz:.018,t:0})}}D.rafters=new me(rt,w.wood,xt,"drop",{d:.15,h:1.2}),D.metal=new me(rt,w.metal,Tt,"drop",{d:.14,h:1.6}),D.ribs=new me(rt,w.rib,le,"drop",{d:.14,h:1.6,cast:!1}),D.roofSnow=new me(rt,w.roofSnow,vt,"pop",{d:.01,cast:!1}),D.guards=new me(rt,w.frame,Lt,"pop",{d:1,cast:!1});let Jt=[],Fe=[],Ee=[],ue=[];for(let Xt of[1,-1]){Jt.push({x:0,y:gt+.08,z:Xt*(ge+zi+.02),sx:Qt-Zt+.06,sy:.24,sz:.04,t:0}),Fe.push({x:0,y:gt-.03,z:Xt*(ge+zi/2+.03),sx:Qt-Zt,sy:.02,sz:zi-.02,t:0}),Ee.push({x:0,y:gt+.02,z:Xt*(ge+zi+.12),sx:Qt-Zt+.1,sy:.12,sz:.14,t:0});for(let Et of[-1,1])ue.push({x:Et*(z/2+.15),y:(gt+.02)/2,z:Xt*(ge+zi+.12),sx:.09,sy:gt+.02,sz:.09,t:0})}for(let Xt of[Zt-.02,Qt+.02])for(let Et of[1,-1]){let he=oe(Et,.1);Jt.push({x:Xt,y:he.y,z:he.z,sx:.04,sy:.28,sz:Y+.05,rx:Et*Pi,t:0});let Be=oe(Et,-.02);Fe.push({x:Xt+Math.sign(Xt)*-.25,y:Be.y,z:Be.z,sx:.48,sy:.02,sz:Y,rx:Et*Pi,t:0})}D.fascia=new me(rt,w.frame,Jt,"pop",{d:1}),D.soffit=new me(rt,w.soffit,Fe,"pop",{d:1,cast:!1}),D.gutter=new me(rt,w.frame,Ee,"pop",{d:1,cast:!1}),D.pipes=new me(qt,w.frame,ue,"grow",{d:1}),It.ridge=new ke(rt,w.metal),It.ridge.position.set(0,mt+.26,0),It.ridge.rotation.x=Math.PI/4,It.ridge.userData.size=[Qt-Zt,.24,.24],It.ridge.castShadow=!0,nn.add(It.ridge),ln.roof=new C(-z*.18,mt-.6,ge*.45)}{let xt=[],Tt=[],le=[],vt=[],Lt=[],Jt=[],Fe=[];Sd.forEach(([Ee,ue,Xt,Et])=>{let[he,Be]=A(Et),Me=Ve+he*Ni,_e=Ve+(Be+1)*Ni,qe=(ue+Xt)/2,Qe=(Xt-ue)/1e3*kt,Qn=Vt[Ee],Ye=Ee==="N"||Ee==="W"?-1:1,zn=X*.12*Ye,kn=.065,Hn=(os,Hs,Ws)=>Qn.fixed==="z"?{x:ot(qe)+os,y:Hs,z:Qn.c+(Ws===void 0?zn:Ws)}:{x:Qn.c+(Ws===void 0?zn:Ws),y:Hs,z:Te(qe)+os},$n=(os,Hs,Ws)=>Qn.fixed==="z"?{sx:os,sy:Hs,sz:Ws||.1}:{sx:Ws||.1,sy:Hs,sz:os},di=Jn(xt.length/80),Gs=(os,Hs,Ws,Dl)=>xt.push(Object.assign(Hn(os,Hs),$n(Ws,Dl),{t:di}));Gs(0,_e-kn/2,Qe,kn),Gs(0,Me+kn/2,Qe,kn),Gs(-Qe/2+kn/2,(Me+_e)/2,kn,_e-Me),Gs(Qe/2-kn/2,(Me+_e)/2,kn,_e-Me),Et!=="d"&&Qe>1.1&&Gs(0,(Me+_e)/2,kn*.8,_e-Me),Et==="w"&&Gs(0,Me+(_e-Me)*.72,Qe,kn*.7),Et==="d"&&Qe>1.2&&Gs(0,(Me+_e)/2,kn,_e-Me);let Vs=Object.assign(Hn(0,(Me+_e)/2),$n(Qe-.06,_e-Me-.06,.03),{t:di,door:Et==="d"&&Qe<1.2});if(Vs.door?vt.push(Vs):(Et==="d"&&(Vs.terraceDoor=!0),Ee==="S"&&Et==="w"&&(Vs.southWin=Qe),Tt.push(Vs)),Et!=="d"&&le.push(Object.assign(Hn(0,Me-.02,Ye*(X/2+.11)),$n(Qe+.1,.03,.2),{t:di})),Vs.door){Lt.push(Object.assign(Hn(Qe*.36,Ve+1.05,zn+Ye*.06),$n(.04,.45,.04),{t:di}));for(let os of[-1,1])Fe.push(Object.assign(Hn(os*(Qe/2+.35),Ve+2.05,Ye*(X/2+.12)),$n(.14,.26,.14),{t:di})),Jt.push(Object.assign(Hn(os*(Qe/2+.35),Ve+1.95,Ye*(X/2+.17)),$n(.09,.12,.05),{t:di}))}Et==="d"&&Qe>1.2&&(Fe.push(Object.assign(Hn(Qe/2+.4,Ve+2.05,Ye*(X/2+.12)),$n(.14,.26,.14),{t:di})),Jt.push(Object.assign(Hn(Qe/2+.4,Ve+1.95,Ye*(X/2+.17)),$n(.09,.12,.05),{t:di})))}),D.frames=new me(rt,w.frame,xt,"pop",{d:.2}),D.glass=new me(rt,w.glass,Tt,"pop",{d:.2,cast:!1}),D.door=new me(rt,w.frame,vt,"pop",{d:.5}),D.handle=new me(rt,w.chrome,Lt,"pop",{d:.5,cast:!1}),D.sill=new me(rt,w.sill,le,"pop",{d:.3}),D.lampBody=new me(rt,w.frame,Fe,"pop",{d:.5,cast:!1}),D.lamp=new me(rt,w.lamp,Jt,"pop",{d:.5,cast:!1}),It.glows=new $e,Tt.concat(Jt).forEach((Ee,ue)=>{let Xt=ue>=Tt.length,Et=new Xo(new io({map:ct,color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:Xr,fog:!1})),he=Xt?1.4:Math.max(Ee.sx,Ee.sz,.8)*2.2;Et.scale.set(he,he*.9,1),Et.position.set(Ee.x,Ee.y,Ee.z),Et.userData.lamp=Xt,It.glows.add(Et)}),nn.add(It.glows)}{let xt=X/2+.035,Tt=.07,le=[],vt=[];for(let Jt of["N","S","W","E"]){let Fe=Vt[Jt],Ee=Jt==="N"||Jt==="W"?-1:1,ue=Jt==="N"||Jt==="S",Xt=ue?-Tt*1e3/kt:Mi,Et=ue?Ri+Tt*1e3/kt:mi-Mi,he=Sd.filter(Me=>Me[0]===Jt),Be=[0,3,5,9,mo];for(let Me=0;Me<Be.length-1;Me++){let _e=Be[Me],qe=Be[Me+1],Qe=[];he.forEach(Qn=>{let[Ye,zn]=A(Qn[3]);Ye<qe&&zn+1>_e&&Qe.push([Qn[1],Qn[2]])}),ve(Xt,Et,1e9,0,Qe).forEach(([Qn,Ye])=>{let zn=(Qn+Ye)/2,kn=(Ye-Qn)/1e3*kt,Hn=Ve+_e*Ni+(_e===0?.04:0),$n=Ve+qe*Ni+(qe===mo?go:0);le.push(ue?{x:ot(zn),y:(Hn+$n)/2,z:Fe.c+Ee*xt,sx:kn,sy:$n-Hn,sz:Tt}:{x:Fe.c+Ee*xt,y:(Hn+$n)/2,z:Te(zn),sx:Tt,sy:$n-Hn,sz:kn})})}he.forEach(([,Me,_e,qe])=>{let[Qe,Qn]=A(qe),Ye=Ve+Qe*Ni,zn=Ve+(Qn+1)*Ni,kn=X*.38,Hn=Fe.c+Ee*(X/2-kn/2+.035);for(let Gs of[Me,_e])le.push(ue?{x:ot(Gs),y:(Ye+zn)/2,z:Hn,sx:.03,sy:zn-Ye,sz:kn}:{x:Hn,y:(Ye+zn)/2,z:Te(Gs),sx:kn,sy:zn-Ye,sz:.03});let $n=(Me+_e)/2,di=(_e-Me)/1e3*kt;le.push(ue?{x:ot($n),y:zn-.015,z:Hn,sx:di,sy:.03,sz:kn}:{x:Hn,y:zn-.015,z:Te($n),sx:kn,sy:.03,sz:di})}),vt.push(ue?{x:0,y:Ve/2+.02,z:Fe.c+Ee*xt,sx:z+2*Tt,sy:Ve+.04,sz:Tt+.01}:{x:Fe.c+Ee*xt,y:Ve/2+.02,z:0,sx:Tt+.01,sy:Ve+.04,sz:W}),vt.push(ue?{x:0,y:Ve+.05,z:Fe.c+Ee*(xt+.05),sx:z+2*Tt+.1,sy:.025,sz:.12}:{x:Fe.c+Ee*(xt+.05),y:Ve+.05,z:0,sx:.12,sy:.025,sz:W+.1})}for(let Jt of[ot(Mi/2),ot(Ri-Mi/2)]){let Fe=Jt<0?-1:1;for(let Ee=0;Ee<24;Ee++){let ue=js+Ee*.125,Xt=mi/2e3*kt-(Ee+1)*.125/Math.tan(Pi)+.06;if(Xt<.05)break;le.push({x:Jt+Fe*xt,y:ue+.0625,z:0,sx:Tt,sy:.126,sz:Xt*2})}}let Lt=(Jt,Fe)=>{let Ee=new Li(rt,Fe,Jt.length);return Jt.forEach((ue,Xt)=>{yt.position.set(ue.x,ue.y,ue.z),yt.rotation.set(0,0,0),yt.scale.set(ue.sx,ue.sy,ue.sz),yt.updateMatrix(),Ee.setMatrixAt(Xt,yt.matrix)}),Ee.castShadow=Ee.receiveShadow=!0,Ee.frustumCulled=!1,Ee};It.plaster=Lt(le,w.plaster),It.plinth=Lt(vt,w.plinth),nn.add(It.plaster,It.plinth),ln.plaster=new C(ot(Ri),Ve+1.9,Te(mi*.3))}{let xt=[],Tt=ot(Pr[0]),le=ot(Pr[2]),vt=Te(Pr[1]),Lt=Te(Pr[3]),Jt=Math.round((Lt-vt)/.15);for(let Ye=0;Ye<Jt;Ye++){let zn=vt+(Ye+.5)*(Lt-vt)/Jt;xt.push({x:(Tt+le)/2,y:Ve-.06,z:zn,sx:le-Tt,sy:.04,sz:(Lt-vt)/Jt-.012,t:Ye/Jt,c:new Ot(on.deck).multiplyScalar(.9+lr(Ye*3.3)*.2)})}for(let Ye=0;Ye<2;Ye++)xt.push({x:(Tt+le)/2,y:(Ve-.08)*(1-Ye*.5)/2,z:Lt+.17+Ye*.32,sx:1.8*kt,sy:(Ve-.08)*(1-Ye*.5),sz:.32,t:1,c:on.deck.clone()});D.deck=new me(rt,w.deck,xt,"slideX",{d:.25,colors:!0});let Fe=[],Ee=[],ue=Ve-.04,Xt=.9,Et=(Tt+le)/2,he=.95*kt,Be=(Ye,zn,kn,Hn,$n)=>{for(let di=0;di<=$n;di++)Fe.push({x:Cn(Ye,kn,di/$n),y:ue+Xt/2,z:Cn(zn,Hn,di/$n),sx:.07,sy:Xt,sz:.07,t:di/$n})};Be(Tt+.05,Lt-.05,Et-he,Lt-.05,3),Be(Et+he,Lt-.05,le-.05,Lt-.05,2),Be(Tt+.05,vt+.3,Tt+.05,Lt-.05,2);let Me=(Ye,zn,kn,Hn)=>{let $n=Math.hypot(kn-Ye,Hn-zn),di=Math.atan2(kn-Ye,Hn-zn);Fe.push({x:(Ye+kn)/2,y:ue+Xt,z:(zn+Hn)/2,sx:.06,sy:.07,sz:$n,ry:di,t:1}),Ee.push({x:(Ye+kn)/2,y:ue+Xt+.06,z:(zn+Hn)/2,sx:.1,sy:.05,sz:$n,ry:di,t:0})};Me(Tt+.05,Lt-.05,Et-he,Lt-.05),Me(Et+he,Lt-.05,le-.05,Lt-.05),Me(Tt+.05,vt+.3,Tt+.05,Lt-.05),D.rail=new me(rt,w.deck,Fe.map(Ye=>Object.assign(Ye,{c:on.deck.clone().multiplyScalar(.85)})),"grow",{d:.3,colors:!0}),D.railSnow=new me(rt,w.roofSnow,Ee,"pop",{d:1,cast:!1}),It.deckBase=new ke(rt,w.concrete),It.deckBase.position.set((Tt+le)/2,(Ve-.08)/2,(vt+Lt)/2),It.deckBase.userData.size=[le-Tt-.1,Ve-.08,Lt-vt-.1],It.deckBase.castShadow=It.deckBase.receiveShadow=!0,nn.add(It.deckBase),ln.terrace=new C((Tt+le)/2,Ve+.1,Lt),F.position.set(ot(5600),Ve+2.2,Te(mi)+.6);let _e=ot(po[0]),qe=ot(po[2]),Qe=Te(po[1]),Qn=Te(po[3]);D.porch=new me(rt,w.concrete,[{x:(_e+qe)/2,y:(Ve-.02)/2,z:(Qe+Qn)/2,sx:qe-_e,sy:Ve-.02,sz:Qn-Qe,t:0},{x:(_e+qe)/2,y:(Ve-.2)/2,z:Qe-.17,sx:qe-_e-.3,sy:Ve-.2,sz:.34,t:.15},{x:(_e+qe)/2,y:(Ve-.3)/2,z:Qe-.47,sx:qe-_e-.6,sy:Ve-.3,sz:.3,t:.25}],"grow",{d:.4}),D.porchPost=new me(rt,w.post,[{x:_e+.1,y:Ve+1.25,z:Qe+.1,sx:.1,sy:2.5,sz:.1,t:.35},{x:qe-.1,y:Ve+1.25,z:Qe+.1,sx:.1,sy:2.5,sz:.1,t:.45}],"grow",{d:.4}),D.canopy=new me(rt,w.metal,[{x:(_e+qe)/2,y:Ve+2.6,z:(Qe+Qn)/2-.15,sx:qe-_e+.5,sy:.08,sz:Qn-Qe+.6,rx:-.12,t:0}],"pop",{d:1}),v.position.set((_e+qe)/2,Ve+2.2,Qe+.3),ln.porch=new C(qe+.4,Ve+2.6,Qe)}{let xt=z/2,Tt=W/2,le=.03,vt=js,Lt=js+ge*Math.tan(Pi),Jt=[],Fe=(ue,Xt)=>{let Et=new C(Xt[0]-ue[0],Xt[1]-ue[1],Xt[2]-ue[2]),he=Et.length();Et.normalize();let Be=Math.max(1,Math.floor(he/.62));for(let Me=0;Me<Be;Me++){let _e=(Me+.3)*(he/Be),qe=new C(ue[0],ue[1],ue[2]).addScaledVector(Et,_e),Qe=Math.atan2(Et.x,Et.z),Qn=-Math.asin(ui.clamp(Et.y,-1,1));Jt.push({x:qe.x,y:qe.y,z:qe.z,sx:.04,sy:.04,sz:Math.min(.36,he/Be*.6),ry:Qe,rx:Qn,t:0})}},Ee=[[-xt,Tt],[xt,Tt],[xt,-Tt],[-xt,-Tt]];for(let ue=0;ue<4;ue++){let Xt=Ee[ue],Et=Ee[(ue+1)%4];Fe([Xt[0],le,Xt[1]],[Et[0],le,Et[1]]),Fe([Xt[0],vt,Xt[1]],[Et[0],vt,Et[1]]),Fe([Xt[0],le,Xt[1]],[Xt[0],vt,Xt[1]])}Fe([-xt,Lt,0],[xt,Lt,0]);for(let ue of[-xt,xt])Fe([ue,vt,-Tt],[ue,Lt,0]),Fe([ue,vt,Tt],[ue,Lt,0]);w.ghost=w.ghost||new ts({color:2369066,transparent:!0,opacity:.55,depthWrite:!1}),D.ghost=new me(rt,w.ghost,Jt,"pop",{d:1,cast:!1,receive:!1}),It.ghost=D.ghost.mesh}Object.values(D).forEach(xt=>nn.add(xt.mesh)),j.scale.set(z*1.9,W*2.1,1),f.add(nn),Ct(),Yt(),typeof si!="undefined"&&(si.life={az:-6,pol:66,r:15.5+3*kt,ty:1,tx:ot(4200),tz:Te(Pr[3])+.8,abs:!0}),At.layout({Wm:z,Dm:W,terr:{x0:ot(Pr[0]),x1:ot(Pr[2]),z0:Te(Pr[1]),z1:Te(Pr[3]),y:Ve-.04}}),Sn.uZone.value=[0,0,z/2+4,W/2+4],Sn.uHouse.value=[0,(-W/2-1.9+W/2+2.9)/2,z/2+.3,(W+4.8)/2],jn=!0,Mn(!0)}let K=null;function Ct(){K&&f.remove(K),K=new $e;let L=Ri/1e3*kt,z=mi/1e3*kt,W=Math.max(14,L/2+8),X=-(z/2+12),Vt=z/2+12.5,se=[],ne=[],Re=[],ge=[ot(3500)-1.4,ot(3500)+1.4],Y=(Et,he,Be,Me,_e,qe)=>{let Qe=Math.hypot(Be-Et,Me-he),Qn=Math.ceil(Qe/2.5),Ye=he===Me;for(let zn=0;zn<=Qn;zn++){let kn=zn/Qn,Hn=Cn(Et,Be,kn),$n=Cn(he,Me,kn),di=Cn(_e,qe,kn);if(Ye&&he===X&&Hn>ge[0]&&Hn<ge[1]||se.push({x:Hn,y:.8,z:$n,sx:.08,sy:1.6,sz:.08,t:di}),zn===Qn)continue;let Vs=Cn(Et,Be,(zn+1)/Qn),os=Cn(he,Me,(zn+1)/Qn),Hs=(Hn+Vs)/2;if(Ye&&he===X&&Hs>ge[0]-1.25&&Hs<ge[1]+1.25)continue;for(let xo of[.35,1.2])ne.push({x:Hs,y:xo,z:($n+os)/2,sx:Ye?Math.abs(Vs-Hn):.04,sy:.05,sz:Ye?.04:Math.abs(os-$n),t:di});let Ws=Math.hypot(Vs-Hn,os-$n),Dl=Math.floor(Ws/.17);for(let xo=0;xo<Dl;xo++){let bd=(xo+.5)/Dl,Gp=Cn(Hn,Vs,bd),Vp=Cn($n,os,bd),wd=1.42+xo%2*.04;Re.push({x:Gp+(Ye?0:.03),y:.12+wd/2,z:Vp+(Ye?.03:0),sx:Ye?.09:.02,sy:wd,sz:Ye?.02:.09,t:Jn(di+.01)})}}};Y(-W,Vt,W,Vt,0,.25),Y(W,Vt,W,X,.25,.5),Y(W,X,-W,X,.5,.75),Y(-W,X,-W,Vt,.75,1),D.fencePost=new me(rt,w.post,se,"grow",{d:.05}),D.fenceRail=new me(rt,w.post,ne,"grow",{d:.05,cast:!1}),D.picket=new me(rt,w.picket,Re,"grow",{d:.04});let Zt=[],Qt=Te(po[1])-.75,mt=0;for(let Et=X+.3;Et<Qt;Et+=.54){for(let he of[-.27,.27])Zt.push({x:ot(3500)+he,y:.03,z:Et,sx:.5,sy:.06,sz:.5,t:0,c:new Ot(on.paver).multiplyScalar(.9+lr(mt*1.7)*.18)});mt++}Zt.forEach((Et,he)=>Et.t=he/Zt.length),D.paver=new me(rt,w.paver,Zt,"drop",{d:.15,h:.5,cast:!1,colors:!0});let gt=[],oe=[];for(let Et=0;Et<4;Et++){let he=Cn(X+2,Qt-1,Et/3),Be=ot(3500)+(Et%2?.85:-.85);gt.push({x:Be,y:.3,z:he,sx:.1,sy:.6,sz:.1,t:Et/4}),oe.push({x:Be,y:.56,z:he,sx:.12,sy:.08,sz:.12,t:Et/4})}D.bollard=new me(qt,w.post,gt,"grow",{d:.4,cast:!1}),D.bollardTop=new me(qt,w.lamp,oe,"pop",{d:.4,cast:!1}),It.bolGlow=new $e,oe.forEach(Et=>{let he=new Xo(new io({map:ct,transparent:!0,opacity:0,depthWrite:!1,blending:Xr,fog:!1}));he.scale.set(1.2,1.2,1),he.position.set(Et.x,Et.y,Et.z),It.bolGlow.add(he)}),K.add(It.bolGlow);let xt=[],Tt=[],le=[],vt=[],Lt=[],Jt=[[-W+2.2,-3.5,9],[-W+3.5,X+4,11],[W-2.5,X+3,10.5],[-W+1.8,X+8.5,8],[W-1.8,-6.5,7.5],[-W+6.5,X+1.8,7],[1.5,X+2.2,9],[W-5,X+1.5,8]],Fe=[[W-3.2,-1.2,9],[-W+3.2,2.8,8.5],[L/2+3.4,X+4.5,9.5],[-W+2.6,Vt-2.2,7.5],[W-2.4,4.6,8]];ni={SP:Jt.slice(),BT:Fe.slice()},Jt.forEach(([Et,he,Be],Me)=>{let _e={x:Et,y:0,z:he,sx:Be*.95,sy:Be,sz:Be*.95,ry:Me*1.3,t:Me/Jt.length};(Me%2?Tt:xt).push(_e)}),Fe.forEach(([Et,he,Be],Me)=>{let _e={x:Et,y:0,z:he,sx:Be,sy:Be,sz:Be,ry:Me*2.1,t:Jn(.25+Me/Fe.length*.6)};le.push(_e),vt.push(Object.assign({},_e))});let Ee=[[-L/2-1.2,-z/2+1],[-L/2-1.3,2.5],[L/2+1.2,-2],[L/2+1.3,1.8],[ot(2e3),Te(po[1])-.3],[ot(5200),Te(po[1])-.2],[-W+1,Vt-1],[W-1,Vt-1.2],[W-1,0],[-W+1,-8],[ot(6500),z/2+1.1],[ot(9e3),z/2+1.2],[ot(11500),z/2+1.1]];Ee.forEach(([Et,he],Be)=>{let Me=.9+lr(Be*2.7)*.6;Lt.push({x:Et,y:0,z:he,sx:Me,sy:Me*.85,sz:Me,ry:Be,t:Jn(.4+Be/Ee.length*.55)})}),D.sprA=new me(ae[0],w.spruce,xt,"growBase",{d:.3}),D.sprB=new me(ae[1],w.spruce,Tt,"growBase",{d:.3}),D.birchT=new me(St,w.trunk,le,"growBase",{d:.3}),D.birchC=new me(xe,w.leaf,vt,"growBase",{d:.3}),D.birchW=new me(de,w.twig,vt.map(Et=>Object.assign({},Et)),"growBase",{d:.3,cast:!1}),D.birchH=new me(We,w.haze,vt.map(Et=>Object.assign({},Et)),"growBase",{d:.3,cast:!1}),D.bush=new me(He,w.bush,Lt,"growBase",{d:.3});let ue=new Wi(W*2,Vt-X);ue.rotateX(-Math.PI/2),It.lawn=new ke(ue,new Ht({color:on.grass.clone(),roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-1,depthWrite:!1})),It.lawn.position.set(0,.01,(X+Vt)/2),It.lawn.receiveShadow=!0,K.add(It.lawn);let Xt=new ke(new Wi(400,4.2),new Ht({color:Ut("#BDB3A0"),roughness:1,polygonOffset:!0,polygonOffsetFactor:-1}));Xt.rotation.x=-Math.PI/2,Xt.position.set(0,.03,X-3.4),Xt.receiveShadow=!0,K.add(Xt),["fencePost","fenceRail","picket","paver","bollard","bollardTop","sprA","sprB","birchT","birchC","birchW","birchH","bush"].forEach(Et=>K.add(D[Et].mesh)),Sn.uPath.value=[ot(3500),(X+Qt)/2,.6,(Qt-X)/2+.4],ln.site=new C(W,1.6,Vt),f.add(K)}let ft=null,Nt={parkZ:-1,roadZ:-20},wt=Rp(w.block,w.film);f.add(wt.group);let dt=0,at=[],Rt=[],O=[],ht=null,st=null;function Yt(){ft&&f.remove(ft),ft=new $e;let L=Ri/1e3*kt,z=mi/1e3*kt,W=L/2+2,X=1.7;Rt=[0,1,2,3].map(Vt=>new C(W+Vt%2*1.5,0,X-Math.floor(Vt/2)*1.4)),at=Rt.map(Vt=>{let se=bl(w.wood,w.block,w.film);return se.position.copy(Vt),se.visible=!1,ft.add(se),se}),O=[2.4,.8,-.8,-2.4].map(Vt=>new C(L/2-Mi/2e3*1,0,Vt*Math.min(1,z/10))),ht||(ht=bl(w.wood,w.block,w.film),ht.visible=!1,f.add(ht)),st||(st=bl(w.wood,w.block,w.film).userData.stack,st.visible=!1,f.add(st)),wt.setBase(L/2+6.6),Nt={parkZ:-1,roadZ:-(z/2+12)-3.4},f.add(ft)}let At=Pp();f.add(At.group),At.setShadows(!1);let Ft=s?380:700,ye=new Zn,De=new Float32Array(Ft*3),_t=new Float32Array(Ft);for(let L=0;L<Ft;L++)De[L*3]=(Math.random()-.5)*50,De[L*3+1]=Math.random()*18,De[L*3+2]=(Math.random()-.5)*50,_t[L]=.6+Math.random()*.8;ye.setAttribute("position",new rn(De,3));let Ae=new br({size:.16,map:q,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),je=new Br(ye,Ae);je.frustumCulled=!1,f.add(je);let ee=90,In=new Zn,Nn=new Float32Array(ee*3),ei=new Float32Array(ee);for(let L=0;L<ee;L++)ei[L]=Math.random();In.setAttribute("position",new rn(Nn,3));let Qs=new br({size:.9,map:q,transparent:!0,opacity:0,depthWrite:!1,color:Ut("#CFC6B6")}),Yi=new Br(In,Qs);Yi.frustumCulled=!1,f.add(Yi);let $r=new oa(r),Fs=new Ho;Fs.add(new ke(new es(50,24,12),T));let Ki=new ke(new Xa(49,24),new ts({color:9078384}));Ki.rotation.x=-Math.PI/2,Ki.position.y=-1,Fs.add(Ki);let Ii=null;function Os(){Ki.material.color.copy(U.color).multiplyScalar(.7);let L=$r.fromScene(Fs,.02);Ii&&Ii.dispose(),Ii=L,f.environment=L.texture,f.environmentIntensity=.6,jn=!0}let gi=[["mark",1.4],["fam",1],["famGo",14],["dig",.6],["truckIn",2.6],["yard",6],["sand",.8],["xps",1.4],["piles",2.2],["grill",1.2],["slab",1.4],["floor",.6],["walls",8],["truckOut",2.6],["lintel",.6],["belt",.8],["gable",1],["rafters",1.1],["metal",1.4],["win",.9],["plaster",1.6],["porch",.8],["deck",.9],["lawn",1],["path",.7],["fence",1.8],["trees",1.4],["season",1.4],["gold",1.6],["dusk",1.8],["light",1.2],["door",.9],["wopen",1.2],["life",2.4]],ss={mark:"area",fam:"area",famGo:"base",truckIn:"base",truckOut:"pack",gold:"final",door:"final",wopen:"final",life:"final",dig:"base",yard:"base",sand:"base",xps:"base",piles:"base",grill:"base",slab:"base",floor:"base",walls:"pack",lintel:"pack",belt:"pack",gable:"pack",rafters:"pack",metal:"pack",win:"pack",plaster:"pack",porch:"pack",deck:"pack",lawn:"site",path:"site",fence:"site",trees:"site",season:"start",dusk:"final",light:"final"},H={};gi.forEach(([L])=>H[L]=0),H.snow=0,H.autumn=0,H.spring=0;let Ue=Object.assign({},H),jn=!0,xn=3,Rn=new Ot,Bs=new Ot,Bn={day:{top:Ut("#6F90B2"),hor:Ut("#F1D9BA"),sun:Ut("#FFD7A6"),sunI:3,hemiS:Ut("#B7CBE3"),hemiG:Ut("#9C8F78"),hemiI:1.15,fog:Ut("#E9D6BE")},winter:{top:Ut("#8FA8C2"),hor:Ut("#E6EBEF"),sun:Ut("#FFF1E0"),sunI:2.3,hemiS:Ut("#CFDDEA"),hemiG:Ut("#A9AEB4"),hemiI:1.3,fog:Ut("#E4E9ED")},autumn:{top:Ut("#8EA2B6"),hor:Ut("#EED6B4"),sun:Ut("#FFD49C"),sunI:2.8,hemiS:Ut("#C9D2DA"),hemiG:Ut("#8E7656"),hemiI:1.1,fog:Ut("#E8D5BA")},spring:{top:Ut("#5E95D0"),hor:Ut("#DDE9F0"),sun:Ut("#FFF3DC"),sunI:3.4,hemiS:Ut("#BFD8F0"),hemiG:Ut("#7E9A55"),hemiI:1.15,fog:Ut("#DCE6EA")},gold:{top:Ut("#5D7FAA"),hor:Ut("#F7C487"),sun:Ut("#FFB766"),sunI:3.4,hemiS:Ut("#B4BFD6"),hemiG:Ut("#9A7A52"),hemiI:.95,fog:Ut("#EFC9A0")},duskWarm:{top:Ut("#2C416D"),hor:Ut("#F0A062"),sun:Ut("#FF9A50"),sunI:1.3,hemiS:Ut("#7F95C2"),hemiG:Ut("#4A4440"),hemiI:.8,fog:Ut("#B08A7E")},duskCold:{top:Ut("#121F3B"),hor:Ut("#4F6E9E"),sun:Ut("#8EA8DA"),sunI:.55,hemiS:Ut("#6886BC"),hemiG:Ut("#2B3448"),hemiI:.95,fog:Ut("#3E5276")}},tr={top:new Ot,hor:new Ot,sun:new Ot,hemiS:new Ot,hemiG:new Ot,fog:new Ot,sunI:0,hemiI:0},cn={top:new Ot,hor:new Ot,sun:new Ot,hemiS:new Ot,hemiG:new Ot,fog:new Ot,sunI:0,hemiI:0};function _s(L,z,W){W<=0||(L.top.lerp(z.top,W),L.hor.lerp(z.hor,W),L.sun.lerp(z.sun,W),L.hemiS.lerp(z.hemiS,W),L.hemiG.lerp(z.hemiG,W),L.fog.lerp(z.fog,W),L.sunI=Cn(L.sunI,z.sunI,W),L.hemiI=Cn(L.hemiI,z.hemiI,W))}function ur(L,z){L.top.copy(z.top),L.hor.copy(z.hor),L.sun.copy(z.sun),L.hemiS.copy(z.hemiS),L.hemiG.copy(z.hemiG),L.fog.copy(z.fog),L.sunI=z.sunI,L.hemiI=z.hemiI}function E(L){ur(cn,Bn.day),_s(cn,Bn.spring,H.spring*H.season),_s(cn,Bn.autumn,H.autumn*H.season),_s(cn,Bn.winter,H.snow*H.season),ur(tr,Bn.duskWarm),_s(tr,Bn.duskCold,L),_s(cn,Bn.gold,H.gold),_s(cn,tr,H.dusk)}let G=new Ss,nt=new C,Z=new C,J=new C,Bt=new C,re=null,Pt=L=>L<=0?0:L>=1?1:L*L*(3-2*L),jt=1.19;function be(){let L=H.yard,z=H.walls,W=z>=.999&&L<.98||H.lawn>.5,X=mt=>L>=(mt+.86)/4,Vt=mt=>L>=(mt+.27)/4,se=mt=>z>=(mt+.3)/4,ne=mt=>z>=(mt+.9)/4;at.forEach((mt,gt)=>{mt.visible=X(gt)&&!W,mt.userData.stack.visible=!se(gt),mt.userData.film.visible=!se(gt)});let Re=wt.pose(H.truckIn,H.truckOut,Nt.parkZ,Nt.roadZ);wt.cargoVis(mt=>!Vt(mt));let ge=Ve+(js-Ve)*z;Bt.set(Rt[0].x+.75,4.2,Rt[0].z-.7);let Y=Bt,Zt=1.8;ht.visible=!1,st.visible=!1;let Qt=(mt,gt,oe,xt)=>{let Tt=(le,vt)=>vt.set(le.x,Math.max(xt,le.y+1),le.z);return mt<.18?nt.lerpVectors(Bt,Tt(gt,Z),Pt(mt/.18)):mt<.3?nt.lerpVectors(Tt(gt,Z),gt,Pt((mt-.18)/.12)):mt<.4?nt.lerpVectors(gt,Tt(gt,Z),Pt((mt-.3)/.1)):mt<.75?nt.lerpVectors(Tt(gt,Z),Tt(oe,J),Pt((mt-.4)/.35)):mt<.88?nt.lerpVectors(Tt(oe,J),oe,Pt((mt-.75)/.13)):nt.lerpVectors(oe,Tt(oe,J),Pt((mt-.88)/.12)).lerp(Bt,Pt((mt-.94)/.06))};if(L>.001&&L<.999&&z<.001){let mt=Math.min(3,Math.floor(L*4)),gt=L*4-mt,oe=wt.bedSlot(mt,new C);oe.y+=jt;let xt=Rt[mt].clone();xt.y+=jt,Y=Qt(gt,oe,xt,oe.y+.9),gt>=.27&&gt<.86&&(ht.visible=!0,ht.userData.film.visible=!0,ht.userData.stack.visible=!0)}else if(z>.001&&z<.999){let mt=Math.min(3,Math.floor(z*4)),gt=z*4-mt,oe=Rt[mt].clone();oe.y+=jt;let xt=O[mt].clone();xt.y=ge+1.05,Y=Qt(gt,oe,xt,ge+1.05+.7),gt>=.3&&gt<.9&&(st.visible=!0),Zt=Math.max(1.8,ge+2.6-Y.y)}if(wt.aim(Y,Zt,Re),re={target:Y.toArray().map(mt=>+mt.toFixed(3)),hook:wt.hookPoint(Z).toArray().map(mt=>+mt.toFixed(3))},ht.visible||st.visible){let mt=wt.hookPoint(J);ht.visible&&ht.position.set(mt.x,mt.y-jt,mt.z),st.visible&&st.position.set(mt.x,mt.y-jt+.14,mt.z)}wt.group.visible&&yn()&&dt++}let Xe=new Ss;function yn(){if(!wt.group.visible)return!1;let L=Ri/1e3*kt,z=mi/1e3*kt,W=H.rafters>.01?js+z/2*Math.tan(Pi)+.5:Ve+(js-Ve)*H.walls+.15,X=H.rafters>.01?zi+.2:.1;return Xe.min.set(-L/2-X,0,-z/2-X),Xe.max.set(L/2+X,W,z/2+X),wt.boomPoints().some(Vt=>Xe.containsPoint(Vt))}let $t=null;function _n(){let L=H.win>.99?Kr(H.wopen):0,z=D.glass?D.glass.items.filter(X=>X.southWin):[];if((!$t||$t.userData.n!==z.length*2||$t.parent!==nn)&&($t&&nn.remove($t),$t=new Li(rt,w.glass,Math.max(1,z.length*2)),$t.userData.n=z.length*2,$t.frustumCulled=!1,nn.add($t)),$t.visible=L>.001,!$t.visible)return;let W=0;for(D.glass.items.forEach((X,Vt)=>{if(!X.southWin)return;yt.position.set(0,-10,0),yt.scale.set(0,0,0),yt.rotation.set(0,0,0),yt.updateMatrix(),D.glass.mesh.setMatrixAt(Vt,yt.matrix),D.glass.mesh.instanceMatrix.needsUpdate=!0,D.glass.last=-1;let se=X.southWin>1.1,ne=se?X.sx/2:X.sx,Re=1.15*L;for(let ge of se?[-1,1]:[-1]){let Y=X.x+ge*X.sx/2;yt.position.set(Y-ge*Math.cos(Re)*ne/2,X.y,X.z+Math.sin(Re)*ne/2+.02),yt.rotation.set(0,ge*Re,0),yt.scale.set(ne-.02,X.sy,X.sz),yt.updateMatrix(),$t.setMatrixAt(W++,yt.matrix)}});W<$t.userData.n;W++)yt.scale.set(0,0,0),yt.updateMatrix(),$t.setMatrixAt(W,yt.matrix);$t.instanceMatrix.needsUpdate=!0}let ni=null,Un=new Map,Dn=new C,Si=new C,fe=new C,bi=new en;function mn(L){if(!ni||!D.sprA||!(Ui||Un.size>0))return;let W=Ri/1e3*kt,X=mi/1e3*kt,Vt=[[0,2.2,0],[W*.35,2,0],[-W*.35,2,0],[0,4.5,0],[0,1.2,X*.35],[0,1.2,-X*.35]],se=(Re,ge,Y)=>{fe.set(Re,Y*.55,ge);let Zt=Y*.34;for(let Qt of Vt){Dn.copy(m.position),Si.set(Qt[0],Qt[1],Qt[2]);let mt=Si.sub(Dn),gt=mt.lengthSq(),oe=Math.max(0,Math.min(1,fe.clone().sub(Dn).dot(mt)/gt));if(Dn.addScaledVector(mt,oe).distanceTo(fe)<Zt)return!0}return!1},ne=[];ni.SP.forEach(([Re,ge,Y],Zt)=>ne.push({key:"s"+Zt,x:Re,z:ge,h:Y,parts:[[Zt%2?D.sprB:D.sprA,Math.floor(Zt/2)]]})),ni.BT.forEach(([Re,ge,Y],Zt)=>ne.push({key:"b"+Zt,x:Re,z:ge,h:Y,parts:["birchT","birchC","birchW","birchH"].map(Qt=>[D[Qt],Zt])}));for(let Re of ne){let ge=Ui&&se(Re.x,Re.z,Re.h)?1:0,Y=Un.get(Re.key),Zt=Y?Y.f:0,Qt=Zt+(ge-Zt)*Math.min(1,L*3.5);!Y&&Qt<.01||(Y||(Y={f:0,ghosts:[]},Un.set(Re.key,Y)),Y.f=Qt,Re.parts.forEach(([mt,gt],oe)=>{if(!mt||gt>=mt.items.length)return;let xt=Y.ghosts[oe];if(!xt){let Tt=mt.mesh.material.clone();Tt.transparent=!0,Tt.depthWrite=!1,xt=new ke(mt.mesh.geometry,Tt),xt.matrixAutoUpdate=!1,xt.castShadow=!1,xt.receiveShadow=!0,f.add(xt),Y.ghosts[oe]=xt,mt.mesh.getMatrixAt(gt,bi),xt.userData.m=bi.clone(),xt.userData.vis=mt.mesh.visible}xt.matrix.copy(xt.userData.m),xt.visible=mt.mesh.visible&&Qt>.01,xt.material.opacity=1-.8*Qt,Qt>.01?(yt.position.set(0,-50,0),yt.scale.set(0,0,0),yt.rotation.set(0,0,0),yt.updateMatrix(),mt.mesh.setMatrixAt(gt,yt.matrix)):mt.mesh.setMatrixAt(gt,xt.userData.m),mt.mesh.instanceMatrix.needsUpdate=!0}),Qt<=.01&&(Y.ghosts.forEach(mt=>{mt&&(f.remove(mt),mt.material.dispose())}),Un.delete(Re.key)))}jn=!0}function pe(){let L=Ri/1e3*kt,z=mi/1e3*kt,W=js+z/2*Math.tan(Pi)+.5;return G.set(new C(-L/2-zi-.25,0,-z/2-zi-.3),new C(L/2+zi+.25,W,z/2+zi+.3))}function Pe(L,z,W,X,Vt){if(W<=.001){L.visible=!1;return}L.visible=!0;let[se,ne,Re]=z;Vt==="y"?(L.scale.set(se,ne*W,Re),L.position.y=X+ne*W/2):(L.scale.set(se*W,ne,Re*W),L.position.y=X+ne/2)}function Mn(L){let z=Ri/1e3*kt,W=mi/1e3*kt,X=(vt,Lt)=>D[vt].update(Lt,L);X("stake",H.mark),X("stakeTip",H.mark),X("string",Jn(H.mark*1.1-.1)),X("lime",Jn(H.mark*1.2-.2)),D.string.mesh.visible=D.string.mesh.visible&&H.walls<.25,D.stake.mesh.visible=D.stake.mesh.visible&&H.lawn<.3,D.stakeTip.mesh.visible=D.stakeTip.mesh.visible&&H.lawn<.3,D.lime.mesh.visible=D.lime.mesh.visible&&H.sand+H.piles<.6,w.earth.opacity=H.dig*(1-H.lawn),It.earth.visible=w.earth.opacity>.001,It.earth.scale.setScalar(.6+.4*Kr(H.dig)),Pe(It.sand,[z+1,.16,W+1],H.sand,0,"y"),X("xps",H.xps),Pe(It.slab,[z+.1,Ve-.26,W+.1],H.slab,.26,"y"),X("piles",H.piles),X("grill",H.grill),Pe(It.floor,[z-.1,.12,W-.1],H.floor,Ve-.12,"y"),X("walls",H.walls),X("lintel",H.lintel),X("belt",H.belt),X("gable",H.gable),X("rafters",H.rafters),X("metal",H.metal),X("ribs",H.metal);let Vt=H.metal>.9?1:0;X("fascia",Vt),X("soffit",Vt),X("gutter",Vt),X("pipes",Vt),X("guards",Vt),It.ridge.visible=H.metal>.9,It.ridge.scale.set(...It.ridge.userData.size),X("frames",H.win),X("glass",H.win),X("door",H.win),X("handle",H.win),X("sill",H.win),H.win>.99&&D.glass.items.forEach((vt,Lt)=>{if(!vt.terraceDoor)return;let Jt=Kr(H.door);yt.position.set(vt.x-vt.sx*.48*Jt,vt.y,vt.z-.06*Jt),yt.rotation.set(0,0,0),yt.scale.set(vt.sx,vt.sy,vt.sz),yt.updateMatrix(),D.glass.mesh.setMatrixAt(Lt,yt.matrix),D.glass.mesh.instanceMatrix.needsUpdate=!0,D.glass.last=-1}),_n();let se=H.porch>.9?1:0;X("lampBody",se),X("lamp",se);let ne=H.plaster;It.plaster.visible=It.plinth.visible=ne>.001;let Re=js+mi/2e3*kt*Math.tan(Pi)+.2;w.plaster.clippingPlanes[0].constant=Cn(0,Re,Kr(ne)),Md(w.plaster.color,Rn.set("#C9C2B4"),on.plaster,Jn(ne*1.4-.3)),X("porch",H.porch),X("porchPost",Jn(H.porch*1.3-.3)),X("canopy",Jn(H.porch*1.6-.6)),X("deck",H.deck),X("rail",H.deck),Pe(It.deckBase,It.deckBase.userData.size,H.deck,0,"y"),w.office.opacity=.42*Jn(H.walls*3)*(1-Jn(H.rafters*2)),It.office.visible=w.office.opacity>.01,w.ghost.opacity=.6*(1-Jn(H.walls*2.5))*(1-Jn((H.slab+H.floor)*.5)),D.ghost.update(1,L),It.ghost.visible=w.ghost.opacity>.01,j.material.opacity=.8*Jn(H.walls*2),be(),It.lawn.material.opacity=H.lawn,X("paver",H.path),X("bollard",H.path),X("bollardTop",H.path),X("fencePost",H.fence),X("fenceRail",Jn(H.fence*1.1-.1)),X("picket",Jn(H.fence*1.15-.15));let ge=H.season,Y=H.snow*ge,Zt=H.autumn*ge,Qt=H.spring*ge;X("sprA",H.trees),X("sprB",H.trees),X("birchT",H.trees),X("bush",H.trees),X("birchC",H.trees*Jn(1-Y*1.6)),X("birchW",H.trees*Jn(Y*1.6-.2)),X("birchH",H.trees*Jn(Y*1.6-.2)),an.visible=Y<.5,ti.forEach(vt=>vt.visible=Y>=.5),w.twig.color.set(16777215).multiplyScalar(Cn(1,.75,H.dusk)),Sn.uZoneK.value=Jn(H.dig*2)*(1-H.lawn),Sn.uHouseK.value=Jn((H.sand+H.piles+H.slab)*2),Sn.uPathK.value=H.path,Sn.uSnow.value=Y,Md(U.color,on.grassDry,on.grass,Jn(Qt*.6+.35*H.lawn)),U.color.lerp(Rn.set("#86A84A"),Qt*.6).lerp(on.autumnGrass,Zt*.6).lerp(on.snow,Y),Wn.color.set(16777215).lerp(Rn.set("#C8B070"),Zt*.55).lerp(Bs.set("#C4F07A"),Qt*.55),It.lawn.material.color.copy(on.grass).lerp(Rn.set("#79A83E"),Qt*.8).lerp(on.autumnGrass,Zt*.5).lerp(on.snow,Y),Md(w.leaf.color,on.birchLeaf,on.autumnLeaf,Zt),w.spruce.color.set(16777215).lerp(Rn.set("#DDE6EA"),Y*.55),w.bush.color.copy(on.bush).lerp(Rn.set("#A88A4A"),Zt*.6).lerp(Bs.set("#C9D2D8"),Y*.7),w.roofSnow.opacity=Y,D.railSnow.update(Y>.01&&H.deck>.95?1:0,L),D.roofSnow.update(Y>.01&&H.metal>.95?1:0,L),w.sand.color.copy(on.sand).lerp(on.snow,Y*.5),Ae.opacity=Math.max(Y*.9,Zt*.9),Ae.color.copy(Y>=Zt?on.snow:on.autumnLeaf),Ae.size=Y>=Zt?.13:.2,je.visible=Ae.opacity>.01;let mt=Math.sin(Math.PI*H.slab)+Math.sin(Math.PI*H.floor)*.6+Math.sin(Math.PI*H.walls)*.35+Math.sin(Math.PI*H.xps)*.3;Qs.opacity=Jn(mt)*.22,Yi.visible=Qs.opacity>.01,Yi.userData.W=z,Yi.userData.D=W,E(H.snow),M.top.value.copy(cn.top),M.hor.value.copy(cn.hor),M.sunCol.value.copy(cn.sun),f.fog.color.copy(cn.fog),_.color.copy(cn.hemiS),_.groundColor.copy(cn.hemiG),_.intensity=cn.hemiI,R.color.copy(cn.sun),R.intensity=cn.sunI;let gt=ui.degToRad(Cn(Cn(Cn(Cn(-42,-38,Y),-30,Qt),-72,H.gold),Cn(-75,-110,H.snow),H.dusk)),oe=ui.degToRad(Cn(Cn(Cn(Cn(30,22,Y),42,Qt*(1-H.gold)),11,H.gold),Cn(7,22,H.snow),H.dusk));R.position.set(Math.sin(gt)*Math.cos(oe)*50,Math.sin(oe)*50,Math.cos(gt)*Math.cos(oe)*50),M.sunDir.value.copy(R.position).normalize(),M.sunAmt.value=Cn(.35,Cn(1,.25,H.snow),H.dusk),r.toneMappingExposure=Cn(1,Cn(1.08,1.2,H.snow),H.dusk);let xt=Cn(1,Cn(.42,.5,H.snow),H.dusk);it[0].color.copy(Mt[0]).lerp(Rn.set("#A8B4BC"),Y*.5).multiplyScalar(xt),it[1].color.copy(Mt[1]).lerp(Rn.set("#C2CCD3"),Y*.5).multiplyScalar(xt);let Tt=H.light;w.glass.emissiveIntensity=Tt*(ze?1.9:2.4),w.glass.color.copy(on.glass).lerp(Rn.set("#5A4630"),Tt*.6),w.lamp.emissiveIntensity=Tt*7;let le=!ze;It.glows&&It.glows.children.forEach((vt,Lt)=>{vt.material.opacity=Tt*(vt.userData.lamp?se?.9:0:(.5+.15*Math.sin(Lt*2.3))*(H.win>.9?1:0)),vt.visible=le&&vt.material.opacity>.01}),It.bolGlow&&It.bolGlow.children.forEach(vt=>{vt.material.opacity=Tt*.8*(H.path>.9?1:0),vt.visible=le&&vt.material.opacity>.01}),v.intensity=Tt*6*se,F.intensity=Tt*6*(H.deck>.9?1:0),ze&&(ze.bloom.enabled=H.dusk>.02,ze.bloom.strength=Cn(.08,.42,H.dusk),ze.bloom.threshold=Cn(2.6,1.25,H.dusk),ze.grade.uniforms.uNight.value=H.dusk,ze.grade.uniforms.uVig.value=Cn(.28,.42,H.dusk)),i.classList.toggle("is-dusk",H.dusk>.5),jn=!0,xn=3}let ze=null;function ii(){ze&&(ze.dispose(),ze=null);let L=i.clientWidth||540,z=i.clientHeight||450;ze=Bp(r,f,m,u,L,z),i.classList.toggle("no-post",!ze),ze&&ze.setSize(L,z,x),i.classList.remove("q-high","q-medium","q-low"),i.classList.add("q-"+u),Gn.count=oi[u],Sn.uWind.value=u==="low"?0:1}let Dt=new Nh(m,y);Dt.enableDamping=!0,Dt.dampingFactor=.08,Dt.enablePan=!1,Dt.enableZoom=!s,Dt.minDistance=20,Dt.maxDistance=80,Dt.minPolarAngle=ui.degToRad(s?40:28),Dt.maxPolarAngle=ui.degToRad(s?76:80),Dt.rotateSpeed=.55,Dt.autoRotateSpeed=.5,y.style.touchAction="pan-y";let si={plot:{az:28,pol:66,r:42,ty:2.2},mark:{az:16,pol:64,r:29.5,ty:1.2,tz:2.4,abs:!0},found:{az:38,pol:54,r:32,ty:.6,tx:2.6},walls:{az:26,pol:37,r:34,ty:1.4},roof:{az:36,pol:62,r:35,ty:3.4},finish:{az:22,pol:73,r:32,ty:2.5},site:{az:38,pol:64,r:50,ty:2,tz:-2},season:{az:30,pol:74,r:39,ty:2.7},final0:{az:6,pol:73,r:37,ty:2.6}},ki={fam:"mark",famGo:"found",truckIn:"found",truckOut:"roof",mark:"mark",dig:"found",yard:"found",sand:"found",xps:"found",piles:"found",grill:"found",slab:"found",floor:"found",walls:"walls",lintel:"walls",belt:"walls",gable:"roof",rafters:"roof",metal:"roof",win:"roof",plaster:"finish",porch:"finish",deck:"finish",lawn:"site",path:"site",fence:"site",trees:"site",season:"season"},Ze={az:28,pol:66,r:42,ty:2.2,tz:0,tx:0},vn=null,Gi=-1e9,Ui=!1,Rl=Math.tan(ui.degToRad(15));function Ce(){let L=m.aspect||1.2;return Math.max(.76,Rl*1.2/(Rl*L))}let Pl={life:1.08,plot:.86,mark:1,found:1.12,walls:1.08,roof:1.12,finish:1.18,site:.9,season:1.06},jr=L=>i.clientWidth<600&&Pl[L]||1;function ci(){let L=new Er(Ze.r*Ce(),ui.degToRad(Ze.pol),ui.degToRad(Ze.az));Dt.target.set(Ze.tx||0,Ze.ty,Ze.tz||0),m.position.setFromSpherical(L).add(Dt.target),m.lookAt(Dt.target)}function Vi(){let L=new Er().setFromVector3(m.position.clone().sub(Dt.target));Ze.r=L.radius/Ce(),Ze.pol=ui.radToDeg(L.phi),Ze.az=ui.radToDeg(L.theta),Ze.ty=Dt.target.y,Ze.tz=Dt.target.z,Ze.tx=Dt.target.x}function Ts(L,z){let W=si[L];if(!W||Ui||performance.now()-Gi<2500)return;Vi();let X=W.az;for(;X-Ze.az>180;)X-=360;for(;X-Ze.az<-180;)X+=360;vn&&vn.kill();let Vt=W.r*(L==="plot"||W.abs?1:kt)*jr(L);if(!Es){Object.assign(Ze,{az:X,pol:W.pol,r:Vt,ty:W.ty,tz:W.tz||0,tx:W.tx||0}),ci(),jn=!0;return}vn=Es.to(Ze,{az:X,pol:W.pol,r:Vt,ty:W.ty,tz:W.tz||0,tx:W.tx||0,duration:z||2,ease:"power3.inOut",onUpdate:()=>{ci(),jn=!0}})}Dt.addEventListener("start",()=>{Gi=performance.now(),vn&&vn.kill(),Dt.autoRotate=!1,Ui&&Ke(!0)}),Dt.addEventListener("end",()=>{Gi=performance.now()}),Dt.addEventListener("change",()=>{jn=!0});let vs=document.createElement("div");vs.className="h3d__tags",i.appendChild(vs);let er={},ua={},da=[];function fa(L){if(!er[L]){let z=document.createElement("span");z.className="h3d__tag"+(L==="office"?" h3d__tag--y":L.indexOf("dim")===0?" h3d__tag--dim":""),z.innerHTML="<i></i><b></b>",vs.appendChild(z),er[L]=z}return er[L]}let As={mark:["dimW","dimD"],dig:["found"],yard:["found"],sand:["found"],xps:["found"],piles:["found"],grill:["found"],slab:["found"],floor:["found"],walls:["walls","office"],lintel:["belt","office"],belt:["belt","office"],gable:["roof"],rafters:["roof"],metal:["roof"],win:["roof"],plaster:["plaster"],porch:["porch"],deck:["terrace"]},ms=new C;function zs(){let L=null;gi.forEach(([X])=>{H[X]>.02&&As[X]&&(L=X)}),da=L&&H.lawn<.05?As[L]:[];let z=i.clientWidth,W=i.clientHeight;Object.keys(er).forEach(X=>{da.indexOf(X)<0&&er[X].classList.remove("is-on")}),da.forEach(X=>{let Vt=ln[X];if(!Vt||!ua[X])return;let se=fa(X);se.lastChild.textContent=ua[X],ms.copy(Vt).project(m);let ne=(ms.x*.5+.5)*z,Re=(-ms.y*.5+.5)*W;se.classList.toggle("is-on",ms.z<1&&ne>8&&ne<z-8&&Re>8&&Re<W-8),se.style.transform="translate3d("+ne.toFixed(1)+"px,"+Re.toFixed(1)+"px,0)",se.classList.toggle("is-left",ne>z*.62)})}let sn=null,dr=null;function Il(L){let z=null;return gi.forEach(([W])=>{L[W]>.01&&ki[W]&&(z=W)}),z}function pa(L){let z="none";return gi.forEach(([W])=>{L[W]>.01&&(z=ss[W])}),L.season>.01&&L.dusk<.01&&(z="start"),z}let qh=2.4,ks=[],ma=0;function b(){if(!sn)return 1;let L=sn.time();return ks.filter(W=>W>L+.001).length>=2?1.4:1}function I(){sn&&sn.timeScale(b())}function N(L,z){let W={};L.forEach(([Vt,se])=>{if(Vt==="famGo"||Vt==="yard")return;let ne=Vt==="yard"&&Ue.yard<z("yard")?"site":ss[Vt];W[ne]=(W[ne]||0)+Math.max(.3,se*Math.abs(Ue[Vt]-z(Vt)))});let X={};return Object.keys(W).forEach(Vt=>X[Vt]=Math.min(1.25,W[Vt]>12?W[Vt]/12:1)),X}function $(L,z,W,X){let Vt=N(L,W),se=null,ne=Math.max(ma,sn.time()),Re=null;z.final&&L.length&&sn.add(()=>Ts("final0",1.6),ne);let ge=Y=>Y==="yard"&&Ue.yard<W("yard")?"site":ss[Y];L.forEach(([Y,Zt],Qt)=>{let mt=ge(Y),gt=L[Qt-1];(!gt||ge(gt[0])!==mt)&&(ks.push(ne),sn.add(()=>{n({type:"start",group:mt}),I()},ne));let oe=ki[Y];oe&&oe!==se&&!z.final&&(se=oe,sn.add(()=>Ts(oe,2),ne)),Y==="season"&&X&&sn.add(()=>{H.snow=Ue.snow,H.autumn=Ue.autumn,H.spring=Ue.spring},ne),Y==="dusk"&&(ne+=.25),Y==="truckIn"&&Re!=null&&(ne=Math.max(ne,Re+6.5)),Y==="famGo"&&(Re=ne),sn.add(()=>{dr=Y},ne);let xt=Y==="walls"||Y==="yard"||Y==="xps"||Y==="metal"||Y==="rafters"||Y==="piles"||Y==="fence",Tt=Y==="season"&&X?0:W(Y),le=Math.max(.8,Zt*Math.abs(Ue[Y]-Tt)/(Y==="famGo"||Y==="walls"||Y==="yard"?1:Vt[mt]||1))*(Ue[Y]<Tt?.6:1);sn.to(H,{[Y]:Ue[Y],duration:le,ease:Y==="famGo"?"none":xt?"sine.inOut":"power3.inOut"},ne),ne+=Y==="famGo"?Math.min(le,1.2):Y==="yard"&&Ue.yard>Tt?Math.min(le,1.6):le;let vt=L[Qt+1];(!vt||ge(vt[0])!==mt)&&(sn.add(()=>{n({type:"done",group:mt}),I()},ne),mt!=="final"&&(ne+=qh))}),z.final&&sn.add(()=>Vn(),L.length?Math.max(0,ne-1.2):sn.duration()),ma=ne}function ut(L,z){z=z||{};let W=Object.assign({},Ue);Object.assign(Ue,L),Ui&&(vn&&vn.kill(),Ui=!1);let X=["snow","autumn","spring"],Vt=z.final&&performance.now()-Gi>=2500;z.final&&(Gt=H.life>.999);let se=X.some(gt=>Ue[gt]!==W[gt]);if(sn&&!z.instant&&Es&&gi.every(([gt])=>gt==="yard"||!(Ue[gt]<W[gt]-1e-4))&&(!se||W.season<1e-4)){let gt=gi.filter(([oe])=>Ue[oe]>W[oe]+1e-4&&!(Vt&&oe==="life"));if(Ue.yard<W.yard-1e-4){let oe=gt.findIndex(([xt])=>ss[xt]==="site");gt.splice(oe<0?gt.length:oe,0,["yard",1.4])}$(gt,z,oe=>W[oe],se),I(),we=1/0;return}let Re=X.some(gt=>L[gt]!==void 0&&L[gt]!==H[gt]);if(sn&&sn.kill(),ks=[],z.instant||!Es){if(gi.forEach(([gt])=>H[gt]=Ue[gt]),pt=Ue.life>.5,H.snow=Ue.snow,H.autumn=Ue.autumn,H.spring=Ue.spring,Mn(),Os(),z.shot!==!1){let gt=z.final?"life":ki[bt()]||"plot",oe=si[gt];oe&&(Object.assign(Ze,{az:oe.az,pol:oe.pol,ty:oe.ty,r:oe.r*(oe===si.plot||oe.abs?1:kt)*jr(gt),tz:oe.tz||0,tx:oe.tx||0}),ci())}n({type:"done",group:pa(Ue)}),jn=!0;return}sn=Es.timeline({onUpdate:()=>{let gt=performance.now();Mn();let oe=performance.now();n({type:"progress",key:dr,p:sn?sn.progress():1}),Oe.app+=oe-gt,Oe.ev+=performance.now()-oe,Oe.tn++},onComplete:()=>{gi.forEach(([gt])=>{(gt!=="life"||Gt)&&(H[gt]=Ue[gt])}),H.snow=Ue.snow,H.autumn=Ue.autumn,H.spring=Ue.spring,Mn(!0),sn=null,dr=null,ks=[],we=performance.now(),Os(),n({type:"done",group:pa(Ue)})}});let ge=H.life>.001&&Ue.life<H.life-1e-4;ge?sn.to(H,{life:Ue.life,duration:.45,ease:"power2.in",onComplete:()=>{pt=!1,jn=!0}}):Ue.life<.5&&(pt=!1);let Y=gi.filter(([gt])=>Ue[gt]<H[gt]-1e-4&&!(ge&&gt==="life")).reverse(),Zt=gi.filter(([gt])=>Ue[gt]>H[gt]+1e-4&&!(Vt&&gt==="life"));Re&&Ue.season>0&&!Zt.some(([gt])=>gt==="season")&&Zt.push(["season",1.4]),Zt.sort((gt,oe)=>gi.findIndex(xt=>xt[0]===gt[0])-gi.findIndex(xt=>xt[0]===oe[0]));let Qt=0;Y.forEach(([gt,oe])=>Qt+=oe*.5*Math.abs(H[gt]-Ue[gt]));let mt=Math.min(2.5,Qt>4?Qt/4:1);Re&&H.season>0&&sn.to(H,{season:0,duration:.6,ease:"power2.inOut"}),Re&&!Zt.some(([gt])=>gt==="season")&&sn.add(()=>{H.snow=Ue.snow,H.autumn=Ue.autumn,H.spring=Ue.spring}),Y.length&&sn.add(()=>Ts(ki[Il(Ue)]||"plot",1.6)),Y.forEach(([gt,oe])=>{Re&&gt==="season"||(sn.add(()=>{dr="-"+gt}),sn.to(H,{[gt]:Ue[gt],duration:Math.max(.25,oe*.5*Math.abs(H[gt]-Ue[gt]))/mt,ease:"power2.inOut"}))}),Y.length&&sn.add(()=>n({type:"start",group:pa(Ue)})),ma=sn.duration(),$(Zt,z,gt=>H[gt],Re),I(),we=1/0}function bt(){return Il(H)}let Gt=!0,Wt=null,pt=!1,zt=null;function Ie(){pt||Ue.life<.5||(pt=!0,jn=!0,zt={cam:m.position.toArray().map(L=>+L.toFixed(3)),at:Dt.target.toArray().map(L=>+L.toFixed(3)),t:vi})}function Le(L){Gt||Ue.life<.5||(Gt=!0,Ie(),L&&Es?Es.to(H,{life:1,duration:1.2,ease:"power2.out",onUpdate:()=>{jn=!0}}):(H.life=1,jn=!0),Wt={cam:m.position.toArray().map(z=>+z.toFixed(3)),at:Dt.target.toArray().map(z=>+z.toFixed(3)),soft:!!L,t:vi})}let dn=Dt.maxPolarAngle;function Ke(L){Ui=!1,Dt.maxPolarAngle=dn,Gt||Le(!0),L||(we=performance.now()-2e3)}function Vn(){if(!Es||performance.now()-Gi<2500){Le(!0);return}Vi(),vn&&vn.kill(),Ui=!0;let L=si.life,z=180;for(;z<Ze.az+60;)z+=360;for(;z-Ze.az>300;)z-=360;Dt.maxPolarAngle=ui.degToRad(88);let W=X=>X*kt*jr("season");vn=Es.timeline({onUpdate:()=>{ci(),jn=!0},onComplete:()=>Ke(!1)}),vn.add(()=>Ie(),.15),vn.to(Ze,{az:z-90,pol:76,r:W(36),ty:2.2,tx:0,tz:0,duration:2.6,ease:"sine.in"}),vn.to(Ze,{az:z-8,pol:81,r:W(21),ty:2,duration:2,ease:"none"}),vn.add(()=>Le(!1)),vn.to(Ze,{az:z+90,pol:76,r:W(36),ty:2.2,duration:2.4,ease:"none"}),vn.to(Ze,{az:z+180+L.az,pol:L.pol,r:L.r*jr("life"),ty:L.ty,tx:L.tx,tz:L.tz,duration:3.4,ease:"sine.out"})}let Fn=!0,Je=!1,we=performance.now(),Pn=performance.now(),bn=0,Yn=performance.now(),hn=0,ri=0,_i=0,wi=s?.025:.036,Kt=s?.5:.6,gn={fps:0,dpr:x,frames:0,tier:u},Oe={upd:0,rnd:0,n:0,sh:0,app:0,ev:0,tn:0,tag:0},Ei="IntersectionObserver"in window?new IntersectionObserver(L=>{Fn=L[0].isIntersecting,Fn&&rs()},{threshold:.01}):null;Ei&&Ei.observe(i),document.addEventListener("visibilitychange",()=>{document.hidden||rs()});function rs(){Je||(Je=!0,Pn=performance.now(),requestAnimationFrame(ga))}function Ti(){let L=i.clientWidth,z=i.clientHeight;!L||!z||(r.setSize(L,z,!1),m.aspect=L/z,m.updateProjectionMatrix(),ze&&ze.setSize(L,z,x),Vi(),ci(),jn=!0)}let fr="ResizeObserver"in window?new ResizeObserver(Ti):null;fr?fr.observe(i):window.addEventListener("resize",Ti);function Cs(){if(u==="high")u="medium";else if(u==="medium")u="low";else if(x>1)x=Math.max(1,x-.25);else return;x=Math.min(x,d[u],window.devicePixelRatio||1),r.setPixelRatio(x),ii(),Ti(),Mn(!0),gn.tier=u,gn.dpr=x}let vi=0,Rs=0,xi={cam:null,at:null,fov:m.fov,t:null};function ga(L){if(!Fn||document.hidden){Je=!1;return}requestAnimationFrame(ga);let z=performance.now(),W=Math.min(.05,(L-Pn)/1e3);Pn=L,vi+=W,xi.t!=null&&(vi=xi.t);let X=!sn&&!Ui&&(!vn||!vn.isActive())&&L-Gi>6e3&&L-we>3500;Dt.autoRotate=X&&!e&&H.life<.5;let Vt=Dt.update(W);xi.cam&&(m.position.set(...xi.cam),m.lookAt(...xi.at),m.fov!==xi.fov&&(m.fov=xi.fov,m.updateProjectionMatrix()),Vt=!0);let se=!1;if(je.visible&&xi.t==null){let Y=ye.attributes.position.array,Zt=Ae.color.equals(on.autumnLeaf);for(let Qt=0;Qt<Ft;Qt++)Y[Qt*3+1]-=_t[Qt]*W*(Zt?1.1:1.4),Y[Qt*3]+=Math.sin(vi+Qt)*W*(Zt?.9:.35),Y[Qt*3+1]<0&&(Y[Qt*3+1]+=18);ye.attributes.position.needsUpdate=!0,se=!0}if(Yi.visible){let Y=In.attributes.position.array,Zt=Yi.userData.W/2+.6,Qt=Yi.userData.D/2+.6;for(let mt=0;mt<ee;mt++){let gt=ei[mt],oe=(vi*.25+gt)%1,xt=gt*4|0,Tt=gt*7.3%1,le=xt<2?Cn(-Zt,Zt,Tt):xt===2?-Zt:Zt,vt=xt<2?xt?-Qt:Qt:Cn(-Qt,Qt,Tt);Y[mt*3]=le+Math.sin(gt*40+vi)*oe*1.2,Y[mt*3+1]=.2+oe*2.2,Y[mt*3+2]=vt+Math.cos(gt*30+vi)*oe*1.2}In.attributes.position.needsUpdate=!0,se=!0}mn(W),!sn&&!Ui&&Es&&L-Rs>800&&(Rs=L,(gi.some(([Zt])=>Zt!=="life"&&Math.abs(H[Zt]-Ue[Zt])>.001)||Ue.life>.5&&H.life<.5)&&ut(Object.assign({},Ue),{final:Ue.life>.5})),At.update(vi,{car:pt,carOff:xi.carOff,peopleOff:xi.peopleOff,fam:H.fam,famGo:H.famGo,life:H.life,scene:H.snow>.5?"winter":H.spring>.5?"spring":"summer"})&&(se=!0),xi.lifeOff&&(At.group.visible=!1);let Re=performance.now(),ge=Gn.count>0&&Sn.uWind.value>0;if(Sn.uTime.value=vi,jn||Vt||Dt.autoRotate||xn>0||se){let Y=xn>0&&(!sn||L-_i>(s?160:50));r.shadowMap.needsUpdate=Y,Y&&(xn--,_i=L),ze?(ze.grade.uniforms.uTime.value=vi*7.3%100,ze.composer.render(W)):r.render(f,m);let Zt=performance.now();zs(),Oe.tag+=performance.now()-Zt,Oe.upd+=Re-z,Oe.rnd+=Zt-Re,Oe.n++,r.shadowMap.needsUpdate&&Oe.sh++,jn=ge&&(Dt.autoRotate||se),bn++,gn.frames++,W>wi&&hn++,L-Yn>1e3&&(gn.fps=Math.round(bn*1e3/(L-Yn)),ri=bn>4&&hn/bn>Kt?ri+1:0,ri>=2&&!l&&(Cs(),ri=0),bn=0,Yn=L,hn=0)}}S(1),ii(),Ti(),ci(),Os(),rs();function kp(){let L=[];f.traverse(z=>{z.visible||(L.push(z),z.visible=!0)});try{r.compile(f,m)}catch{}L.forEach(z=>z.visible=!1),jn=!0}return setTimeout(()=>(window.requestIdleCallback||setTimeout)(kp),600),{stats:gn,busy(){return!!sn||Ui||!!(vn&&vn.isActive&&vn.isActive())},setScale(L,z){Math.abs(L-kt)<.001||(S(L),!z&&Es&&Ts("mark",1.2))},set(L,z){ut(L,z)},tags(L){ua=L,jn=!0},setQuality(L){u=L,x=Math.min(window.devicePixelRatio||1,d[L]),r.setPixelRatio(x),ii(),Ti(),gn.tier=u,gn.dpr=x},shot:Ts,flyby:Vn,canvas:y,debug(L){if(!L){xi.cam=null,xi.t=null,m.fov=30,m.updateProjectionMatrix(),jn=!0;return}L.cam&&(xi.cam=L.cam,xi.at=L.at,xi.fov=L.fov||m.fov,vn&&vn.kill(),Ui=!1,Dt.autoRotate=!1),"t"in L&&(xi.t=L.t),"lifeOff"in L&&(xi.lifeOff=L.lifeOff),"carOff"in L&&(xi.carOff=L.carOff),"peopleOff"in L&&(xi.peopleOff=L.peopleOff),jn=!0,rs()},lifePoints(){return At.points()},craneInfo(){return re},targets(){return Object.assign({},Ue)},sceneObjs(){return{life:At.info(),yard:at.some(L=>L.visible),carry:!!(ht&&ht.visible)||!!(st&&st.visible),truck:wt.group.visible,flying:Ui,busy:!!sn||Ui}},debugP(L){sn&&(sn.kill(),sn=null),Object.assign(H,L),Object.assign(Ue,L),Mn(!0),jn=!0,xn=3,rs()},lifeSample(L){let z={fam:H.fam,famGo:H.famGo,life:H.life,scene:H.snow>.5?"winter":H.spring>.5?"spring":"summer"},W=L.map(X=>(At.update(X,z),At.points()));return jn=!0,W},revealInfo(){return Wt},revealCarInfo(){return zt},state(){return Object.assign({_ts:sn?+sn.timeScale().toFixed(2):0,_tt:sn?+sn.time().toFixed(2):0,_td:sn?+sn.duration().toFixed(2):0,_pend:ks.map(L=>+L.toFixed(2))},H)},perfSet(L){"grass"in L&&(Gn.count=L.grass),"shadow"in L&&(r.shadowMap.enabled=L.shadow,f.traverse(z=>{z.material&&(z.material.needsUpdate=!0)})),"post"in L&&!L.post&&ze&&(ze.dispose(),ze=null),"dpr"in L&&(x=L.dpr,r.setPixelRatio(x),Ti()),jn=!0},perf(){let L=Math.max(1,Oe.n),z={updMs:+(Oe.upd/L).toFixed(2),rndMs:+(Oe.rnd/L).toFixed(2),tagMs:+(Oe.tag/L).toFixed(2),applyMs:+(Oe.app/Math.max(1,Oe.tn)).toFixed(2),eventMs:+(Oe.ev/Math.max(1,Oe.tn)).toFixed(2),shadowShare:+(Oe.sh/L).toFixed(2),tier:u,dpr:x,grass:Gn.count,shadowMap:R.shadow.mapSize.x,post:!!ze,calls:r.info.render.calls,tris:r.info.render.triangles,objs:(()=>{let W=0,X=0;return f.traverse(Vt=>{W++,Vt.visible&&X++}),W+"/"+X})(),programs:r.info.programs.length};return Oe.upd=Oe.rnd=Oe.n=Oe.sh=Oe.app=Oe.ev=Oe.tn=Oe.tag=0,z},inspect(){let L=Ri/1e3*kt,z=mi/1e3*kt,W=z/2,X=js+W*Math.tan(Pi)+.3,Vt=H.walls>.02,se=Vt?L/2+zi:L/2+.6,ne=Vt?W+zi:W+.6,Re=Vt?X:.5,ge=i.clientWidth,Y=i.clientHeight,Zt=1e9,Qt=1e9,mt=-1e9,gt=-1e9;for(let Jt of[-1,1])for(let Fe of[0,1])for(let Ee of[-1,1]){ms.set(Jt*se,Fe*Re,Ee*ne).project(m);let ue=(ms.x*.5+.5)*ge,Xt=(-ms.y*.5+.5)*Y;Zt=Math.min(Zt,ue),mt=Math.max(mt,ue),Qt=Math.min(Qt,Xt),gt=Math.max(gt,Xt)}let oe=0,xt=!1;f.traverseVisible(Jt=>{(Jt.isMesh||Jt.isPoints||Jt.isSprite)&&oe++});let Tt=Jt=>Number.isFinite(Jt),le=gi.map(Jt=>Jt[0]).concat(["snow","autumn","spring"]),vt={};le.forEach(Jt=>{vt[Jt]=H[Jt],Tt(H[Jt])||(xt=!0)}),[m.position.x,m.position.y,m.position.z,Dt.target.x,Dt.target.y].forEach(Jt=>{Tt(Jt)||(xt=!0)});let Lt=Jt=>!!(Jt&&Jt.visible);return{P:vt,S:kt,nan:xt,meshes:oe,tier:u,w:ge,h:Y,box:{x0:Zt,y0:Qt,x1:mt,y1:gt},vis:{slab:Lt(It.slab),floor:Lt(It.floor),sand:Lt(It.sand),xps:Lt(D.xps.mesh),piles:Lt(D.piles.mesh),grill:Lt(D.grill.mesh),walls:Lt(D.walls.mesh),metal:Lt(D.metal.mesh),glass:Lt(D.glass.mesh),plaster:Lt(It.plaster),deck:Lt(D.deck.mesh),porch:Lt(D.porch.mesh),yard:at.some(Jt=>Jt.visible),truck:wt.group.visible,fence:Lt(D.picket.mesh),paver:Lt(D.paver.mesh),lawn:It.lawn.material.opacity>.5,trees:Lt(D.sprA.mesh),leaf:Lt(D.birchC.mesh),twig:Lt(D.birchW.mesh),roofSnow:Lt(D.roofSnow.mesh)&&w.roofSnow.opacity>.5,precip:Lt(je),lightOn:w.glass.emissiveIntensity>.5},groundColor:U.color.getHexString(),truckHits:dt,truckNow:yn(),life:At.info(),heights:At.heights()}}}}window.BCR3D={createScene:$v};})();
