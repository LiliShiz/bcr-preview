/*! three.js r187 (c) 2010-2026 three.js authors, MIT License. BC-RISE v3d scene. */
(()=>{var Gr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rf=0,Eu=1,of=2;var ro=1,af=2,ta=3,Hr=0,Yi=1,Wi=2,Xi=0,ea=1,Wr=2,Tu=3,Au=4,Bc=5;var Is=100,lf=101,cf=102,hf=103,uf=104,oo=200,df=201,ff=202,pf=203,Cu=204,Ru=205,ja=206,mf=207,Qa=208,gf=209,xf=210,_f=211,vf=212,yf=213,Mf=214,ac=0,lc=1,cc=2,Fo=3,hc=4,uc=5,dc=6,fc=7,Pu=0,Sf=1,bf=2,sr=0,tl=1,el=2,nl=3,ao=4,il=5,sl=6,rl=7;var Iu=300,lo=301,na=302,zc=303,kc=304,Rs=1e3,nr=1001,pc=1002,Ti=1003,wf=1004;var ol=1005;var ls=1006,Gc=1007;var Er=1008;var es=1009,Du=1010,Lu=1011,ia=1012,Vc=1013,Ks=1014,Ds=1015,Mi=1016,Hc=1017,Wc=1018,Tr=1020,Nu=35902,Uu=35899,Fu=1021,Ou=1022,bs=1023,yr=1026,Js=1027,Xc=1028,qc=1029,Xr=1030,Yc=1031;var Zc=1033,al=33776,ll=33777,cl=33778,hl=33779,Kc=35840,Jc=35841,$c=35842,jc=35843,Qc=36196,th=37492,eh=37496,nh=37488,ih=37489,ul=37490,sh=37491,rh=37808,oh=37809,ah=37810,lh=37811,ch=37812,hh=37813,uh=37814,dh=37815,fh=37816,ph=37817,mh=37818,gh=37819,xh=37820,_h=37821,vh=36492,yh=36494,Mh=36495,Sh=36283,bh=36284,dl=36285,wh=36286;var Ca=2300,mc=2301,rc=2302,gu=2303,xu=2400,_u=2401,vu=2402;var Ef=3200;var fl=0,Tf=1,Ar="",os="srgb",Ra="srgb-linear",Pa="linear",qn="srgb";var oc=7680;var Af=519,Cf=512,Rf=513,Pf=514,Bu=515,If=516,Df=517,zu=518,ku=519,Gu=35044,pl=35048;var Vu="300 es",Cs=2e3,Oo=2001;function kp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lf(){let i=Ia("canvas");return i.style.display="block",i}var bd={},Bo=null;function Da(...i){let t="THREE."+i.shift();Bo?Bo("log",t,...i):console.log(t,...i)}function Nf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=Nf(i);let t="THREE."+i.shift();if(Bo)Bo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qe(...i){i=Nf(i);let t="THREE."+i.shift();if(Bo)Bo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ea(...i){let t=i.join(" ");t in bd||(bd[t]=!0,ke(...i))}function Uf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ff={[ac]:ac,[cc]:dc,[hc]:hc,[Fo]:uc,[lc]:lc,[dc]:cc,[fc]:fc,[uc]:Fo},Ys=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ki=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,Ta=Math.PI/180,zo=180/Math.PI;function qr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ki[i&255]+Ki[i>>8&255]+Ki[i>>16&255]+Ki[i>>24&255]+"-"+Ki[t&255]+Ki[t>>8&255]+"-"+Ki[t>>16&15|64]+Ki[t>>24&255]+"-"+Ki[e&63|128]+Ki[e>>8&255]+"-"+Ki[e>>16&255]+Ki[e>>24&255]+Ki[n&255]+Ki[n>>8&255]+Ki[n>>16&255]+Ki[n>>24&255]).toLowerCase()}function bn(i,t,e){return Math.max(t,Math.min(e,i))}function Hu(i,t){return(i%t+t)%t}function Vp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hp(i,t,e){return i!==t?(e-i)/(t-i):0}function Aa(i,t,e){return(1-e)*i+e*t}function Wp(i,t,e,n){return Aa(i,t,1-Math.exp(-e*n))}function Xp(i,t=1){return t-Math.abs(Hu(i,t*2)-t)}function qp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Zp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kp(i,t){return i+Math.random()*(t-i)}function Jp(i){return i*(.5-Math.random())}function $p(i){i!==void 0&&(wd=i);let t=wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jp(i){return i*Ta}function Qp(i){return i*zo}function tm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function em(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),p=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*p,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*p,a*l);break;case"ZXZ":i.set(c*p,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*h,a*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Eh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xu(i,t){if(t.constructor===Float32Array)return i;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function qu(i,t){if(t.constructor===Float32Array)return i;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var pi={DEG2RAD:Ta,RAD2DEG:zo,generateUUID:qr,clamp:bn,euclideanModulo:Hu,mapLinear:Vp,inverseLerp:Hp,lerp:Aa,damp:Wp,pingpong:Xp,smoothstep:qp,smootherstep:Yp,randInt:Zp,randFloat:Kp,randFloatSpread:Jp,seededRandom:$p,degToRad:jp,radToDeg:Qp,isPowerOfTwo:tm,ceilPowerOfTwo:em,floorPowerOfTwo:Wu,setQuaternionFromProperEuler:nm,normalize:qu,denormalize:Xu},ju=class ju{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=bn(this.x,t.x,e.x),this.y=bn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=bn(this.x,t,e),this.y=bn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ju.prototype.isVector2=!0;var ne=ju,Ai=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],d=r[o+1],x=r[o+2],y=r[o+3];if(p!==y||c!==u||l!==d||h!==x){let f=c*u+l*d+h*x+p*y;f<0&&(u=-u,d=-d,x=-x,y=-y,f=-f);let m=1-a;if(f<.9995){let M=Math.acos(f),T=Math.sin(M);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T,c=c*m+u*a,l=l*m+d*a,h=h*m+x*a,p=p*m+y*a}else{c=c*m+u*a,l=l*m+d*a,h=h*m+x*a,p=p*m+y*a;let M=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=M,l*=M,h*=M,p*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*p+c*d-l*u,t[e+1]=c*x+h*u+l*p-a*d,t[e+2]=l*x+h*d+a*u-c*p,t[e+3]=h*x-a*p-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),u=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*h*p+l*d*x,this._y=l*d*p-u*h*x,this._z=l*h*x+u*d*p,this._w=l*h*p-u*d*x;break;case"YXZ":this._x=u*h*p+l*d*x,this._y=l*d*p-u*h*x,this._z=l*h*x-u*d*p,this._w=l*h*p+u*d*x;break;case"ZXY":this._x=u*h*p-l*d*x,this._y=l*d*p+u*h*x,this._z=l*h*x+u*d*p,this._w=l*h*p-u*d*x;break;case"ZYX":this._x=u*h*p-l*d*x,this._y=l*d*p+u*h*x,this._z=l*h*x-u*d*p,this._w=l*h*p+u*d*x;break;case"YZX":this._x=u*h*p+l*d*x,this._y=l*d*p+u*h*x,this._z=l*h*x-u*d*p,this._w=l*h*p-u*d*x;break;case"XZY":this._x=u*h*p-l*d*x,this._y=l*d*p-u*h*x,this._z=l*h*x+u*d*p,this._w=l*h*p+u*d*x;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],u=n+a+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qu=class Qu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=bn(this.x,t.x,e.x),this.y=bn(this.y,t.y,e.y),this.z=bn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=bn(this.x,t,e),this.y=bn(this.y,t,e),this.z=bn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qu.prototype.isVector3=!0;var C=Qu,Xh=new C,Ed=new Ai,td=class td{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],d=n[5],x=n[8],y=s[0],f=s[3],m=s[6],M=s[1],T=s[4],_=s[7],R=s[2],P=s[5],g=s[8];return r[0]=o*y+a*M+c*R,r[3]=o*f+a*T+c*P,r[6]=o*m+a*_+c*g,r[1]=l*y+h*M+p*R,r[4]=l*f+h*T+p*P,r[7]=l*m+h*_+p*g,r[2]=u*y+d*M+x*R,r[5]=u*f+d*T+x*P,r[8]=u*m+d*_+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,u=a*c-h*r,d=l*r-o*c,x=e*p+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=p*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(t,e)),this}rotate(t){return Ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-t)),this}translate(t,e){return Ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};td.prototype.isMatrix3=!0;var hn=td,qh=new hn,Td=new hn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new hn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function im(){let i={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qn&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qn&&(s.r=Uo(s.r),s.g=Uo(s.g),s.b=Uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ar?Pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ra]:{primaries:t,whitePoint:n,transfer:Pa,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:os},outputColorSpaceConfig:{drawingBufferColorSpace:os}},[os]:{primaries:t,whitePoint:n,transfer:qn,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:os}}}),i}var Cn=im();function vr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xo,gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xo===void 0&&(xo=Ia("canvas")),xo.width=t.width,xo.height=t.height;let s=xo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vr(e[n]/255)*255):e[n]=vr(e[n]);return{data:e,width:t.width,height:t.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sm=0,ko=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yh(s[o].image)):r.push(Yh(s[o]))}else r=Yh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yh(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var rm=0,Zh=new C,cs=class i extends Ys{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=nr,s=nr,r=ls,o=Er,a=bs,c=es,l=i.DEFAULT_ANISOTROPY,h=Ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=qr(),this.name="",this.source=new ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new hn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rs:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rs:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cs.DEFAULT_IMAGE=null;cs.DEFAULT_MAPPING=Iu;cs.DEFAULT_ANISOTROPY=1;var ed=class ed{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],u=c[1],d=c[5],x=c[9],y=c[2],f=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-y)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+y)<.1&&Math.abs(x+f)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,_=(d+1)/2,R=(m+1)/2,P=(h+u)/4,g=(p+y)/4,v=(x+f)/4;return T>_&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=P/n,r=g/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=P/s,r=v/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=v/r),this.set(n,s,r,e),this}let M=Math.sqrt((f-x)*(f-x)+(p-y)*(p-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(f-x)/M,this.y=(p-y)/M,this.z=(u-h)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=bn(this.x,t.x,e.x),this.y=bn(this.y,t.y,e.y),this.z=bn(this.z,t.z,e.z),this.w=bn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=bn(this.x,t,e),this.y=bn(this.y,t,e),this.z=bn(this.z,t,e),this.w=bn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ed.prototype.isVector4=!0;var xi=ed,xc=class extends Ys{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ls,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xi(0,0,t,e),this.scissorTest=!1,this.viewport=new xi(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cs({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ls,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ko(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},La=class extends cs{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _c=class extends cs{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oc=class Oc{constructor(t,e,n,s,r,o,a,c,l,h,p,u,d,x,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,u,d,x,y,f)}set(t,e,n,s,r,o,a,c,l,h,p,u,d,x,y,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=p,m[14]=u,m[3]=d,m[7]=x,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_o.setFromMatrixColumn(t,0).length(),r=1/_o.setFromMatrixColumn(t,1).length(),o=1/_o.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*p,x=a*h,y=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=d+x*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*p,x=l*h,y=l*p;e[0]=u+y*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=y+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*p,x=l*h,y=l*p;e[0]=u-y*a,e[4]=-o*p,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*p,x=a*h,y=a*p;e[0]=c*h,e[4]=x*l-d,e[8]=u*l+y,e[1]=c*p,e[5]=y*l+u,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=y-u*p,e[8]=x*p+d,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*p+x,e[10]=u-y*p}else if(t.order==="XZY"){let u=o*c,d=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=u*p+y,e[5]=o*h,e[9]=d*p-x,e[2]=x*p-d,e[6]=a*h,e[10]=y*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(om,t,am)}lookAt(t,e,n){let s=this.elements;return vs.subVectors(t,e),vs.lengthSq()===0&&(vs.z=1),vs.normalize(),Pr.crossVectors(n,vs),Pr.lengthSq()===0&&(Math.abs(n.z)===1?vs.x+=1e-4:vs.z+=1e-4,vs.normalize(),Pr.crossVectors(n,vs)),Pr.normalize(),Il.crossVectors(vs,Pr),s[0]=Pr.x,s[4]=Il.x,s[8]=vs.x,s[1]=Pr.y,s[5]=Il.y,s[9]=vs.y,s[2]=Pr.z,s[6]=Il.z,s[10]=vs.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],d=n[13],x=n[2],y=n[6],f=n[10],m=n[14],M=n[3],T=n[7],_=n[11],R=n[15],P=s[0],g=s[4],v=s[8],F=s[12],w=s[1],B=s[5],k=s[9],Q=s[13],U=s[2],et=s[6],lt=s[10],V=s[14],ct=s[3],q=s[7],j=s[11],it=s[15];return r[0]=o*P+a*w+c*U+l*ct,r[4]=o*g+a*B+c*et+l*q,r[8]=o*v+a*k+c*lt+l*j,r[12]=o*F+a*Q+c*V+l*it,r[1]=h*P+p*w+u*U+d*ct,r[5]=h*g+p*B+u*et+d*q,r[9]=h*v+p*k+u*lt+d*j,r[13]=h*F+p*Q+u*V+d*it,r[2]=x*P+y*w+f*U+m*ct,r[6]=x*g+y*B+f*et+m*q,r[10]=x*v+y*k+f*lt+m*j,r[14]=x*F+y*Q+f*V+m*it,r[3]=M*P+T*w+_*U+R*ct,r[7]=M*g+T*B+_*et+R*q,r[11]=M*v+T*k+_*lt+R*j,r[15]=M*F+T*Q+_*V+R*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],u=t[10],d=t[14],x=t[3],y=t[7],f=t[11],m=t[15],M=c*d-l*u,T=a*d-l*p,_=a*u-c*p,R=o*d-l*h,P=o*u-c*h,g=o*p-a*h;return e*(y*M-f*T+m*_)-n*(x*M-f*R+m*P)+s*(x*T-y*R+m*g)-r*(x*_-y*P+f*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],u=t[10],d=t[11],x=t[12],y=t[13],f=t[14],m=t[15],M=e*a-n*o,T=e*c-s*o,_=e*l-r*o,R=n*c-s*a,P=n*l-r*a,g=s*l-r*c,v=h*y-p*x,F=h*f-u*x,w=h*m-d*x,B=p*f-u*y,k=p*m-d*y,Q=u*m-d*f,U=M*Q-T*k+_*B+R*w-P*F+g*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let et=1/U;return t[0]=(a*Q-c*k+l*B)*et,t[1]=(s*k-n*Q-r*B)*et,t[2]=(y*g-f*P+m*R)*et,t[3]=(u*P-p*g-d*R)*et,t[4]=(c*w-o*Q-l*F)*et,t[5]=(e*Q-s*w+r*F)*et,t[6]=(f*_-x*g-m*T)*et,t[7]=(h*g-u*_+d*T)*et,t[8]=(o*k-a*w+l*v)*et,t[9]=(n*w-e*k-r*v)*et,t[10]=(x*P-y*_+m*M)*et,t[11]=(p*_-h*P-d*M)*et,t[12]=(a*F-o*B-c*v)*et,t[13]=(e*B-n*F+s*v)*et,t[14]=(y*T-x*R-f*M)*et,t[15]=(h*R-p*T+u*M)*et,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,u=r*l,d=r*h,x=r*p,y=o*h,f=o*p,m=a*p,M=c*l,T=c*h,_=c*p,R=n.x,P=n.y,g=n.z;return s[0]=(1-(y+m))*R,s[1]=(d+_)*R,s[2]=(x-T)*R,s[3]=0,s[4]=(d-_)*P,s[5]=(1-(u+m))*P,s[6]=(f+M)*P,s[7]=0,s[8]=(x+T)*g,s[9]=(f-M)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=_o.set(s[0],s[1],s[2]).length(),a=_o.set(s[4],s[5],s[6]).length(),c=_o.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ws.copy(this);let l=1/o,h=1/a,p=1/c;return Ws.elements[0]*=l,Ws.elements[1]*=l,Ws.elements[2]*=l,Ws.elements[4]*=h,Ws.elements[5]*=h,Ws.elements[6]*=h,Ws.elements[8]*=p,Ws.elements[9]*=p,Ws.elements[10]*=p,e.setFromRotationMatrix(Ws),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Cs,c=!1){let l=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),x,y;if(c)x=r/(o-r),y=o*r/(o-r);else if(a===Cs)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Oo)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Cs,c=!1){let l=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),x,y;if(c)x=1/(o-r),y=o/(o-r);else if(a===Cs)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===Oo)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Oc.prototype.isMatrix4=!0;var tn=Oc,_o=new C,Ws=new tn,om=new C(0,0,0),am=new C(1,1,1),Pr=new C,Il=new C,vs=new C,Cd=new tn,Rd=new Ai,ji=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(bn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-bn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(bn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lm=0,Pd=new C,vo=new Ai,fr=new tn,Dl=new C,ma=new C,cm=new C,hm=new Ai,Id=new C(1,0,0),Dd=new C(0,1,0),Ld=new C(0,0,1),Nd={type:"added"},um={type:"removed"},yo={type:"childadded",child:null},Kh={type:"childremoved",child:null},ci=class i extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new ji,n=new Ai,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tn},normalMatrix:{value:new hn}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vo.setFromAxisAngle(t,e),this.quaternion.multiply(vo),this}rotateOnWorldAxis(t,e){return vo.setFromAxisAngle(t,e),this.quaternion.premultiply(vo),this}rotateX(t){return this.rotateOnAxis(Id,t)}rotateY(t){return this.rotateOnAxis(Dd,t)}rotateZ(t){return this.rotateOnAxis(Ld,t)}translateOnAxis(t,e){return Pd.copy(t).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Id,t)}translateY(t){return this.translateOnAxis(Dd,t)}translateZ(t){return this.translateOnAxis(Ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dl.copy(t):Dl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(ma,Dl,this.up):fr.lookAt(Dl,ma,this.up),this.quaternion.setFromRotationMatrix(fr),s&&(fr.extractRotation(s.matrixWorld),vo.setFromRotationMatrix(fr),this.quaternion.premultiply(vo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nd),yo.child=t,this.dispatchEvent(yo),yo.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(um),Kh.child=t,this.dispatchEvent(Kh),Kh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fr.multiply(t.parent.matrixWorld)),t.applyMatrix4(fr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nd),yo.child=t,this.dispatchEvent(yo),yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),u=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ci.DEFAULT_UP=new C(0,1,0);ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},Go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,n),m=this._getHandJoint(l,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,x=.005;l.inputState.pinching&&u>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ir={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function Jh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=os){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Cn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Cn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Cn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Cn.workingColorSpace){if(t=Hu(t,1),e=bn(e,0,1),n=bn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jh(o,r,t+1/3),this.g=Jh(o,r,t),this.b=Jh(o,r,t-1/3)}return Cn.colorSpaceToWorking(this,s),this}setStyle(t,e=os){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=os){let n=Of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}copyLinearToSRGB(t){return this.r=Uo(t.r),this.g=Uo(t.g),this.b=Uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=os){return Cn.workingToColorSpace(Ji.copy(this),t),Math.round(bn(Ji.r*255,0,255))*65536+Math.round(bn(Ji.g*255,0,255))*256+Math.round(bn(Ji.b*255,0,255))}getHexString(t=os){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Cn.workingColorSpace){Cn.workingToColorSpace(Ji.copy(this),e);let n=Ji.r,s=Ji.g,r=Ji.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Cn.workingColorSpace){return Cn.workingToColorSpace(Ji.copy(this),e),t.r=Ji.r,t.g=Ji.g,t.b=Ji.b,t}getStyle(t=os){Cn.workingToColorSpace(Ji.copy(this),t);let e=Ji.r,n=Ji.g,s=Ji.b;return t!==os?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ir),this.setHSL(Ir.h+t,Ir.s+e,Ir.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ir),t.getHSL(Ll);let n=Aa(Ir.h,Ll.h,e),s=Aa(Ir.s,Ll.s,e),r=Aa(Ir.l,Ll.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ji=new Bt;Bt.NAMES=Of;var Ua=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vo=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xs=new C,pr=new C,$h=new C,mr=new C,Mo=new C,So=new C,Ud=new C,jh=new C,Qh=new C,tu=new C,eu=new xi,nu=new xi,iu=new xi,_r=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xs.subVectors(t,e),s.cross(Xs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xs.subVectors(s,e),pr.subVectors(n,e),$h.subVectors(t,e);let o=Xs.dot(Xs),a=Xs.dot(pr),c=Xs.dot($h),l=pr.dot(pr),h=pr.dot($h),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(l*c-a*h)*u,x=(o*h-a*c)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mr)===null?!1:mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,mr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mr.x),c.addScaledVector(o,mr.y),c.addScaledVector(a,mr.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return eu.setScalar(0),nu.setScalar(0),iu.setScalar(0),eu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,n),iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(eu,r.x),o.addScaledVector(nu,r.y),o.addScaledVector(iu,r.z),o}static isFrontFacing(t,e,n,s){return Xs.subVectors(n,e),pr.subVectors(t,e),Xs.cross(pr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xs.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),Xs.cross(pr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Mo.subVectors(s,n),So.subVectors(r,n),jh.subVectors(t,n);let c=Mo.dot(jh),l=So.dot(jh);if(c<=0&&l<=0)return e.copy(n);Qh.subVectors(t,s);let h=Mo.dot(Qh),p=So.dot(Qh);if(h>=0&&p<=h)return e.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Mo,o);tu.subVectors(t,r);let d=Mo.dot(tu),x=So.dot(tu);if(x>=0&&d<=x)return e.copy(r);let y=d*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(So,a);let f=h*x-d*p;if(f<=0&&p-h>=0&&d-x>=0)return Ud.subVectors(r,s),a=(p-h)/(p-h+(d-x)),e.copy(s).addScaledVector(Ud,a);let m=1/(f+y+u);return o=y*m,a=u*m,e.copy(n).addScaledVector(Mo,o).addScaledVector(So,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ms=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qs):qs.fromBufferAttribute(r,o),qs.applyMatrix4(t.matrixWorld),this.expandByPoint(qs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nl.copy(n.boundingBox)),Nl.applyMatrix4(t.matrixWorld),this.union(Nl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qs),qs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ga),Ul.subVectors(this.max,ga),bo.subVectors(t.a,ga),wo.subVectors(t.b,ga),Eo.subVectors(t.c,ga),Dr.subVectors(wo,bo),Lr.subVectors(Eo,wo),jr.subVectors(bo,Eo);let e=[0,-Dr.z,Dr.y,0,-Lr.z,Lr.y,0,-jr.z,jr.y,Dr.z,0,-Dr.x,Lr.z,0,-Lr.x,jr.z,0,-jr.x,-Dr.y,Dr.x,0,-Lr.y,Lr.x,0,-jr.y,jr.x,0];return!su(e,bo,wo,Eo,Ul)||(e=[1,0,0,0,1,0,0,0,1],!su(e,bo,wo,Eo,Ul))?!1:(Fl.crossVectors(Dr,Lr),e=[Fl.x,Fl.y,Fl.z],su(e,bo,wo,Eo,Ul))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gr=[new C,new C,new C,new C,new C,new C,new C,new C],qs=new C,Nl=new Ms,bo=new C,wo=new C,Eo=new C,Dr=new C,Lr=new C,jr=new C,ga=new C,Ul=new C,Fl=new C,Qr=new C;function su(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qr.fromArray(i,r);let a=s.x*Math.abs(Qr.x)+s.y*Math.abs(Qr.y)+s.z*Math.abs(Qr.z),c=t.dot(Qr),l=e.dot(Qr),h=n.dot(Qr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ii=new C,Ol=new ne,fm=0,ps=class extends Ys{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gu,this.updateRanges=[],this.gpuType=Ds,this.version=0,this._normalizationScale=t!==void 0?Eh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ol.fromBufferAttribute(this,e),Ol.applyMatrix3(t),this.setXY(e,Ol.x,Ol.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ii.fromBufferAttribute(this,e),Ii.applyMatrix3(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ii.fromBufferAttribute(this,e),Ii.applyMatrix4(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ii.fromBufferAttribute(this,e),Ii.applyNormalMatrix(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ii.fromBufferAttribute(this,e),Ii.transformDirection(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qu(t,this.array)}};var Fa=class extends ps{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oa=class extends ps{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var rn=class extends ps{constructor(t,e,n){super(new Float32Array(t),e,n)}},pm=new Ms,xa=new C,ru=new C,ir=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xa.subVectors(t,this.center);let e=xa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xa.copy(t.center).add(ru)),this.expandByPoint(xa.copy(t.center).sub(ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mm=0,As=new tn,ou=new ci,To=new C,ys=new Ms,_a=new Ms,Vi=new C,Zn=class i extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kp(t)?Oa:Fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new hn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return As.makeRotationFromQuaternion(t),this.applyMatrix4(As),this}rotateX(t){return As.makeRotationX(t),this.applyMatrix4(As),this}rotateY(t){return As.makeRotationY(t),this.applyMatrix4(As),this}rotateZ(t){return As.makeRotationZ(t),this.applyMatrix4(As),this}translate(t,e,n){return As.makeTranslation(t,e,n),this.applyMatrix4(As),this}scale(t,e,n){return As.makeScale(t,e,n),this.applyMatrix4(As),this}lookAt(t){return ou.lookAt(t),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ys.setFromBufferAttribute(r),this.morphTargetsRelative?(Vi.addVectors(this.boundingBox.min,ys.min),this.boundingBox.expandByPoint(Vi),Vi.addVectors(this.boundingBox.max,ys.max),this.boundingBox.expandByPoint(Vi)):(this.boundingBox.expandByPoint(ys.min),this.boundingBox.expandByPoint(ys.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(ys.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(Vi.addVectors(ys.min,_a.min),ys.expandByPoint(Vi),Vi.addVectors(ys.max,_a.max),ys.expandByPoint(Vi)):(ys.expandByPoint(_a.min),ys.expandByPoint(_a.max))}ys.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Vi.fromBufferAttribute(a,l),c&&(To.fromBufferAttribute(t,l),Vi.add(To)),s=Math.max(s,n.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ps(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new C,c[F]=new C;let h=new C,p=new C,u=new C,d=new ne,x=new ne,y=new ne,f=new C,m=new C;function M(F,w,B){l[F]=l[w]=l[B]=1,h.fromBufferAttribute(n,F),p.fromBufferAttribute(n,w),u.fromBufferAttribute(n,B),d.fromBufferAttribute(r,F),x.fromBufferAttribute(r,w),y.fromBufferAttribute(r,B),p.sub(h),u.sub(h),x.sub(d),y.sub(d);let k=1/(x.x*y.y-y.x*x.y);isFinite(k)&&(f.copy(p).multiplyScalar(y.y).addScaledVector(u,-x.y).multiplyScalar(k),m.copy(u).multiplyScalar(x.x).addScaledVector(p,-y.x).multiplyScalar(k),a[F].add(f),a[w].add(f),a[B].add(f),c[F].add(m),c[w].add(m),c[B].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,w=T.length;F<w;++F){let B=T[F],k=B.start,Q=B.count;for(let U=k,et=k+Q;U<et;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new C,R=new C,P=new C,g=new C;function v(F){P.fromBufferAttribute(s,F),g.copy(P);let w=a[F];_.copy(w),_.sub(P.multiplyScalar(P.dot(w))).normalize(),R.crossVectors(g,w);let k=R.dot(c[F])<0?-1:1;o.setXYZW(F,_.x,_.y,_.z,k)}for(let F=0,w=n.count;F<w;++F)l[F]&&v(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ps(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,p=new C;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),y=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,f),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,f),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vi.fromBufferAttribute(t,e),Vi.normalize(),t.setXYZ(e,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,p=a.normalized,u=new l.constructor(c.length*h),d=0,x=0;for(let y=0,f=c.length;y<f;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let m=0;m<h;m++)u[x++]=l[d++]}return new ps(u,h,p)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let d=l[p];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ba=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gu,this.updateRanges=[],this.version=0,this.uuid=qr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=qr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var rs=new C,Ho=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Eh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.applyMatrix4(t),this.setXYZ(e,rs.x,rs.y,rs.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.applyNormalMatrix(t),this.setXYZ(e,rs.x,rs.y,rs.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.transformDirection(t),this.setXYZ(e,rs.x,rs.y,rs.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ps(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qu(t,this.data.array)}},au=new C,gm=new C,xm=new hn,as=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=au.subVectors(n,e).cross(gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xm.getNormalMatrix(t),s=this.coplanarPoint(au).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_m=0,Ps=class extends Ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=ea,this.side=Hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Ru,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new as().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},no=class extends Ps{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ao,va=new C,Co=new C,Ro=new C,Po=new ne,ya=new ne,Bf=new tn,Bl=new C,Ma=new C,zl=new C,Od=new ne,lu=new ne,Bd=new ne,Wo=class extends ci{constructor(t=new no){if(super(),this.isSprite=!0,this.type="Sprite",Ao===void 0){Ao=new Zn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ba(e,5);Ao.setIndex([0,1,2,0,2,3]),Ao.setAttribute("position",new Ho(n,3,0,!1)),Ao.setAttribute("uv",new Ho(n,2,3,!1))}this.geometry=Ao,this.material=t,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Co.setFromMatrixScale(this.matrixWorld),Bf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Co.multiplyScalar(-Ro.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;kl(Bl.set(-.5,-.5,0),Ro,o,Co,s,r),kl(Ma.set(.5,-.5,0),Ro,o,Co,s,r),kl(zl.set(.5,.5,0),Ro,o,Co,s,r),Od.set(0,0),lu.set(1,0),Bd.set(1,1);let a=t.ray.intersectTriangle(Bl,Ma,zl,!1,va);if(a===null&&(kl(Ma.set(-.5,.5,0),Ro,o,Co,s,r),lu.set(0,1),a=t.ray.intersectTriangle(Bl,zl,Ma,!1,va),a===null))return;let c=t.ray.origin.distanceTo(va);c<t.near||c>t.far||e.push({distance:c,point:va.clone(),uv:_r.getInterpolation(va,Bl,Ma,zl,Od,lu,Bd,new ne),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function kl(i,t,e,n,s,r){Po.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ya.x=r*Po.x-s*Po.y,ya.y=s*Po.x+r*Po.y):ya.copy(Po),i.copy(t),i.x+=ya.x,i.y+=ya.y,i.applyMatrix4(Bf)}var xr=new C,cu=new C,Gl=new C,Vl=new C,Ur=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xr.copy(this.origin).addScaledVector(this.direction,e),xr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cu.copy(t).add(e).multiplyScalar(.5),Gl.copy(e).sub(t).normalize(),Vl.copy(this.origin).sub(cu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Gl),a=Vl.dot(this.direction),c=-Vl.dot(Gl),l=Vl.lengthSq(),h=Math.abs(1-o*o),p,u,d,x;if(h>0)if(p=o*c-a,u=o*a-c,x=r*h,p>=0)if(u>=-x)if(u<=x){let y=1/h;p*=y,u*=y,d=p*(p+o*u+2*a)+u*(o*p+u+2*c)+l}else u=r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;else u<=-x?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l):u<=x?(p=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+u*(u+2*c)+l);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(cu).addScaledVector(Gl,u),d}intersectSphere(t,e){if(t.radius<0)return null;xr.subVectors(t.center,this.origin);let n=xr.dot(this.direction),s=xr.dot(xr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-u.z)*p,c=(t.max.z-u.z)*p):(a=(t.max.z-u.z)*p,c=(t.min.z-u.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,p=t.x-o.x,u=t.y-o.y,d=t.z-o.z,x=e.x-o.x,y=e.y-o.y,f=e.z-o.z,m=n.x-o.x,M=n.y-o.y,T=n.z-o.z,_=Math.abs(c),R=Math.abs(l),P=Math.abs(h),g,v,F,w,B,k,Q,U,et,lt,V,ct;if(_>=R&&_>=P?(F=c,k=p,et=x,ct=m,c>=0?(g=l,v=h,w=u,B=d,Q=y,U=f,lt=M,V=T):(g=h,v=l,w=d,B=u,Q=f,U=y,lt=T,V=M)):R>=P?(F=l,k=u,et=y,ct=M,l>=0?(g=h,v=c,w=d,B=p,Q=f,U=x,lt=T,V=m):(g=c,v=h,w=p,B=d,Q=x,U=f,lt=m,V=T)):(F=h,k=d,et=f,ct=T,h>=0?(g=c,v=l,w=p,B=u,Q=x,U=y,lt=m,V=M):(g=l,v=c,w=u,B=p,Q=y,U=x,lt=M,V=m)),F===0)return null;let q=g/F,j=v/F,it=1/F,Mt=w-q*k,Qt=B-j*k,tt=Q-q*et,rt=U-j*et,Wt=lt-q*ct,ae=V-j*ct,St=Wt*rt-ae*tt,xe=Mt*ae-Qt*Wt,He=tt*Qt-rt*Mt;if(s){if(St<0||xe<0||He<0)return null}else if((St<0||xe<0||He<0)&&(St>0||xe>0||He>0))return null;let de=St+xe+He;if(de===0)return null;let We=it*(St*k+xe*et+He*ct);return(de>0?We<0:We>0)?null:this.at(We/de,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qi=class extends Ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zd=new tn,to=new Ur,Hl=new ir,kd=new C,Wl=new C,Xl=new C,ql=new C,hu=new C,Yl=new C,Gd=new C,Zl=new C,ze=class extends ci{constructor(t=new Zn,e=new Qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Yl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],p=r[c];h!==0&&(hu.fromBufferAttribute(p,t),o?Yl.addScaledVector(hu,h):Yl.addScaledVector(hu.sub(e),h))}e.add(Yl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(r),to.copy(t.ray).recast(t.near),!(Hl.containsPoint(to.origin)===!1&&(to.intersectSphere(Hl,kd)===null||to.origin.distanceToSquared(kd)>(t.far-t.near)**2))&&(zd.copy(r).invert(),to.copy(t.ray).applyMatrix4(zd),!(n.boundingBox!==null&&to.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,to)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let f=u[x],m=o[f.materialIndex],M=Math.max(f.start,d.start),T=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let _=M,R=T;_<R;_+=3){let P=a.getX(_),g=a.getX(_+1),v=a.getX(_+2);s=Kl(this,m,t,n,l,h,p,P,g,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let f=x,m=y;f<m;f+=3){let M=a.getX(f),T=a.getX(f+1),_=a.getX(f+2);s=Kl(this,o,t,n,l,h,p,M,T,_),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let f=u[x],m=o[f.materialIndex],M=Math.max(f.start,d.start),T=Math.min(c.count,Math.min(f.start+f.count,d.start+d.count));for(let _=M,R=T;_<R;_+=3){let P=_,g=_+1,v=_+2;s=Kl(this,m,t,n,l,h,p,P,g,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let f=x,m=y;f<m;f+=3){let M=f,T=f+1,_=f+2;s=Kl(this,o,t,n,l,h,p,M,T,_),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function vm(i,t,e,n,s,r,o,a){let c;if(t.side===Yi?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Hr,a),c===null)return null;Zl.copy(a),Zl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zl);return l<e.near||l>e.far?null:{distance:l,point:Zl.clone(),object:i}}function Kl(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Wl),i.getVertexPosition(c,Xl),i.getVertexPosition(l,ql);let h=vm(i,t,e,n,Wl,Xl,ql,Gd);if(h){let p=new C;_r.getBarycoord(Gd,Wl,Xl,ql,p),s&&(h.uv=_r.getInterpolatedAttribute(s,a,c,l,p,new ne)),r&&(h.uv1=_r.getInterpolatedAttribute(r,a,c,l,p,new ne)),o&&(h.normal=_r.getInterpolatedAttribute(o,a,c,l,p,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new C,materialIndex:0};_r.getNormal(Wl,Xl,ql,u.normal),h.face=u,h.barycoord=p}return h}var Mr=class extends cs{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ti,h=Ti,p,u){super(null,o,a,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xo=class extends ps{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Io=new tn,Vd=new tn,Jl=[],Hd=new Ms,ym=new tn,Sa=new ze,ba=new ir,Di=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ym)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Io),Hd.copy(t.boundingBox).applyMatrix4(Io),this.boundingBox.union(Hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Io),ba.copy(t.boundingSphere).applyMatrix4(Io),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),t.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Io),Vd.multiplyMatrices(n,Io),Sa.matrixWorld=Vd,Sa.raycast(t,Jl);for(let o=0,a=Jl.length;o<a;o++){let c=Jl[o];c.instanceId=r,c.object=this,e.push(c)}Jl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(s*this.count),s,this.count,Xc,Ds));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},eo=new ir,Mm=new ne(.5,.5),$l=new C,Fr=class{constructor(t=new as,e=new as,n=new as,s=new as,r=new as,o=new as){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cs,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],p=r[5],u=r[6],d=r[7],x=r[8],y=r[9],f=r[10],m=r[11],M=r[12],T=r[13],_=r[14],R=r[15];if(s[0].setComponents(l-o,d-h,m-x,R-M).normalize(),s[1].setComponents(l+o,d+h,m+x,R+M).normalize(),s[2].setComponents(l+a,d+p,m+y,R+T).normalize(),s[3].setComponents(l-a,d-p,m-y,R-T).normalize(),n)s[4].setComponents(c,u,f,_).normalize(),s[5].setComponents(l-c,d-u,m-f,R-_).normalize();else if(s[4].setComponents(l-c,d-u,m-f,R-_).normalize(),e===Cs)s[5].setComponents(l+c,d+u,m+f,R+_).normalize();else if(e===Oo)s[5].setComponents(c,u,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),eo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),eo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(eo)}intersectsSprite(t){eo.center.set(0,0,0);let e=Mm.distanceTo(t.center);return eo.radius=.7071067811865476+e,eo.applyMatrix4(t.matrixWorld),this.intersectsSphere(eo)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($l.x=s.normal.x>0?t.max.x:t.min.x,$l.y=s.normal.y>0?t.max.y:t.min.y,$l.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($l)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wd=new tn,vc=class i{constructor(){this.coordinateSystem=Cs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fr),n[s].setFromProjectionMatrix(Wd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var qo=class extends Ps{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yc=new C,Mc=new C,Xd=new tn,wa=new Ur,jl=new ir,uu=new C,qd=new C,za=class extends ci{constructor(t=new Zn,e=new qo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)yc.fromBufferAttribute(e,s-1),Mc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=yc.distanceTo(Mc);t.setAttribute("lineDistance",new rn(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(s),jl.radius+=r,t.ray.intersectsSphere(jl)===!1)return;Xd.copy(s).invert(),wa.copy(t.ray).applyMatrix4(Xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let y=d,f=x-1;y<f;y+=l){let m=h.getX(y),M=h.getX(y+1),T=Ql(this,t,wa,c,m,M,y);T&&e.push(T)}if(this.isLineLoop){let y=h.getX(x-1),f=h.getX(d),m=Ql(this,t,wa,c,y,f,x-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=d,f=x-1;y<f;y+=l){let m=Ql(this,t,wa,c,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=Ql(this,t,wa,c,x-1,d,x-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ql(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(yc.fromBufferAttribute(a,s),Mc.fromBufferAttribute(a,r),e.distanceSqToSegment(yc,Mc,uu,qd)>n)return;uu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(uu);if(!(l<t.near||l>t.far))return{distance:l,point:qd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Sr=class extends Ps{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yd=new tn,yu=new Ur,tc=new ir,ec=new C,Or=class extends ci{constructor(t=new Zn,e=new Sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;Yd.copy(s).invert(),yu.copy(t.ray).applyMatrix4(Yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,p=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=u,y=d;x<y;x++){let f=l.getX(x);ec.fromBufferAttribute(p,f),Zd(ec,f,c,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let x=u,y=d;x<y;x++)ec.fromBufferAttribute(p,x),Zd(ec,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zd(i,t,e,n,s,r,o){let a=yu.distanceSqToPoint(i);if(a<e){let c=new C;yu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ka=class extends cs{constructor(t=[],e=lo,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},br=class extends cs{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zs=class extends cs{constructor(t,e,n=Ks,s,r,o,a=Ti,c=Ti,l,h=yr,p=1){if(h!==yr&&h!==Js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ko(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ga=class extends Zs{constructor(t,e=Ks,n=lo,s,r,o=Ti,a=Ti,c,l=yr){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends cs{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Le=class i extends Zn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],u=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(h,3)),this.setAttribute("uv",new rn(p,2));function x(y,f,m,M,T,_,R,P,g,v,F){let w=_/g,B=R/v,k=_/2,Q=R/2,U=P/2,et=g+1,lt=v+1,V=0,ct=0,q=new C;for(let j=0;j<lt;j++){let it=j*B-Q;for(let Mt=0;Mt<et;Mt++){let Qt=Mt*w-k;q[y]=Qt*M,q[f]=it*T,q[m]=U,l.push(q.x,q.y,q.z),q[y]=0,q[f]=0,q[m]=P>0?1:-1,h.push(q.x,q.y,q.z),p.push(Mt/g),p.push(1-j/v),V+=1}}for(let j=0;j<v;j++)for(let it=0;it<g;it++){let Mt=u+it+et*j,Qt=u+it+et*(j+1),tt=u+(it+1)+et*(j+1),rt=u+(it+1)+et*j;c.push(Mt,Qt,rt),c.push(Qt,tt,rt),ct+=6}a.addGroup(d,ct,F),d+=ct,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Yo=class i extends Zn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,p=Math.PI/2*t,u=e,d=2*p+u,x=n*2+r,y=s+1,f=new C,m=new C;for(let M=0;M<=x;M++){let T=0,_=0,R=0,P=0;if(M<=n){let F=M/n,w=F*Math.PI/2;_=-h-t*Math.cos(w),R=t*Math.sin(w),P=-t*Math.cos(w),T=F*p}else if(M<=n+r){let F=(M-n)/r;_=-h+F*e,R=t,P=0,T=p+F*u}else{let F=(M-n-r)/n,w=F*Math.PI/2;_=h+t*Math.sin(w),R=t*Math.cos(w),P=t*Math.sin(w),T=p+u+F*p}let g=Math.max(0,Math.min(1,T/d)),v=0;M===0?v=.5/s:M===x&&(v=-.5/s);for(let F=0;F<=s;F++){let w=F/s,B=w*Math.PI*2,k=Math.sin(B),Q=Math.cos(B);m.x=-R*Q,m.y=_,m.z=R*k,a.push(m.x,m.y,m.z),f.set(-R*Q,P,R*k),f.normalize(),c.push(f.x,f.y,f.z),l.push(w+v,g)}if(M>0){let F=(M-1)*y;for(let w=0;w<s;w++){let B=F+w,k=F+w+1,Q=M*y+w,U=M*y+w+1;o.push(B,k,Q),o.push(k,U,Q)}}}this.setIndex(o),this.setAttribute("position",new rn(a,3)),this.setAttribute("normal",new rn(c,3)),this.setAttribute("uv",new rn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ha=class i extends Zn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new C,h=new ne;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let d=n+p/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new rn(o,3)),this.setAttribute("normal",new rn(a,3)),this.setAttribute("uv",new rn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zn=class i extends Zn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],d=[],x=0,y=[],f=n/2,m=0;M(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new rn(p,3)),this.setAttribute("normal",new rn(u,3)),this.setAttribute("uv",new rn(d,2));function M(){let _=new C,R=new C,P=0,g=(e-t)/n;for(let v=0;v<=r;v++){let F=[],w=v/r,B=w*(e-t)+t;for(let k=0;k<=s;k++){let Q=k/s,U=Q*c+a,et=Math.sin(U),lt=Math.cos(U);R.x=B*et,R.y=-w*n+f,R.z=B*lt,p.push(R.x,R.y,R.z),_.set(et,g,lt).normalize(),u.push(_.x,_.y,_.z),d.push(Q,1-w),F.push(x++)}y.push(F)}for(let v=0;v<s;v++)for(let F=0;F<r;F++){let w=y[F][v],B=y[F+1][v],k=y[F+1][v+1],Q=y[F][v+1];(t>0||F!==0)&&(h.push(w,B,Q),P+=3),(e>0||F!==r-1)&&(h.push(B,k,Q),P+=3)}l.addGroup(m,P,0),m+=P}function T(_){let R=x,P=new ne,g=new C,v=0,F=_===!0?t:e,w=_===!0?1:-1;for(let k=1;k<=s;k++)p.push(0,f*w,0),u.push(0,w,0),d.push(.5,.5),x++;let B=x;for(let k=0;k<=s;k++){let U=k/s*c+a,et=Math.cos(U),lt=Math.sin(U);g.x=F*lt,g.y=f*w,g.z=F*et,p.push(g.x,g.y,g.z),u.push(0,w,0),P.x=et*.5+.5,P.y=lt*.5*w+.5,d.push(P.x,P.y),x++}for(let k=0;k<s;k++){let Q=R+k,U=B+k;_===!0?h.push(U,U+1,Q):h.push(U+1,U,Q),v+=3}l.addGroup(m,v,_===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},io=class i extends zn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sc=class i extends Zn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new rn(r,3)),this.setAttribute("normal",new rn(r.slice(),3)),this.setAttribute("uv",new rn(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new C,_=new C,R=new C;for(let P=0;P<e.length;P+=3)d(e[P+0],T),d(e[P+1],_),d(e[P+2],R),c(T,_,R,M)}function c(M,T,_,R){let P=R+1,g=[];for(let v=0;v<=P;v++){g[v]=[];let F=M.clone().lerp(_,v/P),w=T.clone().lerp(_,v/P),B=P-v;for(let k=0;k<=B;k++)k===0&&v===P?g[v][k]=F:g[v][k]=F.clone().lerp(w,k/B)}for(let v=0;v<P;v++)for(let F=0;F<2*(P-v)-1;F++){let w=Math.floor(F/2);F%2===0?(u(g[v][w+1]),u(g[v+1][w]),u(g[v][w])):(u(g[v][w+1]),u(g[v+1][w+1]),u(g[v+1][w]))}}function l(M){let T=new C;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(M),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function h(){let M=new C;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let _=f(M)/2/Math.PI+.5,R=m(M)/Math.PI+.5;o.push(_,1-R)}x(),p()}function p(){for(let M=0;M<o.length;M+=6){let T=o[M+0],_=o[M+2],R=o[M+4],P=Math.max(T,_,R),g=Math.min(T,_,R);P>.9&&g<.1&&(T<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,T){let _=M*3;T.x=t[_+0],T.y=t[_+1],T.z=t[_+2]}function x(){let M=new C,T=new C,_=new C,R=new C,P=new ne,g=new ne,v=new ne;for(let F=0,w=0;F<r.length;F+=9,w+=6){M.set(r[F+0],r[F+1],r[F+2]),T.set(r[F+3],r[F+4],r[F+5]),_.set(r[F+6],r[F+7],r[F+8]),P.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),v.set(o[w+4],o[w+5]),R.copy(M).add(T).add(_).divideScalar(3);let B=f(R);y(P,w+0,M,B),y(g,w+2,T,B),y(v,w+4,_,B)}}function y(M,T,_,R){R<0&&M.x===1&&(o[T]=M.x-1),_.x===0&&_.z===0&&(o[T]=R/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var bc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ne:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,s=[],r=[],o=[],a=new C,c=new tn;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(bn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(bn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Yu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,p){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+p)+(c-a)/p;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Kd=new C,Jd=new C,du=new Yu,fu=new Yu,pu=new Yu,Zo=class extends bc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Jd.subVectors(s[0],s[1]).add(s[0]),l=Jd);let p=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(p),d),y=Math.pow(p.distanceToSquared(u),d),f=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),x<1e-4&&(x=y),f<1e-4&&(f=y),du.initNonuniformCatmullRom(l.x,p.x,u.x,h.x,x,y,f),fu.initNonuniformCatmullRom(l.y,p.y,u.y,h.y,x,y,f),pu.initNonuniformCatmullRom(l.z,p.z,u.z,h.z,x,y,f)}else this.curveType==="catmullrom"&&(du.initCatmullRom(l.x,p.x,u.x,h.x,this.tension),fu.initCatmullRom(l.y,p.y,u.y,h.y,this.tension),pu.initCatmullRom(l.z,p.z,u.z,h.z,this.tension));return n.set(du.calc(c),fu.calc(c),pu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Ko=class i extends Sc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Hi=class i extends Zn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,u=e/c,d=[],x=[],y=[],f=[];for(let m=0;m<h;m++){let M=m*u-o;for(let T=0;T<l;T++){let _=T*p-r;x.push(_,-M,0),y.push(0,0,1),f.push(T/a),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let T=M+l*m,_=M+l*(m+1),R=M+1+l*(m+1),P=M+1+l*m;d.push(T,_,P),d.push(_,R,P)}this.setIndex(d),this.setAttribute("position",new rn(x,3)),this.setAttribute("normal",new rn(y,3)),this.setAttribute("uv",new rn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ts=class i extends Zn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new C,u=new C,d=[],x=[],y=[],f=[];for(let m=0;m<=n;m++){let M=[],T=m/n,_=o+T*a,R=t*Math.cos(_),P=Math.sqrt(t*t-R*R),g=0;m===0&&o===0?g=.5/e:m===n&&c===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let F=v/e,w=s+F*r;p.x=-P*Math.cos(w),p.y=R,p.z=P*Math.sin(w),x.push(p.x,p.y,p.z),u.copy(p).normalize(),y.push(u.x,u.y,u.z),f.push(F+g,1-T),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let T=h[m][M+1],_=h[m][M],R=h[m+1][M],P=h[m+1][M+1];(m!==0||o>0)&&d.push(T,_,P),(m!==n-1||c<Math.PI)&&d.push(_,R,P)}this.setIndex(d),this.setAttribute("position",new rn(x,3)),this.setAttribute("normal",new rn(y,3)),this.setAttribute("uv",new rn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function co(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($d(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($d(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ns(i){let t={};for(let e=0;e<i.length;e++){let n=co(i[e]);for(let s in n)t[s]=n[s]}return t}function $d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var hs={clone:co,merge:ns},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends Ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=co(t.uniforms),this.uniformsGroups=Sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xi().fromArray(s.value);break;case"m3":this.uniforms[n].value=new hn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jo=class extends hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vt=class extends Ps{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Wa=class extends Ps{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var wc=class extends Ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ec=class extends Ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Do(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Br=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends Br{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:r=t,a=2*e-n;break;case vu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _u:o=t,c=2*n-e;break;case vu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),y=x*x,f=y*x,m=-u*f+2*u*y-u*x,M=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*x+1,T=(-1-d)*f+(1.5+d)*y+.5*x,_=d*f-d*y;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+M*o[l+R]+T*o[c+R]+_*o[p+R];return r}},Ac=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*p+o[c+u]*h;return r}},Cc=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rc=class extends Br{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-e)/(s-e),y=1-x;for(let f=0;f!==a;++f)r[f]=o[l+f]*y+o[c+f]*x;return r}let u=a*2,d=t-1;for(let x=0;x!==a;++x){let y=o[l+x],f=o[c+x],m=d*u+x*2,M=p[m],T=p[m+1],_=t*u+x*2,R=h[_],P=h[_+1],g=Tm(n,e,M,R,s);r[x]=zf(g,y,T,P,f)}return r}};function zf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Em(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Tm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=zf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Em(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ss=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Do(e,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Do(t.times,Array),values:Do(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),nc(t.settings)&&(n.settings={inTangents:Do(t.settings.inTangents,Array),outTangents:Do(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break;case gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;nc(this.settings)&&(jd(this.settings.inTangents,t),jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;nc(this.settings)&&(Qd(this.settings.inTangents,t),Qd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Qe("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Gp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,u=p-n,d=p+n;for(let x=0;x!==n;++x){let y=e[p+x];if(y!==e[u+x]||y!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,nc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ss.prototype.ValueTypeName="";Ss.prototype.TimeBufferType=Float32Array;Ss.prototype.ValueBufferType=Float32Array;Ss.prototype.DefaultInterpolation=mc;var zr=class extends Ss{constructor(t,e,n){super(t,e,n)}};zr.prototype.ValueTypeName="bool";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=Ca;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}};Pc.prototype.ValueTypeName="color";var Ic=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}};Ic.prototype.ValueTypeName="number";var Dc=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ai.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xa=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends Ss{constructor(t,e,n){super(t,e,n)}};kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Ca;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}};Lc.prototype.ValueTypeName="vector";var Nc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let d=l[p],x=l[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kf=new Nc,Uc=class{constructor(t){this.manager=t!==void 0?t:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var $o=class extends ci{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qa=class extends $o{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mu=new tn,tf=new C,ef=new C,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=es,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new xi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(tf),ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(mu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Oo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ic=new C,sc=new Ai,er=new C,Za=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Cs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ic,sc,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,er.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ic,sc,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,er.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Nr=new C,nf=new ne,sf=new ne,$i=class extends Za{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nr.x,Nr.y).multiplyScalar(-t/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nr.x,Nr.y).multiplyScalar(-t/Nr.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Mu=class extends Ya{constructor(){super(new $i(90,1,.5,500)),this.isPointLightShadow=!0}},jo=class extends $o{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},so=class extends Za{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Su=class extends Ya{constructor(){super(new so(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ka=class extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new Su}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Lo=-90,No=1,Qo=class extends ci{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $i(Lo,No,t,e);s.layers=this.layers,this.add(s);let r=new $i(Lo,No,t,e);r.layers=this.layers,this.add(r);let o=new $i(Lo,No,t,e);o.layers=this.layers,this.add(o);let a=new $i(Lo,No,t,e);a.layers=this.layers,this.add(a);let c=new $i(Lo,No,t,e);c.layers=this.layers,this.add(c);let l=new $i(Lo,No,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Cs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Fc=class extends $i{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ja=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Am.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Am(){this._document.hidden===!1&&this.reset()}var Ku="\\[\\]\\.:\\/",Cm=new RegExp("["+Ku+"]","g"),Ju="[^"+Ku+"]",Rm="[^"+Ku.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",Ju),Im=/(WCOD+)?/.source.replace("WCOD",Rm),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),Lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),Nm=new RegExp("^"+Pm+Im+Dm+Lm+"$"),Um=["material","materials","bones","map"],bu=class{constructor(t,e,n){let s=n||fi.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fi=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(t){let e=Nm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fi.Composite=bu;fi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fi.prototype.GetterByBindingType=[fi.prototype._getValue_direct,fi.prototype._getValue_array,fi.prototype._getValue_arrayElement,fi.prototype._getValue_toArray];fi.prototype.SetterByBindingTypeAndVersioning=[[fi.prototype._setValue_direct,fi.prototype._setValue_direct_setNeedsUpdate,fi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_array,fi.prototype._setValue_array_setNeedsUpdate,fi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_arrayElement,fi.prototype._setValue_arrayElement_setNeedsUpdate,fi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_fromArray,fi.prototype._setValue_fromArray_setNeedsUpdate,fi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kv=new Float32Array(1);var wr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=bn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(bn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var nd=class nd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nd.prototype.isMatrix2=!0;var wu=nd;var $a=class extends Ys{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function $u(i,t,e,n){let s=Fm(n);switch(e){case Fu:return i*t;case Xc:return i*t/s.components*s.byteLength;case qc:return i*t/s.components*s.byteLength;case Xr:return i*t*2/s.components*s.byteLength;case Yc:return i*t*2/s.components*s.byteLength;case Ou:return i*t*3/s.components*s.byteLength;case bs:return i*t*4/s.components*s.byteLength;case Zc:return i*t*4/s.components*s.byteLength;case al:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:case jc:return Math.max(i,16)*Math.max(t,8)/4;case Kc:case $c:return Math.max(i,8)*Math.max(t,8)/2;case Qc:case th:case nh:case ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case eh:case ul:case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _h:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vh:case yh:case Mh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sh:case bh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dl:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fm(i){switch(i){case es:case Du:return{byteLength:1,components:1};case ia:case Lu:case Mi:return{byteLength:2,components:1};case Hc:case Wc:return{byteLength:2,components:4};case Ks:case Vc:case Ds:return{byteLength:4,components:1};case Nu:case Uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function lp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,h);else{p.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<p.length;d++){let x=p[u],y=p[d];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++u,p[u]=y)}p.length=u+1;for(let d=0,x=p.length;d<x;d++){let y=p[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,Km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,L0=`#ifdef USE_ENVMAP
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
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,z0=`uniform sampler2D dfgLUT;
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
}`,k0=`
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform float backgroundBlurriness;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
}`,Kg=`#define DISTANCE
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
}`,Jg=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define MATCAP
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
}`,ox=`#define MATCAP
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
}`,ax=`#define NORMAL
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
}`,lx=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,hx=`#define PHONG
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
}`,ux=`#define STANDARD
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
}`,dx=`#define STANDARD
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
}`,fx=`#define TOON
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
}`,px=`#define TOON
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
}`,mx=`uniform float size;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,_x=`uniform vec3 color;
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
}`,vx=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,wn={alphahash_fragment:Vm,alphahash_pars_fragment:Hm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:Km,batching_pars_vertex:Jm,batching_vertex:$m,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:o0,color_fragment:a0,color_pars_fragment:l0,color_pars_vertex:c0,color_vertex:h0,common:u0,defaultnormal_vertex:d0,displacementmap_pars_vertex:f0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:x0,colorspace_pars_fragment:_0,envmap_fragment:v0,envmap_common_pars_fragment:y0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:L0,envmap_vertex:b0,fog_vertex:w0,fog_pars_vertex:E0,fog_fragment:T0,fog_pars_fragment:A0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:R0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:I0,lights_pars_begin:D0,lights_toon_fragment:N0,lights_toon_pars_fragment:U0,lights_phong_fragment:F0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:z0,lights_fragment_begin:k0,lights_fragment_maps:G0,lights_fragment_end:V0,lightprobes_pars_fragment:H0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:Y0,map_fragment:Z0,map_pars_fragment:K0,map_particle_fragment:J0,map_particle_pars_fragment:$0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:og,normal_pars_fragment:ag,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:fg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:xg,project_vertex:_g,dithering_fragment:vg,dithering_pars_fragment:yg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:wg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Tg,skinbase_vertex:Ag,skinning_pars_vertex:Cg,skinning_vertex:Rg,skinnormal_vertex:Pg,specularmap_fragment:Ig,specularmap_pars_fragment:Dg,tonemapping_fragment:Lg,tonemapping_pars_fragment:Ng,transmission_fragment:Ug,transmission_pars_fragment:Fg,uv_pars_fragment:Og,uv_pars_vertex:Bg,uv_vertex:zg,worldpos_vertex:kg,background_vert:Gg,background_frag:Vg,backgroundCube_vert:Hg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:qg,depth_vert:Yg,depth_frag:Zg,distance_vert:Kg,distance_frag:Jg,equirect_vert:$g,equirect_frag:jg,linedashed_vert:Qg,linedashed_frag:tx,meshbasic_vert:ex,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:sx,meshmatcap_vert:rx,meshmatcap_frag:ox,meshnormal_vert:ax,meshnormal_frag:lx,meshphong_vert:cx,meshphong_frag:hx,meshphysical_vert:ux,meshphysical_frag:dx,meshtoon_vert:fx,meshtoon_frag:px,points_vert:mx,points_frag:gx,shadow_vert:xx,shadow_frag:_x,sprite_vert:vx,sprite_frag:yx},ce={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new hn},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new hn}},envmap:{envMap:{value:null},envMapRotation:{value:new hn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new hn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new hn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new hn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new hn},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new hn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new hn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new hn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new hn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0},uvTransform:{value:new hn}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new hn},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0}}},or={basic:{uniforms:ns([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:wn.meshbasic_vert,fragmentShader:wn.meshbasic_frag},lambert:{uniforms:ns([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:wn.meshlambert_vert,fragmentShader:wn.meshlambert_frag},phong:{uniforms:ns([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wn.meshphong_vert,fragmentShader:wn.meshphong_frag},standard:{uniforms:ns([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wn.meshphysical_vert,fragmentShader:wn.meshphysical_frag},toon:{uniforms:ns([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Bt(0)}}]),vertexShader:wn.meshtoon_vert,fragmentShader:wn.meshtoon_frag},matcap:{uniforms:ns([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:wn.meshmatcap_vert,fragmentShader:wn.meshmatcap_frag},points:{uniforms:ns([ce.points,ce.fog]),vertexShader:wn.points_vert,fragmentShader:wn.points_frag},dashed:{uniforms:ns([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wn.linedashed_vert,fragmentShader:wn.linedashed_frag},depth:{uniforms:ns([ce.common,ce.displacementmap]),vertexShader:wn.depth_vert,fragmentShader:wn.depth_frag},normal:{uniforms:ns([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:wn.meshnormal_vert,fragmentShader:wn.meshnormal_frag},sprite:{uniforms:ns([ce.sprite,ce.fog]),vertexShader:wn.sprite_vert,fragmentShader:wn.sprite_frag},background:{uniforms:{uvTransform:{value:new hn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wn.background_vert,fragmentShader:wn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new hn}},vertexShader:wn.backgroundCube_vert,fragmentShader:wn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wn.cube_vert,fragmentShader:wn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wn.equirect_vert,fragmentShader:wn.equirect_frag},distance:{uniforms:ns([ce.common,ce.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wn.distance_vert,fragmentShader:wn.distance_frag},shadow:{uniforms:ns([ce.lights,ce.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:wn.shadow_vert,fragmentShader:wn.shadow_frag}};or.physical={uniforms:ns([or.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new hn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new hn},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new hn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new hn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new hn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new hn},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new hn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new hn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new hn},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new hn},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new hn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new hn},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new hn}}]),vertexShader:wn.meshphysical_vert,fragmentShader:wn.meshphysical_frag};var Th={r:0,b:0,g:0},Mx=new tn,cp=new hn;cp.set(-1,0,0,0,1,0,0,0,1);function Sx(i,t,e,n,s,r){let o=new Bt(0),a=s===!0?0:1,c,l,h=null,p=0,u=null;function d(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let _=M.backgroundBlurriness>0;T=t.get(T,_)}return T}function x(M){let T=!1,_=d(M);_===null?f(o,a):_&&_.isColor&&(f(_,1),T=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,T){let _=d(T);_&&_.isCubeTexture?(l===void 0&&(l=new ze(new Le(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:co(or.backgroundCube.uniforms),vertexShader:or.backgroundCube.vertexShader,fragmentShader:or.backgroundCube.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,P,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cp),l.material.toneMapped=Cn.getTransfer(_.colorSpace)!==qn,(h!==_||p!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,p=_.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ze(new Hi(2,2),new hi({name:"BackgroundMaterial",uniforms:co(or.background.uniforms),vertexShader:or.background.vertexShader,fragmentShader:or.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(_.colorSpace)!==qn,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||p!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,p=_.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,T){M.getRGB(Th,Zu(i)),e.buffers.color.setClear(Th.r,Th.g,Th.b,T,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),a=T,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,f(o,a)},render:x,addToRenderList:y,dispose:m}}function bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(B,k,Q,U,et){let lt=!1,V=p(B,U,Q,k);r!==V&&(r=V,l(r.object)),lt=d(B,U,Q,et),lt&&x(B,U,Q,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(lt||o)&&(o=!1,_(B,k,Q,U),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function p(B,k,Q,U){let et=U.wireframe===!0,lt=n[k.id];lt===void 0&&(lt={},n[k.id]=lt);let V=B.isInstancedMesh===!0?B.id:0,ct=lt[V];ct===void 0&&(ct={},lt[V]=ct);let q=ct[Q.id];q===void 0&&(q={},ct[Q.id]=q);let j=q[et];return j===void 0&&(j=u(c()),q[et]=j),j}function u(B){let k=[],Q=[],U=[];for(let et=0;et<e;et++)k[et]=0,Q[et]=0,U[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:Q,attributeDivisors:U,object:B,attributes:{},index:null}}function d(B,k,Q,U){let et=r.attributes,lt=k.attributes,V=0,ct=Q.getAttributes();for(let q in ct)if(ct[q].location>=0){let it=et[q],Mt=lt[q];if(Mt===void 0&&(q==="instanceMatrix"&&B.instanceMatrix&&(Mt=B.instanceMatrix),q==="instanceColor"&&B.instanceColor&&(Mt=B.instanceColor)),it===void 0||it.attribute!==Mt||Mt&&it.data!==Mt.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function x(B,k,Q,U){let et={},lt=k.attributes,V=0,ct=Q.getAttributes();for(let q in ct)if(ct[q].location>=0){let it=lt[q];it===void 0&&(q==="instanceMatrix"&&B.instanceMatrix&&(it=B.instanceMatrix),q==="instanceColor"&&B.instanceColor&&(it=B.instanceColor));let Mt={};Mt.attribute=it,it&&it.data&&(Mt.data=it.data),et[q]=Mt,V++}r.attributes=et,r.attributesNum=V,r.index=U}function y(){let B=r.newAttributes;for(let k=0,Q=B.length;k<Q;k++)B[k]=0}function f(B){m(B,0)}function m(B,k){let Q=r.newAttributes,U=r.enabledAttributes,et=r.attributeDivisors;Q[B]=1,U[B]===0&&(i.enableVertexAttribArray(B),U[B]=1),et[B]!==k&&(i.vertexAttribDivisor(B,k),et[B]=k)}function M(){let B=r.newAttributes,k=r.enabledAttributes;for(let Q=0,U=k.length;Q<U;Q++)k[Q]!==B[Q]&&(i.disableVertexAttribArray(Q),k[Q]=0)}function T(B,k,Q,U,et,lt,V){V===!0?i.vertexAttribIPointer(B,k,Q,et,lt):i.vertexAttribPointer(B,k,Q,U,et,lt)}function _(B,k,Q,U){y();let et=U.attributes,lt=Q.getAttributes(),V=k.defaultAttributeValues;for(let ct in lt){let q=lt[ct];if(q.location>=0){let j=et[ct];if(j===void 0&&(ct==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),ct==="instanceColor"&&B.instanceColor&&(j=B.instanceColor)),j!==void 0){let it=j.normalized,Mt=j.itemSize,Qt=t.get(j);if(Qt===void 0)continue;let tt=Qt.buffer,rt=Qt.type,Wt=Qt.bytesPerElement,ae=rt===i.INT||rt===i.UNSIGNED_INT||j.gpuType===Vc;if(j.isInterleavedBufferAttribute){let St=j.data,xe=St.isInterleavedBuffer===!0?St.stride:St.itemSize,He=j.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)m(q.location+de,St.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let de=0;de<q.locationSize;de++)f(q.location+de);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let de=0;de<q.locationSize;de++)T(q.location+de,Mt/q.locationSize,rt,it,xe*Wt,(He+Mt/q.locationSize*de)*Wt,ae)}else{if(j.isInstancedBufferAttribute){for(let St=0;St<q.locationSize;St++)m(q.location+St,j.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let St=0;St<q.locationSize;St++)f(q.location+St);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let St=0;St<q.locationSize;St++)T(q.location+St,Mt/q.locationSize,rt,it,Mt*Wt,Mt/q.locationSize*St*Wt,ae)}}else if(V!==void 0){let it=V[ct];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(q.location,it);break;case 3:i.vertexAttrib3fv(q.location,it);break;case 4:i.vertexAttrib4fv(q.location,it);break;default:i.vertexAttrib1fv(q.location,it)}}}}M()}function R(){F();for(let B in n){let k=n[B];for(let Q in k){let U=k[Q];for(let et in U){let lt=U[et];for(let V in lt)h(lt[V].object),delete lt[V];delete U[et]}}delete n[B]}}function P(B){if(n[B.id]===void 0)return;let k=n[B.id];for(let Q in k){let U=k[Q];for(let et in U){let lt=U[et];for(let V in lt)h(lt[V].object),delete lt[V];delete U[et]}}delete n[B.id]}function g(B){for(let k in n){let Q=n[k];for(let U in Q){let et=Q[U];if(et[B.id]===void 0)continue;let lt=et[B.id];for(let V in lt)h(lt[V].object),delete lt[V];delete et[B.id]}}}function v(B){for(let k in n){let Q=n[k],U=B.isInstancedMesh===!0?B.id:0,et=Q[U];if(et!==void 0){for(let lt in et){let V=et[lt];for(let ct in V)h(V[ct].object),delete V[ct];delete et[lt]}delete Q[U],Object.keys(Q).length===0&&delete n[k]}}}function F(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:P,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:f,disableUnusedAttributes:M}}function wx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ex(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==bs&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let v=g===Mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==es&&g!==Ds&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:_,maxSamples:R,samples:P}}function Tx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new as,a=new hn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,d){let x=p.clippingPlanes,y=p.clipIntersection,f=p.clipShadows,m=i.get(p);if(!s||x===null||x.length===0||r&&!f)r?h(null):l();else{let M=r?0:n,T=M*4,_=m.clippingState||null;c.value=_,_=h(x,u,T,d);for(let R=0;R!==T;++R)_[R]=e[R];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,d,x){let y=p!==null?p.length:0,f=null;if(y!==0){if(f=c.value,x!==!0||f===null){let m=d+y*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let T=0,_=d;T!==y;++T,_+=4)o.copy(p[T]).applyMatrix4(M,a),o.normal.toArray(f,_),f[_+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var xl=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Le(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yi,blending:Xi});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===Er&&(e.minFilter=ls),new Qo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Gf=256,Ax=3,Cx=20,hp=256,up=16,Rx=3,Px=new C,Ix=new Bt,ra=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qo(1,10,null),this._boxMesh=new ze(new Le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Px}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,x=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Ix));let f=new Qo(n,s,h);return f.position.copy(a),f.update(c,t),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=x,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gf,Wu(t))}_fromTexture(t,e){t.mapping===lo||t.mapping===na?this._setSize(t.image.length===0?Gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vf(t,!1,!1),n=Math.log2(t)-Ax;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===lo||t.mapping===na?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dx(),this._integrationMaterial=Lx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/up);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Rx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(hp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Nx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Vf(i,t,e){return new xl(i,{minFilter:Er,generateMipmaps:t,type:Mi,colorSpace:Ra,depthBuffer:e})}function _l(i,t,e){return new hi({name:i,uniforms:t,vertexShader:wn.cube_vert,fragmentShader:e,side:Yi,blending:Xi,depthTest:!1,depthWrite:!1})}function Dx(){return _l("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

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
	`)}function Lx(){return _l("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function Nx(){return _l("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cx}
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
	`)}function Hf(){return _l("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wf(){return _l("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ux(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===zc||d===kc)if(t.has(u)){let x=t.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new xl(x.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",l),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===zc||d===kc,y=d===lo||d===na;if(x||y){let f=e.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ra(i)),f=x?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let M=u.image;return x&&M&&M.height>0||y&&M&&c(M)?(n===null&&(n=new ra(i)),f=x?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function a(u,d){return d===zc?u.mapping=lo:d===kc&&(u.mapping=na),u}function c(u){let d=0,x=6;for(let y=0;y<x;y++)u[y]!==void 0&&d++;return d===x}function l(u){let d=u.target;d.removeEventListener("dispose",l);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Fx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ea("WebGLRenderer: "+n+" extension not supported."),s}}}function Ox(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(x){let y=x.attributes;for(let f in y)t.update(y[f],i.ARRAY_BUFFER)}function p(x){let y=x.index,f=x.attributes.position,m=0;if(f===void 0)return;let M=y!==null?y.array.length:f.array.length/3-1,T=f.count>=65535?Oa:Fa,_=new T(Math.ceil(M/3)*6,1),R=_.array;if(y!==null){let g=y.array;m=y.version;for(let v=0,F=0;v<M;v+=3){let w=g[v+0],B=g[v+1],k=g[v+2];R[F++]=w,R[F++]=B,R[F++]=B,R[F++]=k,R[F++]=k,R[F++]=w}}else{m=f.version;for(let g=0,v=0;g<M;g+=3){let F=g+0,w=g+1,B=g+2;R[v++]=F,R[v++]=w,R[v++]=w,R[v++]=B,R[v++]=B,R[v++]=F}}_.version=m;let P=r.get(x);P&&t.remove(P),r.set(x,_)}function u(x){let y=r.get(x);if(y){let f=x.index;f!==null&&y.version<f.version&&p(x)}else p(x);return r.get(x)}function d(){for(let x in s){let y=s[x].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function Bx(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*o),e.update(u,n,1)}function l(p,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,p*o,d),e.update(u,n,d))}function h(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,d);let y=0;for(let f=0;f<d;f++)y+=u[f];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function zx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kx(i,t,e){let n=new WeakMap,s=new xi;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==p){let F=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;d===!0&&(T=1),x===!0&&(T=2),y===!0&&(T=3);let _=a.attributes.position.count*T,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let P=new Float32Array(_*R*4*p),g=new La(P,_,R,p);g.type=Ds,g.needsUpdate=!0;let v=T*4;for(let w=0;w<p;w++){let B=f[w],k=m[w],Q=M[w],U=_*R*4*w;for(let et=0;et<B.count;et++){let lt=et*v;d===!0&&(s.fromBufferAttribute(B,et),P[U+lt+0]=s.x,P[U+lt+1]=s.y,P[U+lt+2]=s.z,P[U+lt+3]=0),x===!0&&(s.fromBufferAttribute(k,et),P[U+lt+4]=s.x,P[U+lt+5]=s.y,P[U+lt+6]=s.z,P[U+lt+7]=0),y===!0&&(s.fromBufferAttribute(Q,et),P[U+lt+8]=s.x,P[U+lt+9]=s.y,P[U+lt+10]=s.z,P[U+lt+11]=Q.itemSize===4?s.w:1)}}u={count:p,texture:g,size:new ne(_,R)},n.set(a,u),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Gx(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,p=l.geometry,u=t.get(l,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Vx={[tl]:"LINEAR_TONE_MAPPING",[el]:"REINHARD_TONE_MAPPING",[nl]:"CINEON_TONE_MAPPING",[ao]:"ACES_FILMIC_TONE_MAPPING",[sl]:"AGX_TONE_MAPPING",[rl]:"NEUTRAL_TONE_MAPPING",[il]:"CUSTOM_TONE_MAPPING"};function Hx(i,t,e,n,s,r){let o=new _i(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Zn;h.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rn([0,2,0,0,2,0],2));let p=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ze(h,p),d=new so(-1,1,1,-1,0,1),x=null,y=null,f=!1,m,M=null,T=[],_=!1;this.setSize=function(R,P){o.setSize(R,P),a!==null&&a.setSize(R,P),c!==null&&c.setSize(R,P);for(let g=0;g<T.length;g++){let v=T[g];v.setSize&&v.setSize(R,P)}},this.setEffects=function(R){T=R,_=T.length>0&&T[0].isRenderPass===!0;let P=o.width,g=o.height;T.length>0&&a===null&&(a=new _i(P,g,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),c=new _i(P,g,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&T.some(F=>F.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&l===null&&(l=new Zs(P,g),r===!0&&(l.format=Js,l.type=Tr)),o.dispose(),o.depthTexture=v?l:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let F=0;F<T.length;F++){let w=T[F];w.setSize&&w.setSize(P,g),v&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(R,P){if(f||R.toneMapping===sr&&T.length===0)return!1;if(M=P,P!==null){let g=P.width,v=P.height;(o.width!==g||o.height!==v)&&this.setSize(g,v)}return _===!1&&R.setRenderTarget(o),m=R.toneMapping,R.toneMapping=sr,!0},this.hasRenderPass=function(){return _},this.end=function(R,P){R.toneMapping=m,f=!0;let g=o,v=a;for(let F=0;F<T.length;F++){let w=T[F];w.enabled!==!1&&(w.render(R,v,g,P),w.needsSwap!==!1&&(g=v,v=v===a?c:a))}if(x!==R.outputColorSpace||y!==R.toneMapping){x=R.outputColorSpace,y=R.toneMapping,p.defines={},Cn.getTransfer(x)===qn&&(p.defines.SRGB_TRANSFER="");let F=Vx[y];F&&(p.defines[F]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(M),R.render(u,d),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var dp=new cs,fp=new Zs(1,1),pp=new Ga(1),mp=new La,gp=new _c,xp=new ka,Xf=[],qf=[],Yf=new Float32Array(16),Zf=new Float32Array(9),Kf=new Float32Array(4);function oa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ui(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rh(i,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ui(e,t))return;i.uniform2fv(this.addr,t),Fi(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ui(e,t))return;i.uniform3fv(this.addr,t),Fi(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ui(e,t))return;i.uniform4fv(this.addr,t),Fi(e,t)}}function Zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ui(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fi(e,t)}else{if(Ui(e,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),Fi(e,n)}}function Kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ui(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fi(e,t)}else{if(Ui(e,n))return;Zf.set(n),i.uniformMatrix3fv(this.addr,!1,Zf),Fi(e,n)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ui(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fi(e,t)}else{if(Ui(e,n))return;Yf.set(n),i.uniformMatrix4fv(this.addr,!1,Yf),Fi(e,n)}}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ui(e,t))return;i.uniform2iv(this.addr,t),Fi(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ui(e,t))return;i.uniform3iv(this.addr,t),Fi(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ui(e,t))return;i.uniform4iv(this.addr,t),Fi(e,t)}}function e_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ui(e,t))return;i.uniform2uiv(this.addr,t),Fi(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ui(e,t))return;i.uniform3uiv(this.addr,t),Fi(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ui(e,t))return;i.uniform4uiv(this.addr,t),Fi(e,t)}}function Ph(i){return i.version===0&&(i.compareFunction=ku,i.needsUpdate=!0),i}function r_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ph(fp):r=dp,e.setTexture2D(t||r,s)}function o_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gp,s)}function a_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ph(pp):r=xp,e.setTextureCube(t||r,s)}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mp,s)}function c_(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return Kx;case 35676:return Jx;case 5124:case 35670:return $x;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}function h_(i,t){i.uniform1fv(this.addr,t)}function u_(i,t){let e=oa(t,this.size,2);i.uniform2fv(this.addr,e)}function d_(i,t){let e=oa(t,this.size,3);i.uniform3fv(this.addr,e)}function f_(i,t){let e=oa(t,this.size,4);i.uniform4fv(this.addr,e)}function p_(i,t){let e=oa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function m_(i,t){let e=oa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function g_(i,t){let e=oa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function x_(i,t){i.uniform1iv(this.addr,t)}function __(i,t){i.uniform2iv(this.addr,t)}function v_(i,t){i.uniform3iv(this.addr,t)}function y_(i,t){i.uniform4iv(this.addr,t)}function M_(i,t){i.uniform1uiv(this.addr,t)}function S_(i,t){i.uniform2uiv(this.addr,t)}function b_(i,t){i.uniform3uiv(this.addr,t)}function w_(i,t){i.uniform4uiv(this.addr,t)}function E_(i,t,e){let n=this.cache,s=t.length,r=Rh(e,s);Ui(n,r)||(i.uniform1iv(this.addr,r),Fi(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ph(fp):o=dp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function T_(i,t,e){let n=this.cache,s=t.length,r=Rh(e,s);Ui(n,r)||(i.uniform1iv(this.addr,r),Fi(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gp,r[o])}function A_(i,t,e){let n=this.cache,s=t.length,r=Rh(e,s);Ui(n,r)||(i.uniform1iv(this.addr,r),Fi(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ph(pp):o=xp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function C_(i,t,e){let n=this.cache,s=t.length,r=Rh(e,s);Ui(n,r)||(i.uniform1iv(this.addr,r),Fi(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mp,r[o])}function R_(i){switch(i){case 5126:return h_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return M_;case 36294:return S_;case 36295:return b_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return C_}}var rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c_(e.type)}},od=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R_(e.type)}},ad=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function Jf(i,t){i.seq.push(t),i.map[t.id]=t}function P_(i,t,e){let n=i.name,s=n.length;for(id.lastIndex=0;;){let r=id.exec(n),o=id.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Jf(e,l===void 0?new rd(a,i,t):new od(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new ad(a),Jf(e,p)),e=p}}}var sa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);P_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var I_=37297,D_=0;function L_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jf=new hn;function N_(i){Cn._getMatrix(jf,Cn.workingColorSpace,i);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(i)){case Pa:return[t,"LinearTransferOETF"];case qn:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+L_(i.getShaderSource(t),a)}else return r}function U_(i,t){let e=N_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F_={[tl]:"Linear",[el]:"Reinhard",[nl]:"Cineon",[ao]:"ACESFilmic",[sl]:"AgX",[rl]:"Neutral",[il]:"Custom"};function O_(i,t){let e=F_[t];return e===void 0?(ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ah=new C;function B_(){Cn.getLuminanceCoefficients(Ah);let i=Ah.x.toFixed(4),t=Ah.y.toFixed(4),e=Ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function k_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function G_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function gl(i){return i!==""}function tp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(i){return i.replace(V_,H_)}function H_(i,t){let e=wn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ld(e)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(i){return i.replace(W_,X_)}function X_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ip(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var q_={[ro]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function Y_(i){return q_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z_={[na]:"ENVMAP_MODE_REFRACTION"};function K_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J_={[Pu]:"ENVMAP_BLENDING_MULTIPLY",[Sf]:"ENVMAP_BLENDING_MIX",[bf]:"ENVMAP_BLENDING_ADD"};function $_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":J_[i.combine]||"ENVMAP_BLENDING_NONE"}function j_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Y_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=K_(e),p=$_(e),u=z_(e),d=k_(r),x=s.createProgram(),y,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(gl).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(gl).join(`
`),f.length>0&&(f+=`
`)):(y=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),f=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==sr?"#define TONE_MAPPING":"",e.toneMapping!==sr?wn.tonemapping_pars_fragment:"",e.toneMapping!==sr?O_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",wn.colorspace_pars_fragment,U_("linearToOutputTexel",e.outputColorSpace),B_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gl).join(`
`)),o=ld(o),o=tp(o,e),o=ep(o,e),a=ld(a),a=tp(a,e),a=ep(a,e),o=np(o),a=np(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=m+y+o,T=m+f+a,_=$f(s,s.VERTEX_SHADER,M),R=$f(s,s.FRAGMENT_SHADER,T);s.attachShader(x,_),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(w){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(_)||"",Q=s.getShaderInfoLog(R)||"",U=B.trim(),et=k.trim(),lt=Q.trim(),V=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,R);else{let q=Qf(s,_,"vertex"),j=Qf(s,R,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+q+`
`+j)}else U!==""?ke("WebGLProgram: Program Info Log:",U):(et===""||lt==="")&&(ct=!1);ct&&(w.diagnostics={runnable:V,programLog:U,vertexShader:{log:et,prefix:y},fragmentShader:{log:lt,prefix:f}})}s.deleteShader(_),s.deleteShader(R),g=new sa(s,x),v=G_(s,x)}let g;this.getUniforms=function(){return g===void 0&&P(this),g};let v;this.getAttributes=function(){return v===void 0&&P(this),v};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(x,I_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=R,this}var Q_=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hd(t),e.set(t,n)),n}},hd=class{constructor(t){this.id=Q_++,this.code=t,this.usedTimes=0}};function tv(i){return i===Xr||i===ul||i===dl}function ev(i,t,e,n,s,r){let o=new Na,a=new cd,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,v,F,w,B,k){let Q=w.fog,U=B.geometry,et=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,lt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||et,lt),ct=u[g.type],q=n.precision;g.precision!==null&&(q=n.getMaxPrecision(g.precision),q!==g.precision&&ke("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,it=j!==void 0?j.length:0,Mt=0;U.morphAttributes.position!==void 0&&(Mt=1),U.morphAttributes.normal!==void 0&&(Mt=2),U.morphAttributes.color!==void 0&&(Mt=3);let Qt,tt,rt,Wt;if(ct){let te=or[ct];Qt=te.vertexShader,tt=te.fragmentShader}else{Qt=g.vertexShader,tt=g.fragmentShader;let te=a.getVertexShaderStage(g),Dn=a.getFragmentShaderStage(g);a.update(g,te,Dn),rt=te.id,Wt=Dn.id}let ae=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),xe=B.isInstancedMesh===!0,He=B.isBatchedMesh===!0,de=!!g.map,We=!!g.matcap,yt=!!V,an=yt&&V.isPMREMTexture===!0,ti=!!g.aoMap,Sn=!!g.lightMap,Xn=!!g.bumpMap&&g.wireframe===!1,fn=!!g.normalMap,li=!!g.displacementMap,Yn=!!g.emissiveMap,Hn=!!g.metalnessMap,me=!!g.roughnessMap,en=g.anisotropy>0,D=g.clearcoat>0,It=g.diffuseRoughness>0,ln=g.dispersion>0,kt=g.retroreflectivity>0,ot=g.iridescence>0,Ee=g.sheen>0,Se=g.transmission>0,ve=en&&!!g.anisotropyMap,A=D&&!!g.clearcoatMap,S=D&&!!g.clearcoatNormalMap,K=D&&!!g.clearcoatRoughnessMap,Ct=It&&!!g.diffuseRoughnessMap,ft=ot&&!!g.iridescenceMap,Nt=ot&&!!g.iridescenceThicknessMap,wt=Ee&&!!g.sheenColorMap,ut=Ee&&!!g.sheenRoughnessMap,at=!!g.specularMap,Rt=!!g.specularColorMap,O=!!g.specularIntensityMap,ht=Se&&!!g.transmissionMap,st=Se&&!!g.thicknessMap,Xt=!!g.gradientMap,At=!!g.alphaMap,Ot=g.alphaTest>0,ye=!!g.alphaHash,De=!!g.extensions,_t=sr;g.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Te=an?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,$e={shaderID:ct,shaderType:g.type,shaderName:g.name,vertexShader:Qt,fragmentShader:tt,defines:g.defines,customVertexShaderID:rt,customFragmentShaderID:Wt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:He,batchingColor:He&&B._colorsTexture!==null,instancing:xe,instancingColor:xe&&B.instanceColor!==null,instancingMorph:xe&&B.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:de,matcap:We,envMap:yt,envMapMode:yt&&V.mapping,envMapPMREM:an,envMapMaxLod:an?Te.length-1:null,envMapSize:an?Te[0].width:null,aoMap:ti,lightMap:Sn,bumpMap:Xn,normalMap:fn,displacementMap:li,emissiveMap:Yn,normalMapObjectSpace:fn&&g.normalMapType===Tf,normalMapTangentSpace:fn&&g.normalMapType===fl,packedNormalMap:fn&&g.normalMapType===fl&&tv(g.normalMap.format),metalnessMap:Hn,roughnessMap:me,anisotropy:en,anisotropyMap:ve,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:K,diffuseRoughness:It,diffuseRoughnessMap:Ct,dispersion:ln,retroreflection:kt,iridescence:ot,iridescenceMap:ft,iridescenceThicknessMap:Nt,sheen:Ee,sheenColorMap:wt,sheenRoughnessMap:ut,specularMap:at,specularColorMap:Rt,specularIntensityMap:O,transmission:Se,transmissionMap:ht,thicknessMap:st,gradientMap:Xt,opaque:g.transparent===!1&&g.blending===ea&&g.alphaToCoverage===!1,alphaMap:At,alphaTest:Ot,alphaHash:ye,combine:g.combine,mapUv:de&&d(g.map.channel),aoMapUv:ti&&d(g.aoMap.channel),lightMapUv:Sn&&d(g.lightMap.channel),bumpMapUv:Xn&&d(g.bumpMap.channel),normalMapUv:fn&&d(g.normalMap.channel),displacementMapUv:li&&d(g.displacementMap.channel),emissiveMapUv:Yn&&d(g.emissiveMap.channel),metalnessMapUv:Hn&&d(g.metalnessMap.channel),roughnessMapUv:me&&d(g.roughnessMap.channel),anisotropyMapUv:ve&&d(g.anisotropyMap.channel),clearcoatMapUv:A&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:ut&&d(g.sheenRoughnessMap.channel),specularMapUv:at&&d(g.specularMap.channel),specularColorMapUv:Rt&&d(g.specularColorMap.channel),specularIntensityMapUv:O&&d(g.specularIntensityMap.channel),transmissionMapUv:ht&&d(g.transmissionMap.channel),thicknessMapUv:st&&d(g.thicknessMap.channel),alphaMapUv:At&&d(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(fn||en),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(de||At),fog:!!Q,useFog:g.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&fn===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:St,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Mt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:k.filter(te=>te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:de&&g.map.isVideoTexture===!0&&Cn.getTransfer(g.map.colorSpace)===qn,decodeVideoTextureEmissive:Yn&&g.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(g.emissiveMap.colorSpace)===qn,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Wi,flipSided:g.side===Yi,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:De&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&g.extensions.multiDraw===!0||He)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function y(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)v.push(F),v.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(f(v,g),m(v,g),v.push(i.outputColorSpace)),v.push(g.customProgramCacheKey),v.join()}function f(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function m(g,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let v=u[g.type],F;if(v){let w=or[v];F=hs.clone(w.uniforms)}else F=g.uniforms;return F}function T(g,v){let F=h.get(v);return F!==void 0?++F.usedTimes:(F=new j_(i,v,g,s),l.push(F),h.set(v,F)),F}function _(g){if(--g.usedTimes===0){let v=l.indexOf(g);l[v]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function P(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:M,acquireProgram:T,releaseProgram:_,releaseShaderCache:R,programs:l,dispose:P}}function nv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,x,y,f,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:x,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:f,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=x,M.materialVariant=o(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=f,M.group=m),t++,M}function c(u,d,x,y,f,m,M){M.reversedDepth===!0&&(f=-f);let T=a(u,d,x,y,f,m);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):e.push(T)}function l(u,d,x,y,f,m){let M=a(u,d,x,y,f,m);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||iv),n.length>1&&n.sort(d||sp),s.length>1&&s.sort(d||sp)}function p(){for(let u=t,d=i.length;u<d;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function sv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rp,i.set(n,[o])):s>=r.length?(o=new rp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Bt};break;case"SpotLight":e={position:new C,direction:new C,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var av=0;function lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cv(i){let t=new rv,e=ov(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new tn,o=new tn;function a(l){let h=0,p=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,x=0,y=0,f=0,m=0,M=0,T=0,_=0,R=0,P=0,g=0,v=0,F=0,w=0;l.sort(lv);for(let k=0,Q=l.length;k<Q;k++){let U=l[k],et=U.color,lt=U.intensity,V=U.distance,ct=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Xr?ct=U.shadow.map.texture:ct=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=et.r*lt,p+=et.g*lt,u+=et.b*lt;else if(U.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(U.sh.coefficients[q],lt);w++}else if(U.isSunLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,it=e.get(U);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[x]=it,n.sunShadowMap[x]=ct;let Mt=j.getViewportCount();for(let Qt=0;Qt<Mt;Qt++)n.sunShadowMatrix[y+Qt]=j.getMatrix(Qt),n.sunShadowCascade[y+Qt]=j._cascadeData[Qt];y+=Mt,x++}n.sun[d]=q,d++}else if(U.isDirectionalLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,it=e.get(U);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,n.directionalShadow[f]=it,n.directionalShadowMap[f]=ct,n.directionalShadowMatrix[f]=U.shadow.matrix,R++}n.directional[f]=q,f++}else if(U.isSpotLight){let q=t.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(et).multiplyScalar(lt),q.distance=V,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,n.spot[M]=q;let j=U.shadow;if(U.map&&(n.spotLightMap[v]=U.map,v++,j.updateMatrices(U),U.castShadow&&F++),n.spotLightMatrix[M]=j.matrix,U.castShadow){let it=e.get(U);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,n.spotShadow[M]=it,n.spotShadowMap[M]=ct,g++}M++}else if(U.isRectAreaLight){let q=t.get(U);q.color.copy(et).multiplyScalar(lt),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=q,T++}else if(U.isPointLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){let j=U.shadow,it=e.get(U);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,it.shadowCameraNear=j.camera.near,it.shadowCameraFar=j.camera.far,n.pointShadow[m]=it,n.pointShadowMap[m]=ct,n.pointShadowMatrix[m]=U.shadow.matrix,P++}n.point[m]=q,m++}else if(U.isHemisphereLight){let q=t.get(U);q.skyColor.copy(U.color).multiplyScalar(lt),q.groundColor.copy(U.groundColor).multiplyScalar(lt),n.hemi[_]=q,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let B=n.hash;(B.sunLength!==d||B.directionalLength!==f||B.pointLength!==m||B.spotLength!==M||B.rectAreaLength!==T||B.hemiLength!==_||B.numSunShadows!==x||B.numDirectionalShadows!==R||B.numPointShadows!==P||B.numSpotShadows!==g||B.numSpotMaps!==v||B.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=f,n.spot.length=M,n.rectArea.length=T,n.point.length=m,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-F,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=w,B.sunLength=d,B.directionalLength=f,B.pointLength=m,B.spotLength=M,B.rectAreaLength=T,B.hemiLength=_,B.numSunShadows=x,B.numDirectionalShadows=R,B.numPointShadows=P,B.numSpotShadows=g,B.numSpotMaps=v,B.numLightProbes=w,n.version=av++)}function c(l,h){let p=0,u=0,d=0,x=0,y=0,f=0,m=h.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){let _=l[M];if(_.isSunLight){let R=n.sun[p];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(m),p++}else if(_.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(_.isSpotLight){let R=n.spot[x];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),x++}else if(_.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),R.halfWidth.set(_.width*.5,0,0),R.halfHeight.set(0,_.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let R=n.hemi[f];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:a,setupView:c,state:n}}function op(i){let t=new cv(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function c(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function l(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function hv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new op(i),t.set(s,[a])):r>=o.length?(a=new op(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`,fv=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],pv=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],ap=new tn,ml=new C,sd=new C;function mv(i,t,e){let n=new Fr,s=new ne,r=new ne,o=new xi,a=new wc,c=new Ec,l={},h=e.maxTextureSize,p={[Hr]:Yi,[Yi]:Hr,[Wi]:Wi},u=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:uv,fragmentShader:dv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new Zn;x.setAttribute("position",new ps(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ze(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let m=this.type;this.render=function(P,g,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||P.length===0)return;this.type===af&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let F=i.getRenderTarget(),w=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Xi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Q=m!==this.type;Q&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(et=>et.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,et=P.length;U<et;U++){let lt=P[U],V=lt.shadow;if(V===void 0){ke("WebGLShadowMap:",lt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ct=V.getFrameExtents();s.multiply(ct),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,V.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||Q===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ta){if(lt.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new _i(s.x,s.y,{format:Xr,type:Mi,minFilter:ls,magFilter:ls,generateMipmaps:!1}),V.map.texture.name=lt.name+".shadowMap",V.map.depthTexture=new Zs(s.x,s.y,Ds),V.map.depthTexture.name=lt.name+".shadowMapDepth",V.map.depthTexture.format=yr,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ti,V.map.depthTexture.magFilter=Ti}else lt.isPointLight?(V.map=new xl(s.x),V.map.depthTexture=new Ga(s.x,Ks)):(V.map=new _i(s.x,s.y),V.map.depthTexture=new Zs(s.x,s.y,Ks)),V.map.depthTexture.name=lt.name+".shadowMap",V.map.depthTexture.format=yr,this.type===ro?(V.map.depthTexture.compareFunction=q?zu:Bu,V.map.depthTexture.minFilter=ls,V.map.depthTexture.magFilter=ls):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ti,V.map.depthTexture.magFilter=Ti);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();lt.isPointLight!==!0&&V.updateMatrices(lt,v);let it=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:v.layers;for(let Mt=0;Mt<j;Mt++){let Qt=V.getCamera(Mt);if(lt.isPointLight){let tt=V.camera,rt=V.matrix,Wt=lt.distance||tt.far;Wt!==tt.far&&(tt.far=Wt,tt.updateProjectionMatrix()),ml.setFromMatrixPosition(lt.matrixWorld),tt.position.copy(ml),sd.copy(tt.position),sd.add(fv[Mt]),tt.up.copy(pv[Mt]),tt.lookAt(sd),tt.updateMatrixWorld(),rt.makeTranslation(-ml.x,-ml.y,-ml.z),ap.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ap,tt.coordinateSystem,tt.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(V.map),i.clear());let tt=V.getViewport(Mt);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),k.viewport(o)}n=V.getFrustum(Mt),_(g,v,Qt,lt,it,this.type)}V.isPointLightShadow!==!0&&this.type===ta&&M(V,v),V.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(F,w,B)};function M(P,g){let v=t.update(y);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null?P.mapPass=new _i(s.x,s.y,{format:Xr,type:Mi}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),u.uniforms.shadow_pass.value=P.map.depthTexture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(g,null,v,u,y,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(g,null,v,d,y,null)}function T(P,g,v,F){let w=null,B=v.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(B!==void 0)w=B;else if(w=v.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=w.uuid,Q=g.uuid,U=l[k];U===void 0&&(U={},l[k]=U);let et=U[Q];et===void 0&&(et=w.clone(),U[Q]=et,g.addEventListener("dispose",R)),w=et}if(w.visible=g.visible,w.wireframe=g.wireframe,F===ta?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:p[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let k=i.properties.get(w);k.light=v}return w}function _(P,g,v,F,w,B){if(P.visible===!1)return;if(P.layers.test(w)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&B===ta)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,P.matrixWorld);let U=t.update(P),et=P.material;if(Array.isArray(et)){let lt=U.groups;for(let V=0,ct=lt.length;V<ct;V++){let q=lt[V],j=et[q.materialIndex];if(j&&j.visible){let it=T(P,j,F,B);P.onBeforeShadow(i,P,g,v,U,it,q),i.renderBufferDirect(v,null,U,it,P,q),P.onAfterShadow(i,P,g,v,U,it,q)}}}else if(et.visible){let lt=T(P,et,F,B);P.onBeforeShadow(i,P,g,v,U,lt,null),i.renderBufferDirect(v,null,U,lt,P,null),P.onAfterShadow(i,P,g,v,U,lt,null)}}let Q=P.children;for(let U=0,et=Q.length;U<et;U++)_(Q[U],g,v,F,w,B)}function R(P){P.target.removeEventListener("dispose",R);for(let v in l){let F=l[v],w=P.target.uuid;w in F&&(F[w].dispose(),delete F[w])}}}function gv(i,t){function e(){let O=!1,ht=new xi,st=null,Xt=new xi(0,0,0,0);return{setMask:function(At){st!==At&&!O&&(i.colorMask(At,At,At,At),st=At)},setLocked:function(At){O=At},setClear:function(At,Ot,ye,De,_t){_t===!0&&(At*=De,Ot*=De,ye*=De),ht.set(At,Ot,ye,De),Xt.equals(ht)===!1&&(i.clearColor(At,Ot,ye,De),Xt.copy(ht))},reset:function(){O=!1,st=null,Xt.set(-1,0,0,0)}}}function n(){let O=!1,ht=!1,st=null,Xt=null,At=null;return{setReversed:function(Ot){if(ht!==Ot){let ye=t.get("EXT_clip_control");Ot?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),ht=Ot;let De=At;At=null,this.setClear(De)}},getReversed:function(){return ht},setTest:function(Ot){Ot?St(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(Ot){st!==Ot&&!O&&(i.depthMask(Ot),st=Ot)},setFunc:function(Ot){if(ht&&(Ot=Ff[Ot]),Xt!==Ot){switch(Ot){case ac:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case Fo:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=Ot}},setLocked:function(Ot){O=Ot},setClear:function(Ot){At!==Ot&&(At=Ot,ht&&(Ot=1-Ot),i.clearDepth(Ot))},reset:function(){O=!1,st=null,Xt=null,At=null,ht=!1}}}function s(){let O=!1,ht=null,st=null,Xt=null,At=null,Ot=null,ye=null,De=null,_t=null;return{setTest:function(Te){O||(Te?St(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(Te){ht!==Te&&!O&&(i.stencilMask(Te),ht=Te)},setFunc:function(Te,$e,te){(st!==Te||Xt!==$e||At!==te)&&(i.stencilFunc(Te,$e,te),st=Te,Xt=$e,At=te)},setOp:function(Te,$e,te){(Ot!==Te||ye!==$e||De!==te)&&(i.stencilOp(Te,$e,te),Ot=Te,ye=$e,De=te)},setLocked:function(Te){O=Te},setClear:function(Te){_t!==Te&&(i.clearStencil(Te),_t=Te)},reset:function(){O=!1,ht=null,st=null,Xt=null,At=null,Ot=null,ye=null,De=null,_t=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},p={},u={},d=new WeakMap,x=[],y=null,f=!1,m=null,M=null,T=null,_=null,R=null,P=null,g=null,v=new Bt(0,0,0),F=0,w=!1,B=null,k=null,Q=null,U=null,et=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ct=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=ct>=1):q.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=ct>=2);let j=null,it={},Mt=i.getParameter(i.SCISSOR_BOX),Qt=i.getParameter(i.VIEWPORT),tt=new xi().fromArray(Mt),rt=new xi().fromArray(Qt);function Wt(O,ht,st,Xt){let At=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(O,Ot),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<st;ye++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(ht+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Ot}let ae={};ae[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(i.DEPTH_TEST),o.setFunc(Fo),Xn(!1),fn(Eu),St(i.CULL_FACE),ti(Xi);function St(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function xe(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function He(O,ht){return u[O]!==ht?(i.bindFramebuffer(O,ht),u[O]=ht,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function de(O,ht){let st=x,Xt=!1;if(O){st=d.get(ht),st===void 0&&(st=[],d.set(ht,st));let At=O.textures;if(st.length!==At.length||st[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,ye=At.length;Ot<ye;Ot++)st[Ot]=i.COLOR_ATTACHMENT0+Ot;st.length=At.length,Xt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(st)}function We(O){return y!==O?(i.useProgram(O),y=O,!0):!1}let yt={[Is]:i.FUNC_ADD,[lf]:i.FUNC_SUBTRACT,[cf]:i.FUNC_REVERSE_SUBTRACT};yt[hf]=i.MIN,yt[uf]=i.MAX;let an={[oo]:i.ZERO,[df]:i.ONE,[ff]:i.SRC_COLOR,[Cu]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[Qa]:i.DST_COLOR,[ja]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[Ru]:i.ONE_MINUS_SRC_ALPHA,[gf]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[_f]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[yf]:i.CONSTANT_ALPHA,[Mf]:i.ONE_MINUS_CONSTANT_ALPHA};function ti(O,ht,st,Xt,At,Ot,ye,De,_t,Te){if(O===Xi){f===!0&&(xe(i.BLEND),f=!1);return}if(f===!1&&(St(i.BLEND),f=!0),O!==Bc){if(O!==m||Te!==w){if((M!==Is||R!==Is)&&(i.blendEquation(i.FUNC_ADD),M=Is,R=Is),Te)switch(O){case ea:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFunc(i.ONE,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",O);break}else switch(O){case ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tu:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",O);break}T=null,_=null,P=null,g=null,v.set(0,0,0),F=0,m=O,w=Te}return}At=At||ht,Ot=Ot||st,ye=ye||Xt,(ht!==M||At!==R)&&(i.blendEquationSeparate(yt[ht],yt[At]),M=ht,R=At),(st!==T||Xt!==_||Ot!==P||ye!==g)&&(i.blendFuncSeparate(an[st],an[Xt],an[Ot],an[ye]),T=st,_=Xt,P=Ot,g=ye),(De.equals(v)===!1||_t!==F)&&(i.blendColor(De.r,De.g,De.b,_t),v.copy(De),F=_t),m=O,w=!1}function Sn(O,ht){O.side===Wi?xe(i.CULL_FACE):St(i.CULL_FACE);let st=O.side===Yi;ht&&(st=!st),Xn(st),O.blending===ea&&O.transparent===!1?ti(Xi):ti(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Xt=O.stencilWrite;a.setTest(Xt),Xt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Yn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xn(O){B!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),B=O)}function fn(O){O!==rf?(St(i.CULL_FACE),O!==k&&(O===Eu?i.cullFace(i.BACK):O===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),k=O}function li(O){O!==Q&&(V&&i.lineWidth(O),Q=O)}function Yn(O,ht,st){O?(St(i.POLYGON_OFFSET_FILL),(U!==ht||et!==st)&&(U=ht,et=st,o.getReversed()&&(ht=-ht,st=-st),i.polygonOffset(ht,st))):xe(i.POLYGON_OFFSET_FILL)}function Hn(O){O?St(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function me(O){O===void 0&&(O=i.TEXTURE0+lt-1),j!==O&&(i.activeTexture(O),j=O)}function en(O,ht,st){st===void 0&&(j===null?st=i.TEXTURE0+lt-1:st=j);let Xt=it[st];Xt===void 0&&(Xt={type:void 0,texture:void 0},it[st]=Xt),(Xt.type!==O||Xt.texture!==ht)&&(j!==st&&(i.activeTexture(st),j=st),i.bindTexture(O,ht||ae[O]),Xt.type=O,Xt.texture=ht)}function D(){let O=it[j];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function ln(){try{i.compressedTexImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function kt(){try{i.texSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function ot(){try{i.texSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function ve(){try{i.texStorage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function A(){try{i.texStorage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function S(){try{i.texImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function K(){try{i.texImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Ct(O){return p[O]!==void 0?p[O]:i.getParameter(O)}function ft(O,ht){p[O]!==ht&&(i.pixelStorei(O,ht),p[O]=ht)}function Nt(O){tt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),tt.copy(O))}function wt(O){rt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),rt.copy(O))}function ut(O,ht){let st=l.get(ht);st===void 0&&(st=new WeakMap,l.set(ht,st));let Xt=st.get(O);Xt===void 0&&(Xt=i.getUniformBlockIndex(ht,O.name),i.uniformBlockBinding(ht,Xt,Xt),st.set(O,Xt))}function at(O,ht,st){let At=l.get(ht).get(O);c[At]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,st),c[At]=st)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},j=null,it={},u={},c={},d=new WeakMap,x=[],y=null,f=!1,m=null,M=null,T=null,_=null,R=null,P=null,g=null,v=new Bt(0,0,0),F=0,w=!1,B=null,k=null,Q=null,U=null,et=null,tt.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:xe,bindFramebuffer:He,drawBuffers:de,useProgram:We,setBlending:ti,setMaterial:Sn,setFlipSided:Xn,setCullFace:fn,setLineWidth:li,setPolygonOffset:Yn,setScissorTest:Hn,activeTexture:me,bindTexture:en,unbindTexture:D,compressedTexImage2D:It,compressedTexImage3D:ln,texImage2D:S,texImage3D:K,pixelStorei:ft,getParameter:Ct,updateUBOMapping:ut,uniformBlockBinding:at,texStorage2D:ve,texStorage3D:A,texSubImage2D:kt,texSubImage3D:ot,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Se,scissor:Nt,viewport:wt,reset:Rt}}function xv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,h=new WeakMap,p=new Set,u,d=new WeakMap,x=new Set,y=new FinalizationRegistry(A=>x.delete(A)),f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return f?new OffscreenCanvas(A,S):Ia("canvas")}function M(A,S,K){let Ct=1,ft=ve(A);if((ft.width>K||ft.height>K)&&(Ct=K/Math.max(ft.width,ft.height)),Ct<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let Nt=Math.floor(Ct*ft.width),wt=Math.floor(Ct*ft.height);u===void 0&&(u=m(Nt,wt));let ut=S?m(Nt,wt):u;return ut.width=Nt,ut.height=wt,ut.getContext("2d").drawImage(A,0,0,Nt,wt),ke("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Nt+"x"+wt+")."),ut}else return"data"in A&&ke("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),A;return A}function T(A){return A.generateMipmaps}function _(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(A,S,K,Ct,ft,Nt=!1){if(A!==null){if(i[A]!==void 0)return i[A];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let wt;Ct&&(wt=t.get("EXT_texture_norm16"),wt||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=S;if(S===i.RED&&(K===i.FLOAT&&(ut=i.R32F),K===i.HALF_FLOAT&&(ut=i.R16F),K===i.UNSIGNED_BYTE&&(ut=i.R8),K===i.UNSIGNED_SHORT&&wt&&(ut=wt.R16_EXT),K===i.SHORT&&wt&&(ut=wt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ut=i.R8UI),K===i.UNSIGNED_SHORT&&(ut=i.R16UI),K===i.UNSIGNED_INT&&(ut=i.R32UI),K===i.BYTE&&(ut=i.R8I),K===i.SHORT&&(ut=i.R16I),K===i.INT&&(ut=i.R32I)),S===i.RG&&(K===i.FLOAT&&(ut=i.RG32F),K===i.HALF_FLOAT&&(ut=i.RG16F),K===i.UNSIGNED_BYTE&&(ut=i.RG8),K===i.UNSIGNED_SHORT&&wt&&(ut=wt.RG16_EXT),K===i.SHORT&&wt&&(ut=wt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ut=i.RG8UI),K===i.UNSIGNED_SHORT&&(ut=i.RG16UI),K===i.UNSIGNED_INT&&(ut=i.RG32UI),K===i.BYTE&&(ut=i.RG8I),K===i.SHORT&&(ut=i.RG16I),K===i.INT&&(ut=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),K===i.UNSIGNED_INT&&(ut=i.RGB32UI),K===i.BYTE&&(ut=i.RGB8I),K===i.SHORT&&(ut=i.RGB16I),K===i.INT&&(ut=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),K===i.UNSIGNED_INT&&(ut=i.RGBA32UI),K===i.BYTE&&(ut=i.RGBA8I),K===i.SHORT&&(ut=i.RGBA16I),K===i.INT&&(ut=i.RGBA32I)),S===i.RGB&&(K===i.UNSIGNED_SHORT&&wt&&(ut=wt.RGB16_EXT),K===i.SHORT&&wt&&(ut=wt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),S===i.RGBA){let at=Nt?Pa:Cn.getTransfer(ft);K===i.FLOAT&&(ut=i.RGBA32F),K===i.HALF_FLOAT&&(ut=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ut=at===qn?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&wt&&(ut=wt.RGBA16_EXT),K===i.SHORT&&wt&&(ut=wt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function g(A,S){let K;return A?S===null||S===Ks||S===Tr?K=i.DEPTH24_STENCIL8:S===Ds?K=i.DEPTH32F_STENCIL8:S===ia&&(K=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ks||S===Tr?K=i.DEPTH_COMPONENT24:S===Ds?K=i.DEPTH_COMPONENT32F:S===ia&&(K=i.DEPTH_COMPONENT16),K}function v(A,S){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ti&&A.minFilter!==ls?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function F(A){let S=new WeakRef(A);n.get(A).__ref=S,x.add(S),y.register(A,S,S)}function w(A){let S=n.get(A).__ref;S!==void 0&&(x.delete(S),y.unregister(S))}function B(A){Q(A.target)}function k(A){U(A.target)}function Q(A){A.removeEventListener("dispose",B),w(A),lt(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&p.delete(A)}function U(A){A.removeEventListener("dispose",k),w(A),ct(A)}function et(){for(let A of x){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):Q(S))}x.clear(),p.clear()}function lt(A){let S=n.get(A);if(S.__webglInit===void 0)return;let K=A.source,Ct=d.get(K);if(Ct){let ft=Ct[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&V(A),Object.keys(Ct).length===0&&d.delete(K)}n.remove(A)}function V(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let K=A.source,Ct=d.get(K);delete Ct[S.__cacheKey],o.memory.textures--}function ct(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let K=A.depthTexture;if(K&&K.renderTarget===A&&Q(K),A.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(S.__webglFramebuffer[ft]))for(let Nt=0;Nt<S.__webglFramebuffer[ft].length;Nt++)i.deleteFramebuffer(S.__webglFramebuffer[ft][Nt]);else i.deleteFramebuffer(S.__webglFramebuffer[ft]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ft])}else{if(Array.isArray(S.__webglFramebuffer))for(let ft=0;ft<S.__webglFramebuffer.length;ft++)i.deleteFramebuffer(S.__webglFramebuffer[ft]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ft=0;ft<S.__webglColorRenderbuffer.length;ft++)S.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ft]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Ct=A.textures;for(let ft=0,Nt=Ct.length;ft<Nt;ft++){let wt=n.get(Ct[ft]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(Ct[ft])}n.remove(A)}let q=0;function j(){q=0}function it(){return q}function Mt(A){q=A}function Qt(){let A=q;return A>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function tt(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function rt(A,S){let K=n.get(A);if(A.isVideoTexture&&Ee(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&K.__version!==A.version){let Ct=A.image;if(Ct===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Sn(K,A,S);return}}else A.isExternalTexture&&(K.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function Wt(A,S){let K=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&K.__version!==A.version){Sn(K,A,S);return}else A.isExternalTexture&&(K.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function ae(A,S){let K=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&K.__version!==A.version){Sn(K,A,S);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function St(A,S){let K=n.get(A);if(A.version>0&&K.__version!==A.version){Xn(K,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}let xe={[Rs]:i.REPEAT,[nr]:i.CLAMP_TO_EDGE,[pc]:i.MIRRORED_REPEAT},He={[Ti]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[ol]:i.NEAREST_MIPMAP_LINEAR,[ls]:i.LINEAR,[Gc]:i.LINEAR_MIPMAP_NEAREST,[Er]:i.LINEAR_MIPMAP_LINEAR},de={[Cf]:i.NEVER,[ku]:i.ALWAYS,[Rf]:i.LESS,[Bu]:i.LEQUAL,[Pf]:i.EQUAL,[zu]:i.GEQUAL,[If]:i.GREATER,[Df]:i.NOTEQUAL};function We(A,S){if(S.type===Ds&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ls||S.magFilter===Gc||S.magFilter===ol||S.magFilter===Er||S.minFilter===ls||S.minFilter===Gc||S.minFilter===ol||S.minFilter===Er)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,xe[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,xe[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,xe[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,He[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,He[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,de[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ti||S.minFilter!==ol&&S.minFilter!==Er||S.type===Ds&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function yt(A,S){let K=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",B),F(S));let Ct=S.source,ft=d.get(Ct);ft===void 0&&(ft={},d.set(Ct,ft));let Nt=tt(S);if(Nt!==A.__cacheKey){ft[Nt]===void 0&&(ft[Nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ft[Nt].usedTimes++;let wt=ft[A.__cacheKey];wt!==void 0&&(ft[A.__cacheKey].usedTimes--,wt.usedTimes===0&&V(S)),A.__cacheKey=Nt,A.__webglTexture=ft[Nt].texture}return K}function an(A,S,K){return Math.floor(Math.floor(A/K)/S)}function ti(A,S,K,Ct){let Nt=A.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,K,Ct,S.data);else{Nt.sort((O,ht)=>O.start-ht.start);let wt=0;for(let O=1;O<Nt.length;O++){let ht=Nt[wt],st=Nt[O],Xt=ht.start+ht.count,At=an(st.start,S.width,4),Ot=an(ht.start,S.width,4);st.start<=Xt+1&&At===Ot&&an(st.start+st.count-1,S.width,4)===At?ht.count=Math.max(ht.count,st.start+st.count-ht.start):(++wt,Nt[wt]=st)}Nt.length=wt+1;let ut=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let O=0,ht=Nt.length;O<ht;O++){let st=Nt[O],Xt=Math.floor(st.start/4),At=Math.ceil(st.count/4),Ot=Xt%S.width,ye=Math.floor(Xt/S.width),De=At,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,ye),e.texSubImage2D(i.TEXTURE_2D,0,Ot,ye,De,_t,K,Ct,S.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function Sn(A,S,K){let Ct=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Ct=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Ct=i.TEXTURE_3D);let ft=yt(A,S),Nt=S.source;e.bindTexture(Ct,A.__webglTexture,i.TEXTURE0+K);let wt=n.get(Nt);if(Nt.version!==wt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let _t=Cn.getPrimaries(Cn.workingColorSpace),Te=S.colorSpace===Ar?null:Cn.getPrimaries(S.colorSpace),$e=S.colorSpace===Ar||_t===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let at=M(S.image,!1,s.maxTextureSize);at=Se(S,at);let Rt=r.convert(S.format,S.colorSpace),O=r.convert(S.type),ht=P(S.internalFormat,Rt,O,S.normalized,S.colorSpace,S.isVideoTexture);We(Ct,S);let st,Xt=S.mipmaps,At=S.isVideoTexture!==!0,Ot=wt.__version===void 0||ft===!0,ye=Nt.dataReady,De=v(S,at);if(S.isDepthTexture)ht=g(S.format===Js,S.type),Ot&&(At?e.texStorage2D(i.TEXTURE_2D,1,ht,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,ht,at.width,at.height,0,Rt,O,null));else if(S.isDataTexture)if(Xt.length>0){At&&Ot&&e.texStorage2D(i.TEXTURE_2D,De,ht,Xt[0].width,Xt[0].height);for(let _t=0,Te=Xt.length;_t<Te;_t++)st=Xt[_t],At?ye&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,st.width,st.height,Rt,O,st.data):e.texImage2D(i.TEXTURE_2D,_t,ht,st.width,st.height,0,Rt,O,st.data);S.generateMipmaps=!1}else At?(Ot&&e.texStorage2D(i.TEXTURE_2D,De,ht,at.width,at.height),ye&&ti(S,at,Rt,O)):e.texImage2D(i.TEXTURE_2D,0,ht,at.width,at.height,0,Rt,O,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){At&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,De,ht,Xt[0].width,Xt[0].height,at.depth);for(let _t=0,Te=Xt.length;_t<Te;_t++)if(st=Xt[_t],S.format!==bs)if(Rt!==null)if(At){if(ye)if(S.layerUpdates.size>0){let $e=$u(st.width,st.height,S.format,S.type);for(let te of S.layerUpdates){let Dn=st.data.subarray(te*$e/st.data.BYTES_PER_ELEMENT,(te+1)*$e/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,te,st.width,st.height,1,Rt,Dn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,st.width,st.height,at.depth,Rt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,ht,st.width,st.height,at.depth,0,st.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?ye&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,st.width,st.height,at.depth,Rt,O,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,ht,st.width,st.height,at.depth,0,Rt,O,st.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{At&&Ot&&e.texStorage2D(i.TEXTURE_2D,De,ht,Xt[0].width,Xt[0].height);for(let _t=0,Te=Xt.length;_t<Te;_t++)st=Xt[_t],S.format!==bs?Rt!==null?At?ye&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,st.width,st.height,Rt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,ht,st.width,st.height,0,st.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?ye&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,st.width,st.height,Rt,O,st.data):e.texImage2D(i.TEXTURE_2D,_t,ht,st.width,st.height,0,Rt,O,st.data)}else if(S.isDataArrayTexture)if(At){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,De,ht,at.width,at.height,at.depth),ye)if(S.layerUpdates.size>0){let _t=$u(at.width,at.height,S.format,S.type);for(let Te of S.layerUpdates){let $e=at.data.subarray(Te*_t/at.data.BYTES_PER_ELEMENT,(Te+1)*_t/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,at.width,at.height,1,Rt,O,$e)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Rt,O,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,at.width,at.height,at.depth,0,Rt,O,at.data);else if(S.isData3DTexture)At?(Ot&&e.texStorage3D(i.TEXTURE_3D,De,ht,at.width,at.height,at.depth),ye&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Rt,O,at.data)):e.texImage3D(i.TEXTURE_3D,0,ht,at.width,at.height,at.depth,0,Rt,O,at.data);else if(S.isFramebufferTexture){if(Ot)if(At)e.texStorage2D(i.TEXTURE_2D,De,ht,at.width,at.height);else{let _t=at.width,Te=at.height;for(let $e=0;$e<De;$e++)e.texImage2D(i.TEXTURE_2D,$e,ht,_t,Te,0,Rt,O,null),_t>>=1,Te>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),at.parentNode!==_t){_t.appendChild(at),p.add(S),_t.onpaint=Te=>{let $e=Te.changedElements;for(let te of p)$e.includes(te.image)&&(te.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let $e=i.RGBA,te=i.RGBA,Dn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$e,te,Dn,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Xt.length>0){if(At&&Ot){let _t=ve(Xt[0]);e.texStorage2D(i.TEXTURE_2D,De,ht,_t.width,_t.height)}for(let _t=0,Te=Xt.length;_t<Te;_t++)st=Xt[_t],At?ye&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Rt,O,st):e.texImage2D(i.TEXTURE_2D,_t,ht,Rt,O,st);S.generateMipmaps=!1}else if(At){if(Ot){let _t=ve(at);e.texStorage2D(i.TEXTURE_2D,De,ht,_t.width,_t.height)}ye&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,O,at)}else e.texImage2D(i.TEXTURE_2D,0,ht,Rt,O,at);T(S)&&S.mipmapsAutoUpdate===!0&&_(Ct),wt.__version=Nt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Xn(A,S,K){if(S.image.length!==6)return;let Ct=yt(A,S),ft=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+K);let Nt=n.get(ft);if(ft.version!==Nt.__version||Ct===!0){e.activeTexture(i.TEXTURE0+K);let wt=Cn.getPrimaries(Cn.workingColorSpace),ut=S.colorSpace===Ar?null:Cn.getPrimaries(S.colorSpace),at=S.colorSpace===Ar||wt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Rt=S.isCompressedTexture||S.image[0].isCompressedTexture,O=S.image[0]&&S.image[0].isDataTexture,ht=[];for(let te=0;te<6;te++)!Rt&&!O?ht[te]=M(S.image[te],!0,s.maxCubemapSize):ht[te]=O?S.image[te].image:S.image[te],ht[te]=Se(S,ht[te]);let st=ht[0],Xt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),Ot=P(S.internalFormat,Xt,At,S.normalized,S.colorSpace),ye=S.isVideoTexture!==!0,De=Nt.__version===void 0||Ct===!0,_t=ft.dataReady,Te=v(S,st);We(i.TEXTURE_CUBE_MAP,S);let $e;if(S.isDepthTexture){if(Ot=g(S.format===Js,S.type),De)if(ye)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ot,st.width,st.height);else for(let te=0;te<6;te++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ot,st.width,st.height,0,Xt,At,null)}else if(Rt){ye&&De&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ot,st.width,st.height);for(let te=0;te<6;te++){$e=ht[te].mipmaps;for(let Dn=0;Dn<$e.length;Dn++){let Fn=$e[Dn];S.format!==bs?Xt!==null?ye?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Dn,0,0,Fn.width,Fn.height,Xt,Fn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Dn,Ot,Fn.width,Fn.height,0,Fn.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Dn,0,0,Fn.width,Fn.height,Xt,At,Fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Dn,Ot,Fn.width,Fn.height,0,Xt,At,Fn.data)}}}else{if($e=S.mipmaps,ye&&De){$e.length>0&&Te++;let te=ve(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ot,te.width,te.height)}for(let te=0;te<6;te++)if(O){ye?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ht[te].width,ht[te].height,Xt,At,ht[te].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ot,ht[te].width,ht[te].height,0,Xt,At,ht[te].data);for(let Dn=0;Dn<$e.length;Dn++){let ei=$e[Dn].image[te].image;ye?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Dn+1,0,0,ei.width,ei.height,Xt,At,ei.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Dn+1,Ot,ei.width,ei.height,0,Xt,At,ei.data)}}else{ye?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Xt,At,ht[te]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ot,Xt,At,ht[te]);for(let Dn=0;Dn<$e.length;Dn++){let Fn=$e[Dn];ye?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Dn+1,0,0,Xt,At,Fn.image[te]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Dn+1,Ot,Xt,At,Fn.image[te])}}}T(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Nt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function fn(A,S,K,Ct,ft,Nt){let wt=r.convert(K.format,K.colorSpace),ut=r.convert(K.type),at=P(K.internalFormat,wt,ut,K.normalized,K.colorSpace),Rt=n.get(S),O=n.get(K);if(O.__renderTarget=S,!Rt.__hasExternalTextures){let ht=Math.max(1,S.width>>Nt),st=Math.max(1,S.height>>Nt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Nt,at,ht,st,S.depth,0,wt,ut,null):e.texImage2D(ft,Nt,at,ht,st,0,wt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ft,O.__webglTexture,0,kt(S)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ft,O.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function li(A,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let Ct=S.depthTexture,ft=Ct&&Ct.isDepthTexture?Ct.type:null,Nt=g(S.stencilBuffer,ft),wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(S),Nt,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(S),Nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,A)}else{let Ct=S.textures;for(let ft=0;ft<Ct.length;ft++){let Nt=Ct[ft],wt=r.convert(Nt.format,Nt.colorSpace),ut=r.convert(Nt.type),at=P(Nt.internalFormat,wt,ut,Nt.normalized,Nt.colorSpace);ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(S),at,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(S),at,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,at,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yn(A,S,K){let Ct=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(S.depthTexture);ft.__renderTarget=S;let Nt=Ct?S.depthTexture.image[0]:S.depthTexture.image;(!ft.__webglTexture||Nt.width!==S.width||Nt.height!==S.height)&&(Nt.width=S.width,Nt.height=S.height,S.depthTexture.needsUpdate=!0),Ct?St(S.depthTexture,0):rt(S.depthTexture,0);let wt=ft.__webglTexture,ut=kt(S),at=Ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Rt=S.depthTexture.format===Js?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===yr)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,at,wt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,at,wt,0);else if(S.depthTexture.format===Js)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,at,wt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,at,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Hn(A){let S=n.get(A),K=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let Ct=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Ct){let ft=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Ct.removeEventListener("dispose",ft)};Ct.addEventListener("dispose",ft),S.__depthDisposeCallback=ft}S.__boundDepthTexture=Ct}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(K)for(let Ct=0;Ct<6;Ct++)Yn(S.__webglFramebuffer[Ct],A,Ct);else A.texture.mipmaps.length>0?Yn(S.__webglFramebuffer[0],A,0):Yn(S.__webglFramebuffer,A,0);else if(K){S.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Ct]),S.__webglDepthbuffer[Ct]===void 0)S.__webglDepthbuffer[Ct]=i.createRenderbuffer(),li(S.__webglDepthbuffer[Ct],A,!1);else{let ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=S.__webglDepthbuffer[Ct];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Nt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),li(S.__webglDepthbuffer,A,!1);else{let ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(A,S,K){let Ct=n.get(A);S!==void 0&&fn(Ct.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Hn(A)}function en(A){let S=A.texture,K=n.get(A),Ct=n.get(S);A.addEventListener("dispose",k),F(A);let ft=A.textures,Nt=A.isWebGLCubeRenderTarget===!0,wt=ft.length>1;if(wt||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture()),Ct.__version=S.version,o.memory.textures++),Nt){K.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(S.mipmaps.length>0){K.__webglFramebuffer[ut]=[];for(let at=0;at<S.mipmaps.length;at++)K.__webglFramebuffer[ut][at]=i.createFramebuffer()}else K.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(S.mipmaps.length>0){K.__webglFramebuffer=[];for(let ut=0;ut<S.mipmaps.length;ut++)K.__webglFramebuffer[ut]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ut=0,at=ft.length;ut<at;ut++){let Rt=n.get(ft[ut]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ot(A)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ut=0;ut<ft.length;ut++){let at=ft[ut];K.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ut]);let Rt=r.convert(at.format,at.colorSpace),O=r.convert(at.type),ht=P(at.internalFormat,Rt,O,at.normalized,at.colorSpace,A.isXRRenderTarget===!0),st=kt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,ht,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,K.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),li(K.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ct.__webglTexture),We(i.TEXTURE_CUBE_MAP,S);for(let ut=0;ut<6;ut++)if(S.mipmaps.length>0)for(let at=0;at<S.mipmaps.length;at++)fn(K.__webglFramebuffer[ut][at],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,at);else fn(K.__webglFramebuffer[ut],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);T(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let ut=0,at=ft.length;ut<at;ut++){let Rt=ft[ut],O=n.get(Rt),ht=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,O.__webglTexture),We(ht,Rt),fn(K.__webglFramebuffer,A,Rt,i.COLOR_ATTACHMENT0+ut,ht,0),T(Rt)&&_(ht)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Ct.__webglTexture),We(ut,S),S.mipmaps.length>0)for(let at=0;at<S.mipmaps.length;at++)fn(K.__webglFramebuffer[at],A,S,i.COLOR_ATTACHMENT0,ut,at);else fn(K.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,ut,0);T(S)?_(ut):S.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Hn(A)}function D(A){let S=A.textures;for(let K=0,Ct=S.length;K<Ct;K++){let ft=S[K];if(T(ft)&&ft.mipmapsAutoUpdate===!0){let Nt=R(A),wt=n.get(ft).__webglTexture;e.bindTexture(Nt,wt),_(Nt),e.unbindTexture()}}}let It=[];function ln(A){if(A.samples>0){if(ot(A)===!1){let S=A.textures,K=A.width,Ct=A.height,ft=i.COLOR_BUFFER_BIT,Nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(A),ut=S.length>1;if(ut)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);let O=n.get(S[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,K,Ct,0,0,K,Ct,ft,i.NEAREST),c===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+Rt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&It.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);let O=n.get(S[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function kt(A){return Math.min(s.maxSamples,A.samples)}function ot(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ee(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Se(A,S){let K=A.colorSpace,Ct=A.format,ft=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||K!==Ra&&K!==Ar&&(Cn.getTransfer(K)===qn?(Ct!==bs||ft!==es)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",K)),S}function ve(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Qt,this.resetTextureUnits=j,this.getTextureUnits=it,this.setTextureUnits=Mt,this.setTexture2D=rt,this.setTexture2DArray=Wt,this.setTexture3D=ae,this.setTextureCube=St,this.rebindTextures=me,this.setupRenderTarget=en,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Hn,this.setupFrameBufferTexture=fn,this.useMultisampledRTT=ot,this.dispose=et}function _v(i,t){function e(n,s=Ar){let r,o=Cn.getTransfer(s);if(n===es)return i.UNSIGNED_BYTE;if(n===Hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return i.BYTE;if(n===Lu)return i.SHORT;if(n===ia)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Ks)return i.UNSIGNED_INT;if(n===Ds)return i.FLOAT;if(n===Mi)return i.HALF_FLOAT;if(n===Fu)return i.ALPHA;if(n===Ou)return i.RGB;if(n===bs)return i.RGBA;if(n===yr)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===Xc)return i.RED;if(n===qc)return i.RED_INTEGER;if(n===Xr)return i.RG;if(n===Yc)return i.RG_INTEGER;if(n===Zc)return i.RGBA_INTEGER;if(n===al||n===ll||n===cl||n===hl)if(o===qn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Jc||n===$c||n===jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qc||n===th||n===eh||n===nh||n===ih||n===ul||n===sh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qc||n===th)return o===qn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eh)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nh)return r.COMPRESSED_R11_EAC;if(n===ih)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ul)return r.COMPRESSED_RG11_EAC;if(n===sh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===dh||n===fh||n===ph||n===mh||n===gh||n===xh||n===_h)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rh)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oh)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ah)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lh)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ch)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hh)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uh)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dh)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fh)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ph)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mh)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gh)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xh)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_h)return o===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vh||n===yh||n===Mh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vh)return o===qn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sh||n===bh||n===dl||n===wh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hi({vertexShader:vv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends Ys{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,u=null,d=null,x=null,y=typeof XRWebGLBinding!="undefined",f=new ud,m={},M=e.getContextAttributes(),T=null,_=null,R=[],P=[],g=new ne,v=null,F=null,w=new $i;w.viewport=new xi;let B=new $i;B.viewport=new xi;let k=[w,B],Q=new Fc,U=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let rt=R[tt];return rt===void 0&&(rt=new Go,R[tt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(tt){let rt=R[tt];return rt===void 0&&(rt=new Go,R[tt]=rt),rt.getGripSpace()},this.getHand=function(tt){let rt=R[tt];return rt===void 0&&(rt=new Go,R[tt]=rt),rt.getHandSpace()};function lt(tt){let rt=P.indexOf(tt.inputSource);if(rt===-1)return;let Wt=R[rt];Wt!==void 0&&(Wt.update(tt.inputSource,tt.frame,l||o),Wt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function V(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ct);for(let tt=0;tt<R.length;tt++){let rt=P[tt];rt!==null&&(P[tt]=null,R[tt].disconnect(rt))}U=null,et=null,f.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(T),d=null,u=null,p=null,s=null,_=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),F!==null){let tt=F.camera;tt.fov=F.fov,tt.zoom=F.zoom,tt.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ct),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Wt=null,ae=null,St=null;M.depth&&(St=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Wt=M.stencil?Js:yr,ae=M.stencil?Tr:Ks);let xe={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(xe),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new _i(u.textureWidth,u.textureHeight,{format:bs,type:es,depthTexture:new Zs(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,Wt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Wt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new _i(d.framebufferWidth,d.framebufferHeight,{format:bs,type:es,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ct(tt){for(let rt=0;rt<tt.removed.length;rt++){let Wt=tt.removed[rt],ae=P.indexOf(Wt);ae>=0&&(P[ae]=null,R[ae].disconnect(Wt))}for(let rt=0;rt<tt.added.length;rt++){let Wt=tt.added[rt],ae=P.indexOf(Wt);if(ae===-1){for(let xe=0;xe<R.length;xe++)if(xe>=P.length){P.push(Wt),ae=xe;break}else if(P[xe]===null){P[xe]=Wt,ae=xe;break}if(ae===-1)break}let St=R[ae];St&&St.connect(Wt)}}function q(tt,rt){rt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(rt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let rt=tt.near,Wt=tt.far;f.texture!==null&&(f.depthNear>0&&(rt=f.depthNear),f.depthFar>0&&(Wt=f.depthFar)),Q.near=B.near=w.near=rt,Q.far=B.far=w.far=Wt,(U!==Q.near||et!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),U=Q.near,et=Q.far),Q.layers.mask=tt.layers.mask|6,w.layers.mask=Q.layers.mask&-5,B.layers.mask=Q.layers.mask&-3;let ae=tt.parent,St=Q.cameras;q(Q,ae);for(let xe=0;xe<St.length;xe++)q(St[xe],ae);Q.projectionMatrix.copy(w.projectionMatrix),Q.projectionMatrixInverse.copy(w.projectionMatrixInverse),F===null&&tt.isPerspectiveCamera&&(F={camera:tt,fov:tt.fov,zoom:tt.zoom}),j(tt,Q,ae)};function j(tt,rt,Wt){Wt===null?tt.matrix.copy(rt.matrixWorld):(tt.matrix.copy(Wt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(rt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=zo*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(tt){c=tt,u!==null&&(u.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(Q)},this.getCameraTexture=function(tt){return m[tt]};let it=null;function Mt(tt,rt){if(h=rt.getViewerPose(l||o),x=rt,h!==null){let Wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let ae=!1;Wt.length!==Q.cameras.length&&(Q.cameras.length=0,ae=!0);for(let de=0;de<Wt.length;de++){let We=Wt[de],yt=null;if(d!==null)yt=d.getViewport(We);else{let ti=p.getViewSubImage(u,We);yt=ti.viewport,de===0&&(t.setRenderTargetTextures(_,ti.colorTexture,ti.depthStencilTexture),t.setRenderTarget(_))}let an=k[de];an===void 0&&(an=new $i,an.layers.enable(de),an.viewport=new xi,k[de]=an),an.matrix.fromArray(We.transform.matrix),an.matrix.decompose(an.position,an.quaternion,an.scale),an.projectionMatrix.fromArray(We.projectionMatrix),an.projectionMatrixInverse.copy(an.projectionMatrix).invert(),an.viewport.set(yt.x,yt.y,yt.width,yt.height),de===0&&(Q.matrix.copy(an.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),ae===!0&&Q.cameras.push(an)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let de=p.getDepthInformation(Wt[0]);de&&de.isValid&&de.texture&&f.init(de,s.renderState)}if(St&&St.includes("camera-access")&&y){t.state.unbindTexture(),p=n.getBinding();for(let de=0;de<Wt.length;de++){let We=Wt[de].camera;if(We){let yt=m[We];yt||(yt=new Va,m[We]=yt);let an=p.getCameraImage(We);yt.sourceTexture=an}}}}for(let Wt=0;Wt<R.length;Wt++){let ae=P[Wt],St=R[Wt];ae!==null&&St!==void 0&&St.update(ae,rt,l||o)}it&&it(tt,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),x=null}let Qt=new lp;Qt.setAnimationLoop(Mt),this.setAnimationLoop=function(tt){it=tt},this.dispose=function(){}}},Mv=new tn,_p=new hn;_p.set(-1,0,0,0,1,0,0,0,1);function Sv(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Zu(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,M,T,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),p(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&d(f,m,_)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?c(f,m,M,T):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Yi&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Yi&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let M=t.get(m),T=M.envMap,_=M.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(_p),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,M,T){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=T*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function d(f,m,M){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yi&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let M=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bv(i,t,e,n){let s={},r={};function o(M,T){let _=T.program;n.uniformBlockBinding(M,_,s[M.id])}function a(M,T){let _=s[M.id];_===void 0&&(x(M),_=c(M),s[M.id]=_,M.addEventListener("dispose",f));let R=T.program;n.updateUBOMapping(M,R);let P=t.render.frame;r[M.id]!==P&&(l(M),r[M.id]=P)}function c(M){let T=i.createBuffer(),_=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(M){let T=s[M.id],_=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let P=0,g=_.length;P<g;P++){let v=_[P];if(Array.isArray(v))for(let F=0,w=v.length;F<w;F++)h(v[F],P,F,R);else h(v,P,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,_,R){if(u(M,T,_,R)===!0){let P=M.__offset,g=M.value;if(Array.isArray(g)){let v=0;for(let F=0;F<g.length;F++){let w=g[F],B=y(w,!0);p(w,M.__data,v),v+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,M.__data)}}function p(M,T,_){typeof M=="number"||typeof M=="boolean"?T[_]=M:M.isMatrix3?(T[_]=M.elements[0],T[_+1]=M.elements[1],T[_+2]=M.elements[2],T[_+3]=0,T[_+4]=M.elements[3],T[_+5]=M.elements[4],T[_+6]=M.elements[5],T[_+7]=0,T[_+8]=M.elements[6],T[_+9]=M.elements[7],T[_+10]=M.elements[8],T[_+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-_),_):M.toArray(T,_)}function u(M,T,_,R){let P=M.value,g=T+"_"+_;if(Array.isArray(P)){R[g]===void 0&&(R[g]=[]);let v=R[g],F=!1;for(let w=0;w<P.length;w++)d(P[w],v,w)===!0&&(F=!0);return F}return d(P,R,g)}function d(M,T,_){if(T[_]===void 0)return typeof M=="number"||typeof M=="boolean"?T[_]=M:ArrayBuffer.isView(M)?T[_]=M.slice():T[_]=M.clone(),!0;{let R=T[_];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function x(M){let T=M.uniforms,_=0,R=16;for(let g=0,v=T.length;g<v;g++){let F=Array.isArray(T[g])?T[g]:[T[g]];for(let w=0,B=F.length;w<B;w++){let k=F[w],Q=Array.isArray(k.value)?k.value:[k.value],U=Array.isArray(T[g])||Array.isArray(k.value),et=_;for(let V=0,ct=Q.length;V<ct;V++){let q=Q[V],j=y(q,U),it=_%R,Mt=it%j.boundary,Qt=it+Mt;_+=Mt,Qt!==0&&R-Qt<j.storage&&(_+=R-Qt),V===0&&(et=_),_+=j.storage}let lt=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new lt((_-et)/Float32Array.BYTES_PER_ELEMENT),k.__offset=et}}let P=_%R;return P>0&&(_+=R-P),M.__size=_,M.__cache={},this}function y(M,T){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function f(M){let T=M.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rr=null;function Ev(){return rr===null&&(rr=new Mr(wv,16,16,Xr,Mi),rr.name="DFG_LUT",rr.minFilter=ls,rr.magFilter=ls,rr.wrapS=nr,rr.wrapT=nr,rr.generateMipmaps=!1,rr.needsUpdate=!0),rr}var Ch=class{constructor(t={}){let{canvas:e=Lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=es}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let y=d,f=new Set([Zc,Yc,qc]),m=new Set([es,Ks,ia,Tr,Hc,Wc]),M=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},R=null,P=null,g=[],v=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,B=!1,k=null,Q=null,U=null,et=null;this._outputColorSpace=os;let lt=0,V=0,ct=null,q=-1,j=null,it=new xi,Mt=new xi,Qt=null,tt=new Bt(0),rt=0,Wt=e.width,ae=e.height,St=1,xe=null,He=null,de=new xi(0,0,Wt,ae),We=new xi(0,0,Wt,ae),yt=!1,an=new Fr,ti=new vc,Sn=!1,Xn=!1,fn=new tn,li=new C,Yn=new xi,Hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function en(){return ct===null?St:1}let D=n;function It(E,G){return e.getContext(E,G)}let ln,kt,ot,Ee,Se,ve,A,S,K,Ct,ft,Nt,wt,ut,at,Rt,O,ht,st,Xt,At,Ot,ye;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Te,!1),e.addEventListener("webglcontextrestored",$e,!1),e.addEventListener("webglcontextcreationerror",te,!1),D===null){let G="webgl2";if(D=It(G,E),D===null)throw It(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(E){throw e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",$e,!1),e.removeEventListener("webglcontextcreationerror",te,!1),Qe("WebGLRenderer: "+E.message),E}function De(){ln=new Fx(D),ln.init(),At=new _v(D,ln),kt=new Ex(D,ln,t,At),ot=new gv(D,ln),kt.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),Q=D.createFramebuffer(),U=D.createFramebuffer(),et=D.createFramebuffer(),Ee=new zx(D),Se=new nv,ve=new xv(D,ln,ot,Se,kt,At,Ee),A=new Ux(w),S=new Gm(D),Ot=new bx(D,S),K=new Ox(D,S,Ee,Ot),Ct=new Gx(D,K,S,Ot,Ee),ht=new kx(D,kt,ve),at=new Tx(Se),ft=new ev(w,A,ln,kt,Ot,at),Nt=new Sv(w,Se),wt=new sv,ut=new hv(ln),O=new Sx(w,A,ot,Ct,x,c),Rt=new mv(w,Ct,kt),ye=new bv(D,Ee,kt,ot),st=new wx(D,ln,Ee),Xt=new Bx(D,ln,Ee),Ee.programs=ft.programs,w.capabilities=kt,w.extensions=ln,w.properties=Se,w.renderLists=wt,w.shadowMap=Rt,w.state=ot,w.info=Ee}y!==es&&(F=new Hx(y,e.width,e.height,a,s,r));let _t=new dd(w,D);this.xr=_t,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=ln.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ln.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E!==void 0&&(St=E,this.setSize(Wt,ae,!1))},this.getSize=function(E){return E.set(Wt,ae)},this.setSize=function(E,G,nt=!0){if(_t.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Wt=E,ae=G,e.width=Math.floor(E*St),e.height=Math.floor(G*St),nt===!0&&(e.style.width=E+"px",e.style.height=G+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(Wt*St,ae*St).floor()},this.setDrawingBufferSize=function(E,G,nt){Wt=E,ae=G,St=nt,e.width=Math.floor(E*nt),e.height=Math.floor(G*nt),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(y===es){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(it)},this.getViewport=function(E){return E.copy(de)},this.setViewport=function(E,G,nt,Z){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,G,nt,Z),ot.viewport(it.copy(de).multiplyScalar(en()).round())},this.getScissor=function(E){return E.copy(We)},this.setScissor=function(E,G,nt,Z){E.isVector4?We.set(E.x,E.y,E.z,E.w):We.set(E,G,nt,Z),ot.scissor(Mt.copy(We).multiplyScalar(en()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(E){ot.setScissorTest(yt=E)},this.setOpaqueSort=function(E){xe=E},this.setTransparentSort=function(E){He=E},this.getClearColor=function(E){return E.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,nt=!0){let Z=0;if(E){let J=!1;if(ct!==null){let zt=ct.texture.format;J=f.has(zt)}if(J){let zt=ct.texture.type,re=m.has(zt),Pt=O.getClearColor(),Jt=O.getClearAlpha(),be=Pt.r,Xe=Pt.g,_n=Pt.b;re?(M[0]=be,M[1]=Xe,M[2]=_n,M[3]=Jt,D.clearBufferuiv(D.COLOR,0,M)):(T[0]=be,T[1]=Xe,T[2]=_n,T[3]=Jt,D.clearBufferiv(D.COLOR,0,T))}else Z|=D.COLOR_BUFFER_BIT}G&&(Z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",$e,!1),e.removeEventListener("webglcontextcreationerror",te,!1),O.dispose(),wt.dispose(),ut.dispose(),ve.dispose(),Se.dispose(),A.dispose(),Ct.dispose(),K.dispose(),Ot.dispose(),ye.dispose(),ft.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Ls),_t.removeEventListener("sessionend",Zi),Pi.stop()};function Te(E){E.preventDefault(),Da("WebGLRenderer: Context Lost."),B=!0}function $e(){Da("WebGLRenderer: Context Restored."),B=!1;let E=Ee.autoReset,G=Rt.enabled,nt=Rt.autoUpdate,Z=Rt.needsUpdate,J=Rt.type;De(),Ee.autoReset=E,Rt.enabled=G,Rt.autoUpdate=nt,Rt.needsUpdate=Z,Rt.type=J}function te(E){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Dn(E){let G=E.target;G.removeEventListener("dispose",Dn),Fn(G)}function Fn(E){ei(E),Se.remove(E)}function ei(E){let G=Se.get(E).programs;G!==void 0&&(G.forEach(function(nt){ft.releaseProgram(nt)}),E.isShaderMaterial&&ft.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,nt,Z,J,zt){G===null&&(G=Hn);let re=J.isMesh&&J.matrixWorld.determinantAffine()<0,Pt=Qs(E,G,nt,Z,J);ot.setMaterial(Z,re);let Jt=nt.index,be=1;if(Z.wireframe===!0){if(Jt=K.getWireframeAttribute(nt),Jt===void 0)return;be=2}let Xe=nt.drawRange,_n=nt.attributes.position,Kt=Xe.start*be,xn=(Xe.start+Xe.count)*be;zt!==null&&(Kt=Math.max(Kt,zt.start*be),xn=Math.min(xn,(zt.start+zt.count)*be)),Jt!==null?(Kt=Math.max(Kt,0),xn=Math.min(xn,Jt.count)):_n!=null&&(Kt=Math.max(Kt,0),xn=Math.min(xn,_n.count));let ii=xn-Kt;if(ii<0||ii===1/0)return;Ot.setup(J,Z,Pt,nt,Jt);let On,Ln=st;if(Jt!==null&&(On=S.get(Jt),Ln=Xt,Ln.setIndex(On)),J.isMesh)Z.wireframe===!0?(ot.setLineWidth(Z.wireframeLinewidth*en()),Ln.setMode(D.LINES)):Ln.setMode(D.TRIANGLES);else if(J.isLine){let bi=Z.linewidth;bi===void 0&&(bi=1),ot.setLineWidth(bi*en()),J.isLineSegments?Ln.setMode(D.LINES):J.isLineLoop?Ln.setMode(D.LINE_LOOP):Ln.setMode(D.LINE_STRIP)}else J.isPoints?Ln.setMode(D.POINTS):J.isSprite&&Ln.setMode(D.TRIANGLES);if(J.isBatchedMesh)if(ln.get("WEBGL_multi_draw"))Ln.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let bi=J._multiDrawStarts,fe=J._multiDrawCounts,wi=J._multiDrawCount,pn=Jt?S.get(Jt).bytesPerElement:1,pe=Se.get(Z).currentProgram.getUniforms();for(let Pe=0;Pe<wi;Pe++)pe.setValue(D,"_gl_DrawID",Pe),Ln.render(bi[Pe]/pn,fe[Pe])}else if(J.isInstancedMesh)Ln.renderInstances(Kt,ii,J.count);else if(nt.isInstancedBufferGeometry){let bi=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,fe=Math.min(nt.instanceCount,bi);Ln.renderInstances(Kt,ii,fe)}else Ln.render(Kt,ii)};function js(E,G,nt,Z){k!==null&&E.isNodeMaterial&&k.setObject(Z,E),Sn===!0&&at.setState(E,nt,!1),E.transparent===!0&&E.side===Wi&&E.forceSinglePass===!1?(E.side=Yi,E.needsUpdate=!0,gn(E,G,Z),E.side=Hr,E.needsUpdate=!0,gn(E,G,Z),E.side=Wi):gn(E,G,Z)}this.compile=function(E,G,nt=null){nt===null&&(nt=E),k!==null&&k.renderStart(E,G,nt),P=ut.get(nt),P.init(G),v.push(P),nt.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(P.pushLight(J),J.castShadow&&P.pushShadow(J))}),E!==nt&&E.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(P.pushLight(J),J.castShadow&&P.pushShadow(J))}),P.setupLights(),k!==null&&k.updateLights(P.state.lightsArray),Xn=this.localClippingEnabled,Sn=at.init(this.clippingPlanes,Xn),Sn===!0&&at.setGlobalState(this.clippingPlanes,G),k!==null&&Rt.render(P.state.shadowsArray,nt,G);let Z=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let zt=J.material;if(zt)if(Array.isArray(zt))for(let re=0;re<zt.length;re++){let Pt=zt[re];js(Pt,nt,G,J),Z.add(Pt)}else js(zt,nt,G,J),Z.add(zt)}),P=v.pop(),k!==null&&k.renderEnd(),Z},this.compileAsync=function(E,G,nt=null){let Z=this.compile(E,G,nt);return new Promise(J=>{function zt(){if(Z.forEach(function(re){let Jt=Se.get(re).currentProgram;(Jt===void 0||Jt.isReady())&&Z.delete(re)}),Z.size===0){J(E);return}setTimeout(zt,10)}ln.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let qi=null;function Jr(E){qi&&qi(E)}function Ls(){Pi.stop()}function Zi(){Pi.start()}let Pi=new lp;Pi.setAnimationLoop(Jr),typeof self!="undefined"&&Pi.setContext(self),this.setAnimationLoop=function(E){qi=E,_t.setAnimationLoop(E),E===null?Pi.stop():Pi.start()},_t.addEventListener("sessionstart",Ls),_t.addEventListener("sessionend",Zi),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(E,G);let nt=_t.enabled===!0&&_t.isPresenting===!0,Z=F!==null&&(ct===null||nt)&&F.begin(w,ct);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(G),G=_t.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,G,ct),P=ut.get(E,v.length),P.init(G),P.state.textureUnits=ve.getTextureUnits(),v.push(P),fn.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ti.setFromArrayCamera(G):an.setFromProjectionMatrix(fn,Cs,G.reversedDepth),Xn=this.localClippingEnabled,Sn=at.init(this.clippingPlanes,Xn),R=wt.get(E,g.length),R.init(),g.push(R),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let re=w.xr.getDepthSensingMesh();re!==null&&Ns(re,G,-1/0,w.sortObjects)}Ns(E,G,0,w.sortObjects),R.finish(),k!==null&&k.updateLights(P.state.lightsArray),w.sortObjects===!0&&R.sort(xe,He),me=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,me&&O.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Sn===!0&&at.beginShadows();let J=P.state.shadowsArray;if(Rt.render(J,E,G),Sn===!0&&at.endShadows(),(Z&&F.hasRenderPass())===!1){let re=R.opaque,Pt=R.transmissive;if(P.setupLights(),G.isArrayCamera){let Jt=G.cameras;if(Pt.length>0)for(let be=0,Xe=Jt.length;be<Xe;be++){let _n=Jt[be];is(re,Pt,E,_n)}me&&O.render(E);for(let be=0,Xe=Jt.length;be<Xe;be++){let _n=Jt[be];yi(R,E,_n,_n.viewport)}}else Pt.length>0&&is(re,Pt,E,G),me&&O.render(E),yi(R,E,G)}ct!==null&&V===0&&(ve.updateMultisampleRenderTarget(ct),ve.updateRenderTargetMipmap(ct)),Z&&F.end(w),E.isScene===!0&&E.onAfterRender(w,E,G),Ot.resetDefaultState(),q=-1,j=null,v.pop(),v.length>0?(P=v[v.length-1],ve.setTextureUnits(P.state.textureUnits),Sn===!0&&at.setGlobalState(w.clippingPlanes,P.state.camera)):P=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,k!==null&&k.renderEnd()};function Ns(E,G,nt,Z){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)nt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)P.pushLight(E),E.castShadow&&P.pushShadow(E);else if(E.isSprite){let re=G.isArrayCamera?ti:an;if(!E.frustumCulled||E.intersectsFrustum(re)){Z&&Yn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fn);let Pt=Ct.update(E),Jt=E.material;Jt.visible&&R.push(E,Pt,Jt,nt,Yn.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let re=G.isArrayCamera?ti:an;if(!E.frustumCulled||E.intersectsFrustum(re)){let Pt=Ct.update(E),Jt=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Yn.copy(E.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Yn.copy(Pt.boundingSphere.center)),Yn.applyMatrix4(E.matrixWorld).applyMatrix4(fn)),Array.isArray(Jt)){let be=Pt.groups;for(let Xe=0,_n=be.length;Xe<_n;Xe++){let Kt=be[Xe],xn=Jt[Kt.materialIndex];xn&&xn.visible&&R.push(E,Pt,xn,nt,Yn.z,Kt,G)}}else Jt.visible&&R.push(E,Pt,Jt,nt,Yn.z,null,G)}}}let zt=E.children;for(let re=0,Pt=zt.length;re<Pt;re++)Ns(zt[re],G,nt,Z)}function yi(E,G,nt,Z){let{opaque:J,transmissive:zt,transparent:re}=E;P.setupLightsView(nt),Sn===!0&&at.setGlobalState(w.clippingPlanes,nt),Z&&ot.viewport(it.copy(Z)),J.length>0&&H(J,G,nt),zt.length>0&&H(zt,G,nt),re.length>0&&H(re,G,nt),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function is(E,G,nt,Z){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[Z.id]===void 0){let Kt=ln.has("EXT_color_buffer_half_float")||ln.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[Z.id]=new _i(1,1,{generateMipmaps:!0,type:Kt?Mi:es,minFilter:Er,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let zt=P.state.transmissionRenderTarget[Z.id],re=Z.viewport||it;zt.setSize(re.z*w.transmissionResolutionScale,re.w*w.transmissionResolutionScale);let Pt=w.getRenderTarget(),Jt=w.getActiveCubeFace(),be=w.getActiveMipmapLevel();w.setRenderTarget(zt),w.getClearColor(tt),rt=w.getClearAlpha(),rt<1&&w.setClearColor(16777215,.5),w.clear(),me&&O.render(nt);let Xe=w.toneMapping;w.toneMapping=sr;let _n=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),P.setupLightsView(Z),Sn===!0&&at.setGlobalState(w.clippingPlanes,Z),H(E,nt,Z),ve.updateMultisampleRenderTarget(zt),ve.updateRenderTargetMipmap(zt),ln.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let xn=0,ii=G.length;xn<ii;xn++){let On=G[xn],{object:Ln,geometry:bi,material:fe,group:wi}=On;if(fe.side===Wi&&Ln.layers.test(Z.layers)){let pn=fe.side;fe.side=Yi,fe.needsUpdate=!0,Oe(Ln,nt,Z,bi,fe,wi),fe.side=pn,fe.needsUpdate=!0,Kt=!0}}Kt===!0&&(ve.updateMultisampleRenderTarget(zt),ve.updateRenderTargetMipmap(zt))}w.setRenderTarget(Pt,Jt,be),w.setClearColor(tt,rt),_n!==void 0&&(Z.viewport=_n),w.toneMapping=Xe}function H(E,G,nt){let Z=G.isScene===!0?G.overrideMaterial:null;for(let J=0,zt=E.length;J<zt;J++){let re=E[J],{object:Pt,geometry:Jt,group:be}=re,Xe=re.material;Xe.allowOverride===!0&&Z!==null&&(Xe=Z),Pt.layers.test(nt.layers)&&Oe(Pt,G,nt,Jt,Xe,be)}}function Oe(E,G,nt,Z,J,zt){k!==null&&J.isNodeMaterial&&k.setObject(E,J),E.onBeforeRender(w,G,nt,Z,J,zt),E.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(w,G,nt,Z,E,zt),J.transparent===!0&&J.side===Wi&&J.forceSinglePass===!1?(J.side=Yi,J.needsUpdate=!0,w.renderBufferDirect(nt,G,Z,J,E,zt),J.side=Hr,J.needsUpdate=!0,w.renderBufferDirect(nt,G,Z,J,E,zt),J.side=Wi):w.renderBufferDirect(nt,G,Z,J,E,zt),E.onAfterRender(w,G,nt,Z,J,zt)}function ni(E){let G=0;for(let nt of E)nt.texture!==null&&G++;return G}function gn(E,G,nt){G.isScene!==!0&&(G=Hn);let Z=Se.get(E),J=P.state.lights,zt=P.state.shadowsArray,re=J.state.version,Pt=ft.getParameters(E,J.state,zt,G,nt,P.state.lightProbeGridArray),Jt=ft.getProgramCacheKey(Pt),be=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let Xe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=A.get(E.envMap||Z.environment,Xe),Z.envMapRotation=Z.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,be===void 0&&(E.addEventListener("dispose",Dn),be=new Map,Z.programs=be,Z.programVariants=new Map);let _n=be.get(Jt);if(_n!==void 0){if(Z.currentProgram===_n&&Z.lightsStateVersion===re)return kn(E,Pt),_n}else Pt.uniforms=ft.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,nt,Pt),E.onBeforeCompile(Pt,w),_n=ft.acquireProgram(Pt,Jt),be.set(Jt,_n),Z.uniforms=Pt.uniforms;let Kt=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Kt.clippingPlanes=at.uniform),kn(E,Pt),Z.needsLights=gs(E),Z.lightsStateVersion=re,Z.needsLights&&(Kt.ambientLightColor.value=J.state.ambient,Kt.lightProbe.value=J.state.probe,Kt.sunLights.value=J.state.sun,Kt.sunLightShadows.value=J.state.sunShadow,Kt.directionalLights.value=J.state.directional,Kt.directionalLightShadows.value=J.state.directionalShadow,Kt.spotLights.value=J.state.spot,Kt.spotLightShadows.value=J.state.spotShadow,Kt.rectAreaLights.value=J.state.rectArea,Kt.ltc_1.value=J.state.rectAreaLTC1,Kt.ltc_2.value=J.state.rectAreaLTC2,Kt.pointLights.value=J.state.point,Kt.pointLightShadows.value=J.state.pointShadow,Kt.hemisphereLights.value=J.state.hemi,Kt.sunShadowMatrix.value=J.state.sunShadowMatrix,Kt.sunShadowCascade.value=J.state.sunShadowCascade,Kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Kt.spotLightMatrix.value=J.state.spotLightMatrix,Kt.spotLightMap.value=J.state.spotLightMap,Kt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=ni(P.state.lightProbeGridArray),Z.currentProgram=_n,Z.uniformsList=null,_n}function Pn(E,G,nt,Z,J){let zt=Se.get(E),re=zt.currentProgram.id+","+Z+","+J,Pt=zt.programVariants.get(re);return Pt===void 0?(Pt=gn(E,G,nt),zt.programVariants.set(re,Pt)):(zt.currentProgram=Pt,zt.uniformsList=null,zt.outputColorSpace=Z,zt.toneMapping=J),Pt}function Us(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=sa.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function kn(E,G){let nt=Se.get(E);nt.outputColorSpace=G.outputColorSpace,nt.batching=G.batching,nt.batchingColor=G.batchingColor,nt.instancing=G.instancing,nt.instancingColor=G.instancingColor,nt.instancingMorph=G.instancingMorph,nt.skinning=G.skinning,nt.morphTargets=G.morphTargets,nt.morphNormals=G.morphNormals,nt.morphColors=G.morphColors,nt.morphTargetsCount=G.morphTargetsCount,nt.numClippingPlanes=G.numClippingPlanes,nt.numIntersection=G.numClipIntersection,nt.vertexAlphas=G.vertexAlphas,nt.vertexTangents=G.vertexTangents,nt.toneMapping=G.toneMapping}function Qs(E,G,nt,Z,J){G.isScene!==!0&&(G=Hn),ve.resetTextureUnits();let zt=G.fog,re=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Pt=ct===null?w.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Cn.workingColorSpace,Jt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,be=A.get(Z.envMap||re,Jt),Xe=Z.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,_n=!!nt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Kt=!!nt.morphAttributes.position,xn=!!nt.morphAttributes.normal,ii=!!nt.morphAttributes.color,On=sr;Z.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(On=w.toneMapping);let Ln=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,bi=Ln!==void 0?Ln.length:0,fe=Se.get(Z),wi=P.state.lights;if(Sn===!0&&(Xn===!0||E!==j)){let Ke=E===j&&Z.id===q;at.setState(Z,E,Ke)}let pn=!1,pe=!1;Z.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==wi.state.version||J.isBatchedMesh&&fe.batching===!1||!J.isBatchedMesh&&fe.batching===!0||J.isBatchedMesh&&fe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&fe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&fe.instancing===!1||!J.isInstancedMesh&&fe.instancing===!0||J.isSkinnedMesh&&fe.skinning===!1||!J.isSkinnedMesh&&fe.skinning===!0||J.isInstancedMesh&&fe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&fe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&fe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&fe.instancingMorph===!1&&J.morphTexture!==null||fe.envMap!==be||Z.fog===!0&&fe.fog!==zt||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==at.numPlanes||fe.numIntersection!==at.numIntersection)||fe.vertexAlphas!==Xe||fe.vertexTangents!==_n||fe.morphTargets!==Kt||fe.morphNormals!==xn||fe.morphColors!==ii||fe.morphTargetsCount!==bi||fe.numLightProbeGrids!==ni(P.state.lightProbeGridArray)?pn=!0:(fe.outputColorSpace!==Pt||fe.toneMapping!==On)&&(pe=!0):(pn=!0,fe.__version=Z.version);let Pe=fe.currentProgram;(pn===!0||pe===!0)&&(Pe=pe===!0?Pn(Z,G,J,Pt,On):gn(Z,G,J),k&&Z.isNodeMaterial&&k.onUpdateProgram(Z,Pe,fe));let Mn=!1,Be=!1,si=!1,Ut=Pe.getUniforms(),ri=fe.uniforms;if(ot.useProgram(Pe.program)&&(Mn=!0,Be=!0,si=!0),Z.id!==q&&(q=Z.id,Be=!0),Mn||j!==E){ot.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ut.setValue(D,"projectionMatrix",E.projectionMatrix),Ut.setValue(D,"viewMatrix",E.matrixWorldInverse);let vn=Ut.map.cameraPosition;vn!==void 0&&vn.setValue(D,li.setFromMatrixPosition(E.matrixWorld)),kt.logarithmicDepthBuffer&&Ut.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ut.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,Be=!0,si=!0)}if(fe.needsLights&&(wi.state.sunShadowMap.length>0&&Ut.setValue(D,"sunShadowMap",wi.state.sunShadowMap,ve),wi.state.directionalShadowMap.length>0&&Ut.setValue(D,"directionalShadowMap",wi.state.directionalShadowMap,ve),wi.state.spotShadowMap.length>0&&Ut.setValue(D,"spotShadowMap",wi.state.spotShadowMap,ve),wi.state.pointShadowMap.length>0&&Ut.setValue(D,"pointShadowMap",wi.state.pointShadowMap,ve)),J.isSkinnedMesh){Ut.setOptional(D,J,"bindMatrix"),Ut.setOptional(D,J,"bindMatrixInverse");let Ke=J.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Ut.setValue(D,"boneTexture",Ke.boneTexture,ve))}J.isBatchedMesh&&(Ut.setOptional(D,J,"batchingTexture"),Ut.setValue(D,"batchingTexture",J._matricesTexture,ve),Ut.setOptional(D,J,"batchingIdTexture"),Ut.setValue(D,"batchingIdTexture",J._indirectTexture,ve),Ut.setOptional(D,J,"batchingColorTexture"),J._colorsTexture!==null&&Ut.setValue(D,"batchingColorTexture",J._colorsTexture,ve));let zi=nt.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&ht.update(J,nt,Pe),(Be||fe.receiveShadow!==J.receiveShadow)&&(fe.receiveShadow=J.receiveShadow,Ut.setValue(D,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(ri.envMapIntensity.value=G.environmentIntensity),ri.dfgLUT!==void 0&&(ri.dfgLUT.value=Ev()),Be){if(Ut.setValue(D,"toneMappingExposure",w.toneMappingExposure),fe.needsLights&&cn(ri,si),zt&&Z.fog===!0&&Nt.refreshFogUniforms(ri,zt),Nt.refreshMaterialUniforms(ri,Z,St,ae,P.state.transmissionRenderTarget[E.id]),fe.needsLights&&fe.numLightProbeGrids>0){let Ke=_,vn=0;for(let ki of P.state.lightProbeGridArray)ki.texture!==null&&(Ke.textures[vn]=ki.texture,Ke.min[vn]=ki.boundingBox.min,Ke.max[vn]=ki.boundingBox.max,Ke.resolution[vn]=ki.resolution,vn++);for(let ki in Ke)Ke[ki].length=vn;ri.probesSH.value=Ke.textures,ri.probesMin.value=Ke.min,ri.probesMax.value=Ke.max,ri.probesResolution.value=Ke.resolution}sa.upload(D,Us(fe),ri,ve)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(sa.upload(D,Us(fe),ri,ve),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ut.setValue(D,"center",J.center),Ut.setValue(D,"modelViewMatrix",J.modelViewMatrix),Ut.setValue(D,"normalMatrix",J.normalMatrix),Ut.setValue(D,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Ke=Z.uniformsGroups;for(let vn=0,ki=Ke.length;vn<ki;vn++){let Ni=Ke[vn];ye.update(Ni,Pe),ye.bind(Ni,Pe)}}return Pe}function cn(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function gs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return lt},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(E,G,nt){let Z=Se.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Se.get(E.texture).__webglTexture=G,Se.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:nt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let nt=Se.get(E);nt.__webglFramebuffer=G,nt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,nt=0){ct=E,lt=G,V=nt;let Z=null,J=!1,zt=!1;if(E){let Pt=Se.get(E);if(Pt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(D.FRAMEBUFFER,Pt.__webglFramebuffer),it.copy(E.viewport),Mt.copy(E.scissor),Qt=E.scissorTest,ot.viewport(it),ot.scissor(Mt),ot.setScissorTest(Qt),q=-1;return}else if(Pt.__webglFramebuffer===void 0)ve.setupRenderTarget(E);else if(Pt.__hasExternalTextures)ve.rebindTextures(E,Se.get(E.texture).__webglTexture,Se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xe=E.depthTexture;if(Pt.__boundDepthTexture!==Xe){if(Xe!==null&&Se.has(Xe)&&(E.width!==Xe.image.width||E.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(E)}}let Jt=E.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(zt=!0);let be=Se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(be[G])?Z=be[G][nt]:Z=be[G],J=!0):E.samples>0&&ve.useMultisampledRTT(E)===!1?Z=Se.get(E).__webglMultisampledFramebuffer:Array.isArray(be)?Z=be[nt]:Z=be,it.copy(E.viewport),Mt.copy(E.scissor),Qt=E.scissorTest}else it.copy(de).multiplyScalar(St).floor(),Mt.copy(We).multiplyScalar(St).floor(),Qt=yt;if(nt!==0&&(Z=Q),ot.bindFramebuffer(D.FRAMEBUFFER,Z)&&ot.drawBuffers(E,Z),ot.viewport(it),ot.scissor(Mt),ot.setScissorTest(Qt),J){let Pt=Se.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pt.__webglTexture,nt)}else if(zt){let Pt=G;for(let Jt=0;Jt<E.textures.length;Jt++){let be=Se.get(E.textures[Jt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Jt,be.__webglTexture,nt,Pt)}}else if(E!==null&&nt!==0){let Pt=Se.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pt.__webglTexture,nt)}q=-1};function hr(E){let G=Se.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=kt.textureFormatReadable(E.format),G.__typeReadable=kt.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,nt,Z,J,zt,re,Pt=0){if(!(E&&E.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&re!==void 0&&(Jt=Jt[re],Array.isArray(Jt)&&(Jt=Jt[0])),Jt){ot.bindFramebuffer(D.FRAMEBUFFER,Jt);try{let be=E.textures[Pt],Xe=be.format,_n=be.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Pt);let Kt=hr(be);if(Kt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-Z&&nt>=0&&nt<=E.height-J&&D.readPixels(G,nt,Z,J,At.convert(Xe),At.convert(_n),zt)}finally{let be=ct!==null?Se.get(ct).__webglFramebuffer:null;ot.bindFramebuffer(D.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(E,G,nt,Z,J,zt,re,Pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&re!==void 0&&(Jt=Jt[re],Array.isArray(Jt)&&(Jt=Jt[0])),Jt)if(G>=0&&G<=E.width-Z&&nt>=0&&nt<=E.height-J){ot.bindFramebuffer(D.FRAMEBUFFER,Jt);let be=E.textures[Pt],Xe=be.format,_n=be.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Pt);let Kt=hr(be);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xn=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,xn),D.bufferData(D.PIXEL_PACK_BUFFER,zt.byteLength,D.STREAM_READ),D.readPixels(G,nt,Z,J,At.convert(Xe),At.convert(_n),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let ii=ct!==null?Se.get(ct).__webglFramebuffer:null;ot.bindFramebuffer(D.FRAMEBUFFER,ii);let On=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Uf(D,On,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,xn),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,zt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(xn),D.deleteSync(On),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,nt=0){let Z=Math.pow(2,-nt),J=Math.floor(E.image.width*Z),zt=Math.floor(E.image.height*Z),re=G!==null?G.x:0,Pt=G!==null?G.y:0;ve.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,nt,0,0,re,Pt,J,zt),ot.unbindTexture()},this.copyTextureToTexture=function(E,G,nt=null,Z=null,J=0,zt=0){let re,Pt,Jt,be,Xe,_n,Kt,xn,ii,On=E.isCompressedTexture?E.mipmaps[zt]:E.image;if(nt!==null)re=nt.max.x-nt.min.x,Pt=nt.max.y-nt.min.y,Jt=nt.isBox3?nt.max.z-nt.min.z:1,be=nt.min.x,Xe=nt.min.y,_n=nt.isBox3?nt.min.z:0;else{let Ut=Math.pow(2,-J);re=Math.floor(On.width*Ut),Pt=Math.floor(On.height*Ut),E.isDataArrayTexture?Jt=On.depth:E.isData3DTexture?Jt=Math.floor(On.depth*Ut):Jt=1,be=0,Xe=0,_n=0}Z!==null?(Kt=Z.x,xn=Z.y,ii=Z.z):(Kt=0,xn=0,ii=0);let Ln=At.convert(G.format),bi=At.convert(G.type),fe;G.isData3DTexture?(ve.setTexture3D(G,0),fe=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ve.setTexture2DArray(G,0),fe=D.TEXTURE_2D_ARRAY):(ve.setTexture2D(G,0),fe=D.TEXTURE_2D),ot.activeTexture(D.TEXTURE0),ot.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),ot.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ot.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let wi=ot.getParameter(D.UNPACK_ROW_LENGTH),pn=ot.getParameter(D.UNPACK_IMAGE_HEIGHT),pe=ot.getParameter(D.UNPACK_SKIP_PIXELS),Pe=ot.getParameter(D.UNPACK_SKIP_ROWS),Mn=ot.getParameter(D.UNPACK_SKIP_IMAGES);ot.pixelStorei(D.UNPACK_ROW_LENGTH,On.width),ot.pixelStorei(D.UNPACK_IMAGE_HEIGHT,On.height),ot.pixelStorei(D.UNPACK_SKIP_PIXELS,be),ot.pixelStorei(D.UNPACK_SKIP_ROWS,Xe),ot.pixelStorei(D.UNPACK_SKIP_IMAGES,_n);let Be=E.isDataArrayTexture||E.isData3DTexture,si=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let Ut=Se.get(E),ri=Se.get(G),zi=Se.get(Ut.__renderTarget),Ke=Se.get(ri.__renderTarget);ot.bindFramebuffer(D.READ_FRAMEBUFFER,zi.__webglFramebuffer),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let vn=0;vn<Jt;vn++)Be&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(E).__webglTexture,J,_n+vn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(G).__webglTexture,zt,ii+vn)),D.blitFramebuffer(be,Xe,be+re,Xe+Pt,Kt,xn,Kt+re,xn+Pt,D.DEPTH_BUFFER_BIT,D.NEAREST);ot.bindFramebuffer(D.READ_FRAMEBUFFER,null),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||Se.has(E)){let Ut=Se.get(E),ri=Se.get(G);ot.bindFramebuffer(D.READ_FRAMEBUFFER,U),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,et);for(let zi=0;zi<Jt;zi++)Be?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.__webglTexture,J,_n+zi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ut.__webglTexture,J),si?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ri.__webglTexture,zt,ii+zi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ri.__webglTexture,zt),J!==0?D.blitFramebuffer(be,Xe,be+re,Xe+Pt,Kt,xn,Kt+re,xn+Pt,D.COLOR_BUFFER_BIT,D.NEAREST):si?D.copyTexSubImage3D(fe,zt,Kt,xn,ii+zi,be,Xe,re,Pt):D.copyTexSubImage2D(fe,zt,Kt,xn,be,Xe,re,Pt);ot.bindFramebuffer(D.READ_FRAMEBUFFER,null),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else si?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(fe,zt,Kt,xn,ii,re,Pt,Jt,Ln,bi,On.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(fe,zt,Kt,xn,ii,re,Pt,Jt,Ln,On.data):D.texSubImage3D(fe,zt,Kt,xn,ii,re,Pt,Jt,Ln,bi,On):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,zt,Kt,xn,re,Pt,Ln,bi,On.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,zt,Kt,xn,On.width,On.height,Ln,On.data):D.texSubImage2D(D.TEXTURE_2D,zt,Kt,xn,re,Pt,Ln,bi,On);ot.pixelStorei(D.UNPACK_ROW_LENGTH,wi),ot.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pn),ot.pixelStorei(D.UNPACK_SKIP_PIXELS,pe),ot.pixelStorei(D.UNPACK_SKIP_ROWS,Pe),ot.pixelStorei(D.UNPACK_SKIP_IMAGES,Mn),zt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&D.generateMipmap(fe),ot.unbindTexture()},this.initRenderTarget=function(E){Se.get(E).__webglFramebuffer===void 0&&ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ve.setTextureCube(E,0):E.isData3DTexture?ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ve.setTexture2DArray(E,0):ve.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){lt=0,V=0,ct=null,ot.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Cn._getUnpackColorSpace()}};var vp={type:"change"},pd={type:"start"},Mp={type:"end"},Ih=new Ur,yp=new as,Tv=Math.cos(70*pi.DEG2RAD),Oi=new C,ms=2*Math.PI,Kn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fd=1e-6,Dh=class extends $a{constructor(t,e=null){super(t,e),this.state=Kn.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gr.ROTATE,MIDDLE:Gr.DOLLY,RIGHT:Gr.PAN},this.touches={ONE:Vr.ROTATE,TWO:Vr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Ai,this._lastTargetPosition=new C,this._quat=new Ai().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wr,this._sphericalDelta=new wr,this._scale=1,this._panOffset=new C,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new C,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Cv.bind(this),this._onPointerDown=Av.bind(this),this._onPointerUp=Rv.bind(this),this._onContextMenu=Fv.bind(this),this._onMouseWheel=Dv.bind(this),this._onKeyDown=Lv.bind(this),this._onTouchStart=Nv.bind(this),this._onTouchMove=Uv.bind(this),this._onMouseDown=Pv.bind(this),this._onMouseMove=Iv.bind(this),this._interceptControlDown=Ov.bind(this),this._interceptControlUp=Bv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Kn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vp),this.update(),this.state=Kn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Oi.copy(e).sub(this.target),Oi.applyQuaternion(this._quat),this._spherical.setFromVector3(Oi),this.autoRotate&&this.state===Kn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ms:n>Math.PI&&(n-=ms),s<-Math.PI?s+=ms:s>Math.PI&&(s-=ms),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Oi.setFromSpherical(this._spherical),Oi.applyQuaternion(this._quatInverse),e.copy(this.target).add(Oi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Oi.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new C(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Oi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ih.origin.copy(this.object.position),Ih.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ih.direction))<Tv?this.object.lookAt(this.target):(yp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ih.intersectPlane(yp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>fd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fd||this._lastTargetPosition.distanceToSquared(this.target)>fd?(this.dispatchEvent(vp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ms/60*this.autoRotateSpeed*t:ms/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Oi.setFromMatrixColumn(e,0),Oi.multiplyScalar(-t),this._panOffset.add(Oi)}_panUp(t,e){this.screenSpacePanning===!0?Oi.setFromMatrixColumn(e,1):(Oi.setFromMatrixColumn(e,0),Oi.crossVectors(this.object.up,Oi)),Oi.multiplyScalar(t),this._panOffset.add(Oi)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Oi.copy(s).sub(this.target);let r=Oi.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ms*this._rotateDelta.x/e.clientHeight),this._rotateUp(ms*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ms*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ms*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ms*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ms*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ms*this._rotateDelta.x/e.clientHeight),this._rotateUp(ms*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ne,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Av(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Cv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Rv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mp),this.state=Kn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Pv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Gr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Kn.DOLLY;break;case Gr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Kn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Kn.ROTATE}break;case Gr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Kn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Kn.PAN}break;default:this.state=Kn.NONE}this.state!==Kn.NONE&&this.dispatchEvent(pd)}function Iv(i){switch(this.state){case Kn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Kn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Dv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Kn.NONE||(i.preventDefault(),this.dispatchEvent(pd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Mp))}function Lv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Nv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Vr.ROTATE:if(this.enableRotate===!1){this.state=Kn.NONE;break}this._handleTouchStartRotate(i),this.state=Kn.TOUCH_ROTATE;break;case Vr.PAN:if(this.enablePan===!1){this.state=Kn.NONE;break}this._handleTouchStartPan(i),this.state=Kn.TOUCH_PAN;break;default:this.state=Kn.NONE}break;case 2:switch(this.touches.TWO){case Vr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Kn.TOUCH_DOLLY_PAN;break;case Vr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Kn.TOUCH_DOLLY_ROTATE;break;default:this.state=Kn.NONE}break;default:this.state=Kn.NONE}this.state!==Kn.NONE&&this.dispatchEvent(pd)}function Uv(i){switch(this._trackPointer(i),this.state){case Kn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Kn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Kn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Kn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Kn.NONE}}function Fv(i){this.enabled!==!1&&i.preventDefault()}function Ov(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vl(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Zn;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let p=i[h],u=0,d=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in p.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(p.attributes[x]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in p.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(p.morphAttributes[x]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=p.index.count;else if(p.attributes.position!==void 0)x=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,h),l+=x}}if(e){let h=0,p=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let x=0;x<d.count;++x)p.push(d.getX(x)+h);h+=i[u].attributes.position.count}c.setIndex(p)}for(let h in r){let p=Sp(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<p;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let x=Sp(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}}return c}function Sp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ps(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let p=c/e;for(let u=0,d=h.count;u<d;u++)for(let x=0;x<e;x++){let y=h.getComponent(u,x);a.setComponent(u+p,x,y)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function ar(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function Yr(i){let t=i>>>0||1;return()=>(t=t*16807%2147483647)/2147483647}function yl(i,t,e,n){let s=i.attributes.position.count,r=new Float32Array(s*3),o=i.attributes.position;for(let a=0;a<s;a++){let c=1+(ar(a*3.1+n+o.getY(a)*7)-.5)*e;r[a*3]=t.r*c,r[a*3+1]=t.g*c,r[a*3+2]=t.b*c}return i.setAttribute("color",new rn(r,3)),i}function ho(i){let t=i.index?i.toNonIndexed():i;return t.attributes.uv||t.setAttribute("uv",new rn(new Float32Array(t.attributes.position.count*2),2)),t}function md(i){let t=Yr(i*977+13),e=[],n=new zn(.018,.03,.22,6,1);n.translate(0,.11,0),e.push(yl(ho(n),new Bt("#4A3A2E"),.2,i));let s=8;for(let o=0;o<s;o++){let a=o/(s-1),c=.27*(1-a*.86)*(.9+t()*.2),l=.2*(1-a*.35),h=new io(c,l,11,2,!0),p=h.attributes.position;for(let d=0;d<p.count;d++){let x=p.getY(d);if(x<l/2-.001){let y=p.getX(d),f=p.getZ(d),m=Math.atan2(f,y),M=1+(ar(m*5.3+o*17+i)-.5)*.45;p.setX(d,y*M),p.setZ(d,f*M),p.setY(d,x-(x<-l/2+.001?.035*M:0))}}h.rotateY(t()*6.28),h.translate((t()-.5)*.01,.16+a*.72+l/2,(t()-.5)*.01),h.computeVertexNormals();let u=new Bt("#2E4536").lerp(new Bt("#3D5A45"),a*.6);e.push(yl(ho(h),u,.22,i+o))}let r=vl(e);return r.computeBoundingSphere(),r}function bp(i){let t=Yr(i*31+7),e=[],n=new zn(.022,.04,.78,7,14);n.translate(0,.39,0);let s=n.attributes.position,r=[];for(let o=0;o<s.count;o++){let a=s.getY(o),c=Math.atan2(s.getZ(o),s.getX(o)),h=ar(Math.floor(a*26)*3.7+Math.floor((c+3.2)*1.4)*11+i)>.8||a<.05?.16:.9+ar(o+i)*.06;r.push(h,h*.985,h*.96)}n.setAttribute("color",new rn(r,3)),e.push(ho(n));for(let o=0;o<3;o++){let a=new zn(.006,.012,.28,5,1);a.translate(0,.14,0),a.rotateZ(.7+t()*.3),a.rotateY(o*2.1+t()),a.translate(0,.42+o*.1,0),e.push(yl(ho(a),new Bt("#D9D4CA"),.2,i+o))}return vl(e)}function Lh(i,t,e,n,s){let r=Yr(i*53+3),o=[];for(let a=0;a<t;a++){let c=new Ko(n*(.7+r()*.45),1),l=c.attributes.position;for(let u=0;u<l.count;u++){let d=1+(ar(l.getX(u)*13+l.getY(u)*7+l.getZ(u)*5+a+i)-.5)*.35;l.setXYZ(u,l.getX(u)*d,l.getY(u)*d*.9,l.getZ(u)*d)}let h=r()*6.28,p=e*Math.sqrt(r());c.translate(Math.cos(h)*p,s+r()*e*1.3,Math.sin(h)*p),c.computeVertexNormals(),o.push(yl(ho(c),new Bt(1,1,1),.25,i+a))}return vl(o)}function wp(){let i=new Hi(.075,.2,1,3),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=(t.getY(e)+.1)/.2;t.setX(e,t.getX(e)*(1-n*.85)),t.setZ(e,n*n*.05),t.setY(e,n*.2)}return i.computeVertexNormals(),i}function gd(i,t,e,n,s){let r=[],o=[],a=Yr(n);for(let l=0;l<=s;l++){let h=l/s*Math.PI*2,p=Math.sin(h*3+n)*.5+Math.sin(h*7.3+n*2)*.3,u=(l%2?.35:1)*(.6+a()*.6),d=t+p*e+u*e*.9,x=Math.cos(h)*i,y=Math.sin(h)*i;r.push(x,-4,y,x,d,y)}for(let l=0;l<s;l++){let h=l*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}let c=new Zn;return c.setAttribute("position",new rn(r,3)),c.setIndex(o),c.computeVertexNormals(),c}function Ep(i){let t=Yr(i*71+5),e=[],n=new C(0,1,0),s=new Bt("#E4E8EC"),r=new Bt("#6E655E"),o=new Bt("#F4F6F8"),a=(l,h,p,u,d)=>{let x=new C().subVectors(h,l),y=x.length(),f=new zn(u,p,y,5,1,!0);f.translate(0,y/2,0);let m=new C().copy(x).normalize(),M=new C().crossVectors(n,m),T=Math.acos(pi.clamp(n.dot(m),-1,1));M.lengthSq()>1e-8&&f.applyMatrix4(new tn().makeRotationAxis(M.normalize(),T)),f.translate(l.x,l.y,l.z);let _=f.attributes.position,R=[];for(let P=0;P<_.count;P++){let g=pi.clamp((_.getY(P)-l.y)/Math.max(.001,h.y-l.y+.001),0,1),v=d.clone().lerp(s,.35+g*.6);R.push(v.r,v.g,v.b)}f.setAttribute("color",new rn(R,3)),e.push(ho(f))},c=4;for(let l=0;l<c;l++){let h=l/c*Math.PI*2+t()*.6,p=new C(0,.46+l*.05,0),u=new C(Math.cos(h)*.2,.86+t()*.1,Math.sin(h)*.2);a(p,u,.011,.004,r);for(let d=0;d<9;d++){let x=.25+d/9*.7,y=new C().lerpVectors(p,u,x),f=h+(t()-.5)*2.2,m=.09+t()*.1,M=new C(y.x+Math.cos(f)*m,y.y+.03+t()*.09,y.z+Math.sin(f)*m);a(y,M,.0045,.0015,r);let T=new C(M.x+Math.cos(f)*.03,M.y-.08-t()*.06,M.z+Math.sin(f)*.03);if(a(M,T,.0016,8e-4,r),d%3===1){let _=new Ko(.018+t()*.012,0);_.scale(1.4,.6,1.4),_.translate(y.x,y.y+.012,y.z),e.push(yl(ho(_),o,.04,d))}}}return vl(e)}var Cr=i=>i<=0?0:i>=1?1:i*i*(3-2*i),uo=(i,t,e)=>Cr((i-t)/(e-t)),Nh=(i,t,e)=>i+(t-i)*e,Tp=[.55,-.75,-2.05,-3.35];function Ap(i,t){let e={crane:new Vt({color:new Bt("#FFC014"),roughness:.45,metalness:.25}),cab:new Vt({color:new Bt("#ECEBE6"),roughness:.35,metalness:.2}),dark:new Vt({color:new Bt("#26282C"),roughness:.6,metalness:.3}),tyre:new Vt({color:new Bt("#1C1D20"),roughness:.9}),rim:new Vt({color:new Bt("#B9BDC3"),roughness:.3,metalness:.8}),glass:new Vt({color:new Bt("#3A4A58"),roughness:.05,metalness:.7}),bed:new Vt({color:new Bt("#6F7378"),roughness:.7,metalness:.3}),wood:new Vt({color:new Bt("#9B7350"),roughness:.85}),light:new Vt({color:new Bt("#FFF6DC"),emissive:new Bt("#FFE7B0"),emissiveIntensity:.6}),stripe:new Vt({color:new Bt("#D9442E"),roughness:.6}),cable:new Vt({color:new Bt("#2A2A2A"),roughness:.6})},n=(V,ct,q,j,it,Mt,Qt,tt)=>{let rt=new ze(new Le(V,ct,q),Qt);return rt.position.set(j,it,Mt),rt.castShadow=rt.receiveShadow=!0,(tt||r).add(rt),rt},s=new Je,r=new Je;s.add(r),n(1,.28,8.2,0,.82,-.2,e.dark),n(2.35,1.45,1.75,0,1.75,3.25,e.cab),n(2.35,.35,1.85,0,1,3.3,e.dark),n(2.2,.62,.05,0,2.05,4.14,e.glass),n(.05,.5,1,1.18,2.1,3.35,e.glass),n(.05,.5,1,-1.18,2.1,3.35,e.glass),n(2,.32,.06,0,1.25,4.16,e.dark),n(2.45,.22,.25,0,.82,4.2,e.dark),n(.3,.14,.05,-.85,1.12,4.18,e.light),n(.3,.14,.05,.85,1.12,4.18,e.light),n(2.35,.08,1.75,0,2.5,3.25,e.crane),n(.06,.3,.2,1.3,2.2,3.9,e.dark),n(.06,.3,.2,-1.3,2.2,3.9,e.dark),n(2.4,.16,5.7,0,1.22,-1.55,e.bed);for(let V of[-1,1])n(.06,.42,5.7,V*1.17,1.5,-1.55,e.bed);n(2.4,.42,.06,0,1.5,-4.38,e.bed),n(2.4,.06,.06,0,1.72,-4.38,e.stripe);let o=[];for(let V of[3.2,-2.1,-3.45])for(let ct of[-1,1]){let q=new Je;q.position.set(ct*1.05,.52,V);let j=new ze(new zn(.52,.52,.36,18),e.tyre);j.rotation.z=Math.PI/2,j.castShadow=!0;let it=new ze(new zn(.28,.28,.38,10),e.rim);it.rotation.z=Math.PI/2,q.add(j,it),r.add(q),o.push(q)}let a=Tp.map(V=>{let ct=Ml(e.wood,i,t);return ct.position.set(0,1.3,V),r.add(ct),ct}),c=[];for(let V of[-1,1]){let ct=new Je;ct.position.set(0,.9,1.95);let q=new ze(new Le(1.3,.2,.24),e.crane);q.position.x=V*.65,q.castShadow=!0;let j=new ze(new Le(.14,.9,.14),e.crane);j.position.set(V*1.25,-.45,0);let it=new ze(new Le(.42,.06,.42),e.dark);it.position.set(V*1.25,-.88,0);let Mt=new ze(new Le(.32,.21,.05),e.stripe);Mt.position.set(V*1.2,0,.13),ct.add(q,j,it,Mt),ct.userData.sx=V,ct.userData.leg=j,ct.userData.pad=it,r.add(ct),c.push(ct)}let l=new Je;l.position.set(0,1.35,2.15),r.add(l),n(.9,.35,.9,0,.17,0,e.crane,l);let h=new ze(new zn(.2,.26,1.3,14),e.crane);h.position.y=.95,h.castShadow=!0,l.add(h);let p=1.55,u=new Je;u.position.set(0,p,0),l.add(u);let d=new ze(new Le(.26,.3,3.6),e.crane);d.position.z=-1.8,d.castShadow=!0,u.add(d);let x=new Je;x.position.z=-3.4,u.add(x);let y=new ze(new Le(.18,.2,4.4),e.crane);y.position.z=-.2,y.castShadow=!0,x.add(y);let f=2.4,m=new Je;m.position.z=-f,x.add(m);let M=new Je;m.add(M);let T=new ze(new Le(.025,1,.025),e.cable);M.add(T);let _=new ze(new Le(.16,.22,.12),e.dark);M.add(_);let R=new Je;M.add(R);let P=new ze(new zn(.06,.06,1.2,8),e.rim);P.castShadow=!0,l.add(P);let g=0,v=null,F=0;function w(V,ct){let q=0,j=[];for(let Mt=1;Mt<V.length;Mt++){let Qt=Math.hypot(V[Mt][0]-V[Mt-1][0],V[Mt][1]-V[Mt-1][1]);j.push(Qt),q+=Qt}let it=ct*q;for(let Mt=0;Mt<j.length;Mt++){if(it<=j[Mt]||Mt===j.length-1){let Qt=j[Mt]?Math.min(1,it/j[Mt]):0,tt=V[Mt],rt=V[Mt+1];return[tt[0]+(rt[0]-tt[0])*Qt,tt[1]+(rt[1]-tt[1])*Qt,Mt,Qt,ct*q]}it-=j[Mt]}}let B=(V,ct,q)=>{let j=ct-V;for(;j>Math.PI;)j-=2*Math.PI;for(;j<-Math.PI;)j+=2*Math.PI;return V+j*q};function k(V,ct,q,j){v===null&&(v=s.position.x);let it=j+1.05,Mt=v;s.visible=V>.001&&ct<.999;let Qt=Mt,tt=q,rt=0,Wt=0;if(ct>.4){let St=uo(ct,.4,1),xe=Math.min(1,St/.45),He=Math.min(1,Math.max(0,(St-.45)/.15)),de=Math.max(0,(St-.6)/.4);tt=q+(it-2.5-q)*Cr(xe),He>0&&(rt=B(0,-Math.PI/2+Math.PI,Cr(He)),Qt=Mt+2.5*Cr(He),tt=it-2.5+2.5*Math.sin(Cr(He)*Math.PI/2)),de>0&&(rt=Math.PI/2,Qt=Mt+2.5+70*de*de,tt=it),Wt=Math.abs(tt-q)+Math.abs(Qt-Mt)}else if(V<.65){let St=uo(V,0,.65),xe=Math.min(1,St/.45),He=Math.min(1,Math.max(0,(St-.45)/.15)),de=Math.max(0,(St-.6)/.4);rt=-Math.PI/2,Qt=Mt+2.5+70*(1-xe)*(1-xe),tt=it,He>0&&(rt=B(-Math.PI/2,0,Cr(He)),Qt=Mt+2.5*(1-Math.sin(Cr(He)*Math.PI/2)),tt=it+2.5*(1-Math.cos(Cr(He)*Math.PI/2))),de>0&&(rt=0,Qt=Mt,tt=it+2.5+(q-it-2.5)*Cr(de)),Wt=100-(Math.abs(Qt-Mt)+Math.abs(tt-q))}s.position.x=Qt,s.position.z=tt,s.rotation.y=rt,o.forEach(St=>St.rotation.x=Wt/.52);let ae=uo(V,.65,1)*(1-uo(ct,0,.4));return c.forEach(St=>{let xe=uo(ae,0,.5);St.position.x=St.userData.sx*.95*xe,St.userData.leg.scale.y=.2+.8*uo(ae,.3,.6),St.userData.leg.position.y=-.45*St.userData.leg.scale.y,St.userData.pad.position.y=-.9*St.userData.leg.scale.y+.02}),g=uo(ae,.4,1),g}let Q=new C,U=new C;function et(V,ct,q){s.updateMatrixWorld(!0),l.updateMatrixWorld(!0);let j=0,it=pi.degToRad(3),Mt=0,Qt=.35;if(V){Q.copy(V),r.worldToLocal(Q),U.set(l.position.x,l.position.y+p,l.position.z);let ae=Q.x-U.x,St=Q.z-U.z;j=Math.atan2(-ae,-St);let xe=Math.max(.5,Math.hypot(ae,St)),He=Q.y+ct-U.y,de=Math.hypot(xe,Math.max(.3,He));Mt=pi.clamp(de-(3.4+f),0,2);let We=3.4+f+Mt;it=Math.acos(Math.min(1,xe/We));let yt=U.y+Math.sin(it)*We;Qt=Math.max(.3,yt-Q.y-.2)}let tt=q;l.rotation.y=Nh(0,j,tt),u.rotation.x=Nh(pi.degToRad(3),it,tt);let rt=Nh(0,Mt,tt);x.position.z=-3.4-rt;let Wt=Nh(.35,Qt,tt);M.rotation.x=-u.rotation.x,T.scale.y=Wt,T.position.y=-Wt/2,_.position.y=-Wt-.08,R.position.y=-Wt-.2,P.position.set(0,1.1+Math.sin(u.rotation.x)*.6,-.55),P.rotation.x=-.6+u.rotation.x*.7}let lt=new C;return{group:s,pose:k,aim:et,sling:R,setBase(V){v=V,s.position.x=V},setCargo(V){a.forEach((ct,q)=>ct.visible=q<V)},cargoVis(V){a.forEach((ct,q)=>ct.visible=V(q))},bedSlot(V,ct){return(ct||lt).set(0,1.3,Tp[V]).applyMatrix4((s.updateMatrixWorld(!0),r.matrixWorld))},hookPoint(V){return R.updateWorldMatrix(!0,!1),(V||lt).setFromMatrixPosition(R.matrixWorld)},boomPoints(){s.updateMatrixWorld(!0);let V=[];for(let ct=0;ct<=12;ct++){let q=ct/12,j=3.4+f+(-3.4-x.position.z);V.push(new C(0,0,-j*q).applyMatrix4(u.matrixWorld))}return V}}}function Ml(i,t,e){let n=new Je,s=new ze(new Le(1.2,.14,1),i);s.position.y=.07,s.castShadow=s.receiveShadow=!0;let r=new Je;r.position.y=.14,n.add(s,r);let o=new ze(new Le(1.15,.95,.95),t);o.position.y=.475,o.castShadow=o.receiveShadow=!0;let a=new ze(new Le(1.2,1,1),e);return a.position.y=.5,r.add(o,a),n.userData.stack=r,n.userData.film=a,n}var us=(i,t,e)=>i+(t-i)*e,Uh=(i,t,e)=>{let n=t-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*e},Fh=i=>i<0?0:i>1?1:i,Un=i=>(i=Fh(i),i*i*(3-2*i)),dn=(i,t,e)=>Fh((i-t)/(e-t)),En=i=>new Bt(i),zv=new C(0,-1,0);function Cp(){let i=new Je;i.name="life";let t=new Yo(.5,1,4,10),e=new ts(.5,14,10),n=new zn(.5,.43,1,10,1),s=160,r=new Vt({color:16777215,roughness:.82}),o=new Di(t,r,s),a=new Di(e,r,s),c=new Di(n,r,s);[o,a,c].forEach(b=>{b.instanceMatrix.setUsage(pl),b.frustumCulled=!1,b.castShadow=!0,b.receiveShadow=!0,b.count=0}),i.add(o,a,c);let l={cap:[],sph:[],cyl:[]},h=new tn,p=new tn,u=new Ai,d=new tn().makeScale(0,0,0),x=null;function y(b,I,N,$,dt,bt){let Dt={node:I,off:new C(...N),scl:new C(...$),rot:bt?new ji(...bt):null,color:En(dt),idx:l[b].length,kind:b,owner:x};return l[b].push(Dt),Dt}let f=(b,I,N,$)=>{let dt=new ci;return dt.position.set(I||0,N||0,$||0),b.add(dt),dt};function m(b,I,N,$){let dt=new ci;dt.name=b,i.add(dt),x=dt;let bt=!!N.kid,Dt=!!N.female,jt=I*N.leg,gt=I*N.head,se=I*N.neck,Ie=I-jt-se-1.02*gt,Ne=I*(bt?.2:Dt?.185:.205),sn=I*(bt?.13:.12),qe=f(dt,0,jt,0),Nn=f(qe,0,0,0);y("sph",qe,[0,.012*I,0],[Ne*.94,.13*I,sn*1.04],$.bottom),y("cap",Nn,[0,(Ie+.03*I)/2,0],[Ne,(Ie-.03*I)/2,sn],$.top),y("cap",Nn,[0,Ie+se*.4,0],[.062*I,(se+.05*I)/2,.062*I],$.skin);let Bn=f(Nn,0,Ie+se+gt/2,0);Bn.rotation.order="YXZ",y("sph",Bn,[0,0,0],[gt*.95,gt*1.04,gt],$.skin),$.hat?y("sph",Bn,[0,gt*.18,-gt*.02],[gt*1.08,gt*.78,gt*1.08],$.hat):(y("sph",Bn,[0,gt*.14,-gt*.07],[gt*1.02,gt*.82,gt*1.07],$.hair),Dt&&y("cap",Bn,[0,-gt*.25,-gt*.34],[gt*.8,gt*.38,gt*.4],$.hair)),y("sph",Bn,[0,-gt*.06,gt*.48],[gt*.13,gt*.16,gt*.14],$.skin);for(let ai of[-1,1])y("sph",Bn,[ai*gt*.17,gt*.06,gt*.43],[gt*.1,gt*.1,gt*.06],"#2A2220");let Ge=N.arm||1,Ce=.19*I*Ge,In=.155*I*Ge,Tn=.045*I*Ge,$n=I*(bt?.064:.058),mn=$n*.84,mi=[],oi=[];for(let ai of[-1,1]){let _s=f(Nn,ai*(Ne*.42+$n*.3),Ie*.87,0);y("sph",_s,[0,0,0],[$n*1.15,$n*1.15,$n*1.15],$.top),y("cyl",_s,[0,-Ce/2,0],[$n,Ce,$n],$.top);let zs=f(_s,0,-Ce,0);y("sph",zs,[0,0,0],[mn*1.12,mn*1.12,mn*1.12],$.top),y("cyl",zs,[0,-In/2,0],[mn,In,mn],$.sleeve||$.top),y("sph",zs,[0,-(In+Tn),0],[.032*I*Ge,.095*I*Ge,.052*I*Ge],$.skin),mi.push(_s),oi.push(zs)}let un=jt*.5,qt=.04*I,yn=jt-un-qt,An=I*(bt?.1:.09),Ei=An*.74,Bs=[],di=[],dr=[];for(let ai of[-1,1]){let _s=f(qe,ai*I*.053,0,0);y("cyl",_s,[0,-un/2,0],[An,un,An],$.bottom);let zs=f(_s,0,-un,0);y("sph",zs,[0,0,0],[Ei*1.12,Ei*1.12,Ei*1.12],$.bottom),y("cyl",zs,[0,-yn/2,0],[Ei,yn,Ei],$.bottom);let L=f(zs,0,-yn,0),z=.055*I;y("sph",L,[0,-qt+z/2,.035*I],[.062*I,z,.16*I],$.shoe),Bs.push(_s),di.push(zs),dr.push(L)}return{root:dt,hips:qe,torso:Nn,head:Bn,sh:mi,el:oi,hip:Bs,knee:di,ank:dr,H:I,legL:jt,torsoL:Ie,neckL:se,headD:gt,tw:Ne,td:sn,U:Ce,F:In,G:In+Tn,T:un,Sn:yn,ankleH:qt,kid:bt,name:b,homeY:jt}}function M(){let b=new ci;b.name="dog",i.add(b),x=b;let I=f(b,0,.36,0),N="#C9974F",$="#8E6532",dt=[];y("cap",I,[0,0,0],[.25,.3,.23],N,[Math.PI/2,0,0]),y("cap",I,[0,.07,.25],[.15,.12,.13],N,[.9,0,0]);let bt=f(I,0,.16,.36);y("sph",bt,[0,0,0],[.2,.19,.21],N),y("cap",bt,[0,-.01,.11],[.1,.07,.09],N,[Math.PI/2,0,0]),y("sph",bt,[0,.005,.2],[.045,.04,.04],"#1E1A17");for(let se of[-1,1])y("sph",bt,[se*.09,-.02,-.01],[.05,.13,.08],$,[0,0,se*.2]),dt.push(y("sph",bt,[se*.05,.04,.08],[.025,.025,.02],"#1E1A17"));let Dt=f(bt,0,-.045,.04);y("cap",Dt,[0,0,.07],[.08,.06,.05],N,[Math.PI/2,0,0]);let jt=[];for(let[se,Ie]of[[-.08,.22],[.08,.22],[-.08,-.2],[.08,-.2]]){let Ne=f(I,se,-.02,Ie);y("cap",Ne,[0,-.17,0],[.075,.17,.075],N),y("sph",Ne,[0,-.325,.02],[.08,.05,.1],N),jt.push(Ne)}let gt=f(I,0,.06,-.33);return y("cap",gt,[0,.12,-.04],[.06,.13,.06],N,[-.6,0,0]),{root:b,body:I,head:bt,jaw:Dt,legs:jt,tail:gt,eyes:dt}}let T={dad:m("dad",1.75,{leg:.48,head:.145,neck:.035},{top:"#3D5873",bottom:"#2E3137",skin:"#E2B896",hair:"#4A3528",shoe:"#2A2420"}),mom:m("mom",1.65,{leg:.48,head:.145,neck:.035,female:!0},{top:"#C66B4B",bottom:"#3A3F47",skin:"#EAC4A2",hair:"#6B4430",shoe:"#2A2420"}),kid1:m("kid1",1.3,{leg:.46,head:.17,neck:.03,kid:!0},{top:"#FFC014",bottom:"#33506B",skin:"#EBC6A5",hair:"#7A5636",shoe:"#C23C2A"}),kid2:m("kid2",1,{leg:.42,head:.2,neck:.03,kid:!0,female:!0,arm:.97},{top:"#3E8C86",bottom:"#5B4E7A",skin:"#EBC6A5",hair:"#9A6B3F",shoe:"#F2EEE6"})},_=M(),R=[T.dad,T.mom,T.kid1,T.kid2];for(let b of["cap","sph","cyl"]){let I={cap:o,sph:a,cyl:c}[b];I.count=l[b].length,l[b].forEach(N=>I.setColorAt(N.idx,N.color))}let P=[];R.forEach((b,I)=>{let N=l.sph.find($=>$.node===b.head&&$.off.y>.1*b.headD);N&&P.push({p:N,base:N.color.clone(),hat:En(["#B7392C","#E9E1D2","#2E6E8E","#D94E7A"][I])})});let g={wood:new Vt({color:En("#9B7350"),roughness:.8}),cushion:new Vt({color:En("#D8D2C6"),roughness:.95}),plaid1:new Vt({color:En("#B6463A"),roughness:.95}),plaid2:new Vt({color:En("#D9C39A"),roughness:.95}),mug:new Vt({color:En("#F2EEE6"),roughness:.5}),snow:new Vt({color:En("#F4F6F8"),roughness:.9}),carrot:new Vt({color:En("#E2772C"),roughness:.7}),coal:new Vt({color:En("#222222"),roughness:.8}),stick:new Vt({color:En("#5A4232"),roughness:.9}),soil:new Vt({color:En("#4E3B2C"),roughness:1}),pot:new Vt({color:En("#B8653F"),roughness:.85}),green:new Vt({color:En("#5E8F3E"),roughness:.9}),can:new Vt({color:En("#3E8C86"),roughness:.5,metalness:.3}),kite:new Vt({color:En("#E8473A"),roughness:.6,side:Wi}),kite2:new Vt({color:En("#FFC014"),roughness:.6,side:Wi}),ribbon:new Vt({color:En("#3E8CC9"),roughness:.6,side:Wi}),frame:new Vt({color:En("#2B2D31"),roughness:.5,metalness:.4}),steel:new Vt({color:En("#B9BDC2"),roughness:.35,metalness:.8}),lounger:new Vt({color:En("#EDE6D8"),roughness:.9}),book:new Vt({color:En("#2E6E8E"),roughness:.8}),page:new Vt({color:En("#F7F3EA"),roughness:.9,side:Wi}),grill:new Vt({color:En("#1F2124"),roughness:.45,metalness:.5}),coals:new Vt({color:En("#3A1A10"),emissive:En("#FF6A2A"),emissiveIntensity:.8}),sausage:new Vt({color:En("#9E4A2C"),roughness:.55}),frisbee:new Vt({color:En("#FF5A3C"),roughness:.5}),glass:new Vt({color:En("#1B1D20"),roughness:.1,metalness:.6}),drink:new Vt({color:En("#F2C25B"),roughness:.2,transparent:!0,opacity:.85})},v=(b,I,N,$,dt,bt)=>{let Dt=new ze(b,I);return Dt.position.set($||0,dt||0,bt||0),Dt.castShadow=Dt.receiveShadow=!0,(N||i).add(Dt),Dt},F=new Le(1,1,1),w={winter:new Je,spring:new Je,summer:new Je};Object.values(w).forEach(b=>{b.visible=!1,i.add(b)});let B=w.winter,k=new Je;B.add(k);let Q=.44;v(new Le(1.9,.2,.8),g.wood,k,0,.2,0),v(new Le(1.7,.14,.66),g.cushion,k,0,.37,.05),v(new Le(1.9,.62,.14),g.wood,k,0,.51,-.33),v(new Le(1.7,.36,.12),g.cushion,k,0,.62,-.21).rotation.x=-.12;for(let b of[-1,1])v(new Le(.12,.5,.8),g.wood,k,b*.9,.35,0),v(new Le(.08,.1,.08),g.wood,k,b*.85,.05,.3);let U=12,et=9,lt=[0,1].map(b=>{let I=new Zn;I.setAttribute("position",new rn(new Float32Array(U*et*3),3));let N=[];for(let dt=0;dt<U-1;dt++)for(let bt=0;bt<et-1;bt++){let Dt=dt*et+bt;N.push(Dt,Dt+et,Dt+1,Dt+1,Dt+et,Dt+et+1)}I.setIndex(N);let $=new ze(I,new Vt({color:En(b?"#D9C39A":"#B6463A"),roughness:.95,side:Wi}));return $.castShadow=$.receiveShadow=!0,$.frustumCulled=!1,B.add($),$}),V=[new C,new C,new C,new C];function ct(b,I,N,$,dt){let bt=b.geometry.attributes.position.array,Dt=I[0].distanceTo(I[1]),jt=I[1].distanceTo(I[2]),gt=Dt+jt;for(let se=0;se<U;se++){let Ie=se/(U-1)*gt,Ne=Ie<Dt?V[3].lerpVectors(I[0],I[1],Ie/Dt):V[3].lerpVectors(I[1],I[2],(Ie-Dt)/jt);for(let sn=0;sn<et;sn++){let qe=sn/(et-1)*2-1,Nn=Math.max(0,Math.abs(qe)-.45)/.55,Bn=(se*et+sn)*3;bt[Bn]=Ne.x+N.x*qe*$*.5*(1-Nn*.25),bt[Bn+1]=Ne.y-Nn*Nn*dt+Math.cos(qe*3.1)*.012,bt[Bn+2]=Ne.z+N.z*qe*$*.5*(1-Nn*.25)}}b.geometry.attributes.position.needsUpdate=!0,b.geometry.computeVertexNormals()}let q=[0,1].map(()=>{let b=new Je;return B.add(b),v(new zn(.042,.038,.1,12),g.mug,b),v(new zn(.036,.036,.005,12),g.coal,b,0,.046,0),b}),j=new Je;B.add(j),[[.42,.42],[.31,1.06],[.22,1.52]].forEach(([b,I])=>v(new ts(b,18,12),g.snow,j,0,I,0)),v(new io(.045,.2,8),g.carrot,j,0,1.52,.29).rotation.x=Math.PI/2;for(let b of[-1,1])v(new ts(.028,6,5),g.coal,j,b*.08,1.6,.19);for(let b of[-1,1]){let I=v(new zn(.015,.02,.6,5),g.stick,j,b*.48,1.2,0);I.rotation.z=b*1}v(new zn(.24,.26,.07,14),g.plaid1,j,0,1.33,0);let it=v(new ts(.065,10,8),g.snow,B),Mt=[0,1,2].map(()=>v(new ts(.09,10,7),g.snow,B)),Qt=w.spring,tt=new Je;Qt.add(tt),v(new Le(2.2,.16,.6),g.soil,tt,0,.08,0),v(new Le(2.3,.18,.08),g.wood,tt,0,.09,.34),v(new Le(2.3,.18,.08),g.wood,tt,0,.09,-.34);for(let b of[-1,1])v(new Le(.08,.18,.6),g.wood,tt,b*1.11,.09,0);let rt=["#F2C14E","#E85D75","#FFFFFF","#B57BD6","#F28C38"],Wt=new Di(new ts(.045,8,6),new Vt({color:16777215,roughness:.7}),30),ae=new Di(new zn(.008,.01,.16,4),g.green,30);{let b=new ci;for(let I=0;I<30;I++){let N=-1+I%6*.17+I*37%7*.01,$=-.2+Math.floor(I/6)*.1;b.position.set(N,.24,$),b.scale.setScalar(.8+I*13%5*.1),b.updateMatrix(),Wt.setMatrixAt(I,b.matrix),Wt.setColorAt(I,En(rt[I%rt.length])),b.position.set(N,.16,$),b.scale.setScalar(1),b.updateMatrix(),ae.setMatrixAt(I,b.matrix)}tt.add(Wt,ae)}let St=new zn(.075,.055,.12,10),xe=[];for(let b=0;b<3;b++){let I=v(St,g.pot,Qt);v(new ts(.07,8,6),g.green,I,0,.09,0),xe.push(I)}let He=new Je;Qt.add(He),v(new ts(.06,8,6),g.green,He,0,.07,0),v(new ts(.035,8,6),new Vt({color:En("#E85D75"),roughness:.7}),He,.02,.13,.01),v(new zn(.05,.04,.05,8),g.soil,He,0,.02,0);let de=new Je;Qt.add(de),v(new zn(.1,.11,.22,12),g.can,de,0,.11,0),v(new zn(.012,.018,.3,6),g.can,de,.17,.2,0).rotation.z=-.9;{let b=v(new Le(.02,.03,.16),g.can,de,0,.25,0);b.rotation.z=0}let We=new Je;Qt.add(We),v(new zn(.016,.018,.11,8),g.wood,We,0,0,0),v(new Le(.065,.12,.012),g.steel,We,0,-.115,0);let yt=new Je;Qt.add(yt);{let b=new Zn;b.setAttribute("position",new rn([0,.5,0,-.38,0,0,0,-.75,0,0,.5,0,0,-.75,0,.38,0,0],3)),b.computeVertexNormals(),yt.add(new ze(b,g.kite));let I=new Zn;I.setAttribute("position",new rn([0,.5,.01,.38,0,.01,0,0,.01,0,0,.01,-.38,0,.01,0,-.75,.01],3)),I.computeVertexNormals(),yt.add(new ze(I,g.kite2))}let an=[];for(let b=0;b<2;b++){let I=new Hi(.07,1.8,1,10);I.translate(0,-.9,0);let N=new ze(I,b?g.kite2:g.ribbon);Qt.add(N),an.push(N),I.userData.base=I.attributes.position.array.slice()}let ti=14,Sn=new za(new Zn().setAttribute("position",new rn(new Float32Array(ti*3),3)),new qo({color:16119285,transparent:!0,opacity:.85}));Sn.frustumCulled=!1,Qt.add(Sn);let Xn=w.summer,fn=new Je;Xn.add(fn);let li=.4,Yn=.86;v(new Le(.62,.07,1.2),g.lounger,fn,0,li-.035,.35);{let I=v(new Le(.62,.07,.85),g.lounger,fn);I.rotation.x=Yn,I.position.set(0,li-.035+Math.sin(Yn)*.85/2,-.25-Math.cos(Yn)*.85/2)}for(let[b,I,N]of[[-.27,.9,li-.07],[.27,.9,li-.07],[-.27,-.2,li-.07],[.27,-.2,li-.07]])v(new Le(.05,N,.05),g.frame,fn,b,N/2,I);for(let b of[-.27,.27]){let I=v(new Le(.04,.04,.66),g.frame,fn,b,.3,-.52);I.rotation.x=-.55}let Hn=new Je;Xn.add(Hn),v(new zn(.24,.24,.04,16),g.wood,Hn,0,.5,0),v(new zn(.03,.04,.5,8),g.frame,Hn,0,.25,0),v(new zn(.04,.035,.14,10),g.drink,Hn,.06,.59,0);let me=new Je;Xn.add(me);for(let b of[-1,1])v(new zn(.024,.024,.008,12),g.glass,me,b*.034,0,0).rotation.x=Math.PI/2;v(new Le(.03,.006,.006),g.glass,me,0,.004,0);let en=new Je;Xn.add(en);let D=.15,It=.22,ln=.22;for(let b of[-1,1]){let I=new Je;en.add(I),I.rotation.y=-b*ln,v(new Le(D,It,.006),g.book,I,b*D/2,0,-.012),v(new Le(D-.008,It-.01,.016),g.page,I,b*(D/2-.004),0,0)}let kt=new Je;en.add(kt),v(new Hi(D-.01,It-.012),g.page,kt,(D-.01)/2,0,0);let ot=new Je;Xn.add(ot),v(new Le(.75,.28,.45),g.grill,ot,0,.82,0),v(new Le(.7,.03,.4),g.coals,ot,0,.95,0);{let b=v(new Le(.75,.42,.04),g.grill,ot,0,1.12,.3);b.rotation.x=.55}for(let[b,I]of[[-.32,.18],[.32,.18],[-.32,-.18],[.32,-.18]])v(new Le(.04,.7,.04),g.grill,ot,b,.35,I);v(new Le(.75,.02,.4),g.grill,ot,0,.3,0);let Ee=[0,1,2,3].map(b=>{let I=v(new Yo(.018,.11,3,6),g.sausage,Xn);return I.userData.i=b,I}),Se=new Je;Xn.add(Se);for(let b of[-1,1]){let I=v(new Le(.012,.006,.34),g.steel,Se,b*.012,0,.17);I.rotation.y=-b*.035}let ve=v(new zn(.12,.11,.028,18),g.frisbee,Xn),A=new Je;A.name="car",i.add(A);let S=new Vt({color:En("#6F8C9E"),roughness:.38,metalness:.35}),K=new Vt({color:En("#1E2730"),roughness:.08,metalness:.6}),Ct=new Vt({color:En("#24262A"),roughness:.8}),ft=new Vt({color:En("#FFF4D8"),emissive:En("#FFE9B8"),emissiveIntensity:.4}),Nt=new Vt({color:En("#B3261E"),roughness:.4});v(new Le(1.72,.55,3.95),S,A,0,.55,0),v(new Le(1.74,.16,3.99),Ct,A,0,.32,0);{let b=v(new Le(1.6,.06,1.05),S,A,0,.85,1.35);b.rotation.x=.12}v(new Le(1.56,.5,2.15),K,A,0,1.06,-.45),v(new Le(1.6,.07,2),S,A,0,1.33,-.52);for(let b of[-1,1])v(new Le(.06,.5,.08),S,A,b*.79,1.06,.62),v(new Le(.06,.5,.1),S,A,b*.79,1.06,-.4),v(new Le(.06,.5,.12),S,A,b*.79,1.06,-1.48),v(new Le(.3,.12,.04),ft,A,b*.6,.66,1.98),v(new Le(.28,.12,.04),Nt,A,b*.62,.72,-1.98);let wt=[];for(let[b,I]of[[-.8,1.25],[.8,1.25],[-.8,-1.25],[.8,-1.25]]){let N=new Je;N.position.set(b,.32,I),A.add(N),wt.push(N);let $=v(new zn(.32,.32,.22,16),Ct,N);$.rotation.z=Math.PI/2;let dt=v(new zn(.17,.17,.23,10),g.steel,N);dt.rotation.z=Math.PI/2}A.visible=!1;let ut=(()=>{let b=document.createElement("canvas");b.width=b.height=64;let I=b.getContext("2d"),N=I.createRadialGradient(32,32,0,32,32,32);return N.addColorStop(0,"rgba(0,0,0,0.55)"),N.addColorStop(.5,"rgba(0,0,0,0.3)"),N.addColorStop(1,"rgba(0,0,0,0)"),I.fillStyle=N,I.fillRect(0,0,64,64),new br(b)})(),at=new Di(new Hi(1,1).rotateX(-Math.PI/2),new Qi({map:ut,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),6);at.frustumCulled=!1,at.renderOrder=1,i.add(at);let Rt=new tn,O=new C,ht=new Ai;function st(){R.map(I=>[I.root,I.hips,I.H*.34,I.H*.3]).concat([[_.root,_.body,.55,.75]]).forEach(([I,N,$,dt],bt)=>{if(I.userData.hidden){at.setMatrixAt(bt,d);return}N.getWorldPosition(O);let Dt=Math.max(0,O.y-I.position.y-.6),jt=1/(1+Dt*1.5);ht.setFromEuler(new ji(0,I.rotation.y,0)),Rt.compose(new C(O.x,I.position.y+.012,O.z),ht,new C($*jt,1,dt*jt)),at.setMatrixAt(bt,Rt)}),A.visible?(Rt.compose(new C(A.position.x,A.position.y+.012,A.position.z),ht.setFromEuler(new ji(0,A.rotation.y,0)),new C(2.3,1,4.6)),at.setMatrixAt(5,Rt)):at.setMatrixAt(5,d),at.instanceMatrix.needsUpdate=!0,at.material.opacity=Os}let Xt=(()=>{let b=document.createElement("canvas");b.width=b.height=32;let I=b.getContext("2d"),N=I.createRadialGradient(16,16,0,16,16,16);return N.addColorStop(0,"rgba(255,255,255,0.9)"),N.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=N,I.fillRect(0,0,32,32),new br(b)})();function At(b,I,N,$){let dt=new Zn;dt.setAttribute("position",new rn(new Float32Array(b*3),3));let bt=new Or(dt,new Sr({size:I,map:Xt,transparent:!0,opacity:$,depthWrite:!1,color:En(N)}));return bt.frustumCulled=!1,bt.userData.n=b,bt}let Ot=At(24,.1,"#FFFFFF",.5);B.add(Ot);let ye=At(28,.45,"#D9D6D0",.38);Xn.add(ye);let De=null,_t={};function Te(b){De=b;let I=b.terr,N=I.z1-I.z0;b.roadZ=-(b.Dm/2+12)-3.4,b.famC=new C(b.Wm/2-2.5,0,b.Dm/2+2.2),b.carP=new C(b.Wm/2+3.3,0,-(b.Dm/2)-3.6),b.carF=new C(b.Wm/2-1.9,0,b.Dm/2+3),da.clear(),Ts=null,k.position.set(I.x0+1.25,I.y,I.z0+.5),j.position.set(I.x0+.6,0,I.z1+2.6),Mt.forEach(($,dt)=>$.position.set(j.position.x+.55+dt*.16,.07,j.position.z-.35+dt%2*.13)),tt.position.set(I.x0+.9,0,I.z1+.6),xe.forEach(($,dt)=>$.position.set(tt.position.x+1.55+dt*.2,.06,tt.position.z+.75+dt%2*.12)),de.position.set(tt.position.x-1.45,0,tt.position.z+.75),de.rotation.y=2.4,fn.position.set(I.x0+.9,I.y,I.z0+Math.min(.95,N/2-.2)),Hn.position.set(fn.position.x+.75,I.y,fn.position.z+.1),ot.position.set(I.x1-.6,I.y,I.z0+Math.min(1.75,N-.45)),Ee.forEach(($,dt)=>{$.userData.home=new C(ot.position.x-.18+dt*.12,ot.position.y+.985,ot.position.z+.02),$.rotation.set(Math.PI/2,0,0)}),_t.A=new C(I.x0-.6,0,I.z1+3),_t.B=new C(I.x1+2.2,0,I.z1+3.6),_t.dirAB=new C().subVectors(_t.B,_t.A).normalize(),_t.Wt=new C().lerpVectors(_t.A,_t.B,.5).add(new C(0,0,-.6)),_t.Dc=new C().lerpVectors(_t.B,_t.A,.42).add(new C(0,0,.9)),_t.Ad=new C().copy(_t.A).addScaledVector(_t.dirAB,.86)}let $e=new Ai,te=new ji;function Dn(b){b.root.rotation.set(0,b.root.rotation.y,0),b.hips.position.set(0,b.homeY,0),b.hips.rotation.set(0,0,0),b.torso.rotation.set(0,0,0),b.head.rotation.set(0,0,0),b.sh.forEach((I,N)=>I.rotation.set(.03,0,(N?1:-1)*.09)),b.el.forEach(I=>I.rotation.set(-.16,0,0)),b.hip.forEach(I=>I.rotation.set(0,0,0)),b.knee.forEach(I=>I.rotation.set(0,0,0)),b.ank.forEach(I=>I.rotation.set(0,0,0))}function Fn(b,I,N,$,dt){b.root.position.set(I,dt||0,N),b.root.rotation.set(0,$,0)}let ei=(b,I,N,$)=>Math.atan2(N-b,$-I),js=new tn,qi=new tn,Jr=new Ai,Ls=new C,Zi=new C,Pi=new C,Ns=new C,yi=new C,is=new C,H=new C,Oe=new C;function ni(b,I,N,$,dt,bt,Dt){b.parent.updateWorldMatrix(!0,!1),js.copy(b.parent.matrixWorld).invert(),Ls.copy(dt).applyMatrix4(js);let jt=b.position;Zi.subVectors(Ls,jt);let gt=Zi.length();gt<1e-6?Zi.set(0,-1,0):Zi.divideScalar(gt),gt=Math.min(Math.max(gt,Math.abs(N-$)+.001),(N+$)*.999);let se=(N*N-$*$+gt*gt)/(2*gt),Ie=Math.sqrt(Math.max(0,N*N-se*se));Pi.copy(bt).transformDirection(js),Pi.addScaledVector(Zi,-Pi.dot(Zi)),Pi.lengthSq()<1e-8&&Pi.set(0,0,Dt?1:-1),Pi.normalize(),Ns.copy(jt).addScaledVector(Zi,se).addScaledVector(Pi,Ie),Ls.copy(jt).addScaledVector(Zi,gt),yi.subVectors(jt,Ns).normalize(),Oe.subVectors(Ls,Ns),is.copy(Oe).addScaledVector(yi,-Oe.dot(yi)),is.lengthSq()<1e-8&&is.copy(Pi).negate(),is.normalize(),Dt&&is.negate(),H.crossVectors(yi,is),qi.makeBasis(H,yi,is),b.quaternion.setFromRotationMatrix(qi),Jr.copy(b.quaternion).invert(),Oe.normalize().applyQuaternion(Jr),I.quaternion.setFromUnitVectors(zv,Oe)}let gn=(b,I,N,$,dt)=>dt.set(I,N,$).applyAxisAngle(H.set(0,1,0),b.root.rotation.y),Pn=(b,I,N,$,dt)=>(b.torso.updateWorldMatrix(!0,!1),dt.set(I,N,$).applyMatrix4(b.torso.matrixWorld)),Us=(b,I,N,$,dt)=>dt.set(I,N,$).applyAxisAngle(H.set(0,1,0),b.root.rotation.y).add(b.root.position),kn=new C,Qs=new C;function cn(b,I,N,$){let dt=I?1:-1;ni(b.sh[I],b.el[I],b.U,b.G,N,$||gn(b,dt*.55,-.45,-.7,kn),!1)}function gs(b,I,N,$){ni(b.hip[I],b.knee[I],b.T,b.Sn,N,$||gn(b,0,.15,1,Qs),!0)}let hr=new Ai,E=new Ai,G=new ji;function nt(b,I,N){b.knee[I].getWorldQuaternion(hr),hr.invert(),E.setFromEuler(G.set(N||0,b.root.rotation.y,0,"YXZ")),b.ank[I].quaternion.copy(hr).multiply(E)}let Z=new C;function J(b,I,N,$,dt){b.hips.position.set(0,b.homeY+(I||0),N||0);for(let bt=0;bt<2;bt++)Us(b,(bt?1:-1)*(b.H*.053+($||0)),(dt||0)+b.ankleH,0,Z),Z.y=b.root.position.y+b.ankleH,gs(b,bt,Z),nt(b,bt,0)}function zt(b,I,N){return b.el[I].updateWorldMatrix(!0,!1),N.set(0,-b.G,0).applyMatrix4(b.el[I].matrixWorld)}let re=new C;function Pt(b,I,N){b.torso.updateWorldMatrix(!0,!1),re.copy(I),b.torso.worldToLocal(re),re.sub(b.head.position);let $=Math.max(-1.1,Math.min(1.1,Math.atan2(re.x,re.z))),dt=Math.max(-.6,Math.min(.75,-Math.atan2(re.y,Math.hypot(re.x,re.z)))),bt=N==null?1:N;b.head.rotation.set(dt*bt,$*bt,0)}function Jt(b,I,N,$){let dt=($?.62:.42)*N;for(let Dt=0;Dt<2;Dt++){let jt=I+(Dt?Math.PI:0);b.hip[Dt].rotation.set(-Math.sin(jt)*dt,0,0),b.knee[Dt].rotation.set((.12+($?1.25:.75)*Math.max(0,Math.cos(jt)))*N,0,0),b.ank[Dt].rotation.set(-.15*Math.max(0,-Math.sin(jt))*N,0,0),b.sh[Dt].rotation.set(Math.sin(jt)*dt*.9,0,(Dt?1:-1)*.1),b.el[Dt].rotation.set(-($?.95:.3)*N-.1-($?.25*Math.max(0,Math.sin(jt)):0),0,0)}let bt=Math.cos(I*2);b.hips.position.y=b.homeY-b.legL*($?.015:.008)*N+(bt*.5+.5)*b.H*($?.03:.012)*N,b.torso.rotation.x=($?.16:.04)*N,b.torso.rotation.y=Math.sin(I)*.08*N}function be(b,I,N){b.torso.rotation.z=Math.sin(I*.9+N)*.015,b.head.rotation.y=Math.sin(I*.5+N*2)*.25,b.sh[0].rotation.z=-.09-Math.sin(I*1.1+N)*.015,b.sh[1].rotation.z=.09+Math.sin(I*1.1+N)*.015}function Xe(b,I,N,$){b.hips.position.set(0,I+b.H*.055,0);for(let dt=0;dt<2;dt++)Us(b,(dt?1:-1)*(b.H*.053+($||.03)),b.ankleH,N,Z),gs(b,dt,Z,gn(b,0,.6,1,Qs)),nt(b,dt,0)}let _n=()=>{_.root.rotation.set(0,_.root.rotation.y,0),_.body.position.set(0,.36,0),_.body.rotation.set(0,0,0),_.head.rotation.set(0,0,0),_.jaw.rotation.set(0,0,0),_.legs.forEach(b=>{b.rotation.set(0,0,0),b.scale.set(1,1,1)}),_.tail.rotation.set(0,0,0),_.body.scale.set(1,1,1),_.head.position.set(0,.16,.36),_.eyes.forEach(b=>b.scl.y=.025)};function Kt(b,I){let N=.75*I;_.legs[0].rotation.x=Math.sin(b)*N,_.legs[1].rotation.x=Math.sin(b+.4)*N,_.legs[2].rotation.x=-Math.sin(b)*N,_.legs[3].rotation.x=-Math.sin(b+.4)*N,_.body.rotation.x=Math.sin(b)*.08*I,_.body.position.y=.36+Math.abs(Math.sin(b))*.03*I;let $=[Math.cos(b),Math.cos(b+.4),-Math.cos(b),-Math.cos(b+.4)];_.legs.forEach((dt,bt)=>dt.scale.set(1,1-.32*I*Math.max(0,-$[bt]),1)),_.tail.rotation.x=.5+Math.sin(b*2)*.3}function xn(){_.body.rotation.x=-.6,_.body.position.y=.3,_.body.position.z=.05,_.legs[0].rotation.x=.6,_.legs[1].rotation.x=.6,_.legs[2].rotation.x=-1,_.legs[3].rotation.x=-1,_.head.rotation.x=.5}function ii(b){let I=(b%9+9)%9,N=Un(dn(I,5,5.8)),$=Un(dn(I,7,7.8)),dt=Math.PI*(N+$),bt=Math.sin(dt*.5)**2;_.body.rotation.z=dt,_.body.position.y=.15+.08*bt;let Dt=I>5.8&&I<7?Math.sin((I-5.8)*9)*.35*Math.sin(Math.PI*dn(I,5.8,7)):0,jt=[-1.45,-1.35,-1.4,-1.5];_.legs.forEach((se,Ie)=>{se.rotation.x=us(jt[Ie],Ie<2?-.5:.6,bt)+(Ie%2?Dt:-Dt),se.rotation.z=Ie<2?0:(Ie===2?.3:-.3)*(1-bt)}),_.head.position.set(.02,0+.06*bt,.42),_.head.rotation.x=us(.2,-.3,bt),_.head.rotation.z=.25;let gt=Math.max(0,Math.sin(Math.PI*dn(I,2.5,2.8)))*.4;_.head.rotation.y=gt*.15,_.eyes.forEach(se=>se.scl.y=.004),_.body.scale.set(1+Math.sin(b*1.6)*.025,1+Math.sin(b*1.6)*.035,1),_.tail.rotation.x=-1.6+Math.sin(b*.7)*.06+Math.max(0,Math.sin(Math.PI*dn(I,3.6,4)))*.5}function On(b){_.body.rotation.x=-.5*b,_.legs[0].rotation.x=-1*b,_.legs[1].rotation.x=-1*b,_.legs[2].rotation.x=.8*b,_.legs[3].rotation.x=.8*b,_.head.rotation.x=-.25*b,_.tail.rotation.x=.2}let Ln=4*.34*Math.sin(.75);function bi(b){if(b<=0)return;let I=[.6,.6,-1,-1];_.body.rotation.x=us(_.body.rotation.x,-.6,b),_.body.position.y=us(_.body.position.y,.3,b),_.body.position.z=us(_.body.position.z,.05,b),_.legs.forEach((N,$)=>N.rotation.x=us(N.rotation.x,I[$],b)),_.head.rotation.x=us(_.head.rotation.x,.5,b)}let fe=b=>(_.head.updateWorldMatrix(!0,!1),b.set(0,-.055,.2).applyMatrix4(_.head.matrixWorld)),wi=b=>b.set(Math.sin(_.root.rotation.y),0,Math.cos(_.root.rotation.y)),pn=(b,I,N,$)=>{_.root.position.set(b,I,N),_.root.rotation.set(0,$,0)},pe=new C,Pe=new C,Mn=new C,Be=new C,si=new C,Ut=new C,ri=new Ai,zi=new ji,Ke=new C(0,1,0);function vn(b,I,N,$,dt,bt){b.position.lerpVectors(I,N,.5),b.up.copy(bt||Ke),b.lookAt(N),b.scale.set($,dt,I.distanceTo(N))}function ki(b){let I=De.terr,N=k.position.x,$=k.position.z;[[T.dad,-.42,0],[T.mom,.43,1]].forEach(([qt,yn,An])=>{Fn(qt,N+yn,$-.04,An?-.1:.06,I.y),Xe(qt,Q,.5,.02),qt.torso.rotation.x=-.14;let Ei=Un(Math.sin(b*.55+An*2.2)*3-2),Bs=qt.torsoL+qt.neckL+qt.headD/2;Pn(qt,0,us(qt.torsoL*.7,Bs-qt.headD*.48,Ei),us(qt.td/2+.13,qt.td/2+qt.headD*.42+.04,Ei),pe);let di=q[An];di.position.copy(pe),qt.torso.getWorldQuaternion(ri),di.quaternion.copy(ri).multiply(Jr.setFromEuler(zi.set(.14+Ei*.55,0,0))),di.updateMatrixWorld(),cn(qt,0,Pe.set(-.068,-.005,-.008).applyMatrix4(di.matrixWorld),gn(qt,-.3,-1,-.2,kn)),cn(qt,1,Mn.set(.068,-.005,-.008).applyMatrix4(di.matrixWorld),gn(qt,.3,-1,-.2,kn)),qt.head.rotation.set(-.02-Ei*.18,Math.sin(b*.3+An)*.25*(1-Ei)+(An?-.12:.12),0),qt.root.updateMatrixWorld(!0),pe.setFromMatrixPosition(qt.hip[0].matrixWorld).add(Be.setFromMatrixPosition(qt.hip[1].matrixWorld)).multiplyScalar(.5),Pe.setFromMatrixPosition(qt.knee[0].matrixWorld).add(Be.setFromMatrixPosition(qt.knee[1].matrixWorld)).multiplyScalar(.5),Mn.setFromMatrixPosition(qt.ank[0].matrixWorld).add(Be.setFromMatrixPosition(qt.ank[1].matrixWorld)).multiplyScalar(.5);let dr=gn(qt,0,0,1,si),ai=qt.H*.09;pe.y+=ai*.62,pe.addScaledVector(dr,.02),Pe.y+=ai*.62,Pe.addScaledVector(dr,ai*.45),Mn.addScaledVector(dr,ai*.62),Mn.y=I.y+.14;let _s=gn(qt,1,0,0,Ut);ct(lt[An],[pe,Pe,Mn],_s,qt.H*.3,.16)});let dt=j.position,bt=T.kid2,Dt=.75,jt=dt.x+Math.sin(Dt)*.68,gt=dt.z+Math.cos(Dt)*.68;Fn(bt,jt,gt,ei(jt,gt,dt.x,dt.z)),J(bt,-.015,0,.03),bt.torso.rotation.x=.12;for(let qt=0;qt<2;qt++){let yn=Math.max(0,Math.sin(b*5+qt*Math.PI)),An=ei(dt.x,dt.z,jt,gt)+(qt?.3:-.3),Ei=.6+(qt?.04:-.02),Bs=Math.sqrt(.42*.42-(Ei-.42)*(Ei-.42))+.035+yn*.07;cn(bt,qt,pe.set(dt.x+Math.sin(An)*Bs,Ei+yn*.02,dt.z+Math.cos(An)*Bs),gn(bt,(qt?1:-1)*.5,-1,-.3,kn))}Pt(bt,pe.set(dt.x,.8,dt.z));let se=T.kid1,Ie=dt.x+2.1,Ne=dt.z+.6,sn=dt.x+4.3,qe=dt.z+1.7,Nn=4,Bn=.36,Ge=.66,Ce=qt=>{Fn(se,Ie,Ne,ei(Ie,Ne,sn,qe));let yn=Math.sin(Math.PI*dn(qt,.78,.98));J(se,-se.legL*.32*yn,-.12*yn,.03),se.torso.rotation.x=.85*yn;let An=Un(dn(qt,0,.3))*(1-Un(dn(qt,.3,.38))),Ei=Un(dn(qt,.3,.38)),Bs=Un(dn(qt,.38,.6));se.torso.rotation.y=-.35*An+.3*Ei*(1-Bs);let di=se.torsoL;yn>.01?(Us(se,-.14,.09,.32,pe),Pe.copy(pe),Pn(se,-.16,se.torsoL*.35,.12,Mn),pe.lerpVectors(Mn,Pe,Un(yn*1.3))):(Pn(se,-.17,di*.38,.12,Pe),Pn(se,-.2,di*1.12,-.16,Mn),Pn(se,-.14,di*.95,.38,Be),Pn(se,-.1,di*.45,.3,si),qt<.3?pe.lerpVectors(Pe,Mn,An):qt<.38?pe.lerpVectors(Mn,Be,Ei):qt<.6?pe.lerpVectors(Be,si,Un(dn(qt,.38,.5))).lerp(Pe,Un(dn(qt,.5,.6))):pe.copy(Pe)),cn(se,0,pe,gn(se,-.8,-.5,-.3,kn)),Pn(se,.16,di*.42+.1*An,.14+.15*An,Ut),cn(se,1,Ut,gn(se,.8,-.5,-.3,kn)),Pt(se,Ut.set(sn,.6,qe),1-yn*.5)},In=qt=>{let yn=Math.sin(Math.PI*dn(qt,Ge-.14,Ge+.14));pn(sn,yn*.5,qe,ei(sn,qe,Ie,Ne)),yn>0?On(yn):(xn(),_.tail.rotation.x=.6+Math.sin(b*7)*.35),_.jaw.rotation.x=.35*Math.sin(Math.PI*dn(qt,Ge-.08,Ge+.06))},Tn=(b/Nn%1+1)%1,$n=b-Tn*Nn;Ce(Bn),zt(se,0,pe);let mn=pe.clone();In(Ge),fe(Pe);let mi=Pe.clone();if(Ce(Tn),In(Tn),it.visible=!0,it.scale.setScalar(1),Tn>=.9||Tn<Bn)zt(se,0,it.position),Tn>=.9&&it.scale.setScalar(Un(dn(Tn,.9,.95)));else if(Tn<Ge){let qt=dn(Tn,Bn,Ge);it.position.lerpVectors(mn,mi,qt),it.position.y+=Math.sin(qt*Math.PI)*.55}else Tn<.8?(fe(it.position),it.scale.setScalar(1-Un(dn(Tn,.72,.8)))):it.visible=!1;let oi=Ot.geometry.attributes.position.array,un=Ot.userData.n;for(let qt=0;qt<un;qt++){let yn=q[qt%2].position,An=(b*.45+qt/un)%1;oi[qt*3]=yn.x+Math.sin(b*2+qt)*.04*An,oi[qt*3+1]=yn.y+.07+An*.38,oi[qt*3+2]=yn.z+Math.cos(b*1.7+qt)*.03*An}Ot.geometry.attributes.position.needsUpdate=!0}function Ni(b){let I=De.terr;pn(I.x1-1,I.y,I.z0+1.45,1.9),ii(b);let N=tt.position,$=N.z+.38,dt=(mn,mi)=>{let oi=$+.1+mn.T*.35;Fn(mn,mi,oi+mn.T*.34,Math.PI);let un=mn.H*.035;mn.hips.position.set(0,un+mn.T*.92,0);for(let qt=0;qt<2;qt++)Us(mn,(qt?1:-1)*mn.H*.06,0,-(mn.Sn*.97-mn.T*.36),pe),pe.y=un+.015,gs(mn,qt,pe,gn(mn,0,-.35,1,Qs)),nt(mn,qt,Math.PI*.92);mn.torso.rotation.x=.7},bt=T.dad,Dt=T.mom;dt(bt,N.x+.42);let jt=b*.8%1,gt=Math.sin(jt*Math.PI*2);pe.set(N.x+.32+gt*.03,.2+Math.max(0,gt)*.07,N.z+.06-gt*.06),Pe.set(0,.09+Math.max(0,-gt)*.04,.13).add(pe),We.position.copy(Pe),We.up.set(0,0,-1),We.lookAt(pe),We.rotateX(-Math.PI/2),We.updateMatrixWorld(),cn(bt,0,Mn.set(0,.015,0).applyMatrix4(We.matrixWorld)),cn(bt,1,Be.set(N.x+.75,.2,$-.02),gn(bt,.9,-.3,-.3,kn)),Pt(bt,pe),dt(Dt,N.x+.98-.2);let se=(b*.35+.3)%1,Ie=Un(dn(se,.1,.45))*(1-Un(dn(se,.85,1)));si.set(N.x+.75,us(.42,.17,Ie),us($+.02,N.z+.08,Ie)),He.position.copy(si),cn(Dt,0,pe.copy(si).add(Pe.set(.075,.03,.01)),gn(Dt,-.9,-.4,-.3,kn)),cn(Dt,1,pe.copy(si).add(Pe.set(-.075,.03,.01)),gn(Dt,.9,-.4,-.3,kn)),Pt(Dt,si);let Ne=I.x1+2,sn=I.z1+3.2,qe=1.6,Nn=.72,Bn=b*Nn,Ge=b*Nn-.6,Ce=T.kid1,In=T.kid2;Fn(Ce,Ne+Math.cos(Bn)*qe,sn+Math.sin(Bn)*qe,Math.atan2(-Math.sin(Bn),Math.cos(Bn))),Jt(Ce,Bn*qe/(4*Ce.legL*Math.sin(.62*.9))*2*Math.PI,.9,!0),Fn(In,Ne+Math.cos(Ge)*(qe+.6),sn+Math.sin(Ge)*(qe+.6),Math.atan2(-Math.sin(Ge),Math.cos(Ge))),Jt(In,Ge*(qe+.6)/(4*In.legL*Math.sin(.62))*2*Math.PI+1,1,!0),yt.position.set(Ne+2.2+Math.sin(b*.7)*.6,5.2+Math.sin(b*1.1)*.35,sn-2.2+Math.cos(b*.6)*.4),yt.rotation.set(-.35+Math.sin(b*1.3)*.1,-.5,Math.sin(b*.9)*.22),yt.updateMatrixWorld(),Pe.set(0,-.12,.02).applyMatrix4(yt.matrixWorld),Ce.root.updateMatrixWorld(!0),pe.setFromMatrixPosition(Ce.sh[1].matrixWorld),Mn.subVectors(Pe,pe).normalize(),Be.copy(pe).addScaledVector(Mn,Ce.U+Ce.G*.92),cn(Ce,1,Be,gn(Ce,.6,-.8,.1,kn)),Pt(Ce,Pe,.8),Pt(In,yt.position,.6),zt(Ce,1,pe);let Tn=Sn.geometry.attributes.position.array,$n=pe.distanceTo(Pe);for(let mn=0;mn<ti;mn++){let mi=mn/(ti-1);Tn[mn*3]=us(pe.x,Pe.x,mi),Tn[mn*3+1]=us(pe.y,Pe.y,mi)-Math.sin(mi*Math.PI)*$n*.05,Tn[mn*3+2]=us(pe.z,Pe.z,mi)}Sn.geometry.attributes.position.needsUpdate=!0,Mn.set(0,-.75,0).applyMatrix4(yt.matrixWorld),an.forEach((mn,mi)=>{let oi=mn.geometry,un=oi.userData.base,qt=oi.attributes.position.array;for(let yn=0;yn<qt.length;yn+=3){let An=-un[yn+1]/1.8;qt[yn]=un[yn]+Math.sin(b*6+An*6+mi)*.18*An,qt[yn+2]=Math.cos(b*5+An*5+mi)*.12*An}oi.attributes.position.needsUpdate=!0,mn.position.copy(Mn).add(si.set(mi?.03:-.03,0,0)),mn.rotation.set(0,-.6,.35+Math.sin(b*1.5+mi)*.12)})}function Al(b){let I=De.terr,N=T.mom,$=fn.position;Fn(N,$.x,$.z-.1,0,I.y),N.hips.position.set(0,li+N.H*.05,0),N.torso.rotation.x=-(Math.PI/2-Yn)-.06;for(let Ge=0;Ge<2;Ge++){let Ce=Ge?1:-1,In=Ge===1;Us(N,Ce*N.H*.06,0,In?.5:.72,pe),pe.y=I.y+li+(In?N.ankleH:N.ankleH*1.6),gs(N,Ge,pe,gn(N,Ce*.15,1,.3,Qs)),nt(N,Ge,In?0:-.9)}let dt=N.torsoL+N.neckL+N.headD/2,bt=Math.sin(b*1.2)*.004;Pn(N,.02,N.torsoL*.82+bt,N.td/2+.26,pe),Pn(N,0,dt+N.headD*.06,N.headD*.43,Pe),en.position.copy(pe),Mn.subVectors(Pe,pe).normalize(),N.torso.updateWorldMatrix(!0,!1),Be.set(0,1,0).transformDirection(N.torso.matrixWorld),Be.addScaledVector(Mn,-Be.dot(Mn)).normalize(),si.crossVectors(Be,Mn),qi.makeBasis(si,Be,Mn),en.quaternion.setFromRotationMatrix(qi),en.updateMatrixWorld();let Dt=b/6%1,jt=Un(dn(Dt,.82,.97));if(kt.visible=jt>0&&jt<1,kt.rotation.set(0,-ln-jt*(Math.PI-2*ln),0),kt.position.set(0,0,.012+Math.sin(jt*Math.PI)*.01),cn(N,0,pe.set(D*.88,-It*.32,-.03).applyMatrix4(en.matrixWorld),gn(N,-.35,-1,-.15,kn)),cn(N,1,pe.set(-D*.88,-It*.32,-.03).applyMatrix4(en.matrixWorld),gn(N,.35,-1,-.15,kn)),jt>0&&jt<1){let Ge=Math.sin(Math.PI*dn(jt,0,.7));pe.set(D*.88,-It*.32,-.03).applyMatrix4(en.matrixWorld),Pe.set(D-.03,It*.18,.03).applyMatrix4(kt.matrixWorld),cn(N,0,Ut.lerpVectors(pe,Pe,Ge),gn(N,-.35,-1,-.15,kn))}Pt(N,en.position),N.head.updateWorldMatrix(!0,!1),me.position.set(0,N.headD*.06,N.headD*.5).applyMatrix4(N.head.matrixWorld),N.head.getWorldQuaternion(me.quaternion);let gt=T.dad,se=ot.position;Fn(gt,se.x-.05,se.z-.6,0,I.y),J(gt,-.01,0,.04),gt.torso.rotation.x=.16;let Ie=b/2.2%1,Ne=(Math.floor(b/2.2)%4+4)%4,sn=Math.sin(Math.PI*dn(Ie,.25,.75));Ee.forEach((Ge,Ce)=>{Ge.position.copy(Ge.userData.home),Ge.rotation.set(Math.PI/2,0,Ce===Ne?Math.PI*Un(dn(Ie,.3,.7))*0:0)});let qe=Ee[Ne];pe.copy(qe.userData.home),pe.y+=sn*.09,qe.position.copy(pe),qe.rotation.set(Math.PI/2+Math.PI*Un(dn(Ie,.3,.7)),0,0),Pe.copy(pe).add(Mn.set(.04,.15,-.28)),Se.position.copy(Pe),Se.up.set(0,1,0),Se.lookAt(pe),cn(gt,0,Pe,gn(gt,-.8,-.6,-.2,kn)),Pn(gt,.2,gt.torsoL*.12,.05,Be),cn(gt,1,Be,gn(gt,1,-.1,-.4,kn)),Pt(gt,pe);let Nn=ye.geometry.attributes.position.array,Bn=ye.userData.n;for(let Ge=0;Ge<Bn;Ge++){let Ce=(b*.3+Ge/Bn)%1;Nn[Ge*3]=se.x+Math.sin(b+Ge*1.3)*.1+Ce*.6,Nn[Ge*3+1]=se.y+1+Ce*2.4,Nn[Ge*3+2]=se.z+Math.cos(b*.8+Ge)*.1+Ce*.2}ye.geometry.attributes.position.needsUpdate=!0,ha(b)}let Ae={CYC:9,R1:.6,C1:2,R2:3.2,C2:4.45,RUN:4.85,GIVE:6.7,TAKE:7.3,BACK:7.6},Cl=(b,I)=>gn(b,0,0,.1,I);function $r(b,I,N,$){let dt=b.torsoL,bt=Un(dn(I,N-.6,N-.12)),Dt=Un(dn(I,N-.12,N)),jt=Un(dn(I,N,N+.35)),gt=Un(dn(I,N+.35,N+.9));return Pn(b,-.08,dt*.55,.26,Mn),Pn(b,.16,dt*.62,.2,Be),Pn(b,-.26,dt*.7,.38,si),Pn(b,-.34,dt*.72,.18,Ut),$.copy(Mn).lerp(Be,bt).lerp(si,Dt).lerp(Ut,jt).lerp(Mn,gt),b.torso.rotation.y+=.45*bt-.75*Dt*(1-gt),$}let ui=new C,Gi=new C,Es=new C;function xs(b,I){let N=T.kid1,$=T.kid2,dt=_t.A,bt=_t.B;Fn(N,dt.x,dt.z,ei(dt.x,dt.z,bt.x,bt.z));let Dt=Math.sin(Math.PI*dn(b,Ae.GIVE-.3,Ae.TAKE+.6));J(N,-N.legL*.3*Dt,-.1*Dt,.04),N.torso.rotation.x=.7*Dt,Dt>.01?(fe(ui),wi(Gi),ui.addScaledVector(Gi,.1),Cl(N,Gi),Es.copy(ui).sub(Gi),Pn(N,-.1,N.torsoL*.5,.25,Gi),Es.lerpVectors(Gi,Es,Un(Dt*1.4)),cn(N,0,Es)):cn(N,0,$r(N,b<Ae.CYC/2?b:b-Ae.CYC,Ae.R1,ui)),Pn(N,.2,N.torsoL*.08,.07,Gi),cn(N,1,Gi,gn(N,.5,-.2,-1,kn)),Fn($,bt.x,bt.z,ei(bt.x,bt.z,dt.x,dt.z)),J($,-.006,0,.03);let jt=Un(dn(b,Ae.C1-.6,Ae.C1-.1))*(1-Un(dn(b,Ae.C1+.2,Ae.C1+.7)));b<Ae.C1+.7&&jt>.001?(Pn($,-.08,$.torsoL*.55,.26,ui),Pn($,-.12,$.torsoL*.85,.36,Gi),cn($,0,Es.lerpVectors(ui,Gi,jt)),Pn($,.12,$.torsoL*.8,.34,Gi),Pn($,.14,$.torsoL*.4,.1,ui),cn($,1,Es.lerpVectors(ui,Gi,jt))):(cn($,0,$r($,b,Ae.R2,ui)),Pn($,.19,$.torsoL*.1,.08,Gi),cn($,1,Gi,gn($,.5,-.2,-1,kn)));let gt=_t.Wt,se=_t.Dc,Ie=_t.Ad,Ne=I;if(Ne<Ae.R2){let sn=Un(Ne/.8);pn(gt.x,0,gt.z,Uh(ei(Ie.x,Ie.z,gt.x,gt.z),ei(gt.x,gt.z,bt.x,bt.z),sn)),xn(),_.tail.rotation.x=.6+Math.sin(tr*6)*.35}else if(Ne<Ae.RUN){let sn=Un(dn(Ne,Ae.R2,Ae.C2-.25));ui.lerpVectors(gt,se,sn);let qe=Math.sin(Math.PI*dn(Ne,Ae.C2-.35,Ae.C2+.35)),Nn=Uh(ei(gt.x,gt.z,bt.x,bt.z),ei(gt.x,gt.z,se.x,se.z),Un(dn(Ne,Ae.R2,Ae.R2+.35)));pn(ui.x,qe*.45,ui.z,Uh(Nn,ei(se.x,se.z,bt.x,bt.z),Un(dn(Ne,Ae.C2-.6,Ae.C2-.3)))),qe>0?On(qe):(Kt(sn*gt.distanceTo(se)/Ln*2*Math.PI,1),bi(1-Un(dn(Ne,Ae.R2,Ae.R2+.35)))),_.jaw.rotation.x=.35*Math.sin(Math.PI*dn(Ne,Ae.C2-.3,Ae.C2+.05))}else if(Ne<Ae.GIVE){let sn=Un(dn(Ne,Ae.RUN,Ae.GIVE));ui.lerpVectors(se,Ie,sn),pn(ui.x,0,ui.z,Uh(ei(se.x,se.z,Ie.x,Ie.z),ei(Ie.x,Ie.z,dt.x,dt.z),Un(dn(sn,.8,1)))),Kt(sn*se.distanceTo(Ie)/Ln*2*Math.PI,1-Un(dn(sn,.85,1))),_.jaw.rotation.x=.12}else if(pn(Ie.x,0,Ie.z,ei(Ie.x,Ie.z,dt.x,dt.z)),_.body.position.y=.34,_.head.rotation.x=-.1,_.jaw.rotation.x=Ne<Ae.TAKE?.12:.3,_.tail.rotation.x=.6+Math.sin(tr*8)*.4,Ne>Ae.BACK){let sn=Un(dn(Ne,Ae.BACK,Ae.CYC-.35)),qe=Un(dn(Ne,Ae.CYC-.45,Ae.CYC));ui.lerpVectors(Ie,gt,sn),_n(),pn(ui.x,0,ui.z,ei(Ie.x,Ie.z,gt.x,gt.z)),qe>0?(xn(),_.body.rotation.x*=qe,_.body.position.y=us(.36,.3,qe),_.body.position.z=.05*qe,_.legs.forEach(Nn=>Nn.rotation.x*=qe),_.head.rotation.x*=qe):Kt(sn*Ie.distanceTo(gt)/Ln*2*Math.PI,1-Un(dn(Ne,Ae.CYC-.7,Ae.CYC-.35))*.5),_.jaw.rotation.x=0,_.tail.rotation.x=.6+Math.sin(tr*6)*.35}}let tr=0;function ha(b){tr=b;let I=Ae.CYC,N=(b%I+I)%I,$=new C,dt=new C,bt=T.kid1,Dt=T.kid2,jt=(Ne,sn)=>zt(Ne,0,sn).add(Cl(Ne,pe)),gt=Ne=>(fe(Ne),Ne.add(wi(pe).multiplyScalar(.1))),se=(Ne,sn,qe,Nn,Bn)=>{ve.position.lerpVectors(Ne,sn,qe),ve.position.y+=Math.sin(qe*Math.PI)*Nn,Pe.subVectors(sn,Ne),Pe.set(-Pe.z,0,Pe.x).normalize(),ve.position.addScaledVector(Pe,Math.sin(qe*Math.PI)*Bn)};N<Ae.R1||N>=Ae.TAKE?(xs(N,N),jt(bt,ve.position)):N<Ae.C1?(xs(Ae.R1,Ae.R1),jt(bt,$),xs(Ae.C1,Ae.C1),jt(Dt,dt),xs(N,N),se($,dt,1-Math.pow(1-dn(N,Ae.R1,Ae.C1),1.25),.7,.5)):N<Ae.R2?(xs(N,N),jt(Dt,ve.position)):N<Ae.C2?(xs(Ae.R2,Ae.R2),jt(Dt,$),xs(Ae.C2,Ae.C2),gt(dt),xs(N,N),se($,dt,1-Math.pow(1-dn(N,Ae.R2,Ae.C2),1.25),.8,-.4)):(xs(N,N),gt(ve.position));let Ie=N>=Ae.R1&&N<Ae.C1||N>=Ae.R2&&N<Ae.C2;ve.rotation.set(Ie?.12*Math.sin(b*3):0,Ie?b*18:0,Ie?.1:0),Pt(bt,ve.position,N>=Ae.R1+.1&&N<Ae.GIVE-.4?.8:1),Pt(Dt,ve.position,.9)}let ua=14,da=new Map,Ts=null;function fs(b,I,N,$,dt,bt){let Dt=b.x.toFixed(2)+b.z.toFixed(2)+I.x.toFixed(2)+I.z.toFixed(2)+N,jt=da.get(Dt);if(!jt){let gt=De.Wm/2+2+N*.3,se=De.Dm/2+2.3+N*.3;jt=new Zo([b.clone(),new C((b.x+gt)/2,0,se),new C(gt,0,De.Dm/2+.6),new C(gt,0,-De.Dm/2-.8),I.clone()],!1,"centripetal"),jt.arcLengthDivisions=80,jt.userData={len:jt.getLength()},da.set(Dt,jt)}return $>0?(jt.getPointAt(Math.min(1,$),dt),bt&&jt.getTangentAt(Math.min(1,$),bt)):(dt.copy(b),bt&&jt.getTangentAt(0,bt)),dt.y=0,jt.userData.len}let Fs=new C,nn={dad:.15,mom:.75,kid1:.45,kid2:1.05},ur=(b,I,N)=>N.set(b,0,I).applyAxisAngle(H.set(0,1,0),A.rotation.y).add(A.position),Rl=()=>[[T.dad,-.27,-.2,.95,.35,0,2.4],[T.mom,.27,-.24,.95,-.5,.15,2.35],[T.kid1,-.28,.22,.95,-.62,.3,2.6],[T.kid2,.2,.2,.95,-.45,.4,2.55]];function fa(b,I){let N=De.famC,$=.28,dt=Math.cos($),bt=Math.sin($),Dt=(Ce,In,Tn)=>Tn.set(N.x+Ce*dt+In*bt,0,N.z-Ce*bt+In*dt);A.visible=!0,A.position.copy(De.carP),A.rotation.set(0,Math.PI,0),wt.forEach(Ce=>Ce.rotation.set(0,0,0));let jt=I.famGo,gt=jt*ua,se=Rl(),Ie=0,Ne=new C,sn=new C;se.forEach(([Ce,In,Tn,$n,mn,mi,oi])=>{Dt(In,Tn,Ne),ur($n+.55,mn,sn);let un=mi+fs(Ne,sn,nn[Ce.name],0,Ut)/oi;Ie=Math.max(Ie,un),Ce.root.userData.hidden=jt>0&&gt>un+.25});let qe=Dt(.72,.36,new C),Nn=ur(1.4,-.55,new C),Bn=.3+fs(qe,Nn,1.3,0,Ut)/3;Ie=Math.max(Ie,Bn+.4);let Ge=Ie+.9;if(jt<=0){se.forEach(([Ce,In,Tn],$n)=>{Dt(In,Tn,Ut),Fn(Ce,Ut.x,Ut.z,$+($n===0?.12:$n===1?-.12:0)),be(Ce,b,$n),Ce.head.rotation.y*=.4}),pn(qe.x,0,qe.z,$-.35),xn(),_.tail.rotation.x=.6+Math.sin(b*6)*.35,_.head.rotation.y=Math.sin(b*.7)*.3,_.root.userData.hidden=!1,Wh(b);return}se.forEach(([Ce,In,Tn,$n,mn,mi,oi],un)=>{Dt(In,Tn,Ne),ur($n+.55,mn,sn);let qt=fs(Ne,sn,nn[Ce.name],0,Ut),yn=Math.max(0,Math.min(qt,(gt-mi)*oi));if(fs(Ne,sn,nn[Ce.name],qt>0?yn/qt:1,Ut,Fs),gt<mi){Fn(Ce,Ut.x,Ut.z,$),be(Ce,b,un);return}if(yn>=qt){Fn(Ce,Ut.x,Ut.z,ei(Ut.x,Ut.z,A.position.x,A.position.z));let An=Fh((gt-mi-qt/oi)/.25);J(Ce,-Ce.legL*.35*An,-.08*An,.03),Ce.torso.rotation.x=.5*An;return}Fn(Ce,Ut.x,Ut.z,Math.atan2(Fs.x,Fs.z)),Jt(Ce,yn/(4*Ce.legL*Math.sin(oi>2?.62:.42))*2*Math.PI,1,oi>2)});{let Ce=fs(qe,Nn,1.3,0,Ut),In=Math.max(0,Math.min(Ce,(gt-.3)*3));if(fs(qe,Nn,1.3,In/Ce,Ut,Fs),In<Ce)pn(Ut.x,0,Ut.z,Math.atan2(Fs.x,Fs.z)),Kt(b*12,1);else{let Tn=Fh((gt-Bn)/.4);ur(1.4-.9*Tn,-.55,Ut),pn(Ut.x,Math.sin(Tn*Math.PI)*.45+Tn*.2,Ut.z,A.rotation.y-Math.PI/2),On(Math.sin(Tn*Math.PI))}_.root.userData.hidden=gt>Bn+.4}if(gt>Ge){let Ce=gt-Ge,In=1.5*Math.min(Ce,3.7)**2+Math.max(0,Ce-3.7)*11.1;if(!Ts){let $n=De.carP,mn=De.roadZ+1.05;Ts=new Zo([$n.clone(),new C($n.x,0,mn+4.5),new C($n.x-1.2,0,mn+1.6),new C($n.x-4.5,0,mn),new C($n.x-90,0,mn)],!1,"centripetal"),Ts.arcLengthDivisions=120,Ts.userData={len:Ts.getLength()}}let Tn=Math.min(1,In/Ts.userData.len);Ts.getPointAt(Tn,A.position),Ts.getTangentAt(Tn,Fs),A.rotation.set(0,Math.atan2(Fs.x,Fs.z),0),wt.forEach($n=>$n.rotation.x=In/.32),A.visible=In<75}}function Wh(b){let I=T.dad,N=T.mom,$=T.kid1,dt=T.kid2;i.updateMatrixWorld(!0);let bt=Math.sin(b*1.1)*.004;cn(I,1,Pn(N,.07,N.torsoL*.86+bt,-.08,pe),gn(I,.3,-.6,-1,kn)),cn(I,0,Pn($,-.05,$.torsoL*.93,0,pe),gn(I,-.8,-.5,-.3,kn)),cn(N,0,Pn(I,.06,I.torsoL*.35,-.1,pe),gn(N,-.2,-.6,-1,kn)),cn(N,1,Pn(dt,.06,dt.torsoL*.93,0,pe),gn(N,.8,-.5,-.3,kn)),$.root.updateMatrixWorld(!0),dt.root.updateMatrixWorld(!0),pe.setFromMatrixPosition($.sh[1].matrixWorld),Pe.setFromMatrixPosition(dt.sh[0].matrixWorld),Mn.lerpVectors(pe,Pe,.5),Mn.y=Math.min(pe.y-$.U-$.F*.6,Pe.y-dt.U-dt.F*.5),Mn.addScaledVector(gn($,0,0,1,Be),.06),cn($,1,si.copy(Mn).add(Be.set(-.025,0,0)),gn($,.6,-.6,-.4,kn)),cn(dt,0,si.copy(Mn).add(Be.set(.025,0,0)),gn(dt,-.6,-.6,-.4,kn))}let Os=1;function pa(b,I){if(!De)return;let N=I.life,$=I.fam>.001&&I.famGo<.999,dt=N>.001?"life":$?"fam":null;if(i.visible=!!dt,A.visible=dt==="life",A.visible&&(A.position.copy(De.carF),A.rotation.set(0,Math.PI/2,0),wt.forEach(Dt=>Dt.rotation.set(0,0,0))),R.concat([_]).forEach(Dt=>Dt.root.userData.hidden=!1),Object.entries(w).forEach(([Dt,jt])=>jt.visible=dt==="life"&&I.scene===Dt),!dt)return!1;P.forEach(Dt=>{let jt=I.scene==="winter"&&dt==="life"?Dt.hat:Dt.base;Dt.p.color.equals(jt)||(Dt.p.color.copy(jt),a.setColorAt(Dt.p.idx,jt),a.instanceColor.needsUpdate=!0)}),R.forEach(Dn),_n(),Os=dt==="life"?Un(N/.5):1,dt==="fam"?fa(b,I):I.scene==="winter"?ki(b):I.scene==="spring"?Ni(b):I.scene==="summer"&&Al(b),i.updateMatrixWorld(!0);let bt=(Dt,jt)=>{for(let gt of Dt){if(gt.owner&&gt.owner.userData.hidden){jt.setMatrixAt(gt.idx,d);continue}h.compose(gt.off,gt.rot?u.setFromEuler(gt.rot):u.identity(),gt.scl),p.multiplyMatrices(gt.node.matrixWorld,h),jt.setMatrixAt(gt.idx,p)}jt.instanceMatrix.needsUpdate=!0};return bt(l.cap,o),bt(l.sph,a),bt(l.cyl,c),st(),r.transparent=Os<.999,r.opacity=Os,!0}return{group:i,layout:Te,update:pa,setShadows(b){o.castShadow=a.castShadow=c.castShadow=b},heights(){i.updateMatrixWorld(!0);let b={};return R.forEach(I=>{I.head.updateWorldMatrix(!0,!1);let N=pe.set(0,I.headD*.52,0).applyMatrix4(I.head.matrixWorld).y;b[I.name]=+(N-I.root.position.y).toFixed(3)}),_.body.updateWorldMatrix(!0,!1),b.dog=+(pe.set(0,.125,0).applyMatrix4(_.body.matrixWorld).y-_.root.position.y).toFixed(3),b},points(){i.updateMatrixWorld(!0);let b={},I=N=>{let $=new C;return N.getWorldPosition($),[+$.x.toFixed(3),+$.y.toFixed(3),+$.z.toFixed(3)]};return R.forEach(N=>{b[N.name]={root:I(N.root),head:I(N.head),torso:I(N.torso),yaw:N.root.rotation.y}}),R.forEach(N=>{b[N.name].feet=N.ank.map(I),b[N.name].hidden=!!N.root.userData.hidden}),b.dog={root:I(_.root),head:I(_.head),yaw:_.root.rotation.y,feet:_.legs.map(N=>{let $=new C(0,-.34,.02);return N.localToWorld($),[+$.x.toFixed(3),+$.y.toFixed(3),+$.z.toFixed(3)]})},b.frisbee=I(ve),b.snowball=I(it),b.kite=I(yt),b.book=I(en),b.grill=I(ot),b.lounger=I(fn),b.sofa=I(k),b.snowman=I(j),b.bed=I(tt),b},info(){return{visible:i.visible,car:A.visible&&i.visible,people:i.visible&&!T.dad.root.userData.hidden,opacity:Os,scenes:Object.fromEntries(Object.entries(w).map(([b,I])=>[b,I.visible]))}}}}var kv=`
float h3d_hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float h3d_noise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3d_hash(i), h3d_hash(i + vec3(1,0,0)), f.x), mix(h3d_hash(i + vec3(0,1,0)), h3d_hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3d_hash(i + vec3(0,0,1)), h3d_hash(i + vec3(1,0,1)), f.x), mix(h3d_hash(i + vec3(0,1,1)), h3d_hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;function Oh(i){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
`+kv)}function Rp(i){i.onBeforeCompile=t=>{Oh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 e = min(vH3dUv, 1.0 - vH3dUv);
      float seam = smoothstep(0.012, 0.045, min(e.x, e.y));
      float pores = h3d_noise(vH3dW * 55.0);
      float big = h3d_noise(vH3dW * 2.3);
      diffuseColor.rgb *= (0.93 + 0.07 * big) * (0.95 + 0.06 * pores);
      diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.80, 0.80, 0.81), diffuseColor.rgb, seam);`)},i.customProgramCacheKey=()=>"h3d-block"}function Pp(i){i.onBeforeCompile=t=>{Oh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float n1 = h3d_noise(vH3dW * 70.0), n2 = h3d_noise(vH3dW * 1.7);
      diffuseColor.rgb *= 0.965 + 0.045 * n1 + 0.03 * (n2 - 0.5);`)},i.customProgramCacheKey=()=>"h3d-plaster"}function Ip(i){i.onBeforeCompile=t=>{Oh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float g1 = h3d_noise(vH3dW * 0.11), g2 = h3d_noise(vH3dW * 0.9), g3 = h3d_noise(vH3dW * 7.0);
      diffuseColor.rgb *= 0.86 + 0.16 * g1 + 0.07 * g2 + 0.06 * g3;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 1.0, 0.86), smoothstep(0.55, 0.8, g1) * 0.5);`)},i.customProgramCacheKey=()=>"h3d-ground"}function Dp(i){i.onBeforeCompile=t=>{Oh(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb *= 0.94 + 0.08 * h3d_noise(vec3(vH3dW.x * 9.0, vH3dW.y * 0.5, vH3dW.z * 0.5));`)},i.customProgramCacheKey=()=>"h3d-metal"}function Lp(i,t){i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
 diffuseColor.rgb *= mix(0.72, 1.04, vTip);`)},i.customProgramCacheKey=()=>"h3d-grass"}var lr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ds=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Gv=new so(-1,1,1,-1,0,1),xd=class extends Zn{constructor(){super(),this.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rn([0,2,0,0,2,0],2))}},Vv=new xd,cr=class{constructor(t){this._mesh=new ze(Vv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Gv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var aa=class extends ds{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof hi?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=hs.clone(t.uniforms),this.material=new hi({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new cr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Sl=class extends ds{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Bh=class extends ds{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var zh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ne);this._width=n.width,this._height=n.height,e=new _i(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new aa(lr),this.copyPass.material.blending=Xi,this.timer=new Ja}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sl!==void 0&&(o instanceof Sl?n=!0:o instanceof Bh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var kh=class extends ds{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Np={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var la=class i extends ds{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ne(t.x,t.y):new ne(256,256),this.clearColor=new Bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new _i(r,o,{type:Mi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new _i(r,o,{type:Mi,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new _i(r,o,{type:Mi,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Np;this.highPassUniforms=hs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hi({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ne(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hs.clone(lr.uniforms),this.blendMaterial=new hi({uniforms:this.copyUniforms,vertexShader:lr.vertexShader,fragmentShader:lr.fragmentShader,premultipliedAlpha:!0,blending:Wr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Bt,this._oldClearAlpha=1,this._basic=new Qi,this._fsQuad=new cr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ne(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new hi({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new hi({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};la.BlurDirectionX=new ne(1,0);la.BlurDirectionY=new ne(0,1);var bl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Gh=class extends ds{constructor(){super(),this.isOutputPass=!0,this.uniforms=hs.clone(bl.uniforms),this.material=new Jo({name:bl.name,uniforms:this.uniforms,vertexShader:bl.vertexShader,fragmentShader:bl.fragmentShader}),this._fsQuad=new cr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Cn.getTransfer(this._outputColorSpace)===qn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===tl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===el?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===il&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var wl={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ne},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new tn},cameraProjectionMatrixInverse:{value:new tn},cameraWorldMatrix:{value:new tn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new C(-1,-1,-1)},sceneBoxMax:{value:new C(1,1,1)}},vertexShader:`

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
		}`},El={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Vh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Up(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=Hv(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],c=2*Math.PI*a/n,l=new C(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Mr(s,t,t);return r.wrapS=Rs,r.wrapT=Rs,r.needsUpdate=!0,r}function Hv(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var Tl={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:_d(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ne},cameraProjectionMatrixInverse:{value:new tn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function _d(i,t,e){let n=Wv(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Wv(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new C(Math.cos(r),Math.sin(r),o))}return n}var Hh=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,p=(c+l)*h,u=c-p,d=l-p,x=t-u,y=e-d,f,m;x>y?(f=1,m=0):(f=0,m=1);let M=x-f+h,T=y-m+h,_=x-1+2*h,R=y-1+2*h,P=c&255,g=l&255,v=this.perm[P+this.perm[g]]%12,F=this.perm[P+f+this.perm[g+m]]%12,w=this.perm[P+1+this.perm[g+1]]%12,B=.5-x*x-y*y;B<0?n=0:(B*=B,n=B*B*this._dot(this.grad3[v],x,y));let k=.5-M*M-T*T;k<0?s=0:(k*=k,s=k*k*this._dot(this.grad3[F],M,T));let Q=.5-_*_-R*R;return Q<0?r=0:(Q*=Q,r=Q*Q*this._dot(this.grad3[w],_,R)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),p=Math.floor(e+l),u=Math.floor(n+l),d=1/6,x=(h+p+u)*d,y=h-x,f=p-x,m=u-x,M=t-y,T=e-f,_=n-m,R,P,g,v,F,w;M>=T?T>=_?(R=1,P=0,g=0,v=1,F=1,w=0):M>=_?(R=1,P=0,g=0,v=1,F=0,w=1):(R=0,P=0,g=1,v=1,F=0,w=1):T<_?(R=0,P=0,g=1,v=0,F=1,w=1):M<_?(R=0,P=1,g=0,v=0,F=1,w=1):(R=0,P=1,g=0,v=1,F=1,w=0);let B=M-R+d,k=T-P+d,Q=_-g+d,U=M-v+2*d,et=T-F+2*d,lt=_-w+2*d,V=M-1+3*d,ct=T-1+3*d,q=_-1+3*d,j=h&255,it=p&255,Mt=u&255,Qt=this.perm[j+this.perm[it+this.perm[Mt]]]%12,tt=this.perm[j+R+this.perm[it+P+this.perm[Mt+g]]]%12,rt=this.perm[j+v+this.perm[it+F+this.perm[Mt+w]]]%12,Wt=this.perm[j+1+this.perm[it+1+this.perm[Mt+1]]]%12,ae=.6-M*M-T*T-_*_;ae<0?s=0:(ae*=ae,s=ae*ae*this._dot3(this.grad3[Qt],M,T,_));let St=.6-B*B-k*k-Q*Q;St<0?r=0:(St*=St,r=St*St*this._dot3(this.grad3[tt],B,k,Q));let xe=.6-U*U-et*et-lt*lt;xe<0?o=0:(xe*=xe,o=xe*xe*this._dot3(this.grad3[rt],U,et,lt));let He=.6-V*V-ct*ct-q*q;return He<0?a=0:(He*=He,a=He*He*this._dot3(this.grad3[Wt],V,ct,q)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,p,u,d,x,y=(t+e+n+s)*c,f=Math.floor(t+y),m=Math.floor(e+y),M=Math.floor(n+y),T=Math.floor(s+y),_=(f+m+M+T)*l,R=f-_,P=m-_,g=M-_,v=T-_,F=t-R,w=e-P,B=n-g,k=s-v,Q=F>w?32:0,U=F>B?16:0,et=w>B?8:0,lt=F>k?4:0,V=w>k?2:0,ct=B>k?1:0,q=Q+U+et+lt+V+ct,j=o[q][0]>=3?1:0,it=o[q][1]>=3?1:0,Mt=o[q][2]>=3?1:0,Qt=o[q][3]>=3?1:0,tt=o[q][0]>=2?1:0,rt=o[q][1]>=2?1:0,Wt=o[q][2]>=2?1:0,ae=o[q][3]>=2?1:0,St=o[q][0]>=1?1:0,xe=o[q][1]>=1?1:0,He=o[q][2]>=1?1:0,de=o[q][3]>=1?1:0,We=F-j+l,yt=w-it+l,an=B-Mt+l,ti=k-Qt+l,Sn=F-tt+2*l,Xn=w-rt+2*l,fn=B-Wt+2*l,li=k-ae+2*l,Yn=F-St+3*l,Hn=w-xe+3*l,me=B-He+3*l,en=k-de+3*l,D=F-1+4*l,It=w-1+4*l,ln=B-1+4*l,kt=k-1+4*l,ot=f&255,Ee=m&255,Se=M&255,ve=T&255,A=a[ot+a[Ee+a[Se+a[ve]]]]%32,S=a[ot+j+a[Ee+it+a[Se+Mt+a[ve+Qt]]]]%32,K=a[ot+tt+a[Ee+rt+a[Se+Wt+a[ve+ae]]]]%32,Ct=a[ot+St+a[Ee+xe+a[Se+He+a[ve+de]]]]%32,ft=a[ot+1+a[Ee+1+a[Se+1+a[ve+1]]]]%32,Nt=.6-F*F-w*w-B*B-k*k;Nt<0?h=0:(Nt*=Nt,h=Nt*Nt*this._dot4(r[A],F,w,B,k));let wt=.6-We*We-yt*yt-an*an-ti*ti;wt<0?p=0:(wt*=wt,p=wt*wt*this._dot4(r[S],We,yt,an,ti));let ut=.6-Sn*Sn-Xn*Xn-fn*fn-li*li;ut<0?u=0:(ut*=ut,u=ut*ut*this._dot4(r[K],Sn,Xn,fn,li));let at=.6-Yn*Yn-Hn*Hn-me*me-en*en;at<0?d=0:(at*=at,d=at*at*this._dot4(r[Ct],Yn,Hn,me,en));let Rt=.6-D*D-It*It-ln*ln-kt*kt;return Rt<0?x=0:(Rt*=Rt,x=Rt*Rt*this._dot4(r[ft],D,It,ln,kt)),27*(h+p+u+d+x)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var ca=class i extends ds{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Up(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new _i(this.width,this.height,{type:Mi,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new hi({defines:Object.assign({},wl.defines),uniforms:hs.clone(wl.uniforms),vertexShader:wl.vertexShader,fragmentShader:wl.fragmentShader,blending:Xi,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Wa,this.normalMaterial.blending=Xi,this.pdMaterial=new hi({defines:Object.assign({},Tl.defines),uniforms:hs.clone(Tl.uniforms),vertexShader:Tl.vertexShader,fragmentShader:Tl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new hi({defines:Object.assign({},El.defines),uniforms:hs.clone(El.uniforms),vertexShader:El.vertexShader,fragmentShader:El.fragmentShader,blending:Xi}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new hi({uniforms:hs.clone(lr.uniforms),vertexShader:lr.vertexShader,fragmentShader:lr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Qa,blendDst:oo,blendEquation:Is,blendSrcAlpha:ja,blendDstAlpha:oo,blendEquationAlpha:Is}),this.blendMaterial=new hi({uniforms:hs.clone(Vh.uniforms),vertexShader:Vh.vertexShader,fragmentShader:Vh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Bc,blendSrc:Qa,blendDst:oo,blendEquation:Is,blendSrcAlpha:ja,blendDstAlpha:oo,blendEquationAlpha:Is}),this._fsQuad=new cr(null),this._originalClearColor=new Bt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Zs;s.format=Js,s.type=Tr,this.normalRenderTarget=new _i(this.width,this.height,{minFilter:Ti,magFilter:Ti,type:Mi,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=_d(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Xi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Xi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Xi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Xi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Xi,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Hh,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new Mr(s,t,t,bs,es);return r.wrapS=Rs,r.wrapT=Rs,r.needsUpdate=!0,r}};ca.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Xv={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:.32},uGrain:{value:.035},uNight:{value:0},uRes:{value:new ne(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Fp(i,t,e,n,s,r){if(n==="low")return null;let o=new _i(s,r,{type:Mi,samples:n==="high"?4:0}),a=new zh(i,o);a.addPass(new kh(t,e));let c=null;if(n==="high"){c=new ca(t,e,s,r),c.output=ca.OUTPUT.Default,c.blendIntensity=.85,c.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),c.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});let p=c.setSize.bind(c);c.setSize=(u,d)=>p(Math.max(1,u>>1),Math.max(1,d>>1)),a.addPass(c)}let l=new la(new ne(s/2,r/2),0,.55,1.6);l.enabled=!1,a.addPass(l),a.addPass(new Gh);let h=new aa(Xv);return a.addPass(h),{composer:a,bloom:l,grade:h,gtao:c,setSize(p,u,d){a.setPixelRatio(d),a.setSize(p,u),l.resolution.set(p*d/2,u*d/2),h.uniforms.uRes.value.set(p*d,u*d)},dispose(){a.dispose(),c&&c.dispose()}}}var ws=window.gsap,Jn=i=>i<0?0:i>1?1:i,Zr=i=>1-Math.pow(1-i,3),Op=i=>1+2.4*Math.pow(i-1,3)+1.4*Math.pow(i-1,2),Rn=(i,t,e)=>i+(t-i)*e,Ft=i=>new Bt(i),vd=(i,t,e,n)=>i.copy(t).lerp(e,n),Ci=12400,vi=1e4,Si=400,qv=[[2400,400,2500,3300],[4e3,400,4100,2e3],[5700,400,5800,2e3],[2500,2e3,8700,2100],[400,3300,7600,3400],[6e3,3400,6100,9600],[7500,3400,7600,5900],[6100,5900,8700,6e3],[8700,400,8800,9600],[8800,3300,12e3,3400],[8800,5e3,12e3,5100]],yd=[["N",900,1800,"wh"],["N",7300,8100,"wh"],["N",9700,11100,"w"],["N",3e3,4e3,"d"],["E",3700,4700,"w"],["E",6400,7800,"w"],["S",9700,11300,"w"],["S",6700,8100,"w"],["S",800,2400,"w"],["S",3300,5100,"d"],["W",7300,8900,"w"],["W",4300,5700,"w"]],Yv=[["h",2700,800,2050],["h",4600,700,2050],["h",6100,700,2050],["v",2350,800,2450],["v",2350,800,8750],["v",3550,800,8750],["v",5150,700,8750],["v",5050,700,7550],["h",7800,800,5950],["h",2700,1600,3350]],Kr=[8800,3400,12e3,5e3],Rr=[800,1e4,5800,12500],fo=[2500,-1400,4500,0],Ve=.4,Li=.25,po=11,mo=.25,$s=Ve+po*Li+mo,Ri=pi.degToRad(30),Bi=.5,on={block:Ft("#DAD7D0"),concrete:Ft("#A9A7A1"),sand:Ft("#C9B28C"),earth:Ft("#5E5042"),xps:Ft("#B8C3C4"),pile:Ft("#3A3C41"),wood:Ft("#B08D66"),yellow:Ft("#FFC014"),metal:Ft("#555B64"),plaster:Ft("#E9E3D7"),plinth:Ft("#3B3C40"),frame:Ft("#26282C"),glass:Ft("#56677A"),deck:Ft("#8A684A"),picket:Ft("#7E6853"),paver:Ft("#A6A197"),spruce:Ft("#FFFFFF"),grassDry:Ft("#95A178"),grass:Ft("#6F8A4E"),snow:Ft("#F1F3F5"),autumnGrass:Ft("#B09A62"),birchLeaf:Ft("#86A05E"),autumnLeaf:Ft("#D99A35"),bush:Ft("#56714A"),warm:Ft("#FFB46A"),soffit:Ft("#D9D3C7"),sill:Ft("#A3A7AD")};function Zv(i,t){t=t||{};let e=!!t.reduce;ws&&ws.ticker.lagSmoothing(250,50);let n=t.onEvent||function(){},s=Math.min(window.innerWidth,window.innerHeight)<600||/Mobi|Android/i.test(navigator.userAgent),r=new Ch({antialias:!0,alpha:!1,powerPreference:"high-performance"}),o=r.getContext(),a=o.getExtension("WEBGL_debug_renderer_info"),c=a?String(o.getParameter(a.UNMASKED_RENDERER_WEBGL)):"",l=new URLSearchParams(location.search).get("q"),h=/SwiftShader|llvmpipe|Mali-(4|T[67])|Adreno \(TM\) [345]\d\d|PowerVR SGX|Intel\(R\) HD Graphics [2-5]\d{2,3}\b/i.test(c),p=/Radeon\(TM\) Vega \d|Vega \d Graphics|UHD Graphics|HD Graphics|Iris/i.test(c),u=l||(h?"low":s||p?"medium":"high"),d={high:1.5,medium:s?1.5:1.25,low:1},x=Math.min(window.devicePixelRatio||1,d[u]);r.setPixelRatio(x),r.outputColorSpace=os,r.toneMapping=ao,r.toneMappingExposure=1,r.shadowMap.enabled=!0,r.shadowMap.type=ro,r.shadowMap.autoUpdate=!1,r.localClippingEnabled=!0;let y=r.domElement;y.className="h3d__canvas",i.appendChild(y),i.classList.add("q-"+u);let f=new Vo,m=new $i(30,1,.5,600),M={top:{value:Ft("#9DB4C8")},hor:{value:Ft("#E8E3D8")},sunDir:{value:new C(.5,.4,.6).normalize()},sunCol:{value:Ft("#FFE2B8")},sunAmt:{value:.35}},T=new hi({side:Yi,depthWrite:!1,fog:!1,uniforms:M,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt; varying vec3 vP;void main(){ float h = clamp(vP.y, 0.0, 1.0); vec3 c = mix(hor, top, pow(h, 0.5));float s = max(dot(normalize(vP), sunDir), 0.0); c += sunCol * (pow(s, 6.0) * 0.4 + pow(s, 900.0) * 2.0) * sunAmt;gl_FragColor = vec4(c, 1.0); }"});f.add(new ze(new ts(500,32,16),T)),f.fog=new Ua(Ft("#E6D7C2"),75,300);let _=new qa(Ft("#C9D7E4"),Ft("#857A69"),1.25);f.add(_);let R=new Ka(Ft("#FFF1DE"),2.4);R.castShadow=!0;let P=u==="high"&&!s?2048:1024;R.shadow.mapSize.set(P,P),R.shadow.bias=-4e-4,R.shadow.normalBias=.03,R.shadow.radius=4;let g=R.shadow.camera;g.left=-21,g.right=21,g.top=21,g.bottom=-21,g.near=5,g.far=100,f.add(R,R.target);let v=new jo(Ft("#FFB46A"),0,8,1.6),F=new jo(Ft("#FFB46A"),0,9,1.6);f.add(v,F);let w={block:new Vt({color:16777215,roughness:.95}),concrete:new Vt({color:on.concrete,roughness:.9}),sand:new Vt({color:on.sand,roughness:1}),earth:new Vt({color:on.earth,roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),xps:new Vt({color:on.xps,roughness:.8}),pile:new Vt({color:on.pile,roughness:.45,metalness:.6}),wood:new Vt({color:on.wood,roughness:.85}),yellow:new Vt({color:on.yellow,roughness:.6,emissive:on.yellow,emissiveIntensity:.15}),metal:new Vt({color:on.metal,roughness:.5,metalness:.2}),rib:new Vt({color:Ft("#7E858F"),roughness:.3,metalness:.35}),plaster:new Vt({color:on.plaster.clone(),roughness:.93,clippingPlanes:[new as(new C(0,-1,0),0)]}),plinth:new Vt({color:on.plinth,roughness:.8}),frame:new Vt({color:on.frame,roughness:.55,metalness:.25}),glass:new Vt({color:on.glass,roughness:.04,metalness:.65,emissive:on.warm,emissiveIntensity:0}),deck:new Vt({color:16777215,roughness:.82}),picket:new Vt({color:on.picket,roughness:.85}),post:new Vt({color:on.frame,roughness:.5,metalness:.4}),paver:new Vt({color:16777215,roughness:.95}),spruce:new Vt({color:16777215,roughness:1,vertexColors:!0}),trunk:new Vt({color:16777215,roughness:.9,vertexColors:!0}),leaf:new Vt({color:on.birchLeaf.clone(),roughness:1,vertexColors:!0}),bush:new Vt({color:on.bush.clone(),roughness:1,vertexColors:!0}),twig:new Vt({color:16777215,roughness:.85,vertexColors:!0}),haze:new Vt({color:Ft("#B9B2AA"),roughness:1,transparent:!0,opacity:.34,depthWrite:!1}),office:new Qi({color:on.yellow,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),roofSnow:new Vt({color:on.snow,roughness:.9,transparent:!0,opacity:0}),soffit:new Vt({color:on.soffit,roughness:.9}),sill:new Vt({color:on.sill,roughness:.4,metalness:.5}),chrome:new Vt({color:Ft("#D2D5DA"),roughness:.25,metalness:.9}),lamp:new Vt({color:Ft("#FFF0D8"),emissive:on.warm,emissiveIntensity:0,roughness:.5}),film:new Vt({color:Ft("#DCE5EA"),roughness:.12,metalness:.1,transparent:!0,opacity:.32,depthWrite:!1}),bag:new Vt({color:Ft("#E6E2DA"),roughness:.9}),truck:new Vt({color:16777215,roughness:.5,metalness:.15,vertexColors:!0})};Rp(w.block),Pp(w.plaster),Dp(w.metal),w.plinth.clippingPlanes=w.plaster.clippingPlanes;{let L=document.createElement("canvas");L.width=64,L.height=8;let z=L.getContext("2d");z.fillStyle="#808080",z.fillRect(0,0,64,8),z.fillStyle="#9a9a9a",z.fillRect(30,0,4,8);let W=new br(L);W.wrapS=W.wrapT=Rs,w.metal.bumpMap=W,w.metal.bumpScale=.6}let B=u==="low"?80:140,k=new Hi(640,640,B,B);k.rotateX(-Math.PI/2);let Q=(L,z)=>{let W=Math.hypot(L,z),X=pi.smoothstep(W,26,70);return(Math.sin(L*.04)*Math.cos(z*.045)*3+Math.sin(L*.09+z*.06)*1.1)*X};{let L=k.attributes.position;for(let z=0;z<L.count;z++)L.setY(z,Q(L.getX(z),L.getZ(z)));k.computeVertexNormals()}let U=new Vt({color:on.grassDry.clone(),roughness:1});Ip(U);let et=new ze(k,U);et.receiveShadow=!0,f.add(et);let lt=(L,z)=>{let W=document.createElement("canvas");W.width=W.height=z;let X=W.getContext("2d"),Gt=X.createRadialGradient(z/2,z/2,0,z/2,z/2,z/2);return L.forEach(([ie,ee])=>Gt.addColorStop(ie,ee)),X.fillStyle=Gt,X.fillRect(0,0,z,z),new br(W)},V=lt([[0,"rgba(0,0,0,0.55)"],[.15,"rgba(0,0,0,0.5)"],[1,"rgba(0,0,0,0)"]],128),ct=lt([[0,"rgba(255,200,130,1)"],[.35,"rgba(255,170,90,0.35)"],[1,"rgba(255,150,70,0)"]],64),q=lt([[0,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]],32),j=new ze(new Hi(1,1),new Qi({map:V,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-3}));j.rotation.x=-Math.PI/2,j.position.y=.02,f.add(j);let it=[new Qi({color:Ft("#3E5548"),fog:!0}),new Qi({color:Ft("#6E8584"),fog:!0})],Mt=[Ft("#3E5548"),Ft("#738A88")],Qt=new ze(gd(190,8,7,3,260),it[0]),tt=new ze(gd(290,16,12,9,200),it[1]);f.add(Qt,tt);let rt=new Le(1,1,1),Wt=new zn(.5,.5,1,12),ae=[md(1),md(2)],St=bp(5),xe=Lh(7,7,.17,.13,.6),He=Lh(11,4,.35,.42,.3),de=Ep(9),We=Lh(13,5,.15,.12,.62),yt=new ci,an=null,ti=[];{let L=u==="low"?80:u==="medium"?120:170,z=new Di(ae[0],w.spruce,L),W=new Di(St,w.trunk,40),X=new Di(xe,w.leaf,40),Gt=new Di(de,w.twig,40),ie=new Di(We,w.haze,40),ee=Yr(17),Re=0,ge=0;for(let Y=0;Y<L*2&&Re<L;Y++){let Yt=ee()*Math.PI*2,$t=38+Math.pow(ee(),.7)*95,pt=Math.sin(Yt),mt=Math.cos(Yt);if(mt>.15&&$t<110)continue;let oe=pt*$t,xt=mt*$t,Tt=Q(oe,xt);if(ee()<.18&&ge<40&&$t<80){let vt=9+ee()*5;yt.position.set(oe,Tt,xt),yt.scale.set(vt,vt,vt),yt.rotation.set(0,ee()*6,0),yt.updateMatrix(),W.setMatrixAt(ge,yt.matrix),X.setMatrixAt(ge,yt.matrix),Gt.setMatrixAt(ge,yt.matrix),ie.setMatrixAt(ge,yt.matrix),ge++;continue}let le=11+ee()*10;yt.position.set(oe,Tt-.3,xt),yt.scale.set(le*(.9+ee()*.3),le,le*(.9+ee()*.3)),yt.rotation.set(0,ee()*6,0),yt.updateMatrix(),z.setMatrixAt(Re++,yt.matrix)}z.count=Re,W.count=ge,X.count=ge,Gt.count=ge,ie.count=ge,Gt.visible=ie.visible=!1,f.add(z,W,X,Gt,ie),an=X,ti=[Gt,ie]}let Sn={uTime:{value:0},uWind:{value:u==="low"?0:1},uZone:{value:[0,0,1,1]},uZoneK:{value:0},uHouse:{value:[0,0,1,1]},uHouseK:{value:0},uSnow:{value:0},uGrow:{value:1},uPath:{value:[0,0,.1,.1]},uPathK:{value:0}},Xn=new Vt({color:Ft("#FFFFFF"),roughness:.95,side:Wi});Lp(Xn,Sn);let fn=s?5e3:26e3,li={high:fn,medium:s?fn:Math.round(fn*.55),low:s?2200:2500},Yn=wp();{let L=Yn.attributes.normal;for(let z=0;z<L.count;z++)L.setXYZ(z,0,1,0)}let Hn=new Di(Yn,Xn,fn);{let L=Yr(99),z=new Bt,W=[Ft("#7C9457"),Ft("#718C4E"),Ft("#87995D"),Ft("#93A062"),Ft("#6A8449")];for(let X=0;X<fn;X++){let Gt,ie,ee=s?30:34,Re=s?-19:-21,ge=s?35:38,Y=s?12:14,Yt=s?16:22;if(X%3)Gt=(L()-.5)*ee,ie=Re+L()*ge;else{let pt=L()*6.283,mt=Y+L()*Yt;Gt=Math.cos(pt)*mt,ie=Math.sin(pt)*mt}let $t=.8+L()*.5;yt.position.set(Gt,Q(Gt,ie),ie),yt.rotation.set((L()-.5)*.3,L()*6.28,0),yt.scale.set($t,$t*(.75+L()*.5),$t),yt.updateMatrix(),Hn.setMatrixAt(X,yt.matrix),Hn.setColorAt(X,z.copy(W[L()*W.length|0]).multiplyScalar(.94+L()*.14))}Hn.count=li[u],Hn.frustumCulled=!1,Hn.receiveShadow=!0,f.add(Hn)}class me{constructor(z,W,X,Gt,ie){ie=ie||{},this.items=X,this.mode=Gt,this.d=ie.d||.12,this.h=ie.h||1.6,this.mesh=new Di(z,W,Math.max(1,X.length)),this.mesh.count=X.length,this.mesh.instanceMatrix.setUsage(pl),this.mesh.castShadow=ie.cast!==!1,this.mesh.receiveShadow=ie.receive!==!1,this.mesh.frustumCulled=!1,ie.colors&&X.forEach((ee,Re)=>this.mesh.setColorAt(Re,ee.c)),this.last=-1,this.update(0,!0)}update(z,W){if(!W&&Math.abs(z-this.last)<1e-5)return!1;this.last=z;let X=this.d,Gt=this.items,ie=this.mode,ee=!1,Re=!1;for(let ge=0;ge<Gt.length;ge++){let Y=Gt[ge],Yt=Jn((z-Y.t*(1-X))/X),$t=Yt<=.001?0:Yt>=1?2:1;if($t!==0&&(ee=!0),!(!W&&$t!==1&&Y._s===$t)){if(Y._s=$t,Re=!0,Yt<=.001)yt.scale.set(0,0,0),yt.position.set(Y.x,Y.y,Y.z),yt.rotation.set(0,0,0);else if(yt.rotation.set(Y.rx||0,Y.ry||0,Y.rz||0,"YXZ"),ie==="drop"){let pt=Zr(Math.min(1,Yt/.8)),mt=Yt>.72?Math.sin((Yt-.72)/.28*Math.PI)*.06:0;yt.position.set(Y.x,Y.y+(1-pt)*this.h-Y.sy*mt/2,Y.z),yt.scale.set(Y.sx*(1+mt*.4),Y.sy*(1-mt),Y.sz*(1+mt*.4))}else if(ie==="grow"){let pt=Zr(Yt);yt.position.set(Y.x,Y.y-Y.sy/2+Y.sy*pt/2,Y.z),yt.scale.set(Y.sx,Math.max(1e-4,Y.sy*pt),Y.sz)}else if(ie==="growBase"){let pt=Op(Yt);yt.position.set(Y.x,Y.y,Y.z),yt.scale.set(Y.sx*pt,Y.sy*pt,Y.sz*pt)}else if(ie==="screw"){let pt=Zr(Yt);yt.position.set(Y.x,Y.y+(1-pt)*this.h,Y.z),yt.rotation.y=(1-pt)*14,yt.scale.set(Y.sx,Y.sy,Y.sz)}else if(ie==="slideX"){let pt=Zr(Yt);yt.position.set(Y.x-Y.sx/2+Y.sx*pt/2,Y.y,Y.z),yt.scale.set(Math.max(1e-4,Y.sx*pt),Y.sy,Y.sz)}else{let pt=Op(Yt);yt.position.set(Y.x,Y.y,Y.z),yt.scale.set(Y.sx*pt,Y.sy*pt,Y.sz*pt)}yt.updateMatrix(),this.mesh.setMatrixAt(ge,yt.matrix)}}return Re&&(this.mesh.instanceMatrix.needsUpdate=!0),this.mesh.visible=ee,!0}}let en=null,D={},It={},ln={},kt=1,ot=L=>(L-Ci/2)/1e3*kt,Ee=L=>(L-vi/2)/1e3*kt,Se=new Set([rt,Wt,Yn,St,xe,He,de,We,...ae]);function ve(L,z,W,X,Gt){let ie=[],ee=L,Re=Gt.slice().sort((Y,Yt)=>Y[0]-Yt[0]);for(let Y of Re)Y[1]<=ee||Y[0]>=z||(Y[0]>ee&&ie.push([ee,Y[0]]),ee=Math.max(ee,Y[1]));ee<z&&ie.push([ee,z]);let ge=[];for(let[Y,Yt]of ie){let $t=Y,pt=L+X+Math.ceil(($t-L-X)/W+1e-6)*W;for(pt-$t<.08*W&&(pt+=W);$t<Yt-1e-4;){let mt=Math.min(pt,Yt);mt-$t>.02&&ge.push([$t,mt]),$t=mt,pt+=W}}return ge}let A=L=>L==="d"?[0,8]:L==="wh"?[5,8]:[3,8];function S(L){en&&(f.remove(en),en.traverse(xt=>{xt.geometry&&!Se.has(xt.geometry)&&xt.geometry.dispose(),xt.isInstancedMesh&&xt.dispose()})),kt=L,en=new Je,D={},It={},ln={};let z=Ci/1e3*kt,W=vi/1e3*kt,X=Si/1e3*kt,Gt={N:{fixed:"z",c:Ee(Si/2)},S:{fixed:"z",c:Ee(vi-Si/2)},W:{fixed:"x",c:ot(Si/2)},E:{fixed:"x",c:ot(Ci-Si/2)}};{let Tt=[[-z/2,-W/2],[z/2,-W/2],[z/2,W/2],[-z/2,W/2]],le=[],vt=[];Tt.forEach(([Ue,we],ue)=>{let Ht=Math.sign(Ue),Et=Math.sign(we);[[Ue+Ht*1.2,we],[Ue,we+Et*1.2]].forEach(([he,Fe],Me)=>{let _e=(ue*2+Me)/8;le.push({x:he,y:.3,z:Fe,sx:.06,sy:.6,sz:.06,t:_e}),vt.push({x:he,y:.62,z:Fe,sx:.07,sy:.06,sz:.07,t:_e})})}),D.stake=new me(rt,w.wood,le,"grow",{d:.3}),D.stakeTip=new me(rt,w.yellow,vt,"pop",{d:.3});let Lt=.5,Zt=.014;D.string=new me(rt,w.yellow,[{x:0,y:Lt,z:-W/2,sx:z+2*1.2,sy:Zt,sz:Zt,t:.2},{x:z/2,y:Lt,z:0,sx:Zt,sy:Zt,sz:W+2*1.2,t:.4},{x:0,y:Lt,z:W/2,sx:z+2*1.2,sy:Zt,sz:Zt,t:.6},{x:-z/2,y:Lt,z:0,sx:Zt,sy:Zt,sz:W+2*1.2,t:.8}],"slideX",{d:.35,cast:!1}),D.lime=new me(rt,new Qi({color:15987178}),[{x:0,y:.012,z:-W/2,sx:z,sy:.01,sz:.05,t:.3},{x:z/2,y:.012,z:0,sx:.05,sy:.01,sz:W,t:.5},{x:0,y:.012,z:W/2,sx:z,sy:.01,sz:.05,t:.7},{x:-z/2,y:.012,z:0,sx:.05,sy:.01,sz:W,t:.9}],"slideX",{d:.4,cast:!1}),ln.dimW=new C(-z*.3,.5,W/2+1.2+.2),ln.dimD=new C(z/2+1.2+.2,.5,0),ln.found=new C(z/2,Ve,W/2)}It.earth=new ze(new Hi(z+3,W+3),w.earth),It.earth.rotation.x=-Math.PI/2,It.earth.position.y=.015,It.earth.receiveShadow=!0,en.add(It.earth),It.sand=new ze(rt,w.sand),It.sand.receiveShadow=!0,en.add(It.sand);{let xt=[],Tt=1.2*kt,le=.6*kt,vt=z+.3,Lt=W+.3,Zt=Math.ceil(vt/Tt)+1,Ue=Math.ceil(Lt/le);for(let we=0;we<Zt;we++)for(let ue=0;ue<Ue;ue++){let Ht=ue%2*Tt*.5,Et=Math.max(-vt/2,-vt/2+we*Tt-Ht),he=Math.min(-vt/2+(we+1)*Tt-Ht,vt/2);if(he-Et<.05)continue;let Fe=-Lt/2+ue*le,Me=Math.min(Fe+le,Lt/2),_e=(Et+he)/2,Ye=(Fe+Me)/2;xt.push({x:_e,y:.21,z:Ye,sx:he-Et-.015,sy:.1,sz:Me-Fe-.015,t:Jn((_e+vt/2)/vt*.75+(Ye+Lt/2)/Lt*.25)})}D.xps=new me(rt,w.xps,xt,"drop",{d:.12,h:1.2})}It.slab=new ze(rt,w.concrete),It.slab.castShadow=It.slab.receiveShadow=!0,en.add(It.slab);{let xt=[],Tt=[],le=(ue,Ht,Et,he,Fe)=>{let Me=Math.hypot(Et-ue,he-Ht),_e=Math.max(1,Math.round(Me/Fe));for(let Ye=0;Ye<=_e;Ye++)Tt.push([Rn(ue,Et,Ye/_e),Rn(Ht,he,Ye/_e)])},vt=z/2-X/2,Lt=W/2-X/2;le(-vt,-Lt,vt,-Lt,2.1*kt),le(-vt,Lt,vt,Lt,2.1*kt),le(-vt,-Lt,-vt,Lt,2.1*kt),le(vt,-Lt,vt,Lt,2.1*kt),le(ot(8750),-Lt,ot(8750),Lt,2.1*kt),le(-vt,Ee(3350),ot(8750),Ee(3350),2.1*kt);let Zt=new Set;Tt.forEach(([ue,Ht])=>{let Et=Math.round(ue*4)+":"+Math.round(Ht*4);Zt.has(Et)||(Zt.add(Et),xt.push({x:ue,y:.15-1.4,z:Ht,sx:.12,sy:2.8,sz:.12,t:Jn((ue+z/2)/z*.7+(Ht+W/2)/W*.3)}))}),D.piles=new me(Wt,w.pile,xt,"screw",{d:.1,h:2.6});let Ue=.25,we=.3;D.grill=new me(rt,w.concrete,[{x:0,y:Ue,z:-Lt,sx:z,sy:we,sz:X,t:0},{x:vt,y:Ue,z:0,sx:X,sy:we,sz:W,t:.2},{x:0,y:Ue,z:Lt,sx:z,sy:we,sz:X,t:.4},{x:-vt,y:Ue,z:0,sx:X,sy:we,sz:W,t:.6},{x:ot(8750),y:Ue,z:0,sx:.3*kt,sy:we,sz:W-X,t:.8},{x:(ot(8750)-vt)/2,y:Ue,z:Ee(3350),sx:ot(8750)+vt,sy:we,sz:.3*kt,t:.9}],"slideX",{d:.35}),It.floor=new ze(rt,w.concrete),It.floor.castShadow=It.floor.receiveShadow=!0,en.add(It.floor)}It.office=new ze(new Hi(1,1),w.office),It.office.rotation.x=-Math.PI/2,It.office.position.set((ot(Kr[0])+ot(Kr[2]))/2,Ve+.012,(Ee(Kr[1])+Ee(Kr[3]))/2),It.office.scale.set(ot(Kr[2])-ot(Kr[0]),Ee(Kr[3])-Ee(Kr[1]),1),en.add(It.office),ln.office=It.office.position.clone().setY(Ve+.3);let ie=[],ee=[],Re=(xt,Tt)=>new Bt(on.block).multiplyScalar(.93+.09*ar(xt*.013+Tt*7.7));for(let xt=0;xt<po;xt++){let Tt=Ve+xt*Li+Li/2,le=xt%2===1;for(let vt of["N","S","W","E"]){let Lt=Gt[vt],Zt,Ue;vt==="N"||vt==="S"?(Zt=le?Si:0,Ue=le?Ci-Si:Ci):(Zt=le?0:Si,Ue=le?vi:vi-Si);let we=[],ue=[];yd.filter(Ht=>Ht[0]===vt).forEach(Ht=>{let[Et,he]=A(Ht[3]);xt>=Et&&xt<=he&&we.push([Ht[1],Ht[2]]),xt===he+1&&ue.push([Ht[1]-250,Ht[2]+250])}),ve(Zt,Ue,600,le?300:0,we.concat(ue)).forEach(([Ht,Et])=>{let he=(Ht+Et)/2,Fe=(Et-Ht)/1e3*kt,Me=vt==="N"?he/Ci*.25:vt==="E"?.25+he/vi*.25:vt==="S"?.5+(1-he/Ci)*.25:.75+(1-he/vi)*.25,_e=Jn((xt+Me*.9)/(po+.2)),Ye=Lt.fixed==="z"?{x:ot(he),y:Tt,z:Lt.c,sx:Fe-.01,sy:Li-.01,sz:X,t:_e}:{x:Lt.c,y:Tt,z:Ee(he),sx:X,sy:Li-.01,sz:Fe-.01,t:_e};Ye.c=Re(he+vt.charCodeAt(0)*97,xt),ie.push(Ye)}),ue.forEach(([Ht,Et])=>{let he=(Ht+Et)/2,Fe=(Et-Ht)/1e3*kt,Me=Lt.fixed==="z"?{x:ot(he),y:Tt,z:Lt.c,sx:Fe,sy:Li,sz:X*.98}:{x:Lt.c,y:Tt,z:Ee(he),sx:X*.98,sy:Li,sz:Fe};Me.t=ee.length%13/13,ee.push(Me)})}qv.forEach((vt,Lt)=>{let Zt=vt[2]-vt[0]>vt[3]-vt[1],Ue=Zt?vt[0]:vt[1],we=Zt?vt[2]:vt[3],ue=Zt?(vt[1]+vt[3])/2:(vt[0]+vt[2])/2,Ht=[];Yv.forEach(Et=>{Et[0]==="h"!==Zt||Math.abs(Et[3]-ue)>60||xt<=8&&Ht.push([Et[1],Et[1]+Et[2]])}),ve(Ue,we,600,le?300:0,Ht).forEach(([Et,he])=>{let Fe=(Et+he)/2,Me=(he-Et)/1e3*kt,_e=Jn((xt+.95)/(po+.2)),Ye=Zt?{x:ot(Fe),y:Tt,z:Ee(ue),sx:Me-.01,sy:Li-.01,sz:.1*kt,t:_e}:{x:ot(ue),y:Tt,z:Ee(Fe),sx:.1*kt,sy:Li-.01,sz:Me-.01,t:_e};Ye.c=Re(Fe+Lt*31,xt).multiplyScalar(1.02),ie.push(Ye)})})}D.walls=new me(rt,w.block,ie,"drop",{d:.06,h:1.4,colors:!0}),D.lintel=new me(rt,w.concrete,ee,"drop",{d:.25,h:.8});{let xt=Ve+po*Li+mo/2;D.belt=new me(rt,w.concrete,[{x:0,y:xt,z:Ee(Si/2),sx:z,sy:mo,sz:X,t:0},{x:ot(Ci-Si/2),y:xt,z:0,sx:X,sy:mo,sz:W-2*X,t:.25},{x:0,y:xt,z:Ee(vi-Si/2),sx:z,sy:mo,sz:X,t:.5},{x:ot(Si/2),y:xt,z:0,sx:X,sy:mo,sz:W-2*X,t:.75}],"grow",{d:.3}),ln.belt=new C(ot(Ci-Si/2),xt+.2,Ee(vi-Si/2)),ln.walls=new C(ot(Ci*.62),Ve+1.6,Ee(vi))}{let xt=[];for(let Tt=0;Tt<12;Tt++){let le=vi/2e3*kt-(Tt+1)*Li/Math.tan(Ri)-.05;if(le<.15)break;let vt=$s+Tt*Li+Li/2;for(let Lt of[ot(Si/2),ot(Ci-Si/2)])ve(-le*1e3,le*1e3,600*kt,Tt%2?300*kt:0,[]).forEach(([Zt,Ue])=>{xt.push({x:Lt,y:vt,z:(Zt+Ue)/2e3,sx:X,sy:Li-.01,sz:(Ue-Zt)/1e3-.01,t:Jn(Tt/11+(Lt>0?.04:0)),c:Re(Zt+Lt*7,Tt+20)})})}D.gable=new me(rt,w.block,xt,"drop",{d:.12,h:1,colors:!0})}let ge=vi/2e3*kt,Y=(ge+Bi)/Math.cos(Ri),Yt=-z/2-Bi,$t=z/2+Bi,pt=$s+ge*Math.tan(Ri),mt=pt-(ge+Bi)*Math.tan(Ri),oe=(xt,Tt)=>{let le=xt*(ge+Bi)/2;return{y:pt-(ge+Bi)/2*Math.tan(Ri)+Math.cos(Ri)*Tt,z:le+xt*Math.sin(Ri)*Tt}};{let xt=[],Tt=[],le=[],vt=[],Lt=[];for(let Ht of[1,-1]){let Et=Math.round(($t-Yt)/.6);for(let _e=0;_e<=Et;_e++){let Ye=Rn(Yt+.05,$t-.05,_e/Et),je=oe(Ht,.1);xt.push({x:Ye,y:je.y,z:je.z,sx:.06,sy:.2,sz:Y,rx:Ht*Ri,t:Jn(_e/Et*.85+(Ht<0?.1:0))})}let he=.5,Fe=Math.ceil(($t-Yt)/he);for(let _e=0;_e<Fe;_e++){let Ye=Yt+_e*he,je=Math.min(Ye+he,$t),Qn=Jn(_e/Fe*.9+(Ht<0?.06:0)),Ze=oe(Ht,.215),Gn=oe(Ht,.245),Vn=oe(Ht,.27);Tt.push({x:(Ye+je)/2,y:Ze.y,z:Ze.z,sx:je-Ye-.004,sy:.02,sz:Y+.06,rx:Ht*Ri,t:Qn}),le.push({x:je,y:Gn.y,z:Gn.z,sx:.05,sy:.055,sz:Y+.06,rx:Ht*Ri,t:Qn}),vt.push({x:(Ye+je)/2,y:Vn.y+.02,z:Vn.z,sx:je-Ye,sy:.08,sz:Y-.35,rx:Ht*Ri,t:0})}let Me=.9;for(let _e of[0,.1]){let Ye=Ht*(ge+Bi-(Me+_e)*Math.cos(Ri)),je=mt+(Me+_e)*Math.sin(Ri)+.3;Lt.push({x:0,y:je-.02,z:Ye,sx:z*.9,sy:.018,sz:.018,t:0})}}D.rafters=new me(rt,w.wood,xt,"drop",{d:.15,h:1.2}),D.metal=new me(rt,w.metal,Tt,"drop",{d:.14,h:1.6}),D.ribs=new me(rt,w.rib,le,"drop",{d:.14,h:1.6,cast:!1}),D.roofSnow=new me(rt,w.roofSnow,vt,"pop",{d:.01,cast:!1}),D.guards=new me(rt,w.frame,Lt,"pop",{d:1,cast:!1});let Zt=[],Ue=[],we=[],ue=[];for(let Ht of[1,-1]){Zt.push({x:0,y:mt+.08,z:Ht*(ge+Bi+.02),sx:$t-Yt+.06,sy:.24,sz:.04,t:0}),Ue.push({x:0,y:mt-.03,z:Ht*(ge+Bi/2+.03),sx:$t-Yt,sy:.02,sz:Bi-.02,t:0}),we.push({x:0,y:mt+.02,z:Ht*(ge+Bi+.12),sx:$t-Yt+.1,sy:.12,sz:.14,t:0});for(let Et of[-1,1])ue.push({x:Et*(z/2+.15),y:(mt+.02)/2,z:Ht*(ge+Bi+.12),sx:.09,sy:mt+.02,sz:.09,t:0})}for(let Ht of[Yt-.02,$t+.02])for(let Et of[1,-1]){let he=oe(Et,.1);Zt.push({x:Ht,y:he.y,z:he.z,sx:.04,sy:.28,sz:Y+.05,rx:Et*Ri,t:0});let Fe=oe(Et,-.02);Ue.push({x:Ht+Math.sign(Ht)*-.25,y:Fe.y,z:Fe.z,sx:.48,sy:.02,sz:Y,rx:Et*Ri,t:0})}D.fascia=new me(rt,w.frame,Zt,"pop",{d:1}),D.soffit=new me(rt,w.soffit,Ue,"pop",{d:1,cast:!1}),D.gutter=new me(rt,w.frame,we,"pop",{d:1,cast:!1}),D.pipes=new me(Wt,w.frame,ue,"grow",{d:1}),It.ridge=new ze(rt,w.metal),It.ridge.position.set(0,pt+.26,0),It.ridge.rotation.x=Math.PI/4,It.ridge.userData.size=[$t-Yt,.24,.24],It.ridge.castShadow=!0,en.add(It.ridge),ln.roof=new C(-z*.18,pt-.6,ge*.45)}{let xt=[],Tt=[],le=[],vt=[],Lt=[],Zt=[],Ue=[];yd.forEach(([we,ue,Ht,Et])=>{let[he,Fe]=A(Et),Me=Ve+he*Li,_e=Ve+(Fe+1)*Li,Ye=(ue+Ht)/2,je=(Ht-ue)/1e3*kt,Qn=Gt[we],Ze=we==="N"||we==="W"?-1:1,Gn=X*.12*Ze,Vn=.065,Wn=(ss,Vs,Hs)=>Qn.fixed==="z"?{x:ot(Ye)+ss,y:Vs,z:Qn.c+(Hs===void 0?Gn:Hs)}:{x:Qn.c+(Hs===void 0?Gn:Hs),y:Vs,z:Ee(Ye)+ss},jn=(ss,Vs,Hs)=>Qn.fixed==="z"?{sx:ss,sy:Vs,sz:Hs||.1}:{sx:Hs||.1,sy:Vs,sz:ss},gi=Jn(xt.length/80),ks=(ss,Vs,Hs,Pl)=>xt.push(Object.assign(Wn(ss,Vs),jn(Hs,Pl),{t:gi}));ks(0,_e-Vn/2,je,Vn),ks(0,Me+Vn/2,je,Vn),ks(-je/2+Vn/2,(Me+_e)/2,Vn,_e-Me),ks(je/2-Vn/2,(Me+_e)/2,Vn,_e-Me),Et!=="d"&&je>1.1&&ks(0,(Me+_e)/2,Vn*.8,_e-Me),Et==="w"&&ks(0,Me+(_e-Me)*.72,je,Vn*.7),Et==="d"&&je>1.2&&ks(0,(Me+_e)/2,Vn,_e-Me);let Gs=Object.assign(Wn(0,(Me+_e)/2),jn(je-.06,_e-Me-.06,.03),{t:gi,door:Et==="d"&&je<1.2});if(Gs.door?vt.push(Gs):(Et==="d"&&(Gs.terraceDoor=!0),we==="S"&&Et==="w"&&(Gs.southWin=je),Tt.push(Gs)),Et!=="d"&&le.push(Object.assign(Wn(0,Me-.02,Ze*(X/2+.11)),jn(je+.1,.03,.2),{t:gi})),Gs.door){Lt.push(Object.assign(Wn(je*.36,Ve+1.05,Gn+Ze*.06),jn(.04,.45,.04),{t:gi}));for(let ss of[-1,1])Ue.push(Object.assign(Wn(ss*(je/2+.35),Ve+2.05,Ze*(X/2+.12)),jn(.14,.26,.14),{t:gi})),Zt.push(Object.assign(Wn(ss*(je/2+.35),Ve+1.95,Ze*(X/2+.17)),jn(.09,.12,.05),{t:gi}))}Et==="d"&&je>1.2&&(Ue.push(Object.assign(Wn(je/2+.4,Ve+2.05,Ze*(X/2+.12)),jn(.14,.26,.14),{t:gi})),Zt.push(Object.assign(Wn(je/2+.4,Ve+1.95,Ze*(X/2+.17)),jn(.09,.12,.05),{t:gi})))}),D.frames=new me(rt,w.frame,xt,"pop",{d:.2}),D.glass=new me(rt,w.glass,Tt,"pop",{d:.2,cast:!1}),D.door=new me(rt,w.frame,vt,"pop",{d:.5}),D.handle=new me(rt,w.chrome,Lt,"pop",{d:.5,cast:!1}),D.sill=new me(rt,w.sill,le,"pop",{d:.3}),D.lampBody=new me(rt,w.frame,Ue,"pop",{d:.5,cast:!1}),D.lamp=new me(rt,w.lamp,Zt,"pop",{d:.5,cast:!1}),It.glows=new Je,Tt.concat(Zt).forEach((we,ue)=>{let Ht=ue>=Tt.length,Et=new Wo(new no({map:ct,color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:Wr,fog:!1})),he=Ht?1.4:Math.max(we.sx,we.sz,.8)*2.2;Et.scale.set(he,he*.9,1),Et.position.set(we.x,we.y,we.z),Et.userData.lamp=Ht,It.glows.add(Et)}),en.add(It.glows)}{let xt=X/2+.035,Tt=.07,le=[],vt=[];for(let Zt of["N","S","W","E"]){let Ue=Gt[Zt],we=Zt==="N"||Zt==="W"?-1:1,ue=Zt==="N"||Zt==="S",Ht=ue?-Tt*1e3/kt:Si,Et=ue?Ci+Tt*1e3/kt:vi-Si,he=yd.filter(Me=>Me[0]===Zt),Fe=[0,3,5,9,po];for(let Me=0;Me<Fe.length-1;Me++){let _e=Fe[Me],Ye=Fe[Me+1],je=[];he.forEach(Qn=>{let[Ze,Gn]=A(Qn[3]);Ze<Ye&&Gn+1>_e&&je.push([Qn[1],Qn[2]])}),ve(Ht,Et,1e9,0,je).forEach(([Qn,Ze])=>{let Gn=(Qn+Ze)/2,Vn=(Ze-Qn)/1e3*kt,Wn=Ve+_e*Li+(_e===0?.04:0),jn=Ve+Ye*Li+(Ye===po?mo:0);le.push(ue?{x:ot(Gn),y:(Wn+jn)/2,z:Ue.c+we*xt,sx:Vn,sy:jn-Wn,sz:Tt}:{x:Ue.c+we*xt,y:(Wn+jn)/2,z:Ee(Gn),sx:Tt,sy:jn-Wn,sz:Vn})})}he.forEach(([,Me,_e,Ye])=>{let[je,Qn]=A(Ye),Ze=Ve+je*Li,Gn=Ve+(Qn+1)*Li,Vn=X*.38,Wn=Ue.c+we*(X/2-Vn/2+.035);for(let ks of[Me,_e])le.push(ue?{x:ot(ks),y:(Ze+Gn)/2,z:Wn,sx:.03,sy:Gn-Ze,sz:Vn}:{x:Wn,y:(Ze+Gn)/2,z:Ee(ks),sx:Vn,sy:Gn-Ze,sz:.03});let jn=(Me+_e)/2,gi=(_e-Me)/1e3*kt;le.push(ue?{x:ot(jn),y:Gn-.015,z:Wn,sx:gi,sy:.03,sz:Vn}:{x:Wn,y:Gn-.015,z:Ee(jn),sx:Vn,sy:.03,sz:gi})}),vt.push(ue?{x:0,y:Ve/2+.02,z:Ue.c+we*xt,sx:z+2*Tt,sy:Ve+.04,sz:Tt+.01}:{x:Ue.c+we*xt,y:Ve/2+.02,z:0,sx:Tt+.01,sy:Ve+.04,sz:W}),vt.push(ue?{x:0,y:Ve+.05,z:Ue.c+we*(xt+.05),sx:z+2*Tt+.1,sy:.025,sz:.12}:{x:Ue.c+we*(xt+.05),y:Ve+.05,z:0,sx:.12,sy:.025,sz:W+.1})}for(let Zt of[ot(Si/2),ot(Ci-Si/2)]){let Ue=Zt<0?-1:1;for(let we=0;we<24;we++){let ue=$s+we*.125,Ht=vi/2e3*kt-(we+1)*.125/Math.tan(Ri)+.06;if(Ht<.05)break;le.push({x:Zt+Ue*xt,y:ue+.0625,z:0,sx:Tt,sy:.126,sz:Ht*2})}}let Lt=(Zt,Ue)=>{let we=new Di(rt,Ue,Zt.length);return Zt.forEach((ue,Ht)=>{yt.position.set(ue.x,ue.y,ue.z),yt.rotation.set(0,0,0),yt.scale.set(ue.sx,ue.sy,ue.sz),yt.updateMatrix(),we.setMatrixAt(Ht,yt.matrix)}),we.castShadow=we.receiveShadow=!0,we.frustumCulled=!1,we};It.plaster=Lt(le,w.plaster),It.plinth=Lt(vt,w.plinth),en.add(It.plaster,It.plinth),ln.plaster=new C(ot(Ci),Ve+1.9,Ee(vi*.3))}{let xt=[],Tt=ot(Rr[0]),le=ot(Rr[2]),vt=Ee(Rr[1]),Lt=Ee(Rr[3]),Zt=Math.round((Lt-vt)/.15);for(let Ze=0;Ze<Zt;Ze++){let Gn=vt+(Ze+.5)*(Lt-vt)/Zt;xt.push({x:(Tt+le)/2,y:Ve-.06,z:Gn,sx:le-Tt,sy:.04,sz:(Lt-vt)/Zt-.012,t:Ze/Zt,c:new Bt(on.deck).multiplyScalar(.9+ar(Ze*3.3)*.2)})}for(let Ze=0;Ze<2;Ze++)xt.push({x:(Tt+le)/2,y:(Ve-.08)*(1-Ze*.5)/2,z:Lt+.17+Ze*.32,sx:1.8*kt,sy:(Ve-.08)*(1-Ze*.5),sz:.32,t:1,c:on.deck.clone()});D.deck=new me(rt,w.deck,xt,"slideX",{d:.25,colors:!0});let Ue=[],we=[],ue=Ve-.04,Ht=.9,Et=(Tt+le)/2,he=.95*kt,Fe=(Ze,Gn,Vn,Wn,jn)=>{for(let gi=0;gi<=jn;gi++)Ue.push({x:Rn(Ze,Vn,gi/jn),y:ue+Ht/2,z:Rn(Gn,Wn,gi/jn),sx:.07,sy:Ht,sz:.07,t:gi/jn})};Fe(Tt+.05,Lt-.05,Et-he,Lt-.05,3),Fe(Et+he,Lt-.05,le-.05,Lt-.05,2),Fe(Tt+.05,vt+.3,Tt+.05,Lt-.05,2);let Me=(Ze,Gn,Vn,Wn)=>{let jn=Math.hypot(Vn-Ze,Wn-Gn),gi=Math.atan2(Vn-Ze,Wn-Gn);Ue.push({x:(Ze+Vn)/2,y:ue+Ht,z:(Gn+Wn)/2,sx:.06,sy:.07,sz:jn,ry:gi,t:1}),we.push({x:(Ze+Vn)/2,y:ue+Ht+.06,z:(Gn+Wn)/2,sx:.1,sy:.05,sz:jn,ry:gi,t:0})};Me(Tt+.05,Lt-.05,Et-he,Lt-.05),Me(Et+he,Lt-.05,le-.05,Lt-.05),Me(Tt+.05,vt+.3,Tt+.05,Lt-.05),D.rail=new me(rt,w.deck,Ue.map(Ze=>Object.assign(Ze,{c:on.deck.clone().multiplyScalar(.85)})),"grow",{d:.3,colors:!0}),D.railSnow=new me(rt,w.roofSnow,we,"pop",{d:1,cast:!1}),It.deckBase=new ze(rt,w.concrete),It.deckBase.position.set((Tt+le)/2,(Ve-.08)/2,(vt+Lt)/2),It.deckBase.userData.size=[le-Tt-.1,Ve-.08,Lt-vt-.1],It.deckBase.castShadow=It.deckBase.receiveShadow=!0,en.add(It.deckBase),ln.terrace=new C((Tt+le)/2,Ve+.1,Lt),F.position.set(ot(5600),Ve+2.2,Ee(vi)+.6);let _e=ot(fo[0]),Ye=ot(fo[2]),je=Ee(fo[1]),Qn=Ee(fo[3]);D.porch=new me(rt,w.concrete,[{x:(_e+Ye)/2,y:(Ve-.02)/2,z:(je+Qn)/2,sx:Ye-_e,sy:Ve-.02,sz:Qn-je,t:0},{x:(_e+Ye)/2,y:(Ve-.2)/2,z:je-.17,sx:Ye-_e-.3,sy:Ve-.2,sz:.34,t:.15},{x:(_e+Ye)/2,y:(Ve-.3)/2,z:je-.47,sx:Ye-_e-.6,sy:Ve-.3,sz:.3,t:.25}],"grow",{d:.4}),D.porchPost=new me(rt,w.post,[{x:_e+.1,y:Ve+1.25,z:je+.1,sx:.1,sy:2.5,sz:.1,t:.35},{x:Ye-.1,y:Ve+1.25,z:je+.1,sx:.1,sy:2.5,sz:.1,t:.45}],"grow",{d:.4}),D.canopy=new me(rt,w.metal,[{x:(_e+Ye)/2,y:Ve+2.6,z:(je+Qn)/2-.15,sx:Ye-_e+.5,sy:.08,sz:Qn-je+.6,rx:-.12,t:0}],"pop",{d:1}),v.position.set((_e+Ye)/2,Ve+2.2,je+.3),ln.porch=new C(Ye+.4,Ve+2.6,je)}{let xt=z/2,Tt=W/2,le=.03,vt=$s,Lt=$s+ge*Math.tan(Ri),Zt=[],Ue=(ue,Ht)=>{let Et=new C(Ht[0]-ue[0],Ht[1]-ue[1],Ht[2]-ue[2]),he=Et.length();Et.normalize();let Fe=Math.max(1,Math.floor(he/.62));for(let Me=0;Me<Fe;Me++){let _e=(Me+.3)*(he/Fe),Ye=new C(ue[0],ue[1],ue[2]).addScaledVector(Et,_e),je=Math.atan2(Et.x,Et.z),Qn=-Math.asin(pi.clamp(Et.y,-1,1));Zt.push({x:Ye.x,y:Ye.y,z:Ye.z,sx:.04,sy:.04,sz:Math.min(.36,he/Fe*.6),ry:je,rx:Qn,t:0})}},we=[[-xt,Tt],[xt,Tt],[xt,-Tt],[-xt,-Tt]];for(let ue=0;ue<4;ue++){let Ht=we[ue],Et=we[(ue+1)%4];Ue([Ht[0],le,Ht[1]],[Et[0],le,Et[1]]),Ue([Ht[0],vt,Ht[1]],[Et[0],vt,Et[1]]),Ue([Ht[0],le,Ht[1]],[Ht[0],vt,Ht[1]])}Ue([-xt,Lt,0],[xt,Lt,0]);for(let ue of[-xt,xt])Ue([ue,vt,-Tt],[ue,Lt,0]),Ue([ue,vt,Tt],[ue,Lt,0]);w.ghost=w.ghost||new Qi({color:2369066,transparent:!0,opacity:.55,depthWrite:!1}),D.ghost=new me(rt,w.ghost,Zt,"pop",{d:1,cast:!1,receive:!1}),It.ghost=D.ghost.mesh}Object.values(D).forEach(xt=>en.add(xt.mesh)),j.scale.set(z*1.9,W*2.1,1),f.add(en),Ct(),Xt(),typeof ri!="undefined"&&(ri.life={az:-6,pol:66,r:15.5+3*kt,ty:1,tx:ot(4200),tz:Ee(Rr[3])+.8,abs:!0}),At.layout({Wm:z,Dm:W,terr:{x0:ot(Rr[0]),x1:ot(Rr[2]),z0:Ee(Rr[1]),z1:Ee(Rr[3]),y:Ve-.04}}),Sn.uZone.value=[0,0,z/2+4,W/2+4],Sn.uHouse.value=[0,(-W/2-1.9+W/2+2.9)/2,z/2+.3,(W+4.8)/2],ni=!0,Mn(!0)}let K=null;function Ct(){K&&f.remove(K),K=new Je;let L=Ci/1e3*kt,z=vi/1e3*kt,W=Math.max(14,L/2+8),X=-(z/2+12),Gt=z/2+12.5,ie=[],ee=[],Re=[],ge=[ot(3500)-1.4,ot(3500)+1.4],Y=(Et,he,Fe,Me,_e,Ye)=>{let je=Math.hypot(Fe-Et,Me-he),Qn=Math.ceil(je/2.5),Ze=he===Me;for(let Gn=0;Gn<=Qn;Gn++){let Vn=Gn/Qn,Wn=Rn(Et,Fe,Vn),jn=Rn(he,Me,Vn),gi=Rn(_e,Ye,Vn);if(Ze&&he===X&&Wn>ge[0]&&Wn<ge[1]||ie.push({x:Wn,y:.8,z:jn,sx:.08,sy:1.6,sz:.08,t:gi}),Gn===Qn)continue;let Gs=Rn(Et,Fe,(Gn+1)/Qn),ss=Rn(he,Me,(Gn+1)/Qn),Vs=(Wn+Gs)/2;if(Ze&&he===X&&Vs>ge[0]-1.25&&Vs<ge[1]+1.25)continue;for(let go of[.35,1.2])ee.push({x:Vs,y:go,z:(jn+ss)/2,sx:Ze?Math.abs(Gs-Wn):.04,sy:.05,sz:Ze?.04:Math.abs(ss-jn),t:gi});let Hs=Math.hypot(Gs-Wn,ss-jn),Pl=Math.floor(Hs/.17);for(let go=0;go<Pl;go++){let Md=(go+.5)/Pl,Bp=Rn(Wn,Gs,Md),zp=Rn(jn,ss,Md),Sd=1.42+go%2*.04;Re.push({x:Bp+(Ze?0:.03),y:.12+Sd/2,z:zp+(Ze?.03:0),sx:Ze?.09:.02,sy:Sd,sz:Ze?.02:.09,t:Jn(gi+.01)})}}};Y(-W,Gt,W,Gt,0,.25),Y(W,Gt,W,X,.25,.5),Y(W,X,-W,X,.5,.75),Y(-W,X,-W,Gt,.75,1),D.fencePost=new me(rt,w.post,ie,"grow",{d:.05}),D.fenceRail=new me(rt,w.post,ee,"grow",{d:.05,cast:!1}),D.picket=new me(rt,w.picket,Re,"grow",{d:.04});let Yt=[],$t=Ee(fo[1])-.75,pt=0;for(let Et=X+.3;Et<$t;Et+=.54){for(let he of[-.27,.27])Yt.push({x:ot(3500)+he,y:.03,z:Et,sx:.5,sy:.06,sz:.5,t:0,c:new Bt(on.paver).multiplyScalar(.9+ar(pt*1.7)*.18)});pt++}Yt.forEach((Et,he)=>Et.t=he/Yt.length),D.paver=new me(rt,w.paver,Yt,"drop",{d:.15,h:.5,cast:!1,colors:!0});let mt=[],oe=[];for(let Et=0;Et<4;Et++){let he=Rn(X+2,$t-1,Et/3),Fe=ot(3500)+(Et%2?.85:-.85);mt.push({x:Fe,y:.3,z:he,sx:.1,sy:.6,sz:.1,t:Et/4}),oe.push({x:Fe,y:.56,z:he,sx:.12,sy:.08,sz:.12,t:Et/4})}D.bollard=new me(Wt,w.post,mt,"grow",{d:.4,cast:!1}),D.bollardTop=new me(Wt,w.lamp,oe,"pop",{d:.4,cast:!1}),It.bolGlow=new Je,oe.forEach(Et=>{let he=new Wo(new no({map:ct,transparent:!0,opacity:0,depthWrite:!1,blending:Wr,fog:!1}));he.scale.set(1.2,1.2,1),he.position.set(Et.x,Et.y,Et.z),It.bolGlow.add(he)}),K.add(It.bolGlow);let xt=[],Tt=[],le=[],vt=[],Lt=[],Zt=[[-W+2.2,-3.5,9],[-W+3.5,X+4,11],[W-2.5,X+3,10.5],[-W+1.8,X+8.5,8],[W-1.8,-6.5,7.5],[-W+6.5,X+1.8,7],[1.5,X+2.2,9],[W-5,X+1.5,8]],Ue=[[W-3.2,-1.2,9],[-W+3.2,2.8,8.5],[L/2+3.4,X+4.5,9.5],[-W+2.6,Gt-2.2,7.5],[W-2.4,4.6,8]];ii={SP:Zt.slice(),BT:Ue.slice()},Zt.forEach(([Et,he,Fe],Me)=>{let _e={x:Et,y:0,z:he,sx:Fe*.95,sy:Fe,sz:Fe*.95,ry:Me*1.3,t:Me/Zt.length};(Me%2?Tt:xt).push(_e)}),Ue.forEach(([Et,he,Fe],Me)=>{let _e={x:Et,y:0,z:he,sx:Fe,sy:Fe,sz:Fe,ry:Me*2.1,t:Jn(.25+Me/Ue.length*.6)};le.push(_e),vt.push(Object.assign({},_e))});let we=[[-L/2-1.2,-z/2+1],[-L/2-1.3,2.5],[L/2+1.2,-2],[L/2+1.3,1.8],[ot(2e3),Ee(fo[1])-.3],[ot(5200),Ee(fo[1])-.2],[-W+1,Gt-1],[W-1,Gt-1.2],[W-1,0],[-W+1,-8],[ot(6500),z/2+1.1],[ot(9e3),z/2+1.2],[ot(11500),z/2+1.1]];we.forEach(([Et,he],Fe)=>{let Me=.9+ar(Fe*2.7)*.6;Lt.push({x:Et,y:0,z:he,sx:Me,sy:Me*.85,sz:Me,ry:Fe,t:Jn(.4+Fe/we.length*.55)})}),D.sprA=new me(ae[0],w.spruce,xt,"growBase",{d:.3}),D.sprB=new me(ae[1],w.spruce,Tt,"growBase",{d:.3}),D.birchT=new me(St,w.trunk,le,"growBase",{d:.3}),D.birchC=new me(xe,w.leaf,vt,"growBase",{d:.3}),D.birchW=new me(de,w.twig,vt.map(Et=>Object.assign({},Et)),"growBase",{d:.3,cast:!1}),D.birchH=new me(We,w.haze,vt.map(Et=>Object.assign({},Et)),"growBase",{d:.3,cast:!1}),D.bush=new me(He,w.bush,Lt,"growBase",{d:.3});let ue=new Hi(W*2,Gt-X);ue.rotateX(-Math.PI/2),It.lawn=new ze(ue,new Vt({color:on.grass.clone(),roughness:1,transparent:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:-1,depthWrite:!1})),It.lawn.position.set(0,.01,(X+Gt)/2),It.lawn.receiveShadow=!0,K.add(It.lawn);let Ht=new ze(new Hi(400,4.2),new Vt({color:Ft("#BDB3A0"),roughness:1,polygonOffset:!0,polygonOffsetFactor:-1}));Ht.rotation.x=-Math.PI/2,Ht.position.set(0,.03,X-3.4),Ht.receiveShadow=!0,K.add(Ht),["fencePost","fenceRail","picket","paver","bollard","bollardTop","sprA","sprB","birchT","birchC","birchW","birchH","bush"].forEach(Et=>K.add(D[Et].mesh)),Sn.uPath.value=[ot(3500),(X+$t)/2,.6,($t-X)/2+.4],ln.site=new C(W,1.6,Gt),f.add(K)}let ft=null,Nt={parkZ:-1,roadZ:-20},wt=Ap(w.block,w.film);f.add(wt.group);let ut=0,at=[],Rt=[],O=[],ht=null,st=null;function Xt(){ft&&f.remove(ft),ft=new Je;let L=Ci/1e3*kt,z=vi/1e3*kt,W=L/2+2,X=1.7;Rt=[0,1,2,3].map(Gt=>new C(W+Gt%2*1.5,0,X-Math.floor(Gt/2)*1.4)),at=Rt.map(Gt=>{let ie=Ml(w.wood,w.block,w.film);return ie.position.copy(Gt),ie.visible=!1,ft.add(ie),ie}),O=[2.4,.8,-.8,-2.4].map(Gt=>new C(L/2-Si/2e3*1,0,Gt*Math.min(1,z/10))),ht||(ht=Ml(w.wood,w.block,w.film),ht.visible=!1,f.add(ht)),st||(st=Ml(w.wood,w.block,w.film).userData.stack,st.visible=!1,f.add(st)),wt.setBase(L/2+6.6),Nt={parkZ:-1,roadZ:-(z/2+12)-3.4},f.add(ft)}let At=Cp();f.add(At.group),At.setShadows(!1);let Ot=s?380:700,ye=new Zn,De=new Float32Array(Ot*3),_t=new Float32Array(Ot);for(let L=0;L<Ot;L++)De[L*3]=(Math.random()-.5)*50,De[L*3+1]=Math.random()*18,De[L*3+2]=(Math.random()-.5)*50,_t[L]=.6+Math.random()*.8;ye.setAttribute("position",new rn(De,3));let Te=new Sr({size:.16,map:q,transparent:!0,opacity:0,depthWrite:!1,color:16777215}),$e=new Or(ye,Te);$e.frustumCulled=!1,f.add($e);let te=90,Dn=new Zn,Fn=new Float32Array(te*3),ei=new Float32Array(te);for(let L=0;L<te;L++)ei[L]=Math.random();Dn.setAttribute("position",new rn(Fn,3));let js=new Sr({size:.9,map:q,transparent:!0,opacity:0,depthWrite:!1,color:Ft("#CFC6B6")}),qi=new Or(Dn,js);qi.frustumCulled=!1,f.add(qi);let Jr=new ra(r),Ls=new Vo;Ls.add(new ze(new ts(50,24,12),T));let Zi=new ze(new Ha(49,24),new Qi({color:9078384}));Zi.rotation.x=-Math.PI/2,Zi.position.y=-1,Ls.add(Zi);let Pi=null;function Ns(){Zi.material.color.copy(U.color).multiplyScalar(.7);let L=Jr.fromScene(Ls,.02);Pi&&Pi.dispose(),Pi=L,f.environment=L.texture,f.environmentIntensity=.6,ni=!0}let yi=[["mark",1.4],["fam",1],["famGo",14],["dig",.6],["truckIn",2.6],["yard",6],["sand",.8],["xps",1.4],["piles",2.2],["grill",1.2],["slab",1.4],["floor",.6],["walls",8],["truckOut",2.6],["lintel",.6],["belt",.8],["gable",1],["rafters",1.1],["metal",1.4],["win",.9],["plaster",1.6],["porch",.8],["deck",.9],["lawn",1],["path",.7],["fence",1.8],["trees",1.4],["season",1.4],["gold",1.6],["dusk",1.8],["light",1.2],["door",.9],["wopen",1.2],["life",2.4]],is={mark:"area",fam:"area",famGo:"base",truckIn:"base",truckOut:"pack",gold:"final",door:"final",wopen:"final",life:"final",dig:"base",yard:"base",sand:"base",xps:"base",piles:"base",grill:"base",slab:"base",floor:"base",walls:"pack",lintel:"pack",belt:"pack",gable:"pack",rafters:"pack",metal:"pack",win:"pack",plaster:"pack",porch:"pack",deck:"pack",lawn:"site",path:"site",fence:"site",trees:"site",season:"start",dusk:"final",light:"final"},H={};yi.forEach(([L])=>H[L]=0),H.snow=0,H.autumn=0,H.spring=0;let Oe=Object.assign({},H),ni=!0,gn=3,Pn=new Bt,Us=new Bt,kn={day:{top:Ft("#6F90B2"),hor:Ft("#F1D9BA"),sun:Ft("#FFD7A6"),sunI:3,hemiS:Ft("#B7CBE3"),hemiG:Ft("#9C8F78"),hemiI:1.15,fog:Ft("#E9D6BE")},winter:{top:Ft("#8FA8C2"),hor:Ft("#E6EBEF"),sun:Ft("#FFF1E0"),sunI:2.3,hemiS:Ft("#CFDDEA"),hemiG:Ft("#A9AEB4"),hemiI:1.3,fog:Ft("#E4E9ED")},autumn:{top:Ft("#8EA2B6"),hor:Ft("#EED6B4"),sun:Ft("#FFD49C"),sunI:2.8,hemiS:Ft("#C9D2DA"),hemiG:Ft("#8E7656"),hemiI:1.1,fog:Ft("#E8D5BA")},spring:{top:Ft("#5E95D0"),hor:Ft("#DDE9F0"),sun:Ft("#FFF3DC"),sunI:3.4,hemiS:Ft("#BFD8F0"),hemiG:Ft("#7E9A55"),hemiI:1.15,fog:Ft("#DCE6EA")},gold:{top:Ft("#5D7FAA"),hor:Ft("#F7C487"),sun:Ft("#FFB766"),sunI:3.4,hemiS:Ft("#B4BFD6"),hemiG:Ft("#9A7A52"),hemiI:.95,fog:Ft("#EFC9A0")},duskWarm:{top:Ft("#2C416D"),hor:Ft("#F0A062"),sun:Ft("#FF9A50"),sunI:1.3,hemiS:Ft("#7F95C2"),hemiG:Ft("#4A4440"),hemiI:.8,fog:Ft("#B08A7E")},duskCold:{top:Ft("#121F3B"),hor:Ft("#4F6E9E"),sun:Ft("#8EA8DA"),sunI:.55,hemiS:Ft("#6886BC"),hemiG:Ft("#2B3448"),hemiI:.95,fog:Ft("#3E5276")}},Qs={top:new Bt,hor:new Bt,sun:new Bt,hemiS:new Bt,hemiG:new Bt,fog:new Bt,sunI:0,hemiI:0},cn={top:new Bt,hor:new Bt,sun:new Bt,hemiS:new Bt,hemiG:new Bt,fog:new Bt,sunI:0,hemiI:0};function gs(L,z,W){W<=0||(L.top.lerp(z.top,W),L.hor.lerp(z.hor,W),L.sun.lerp(z.sun,W),L.hemiS.lerp(z.hemiS,W),L.hemiG.lerp(z.hemiG,W),L.fog.lerp(z.fog,W),L.sunI=Rn(L.sunI,z.sunI,W),L.hemiI=Rn(L.hemiI,z.hemiI,W))}function hr(L,z){L.top.copy(z.top),L.hor.copy(z.hor),L.sun.copy(z.sun),L.hemiS.copy(z.hemiS),L.hemiG.copy(z.hemiG),L.fog.copy(z.fog),L.sunI=z.sunI,L.hemiI=z.hemiI}function E(L){hr(cn,kn.day),gs(cn,kn.spring,H.spring*H.season),gs(cn,kn.autumn,H.autumn*H.season),gs(cn,kn.winter,H.snow*H.season),hr(Qs,kn.duskWarm),gs(Qs,kn.duskCold,L),gs(cn,kn.gold,H.gold),gs(cn,Qs,H.dusk)}let G=new Ms,nt=new C,Z=new C,J=new C,zt=new C,re=null,Pt=L=>L<=0?0:L>=1?1:L*L*(3-2*L),Jt=1.19;function be(){let L=H.yard,z=H.walls,W=z>=.999&&L<.98||H.lawn>.5,X=pt=>L>=(pt+.86)/4,Gt=pt=>L>=(pt+.27)/4,ie=pt=>z>=(pt+.3)/4,ee=pt=>z>=(pt+.9)/4;at.forEach((pt,mt)=>{pt.visible=X(mt)&&!W,pt.userData.stack.visible=!ie(mt),pt.userData.film.visible=!ie(mt)});let Re=wt.pose(H.truckIn,H.truckOut,Nt.parkZ,Nt.roadZ);wt.cargoVis(pt=>!Gt(pt));let ge=Ve+($s-Ve)*z;zt.set(Rt[0].x+.75,4.2,Rt[0].z-.7);let Y=zt,Yt=1.8;ht.visible=!1,st.visible=!1;let $t=(pt,mt,oe,xt)=>{let Tt=(le,vt)=>vt.set(le.x,Math.max(xt,le.y+1),le.z);return pt<.18?nt.lerpVectors(zt,Tt(mt,Z),Pt(pt/.18)):pt<.3?nt.lerpVectors(Tt(mt,Z),mt,Pt((pt-.18)/.12)):pt<.4?nt.lerpVectors(mt,Tt(mt,Z),Pt((pt-.3)/.1)):pt<.75?nt.lerpVectors(Tt(mt,Z),Tt(oe,J),Pt((pt-.4)/.35)):pt<.88?nt.lerpVectors(Tt(oe,J),oe,Pt((pt-.75)/.13)):nt.lerpVectors(oe,Tt(oe,J),Pt((pt-.88)/.12)).lerp(zt,Pt((pt-.94)/.06))};if(L>.001&&L<.999&&z<.001){let pt=Math.min(3,Math.floor(L*4)),mt=L*4-pt,oe=wt.bedSlot(pt,new C);oe.y+=Jt;let xt=Rt[pt].clone();xt.y+=Jt,Y=$t(mt,oe,xt,oe.y+.9),mt>=.27&&mt<.86&&(ht.visible=!0,ht.userData.film.visible=!0,ht.userData.stack.visible=!0)}else if(z>.001&&z<.999){let pt=Math.min(3,Math.floor(z*4)),mt=z*4-pt,oe=Rt[pt].clone();oe.y+=Jt;let xt=O[pt].clone();xt.y=ge+1.05,Y=$t(mt,oe,xt,ge+1.05+.7),mt>=.3&&mt<.9&&(st.visible=!0),Yt=Math.max(1.8,ge+2.6-Y.y)}if(wt.aim(Y,Yt,Re),re={target:Y.toArray().map(pt=>+pt.toFixed(3)),hook:wt.hookPoint(Z).toArray().map(pt=>+pt.toFixed(3))},ht.visible||st.visible){let pt=wt.hookPoint(J);ht.visible&&ht.position.set(pt.x,pt.y-Jt,pt.z),st.visible&&st.position.set(pt.x,pt.y-Jt+.14,pt.z)}wt.group.visible&&_n()&&ut++}let Xe=new Ms;function _n(){if(!wt.group.visible)return!1;let L=Ci/1e3*kt,z=vi/1e3*kt,W=H.rafters>.01?$s+z/2*Math.tan(Ri)+.5:Ve+($s-Ve)*H.walls+.15,X=H.rafters>.01?Bi+.2:.1;return Xe.min.set(-L/2-X,0,-z/2-X),Xe.max.set(L/2+X,W,z/2+X),wt.boomPoints().some(Gt=>Xe.containsPoint(Gt))}let Kt=null;function xn(){let L=H.win>.99?Zr(H.wopen):0,z=D.glass?D.glass.items.filter(X=>X.southWin):[];if((!Kt||Kt.userData.n!==z.length*2||Kt.parent!==en)&&(Kt&&en.remove(Kt),Kt=new Di(rt,w.glass,Math.max(1,z.length*2)),Kt.userData.n=z.length*2,Kt.frustumCulled=!1,en.add(Kt)),Kt.visible=L>.001,!Kt.visible)return;let W=0;for(D.glass.items.forEach((X,Gt)=>{if(!X.southWin)return;yt.position.set(0,-10,0),yt.scale.set(0,0,0),yt.rotation.set(0,0,0),yt.updateMatrix(),D.glass.mesh.setMatrixAt(Gt,yt.matrix),D.glass.mesh.instanceMatrix.needsUpdate=!0,D.glass.last=-1;let ie=X.southWin>1.1,ee=ie?X.sx/2:X.sx,Re=1.15*L;for(let ge of ie?[-1,1]:[-1]){let Y=X.x+ge*X.sx/2;yt.position.set(Y-ge*Math.cos(Re)*ee/2,X.y,X.z+Math.sin(Re)*ee/2+.02),yt.rotation.set(0,ge*Re,0),yt.scale.set(ee-.02,X.sy,X.sz),yt.updateMatrix(),Kt.setMatrixAt(W++,yt.matrix)}});W<Kt.userData.n;W++)yt.scale.set(0,0,0),yt.updateMatrix(),Kt.setMatrixAt(W,yt.matrix);Kt.instanceMatrix.needsUpdate=!0}let ii=null,On=new Map,Ln=new C,bi=new C,fe=new C,wi=new tn;function pn(L){if(!ii||!D.sprA||!(Ni||On.size>0))return;let W=Ci/1e3*kt,X=vi/1e3*kt,Gt=[[0,2.2,0],[W*.35,2,0],[-W*.35,2,0],[0,4.5,0],[0,1.2,X*.35],[0,1.2,-X*.35]],ie=(Re,ge,Y)=>{fe.set(Re,Y*.55,ge);let Yt=Y*.34;for(let $t of Gt){Ln.copy(m.position),bi.set($t[0],$t[1],$t[2]);let pt=bi.sub(Ln),mt=pt.lengthSq(),oe=Math.max(0,Math.min(1,fe.clone().sub(Ln).dot(pt)/mt));if(Ln.addScaledVector(pt,oe).distanceTo(fe)<Yt)return!0}return!1},ee=[];ii.SP.forEach(([Re,ge,Y],Yt)=>ee.push({key:"s"+Yt,x:Re,z:ge,h:Y,parts:[[Yt%2?D.sprB:D.sprA,Math.floor(Yt/2)]]})),ii.BT.forEach(([Re,ge,Y],Yt)=>ee.push({key:"b"+Yt,x:Re,z:ge,h:Y,parts:["birchT","birchC","birchW","birchH"].map($t=>[D[$t],Yt])}));for(let Re of ee){let ge=Ni&&ie(Re.x,Re.z,Re.h)?1:0,Y=On.get(Re.key),Yt=Y?Y.f:0,$t=Yt+(ge-Yt)*Math.min(1,L*3.5);!Y&&$t<.01||(Y||(Y={f:0,ghosts:[]},On.set(Re.key,Y)),Y.f=$t,Re.parts.forEach(([pt,mt],oe)=>{if(!pt||mt>=pt.items.length)return;let xt=Y.ghosts[oe];if(!xt){let Tt=pt.mesh.material.clone();Tt.transparent=!0,Tt.depthWrite=!1,xt=new ze(pt.mesh.geometry,Tt),xt.matrixAutoUpdate=!1,xt.castShadow=!1,xt.receiveShadow=!0,f.add(xt),Y.ghosts[oe]=xt,pt.mesh.getMatrixAt(mt,wi),xt.userData.m=wi.clone(),xt.userData.vis=pt.mesh.visible}xt.matrix.copy(xt.userData.m),xt.visible=pt.mesh.visible&&$t>.01,xt.material.opacity=1-.8*$t,$t>.01?(yt.position.set(0,-50,0),yt.scale.set(0,0,0),yt.rotation.set(0,0,0),yt.updateMatrix(),pt.mesh.setMatrixAt(mt,yt.matrix)):pt.mesh.setMatrixAt(mt,xt.userData.m),pt.mesh.instanceMatrix.needsUpdate=!0}),$t<=.01&&(Y.ghosts.forEach(pt=>{pt&&(f.remove(pt),pt.material.dispose())}),On.delete(Re.key)))}ni=!0}function pe(){let L=Ci/1e3*kt,z=vi/1e3*kt,W=$s+z/2*Math.tan(Ri)+.5;return G.set(new C(-L/2-Bi-.25,0,-z/2-Bi-.3),new C(L/2+Bi+.25,W,z/2+Bi+.3))}function Pe(L,z,W,X,Gt){if(W<=.001){L.visible=!1;return}L.visible=!0;let[ie,ee,Re]=z;Gt==="y"?(L.scale.set(ie,ee*W,Re),L.position.y=X+ee*W/2):(L.scale.set(ie*W,ee,Re*W),L.position.y=X+ee/2)}function Mn(L){let z=Ci/1e3*kt,W=vi/1e3*kt,X=(vt,Lt)=>D[vt].update(Lt,L);X("stake",H.mark),X("stakeTip",H.mark),X("string",Jn(H.mark*1.1-.1)),X("lime",Jn(H.mark*1.2-.2)),D.string.mesh.visible=D.string.mesh.visible&&H.walls<.25,D.stake.mesh.visible=D.stake.mesh.visible&&H.lawn<.3,D.stakeTip.mesh.visible=D.stakeTip.mesh.visible&&H.lawn<.3,D.lime.mesh.visible=D.lime.mesh.visible&&H.sand+H.piles<.6,w.earth.opacity=H.dig*(1-H.lawn),It.earth.visible=w.earth.opacity>.001,It.earth.scale.setScalar(.6+.4*Zr(H.dig)),Pe(It.sand,[z+1,.16,W+1],H.sand,0,"y"),X("xps",H.xps),Pe(It.slab,[z+.1,Ve-.26,W+.1],H.slab,.26,"y"),X("piles",H.piles),X("grill",H.grill),Pe(It.floor,[z-.1,.12,W-.1],H.floor,Ve-.12,"y"),X("walls",H.walls),X("lintel",H.lintel),X("belt",H.belt),X("gable",H.gable),X("rafters",H.rafters),X("metal",H.metal),X("ribs",H.metal);let Gt=H.metal>.9?1:0;X("fascia",Gt),X("soffit",Gt),X("gutter",Gt),X("pipes",Gt),X("guards",Gt),It.ridge.visible=H.metal>.9,It.ridge.scale.set(...It.ridge.userData.size),X("frames",H.win),X("glass",H.win),X("door",H.win),X("handle",H.win),X("sill",H.win),H.win>.99&&D.glass.items.forEach((vt,Lt)=>{if(!vt.terraceDoor)return;let Zt=Zr(H.door);yt.position.set(vt.x-vt.sx*.48*Zt,vt.y,vt.z-.06*Zt),yt.rotation.set(0,0,0),yt.scale.set(vt.sx,vt.sy,vt.sz),yt.updateMatrix(),D.glass.mesh.setMatrixAt(Lt,yt.matrix),D.glass.mesh.instanceMatrix.needsUpdate=!0,D.glass.last=-1}),xn();let ie=H.porch>.9?1:0;X("lampBody",ie),X("lamp",ie);let ee=H.plaster;It.plaster.visible=It.plinth.visible=ee>.001;let Re=$s+vi/2e3*kt*Math.tan(Ri)+.2;w.plaster.clippingPlanes[0].constant=Rn(0,Re,Zr(ee)),vd(w.plaster.color,Pn.set("#C9C2B4"),on.plaster,Jn(ee*1.4-.3)),X("porch",H.porch),X("porchPost",Jn(H.porch*1.3-.3)),X("canopy",Jn(H.porch*1.6-.6)),X("deck",H.deck),X("rail",H.deck),Pe(It.deckBase,It.deckBase.userData.size,H.deck,0,"y"),w.office.opacity=.42*Jn(H.walls*3)*(1-Jn(H.rafters*2)),It.office.visible=w.office.opacity>.01,w.ghost.opacity=.6*(1-Jn(H.walls*2.5))*(1-Jn((H.slab+H.floor)*.5)),D.ghost.update(1,L),It.ghost.visible=w.ghost.opacity>.01,j.material.opacity=.8*Jn(H.walls*2),be(),It.lawn.material.opacity=H.lawn,X("paver",H.path),X("bollard",H.path),X("bollardTop",H.path),X("fencePost",H.fence),X("fenceRail",Jn(H.fence*1.1-.1)),X("picket",Jn(H.fence*1.15-.15));let ge=H.season,Y=H.snow*ge,Yt=H.autumn*ge,$t=H.spring*ge;X("sprA",H.trees),X("sprB",H.trees),X("birchT",H.trees),X("bush",H.trees),X("birchC",H.trees*Jn(1-Y*1.6)),X("birchW",H.trees*Jn(Y*1.6-.2)),X("birchH",H.trees*Jn(Y*1.6-.2)),an.visible=Y<.5,ti.forEach(vt=>vt.visible=Y>=.5),w.twig.color.set(16777215).multiplyScalar(Rn(1,.75,H.dusk)),Sn.uZoneK.value=Jn(H.dig*2)*(1-H.lawn),Sn.uHouseK.value=Jn((H.sand+H.piles+H.slab)*2),Sn.uPathK.value=H.path,Sn.uSnow.value=Y,vd(U.color,on.grassDry,on.grass,Jn($t*.6+.35*H.lawn)),U.color.lerp(Pn.set("#86A84A"),$t*.6).lerp(on.autumnGrass,Yt*.6).lerp(on.snow,Y),Xn.color.set(16777215).lerp(Pn.set("#C8B070"),Yt*.55).lerp(Us.set("#C4F07A"),$t*.55),It.lawn.material.color.copy(on.grass).lerp(Pn.set("#79A83E"),$t*.8).lerp(on.autumnGrass,Yt*.5).lerp(on.snow,Y),vd(w.leaf.color,on.birchLeaf,on.autumnLeaf,Yt),w.spruce.color.set(16777215).lerp(Pn.set("#DDE6EA"),Y*.55),w.bush.color.copy(on.bush).lerp(Pn.set("#A88A4A"),Yt*.6).lerp(Us.set("#C9D2D8"),Y*.7),w.roofSnow.opacity=Y,D.railSnow.update(Y>.01&&H.deck>.95?1:0,L),D.roofSnow.update(Y>.01&&H.metal>.95?1:0,L),w.sand.color.copy(on.sand).lerp(on.snow,Y*.5),Te.opacity=Math.max(Y*.9,Yt*.9),Te.color.copy(Y>=Yt?on.snow:on.autumnLeaf),Te.size=Y>=Yt?.13:.2,$e.visible=Te.opacity>.01;let pt=Math.sin(Math.PI*H.slab)+Math.sin(Math.PI*H.floor)*.6+Math.sin(Math.PI*H.walls)*.35+Math.sin(Math.PI*H.xps)*.3;js.opacity=Jn(pt)*.22,qi.visible=js.opacity>.01,qi.userData.W=z,qi.userData.D=W,E(H.snow),M.top.value.copy(cn.top),M.hor.value.copy(cn.hor),M.sunCol.value.copy(cn.sun),f.fog.color.copy(cn.fog),_.color.copy(cn.hemiS),_.groundColor.copy(cn.hemiG),_.intensity=cn.hemiI,R.color.copy(cn.sun),R.intensity=cn.sunI;let mt=pi.degToRad(Rn(Rn(Rn(Rn(-42,-38,Y),-30,$t),-72,H.gold),Rn(-75,-110,H.snow),H.dusk)),oe=pi.degToRad(Rn(Rn(Rn(Rn(30,22,Y),42,$t*(1-H.gold)),11,H.gold),Rn(7,22,H.snow),H.dusk));R.position.set(Math.sin(mt)*Math.cos(oe)*50,Math.sin(oe)*50,Math.cos(mt)*Math.cos(oe)*50),M.sunDir.value.copy(R.position).normalize(),M.sunAmt.value=Rn(.35,Rn(1,.25,H.snow),H.dusk),r.toneMappingExposure=Rn(1,Rn(1.08,1.2,H.snow),H.dusk);let xt=Rn(1,Rn(.42,.5,H.snow),H.dusk);it[0].color.copy(Mt[0]).lerp(Pn.set("#A8B4BC"),Y*.5).multiplyScalar(xt),it[1].color.copy(Mt[1]).lerp(Pn.set("#C2CCD3"),Y*.5).multiplyScalar(xt);let Tt=H.light;w.glass.emissiveIntensity=Tt*(Be?1.9:2.4),w.glass.color.copy(on.glass).lerp(Pn.set("#5A4630"),Tt*.6),w.lamp.emissiveIntensity=Tt*7;let le=!Be;It.glows&&It.glows.children.forEach((vt,Lt)=>{vt.material.opacity=Tt*(vt.userData.lamp?ie?.9:0:(.5+.15*Math.sin(Lt*2.3))*(H.win>.9?1:0)),vt.visible=le&&vt.material.opacity>.01}),It.bolGlow&&It.bolGlow.children.forEach(vt=>{vt.material.opacity=Tt*.8*(H.path>.9?1:0),vt.visible=le&&vt.material.opacity>.01}),v.intensity=Tt*6*ie,F.intensity=Tt*6*(H.deck>.9?1:0),Be&&(Be.bloom.enabled=H.dusk>.02,Be.bloom.strength=Rn(.08,.42,H.dusk),Be.bloom.threshold=Rn(2.6,1.25,H.dusk),Be.grade.uniforms.uNight.value=H.dusk,Be.grade.uniforms.uVig.value=Rn(.28,.42,H.dusk)),i.classList.toggle("is-dusk",H.dusk>.5),ni=!0,gn=3}let Be=null;function si(){Be&&(Be.dispose(),Be=null);let L=i.clientWidth||540,z=i.clientHeight||450;Be=Fp(r,f,m,u,L,z),i.classList.toggle("no-post",!Be),Be&&Be.setSize(L,z,x),i.classList.remove("q-high","q-medium","q-low"),i.classList.add("q-"+u),Hn.count=li[u],Sn.uWind.value=u==="low"?0:1}let Ut=new Dh(m,y);Ut.enableDamping=!0,Ut.dampingFactor=.08,Ut.enablePan=!1,Ut.enableZoom=!s,Ut.minDistance=20,Ut.maxDistance=80,Ut.minPolarAngle=pi.degToRad(s?40:28),Ut.maxPolarAngle=pi.degToRad(s?76:80),Ut.rotateSpeed=.55,Ut.autoRotateSpeed=.5,y.style.touchAction="pan-y";let ri={plot:{az:28,pol:66,r:42,ty:2.2},mark:{az:16,pol:64,r:29.5,ty:1.2,tz:2.4,abs:!0},found:{az:38,pol:54,r:32,ty:.6,tx:2.6},walls:{az:26,pol:37,r:34,ty:1.4},roof:{az:36,pol:62,r:35,ty:3.4},finish:{az:22,pol:73,r:32,ty:2.5},site:{az:38,pol:64,r:50,ty:2,tz:-2},season:{az:30,pol:74,r:39,ty:2.7},final0:{az:6,pol:73,r:37,ty:2.6}},zi={fam:"mark",famGo:"found",truckIn:"found",truckOut:"roof",mark:"mark",dig:"found",yard:"found",sand:"found",xps:"found",piles:"found",grill:"found",slab:"found",floor:"found",walls:"walls",lintel:"walls",belt:"walls",gable:"roof",rafters:"roof",metal:"roof",win:"roof",plaster:"finish",porch:"finish",deck:"finish",lawn:"site",path:"site",fence:"site",trees:"site",season:"season"},Ke={az:28,pol:66,r:42,ty:2.2,tz:0,tx:0},vn=null,ki=-1e9,Ni=!1,Al=Math.tan(pi.degToRad(15));function Ae(){let L=m.aspect||1.2;return Math.max(.76,Al*1.2/(Al*L))}let Cl={life:1.08,plot:.86,mark:1,found:1.12,walls:1.08,roof:1.12,finish:1.18,site:.9,season:1.06},$r=L=>i.clientWidth<600&&Cl[L]||1;function ui(){let L=new wr(Ke.r*Ae(),pi.degToRad(Ke.pol),pi.degToRad(Ke.az));Ut.target.set(Ke.tx||0,Ke.ty,Ke.tz||0),m.position.setFromSpherical(L).add(Ut.target),m.lookAt(Ut.target)}function Gi(){let L=new wr().setFromVector3(m.position.clone().sub(Ut.target));Ke.r=L.radius/Ae(),Ke.pol=pi.radToDeg(L.phi),Ke.az=pi.radToDeg(L.theta),Ke.ty=Ut.target.y,Ke.tz=Ut.target.z,Ke.tx=Ut.target.x}function Es(L,z){let W=ri[L];if(!W||Ni||performance.now()-ki<2500)return;Gi();let X=W.az;for(;X-Ke.az>180;)X-=360;for(;X-Ke.az<-180;)X+=360;vn&&vn.kill();let Gt=W.r*(L==="plot"||W.abs?1:kt)*$r(L);if(!ws){Object.assign(Ke,{az:X,pol:W.pol,r:Gt,ty:W.ty,tz:W.tz||0,tx:W.tx||0}),ui(),ni=!0;return}vn=ws.to(Ke,{az:X,pol:W.pol,r:Gt,ty:W.ty,tz:W.tz||0,tx:W.tx||0,duration:z||2,ease:"power3.inOut",onUpdate:()=>{ui(),ni=!0}})}Ut.addEventListener("start",()=>{ki=performance.now(),vn&&vn.kill(),Ut.autoRotate=!1,Ni&&Ie(!0)}),Ut.addEventListener("end",()=>{ki=performance.now()}),Ut.addEventListener("change",()=>{ni=!0});let xs=document.createElement("div");xs.className="h3d__tags",i.appendChild(xs);let tr={},ha={},ua=[];function da(L){if(!tr[L]){let z=document.createElement("span");z.className="h3d__tag"+(L==="office"?" h3d__tag--y":L.indexOf("dim")===0?" h3d__tag--dim":""),z.innerHTML="<i></i><b></b>",xs.appendChild(z),tr[L]=z}return tr[L]}let Ts={mark:["dimW","dimD"],dig:["found"],yard:["found"],sand:["found"],xps:["found"],piles:["found"],grill:["found"],slab:["found"],floor:["found"],walls:["walls","office"],lintel:["belt","office"],belt:["belt","office"],gable:["roof"],rafters:["roof"],metal:["roof"],win:["roof"],plaster:["plaster"],porch:["porch"],deck:["terrace"]},fs=new C;function Fs(){let L=null;yi.forEach(([X])=>{H[X]>.02&&Ts[X]&&(L=X)}),ua=L&&H.lawn<.05?Ts[L]:[];let z=i.clientWidth,W=i.clientHeight;Object.keys(tr).forEach(X=>{ua.indexOf(X)<0&&tr[X].classList.remove("is-on")}),ua.forEach(X=>{let Gt=ln[X];if(!Gt||!ha[X])return;let ie=da(X);ie.lastChild.textContent=ha[X],fs.copy(Gt).project(m);let ee=(fs.x*.5+.5)*z,Re=(-fs.y*.5+.5)*W;ie.classList.toggle("is-on",fs.z<1&&ee>8&&ee<z-8&&Re>8&&Re<W-8),ie.style.transform="translate3d("+ee.toFixed(1)+"px,"+Re.toFixed(1)+"px,0)",ie.classList.toggle("is-left",ee>z*.62)})}let nn=null,ur=null;function Rl(L){let z=null;return yi.forEach(([W])=>{L[W]>.01&&zi[W]&&(z=W)}),z}function fa(L){let z="none";return yi.forEach(([W])=>{L[W]>.01&&(z=is[W])}),L.season>.01&&L.dusk<.01&&(z="start"),z}let Wh=2.4,Os=[],pa=0;function b(){if(!nn)return 1;let L=nn.time();return Os.filter(W=>W>L+.001).length>=2?1.4:1}function I(){nn&&nn.timeScale(b())}function N(L,z){let W={};L.forEach(([Gt,ie])=>{if(Gt==="famGo"||Gt==="yard")return;let ee=Gt==="yard"&&Oe.yard<z("yard")?"site":is[Gt];W[ee]=(W[ee]||0)+Math.max(.3,ie*Math.abs(Oe[Gt]-z(Gt)))});let X={};return Object.keys(W).forEach(Gt=>X[Gt]=Math.min(1.25,W[Gt]>12?W[Gt]/12:1)),X}function $(L,z,W,X){let Gt=N(L,W),ie=null,ee=Math.max(pa,nn.time()),Re=null;z.final&&L.length&&nn.add(()=>Es("final0",1.6),ee);let ge=Y=>Y==="yard"&&Oe.yard<W("yard")?"site":is[Y];L.forEach(([Y,Yt],$t)=>{let pt=ge(Y),mt=L[$t-1];(!mt||ge(mt[0])!==pt)&&(Os.push(ee),nn.add(()=>{n({type:"start",group:pt}),I()},ee));let oe=zi[Y];oe&&oe!==ie&&!z.final&&(ie=oe,nn.add(()=>Es(oe,2),ee)),Y==="season"&&X&&nn.add(()=>{H.snow=Oe.snow,H.autumn=Oe.autumn,H.spring=Oe.spring},ee),Y==="dusk"&&(ee+=.25),Y==="truckIn"&&Re!=null&&(ee=Math.max(ee,Re+6.5)),Y==="famGo"&&(Re=ee),nn.add(()=>{ur=Y},ee);let xt=Y==="walls"||Y==="yard"||Y==="xps"||Y==="metal"||Y==="rafters"||Y==="piles"||Y==="fence",Tt=Y==="season"&&X?0:W(Y),le=Math.max(.8,Yt*Math.abs(Oe[Y]-Tt)/(Y==="famGo"||Y==="walls"||Y==="yard"?1:Gt[pt]||1))*(Oe[Y]<Tt?.6:1);nn.to(H,{[Y]:Oe[Y],duration:le,ease:Y==="famGo"?"none":xt?"sine.inOut":"power3.inOut"},ee),ee+=Y==="famGo"?Math.min(le,1.2):Y==="yard"&&Oe.yard>Tt?Math.min(le,1.6):le;let vt=L[$t+1];(!vt||ge(vt[0])!==pt)&&(nn.add(()=>{n({type:"done",group:pt}),I()},ee),pt!=="final"&&(ee+=Wh))}),z.final&&nn.add(()=>Ne(),L.length?Math.max(0,ee-1.2):nn.duration()),pa=ee}function dt(L,z){z=z||{};let W=Object.assign({},Oe);Object.assign(Oe,L),Ni&&(vn&&vn.kill(),Ni=!1);let X=["snow","autumn","spring"],Gt=z.final&&performance.now()-ki>=2500;z.final&&(Dt=H.life>.999);let ie=X.some(mt=>Oe[mt]!==W[mt]);if(nn&&!z.instant&&ws&&yi.every(([mt])=>mt==="yard"||!(Oe[mt]<W[mt]-1e-4))&&(!ie||W.season<1e-4)){let mt=yi.filter(([oe])=>Oe[oe]>W[oe]+1e-4&&!(Gt&&oe==="life"));if(Oe.yard<W.yard-1e-4){let oe=mt.findIndex(([xt])=>is[xt]==="site");mt.splice(oe<0?mt.length:oe,0,["yard",1.4])}$(mt,z,oe=>W[oe],ie),I(),Nn=1/0;return}let Re=X.some(mt=>L[mt]!==void 0&&L[mt]!==H[mt]);if(nn&&nn.kill(),Os=[],z.instant||!ws){if(yi.forEach(([mt])=>H[mt]=Oe[mt]),H.snow=Oe.snow,H.autumn=Oe.autumn,H.spring=Oe.spring,Mn(),Ns(),z.shot!==!1){let mt=z.final?"life":zi[bt()]||"plot",oe=ri[mt];oe&&(Object.assign(Ke,{az:oe.az,pol:oe.pol,ty:oe.ty,r:oe.r*(oe===ri.plot||oe.abs?1:kt)*$r(mt),tz:oe.tz||0,tx:oe.tx||0}),ui())}n({type:"done",group:fa(Oe)}),ni=!0;return}nn=ws.timeline({onUpdate:()=>{let mt=performance.now();Mn();let oe=performance.now();n({type:"progress",key:ur,p:nn?nn.progress():1}),un.app+=oe-mt,un.ev+=performance.now()-oe,un.tn++},onComplete:()=>{yi.forEach(([mt])=>{(mt!=="life"||Dt)&&(H[mt]=Oe[mt])}),H.snow=Oe.snow,H.autumn=Oe.autumn,H.spring=Oe.spring,Mn(!0),nn=null,ur=null,Os=[],Nn=performance.now(),Ns(),n({type:"done",group:fa(Oe)})}});let ge=H.life>.001&&Oe.life<H.life-1e-4;ge&&nn.to(H,{life:Oe.life,duration:.45,ease:"power2.in"});let Y=yi.filter(([mt])=>Oe[mt]<H[mt]-1e-4&&!(ge&&mt==="life")).reverse(),Yt=yi.filter(([mt])=>Oe[mt]>H[mt]+1e-4&&!(Gt&&mt==="life"));Re&&Oe.season>0&&!Yt.some(([mt])=>mt==="season")&&Yt.push(["season",1.4]),Yt.sort((mt,oe)=>yi.findIndex(xt=>xt[0]===mt[0])-yi.findIndex(xt=>xt[0]===oe[0]));let $t=0;Y.forEach(([mt,oe])=>$t+=oe*.5*Math.abs(H[mt]-Oe[mt]));let pt=Math.min(2.5,$t>4?$t/4:1);Re&&H.season>0&&nn.to(H,{season:0,duration:.6,ease:"power2.inOut"}),Re&&!Yt.some(([mt])=>mt==="season")&&nn.add(()=>{H.snow=Oe.snow,H.autumn=Oe.autumn,H.spring=Oe.spring}),Y.length&&nn.add(()=>Es(zi[Rl(Oe)]||"plot",1.6)),Y.forEach(([mt,oe])=>{Re&&mt==="season"||(nn.add(()=>{ur="-"+mt}),nn.to(H,{[mt]:Oe[mt],duration:Math.max(.25,oe*.5*Math.abs(H[mt]-Oe[mt]))/pt,ease:"power2.inOut"}))}),Y.length&&nn.add(()=>n({type:"start",group:fa(Oe)})),pa=nn.duration(),$(Yt,z,mt=>H[mt],Re),I(),Nn=1/0}function bt(){return Rl(H)}let Dt=!0,jt=null;function gt(L){Dt||Oe.life<.5||(Dt=!0,L&&ws?ws.to(H,{life:1,duration:1.2,ease:"power2.out",onUpdate:()=>{ni=!0}}):(H.life=1,ni=!0),jt={cam:m.position.toArray().map(z=>+z.toFixed(3)),at:Ut.target.toArray().map(z=>+z.toFixed(3)),soft:!!L,t:di})}let se=Ut.maxPolarAngle;function Ie(L){Ni=!1,Ut.maxPolarAngle=se,Dt||gt(!0),L||(Nn=performance.now()-2e3)}function Ne(){if(!ws||performance.now()-ki<2500){gt(!0);return}Gi(),vn&&vn.kill(),Ni=!0;let L=ri.life,z=180;for(;z<Ke.az+60;)z+=360;for(;z-Ke.az>300;)z-=360;Ut.maxPolarAngle=pi.degToRad(88);let W=X=>X*kt*$r("season");vn=ws.timeline({onUpdate:()=>{ui(),ni=!0},onComplete:()=>Ie(!1)}),vn.to(Ke,{az:z-90,pol:76,r:W(36),ty:2.2,tx:0,tz:0,duration:2.6,ease:"sine.in"}),vn.to(Ke,{az:z-8,pol:81,r:W(21),ty:2,duration:2,ease:"none"}),vn.add(()=>gt(!1)),vn.to(Ke,{az:z+90,pol:76,r:W(36),ty:2.2,duration:2.4,ease:"none"}),vn.to(Ke,{az:z+180+L.az,pol:L.pol,r:L.r*$r("life"),ty:L.ty,tx:L.tx,tz:L.tz,duration:3.4,ease:"sine.out"})}let sn=!0,qe=!1,Nn=performance.now(),Bn=performance.now(),Ge=0,Ce=performance.now(),In=0,Tn=0,$n=0,mn=s?.025:.036,mi=s?.5:.6,oi={fps:0,dpr:x,frames:0,tier:u},un={upd:0,rnd:0,n:0,sh:0,app:0,ev:0,tn:0,tag:0},qt="IntersectionObserver"in window?new IntersectionObserver(L=>{sn=L[0].isIntersecting,sn&&yn()},{threshold:.01}):null;qt&&qt.observe(i),document.addEventListener("visibilitychange",()=>{document.hidden||yn()});function yn(){qe||(qe=!0,Bn=performance.now(),requestAnimationFrame(_s))}function An(){let L=i.clientWidth,z=i.clientHeight;!L||!z||(r.setSize(L,z,!1),m.aspect=L/z,m.updateProjectionMatrix(),Be&&Be.setSize(L,z,x),Gi(),ui(),ni=!0)}let Ei="ResizeObserver"in window?new ResizeObserver(An):null;Ei?Ei.observe(i):window.addEventListener("resize",An);function Bs(){if(u==="high")u="medium";else if(u==="medium")u="low";else if(x>1)x=Math.max(1,x-.25);else return;x=Math.min(x,d[u],window.devicePixelRatio||1),r.setPixelRatio(x),si(),An(),Mn(!0),oi.tier=u,oi.dpr=x}let di=0,dr=0,ai={cam:null,at:null,fov:m.fov,t:null};function _s(L){if(!sn||document.hidden){qe=!1;return}requestAnimationFrame(_s);let z=performance.now(),W=Math.min(.05,(L-Bn)/1e3);Bn=L,di+=W,ai.t!=null&&(di=ai.t);let X=!nn&&!Ni&&(!vn||!vn.isActive())&&L-ki>6e3&&L-Nn>3500;Ut.autoRotate=X&&!e&&H.life<.5;let Gt=Ut.update(W);ai.cam&&(m.position.set(...ai.cam),m.lookAt(...ai.at),m.fov!==ai.fov&&(m.fov=ai.fov,m.updateProjectionMatrix()),Gt=!0);let ie=!1;if($e.visible&&ai.t==null){let Y=ye.attributes.position.array,Yt=Te.color.equals(on.autumnLeaf);for(let $t=0;$t<Ot;$t++)Y[$t*3+1]-=_t[$t]*W*(Yt?1.1:1.4),Y[$t*3]+=Math.sin(di+$t)*W*(Yt?.9:.35),Y[$t*3+1]<0&&(Y[$t*3+1]+=18);ye.attributes.position.needsUpdate=!0,ie=!0}if(qi.visible){let Y=Dn.attributes.position.array,Yt=qi.userData.W/2+.6,$t=qi.userData.D/2+.6;for(let pt=0;pt<te;pt++){let mt=ei[pt],oe=(di*.25+mt)%1,xt=mt*4|0,Tt=mt*7.3%1,le=xt<2?Rn(-Yt,Yt,Tt):xt===2?-Yt:Yt,vt=xt<2?xt?-$t:$t:Rn(-$t,$t,Tt);Y[pt*3]=le+Math.sin(mt*40+di)*oe*1.2,Y[pt*3+1]=.2+oe*2.2,Y[pt*3+2]=vt+Math.cos(mt*30+di)*oe*1.2}Dn.attributes.position.needsUpdate=!0,ie=!0}pn(W),!nn&&!Ni&&ws&&L-dr>800&&(dr=L,(yi.some(([Yt])=>Yt!=="life"&&Math.abs(H[Yt]-Oe[Yt])>.001)||Oe.life>.5&&H.life<.5)&&dt(Object.assign({},Oe),{final:Oe.life>.5})),At.update(di,{fam:H.fam,famGo:H.famGo,life:H.life,scene:H.snow>.5?"winter":H.spring>.5?"spring":"summer"})&&(ie=!0),ai.lifeOff&&(At.group.visible=!1);let Re=performance.now(),ge=Hn.count>0&&Sn.uWind.value>0;if(Sn.uTime.value=di,ni||Gt||Ut.autoRotate||gn>0||ie){let Y=gn>0&&(!nn||L-$n>(s?160:50));r.shadowMap.needsUpdate=Y,Y&&(gn--,$n=L),Be?(Be.grade.uniforms.uTime.value=di*7.3%100,Be.composer.render(W)):r.render(f,m);let Yt=performance.now();Fs(),un.tag+=performance.now()-Yt,un.upd+=Re-z,un.rnd+=Yt-Re,un.n++,r.shadowMap.needsUpdate&&un.sh++,ni=ge&&(Ut.autoRotate||ie),Ge++,oi.frames++,W>mn&&In++,L-Ce>1e3&&(oi.fps=Math.round(Ge*1e3/(L-Ce)),Tn=Ge>4&&In/Ge>mi?Tn+1:0,Tn>=2&&!l&&(Bs(),Tn=0),Ge=0,Ce=L,In=0)}}S(1),si(),An(),ui(),Ns(),yn();function zs(){let L=[];f.traverse(z=>{z.visible||(L.push(z),z.visible=!0)});try{r.compile(f,m)}catch{}L.forEach(z=>z.visible=!1),ni=!0}return setTimeout(()=>(window.requestIdleCallback||setTimeout)(zs),600),{stats:oi,busy(){return!!nn||Ni||!!(vn&&vn.isActive&&vn.isActive())},setScale(L,z){Math.abs(L-kt)<.001||(S(L),!z&&ws&&Es("mark",1.2))},set(L,z){dt(L,z)},tags(L){ha=L,ni=!0},setQuality(L){u=L,x=Math.min(window.devicePixelRatio||1,d[L]),r.setPixelRatio(x),si(),An(),oi.tier=u,oi.dpr=x},shot:Es,flyby:Ne,canvas:y,debug(L){if(!L){ai.cam=null,ai.t=null,m.fov=30,m.updateProjectionMatrix(),ni=!0;return}L.cam&&(ai.cam=L.cam,ai.at=L.at,ai.fov=L.fov||m.fov,vn&&vn.kill(),Ni=!1,Ut.autoRotate=!1),"t"in L&&(ai.t=L.t),"lifeOff"in L&&(ai.lifeOff=L.lifeOff),ni=!0,yn()},lifePoints(){return At.points()},craneInfo(){return re},targets(){return Object.assign({},Oe)},sceneObjs(){return{life:At.info(),yard:at.some(L=>L.visible),carry:!!(ht&&ht.visible)||!!(st&&st.visible),truck:wt.group.visible,flying:Ni,busy:!!nn||Ni}},debugP(L){nn&&(nn.kill(),nn=null),Object.assign(H,L),Object.assign(Oe,L),Mn(!0),ni=!0,gn=3,yn()},lifeSample(L){let z={fam:H.fam,famGo:H.famGo,life:H.life,scene:H.snow>.5?"winter":H.spring>.5?"spring":"summer"},W=L.map(X=>(At.update(X,z),At.points()));return ni=!0,W},revealInfo(){return jt},state(){return Object.assign({_ts:nn?+nn.timeScale().toFixed(2):0,_tt:nn?+nn.time().toFixed(2):0,_td:nn?+nn.duration().toFixed(2):0,_pend:Os.map(L=>+L.toFixed(2))},H)},perfSet(L){"grass"in L&&(Hn.count=L.grass),"shadow"in L&&(r.shadowMap.enabled=L.shadow,f.traverse(z=>{z.material&&(z.material.needsUpdate=!0)})),"post"in L&&!L.post&&Be&&(Be.dispose(),Be=null),"dpr"in L&&(x=L.dpr,r.setPixelRatio(x),An()),ni=!0},perf(){let L=Math.max(1,un.n),z={updMs:+(un.upd/L).toFixed(2),rndMs:+(un.rnd/L).toFixed(2),tagMs:+(un.tag/L).toFixed(2),applyMs:+(un.app/Math.max(1,un.tn)).toFixed(2),eventMs:+(un.ev/Math.max(1,un.tn)).toFixed(2),shadowShare:+(un.sh/L).toFixed(2),tier:u,dpr:x,grass:Hn.count,shadowMap:R.shadow.mapSize.x,post:!!Be,calls:r.info.render.calls,tris:r.info.render.triangles,objs:(()=>{let W=0,X=0;return f.traverse(Gt=>{W++,Gt.visible&&X++}),W+"/"+X})(),programs:r.info.programs.length};return un.upd=un.rnd=un.n=un.sh=un.app=un.ev=un.tn=un.tag=0,z},inspect(){let L=Ci/1e3*kt,z=vi/1e3*kt,W=z/2,X=$s+W*Math.tan(Ri)+.3,Gt=H.walls>.02,ie=Gt?L/2+Bi:L/2+.6,ee=Gt?W+Bi:W+.6,Re=Gt?X:.5,ge=i.clientWidth,Y=i.clientHeight,Yt=1e9,$t=1e9,pt=-1e9,mt=-1e9;for(let Zt of[-1,1])for(let Ue of[0,1])for(let we of[-1,1]){fs.set(Zt*ie,Ue*Re,we*ee).project(m);let ue=(fs.x*.5+.5)*ge,Ht=(-fs.y*.5+.5)*Y;Yt=Math.min(Yt,ue),pt=Math.max(pt,ue),$t=Math.min($t,Ht),mt=Math.max(mt,Ht)}let oe=0,xt=!1;f.traverseVisible(Zt=>{(Zt.isMesh||Zt.isPoints||Zt.isSprite)&&oe++});let Tt=Zt=>Number.isFinite(Zt),le=yi.map(Zt=>Zt[0]).concat(["snow","autumn","spring"]),vt={};le.forEach(Zt=>{vt[Zt]=H[Zt],Tt(H[Zt])||(xt=!0)}),[m.position.x,m.position.y,m.position.z,Ut.target.x,Ut.target.y].forEach(Zt=>{Tt(Zt)||(xt=!0)});let Lt=Zt=>!!(Zt&&Zt.visible);return{P:vt,S:kt,nan:xt,meshes:oe,tier:u,w:ge,h:Y,box:{x0:Yt,y0:$t,x1:pt,y1:mt},vis:{slab:Lt(It.slab),floor:Lt(It.floor),sand:Lt(It.sand),xps:Lt(D.xps.mesh),piles:Lt(D.piles.mesh),grill:Lt(D.grill.mesh),walls:Lt(D.walls.mesh),metal:Lt(D.metal.mesh),glass:Lt(D.glass.mesh),plaster:Lt(It.plaster),deck:Lt(D.deck.mesh),porch:Lt(D.porch.mesh),yard:at.some(Zt=>Zt.visible),truck:wt.group.visible,fence:Lt(D.picket.mesh),paver:Lt(D.paver.mesh),lawn:It.lawn.material.opacity>.5,trees:Lt(D.sprA.mesh),leaf:Lt(D.birchC.mesh),twig:Lt(D.birchW.mesh),roofSnow:Lt(D.roofSnow.mesh)&&w.roofSnow.opacity>.5,precip:Lt($e),lightOn:w.glass.emissiveIntensity>.5},groundColor:U.color.getHexString(),truckHits:ut,truckNow:_n(),life:At.info(),heights:At.heights()}}}}window.BCR3D={createScene:Zv};})();
