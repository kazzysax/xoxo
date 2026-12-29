var gd=0,mh=1,xd=2;var Sa=1,_d=2,xr=3,si=0,Ft=1,In=2,As=0,$i=1,Xn=2,gh=3,xh=4,Pi=5;var Rs=100,vd=101,yd=102,Md=103,Sd=104,rl=200,Cs=201,al=202,bd=203,_h=204,Zi=205,wd=206,Ed=207,Td=208,Ad=209,Rd=210,Cd=211,Id=212,Pd=213,Ld=214,No=0,Do=1,Uo=2,js=3,Fo=4,Oo=5,ko=6,Bo=7,vh=0,Nd=1,Dd=2,Pn=0,yh=1,Mh=2,Sh=3,bh=4,wh=5,Eh=6,Th=7,ah="attached",Ud="detached",Ah=300,Li=301,Ji=302,ba=303,wa=304,Wi=1e3,Tn=1001,Qs=1002,Rt=1003,_r=1004;var Ea=1005;var Xt=1006,ol=1007;var ri=1008;var _n=1009,Rh=1010,Ch=1011,vr=1012,ll=1013,qn=1014,dn=1015,Yn=1016,cl=1017,hl=1018,Is=1020,Ih=35902,Ph=35899,Lh=1021,Nh=1022,Ln=1023,ei=1026,ai=1027,ul=1028,fl=1029,ji=1030,dl=1031;var pl=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,ml=35840,gl=35841,xl=35842,_l=35843,vl=36196,yl=37492,Ml=37496,Sl=37488,bl=37489,Ia=37490,wl=37491,El=37808,Tl=37809,Al=37810,Rl=37811,Cl=37812,Il=37813,Pl=37814,Ll=37815,Nl=37816,Dl=37817,Ul=37818,Fl=37819,Ol=37820,kl=37821,Bl=36492,zl=36494,Hl=36495,Gl=36283,Vl=36284,Pa=36285,Wl=36286,Xl=2200,Fd=2201,Od=2202,xs=2300,_s=2301,Po=2302,oh=2303,ms=2400,gs=2401,Kr=2402,ql=2500,kd=2501,Dh=0,La=1,yr=2,Bd=3200;var Yl=0,zd=1,Kn="",Vt="srgb",Nt="srgb-linear",$r="linear",vt="srgb";var Lo=7680,Uh=7681;var Fh=517;var Hd=519,Gd=512,Vd=513,Wd=514,Oh=515,Xd=516,qd=517,kh=518,Bh=519,zh=35044;var Hh="300 es",An=2e3,er=2001;function Am(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Rm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rm.Float16Array=Float16Array);function Cm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yd(){let s=tr("canvas");return s.style.display="block",s}var Af={},nr=null;function Zr(...s){let e="THREE."+s.shift();nr?nr("log",e,...s):console.log(e,...s)}function Kd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ke(...s){s=Kd(s);let e="THREE."+s.shift();if(nr)nr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function tt(...s){s=Kd(s);let e="THREE."+s.shift();if(nr)nr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Rn(...s){let e=s.join(" ");e in Af||(Af[e]=!0,Ke(...s))}function $d(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zd={[No]:No,[Uo]:ko,[Fo]:Fo,[js]:Oo,[Do]:Do,[ko]:Uo,[Bo]:Bo,[Oo]:js},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rf=1234567,qr=Math.PI/180,vs=180/Math.PI;function oi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ut(s,e,t){return Math.max(e,Math.min(t,s))}function Gh(s,e){return(s%e+e)%e}function Im(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Pm(s,e,t){return s!==e?(t-s)/(e-s):0}function Yr(s,e,t){return(1-t)*s+t*e}function Lm(s,e,t,n){return Yr(s,e,1-Math.exp(-t*n))}function Nm(s,e=1){return e-Math.abs(Gh(s,e*2)-e)}function Dm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Um(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Fm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Om(s,e){return s+Math.random()*(e-s)}function km(s){return s*(.5-Math.random())}function Bm(s){s!==void 0&&(Rf=s);let e=Rf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zm(s){return s*qr}function Hm(s){return s*vs}function Gm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Vm(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Na(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Wm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*f,c*u,o*l);break;case"YZY":s.set(c*u,o*h,c*f,o*l);break;case"ZXZ":s.set(c*f,c*u,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*d,o*h,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Kl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Wh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var $l={DEG2RAD:qr,RAD2DEG:vs,generateUUID:oi,clamp:ut,euclideanModulo:Gh,mapLinear:Im,inverseLerp:Pm,lerp:Yr,damp:Lm,pingpong:Nm,smoothstep:Dm,smootherstep:Um,randInt:Fm,randFloat:Om,randFloatSpread:km,seededRandom:Bm,degToRad:zm,radToDeg:Hm,isPowerOfTwo:Gm,ceilPowerOfTwo:Vm,floorPowerOfTwo:Na,setQuaternionFromProperEuler:Wm,normalize:Wh,denormalize:Vh},je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(f!==y||c!==u||l!==d||h!==m){let x=c*u+l*d+h*m+f*y;x<0&&(u=-u,d=-d,m=-m,y=-y,x=-x);let p=1-o;if(x<.9995){let _=Math.acos(x),E=Math.sin(_);p=Math.sin(p*_)/E,o=Math.sin(o*_)/E,c=c*p+u*o,l=l*p+d*o,h=h*p+m*o,f=f*p+y*o}else{c=c*p+u*o,l=l*p+d*o,h=h*p+m*o,f=f*p+y*o;let _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*f+c*d-l*u,e[t+1]=c*m+h*u+l*f-o*d,e[t+2]=l*m+h*d+o*u-c*f,e[t+3]=h*m-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),f=o(r/2),u=c(n/2),d=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=i+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new G,Cf=new Tt,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],y=i[0],x=i[3],p=i[6],_=i[1],E=i[4],v=i[7],w=i[2],b=i[5],g=i[8];return r[0]=a*y+o*_+c*w,r[3]=a*x+o*E+c*b,r[6]=a*p+o*v+c*g,r[1]=l*y+h*_+f*w,r[4]=l*x+h*E+f*b,r[7]=l*p+h*v+f*g,r[2]=u*y+d*_+m*w,r[5]=u*x+d*E+m*b,r[8]=u*p+d*v+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,m=t*f+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(i*l-h*n)*y,e[2]=(o*n-i*a)*y,e[3]=u*y,e[4]=(h*t-i*c)*y,e[5]=(i*r-o*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new st,If=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xm(){let s={enabled:!0,workingColorSpace:Nt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?$r:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Nt]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:If,fromXYZ:Pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:If,fromXYZ:Pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),s}var rt=Xm();function bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Os,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Os===void 0&&(Os=tr("canvas")),Os.width=e.width,Os.height=e.height;let i=Os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qm=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Fc(i[a].image)):r.push(Fc(i[a]))}else r=Fc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Ym=0,Oc=new G,jt=class s extends Wn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Tn,i=Tn,r=Xt,a=ri,o=Ln,c=_n,l=s.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=oi(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Ah;jt.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],y=c[2],x=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,v=(d+1)/2,w=(p+1)/2,b=(h+u)/4,g=(f+y)/4,M=(m+x)/4;return E>v&&E>w?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=b/n,r=g/n):v>w?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=M/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=g/r,i=M/r),this.set(n,i,r,t),this}let _=Math.sqrt((x-m)*(x-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(f-y)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jr=class extends jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var it=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,h,f,u,d,m,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,f,u,d,m,y,x)}set(e,t,n,i,r,a,o,c,l,h,f,u,d,m,y,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=y,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),a=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,m=o*h,y=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+m*l,t[5]=u-y*l,t[9]=-o*c,t[2]=y-u*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,m=l*h,y=l*f;t[0]=u+y*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=y+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,m=l*h,y=l*f;t[0]=u-y*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=o*h,y=o*f;t[0]=c*h,t[4]=m*l-d,t[8]=u*l+y,t[1]=c*f,t[5]=y*l+u,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=y-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+m,t[10]=u-y*f}else if(e.order==="XZY"){let u=a*c,d=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+y,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Km,e,$m)}lookAt(e,t,n){let i=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Bi.crossVectors(n,yn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Bi.crossVectors(n,yn)),Bi.normalize(),eo.crossVectors(yn,Bi),i[0]=Bi.x,i[4]=eo.x,i[8]=yn.x,i[1]=Bi.y,i[5]=eo.y,i[9]=yn.y,i[2]=Bi.z,i[6]=eo.z,i[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],y=n[6],x=n[10],p=n[14],_=n[3],E=n[7],v=n[11],w=n[15],b=i[0],g=i[4],M=i[8],L=i[12],T=i[1],R=i[5],N=i[9],I=i[13],O=i[2],k=i[6],$=i[10],W=i[14],Y=i[3],q=i[7],K=i[11],me=i[15];return r[0]=a*b+o*T+c*O+l*Y,r[4]=a*g+o*R+c*k+l*q,r[8]=a*M+o*N+c*$+l*K,r[12]=a*L+o*I+c*W+l*me,r[1]=h*b+f*T+u*O+d*Y,r[5]=h*g+f*R+u*k+d*q,r[9]=h*M+f*N+u*$+d*K,r[13]=h*L+f*I+u*W+d*me,r[2]=m*b+y*T+x*O+p*Y,r[6]=m*g+y*R+x*k+p*q,r[10]=m*M+y*N+x*$+p*K,r[14]=m*L+y*I+x*W+p*me,r[3]=_*b+E*T+v*O+w*Y,r[7]=_*g+E*R+v*k+w*q,r[11]=_*M+E*N+v*$+w*K,r[15]=_*L+E*I+v*W+w*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],y=e[7],x=e[11],p=e[15],_=c*d-l*u,E=o*d-l*f,v=o*u-c*f,w=a*d-l*h,b=a*u-c*h,g=a*f-o*h;return t*(y*_-x*E+p*v)-n*(m*_-x*w+p*b)+i*(m*E-y*w+p*g)-r*(m*v-y*b+x*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+i*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],y=e[13],x=e[14],p=e[15],_=t*o-n*a,E=t*c-i*a,v=t*l-r*a,w=n*c-i*o,b=n*l-r*o,g=i*l-r*c,M=h*y-f*m,L=h*x-u*m,T=h*p-d*m,R=f*x-u*y,N=f*p-d*y,I=u*p-d*x,O=_*I-E*N+v*R+w*T-b*L+g*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*I-c*N+l*R)*k,e[1]=(i*N-n*I-r*R)*k,e[2]=(y*g-x*b+p*w)*k,e[3]=(u*b-f*g-d*w)*k,e[4]=(c*T-a*I-l*L)*k,e[5]=(t*I-i*T+r*L)*k,e[6]=(x*v-m*g-p*E)*k,e[7]=(h*g-u*v+d*E)*k,e[8]=(a*N-o*T+l*M)*k,e[9]=(n*T-t*N-r*M)*k,e[10]=(m*b-y*v+p*_)*k,e[11]=(f*v-h*b-d*_)*k,e[12]=(o*L-a*R-c*M)*k,e[13]=(t*R-n*L+i*M)*k,e[14]=(y*E-m*w-x*_)*k,e[15]=(h*w-f*E+u*_)*k,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,m=r*f,y=a*h,x=a*f,p=o*f,_=c*l,E=c*h,v=c*f,w=n.x,b=n.y,g=n.z;return i[0]=(1-(y+p))*w,i[1]=(d+v)*w,i[2]=(m-E)*w,i[3]=0,i[4]=(d-v)*b,i[5]=(1-(u+p))*b,i[6]=(x+_)*b,i[7]=0,i[8]=(m+E)*g,i[9]=(x-_)*g,i[10]=(1-(u+y))*g,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ks.set(i[0],i[1],i[2]).length(),o=ks.set(i[4],i[5],i[6]).length(),c=ks.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Bn.copy(this);let l=1/a,h=1/o,f=1/c;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,t.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=An,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),m,y;if(c)m=r/(a-r),y=a*r/(a-r);else if(o===An)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===er)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=An,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),m,y;if(c)m=1/(a-r),y=a/(a-r);else if(o===An)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===er)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new G,Bn=new it,Km=new G(0,0,0),$m=new G(1,1,1),Bi=new G,eo=new G,yn=new G,Lf=new it,Nf=new Tt,Cn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zm=0,Df=new G,Bs=new Tt,xi=new it,to=new G,Fr=new G,Jm=new G,jm=new Tt,Uf=new G(1,0,0),Ff=new G(0,1,0),Of=new G(0,0,1),kf={type:"added"},Qm={type:"removed"},zs={type:"childadded",child:null},kc={type:"childremoved",child:null},Bc=!0,zc=!0,Bt=class s extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new G,t=new Cn,n=new Tt,i=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new st}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Bc,this.matrixWorldAutoUpdate=zc,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Uf,e)}rotateY(e){return this.rotateOnAxis(Ff,e)}rotateZ(e){return this.rotateOnAxis(Of,e)}translateOnAxis(e,t){return Df.copy(e).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uf,e)}translateY(e){return this.translateOnAxis(Ff,e)}translateZ(e){return this.translateOnAxis(Of,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?to.copy(e):to.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Fr,to,this.up):xi.lookAt(to,Fr,this.up),this.quaternion.setFromRotationMatrix(xi),i&&(xi.extractRotation(i.matrixWorld),Bs.setFromRotationMatrix(xi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kf),zs.child=e,this.dispatchEvent(zs),zs.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qm),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kf),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,Jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zc=e}};Bt.DEFAULT_UP=new G(0,1,0);var Wt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,n),p=this._getHandJoint(l,y);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Hc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=Gh(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Hc(a,r,e+1/3),this.g=Hc(a,r,e),this.b=Hc(a,r,e-1/3)}return rt.colorSpaceToWorking(this,i),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return rt.workingToColorSpace(an.copy(this),e),Math.round(ut(an.r*255,0,255))*65536+Math.round(ut(an.g*255,0,255))*256+Math.round(ut(an.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(an.copy(this),t);let n=an.r,i=an.g,r=an.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Vt){rt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,i=an.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(hs),zn.s===0&&(zn.h=hs.h),hs.s===0&&(hs.h=zn.h);let n=Yr(zn.h,hs.h,t),i=Yr(zn.s,hs.s,t),r=Yr(zn.l,hs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new ze;ze.NAMES=Jd;var Qr=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new G,_i=new G,Gc=new G,vi=new G,Hs=new G,Gs=new G,Bf=new G,Vc=new G,Wc=new G,Xc=new G,qc=new mt,Yc=new mt,Kc=new mt,ea=class s{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hn.subVectors(e,t),i.cross(Hn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Hn.subVectors(i,t),_i.subVectors(n,t),Gc.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(_i),c=Hn.dot(Gc),l=_i.dot(_i),h=_i.dot(Gc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vi.x),c.addScaledVector(a,vi.y),c.addScaledVector(o,vi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return qc.setScalar(0),Yc.setScalar(0),Kc.setScalar(0),qc.fromBufferAttribute(e,t),Yc.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(qc,r.x),a.addScaledVector(Yc,r.y),a.addScaledVector(Kc,r.z),a}static isFrontFacing(e,t,n,i){return Hn.subVectors(n,t),_i.subVectors(e,t),Hn.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Hn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Hs.subVectors(i,n),Gs.subVectors(r,n),Vc.subVectors(e,n);let c=Hs.dot(Vc),l=Gs.dot(Vc);if(c<=0&&l<=0)return t.copy(n);Wc.subVectors(e,i);let h=Hs.dot(Wc),f=Gs.dot(Wc);if(h>=0&&f<=h)return t.copy(i);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Hs,a);Xc.subVectors(e,r);let d=Hs.dot(Xc),m=Gs.dot(Xc);if(m>=0&&d<=m)return t.copy(r);let y=d*l-c*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Gs,o);let x=h*m-d*f;if(x<=0&&f-h>=0&&d-m>=0)return Bf.subVectors(r,i),o=(f-h)/(f-h+(d-m)),t.copy(i).addScaledVector(Bf,o);let p=1/(x+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Or),io.subVectors(this.max,Or),Vs.subVectors(e.a,Or),Ws.subVectors(e.b,Or),Xs.subVectors(e.c,Or),!$c(t0,Vs,Ws,Xs,io)))return!1;zi.subVectors(Ws,Vs),Hi.subVectors(Xs,Ws),us.subVectors(Vs,Xs);let t=[0,-zi.z,zi.y,0,-Hi.z,Hi.y,0,-us.z,us.y,zi.z,0,-zi.x,Hi.z,0,-Hi.x,us.z,0,-us.x,-zi.y,zi.x,0,-Hi.y,Hi.x,0,-us.y,us.x,0];return $c(t,Vs,Ws,Xs,io)?(so.crossVectors(zi,Hi),t=[so.x,so.y,so.z],$c(t,Vs,Ws,Xs,io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new G,new G,new G,new G,new G,new G,new G,new G],Gn=new G,no=new Sn,Vs=new G,Ws=new G,Xs=new G,zi=new G,Hi=new G,us=new G,Or=new G,io=new G,so=new G,fs=new G,t0=[1,0,0,0,1,0,0,0,1];function $c(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){fs.fromArray(s,r);let o=i.x*Math.abs(fs.x)+i.y*Math.abs(fs.y)+i.z*Math.abs(fs.z),c=e.dot(fs),l=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var zt=new G,ro=new je,n0=0,Lt=class extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zh,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?Kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wh(e,this.array)}};var rr=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ar=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},i0=new Sn,kr=new G,Zc=new G,pn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):i0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(kr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(Zc)),this.expandByPoint(kr.copy(e.center).sub(Zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},s0=0,En=new it,Jc=new Bt,qs=new G,Mn=new Sn,Br=new Sn,Jn=new G,ao=new G,oo=new G,Mt=class s extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Am(e)?ar:rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,Mn.min),oo.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(ao.addVectors(Mn.min,Br.min),oo.addVectors(Mn.max,Br.max),Mn.expandByPoint(ao),Mn.expandByPoint(oo)):(Mn.expandByPoint(Br.min),Mn.expandByPoint(Br.max))}Mn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Jn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Jn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Jn.fromBufferAttribute(o,l),c&&(qs.fromBufferAttribute(e,l),Jn.add(qs)),i=Math.max(i,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new G,c[L]=new G;let h=new G,f=new G,u=new G,d=new je,m=new je,y=new je,x=new G,p=new G;function _(L,T,R){l[L]=l[T]=l[R]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,T),y.fromBufferAttribute(r,R),f.sub(h),u.sub(h),m.sub(d),y.sub(d);let N=1/(m.x*y.y-y.x*m.y);isFinite(N)&&(x.copy(f).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(N),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(N),o[L].add(x),o[T].add(x),o[R].add(x),c[L].add(p),c[T].add(p),c[R].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,T=E.length;L<T;++L){let R=E[L],N=R.start,I=R.count;for(let O=N,k=Math.min(e.count,N+I);O<k;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new G,w=new G,b=new G,g=new G;function M(L){b.fromBufferAttribute(i,L),g.copy(b);let T=o[L];v.copy(T),v.sub(b.multiplyScalar(b.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),w.crossVectors(g,T);let N=w.dot(c[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,N)}for(let L=0,T=n.count;L<T;++L)l[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new G,r=new G,a=new G,o=new G,c=new G,l=new G,h=new G,f=new G;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),x=e.getX(u+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jn.fromBufferAttribute(e,t),Jn.normalize(),e.setXYZ(t,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let y=0,x=c.length;y<x;y++){o.isInterleavedBufferAttribute?d=c[y]*o.data.stride+o.offset:d=c[y]*h;for(let p=0;p<h;p++)u[m++]=l[d++]}return new Lt(u,h,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zh,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=oi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var hn=new G,lr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wh(e,this.data.array)}},jc=new G,r0=new G,a0=new st,Vn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=jc.subVectors(n,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(jc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||a0.getNormalMatrix(e),i=this.coplanarPoint(jc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},o0=0,mn=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=$i,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=Zi,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new G,Qc=new G,lo=new G,co=new G,ys=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Qc.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),co.copy(this.origin).sub(Qc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),c=-co.dot(lo),l=co.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*c-o,u=a*o-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Qc).addScaledVector(lo,u),d}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),i=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,m=t.x-a.x,y=t.y-a.y,x=t.z-a.z,p=n.x-a.x,_=n.y-a.y,E=n.z-a.z,v=Math.abs(c),w=Math.abs(l),b=Math.abs(h),g,M,L,T,R,N,I,O,k,$,W,Y;if(v>=w&&v>=b?(L=c,N=f,k=m,Y=p,c>=0?(g=l,M=h,T=u,R=d,I=y,O=x,$=_,W=E):(g=h,M=l,T=d,R=u,I=x,O=y,$=E,W=_)):w>=b?(L=l,N=u,k=y,Y=_,l>=0?(g=h,M=c,T=d,R=f,I=x,O=m,$=E,W=p):(g=c,M=h,T=f,R=d,I=m,O=x,$=p,W=E)):(L=h,N=d,k=x,Y=E,h>=0?(g=c,M=l,T=f,R=u,I=m,O=y,$=p,W=_):(g=l,M=c,T=u,R=f,I=y,O=m,$=_,W=p)),L===0)return null;let q=g/L,K=M/L,me=1/L,ae=T-q*N,Te=R-K*N,X=I-q*k,ge=O-K*k,xe=$-q*Y,ve=W-K*Y,he=xe*ge-ve*X,we=ae*ve-Te*xe,Ye=X*Te-ge*ae;if(i){if(he<0||we<0||Ye<0)return null}else if((he<0||we<0||Ye<0)&&(he>0||we>0||Ye>0))return null;let D=he+we+Ye;if(D===0)return null;let Z=me*(he*N+we*k+Ye*Y);return(D>0?Z<0:Z>0)?null:this.at(Z/D,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hf=new it,ds=new ys,ho=new pn,Gf=new G,uo=new G,fo=new G,po=new G,Vf=new G,Wf=new G,Xf=new G,mo=new je,go=new je,xo=new je,eh=new mt,_o=new mt,qf=new G,vo=new G,pt=class extends Bt{constructor(e=new Mt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){_o.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(eh.fromBufferAttribute(a[l],t),o?_o.addScaledVector(eh,f):_o.addScaledVector(eh.sub(n),f))}n.add(_o)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(ho.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ho,Gf)===null||ds.origin.distanceToSquared(Gf)>(e.far-e.near)**2))&&(Hf.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Hf),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let x=u[m],p=a[x.materialIndex],_=Math.max(x.start,d.start),E=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,w=E;v<w;v+=3){let b=o.getX(v),g=o.getX(v+1),M=o.getX(v+2);i=yo(this,p,e,n,l,h,f,b,g,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let x=m,p=y;x<p;x+=3){let _=o.getX(x),E=o.getX(x+1),v=o.getX(x+2);i=yo(this,a,e,n,l,h,f,_,E,v),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let x=u[m],p=a[x.materialIndex],_=Math.max(x.start,d.start),E=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,w=E;v<w;v+=3){let b=v,g=v+1,M=v+2;i=yo(this,p,e,n,l,h,f,b,g,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let x=m,p=y;x<p;x+=3){let _=x,E=x+1,v=x+2;i=yo(this,a,e,n,l,h,f,_,E,v),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};function l0(s,e,t,n,i,r,a,o){let c;if(e.side===Ft?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===si,o),c===null)return null;vo.copy(o),vo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(vo);return l<t.near||l>t.far?null:{distance:l,point:vo.clone(),object:s}}function yo(s,e,t,n,i,r,a,o,c,l){s.getVertexAttribute("position",o,uo),s.getVertexAttribute("position",c,fo),s.getVertexAttribute("position",l,po);let h=l0(s,e,t,n,uo,fo,po,qf);if(h){let f=new G;ea.getBarycoord(qf,uo,fo,po,f),i&&(s.getVertexAttribute("uv",o,mo),s.getVertexAttribute("uv",c,go),s.getVertexAttribute("uv",l,xo),h.uv=new je().addScaledVector(mo,f.x).addScaledVector(go,f.y).addScaledVector(xo,f.z)),r&&(s.getVertexAttribute("uv1",o,mo),s.getVertexAttribute("uv1",c,go),s.getVertexAttribute("uv1",l,xo),h.uv1=new je().addScaledVector(mo,f.x).addScaledVector(go,f.y).addScaledVector(xo,f.z)),a&&(s.getVertexAttribute("normal",o,Vf),s.getVertexAttribute("normal",c,Wf),s.getVertexAttribute("normal",l,Xf),h.normal=new G().addScaledVector(Vf,f.x).addScaledVector(Wf,f.y).addScaledVector(Xf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new G,materialIndex:0};ea.getNormal(uo,fo,po,u.normal),h.face=u,h.barycoord=f}return h}var zr=new mt,Yf=new mt,Kf=new mt,$f=new mt,Hr=new mt,Mo=new G,th=new pn,Zf=new it,nh=new ys,ti=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingBox.expandByPoint(Mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingSphere.expandByPoint(Mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),th.copy(this.boundingSphere),th.applyMatrix4(i),e.ray.intersectsSphere(th)!==!1&&(Zf.copy(i).invert(),nh.copy(e.ray).applyMatrix4(Zf),!(this.boundingBox!==null&&nh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Hr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Hr),n.x=Hr.x,n.y=Hr.y,n.z=Hr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ud?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Yf.fromBufferAttribute(i.attributes.skinIndex,e),Kf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(zr.copy(t),t.set(0,0,0,0)):(zr.set(t.x,t.y,t.z,1),t.set(0,0,0)),zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Kf.getComponent(r);if(a!==0){let o=Yf.getComponent(r);$f.copy(zr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector($f,a)}}return t.isVector4&&(t.w=zr.w),t.applyMatrix4(this.bindMatrixInverse)}},cr=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},hr=class extends jt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Rt,h=Rt,f,u){super(null,a,o,c,l,h,i,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jf=new it,c0=new it,ta=class s{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:c0;Jf.multiplyMatrices(o,t[r]),Jf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hr(t,e,e,Ln,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new cr),this.bones.push(a),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},wi=class extends Lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ys=new it,jf=new it,So=[],Qf=new Sn,h0=new it,Gr=new pt,Vr=new pn,na=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,h0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),Qf.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),Vr.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),e.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ys),jf.multiplyMatrices(n,Ys),Gr.matrixWorld=jf,Gr.raycast(e,So);for(let a=0,o=So.length;a<o;a++){let c=So[a];c.instanceId=r,c.object=this,t.push(c)}So.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(i*this.count),i,this.count,ul,dn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new pn,u0=new je(.5,.5),bo=new G,Xi=class{constructor(e=new Vn,t=new Vn,n=new Vn,i=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],y=r[9],x=r[10],p=r[11],_=r[12],E=r[13],v=r[14],w=r[15];if(i[0].setComponents(l-a,d-h,p-m,w-_).normalize(),i[1].setComponents(l+a,d+h,p+m,w+_).normalize(),i[2].setComponents(l+o,d+f,p+y,w+E).normalize(),i[3].setComponents(l-o,d-f,p-y,w-E).normalize(),n)i[4].setComponents(c,u,x,v).normalize(),i[5].setComponents(l-c,d-u,p-x,w-v).normalize();else if(i[4].setComponents(l-c,d-u,p-x,w-v).normalize(),t===An)i[5].setComponents(l+c,d+u,p+x,w+v).normalize();else if(t===er)i[5].setComponents(c,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=u0.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(bo.x=i.normal.x>0?e.max.x:e.min.x,bo.y=i.normal.y>0?e.max.y:e.min.y,bo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ed=new it,Vo=class s{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Xi),n[i].setFromProjectionMatrix(ed,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Xi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var ur=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wo=new G,Xo=new G,td=new it,Wr=new ys,wo=new pn,ih=new G,nd=new G,Ms=class extends Bt{constructor(e=new Mt,t=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Wo.fromBufferAttribute(t,i-1),Xo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Wo.distanceTo(Xo);e.setAttribute("lineDistance",new at(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;td.copy(i).invert(),Wr.copy(e.ray).applyMatrix4(td);let o=r/i.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=d,x=m-1;y<x;y+=l){let p=h.getX(y),_=h.getX(y+1),E=Eo(this,e,Wr,c,p,_,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(m-1),x=h.getX(d),p=Eo(this,e,Wr,c,y,x,m-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=d,x=m-1;y<x;y+=l){let p=Eo(this,e,Wr,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Eo(this,e,Wr,c,m-1,d,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Eo(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Wo.fromBufferAttribute(o,i),Xo.fromBufferAttribute(o,r),t.distanceSqToSegment(Wo,Xo,ih,nd)>n)return;ih.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ih);if(!(l<e.near||l>e.far))return{distance:l,point:nd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var id=new G,sd=new G,ia=class extends Ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)id.fromBufferAttribute(t,i),sd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+id.distanceTo(sd);e.setAttribute("lineDistance",new at(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},sa=class extends Ms{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fr=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rd=new it,lh=new ys,To=new pn,Ao=new G,ra=class extends Bt{constructor(e=new Mt,t=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(i),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;rd.copy(i).invert(),lh.copy(e.ray).applyMatrix4(rd);let o=r/i.getMaxScaleOnAxis(),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=u,y=d;m<y;m++){let x=l.getX(m);Ao.fromBufferAttribute(f,x),ad(Ao,x,c,i,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,y=d;m<y;m++)Ao.fromBufferAttribute(f,m),ad(Ao,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ad(s,e,t,n,i,r,a){let o=lh.distanceSqToPoint(s);if(o<t){let c=new G;lh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var aa=class extends jt{constructor(e=[],t=Li,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ei=class extends jt{constructor(e,t,n=qn,i,r,a,o=Rt,c=Rt,l,h=ei,f=1){if(h!==ei&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oa=class extends Ei{constructor(e,t=qn,n=Li,i,r,a=Rt,o=Rt,c,l=ei){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},la=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qi=class s extends Mt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function m(y,x,p,_,E,v,w,b,g,M,L){let T=v/g,R=w/M,N=v/2,I=w/2,O=b/2,k=g+1,$=M+1,W=0,Y=0,q=new G;for(let K=0;K<$;K++){let me=K*R-I;for(let ae=0;ae<k;ae++){let Te=ae*T-N;q[y]=Te*_,q[x]=me*E,q[p]=O,l.push(q.x,q.y,q.z),q[y]=0,q[x]=0,q[p]=b>0?1:-1,h.push(q.x,q.y,q.z),f.push(ae/g),f.push(1-K/M),W+=1}}for(let K=0;K<M;K++)for(let me=0;me<g;me++){let ae=u+me+k*K,Te=u+me+k*(K+1),X=u+(me+1)+k*(K+1),ge=u+(me+1)+k*K;c.push(ae,Te,ge),c.push(Te,X,ge),Y+=6}o.addGroup(d,Y,L),d+=Y,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ss=class s extends Mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new G,h=new je;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yi=class s extends Mt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,y=[],x=n/2,p=0;_(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function _(){let v=new G,w=new G,b=0,g=(t-e)/n;for(let M=0;M<=r;M++){let L=[],T=M/r,R=T*(t-e)+e;for(let N=0;N<=i;N++){let I=N/i,O=I*c+o,k=Math.sin(O),$=Math.cos(O);w.x=R*k,w.y=-T*n+x,w.z=R*$,f.push(w.x,w.y,w.z),v.set(k,g,$).normalize(),u.push(v.x,v.y,v.z),d.push(I,1-T),L.push(m++)}y.push(L)}for(let M=0;M<i;M++)for(let L=0;L<r;L++){let T=y[L][M],R=y[L+1][M],N=y[L+1][M+1],I=y[L][M+1];(e>0||L!==0)&&(h.push(T,R,I),b+=3),(t>0||L!==r-1)&&(h.push(R,N,I),b+=3)}l.addGroup(p,b,0),p+=b}function E(v){let w=m,b=new je,g=new G,M=0,L=v===!0?e:t,T=v===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,x*T,0),u.push(0,T,0),d.push(.5,.5),m++;let R=m;for(let N=0;N<=i;N++){let O=N/i*c+o,k=Math.cos(O),$=Math.sin(O);g.x=L*$,g.y=x*T,g.z=L*k,f.push(g.x,g.y,g.z),u.push(0,T,0),b.x=k*.5+.5,b.y=$*.5*T+.5,d.push(b.x,b.y),m++}for(let N=0;N<i;N++){let I=w+N,O=R+N;v===!0?h.push(O,O+1,I):h.push(O+1,O,I),M+=3}l.addGroup(p,M,v===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ca=class s extends Yi{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qo=class s extends Mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let E=new G,v=new G,w=new G;for(let b=0;b<t.length;b+=3)d(t[b+0],E),d(t[b+1],v),d(t[b+2],w),c(E,v,w,_)}function c(_,E,v,w){let b=w+1,g=[];for(let M=0;M<=b;M++){g[M]=[];let L=_.clone().lerp(v,M/b),T=E.clone().lerp(v,M/b),R=b-M;for(let N=0;N<=R;N++)N===0&&M===b?g[M][N]=L:g[M][N]=L.clone().lerp(T,N/R)}for(let M=0;M<b;M++)for(let L=0;L<2*(b-M)-1;L++){let T=Math.floor(L/2);L%2===0?(u(g[M][T+1]),u(g[M+1][T]),u(g[M][T])):(u(g[M][T+1]),u(g[M+1][T+1]),u(g[M+1][T]))}}function l(_){let E=new G;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(_),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let _=new G;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let v=x(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(v,1-w)}m(),f()}function f(){for(let _=0;_<a.length;_+=6){let E=a[_+0],v=a[_+2],w=a[_+4],b=Math.max(E,v,w),g=Math.min(E,v,w);b>.9&&g<.1&&(E<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,E){let v=_*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function m(){let _=new G,E=new G,v=new G,w=new G,b=new je,g=new je,M=new je;for(let L=0,T=0;L<r.length;L+=9,T+=6){_.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),b.set(a[T+0],a[T+1]),g.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),w.copy(_).add(E).add(v).divideScalar(3);let R=x(w);y(b,T+0,_,R),y(g,T+2,E,R),y(M,T+4,v,R)}}function y(_,E,v,w){w<0&&_.x===1&&(a[E]=_.x-1),v.x===0&&v.z===0&&(a[E]=w/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var ha=class s extends qo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var gn=class s extends Mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,f=e/o,u=t/c,d=[],m=[],y=[],x=[];for(let p=0;p<h;p++){let _=p*u-a;for(let E=0;E<l;E++){let v=E*f-r;m.push(v,-_,0),y.push(0,0,1),x.push(E/o),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let E=_+l*p,v=_+l*(p+1),w=_+1+l*(p+1),b=_+1+l*p;d.push(E,v,b),d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},ua=class s extends Mt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],f=e,u=(t-e)/i,d=new G,m=new je;for(let y=0;y<=i;y++){for(let x=0;x<=n;x++){let p=r+x/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let y=0;y<i;y++){let x=y*(n+1);for(let p=0;p<n;p++){let _=p+x,E=_,v=_+n+1,w=_+n+2,b=_+1;o.push(E,v,b),o.push(v,w,b)}}this.setIndex(o),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var bs=class s extends Mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new G,u=new G,d=[],m=[],y=[],x=[];for(let p=0;p<=n;p++){let _=[],E=p/n,v=a+E*o,w=e*Math.cos(v),b=Math.sqrt(e*e-w*w),g=0;p===0&&a===0?g=.5/t:p===n&&c===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let L=M/t,T=i+L*r;f.x=-b*Math.cos(T),f.y=w,f.z=b*Math.sin(T),m.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),x.push(L+g,1-E),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let E=h[p][_+1],v=h[p][_],w=h[p+1][_],b=h[p+1][_+1];(p!==0||a>0)&&d.push(E,v,b),(p!==n-1||c<Math.PI)&&d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fa=class s extends Mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],f=[],u=new G,d=new G,m=new G;for(let y=0;y<=n;y++){let x=a+y/n*o;for(let p=0;p<=i;p++){let _=p/i*r;d.x=(e+t*Math.cos(x))*Math.cos(_),d.y=(e+t*Math.cos(x))*Math.sin(_),d.z=t*Math.sin(x),l.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(p/i),f.push(y/n)}}for(let y=1;y<=n;y++)for(let x=1;x<=i;x++){let p=(i+1)*y+x-1,_=(i+1)*(y-1)+x-1,E=(i+1)*(y-1)+x,v=(i+1)*y+x;c.push(p,_,v),c.push(_,E,v)}this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ps(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(od(i))i.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(od(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function on(s){let e={};for(let t=0;t<s.length;t++){let n=Ps(s[t]);for(let i in n)e[i]=n[i]}return e}function od(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function f0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Xh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var jd={clone:Ps,merge:on},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=f0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(i.value);break;case"v2":this.uniforms[n].value=new je().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new st().fromArray(i.value);break;case"m4":this.uniforms[n].value=new it().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yo=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ws=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends ws{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ko=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Xr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function m0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ld(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function g0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var ni=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zo=class extends ni{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ms,endingEnd:ms}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case gs:r=e,o=2*t-n;break;case Kr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gs:a=e,c=2*n-t;break;case Kr:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),y=m*m,x=y*m,p=-u*x+2*u*y-u*m,_=(1+u)*x+(-1.5-2*u)*y+(-.5+u)*m+1,E=(-1-d)*x+(1.5+d)*y+.5*m,v=d*x-d*y;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+_*a[l+w]+E*a[c+w]+v*a[f+w];return r}},da=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Jo=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},jo=class extends ni{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(i-t),y=1-m;for(let x=0;x!==o;++x)r[x]=a[l+x]*y+a[c+x]*m;return r}let u=o*2,d=e-1;for(let m=0;m!==o;++m){let y=a[l+m],x=a[c+m],p=d*u+m*2,_=f[p],E=f[p+1],v=e*u+m*2,w=h[v],b=h[v+1],g=_0(n,t,_,w,i);r[m]=Qd(g,y,E,b,x)}return r}};function Qd(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function x0(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function _0(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Qd(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=x0(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var xn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vi(t,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vi(e.times,Array),values:Vi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Xr(e.settings)&&(n.settings={inTangents:Vi(e.settings.inTangents,Array),outTangents:Vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Xr(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Xr(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){tt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Cm(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Po,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let y=t[f+m];if(y!==t[u+m]||y!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Xr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function cd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function hd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=_s;var Ti=class extends xn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=xs;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};pa.prototype.ValueTypeName="color";var Ai=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};Ai.prototype.ValueTypeName="number";var Qo=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Tt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ri=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};Ri.prototype.ValueTypeName="quaternion";Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends xn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=xs;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}};Ki.prototype.ValueTypeName="vector";var Es=class{constructor(e="",t=-1,n=[],i=ql){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(y0(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(xn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=m0(c);c=ld(c,1,h),l=ld(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ai(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function v0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ai;case"vector":case"vector2":case"vector3":case"vector4":return Ki;case"color":return pa;case"quaternion":return Ri;case"bool":case"boolean":return Ti;case"string":return Ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function y0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=v0(s.type);if(s.times===void 0){let n=[],i=[];g0(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Xr(s.settings)&&(t.settings={inTangents:Vi(s.settings.inTangents,Float32Array),outTangents:Vi(s.settings.outTangents,Float32Array)}),t}var Qn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(ud(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!ud(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ud(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var el=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ep=new el,ii=class{constructor(e){this.manager=e!==void 0?e:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var Si={},ch=class extends Error{constructor(e,t){super(e),this.response=t}},dr=class extends ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Qn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Si[e]!==void 0){Si[e].push({onLoad:t,onProgress:n,onError:i});return}Si[e]=[],Si[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Si[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0,y=0,x=new ReadableStream({start(p){_();function _(){f.read().then(({done:E,value:v})=>{if(E)p.close();else{y+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:d});for(let b=0,g=h.length;b<g;b++){let M=h[b];M.onProgress&&M.onProgress(w)}p.enqueue(v),_()}},E=>{p.error(E)})}}});return new Response(x)}else throw new ch(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Qn.add(`file:${e}`,l);let h=Si[e];delete Si[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Si[e];if(h===void 0)throw this.manager.itemError(e),l;delete Si[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ks=new WeakMap,tl=class extends ii{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Ks.get(a);f===void 0&&(f=[],Ks.set(a,f)),f.push({onLoad:t,onError:i})}return a}let o=tr("img");function c(){h(),t&&t(this);let f=Ks.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ks.delete(this),r.manager.itemEnd(e)}function l(f){h(),i&&i(f),Qn.remove(`image:${e}`);let u=Ks.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}Ks.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ma=class extends ii{constructor(e){super(e)}load(e,t,n,i){let r=new jt,a=new tl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},pr=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var sh=new it,fd=new G,dd=new G,mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===er||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ro=new G,Co=new Tt,jn=new G,ga=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ro,Co,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ro,Co,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,jn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Gi=new G,pd=new je,md=new je,kt=class extends ga{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,pd,md),t.subVectors(md,pd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hh=class extends mr{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},xa=class extends pr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},uh=class extends mr{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0}},_a=class extends pr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends ga{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fh=class extends mr{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new fh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ii=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var rh=new WeakMap,ya=class extends ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{rh.has(a)===!0?(i&&i(rh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Qn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),rh.set(c,l),Qn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Qn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $s=-90,Zs=1,gr=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kt($s,Zs,e,t);i.layers=this.layers,this.add(i);let r=new kt($s,Zs,e,t);r.layers=this.layers,this.add(r);let a=new kt($s,Zs,e,t);a.layers=this.layers,this.add(a);let o=new kt($s,Zs,e,t);o.layers=this.layers,this.add(o);let c=new kt($s,Zs,e,t);c.layers=this.layers,this.add(c);let l=new kt($s,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,i),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nl=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var il=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Tt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;Tt.multiplyQuaternionsFlat(e,a,e,t,e,n),Tt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},qh="\\[\\]\\.:\\/",M0=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",S0="[^"+qh.replace("\\.","")+"]",b0=/((?:WC+[\/:])*)/.source.replace("WC",Yh),w0=/(WCOD+)?/.source.replace("WCOD",S0),E0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),T0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),A0=new RegExp("^"+b0+w0+E0+T0+"$"),R0=["material","materials","bones","map"],Io=["__proto__","constructor","prototype"],dh=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M0,"")}static parseTrackName(e){let t=A0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);R0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Io.includes(n)||Io.includes(t.objectIndex)||Io.includes(i)||Io.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=dh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:ms,endingEnd:ms};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Fd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case kd:for(let h=0,f=c.length;h!==f;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case ql:default:for(let h=0,f=c.length;h!==f;++h)c[h].evaluate(a),l[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Od;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Xl){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=gs,i.endingEnd=gs):(e?i.endingStart=this.zeroSlopeAtStart?gs:ms:i.endingStart=Kr,t?i.endingEnd=this.zeroSlopeAtEnd?gs:ms:i.endingEnd=Kr),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let c=0,l=o.length;c!==l;++c)o[c]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},C0=new Float32Array(1),Ma=class extends Wn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l.get(c);h===void 0&&(h=new Map,l.set(c,h));for(let f=0;f!==r;++f){let u=i[f],d=u.name,m=h.get(d);if(m!==void 0)++m.referenceCount,a[f]=m;else{if(m=a[f],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let y=t&&t._propertyBindings[f].binding.parsedPath;m=new il(wt.create(n,d,y),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),a[f]=m}o[f].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,u=(e._localRoot||this._root).uuid;f.delete(u),c.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(t);a===void 0&&(a=new Map,i.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new da(new Float32Array(2),new Float32Array(2),1,C0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Es.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip.get(o),l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=ql),c!==void 0){let f=c.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new sl(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Es.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(l)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var ph=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Kh(s,e,t,n){let i=I0(n);switch(t){case Lh:return s*e;case ul:return s*e/i.components*i.byteLength;case fl:return s*e/i.components*i.byteLength;case ji:return s*e*2/i.components*i.byteLength;case dl:return s*e*2/i.components*i.byteLength;case Nh:return s*e*3/i.components*i.byteLength;case Ln:return s*e*4/i.components*i.byteLength;case pl:return s*e*4/i.components*i.byteLength;case Ta:case Aa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gl:case _l:return Math.max(s,16)*Math.max(e,8)/4;case ml:case xl:return Math.max(s,8)*Math.max(e,8)/2;case vl:case yl:case Sl:case bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ml:case Ia:case wl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Bl:case zl:case Hl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Gl:case Vl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Pa:case Wl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I0(s){switch(s){case _n:case Rh:return{byteLength:1,components:1};case vr:case Ch:case Yn:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case qn:case ll:case dn:return{byteLength:4,components:1};case Ih:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sp(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function L0(s){let e=new WeakMap;function t(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,f),c.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(s.bindBuffer(h,c),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let m=1;m<u.length;m++){let y=u[d],x=u[m];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,y=u.length;m<y;m++){let x=u[m];s.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(s.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var N0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,wg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Ig=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Pg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,Bx=`#if DEPTH_PACKING == 3200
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
}`,zx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Kx=`#define LAMBERT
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
}`,$x=`#define LAMBERT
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
}`,Zx=`#define MATCAP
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
}`,Jx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,e_=`#define PHONG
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
}`,t_=`#define PHONG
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
}`,n_=`#define STANDARD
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
}`,i_=`#define STANDARD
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
}`,s_=`#define TOON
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
}`,r_=`#define TOON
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
}`,a_=`uniform float size;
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
}`,o_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 color;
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
}`,h_=`uniform float rotation;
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
}`,u_=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:N0,alphahash_pars_fragment:D0,alphamap_fragment:U0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:k0,aomap_fragment:B0,aomap_pars_fragment:z0,batching_pars_vertex:H0,batching_vertex:G0,begin_vertex:V0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:K0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:J0,color_fragment:j0,color_pars_fragment:Q0,color_pars_vertex:eg,color_vertex:tg,common:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:ag,emissivemap_pars_fragment:og,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:fg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:wg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:xg,fog_pars_fragment:_g,gradientmap_pars_fragment:vg,lightmap_pars_fragment:yg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:bg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Rg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Pg,lights_fragment_maps:Lg,lights_fragment_end:Ng,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:kg,map_fragment:Bg,map_pars_fragment:zg,map_particle_fragment:Hg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Kg,morphtarget_vertex:$g,normal_fragment_begin:Zg,normal_fragment_maps:Jg,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:ex,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:rx,opaque_fragment:ax,packing:ox,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:hx,dithering_pars_fragment:ux,roughnessmap_fragment:fx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:xx,skinbase_vertex:_x,skinning_pars_vertex:vx,skinning_vertex:yx,skinnormal_vertex:Mx,specularmap_fragment:Sx,specularmap_pars_fragment:bx,tonemapping_fragment:wx,tonemapping_pars_fragment:Ex,transmission_fragment:Tx,transmission_pars_fragment:Ax,uv_pars_fragment:Rx,uv_pars_vertex:Cx,uv_vertex:Ix,worldpos_vertex:Px,background_vert:Lx,background_frag:Nx,backgroundCube_vert:Dx,backgroundCube_frag:Ux,cube_vert:Fx,cube_frag:Ox,depth_vert:kx,depth_frag:Bx,distance_vert:zx,distance_frag:Hx,equirect_vert:Gx,equirect_frag:Vx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:Kx,meshlambert_frag:$x,meshmatcap_vert:Zx,meshmatcap_frag:Jx,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:e_,meshphong_frag:t_,meshphysical_vert:n_,meshphysical_frag:i_,meshtoon_vert:s_,meshtoon_frag:r_,points_vert:a_,points_frag:o_,shadow_vert:l_,shadow_frag:c_,sprite_vert:h_,sprite_frag:u_},Fa=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new aa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qi(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:As});r.uniforms.tEquirect.value=t;let a=new pt(i,r),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=Xt),new gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},jl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gr(1,10,null),this._boxMesh=new pt(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Li||e.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=np(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(s,e,t){return new Fa(s,{minFilter:ri,generateMipmaps:e,type:Yn,colorSpace:Nt,depthBuffer:t})}function Sr(s,e,t){return new xt({name:s,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Ft,blending:As,depthTest:!1,depthWrite:!1})}function tp(s){return Sr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(s){return Sr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var f_=256,ip=256,d_=512,Jh=class{constructor(e){this._cubeMapGenerator=new jl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Na(6/r),16),f_),o=Math.min(2*a,ip),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ql(a,!1,!1),n.texture.minFilter=Xt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=p_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Li||e.mapping===Ji?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Na(i),ip),d_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function p_(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Fe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ci={basic:{uniforms:on([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:on([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:on([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:on([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:on([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:on([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:on([Fe.points,Fe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:on([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:on([Fe.common,Fe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:on([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:on([Fe.sprite,Fe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:on([Fe.common,Fe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:on([Fe.lights,Fe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ci.physical={uniforms:on([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Zl={r:0,b:0,g:0},m_=new it,bp=new st;bp.set(-1,0,0,0,1,0,0,0,1);function g_(s,e,t,n,i,r){let a=new ze(0),o=i===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,m=null;function y(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let g=b.mapping;(g===Li||g===Ji||g===ba||g===wa)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(w):b=e.get(b)}return b}function x(w){let b=w.background,g=d.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(w,g));let M=w.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==M){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new Jh(s)),g.renderTarget=m.fromTexture(b,M,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function p(w){let b=!1,g=y(w);g===null?E(a,o):g&&g.isColor&&(E(g,1),b=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(w,b){let g=y(b);g&&g.isCubeTexture?(l===void 0&&(l=new pt(new qi(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Ps(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m_.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bp),l.material.toneMapped=rt.getTransfer(g.colorSpace)!==vt,(h!==g||f!==g.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new pt(new gn(2,2),new xt({name:"BackgroundMaterial",uniforms:Ps(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=rt.getTransfer(g.colorSpace)!==vt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function E(w,b){w.getRGB(Zl,Xh(s)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,b,r)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,E(a,o)},render:p,addToRenderList:_,dispose:v}}function x_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(R,N,I,O,k){let $=!1,W=f(R,O,I,N);r!==W&&(r=W,l(r.object)),$=d(R,O,I,k),$&&m(R,O,I,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(R,N,I,O),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function f(R,N,I,O){let k=O.wireframe===!0,$=n[N.id];$===void 0&&($={},n[N.id]=$);let W=R.isInstancedMesh===!0?R.id:0,Y=$[W];Y===void 0&&(Y={},$[W]=Y);let q=Y[I.id];q===void 0&&(q={},Y[I.id]=q);let K=q[k];return K===void 0&&(K=u(c()),q[k]=K),K}function u(R){let N=[],I=[],O=[];for(let k=0;k<t;k++)N[k]=0,I[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:O,object:R,attributes:{},index:null}}function d(R,N,I,O){let k=r.attributes,$=N.attributes,W=0,Y=I.getAttributes();for(let q in Y)if(Y[q].location>=0){let me=k[q],ae=$[q];if(ae===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(ae=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(ae=R.instanceColor)),me===void 0||me.attribute!==ae||ae&&me.data!==ae.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function m(R,N,I,O){let k={},$=N.attributes,W=0,Y=I.getAttributes();for(let q in Y)if(Y[q].location>=0){let me=$[q];me===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(me=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(me=R.instanceColor));let ae={};ae.attribute=me,me&&me.data&&(ae.data=me.data),k[q]=ae,W++}r.attributes=k,r.attributesNum=W,r.index=O}function y(){let R=r.newAttributes;for(let N=0,I=R.length;N<I;N++)R[N]=0}function x(R){p(R,0)}function p(R,N){let I=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;I[R]=1,O[R]===0&&(s.enableVertexAttribArray(R),O[R]=1),k[R]!==N&&(s.vertexAttribDivisor(R,N),k[R]=N)}function _(){let R=r.newAttributes,N=r.enabledAttributes;for(let I=0,O=N.length;I<O;I++)N[I]!==R[I]&&(s.disableVertexAttribArray(I),N[I]=0)}function E(R,N,I,O,k,$,W){W===!0?s.vertexAttribIPointer(R,N,I,k,$):s.vertexAttribPointer(R,N,I,O,k,$)}function v(R,N,I,O){y();let k=O.attributes,$=I.getAttributes(),W=N.defaultAttributeValues;for(let Y in $){let q=$[Y];if(q.location>=0){let K=k[Y];if(K===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(K=R.instanceColor)),K!==void 0){let me=K.normalized,ae=K.itemSize,Te=e.get(K);if(Te===void 0)continue;let X=Te.buffer,ge=Te.type,xe=Te.bytesPerElement,ve=ge===s.INT||ge===s.UNSIGNED_INT||K.gpuType===ll;if(K.isInterleavedBufferAttribute){let he=K.data,we=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Ye=K.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let D=0;D<q.locationSize;D++)p(q.location+D,he.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let D=0;D<q.locationSize;D++)x(q.location+D);s.bindBuffer(s.ARRAY_BUFFER,X);for(let D=0;D<q.locationSize;D++)E(q.location+D,ae/q.locationSize,ge,me,we*xe,(Ye+ae/q.locationSize*D)*xe,ve)}else{if(K.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)p(q.location+he,K.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let he=0;he<q.locationSize;he++)x(q.location+he);s.bindBuffer(s.ARRAY_BUFFER,X);for(let he=0;he<q.locationSize;he++)E(q.location+he,ae/q.locationSize,ge,me,ae*xe,ae/q.locationSize*he*xe,ve)}}else if(W!==void 0){let me=W[Y];if(me!==void 0)switch(me.length){case 2:s.vertexAttrib2fv(q.location,me);break;case 3:s.vertexAttrib3fv(q.location,me);break;case 4:s.vertexAttrib4fv(q.location,me);break;default:s.vertexAttrib1fv(q.location,me)}}}}_()}function w(){L();for(let R in n){let N=n[R];for(let I in N){let O=N[I];for(let k in O){let $=O[k];for(let W in $)h($[W].object),delete $[W];delete O[k]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let N=n[R.id];for(let I in N){let O=N[I];for(let k in O){let $=O[k];for(let W in $)h($[W].object),delete $[W];delete O[k]}}delete n[R.id]}function g(R){for(let N in n){let I=n[N];for(let O in I){let k=I[O];if(k[R.id]===void 0)continue;let $=k[R.id];for(let W in $)h($[W].object),delete $[W];delete k[R.id]}}}function M(R){for(let N in n){let I=n[N],O=R.isInstancedMesh===!0?R.id:0,k=I[O];if(k!==void 0){for(let $ in k){let W=k[$];for(let Y in W)h(W[Y].object),delete W[Y];delete k[$]}delete I[O],Object.keys(I).length===0&&delete n[N]}}}function L(){T(),a=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:x,disableUnusedAttributes:_}}function __(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(g){return!(g!==Ln&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==_n&&g!==dn&&!M&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:v,maxSamples:w,samples:b}}function y_(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Vn,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,y=f.clipIntersection,x=f.clipShadows,p=s.get(f);if(!i||m===null||m.length===0||r&&!x)r?h(null):l();else{let _=r?0:n,E=_*4,v=p.clippingState||null;c.value=v,v=h(m,u,E,d);for(let w=0;w!==E;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let y=f!==null?f.length:0,x=null;if(y!==0){if(x=c.value,m!==!0||x===null){let p=d+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let E=0,v=d;E!==y;++E,v+=4)a.copy(f[E]).applyMatrix4(_,o),a.normal.toArray(x,v),x[v+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}var sp=256,M_=3,S_=20,wp=256,Ep=16,b_=3,w_=new G,E_=new ze,ec=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=w_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(E_));let x=new gr(n,i,h);return x.position.copy(o),x.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sp,Na(e))}_fromTexture(e,t){e.mapping===Li||e.mapping===Ji?this._setSize(e.image.length===0?sp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ql(e,!1,!1),n=Math.log2(e)-M_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ql(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=T_(),this._integrationMaterial=A_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ep);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-b_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(wp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=R_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function T_(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wp}u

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
	`)}function A_(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ep}},`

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
	`)}function R_(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S_}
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
	`)}function C_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ba||d===wa)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Fa(m.height);return y.fromEquirectangularTexture(s,u),e.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===ba||d===wa,y=d===Li||d===Ji;if(m||y){let x=t.get(u),p=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new ec(s)),x=m?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let _=u.image;return m&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new ec(s)),x=m?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function o(u,d){return d===ba?u.mapping=Li:d===wa&&(u.mapping=Ji),u}function c(u){let d=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function I_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Rn("WebGLRenderer: "+n+" extension not supported."),i}}}function P_(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,y){return i[y.id]!==void 0||(y.addEventListener("dispose",o),i[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let x in y)e.update(y[x],s.ARRAY_BUFFER)}function f(m){let y=m.index,x=m.attributes.position,p=0;if(x===void 0)return;let _=y!==null?y.count:x.count-1,E=x.count>=65535?ar:rr,v=new E(Math.ceil(_/3)*6,1),w=v.array;if(y!==null){let g=y.array;p=y.version;for(let M=0,L=0;M<_;M+=3){let T=g[M+0],R=g[M+1],N=g[M+2];w[L++]=T,w[L++]=R,w[L++]=R,w[L++]=N,w[L++]=N,w[L++]=T}}else{p=x.version;for(let g=0,M=0;g<_;g+=3){let L=g+0,T=g+1,R=g+2;w[M++]=L,w[M++]=T,w[M++]=T,w[M++]=R,w[M++]=R,w[M++]=L}}v.version=p;let b=r.get(m);b&&e.remove(b),r.set(m,v)}function u(m){let y=r.get(m);if(y){let x=m.index;x!==null&&y.version<x.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in i){let y=i[m].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function L_(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){s.drawElements(n,u,r,f*a),t.update(u,n,1)}function l(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let x=0;x<d;x++)y+=u[x];t.update(y,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function N_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function D_(s,e,t){let n=new WeakMap,i=new mt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let L=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),y===!0&&(E=3);let v=o.attributes.position.count*E,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*w*4*f),g=new Jr(b,v,w,f);g.type=dn,g.needsUpdate=!0;let M=E*4;for(let T=0;T<f;T++){let R=x[T],N=p[T],I=_[T],O=v*w*4*T;for(let k=0;k<R.count;k++){let $=k*M;d===!0&&(i.fromBufferAttribute(R,k),b[O+$+0]=i.x,b[O+$+1]=i.y,b[O+$+2]=i.z,b[O+$+3]=0),m===!0&&(i.fromBufferAttribute(N,k),b[O+$+4]=i.x,b[O+$+5]=i.y,b[O+$+6]=i.z,b[O+$+7]=0),y===!0&&(i.fromBufferAttribute(I,k),b[O+$+8]=i.x,b[O+$+9]=i.y,b[O+$+10]=i.z,b[O+$+11]=I.itemSize===4?i.w:1)}}u={count:f,texture:g,size:new je(v,w)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function U_(s,e,t,n,i){let r=new WeakMap;function a(l){let h=i.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var F_={[yh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function O_(s,e,t,n,i,r){let a=new un(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Mt;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));let f=new Yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pt(h,f),d=new Ts(-1,1,1,-1,0,1),m=null,y=null,x=!1,p,_=null,E=[],v=!1,w=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),c!==null&&c.setSize(b,g);for(let M=0;M<E.length;M++){let L=E[M];L.setSize&&L.setSize(b,g)}},this.setEffects=function(b){E=b,v=E.length>0&&E[0].isRenderPass===!0;let g=a.width,M=a.height;E.length>0&&o===null&&(o=new un(g,M,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),c=new un(g,M,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let L=i===!0&&E.some(T=>T.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new Ei(g,M),r===!0&&(l.format=ai,l.type=Is)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let T=0;T<E.length;T++){let R=E[T];R.setSize&&R.setSize(g,M),L&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(b,g){if(x||b.toneMapping===Pn&&E.length===0)return!1;if(_=g,g!==null){let M=g.width,L=g.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return v===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Pn,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=p,x=!0;let g=performance.now(),M=(g-w)/1e3;w=g;let L=a,T=o;for(let R=0;R<E.length;R++){let N=E[R];N.enabled!==!1&&(N.render(b,T,L,M),N.needsSwap!==!1&&(L=T,T=T===o?c:o))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,f.defines={},rt.getTransfer(m)===vt&&(f.defines.SRGB_TRANSFER="");let R=F_[y];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(_),b.render(u,d),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Tp=new jt,Ap=new Ei(1,1),Rp=new oa(1),Cp=new Jr,Ip=new Go,Pp=new aa,rp=[],ap=[],op=new Float32Array(16),lp=new Float32Array(9),cp=new Float32Array(4);function br(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=rp[i];if(r===void 0&&(r=new Float32Array(i),rp[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Yt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function nc(s,e){let t=ap[e];t===void 0&&(t=new Int32Array(e),ap[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function k_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function B_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2fv(this.addr,e),Yt(t,e)}}function z_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;s.uniform3fv(this.addr,e),Yt(t,e)}}function H_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4fv(this.addr,e),Yt(t,e)}}function G_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;cp.set(n),s.uniformMatrix2fv(this.addr,!1,cp),Yt(t,n)}}function V_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;lp.set(n),s.uniformMatrix3fv(this.addr,!1,lp),Yt(t,n)}}function W_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;op.set(n),s.uniformMatrix4fv(this.addr,!1,op),Yt(t,n)}}function X_(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function q_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2iv(this.addr,e),Yt(t,e)}}function Y_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3iv(this.addr,e),Yt(t,e)}}function K_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4iv(this.addr,e),Yt(t,e)}}function $_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Z_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2uiv(this.addr,e),Yt(t,e)}}function J_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3uiv(this.addr,e),Yt(t,e)}}function j_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4uiv(this.addr,e),Yt(t,e)}}function ic(s){return s.version===0&&(s.compareFunction=Bh,s.needsUpdate=!0),s}function Q_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ic(Ap):r=Tp,t.setTexture2D(e||r,i)}function ev(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ip,i)}function tv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ic(Rp):r=Pp,t.setTextureCube(e||r,i)}function nv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Cp,i)}function iv(s){switch(s){case 5126:return k_;case 35664:return B_;case 35665:return z_;case 35666:return H_;case 35674:return G_;case 35675:return V_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return K_;case 5125:return $_;case 36294:return Z_;case 36295:return J_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}function sv(s,e){s.uniform1fv(this.addr,e)}function rv(s,e){let t=br(e,this.size,2);s.uniform2fv(this.addr,t)}function av(s,e){let t=br(e,this.size,3);s.uniform3fv(this.addr,t)}function ov(s,e){let t=br(e,this.size,4);s.uniform4fv(this.addr,t)}function lv(s,e){let t=br(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function cv(s,e){let t=br(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function hv(s,e){let t=br(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function uv(s,e){s.uniform1iv(this.addr,e)}function fv(s,e){s.uniform2iv(this.addr,e)}function dv(s,e){s.uniform3iv(this.addr,e)}function pv(s,e){s.uniform4iv(this.addr,e)}function mv(s,e){s.uniform1uiv(this.addr,e)}function gv(s,e){s.uniform2uiv(this.addr,e)}function xv(s,e){s.uniform3uiv(this.addr,e)}function _v(s,e){s.uniform4uiv(this.addr,e)}function vv(s,e,t){let n=this.cache,i=e.length,r=nc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ic(Ap):a=Tp;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function yv(s,e,t){let n=this.cache,i=e.length,r=nc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ip,r[a])}function Mv(s,e,t){let n=this.cache,i=e.length,r=nc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ic(Rp):a=Pp;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Sv(s,e,t){let n=this.cache,i=e.length,r=nc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Cp,r[a])}function bv(s){switch(s){case 5126:return sv;case 35664:return rv;case 35665:return av;case 35666:return ov;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return fv;case 35668:case 35672:return dv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return Sv}}var jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iv(t.type)}},Qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bv(t.type)}},eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},$h=/(\w+)(\])?(\[|\.)?/g;function hp(s,e){s.seq.push(e),s.map[e.id]=e}function wv(s,e,t){let n=s.name,i=n.length;for($h.lastIndex=0;;){let r=$h.exec(n),a=$h.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){hp(t,l===void 0?new jh(o,s,e):new Qh(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new eu(o),hp(t,f)),t=f}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);wv(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function up(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ev=37297,Tv=0;function Av(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var fp=new st;function Rv(s){rt._getMatrix(fp,rt.workingColorSpace,s);let e=`mat3( ${fp.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(s)){case $r:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function dp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Av(s.getShaderSource(e),o)}else return r}function Cv(s,e){let t=Rv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iv={[yh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[bh]:"ACESFilmic",[Eh]:"AgX",[Th]:"Neutral",[wh]:"Custom"};function Pv(s,e){let t=Iv[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new G;function Lv(){rt.getLuminanceCoefficients(Jl);let s=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function Dv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Uv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ua(s){return s!==""}function pp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(s){return s.replace(Fv,Ov)}function Ov(s,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tu(t)}var kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(s){return s.replace(kv,Bv)}function Bv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function xp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var zv={[Sa]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function Hv(s){return zv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gv={[Ji]:"ENVMAP_MODE_REFRACTION"};function Vv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Gv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wv={[vh]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[Dd]:"ENVMAP_BLENDING_ADD"};function Xv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Wv[s.combine]||"ENVMAP_BLENDING_NONE"}function qv(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Hv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vv(t),f=Xv(t),u=Nv(t),d=Dv(r),m=i.createProgram(),y,x,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ua).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ua).join(`
`),x.length>0&&(x+=`
`)):(y=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),x=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?lt.tonemapping_pars_fragment:"",t.toneMapping!==Pn?Pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Cv("linearToOutputTexel",t.outputColorSpace),Lv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ua).join(`
`)),a=tu(a),a=pp(a,t),a=mp(a,t),o=tu(o),o=pp(o,t),o=mp(o,t),a=gp(a),o=gp(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=p+y+a,E=p+x+o,v=up(i,i.VERTEX_SHADER,_),w=up(i,i.FRAGMENT_SHADER,E);i.attachShader(m,v),i.attachShader(m,w),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function b(T){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(m)||"",N=i.getShaderInfoLog(v)||"",I=i.getShaderInfoLog(w)||"",O=R.trim(),k=N.trim(),$=I.trim(),W=!0,Y=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,v,w);else{let q=dp(i,v,"vertex"),K=dp(i,w,"fragment");tt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+q+`
`+K)}else O!==""?Ke("WebGLProgram: Program Info Log:",O):(k===""||$==="")&&(Y=!1);Y&&(T.diagnostics={runnable:W,programLog:O,vertexShader:{log:k,prefix:y},fragmentShader:{log:$,prefix:x}})}i.deleteShader(v),i.deleteShader(w),g=new Mr(i,m),M=Uv(i,m)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(m,Ev)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=w,this}var Yv=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iu(e),t.set(e,n)),n}},iu=class{constructor(e){this.id=Yv++,this.code=e,this.usedTimes=0}};function Kv(s){return s===ji||s===Ia||s===Pa}function $v(s,e,t,n,i,r){let a=new jr,o=new nu,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,M,L,T,R,N){let I=T.fog,O=R.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,W=e.get(g.envMap||k,$),Y=u[g.type],q=n.precision;g.precision!==null&&(q=n.getMaxPrecision(g.precision),q!==g.precision&&Ke("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,me=K!==void 0?K.length:0,ae=0;O.morphAttributes.position!==void 0&&(ae=1),O.morphAttributes.normal!==void 0&&(ae=2),O.morphAttributes.color!==void 0&&(ae=3);let Te,X,ge,xe;if(Y){let Ce=ci[Y];Te=Ce.vertexShader,X=Ce.fragmentShader}else{Te=g.vertexShader,X=g.fragmentShader;let Ce=o.getVertexShaderStage(g),$e=o.getFragmentShaderStage(g);o.update(g,Ce,$e),ge=Ce.id,xe=$e.id}let ve=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),we=R.isInstancedMesh===!0,Ye=R.isBatchedMesh===!0,D=!!g.map,Z=!!g.matcap,ee=!!W,_e=ee&&W.isPMREMTexture===!0,Le=!!g.aoMap,fe=!!g.lightMap,de=!!g.bumpMap&&g.wireframe===!1,Ue=!!g.normalMap,Ze=!!g.displacementMap,ke=!!g.emissiveMap,We=!!g.metalnessMap,He=!!g.roughnessMap,et=g.anisotropy>0,H=g.clearcoat>0,Ie=g.diffuseRoughness>0,re=g.dispersion>0,be=g.retroreflectivity>0,pe=g.iridescence>0,B=g.sheen>0,F=g.transmission>0,z=et&&!!g.anisotropyMap,A=H&&!!g.clearcoatMap,S=H&&!!g.clearcoatNormalMap,P=H&&!!g.clearcoatRoughnessMap,ie=Ie&&!!g.diffuseRoughnessMap,J=pe&&!!g.iridescenceMap,ye=pe&&!!g.iridescenceThicknessMap,Ee=B&&!!g.sheenColorMap,te=B&&!!g.sheenRoughnessMap,oe=!!g.specularMap,Re=!!g.specularColorMap,j=!!g.specularIntensityMap,U=F&&!!g.transmissionMap,Q=F&&!!g.thicknessMap,ue=!!g.gradientMap,Me=!!g.alphaMap,Se=g.alphaTest>0,Pe=!!g.alphaHash,Be=!!g.extensions,ce=Pn;g.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(ce=s.toneMapping);let qe=_e?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ae={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:Te,fragmentShader:X,defines:g.defines,customVertexShaderID:ge,customFragmentShaderID:xe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:Ye,batchingColor:Ye&&R._colorsTexture!==null,instancing:we,instancingColor:we&&R.instanceColor!==null,instancingMorph:we&&R.morphTexture!==null,outputColorSpace:ve===null?s.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:D,matcap:Z,envMap:ee,envMapMode:ee&&W.mapping,envMapPMREM:_e,envMapMaxLod:_e?qe.length-1:null,envMapSize:_e?qe[0].width:null,aoMap:Le,lightMap:fe,bumpMap:de,normalMap:Ue,displacementMap:Ze,emissiveMap:ke,normalMapObjectSpace:Ue&&g.normalMapType===zd,normalMapTangentSpace:Ue&&g.normalMapType===Yl,packedNormalMap:Ue&&g.normalMapType===Yl&&Kv(g.normalMap.format),metalnessMap:We,roughnessMap:He,anisotropy:et,anisotropyMap:z,clearcoat:H,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:P,diffuseRoughness:Ie,diffuseRoughnessMap:ie,dispersion:re,retroreflection:be,iridescence:pe,iridescenceMap:J,iridescenceThicknessMap:ye,sheen:B,sheenColorMap:Ee,sheenRoughnessMap:te,specularMap:oe,specularColorMap:Re,specularIntensityMap:j,transmission:F,transmissionMap:U,thicknessMap:Q,gradientMap:ue,opaque:g.transparent===!1&&g.blending===$i&&g.alphaToCoverage===!1,alphaMap:Me,alphaTest:Se,alphaHash:Pe,combine:g.combine,mapUv:D&&d(g.map.channel),aoMapUv:Le&&d(g.aoMap.channel),lightMapUv:fe&&d(g.lightMap.channel),bumpMapUv:de&&d(g.bumpMap.channel),normalMapUv:Ue&&d(g.normalMap.channel),displacementMapUv:Ze&&d(g.displacementMap.channel),emissiveMapUv:ke&&d(g.emissiveMap.channel),metalnessMapUv:We&&d(g.metalnessMap.channel),roughnessMapUv:He&&d(g.roughnessMap.channel),anisotropyMapUv:z&&d(g.anisotropyMap.channel),clearcoatMapUv:A&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:te&&d(g.sheenRoughnessMap.channel),specularMapUv:oe&&d(g.specularMap.channel),specularColorMapUv:Re&&d(g.specularColorMap.channel),specularIntensityMapUv:j&&d(g.specularIntensityMap.channel),transmissionMapUv:U&&d(g.transmissionMap.channel),thicknessMapUv:Q&&d(g.thicknessMap.channel),alphaMapUv:Me&&d(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ue||et),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!O.attributes.uv&&(D||Me),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&Ue===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:D&&g.map.isVideoTexture===!0&&rt.getTransfer(g.map.colorSpace)===vt,decodeVideoTextureEmissive:ke&&g.emissiveMap.isVideoTexture===!0&&rt.getTransfer(g.emissiveMap.colorSpace)===vt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===In,flipSided:g.side===Ft,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Be&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&g.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function y(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)M.push(L),M.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(x(M,g),p(M,g)),M.push(g.customProgramCacheKey),M.join()}function x(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let M=u[g.type],L;if(M){let T=ci[M];L=jd.clone(T.uniforms)}else L=g.uniforms;return L}function E(g,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new qv(s,M,g,i),l.push(L),h.set(M,L)),L}function v(g){if(--g.usedTimes===0){let M=l.indexOf(g);l[M]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:E,releaseProgram:v,releaseShaderCache:w,programs:l,dispose:b}}function Zv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Jv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function _p(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function vp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,y,x,p){let _=s[e];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:x,group:p},s[e]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=x,_.group=p),e++,_}function c(u,d,m,y,x,p,_){_.reversedDepth===!0&&(x=-x);let E=o(u,d,m,y,x,p);m.transmission>0?n.push(E):m.transparent===!0?i.push(E):t.push(E)}function l(u,d,m,y,x,p){let _=o(u,d,m,y,x,p);m.transmission>0?n.unshift(_):m.transparent===!0?i.unshift(_):t.unshift(_)}function h(u,d){t.length>1&&t.sort(u||Jv),n.length>1&&n.sort(d||_p),i.length>1&&i.sort(d||_p)}function f(){for(let u=e,d=s.length;u<d;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:f,sort:h}}function jv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new vp,s.set(n,[a])):i>=r.length?(a=new vp,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Qv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new ze};break;case"SpotLight":t={position:new G,direction:new G,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new G,halfWidth:new G,halfHeight:new G};break}return s[e.id]=t,t}}}function ey(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ty=0;function ny(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function iy(s){let e=new Qv,t=ey(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,r=new it,a=new it;function o(l){let h=0,f=0,u=0,d=0,m=0,y=0,x=0,p=0,_=0,E=0,v=0,w=0,b=0,g=0,M=0,L=0;l.sort(ny);for(let R=0,N=l.length;R<N;R++){let I=l[R],O=I.color,k=I.intensity,$=I.distance,W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ji?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*k,f+=O.g*k,u+=O.b*k;else if(I.isSunLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,K=t.get(I);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=W;let me=q.getViewportCount();for(let ae=0;ae<me;ae++)n.sunShadowMatrix[y+ae]=q.getMatrix(ae),n.sunShadowCascade[y+ae]=q._cascadeData[ae];y+=me,m++}n.sun[d]=Y,d++}else if(I.isDirectionalLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,K=t.get(I);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.directionalShadow[x]=K,n.directionalShadowMap[x]=W,n.directionalShadowMatrix[x]=I.shadow.matrix,w++}n.directional[x]=Y,x++}else if(I.isSpotLight){let Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(O).multiplyScalar(k),Y.distance=$,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[_]=Y;let q=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,q.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[_]=q.matrix,I.castShadow){let K=t.get(I);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=W,g++}_++}else if(I.isRectAreaLight){let Y=e.get(I);Y.color.copy(O).multiplyScalar(k),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=Y,E++}else if(I.isPointLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let q=I.shadow,K=t.get(I);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=I.shadow.matrix,b++}n.point[p]=Y,p++}else if(I.isHemisphereLight){let Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(k),Y.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[v]=Y,v++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==d||T.directionalLength!==x||T.pointLength!==p||T.spotLength!==_||T.rectAreaLength!==E||T.hemiLength!==v||T.numSunShadows!==m||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==g||T.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=x,n.spot.length=_,n.rectArea.length=E,n.point.length=p,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,T.sunLength=d,T.directionalLength=x,T.pointLength=p,T.spotLength=_,T.rectAreaLength=E,T.hemiLength=v,T.numSunShadows=m,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=g,T.numSpotMaps=M,n.version=ty++)}function c(l,h){let f=0,u=0,d=0,m=0,y=0,x=0,p=h.matrixWorldInverse;for(let _=0,E=l.length;_<E;_++){let v=l[_];if(v.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),f++}else if(v.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),u++}else if(v.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:n}}function yp(s){let e=new iy(s),t=[],n=[],i=[];function r(f){h.camera=f,t.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function sy(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new yp(s),e.set(i,[o])):r>=a.length?(o=new yp(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,oy=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ly=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Mp=new it,Da=new G,Zh=new G;function cy(s,e,t){let n=new Xi,i=new je,r=new je,a=new mt,o=new Ko,c=new $o,l={},h=t.maxTextureSize,f={[si]:Ft,[Ft]:si,[In]:In},u=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:ry,fragmentShader:ay}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Mt;m.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pt(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let p=this.type;this.render=function(b,g,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===_d&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sa);let L=s.getRenderTarget(),T=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(As),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=p!==this.type;I&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=b.length;O<k;O++){let $=b[O],W=$.shadow;if(W===void 0){Ke("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let Y=W.getFrameExtents();i.multiply(Y),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,W.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||I===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===xr){if($.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new un(i.x,i.y,{format:ji,type:Yn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new Ei(i.x,i.y,dn),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=ei,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Rt,W.map.depthTexture.magFilter=Rt}else $.isPointLight?(W.map=new Fa(i.x),W.map.depthTexture=new oa(i.x,qn)):(W.map=new un(i.x,i.y),W.map.depthTexture=new Ei(i.x,i.y,qn)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=ei,this.type===Sa?(W.map.depthTexture.compareFunction=q?kh:Oh,W.map.depthTexture.minFilter=Xt,W.map.depthTexture.magFilter=Xt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Rt,W.map.depthTexture.magFilter=Rt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==i.x||W.map.height!==i.y)&&W.map.setSize(i.x,i.y);let K=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,M);let me=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let ae=0;ae<K;ae++){let Te=W.getCamera(ae);if($.isPointLight){let X=W.camera,ge=W.matrix,xe=$.distance||X.far;xe!==X.far&&(X.far=xe,X.updateProjectionMatrix()),Da.setFromMatrixPosition($.matrixWorld),X.position.copy(Da),Zh.copy(X.position),Zh.add(oy[ae]),X.up.copy(ly[ae]),X.lookAt(Zh),X.updateMatrixWorld(),ge.makeTranslation(-Da.x,-Da.y,-Da.z),Mp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Mp,X.coordinateSystem,X.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,ae),s.clear();else{ae===0&&(s.setRenderTarget(W.map),s.clear());let X=W.getViewport(ae);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),N.viewport(a)}n=W.getFrustum(ae),v(g,M,Te,$,me,this.type)}W.isPointLightShadow!==!0&&this.type===xr&&_(W,M),W.needsUpdate=!1}p=this.type,x.needsUpdate=!1,s.setRenderTarget(L,T,R)};function _(b,g){let M=e.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new un(i.x,i.y,{format:ji,type:Yn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(g,null,M,u,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(g,null,M,d,y,null)}function E(b,g,M,L){let T=null,R=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)T=R;else if(T=M.isPointLight===!0?c:o,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=T.uuid,I=g.uuid,O=l[N];O===void 0&&(O={},l[N]=O);let k=O[I];k===void 0&&(k=T.clone(),O[I]=k,g.addEventListener("dispose",w)),T=k}if(T.visible=g.visible,T.wireframe=g.wireframe,L===xr?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:f[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=s.properties.get(T);N.light=M}return T}function v(b,g,M,L,T,R){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===xr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let O=e.update(b),k=b.material;if(Array.isArray(k)){let $=O.groups;for(let W=0,Y=$.length;W<Y;W++){let q=$[W],K=k[q.materialIndex];if(K&&K.visible){let me=E(b,K,L,R);b.onBeforeShadow(s,b,g,M,O,me,q),s.renderBufferDirect(M,null,O,me,b,q),b.onAfterShadow(s,b,g,M,O,me,q)}}}else if(k.visible){let $=E(b,k,L,R);b.onBeforeShadow(s,b,g,M,O,$,null),s.renderBufferDirect(M,null,O,$,b,null),b.onAfterShadow(s,b,g,M,O,$,null)}}let I=b.children;for(let O=0,k=I.length;O<k;O++)v(I[O],g,M,L,T,R)}function w(b){b.target.removeEventListener("dispose",w);for(let M in l){let L=l[M],T=b.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function hy(s,e){function t(){let U=!1,Q=new mt,ue=null,Me=new mt(0,0,0,0);return{setMask:function(Se){ue!==Se&&!U&&(s.colorMask(Se,Se,Se,Se),ue=Se)},setLocked:function(Se){U=Se},setClear:function(Se,Pe,Be,ce,qe){qe===!0&&(Se*=ce,Pe*=ce,Be*=ce),Q.set(Se,Pe,Be,ce),Me.equals(Q)===!1&&(s.clearColor(Se,Pe,Be,ce),Me.copy(Q))},reset:function(){U=!1,ue=null,Me.set(-1,0,0,0)}}}function n(){let U=!1,Q=!1,ue=null,Me=null,Se=null;return{setReversed:function(Pe){if(Q!==Pe){let Be=e.get("EXT_clip_control");Pe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Q=Pe;let ce=Se;Se=null,this.setClear(ce)}},getReversed:function(){return Q},setTest:function(Pe){Pe?he(s.DEPTH_TEST):we(s.DEPTH_TEST)},setMask:function(Pe){ue!==Pe&&!U&&(s.depthMask(Pe),ue=Pe)},setFunc:function(Pe){if(Q&&(Pe=Zd[Pe]),Me!==Pe){switch(Pe){case No:s.depthFunc(s.NEVER);break;case Do:s.depthFunc(s.ALWAYS);break;case Uo:s.depthFunc(s.LESS);break;case js:s.depthFunc(s.LEQUAL);break;case Fo:s.depthFunc(s.EQUAL);break;case Oo:s.depthFunc(s.GEQUAL);break;case ko:s.depthFunc(s.GREATER);break;case Bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=Pe}},setLocked:function(Pe){U=Pe},setClear:function(Pe){Se!==Pe&&(Se=Pe,Q&&(Pe=1-Pe),s.clearDepth(Pe))},reset:function(){U=!1,ue=null,Me=null,Se=null,Q=!1}}}function i(){let U=!1,Q=null,ue=null,Me=null,Se=null,Pe=null,Be=null,ce=null,qe=null;return{setTest:function(Ae){U||(Ae?he(s.STENCIL_TEST):we(s.STENCIL_TEST))},setMask:function(Ae){Q!==Ae&&!U&&(s.stencilMask(Ae),Q=Ae)},setFunc:function(Ae,Ce,$e){(ue!==Ae||Me!==Ce||Se!==$e)&&(s.stencilFunc(Ae,Ce,$e),ue=Ae,Me=Ce,Se=$e)},setOp:function(Ae,Ce,$e){(Pe!==Ae||Be!==Ce||ce!==$e)&&(s.stencilOp(Ae,Ce,$e),Pe=Ae,Be=Ce,ce=$e)},setLocked:function(Ae){U=Ae},setClear:function(Ae){qe!==Ae&&(s.clearStencil(Ae),qe=Ae)},reset:function(){U=!1,Q=null,ue=null,Me=null,Se=null,Pe=null,Be=null,ce=null,qe=null}}}let r=new t,a=new n,o=new i,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],y=null,x=!1,p=null,_=null,E=null,v=null,w=null,b=null,g=null,M=new ze(0,0,0),L=0,T=!1,R=null,N=null,I=null,O=null,k=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Y=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=Y>=2);let K=null,me={},ae=s.getParameter(s.SCISSOR_BOX),Te=s.getParameter(s.VIEWPORT),X=new mt().fromArray(ae),ge=new mt().fromArray(Te);function xe(U,Q,ue,Me){let Se=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(U,Pe),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Be=0;Be<ue;Be++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,Me,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(Q+Be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return Pe}let ve={};ve[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(s.DEPTH_TEST),a.setFunc(js),Ue(!1),Ze(mh),he(s.CULL_FACE),fe(As);function he(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function we(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ye(U,Q){return U===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===Q&&u[s.READ_FRAMEBUFFER]===Q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Q),u[s.DRAW_FRAMEBUFFER]=Q,u[s.READ_FRAMEBUFFER]=Q,!0):u[U]===Q?!1:(s.bindFramebuffer(U,Q),u[U]=Q,!0)}function D(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),u[U]||null}function Z(U,Q){let ue=m,Me=!1;if(U){ue=d.get(Q),ue===void 0&&(ue=[],d.set(Q,ue));let Se=U.textures;if(ue.length!==Se.length||ue[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,Be=Se.length;Pe<Be;Pe++)ue[Pe]=s.COLOR_ATTACHMENT0+Pe;ue.length=Se.length,Me=!0}}else ue[0]!==s.BACK&&(ue[0]=s.BACK,Me=!0);Me&&s.drawBuffers(ue)}function ee(U){return y!==U?(s.useProgram(U),y=U,!0):!1}let _e={[Rs]:s.FUNC_ADD,[vd]:s.FUNC_SUBTRACT,[yd]:s.FUNC_REVERSE_SUBTRACT};_e[Md]=s.MIN,_e[Sd]=s.MAX;let Le={[rl]:s.ZERO,[Cs]:s.ONE,[al]:s.SRC_COLOR,[_h]:s.SRC_ALPHA,[Rd]:s.SRC_ALPHA_SATURATE,[Td]:s.DST_COLOR,[wd]:s.DST_ALPHA,[bd]:s.ONE_MINUS_SRC_COLOR,[Zi]:s.ONE_MINUS_SRC_ALPHA,[Ad]:s.ONE_MINUS_DST_COLOR,[Ed]:s.ONE_MINUS_DST_ALPHA,[Cd]:s.CONSTANT_COLOR,[Id]:s.ONE_MINUS_CONSTANT_COLOR,[Pd]:s.CONSTANT_ALPHA,[Ld]:s.ONE_MINUS_CONSTANT_ALPHA};function fe(U,Q,ue,Me,Se,Pe,Be,ce,qe,Ae){if(U===As){x===!0&&(we(s.BLEND),x=!1);return}if(x===!1&&(he(s.BLEND),x=!0),U!==Pi){if(U!==p||Ae!==T){if((_!==Rs||w!==Rs)&&(s.blendEquation(s.FUNC_ADD),_=Rs,w=Rs),Ae)switch(U){case $i:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xn:s.blendFunc(s.ONE,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:tt("WebGLState: Invalid blending: ",U);break}else switch(U){case $i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gh:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",U);break}E=null,v=null,b=null,g=null,M.set(0,0,0),L=0,p=U,T=Ae}return}Se=Se||Q,Pe=Pe||ue,Be=Be||Me,(Q!==_||Se!==w)&&(s.blendEquationSeparate(_e[Q],_e[Se]),_=Q,w=Se),(ue!==E||Me!==v||Pe!==b||Be!==g)&&(s.blendFuncSeparate(Le[ue],Le[Me],Le[Pe],Le[Be]),E=ue,v=Me,b=Pe,g=Be),(ce.equals(M)===!1||qe!==L)&&(s.blendColor(ce.r,ce.g,ce.b,qe),M.copy(ce),L=qe),p=U,T=!1}function de(U,Q){U.side===In?we(s.CULL_FACE):he(s.CULL_FACE);let ue=U.side===Ft;Q&&(ue=!ue),Ue(ue),U.blending===$i&&U.transparent===!1?fe(As):fe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Me=U.stencilWrite;o.setTest(Me),Me&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),We(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):we(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(U){R!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),R=U)}function Ze(U){U!==gd?(he(s.CULL_FACE),U!==N&&(U===mh?s.cullFace(s.BACK):U===xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):we(s.CULL_FACE),N=U}function ke(U){U!==I&&(W&&s.lineWidth(U),I=U)}function We(U,Q,ue){U?(he(s.POLYGON_OFFSET_FILL),(O!==Q||k!==ue)&&(O=Q,k=ue,a.getReversed()&&(Q=-Q,ue=-ue),s.polygonOffset(Q,ue))):we(s.POLYGON_OFFSET_FILL)}function He(U){U?he(s.SCISSOR_TEST):we(s.SCISSOR_TEST)}function et(U){U===void 0&&(U=s.TEXTURE0+$-1),K!==U&&(s.activeTexture(U),K=U)}function H(U,Q,ue){ue===void 0&&(K===null?ue=s.TEXTURE0+$-1:ue=K);let Me=me[ue];Me===void 0&&(Me={type:void 0,texture:void 0},me[ue]=Me),(Me.type!==U||Me.texture!==Q)&&(K!==ue&&(s.activeTexture(ue),K=ue),s.bindTexture(U,Q||ve[U]),Me.type=U,Me.texture=Q)}function Ie(){let U=me[K];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function re(){try{s.compressedTexImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function be(){try{s.compressedTexImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function pe(){try{s.texSubImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function B(){try{s.texSubImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function F(){try{s.compressedTexSubImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function z(){try{s.compressedTexSubImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function A(){try{s.texStorage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function S(){try{s.texStorage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function P(){try{s.texImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function ie(){try{s.texImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function J(U){return f[U]!==void 0?f[U]:s.getParameter(U)}function ye(U,Q){f[U]!==Q&&(s.pixelStorei(U,Q),f[U]=Q)}function Ee(U){X.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function te(U){ge.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ge.copy(U))}function oe(U,Q){let ue=l.get(Q);ue===void 0&&(ue=new WeakMap,l.set(Q,ue));let Me=ue.get(U);Me===void 0&&(Me=s.getUniformBlockIndex(Q,U.name),s.uniformBlockBinding(Q,Me,Me),ue.set(U,Me))}function Re(U,Q,ue){let Se=l.get(Q).get(U);c[Se]!==ue&&(s.bindBufferBase(s.UNIFORM_BUFFER,Se,ue),c[Se]=ue)}function j(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,me={},u={},c={},d=new WeakMap,m=[],y=null,x=!1,p=null,_=null,E=null,v=null,w=null,b=null,g=null,M=new ze(0,0,0),L=0,T=!1,R=null,N=null,I=null,O=null,k=null,X.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:we,bindFramebuffer:Ye,getBoundFramebuffer:D,drawBuffers:Z,useProgram:ee,setBlending:fe,setMaterial:de,setFlipSided:Ue,setCullFace:Ze,setLineWidth:ke,setPolygonOffset:We,setScissorTest:He,activeTexture:et,bindTexture:H,unbindTexture:Ie,compressedTexImage2D:re,compressedTexImage3D:be,texImage2D:P,texImage3D:ie,pixelStorei:ye,getParameter:J,updateUBOMapping:oe,uniformBlockBinding:Re,texStorage2D:A,texStorage3D:S,texSubImage2D:pe,texSubImage3D:B,compressedTexSubImage2D:F,compressedTexSubImage3D:z,scissor:Ee,viewport:te,reset:j}}function uy(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new je,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,y=new FinalizationRegistry(A=>m.delete(A)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return x?new OffscreenCanvas(A,S):tr("canvas")}function _(A,S,P){let ie=1,J=z(A);if((J.width>P||J.height>P)&&(ie=P/Math.max(J.width,J.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ye=Math.floor(ie*J.width),Ee=Math.floor(ie*J.height);u===void 0&&(u=p(ye,Ee));let te=S?p(ye,Ee):u;return te.width=ye,te.height=Ee,te.getContext("2d").drawImage(A,0,0,ye,Ee),Ke("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ye+"x"+Ee+")."),te}else return"data"in A&&Ke("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function E(A){return A.type===dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function v(A){s.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,S,P,ie,J,ye=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Ee;ie&&(Ee=e.get("EXT_texture_norm16"),Ee||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=S;if(S===s.RED&&(P===s.FLOAT&&(te=s.R32F),P===s.HALF_FLOAT&&(te=s.R16F),P===s.UNSIGNED_BYTE&&(te=s.R8),P===s.UNSIGNED_SHORT&&Ee&&(te=Ee.R16_EXT),P===s.SHORT&&Ee&&(te=Ee.R16_SNORM_EXT)),S===s.RED_INTEGER&&(P===s.UNSIGNED_BYTE&&(te=s.R8UI),P===s.UNSIGNED_SHORT&&(te=s.R16UI),P===s.UNSIGNED_INT&&(te=s.R32UI),P===s.BYTE&&(te=s.R8I),P===s.SHORT&&(te=s.R16I),P===s.INT&&(te=s.R32I)),S===s.RG&&(P===s.FLOAT&&(te=s.RG32F),P===s.HALF_FLOAT&&(te=s.RG16F),P===s.UNSIGNED_BYTE&&(te=s.RG8),P===s.UNSIGNED_SHORT&&Ee&&(te=Ee.RG16_EXT),P===s.SHORT&&Ee&&(te=Ee.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(P===s.UNSIGNED_BYTE&&(te=s.RG8UI),P===s.UNSIGNED_SHORT&&(te=s.RG16UI),P===s.UNSIGNED_INT&&(te=s.RG32UI),P===s.BYTE&&(te=s.RG8I),P===s.SHORT&&(te=s.RG16I),P===s.INT&&(te=s.RG32I)),S===s.RGB_INTEGER&&(P===s.UNSIGNED_BYTE&&(te=s.RGB8UI),P===s.UNSIGNED_SHORT&&(te=s.RGB16UI),P===s.UNSIGNED_INT&&(te=s.RGB32UI),P===s.BYTE&&(te=s.RGB8I),P===s.SHORT&&(te=s.RGB16I),P===s.INT&&(te=s.RGB32I)),S===s.RGBA_INTEGER&&(P===s.UNSIGNED_BYTE&&(te=s.RGBA8UI),P===s.UNSIGNED_SHORT&&(te=s.RGBA16UI),P===s.UNSIGNED_INT&&(te=s.RGBA32UI),P===s.BYTE&&(te=s.RGBA8I),P===s.SHORT&&(te=s.RGBA16I),P===s.INT&&(te=s.RGBA32I)),S===s.RGB&&(P===s.UNSIGNED_SHORT&&Ee&&(te=Ee.RGB16_EXT),P===s.SHORT&&Ee&&(te=Ee.RGB16_SNORM_EXT),P===s.UNSIGNED_INT_5_9_9_9_REV&&(te=s.RGB9_E5),P===s.UNSIGNED_INT_10F_11F_11F_REV&&(te=s.R11F_G11F_B10F)),S===s.RGBA){let oe=ye?$r:rt.getTransfer(J);P===s.FLOAT&&(te=s.RGBA32F),P===s.HALF_FLOAT&&(te=s.RGBA16F),P===s.UNSIGNED_BYTE&&(te=oe===vt?s.SRGB8_ALPHA8:s.RGBA8),P===s.UNSIGNED_SHORT&&Ee&&(te=Ee.RGBA16_EXT),P===s.SHORT&&Ee&&(te=Ee.RGBA16_SNORM_EXT),P===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),P===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function g(A,S){let P;return A?S===null||S===qn||S===Is?P=s.DEPTH24_STENCIL8:S===dn?P=s.DEPTH32F_STENCIL8:S===vr&&(P=s.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===qn||S===Is?P=s.DEPTH_COMPONENT24:S===dn?P=s.DEPTH_COMPONENT32F:S===vr&&(P=s.DEPTH_COMPONENT16),P}function M(A,S){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Rt&&A.minFilter!==Xt?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function L(A){let S=new WeakRef(A);n.get(A).__ref=S,m.add(S),y.register(A,S,S)}function T(A){let S=n.get(A).__ref;S!==void 0&&(m.delete(S),y.unregister(S))}function R(A){I(A.target)}function N(A){O(A.target)}function I(A){A.removeEventListener("dispose",R),T(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function O(A){A.removeEventListener("dispose",N),T(A),Y(A)}function k(){for(let A of m){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):I(S))}m.clear(),f.clear()}function $(A){let S=n.get(A);if(S.__webglInit===void 0)return;let P=A.source,ie=d.get(P);if(ie){let J=ie[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&W(A),Object.keys(ie).length===0&&d.delete(P)}n.remove(A)}function W(A){let S=n.get(A);s.deleteTexture(S.__webglTexture);let P=A.source,ie=d.get(P);delete ie[S.__cacheKey],a.memory.textures--}function Y(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let P=A.depthTexture;if(P&&P.renderTarget===A&&I(P),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let ye=0;ye<S.__webglFramebuffer[J].length;ye++)s.deleteFramebuffer(S.__webglFramebuffer[J][ye]);else s.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)s.deleteFramebuffer(S.__webglFramebuffer[J]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ie=A.textures;for(let J=0,ye=ie.length;J<ye;J++){let Ee=n.get(ie[J]);Ee.__webglTexture&&(s.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(ie[J])}n.remove(A)}let q=0;function K(){q=0}function me(){return q}function ae(A){q=A}function Te(){let A=q;return A>=i.maxTextures&&Ke("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,A}function X(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function ge(A,S){let P=n.get(A);if(A.isVideoTexture&&B(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&P.__version!==A.version){let ie=A.image;if(ie===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(P,A,S);return}}else A.isExternalTexture&&(P.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,P.__webglTexture,s.TEXTURE0+S)}function xe(A,S){let P=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&P.__version!==A.version){fe(P,A,S);return}else A.isExternalTexture&&(P.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,P.__webglTexture,s.TEXTURE0+S)}function ve(A,S){let P=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&P.__version!==A.version){fe(P,A,S);return}t.bindTexture(s.TEXTURE_3D,P.__webglTexture,s.TEXTURE0+S)}function he(A,S){let P=n.get(A);if(A.version>0&&P.__version!==A.version){de(P,A,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+S)}let we={[Wi]:s.REPEAT,[Tn]:s.CLAMP_TO_EDGE,[Qs]:s.MIRRORED_REPEAT},Ye={[Rt]:s.NEAREST,[_r]:s.NEAREST_MIPMAP_NEAREST,[Ea]:s.NEAREST_MIPMAP_LINEAR,[Xt]:s.LINEAR,[ol]:s.LINEAR_MIPMAP_NEAREST,[ri]:s.LINEAR_MIPMAP_LINEAR},D={[Gd]:s.NEVER,[Bh]:s.ALWAYS,[Vd]:s.LESS,[Oh]:s.LEQUAL,[Wd]:s.EQUAL,[kh]:s.GEQUAL,[Xd]:s.GREATER,[qd]:s.NOTEQUAL};function Z(A,S){let P=S.magFilter,ie=S.minFilter;if(S.type===dn&&S.format!==ei&&S.format!==ai&&e.has("OES_texture_float_linear")===!1&&((P!==Rt||ie!==Rt&&ie!==_r)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=Rt,ie=ie!==Rt&&ie!==Xt&&S.mipmaps.length>0?_r:Rt),s.texParameteri(A,s.TEXTURE_WRAP_S,we[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,we[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,we[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Ye[P]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Ye[ie]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,D[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Rt||S.minFilter!==Ea&&S.minFilter!==ri||S.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ee(A,S){let P=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",R),L(S));let ie=S.source,J=d.get(ie);J===void 0&&(J={},d.set(ie,J));let ye=X(S);if(ye!==A.__cacheKey){J[ye]===void 0&&(J[ye]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,P=!0),J[ye].usedTimes++;let Ee=J[A.__cacheKey];Ee!==void 0&&(J[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&W(S)),A.__cacheKey=ye,A.__webglTexture=J[ye].texture}return P}function _e(A,S,P){return Math.floor(Math.floor(A/P)/S)}function Le(A,S,P,ie){let ye=A.updateRanges;if(ye.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,P,ie,S.data);else{ye.sort((j,U)=>j.start-U.start);let Ee=0;for(let j=1;j<ye.length;j++){let U=ye[Ee],Q=ye[j],ue=U.start+U.count,Me=_e(Q.start,S.width,4),Se=_e(U.start,S.width,4);Q.start<=ue+1&&Me===Se&&_e(Q.start+Q.count-1,S.width,4)===Me?U.count=Math.max(U.count,Q.start+Q.count-U.start):(++Ee,ye[Ee]=Q)}ye.length=Ee+1;let te=t.getParameter(s.UNPACK_ROW_LENGTH),oe=t.getParameter(s.UNPACK_SKIP_PIXELS),Re=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let j=0,U=ye.length;j<U;j++){let Q=ye[j],ue=Math.floor(Q.start/4),Me=Math.ceil(Q.count/4),Se=ue%S.width,Pe=Math.floor(ue/S.width),Be=Me,ce=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(s.TEXTURE_2D,0,Se,Pe,Be,ce,P,ie,S.data)}A.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,te),t.pixelStorei(s.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Re)}}function fe(A,S,P){let ie=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=s.TEXTURE_3D);let J=ee(A,S),ye=S.source;t.bindTexture(ie,A.__webglTexture,s.TEXTURE0+P);let Ee=n.get(ye);if(ye.version!==Ee.__version||J===!0){if(t.activeTexture(s.TEXTURE0+P),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ce=rt.getPrimaries(rt.workingColorSpace),qe=S.colorSpace===Kn?null:rt.getPrimaries(S.colorSpace),Ae=S.colorSpace===Kn||ce===qe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let oe=_(S.image,!1,i.maxTextureSize);oe=F(S,oe);let Re=r.convert(S.format,S.colorSpace),j=r.convert(S.type),U=b(S.internalFormat,Re,j,S.normalized,S.colorSpace,S.isVideoTexture);Z(ie,S);let Q,ue=S.mipmaps,Me=S.isVideoTexture!==!0,Se=Ee.__version===void 0||J===!0,Pe=ye.dataReady,Be=M(S,oe);if(S.isDepthTexture)U=g(S.format===ai,S.type),Se&&(Me?t.texStorage2D(s.TEXTURE_2D,1,U,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,U,oe.width,oe.height,0,Re,j,null));else if(S.isDataTexture)if(ue.length>0){Me&&Se&&t.texStorage2D(s.TEXTURE_2D,Be,U,ue[0].width,ue[0].height);for(let ce=0,qe=ue.length;ce<qe;ce++)Q=ue[ce],Me?Pe&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Q.width,Q.height,Re,j,Q.data):t.texImage2D(s.TEXTURE_2D,ce,U,Q.width,Q.height,0,Re,j,Q.data);S.generateMipmaps=!1}else Me?(Se&&t.texStorage2D(s.TEXTURE_2D,Be,U,oe.width,oe.height),Pe&&Le(S,oe,Re,j)):t.texImage2D(s.TEXTURE_2D,0,U,oe.width,oe.height,0,Re,j,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Me&&Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Be,U,ue[0].width,ue[0].height,oe.depth);for(let ce=0,qe=ue.length;ce<qe;ce++)if(Q=ue[ce],S.format!==Ln)if(Re!==null)if(Me){if(Pe)if(S.layerUpdates.size>0){let Ae=Kh(Q.width,Q.height,S.format,S.type);for(let Ce of S.layerUpdates){let $e=Q.data.subarray(Ce*Ae/Q.data.BYTES_PER_ELEMENT,(Ce+1)*Ae/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,Ce,Q.width,Q.height,1,Re,$e)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,oe.depth,Re,Q.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,U,Q.width,Q.height,oe.depth,0,Q.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Pe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,oe.depth,Re,j,Q.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,U,Q.width,Q.height,oe.depth,0,Re,j,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Me&&Se&&t.texStorage2D(s.TEXTURE_2D,Be,U,ue[0].width,ue[0].height);for(let ce=0,qe=ue.length;ce<qe;ce++)Q=ue[ce],S.format!==Ln?Re!==null?Me?Pe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,Q.width,Q.height,Re,Q.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,U,Q.width,Q.height,0,Q.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Pe&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Q.width,Q.height,Re,j,Q.data):t.texImage2D(s.TEXTURE_2D,ce,U,Q.width,Q.height,0,Re,j,Q.data)}else if(S.isDataArrayTexture)if(Me){if(Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Be,U,oe.width,oe.height,oe.depth),Pe)if(S.layerUpdates.size>0){let ce=Kh(oe.width,oe.height,S.format,S.type);for(let qe of S.layerUpdates){let Ae=oe.data.subarray(qe*ce/oe.data.BYTES_PER_ELEMENT,(qe+1)*ce/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,qe,oe.width,oe.height,1,Re,j,Ae)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Re,j,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,U,oe.width,oe.height,oe.depth,0,Re,j,oe.data);else if(S.isData3DTexture)Me?(Se&&t.texStorage3D(s.TEXTURE_3D,Be,U,oe.width,oe.height,oe.depth),Pe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Re,j,oe.data)):t.texImage3D(s.TEXTURE_3D,0,U,oe.width,oe.height,oe.depth,0,Re,j,oe.data);else if(S.isFramebufferTexture){if(Se)if(Me)t.texStorage2D(s.TEXTURE_2D,Be,U,oe.width,oe.height);else{let ce=oe.width,qe=oe.height;for(let Ae=0;Ae<Be;Ae++)t.texImage2D(s.TEXTURE_2D,Ae,U,ce,qe,0,Re,j,null),ce>>=1,qe>>=1}}else if(S.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ce=s.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==ce){ce.appendChild(oe),f.add(S),ce.onpaint=$e=>{let bt=$e.changedElements;for(let tn of f)bt.includes(tn.image)&&(tn.needsUpdate=!0)},ce.requestPaint();return}let qe;try{qe=ce.getElementImageDefaultSize(oe)}catch($e){if($e.name!=="InvalidStateError")throw $e;ce.requestPaint();return}let Ae=Math.ceil(qe.width),Ce=Math.ceil(qe.height);if(Ae===0||Ce===0)return;(Se||A.__width!==Ae||A.__height!==Ce)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ae,Ce,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Ae,A.__height=Ce),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,oe,{width:Ae,height:Ce}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ue.length>0){if(Me&&Se){let ce=z(ue[0]);t.texStorage2D(s.TEXTURE_2D,Be,U,ce.width,ce.height)}for(let ce=0,qe=ue.length;ce<qe;ce++)Q=ue[ce],Me?Pe&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Re,j,Q):t.texImage2D(s.TEXTURE_2D,ce,U,Re,j,Q);S.generateMipmaps=!1}else if(Me){if(Se){let ce=z(oe);t.texStorage2D(s.TEXTURE_2D,Be,U,ce.width,ce.height)}Pe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re,j,oe)}else t.texImage2D(s.TEXTURE_2D,0,U,Re,j,oe);E(S)&&S.mipmapsAutoUpdate===!0&&v(ie),Ee.__version=ye.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function de(A,S,P){if(S.image.length!==6)return;let ie=ee(A,S),J=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+P);let ye=n.get(J);if(J.version!==ye.__version||ie===!0){t.activeTexture(s.TEXTURE0+P);let Ee=rt.getPrimaries(rt.workingColorSpace),te=S.colorSpace===Kn?null:rt.getPrimaries(S.colorSpace),oe=S.colorSpace===Kn||Ee===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Re=S.isCompressedTexture||S.image[0].isCompressedTexture,j=S.image[0]&&S.image[0].isDataTexture,U=[];for(let Ce=0;Ce<6;Ce++)!Re&&!j?U[Ce]=_(S.image[Ce],!0,i.maxCubemapSize):U[Ce]=j?S.image[Ce].image:S.image[Ce],U[Ce]=F(S,U[Ce]);let Q=U[0],ue=r.convert(S.format,S.colorSpace),Me=r.convert(S.type),Se=b(S.internalFormat,ue,Me,S.normalized,S.colorSpace),Pe=S.isVideoTexture!==!0,Be=ye.__version===void 0||ie===!0,ce=J.dataReady,qe=M(S,Q);Z(s.TEXTURE_CUBE_MAP,S);let Ae;if(S.isDepthTexture){if(Se=g(S.format===ai,S.type),Be)if(Pe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Se,Q.width,Q.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Se,Q.width,Q.height,0,ue,Me,null)}else if(Re){Pe&&Be&&t.texStorage2D(s.TEXTURE_CUBE_MAP,qe,Se,Q.width,Q.height);for(let Ce=0;Ce<6;Ce++){Ae=U[Ce].mipmaps;for(let $e=0;$e<Ae.length;$e++){let bt=Ae[$e];S.format!==Ln?ue!==null?Pe?ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e,0,0,bt.width,bt.height,ue,bt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e,Se,bt.width,bt.height,0,bt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e,0,0,bt.width,bt.height,ue,Me,bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e,Se,bt.width,bt.height,0,ue,Me,bt.data)}}}else{if(Ae=S.mipmaps,Pe&&Be){Ae.length>0&&qe++;let Ce=z(U[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,qe,Se,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(j){Pe?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,U[Ce].width,U[Ce].height,ue,Me,U[Ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Se,U[Ce].width,U[Ce].height,0,ue,Me,U[Ce].data);for(let $e=0;$e<Ae.length;$e++){let tn=Ae[$e].image[Ce].image;Pe?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e+1,0,0,tn.width,tn.height,ue,Me,tn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e+1,Se,tn.width,tn.height,0,ue,Me,tn.data)}}else{Pe?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ue,Me,U[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Se,ue,Me,U[Ce]);for(let $e=0;$e<Ae.length;$e++){let bt=Ae[$e];Pe?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e+1,0,0,ue,Me,bt.image[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e+1,Se,ue,Me,bt.image[Ce])}}}E(S)&&S.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ye.__version=J.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ue(A,S,P,ie,J,ye){let Ee=r.convert(P.format,P.colorSpace),te=r.convert(P.type),oe=b(P.internalFormat,Ee,te,P.normalized,P.colorSpace),Re=n.get(S),j=n.get(P);if(j.__renderTarget=S,!Re.__hasExternalTextures){let U=Math.max(1,S.width>>ye),Q=Math.max(1,S.height>>ye);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?t.texImage3D(J,ye,oe,U,Q,S.depth,0,Ee,te,null):t.texImage2D(J,ye,oe,U,Q,0,Ee,te,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),pe(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,J,j.__webglTexture,0,be(S)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,J,j.__webglTexture,ye),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(A,S,P){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){let ie=S.depthTexture,J=ie&&ie.isDepthTexture?ie.type:null,ye=g(S.stencilBuffer,J),Ee=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pe(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(S),ye,S.width,S.height):P?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(S),ye,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ye,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,A)}else{let ie=S.textures;for(let J=0;J<ie.length;J++){let ye=ie[J],Ee=r.convert(ye.format,ye.colorSpace),te=r.convert(ye.type),oe=b(ye.internalFormat,Ee,te,ye.normalized,ye.colorSpace);pe(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(S),oe,S.width,S.height):P?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(S),oe,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,oe,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(A,S,P){let ie=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(S.depthTexture);J.__renderTarget=S;let ye=ie?S.depthTexture.image[0]:S.depthTexture.image;(!J.__webglTexture||ye.width!==S.width||ye.height!==S.height)&&(ye.width=S.width,ye.height=S.height,S.depthTexture.needsUpdate=!0),ie?he(S.depthTexture,0):ge(S.depthTexture,0);let Ee=J.__webglTexture,te=be(S),oe=ie?s.TEXTURE_CUBE_MAP_POSITIVE_X+P:s.TEXTURE_2D,Re=S.depthTexture.format===ai?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===ei)pe(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,oe,Ee,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,Re,oe,Ee,0);else if(S.depthTexture.format===ai)pe(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,oe,Ee,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,Re,oe,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(A){let S=n.get(A),P=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ie=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",J)};ie.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=ie}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(P)for(let ie=0;ie<6;ie++)ke(S.__webglFramebuffer[ie],A,ie);else A.texture.mipmaps.length>0?ke(S.__webglFramebuffer[0],A,0):ke(S.__webglFramebuffer,A,0);else if(P){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=s.createRenderbuffer(),Ze(S.__webglDepthbuffer[ie],A,!1);else{let J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,ye),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ye)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Ze(S.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ye),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ye)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(A,S,P){let ie=n.get(A);S!==void 0&&Ue(ie.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),P!==void 0&&We(A)}function et(A){let S=A.texture,P=n.get(A),ie=n.get(S);A.addEventListener("dispose",N),L(A);let J=A.textures,ye=A.isWebGLCubeRenderTarget===!0,Ee=J.length>1;if(Ee||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=S.version,a.memory.textures++),ye){P.__webglFramebuffer=[];for(let te=0;te<6;te++)if(S.mipmaps.length>0){P.__webglFramebuffer[te]=[];for(let oe=0;oe<S.mipmaps.length;oe++)P.__webglFramebuffer[te][oe]=s.createFramebuffer()}else P.__webglFramebuffer[te]=s.createFramebuffer()}else{if(S.mipmaps.length>0){P.__webglFramebuffer=[];for(let te=0;te<S.mipmaps.length;te++)P.__webglFramebuffer[te]=s.createFramebuffer()}else P.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let te=0,oe=J.length;te<oe;te++){let Re=n.get(J[te]);Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&pe(A)===!1){P.__webglMultisampledFramebuffer=s.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let te=0;te<J.length;te++){let oe=J[te];P.__webglColorRenderbuffer[te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,P.__webglColorRenderbuffer[te]);let Re=r.convert(oe.format,oe.colorSpace),j=r.convert(oe.type),U=b(oe.internalFormat,Re,j,oe.normalized,oe.colorSpace,A.isXRRenderTarget===!0),Q=be(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,U,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,P.__webglColorRenderbuffer[te])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(P.__webglDepthRenderbuffer=s.createRenderbuffer(),Ze(P.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ye){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),Z(s.TEXTURE_CUBE_MAP,S);for(let te=0;te<6;te++)if(S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)Ue(P.__webglFramebuffer[te][oe],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,oe);else Ue(P.__webglFramebuffer[te],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);E(S)?v(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let te=0,oe=J.length;te<oe;te++){let Re=J[te],j=n.get(Re),U=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(U=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(U,j.__webglTexture),Z(U,Re),Ue(P.__webglFramebuffer,A,Re,s.COLOR_ATTACHMENT0+te,U,0),E(Re)&&v(U)}t.unbindTexture()}else{let te=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(te=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,ie.__webglTexture),Z(te,S),S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)Ue(P.__webglFramebuffer[oe],A,S,s.COLOR_ATTACHMENT0,te,oe);else Ue(P.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,te,0);E(S)?v(te):S.mipmaps.length>0&&s.texParameteri(te,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&We(A)}function H(A){let S=A.textures;for(let P=0,ie=S.length;P<ie;P++){let J=S[P];if(E(J)&&J.mipmapsAutoUpdate===!0){let ye=w(A),Ee=n.get(J).__webglTexture;t.bindTexture(ye,Ee),v(ye),t.unbindTexture()}}}let Ie=[];function re(A){if(A.samples>0){if(pe(A)===!1){let S=A.textures,P=A.width,ie=A.height,J=s.COLOR_BUFFER_BIT,ye=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=n.get(A),te=S.length>1;if(te)for(let Re=0;Re<S.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Re=0;Re<S.length;Re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Re]);let j=n.get(S[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,j,0)}s.blitFramebuffer(0,0,P,ie,0,0,P,ie,J,s.NEAREST),c===!0&&(Ie.length=0,Ie.push(s.COLOR_ATTACHMENT0+Re),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ie.push(ye),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),te)for(let Re=0;Re<S.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Re]);let j=n.get(S[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,j,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function be(A){return Math.min(i.maxSamples,A.samples)}function pe(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function B(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function F(A,S){let P=A.colorSpace,ie=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||P!==Nt&&P!==Kn&&(rt.getTransfer(P)===vt?(ie!==Ln||J!==_n)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",P)),S}function z(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Te,this.resetTextureUnits=K,this.getTextureUnits=me,this.setTextureUnits=ae,this.setTexture2D=ge,this.setTexture2DArray=xe,this.setTexture3D=ve,this.setTextureCube=he,this.rebindTextures=He,this.setupRenderTarget=et,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=pe,this.dispose=k}function fy(s,e){function t(n,i=Kn){let r,a=rt.getTransfer(i);if(n===_n)return s.UNSIGNED_BYTE;if(n===cl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return s.BYTE;if(n===Ch)return s.SHORT;if(n===vr)return s.UNSIGNED_SHORT;if(n===ll)return s.INT;if(n===qn)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===Yn)return s.HALF_FLOAT;if(n===Lh)return s.ALPHA;if(n===Nh)return s.RGB;if(n===Ln)return s.RGBA;if(n===ei)return s.DEPTH_COMPONENT;if(n===ai)return s.DEPTH_STENCIL;if(n===ul)return s.RED;if(n===fl)return s.RED_INTEGER;if(n===ji)return s.RG;if(n===dl)return s.RG_INTEGER;if(n===pl)return s.RGBA_INTEGER;if(n===Ta||n===Aa||n===Ra||n===Ca)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===xl||n===_l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===yl||n===Ml||n===Sl||n===bl||n===Ia||n===wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===yl)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===zl||n===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Vl||n===Pa||n===Wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new la(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:dy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends Wn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,y=typeof XRWebGLBinding<"u",x=new su,p={},_=t.getContextAttributes(),E=null,v=null,w=[],b=[],g=new je,M=null,L=null,T=new kt;T.viewport=new mt;let R=new kt;R.viewport=new mt;let N=[T,R],I=new nl,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ge=w[X];return ge===void 0&&(ge=new sr,w[X]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(X){let ge=w[X];return ge===void 0&&(ge=new sr,w[X]=ge),ge.getGripSpace()},this.getHand=function(X){let ge=w[X];return ge===void 0&&(ge=new sr,w[X]=ge),ge.getHandSpace()};function $(X){let ge=b.indexOf(X.inputSource);if(ge===-1)return;let xe=w[ge];xe!==void 0&&(xe.update(X.inputSource,X.frame,l||a),xe.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",Y);for(let X=0;X<w.length;X++){let ge=b[X];ge!==null&&(b[X]=null,w[X].disconnect(ge))}O=null,k=null,x.reset();for(let X in p)delete p[X];if(e.setRenderTarget(E),d=null,u=null,f=null,i=null,v=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),L!==null){let X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",W),i.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ve=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=_.stencil?ai:ei,ve=_.stencil?Is:qn);let we={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(we),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new un(u.textureWidth,u.textureHeight,{format:Ln,type:_n,depthTexture:new Ei(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new un(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Te.setContext(i),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(X){for(let ge=0;ge<X.removed.length;ge++){let xe=X.removed[ge],ve=b.indexOf(xe);ve>=0&&(b[ve]=null,w[ve].disconnect(xe))}for(let ge=0;ge<X.added.length;ge++){let xe=X.added[ge],ve=b.indexOf(xe);if(ve===-1){for(let we=0;we<w.length;we++)if(we>=b.length){b.push(xe),ve=we;break}else if(b[we]===null){b[we]=xe,ve=we;break}if(ve===-1)break}let he=w[ve];he&&he.connect(xe)}}function q(X,ge){ge===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ge.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ge=X.near,xe=X.far;x.texture!==null&&(x.depthNear>0&&(ge=x.depthNear),x.depthFar>0&&(xe=x.depthFar)),I.near=R.near=T.near=ge,I.far=R.far=T.far=xe,(O!==I.near||k!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,k=I.far),I.layers.mask=X.layers.mask|6,T.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let ve=X.parent,he=I.cameras;q(I,ve);for(let we=0;we<he.length;we++)q(he[we],ve);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),K(X,I,ve)};function K(X,ge,xe){xe===null?X.matrix.copy(ge.matrixWorld):(X.matrix.copy(xe.matrixWorld),X.matrix.invert(),X.matrix.multiply(ge.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ge.projectionMatrix),X.projectionMatrixInverse.copy(ge.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=vs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(X){return p[X]};let me=null;function ae(X,ge){if(h=ge.getViewerPose(l||a),m=ge,h!==null){let xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ve=!1;xe.length!==I.cameras.length&&(I.cameras.length=0,ve=!0);for(let D=0;D<xe.length;D++){let Z=xe[D],ee=null;if(d!==null)ee=d.getViewport(Z);else{let Le=f.getViewSubImage(u,Z);ee=Le.viewport,D===0&&(e.setRenderTargetTextures(v,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(v))}let _e=N[D];_e===void 0&&(_e=new kt,_e.layers.enable(D),_e.viewport=new mt,N[D]=_e),_e.matrix.fromArray(Z.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Z.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(ee.x,ee.y,ee.width,ee.height),D===0&&(I.matrix.copy(_e.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ve===!0&&I.cameras.push(_e)}let he=i.enabledFeatures;if(he&&he.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let D=f.getDepthInformation(xe[0]);D&&D.isValid&&D.texture&&x.init(D,i.renderState)}if(he&&he.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let D=0;D<xe.length;D++){let Z=xe[D].camera;if(Z){let ee=p[Z];ee||(ee=new la,p[Z]=ee);let _e=f.getCameraImage(Z);ee.sourceTexture=_e}}}}for(let xe=0;xe<w.length;xe++){let ve=b[xe],he=w[xe];ve!==null&&he!==void 0&&he.update(ve,ge,l||a)}me&&me(X,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),m=null}let Te=new Sp;Te.setAnimationLoop(ae),this.setAnimationLoop=function(X){me=X},this.dispose=function(){}}},my=new it,Lp=new st;Lp.set(-1,0,0,0,1,0,0,0,1);function gy(s,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Xh(s)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function i(x,p,_,E,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),f(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),u(x,p),p.isMeshPhysicalMaterial&&d(x,p,v)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),y(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?c(x,p,_,E):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Ft&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Ft&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let _=e.get(p),E=_.envMap,v=_.envMapRotation;E&&(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Lp),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,_,E){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=E*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function u(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,_){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function y(x,p){let _=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function xy(s,e,t,n){let i={},r={};function a(_,E){let v=E.program;n.uniformBlockBinding(_,v,i[_.id])}function o(_,E){let v=i[_.id];v===void 0&&(m(_),v=c(_),i[_.id]=v,_.addEventListener("dispose",x));let w=E.program;n.updateUBOMapping(_,w);let b=e.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let E=s.createBuffer(),v=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,v,w),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function l(_){let E=i[_.id],v=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let b=0,g=v.length;b<g;b++){let M=v[b];if(Array.isArray(M))for(let L=0,T=M.length;L<T;L++)h(M[L],b,L,w);else h(M,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,E,v,w){if(u(_,E,v,w)===!0){let b=_.__offset,g=_.value;if(Array.isArray(g)){let M=0;for(let L=0;L<g.length;L++){let T=g[L],R=y(T,!0);f(T,_.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,_.__data)}}function f(_,E,v){typeof _=="number"||typeof _=="boolean"?E[v]=_:_.isMatrix3?(E[v]=_.elements[0],E[v+1]=_.elements[1],E[v+2]=_.elements[2],E[v+3]=0,E[v+4]=_.elements[3],E[v+5]=_.elements[4],E[v+6]=_.elements[5],E[v+7]=0,E[v+8]=_.elements[6],E[v+9]=_.elements[7],E[v+10]=_.elements[8],E[v+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-v),v):_.toArray(E,v)}function u(_,E,v,w){let b=_.value,g=E+"_"+v;if(Array.isArray(b)){w[g]===void 0&&(w[g]=[]);let M=w[g],L=!1;for(let T=0;T<b.length;T++)d(b[T],M,T)===!0&&(L=!0);return L}return d(b,w,g)}function d(_,E,v){if(E[v]===void 0)return typeof _=="number"||typeof _=="boolean"?E[v]=_:ArrayBuffer.isView(_)?E[v]=_.slice():E[v]=_.clone(),!0;{let w=E[v];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return E[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function m(_){let E=_.uniforms,v=0,w=16;for(let g=0,M=E.length;g<M;g++){let L=Array.isArray(E[g])?E[g]:[E[g]];for(let T=0,R=L.length;T<R;T++){let N=L[T],I=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(E[g])||Array.isArray(N.value),k=v;for(let W=0,Y=I.length;W<Y;W++){let q=I[W],K=y(q,O),me=v%w,ae=me%K.boundary,Te=me+ae;v+=ae,Te!==0&&w-Te<K.storage&&(v+=w-Te),W===0&&(k=v),v+=K.storage}let $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((v-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let b=v%w;return b>0&&(v+=w-b),_.__size=v,_.__cache={},this}function y(_,E){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(_){let E=_.target;E.removeEventListener("dispose",x),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:p}}var _y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function vy(){return li===null&&(li=new hr(_y,16,16,ji,Yn),li.name="DFG_LUT",li.minFilter=Xt,li.magFilter=Xt,li.wrapS=Tn,li.wrapT=Tn,li.generateMipmaps=!1,li.needsUpdate=!0),li}var tc=class{constructor(e={}){let{canvas:t=Yd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=_n}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=d,x=new Set([pl,dl,fl]),p=new Set([_n,qn,vr,Is,cl,hl]),_=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,g=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,N=null,I=null,O=null,k=null;this._outputColorSpace=Vt;let $=0,W=0,Y=null,q=-1,K=null,me=new mt,ae=new mt,Te=null,X=new ze(0),ge=0,xe=t.width,ve=t.height,he=1,we=null,Ye=null,D=new mt(0,0,xe,ve),Z=new mt(0,0,xe,ve),ee=!1,_e=new Xi,Le=new Vo,fe=!1,de=!1,Ue=new it,Ze=new G,ke=new mt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function et(){return Y===null?he:1}let H=n;function Ie(C,V){return t.getContext(C,V)}let re,be,pe,B,F,z,A,S,P,ie,J,ye,Ee,te,oe,Re,j,U,Q,ue,Me,Se,Pe;try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),H===null){let V="webgl2";if(H=Ie(V,C),H===null)throw Ie(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(C){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),tt("WebGLRenderer: "+C.message),C}function Be(){re=new I_(H),re.init(),Me=new fy(H,re),be=new v_(H,re,e,Me),pe=new hy(H,re),be.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),I=H.createFramebuffer(),O=H.createFramebuffer(),k=H.createFramebuffer(),B=new N_(H),F=new Zv,z=new uy(H,re,pe,F,be,Me,B),A=new C_(T),S=new L0(H),Se=new x_(H,S),P=new P_(H,S,B,Se),ie=new U_(H,P,S,Se,B),U=new D_(H,be,z),oe=new y_(F),J=new $v(T,A,re,be,Se,oe),ye=new gy(T,F),Ee=new jv,te=new sy(re),j=new g_(T,A,pe,ie,m,c),Re=new cy(T,ie,be),Pe=new xy(H,B,be,pe),Q=new __(H,re,B),ue=new L_(H,re,B),B.programs=J.programs,T.capabilities=be,T.extensions=re,T.properties=F,T.renderLists=Ee,T.shadowMap=Re,T.state=pe,T.info=B}y!==_n&&(L=new O_(y,t.width,t.height,o,i,r));let ce=new ru(T,H);this.xr=ce,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(C){C===void 0||C===he||(he=C,this.setSize(xe,ve,!1))},this.getSize=function(C){return C.set(xe,ve)},this.setSize=function(C,V,le=!0){if(ce.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=C,ve=V,t.width=Math.floor(C*he),t.height=Math.floor(V*he),le===!0&&(t.style.width=C+"px",t.style.height=V+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(xe*he,ve*he).floor()},this.setDrawingBufferSize=function(C,V,le){xe=C,ve=V,he=le,t.width=Math.floor(C*le),t.height=Math.floor(V*le),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(y===_n){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(me)},this.getViewport=function(C){return C.copy(D)},this.setViewport=function(C,V,le,ne){C.isVector4?D.set(C.x,C.y,C.z,C.w):D.set(C,V,le,ne),pe.viewport(me.copy(D).multiplyScalar(et()).round())},this.getScissor=function(C){return C.copy(Z)},this.setScissor=function(C,V,le,ne){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,V,le,ne),pe.scissor(ae.copy(Z).multiplyScalar(et()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(C){pe.setScissorTest(ee=C)},this.setOpaqueSort=function(C){we=C},this.setTransparentSort=function(C){Ye=C},this.getClearColor=function(C){return C.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,le=!0){let ne=0;if(C){let se=!1;if(Y!==null){let Ne=Y.texture.format;se=x.has(Ne)}if(se){let Ne=Y.texture.type,Ge=p.has(Ne),De=j.getClearColor(),Oe=j.getClearAlpha(),Je=De.r,nt=De.g,dt=De.b;Ge?(_[0]=Je,_[1]=nt,_[2]=dt,_[3]=Oe,H.clearBufferuiv(H.COLOR,0,_)):(E[0]=Je,E[1]=nt,E[2]=dt,E[3]=Oe,H.clearBufferiv(H.COLOR,0,E))}else ne|=H.COLOR_BUFFER_BIT}V&&(ne|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ne|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&H.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),L!==null&&L.dispose(),j.dispose(),Ee.dispose(),te.dispose(),z.dispose(),F.dispose(),A.dispose(),ie.dispose(),P.dispose(),Se.dispose(),Pe.dispose(),J.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",xf),ce.removeEventListener("sessionend",_f),os.stop()};function qe(C){C.preventDefault(),Zr("WebGLRenderer: Context Lost."),R=!0}function Ae(){Zr("WebGLRenderer: Context Restored."),R=!1;let C=B.autoReset,V=Re.enabled,le=Re.autoUpdate,ne=Re.needsUpdate,se=Re.type;Be(),B.autoReset=C,Re.enabled=V,Re.autoUpdate=le,Re.needsUpdate=ne,Re.type=se}function Ce(C){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $e(C){let V=C.target;V.removeEventListener("dispose",$e),bt(V)}function bt(C){tn(C),F.remove(C)}function tn(C){let V=F.get(C).programs;V!==void 0&&(V.forEach(function(le){J.releaseProgram(le)}),(C.isShaderMaterial||C.isNodeMaterial)&&J.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,le,ne,se,Ne){V===null&&(V=We);let Ge=se.isMesh&&se.matrixWorld.determinantAffine()<0,De=wm(C,V,le,ne,se);pe.setMaterial(ne,Ge);let Oe=le.index,Je=1;if(ne.wireframe===!0){if(Oe=P.getWireframeAttribute(le),Oe===void 0)return;Je=2}let nt=le.drawRange,dt=le.attributes.position,Xe=nt.start*Je,ht=(nt.start+nt.count)*Je;Ne!==null&&(Xe=Math.max(Xe,Ne.start*Je),ht=Math.min(ht,(Ne.start+Ne.count)*Je)),Oe!==null?(Xe=Math.max(Xe,0),ht=Math.min(ht,Oe.count)):dt!=null&&(Xe=Math.max(Xe,0),ht=Math.min(ht,dt.count));let Ut=ht-Xe;if(Ut<0||Ut===1/0)return;Se.setup(se,ne,De,le,Oe);let At,Et=Q;if(Oe!==null&&(At=S.get(Oe),Et=ue,Et.setIndex(At)),se.isMesh)ne.wireframe===!0?(pe.setLineWidth(ne.wireframeLinewidth*et()),Et.setMode(H.LINES)):Et.setMode(H.TRIANGLES);else if(se.isLine){let nn=ne.linewidth;nn===void 0&&(nn=1),pe.setLineWidth(nn*et()),se.isLineSegments?Et.setMode(H.LINES):se.isLineLoop?Et.setMode(H.LINE_LOOP):Et.setMode(H.LINE_STRIP)}else se.isPoints?Et.setMode(H.POINTS):se.isSprite&&Et.setMode(H.TRIANGLES);if(se.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Et.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let nn=se._multiDrawStarts,Ve=se._multiDrawCounts,cn=se._multiDrawCount,_t=Oe?S.get(Oe).bytesPerElement:1,ls=F.get(ne).currentProgram.getUniforms();for(let sn=0;sn<cn;sn++)ls.setValue(H,"_gl_DrawID",sn),Et.render(nn[sn]/_t,Ve[sn])}else if(se.isInstancedMesh)Et.renderInstances(Xe,Ut,se.count);else if(le.isInstancedBufferGeometry){let nn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ve=Math.min(le.instanceCount,nn);Et.renderInstances(Xe,Ut,Ve)}else Et.render(Xe,Ut)};function gf(C,V,le,ne){N!==null&&C.isNodeMaterial&&N.setObject(ne,C),fe===!0&&oe.setState(C,le,!1),C.transparent===!0&&C.side===In&&C.forceSinglePass===!1?(C.side=Ft,C.needsUpdate=!0,Ur(C,V,ne),C.side=si,C.needsUpdate=!0,Ur(C,V,ne),C.side=In):Ur(C,V,ne)}this.compile=function(C,V,le=null){le===null&&(le=C),N!==null&&N.renderStart(C,V,le),b=te.get(le),b.init(V),M.push(b),le.traverseVisible(function(se){se.isLight&&se.layers.test(V.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),C!==le&&C.traverseVisible(function(se){se.isLight&&se.layers.test(V.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),de=this.localClippingEnabled,fe=oe.init(this.clippingPlanes,de),fe===!0&&oe.setGlobalState(this.clippingPlanes,V),N!==null&&Re.render(b.state.shadowsArray,le,V);let ne=new Set;return C.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ne=se.material;if(Ne)if(Array.isArray(Ne))for(let Ge=0;Ge<Ne.length;Ge++){let De=Ne[Ge];gf(De,le,V,se),ne.add(De)}else gf(Ne,le,V,se),ne.add(Ne)}),b=M.pop(),N!==null&&N.renderEnd(),ne},this.compileAsync=function(C,V,le=null){let ne=this.compile(C,V,le);return new Promise(se=>{function Ne(){if(ne.forEach(function(Ge){let Oe=F.get(Ge).currentProgram;(Oe===void 0||Oe.isReady())&&ne.delete(Ge)}),ne.size===0){se(C);return}setTimeout(Ne,10)}re.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Lc=null;function Sm(C){Lc&&Lc(C)}function xf(){os.stop()}function _f(){os.start()}let os=new Sp;os.setAnimationLoop(Sm),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(C){Lc=C,ce.setAnimationLoop(C),C===null?os.stop():os.start()},ce.addEventListener("sessionstart",xf),ce.addEventListener("sessionend",_f),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(C,V);let le=ce.enabled===!0&&ce.isPresenting===!0,ne=L!==null&&(Y===null||le)&&L.begin(T,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(V),V=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,V,Y),b=te.get(C,M.length),b.init(V),b.state.textureUnits=z.getTextureUnits(),M.push(b),Ue.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Le.setFromArrayCamera(V):_e.setFromProjectionMatrix(Ue,An,V.reversedDepth),de=this.localClippingEnabled,fe=oe.init(this.clippingPlanes,de),w=Ee.get(C,g.length),w.init(),g.push(w),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ge=T.xr.getDepthSensingMesh();Ge!==null&&Nc(Ge,V,-1/0,T.sortObjects)}Nc(C,V,0,T.sortObjects),w.finish(),N!==null&&N.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(we,Ye),He=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,He&&j.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),fe===!0&&oe.beginShadows();let se=b.state.shadowsArray;if(Re.render(se,C,V),fe===!0&&oe.endShadows(),(ne&&L.hasRenderPass())===!1){let Ge=w.opaque,De=w.transmissive;if(b.setupLights(),V.isArrayCamera){let Oe=V.cameras;if(De.length>0)for(let Je=0,nt=Oe.length;Je<nt;Je++){let dt=Oe[Je];yf(Ge,De,C,dt)}He&&j.render(C);for(let Je=0,nt=Oe.length;Je<nt;Je++){let dt=Oe[Je];vf(w,C,dt,dt.viewport)}}else De.length>0&&yf(Ge,De,C,V),He&&j.render(C),vf(w,C,V)}Y!==null&&W===0&&(z.updateMultisampleRenderTarget(Y),z.updateRenderTargetMipmap(Y)),ne&&L.end(T),C.isScene===!0&&C.onAfterRender(T,C,V),Se.resetDefaultState(),q=-1,K=null,M.pop(),M.length>0?(b=M[M.length-1],z.setTextureUnits(b.state.textureUnits),fe===!0&&oe.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,N!==null&&N.renderEnd()};function Nc(C,V,le,ne){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)le=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Ge=V.isArrayCamera?Le:_e;if(!C.frustumCulled||C.intersectsFrustum(Ge)){ne&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ue);let De=ie.update(C),Oe=C.material;Oe.visible&&w.push(C,De,Oe,le,ke.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let Ge=V.isArrayCamera?Le:_e;if(!C.frustumCulled||C.intersectsFrustum(Ge)){let De=ie.update(C),Oe=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ke.copy(De.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(Ue)),Array.isArray(Oe)){let Je=De.groups;for(let nt=0,dt=Je.length;nt<dt;nt++){let Xe=Je[nt],ht=Oe[Xe.materialIndex];ht&&ht.visible&&w.push(C,De,ht,le,ke.z,Xe,V)}}else Oe.visible&&w.push(C,De,Oe,le,ke.z,null,V)}}}let Ne=C.children;for(let Ge=0,De=Ne.length;Ge<De;Ge++)Nc(Ne[Ge],V,le,ne)}function vf(C,V,le,ne){let{opaque:se,transmissive:Ne,transparent:Ge}=C;b.setupLightsView(le),fe===!0&&oe.setGlobalState(T.clippingPlanes,le),ne&&pe.viewport(me.copy(ne)),se.length>0&&ja(se,V,le),Ne.length>0&&ja(Ne,V,le),Ge.length>0&&ja(Ge,V,le),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function yf(C,V,le,ne){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ne.id]===void 0){let Xe=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ne.id]=new un(1,1,{generateMipmaps:!0,type:Xe?Yn:_n,minFilter:ri,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Ne=b.state.transmissionRenderTarget[ne.id],Ge=ne.viewport||me;Ne.setSize(Ge.z*T.transmissionResolutionScale,Ge.w*T.transmissionResolutionScale);let De=T.getRenderTarget(),Oe=T.getActiveCubeFace(),Je=T.getActiveMipmapLevel();T.setRenderTarget(Ne),T.getClearColor(X),ge=T.getClearAlpha(),ge<1&&T.setClearColor(16777215,.5),T.clear(),He&&j.render(le);let nt=T.toneMapping;T.toneMapping=Pn;let dt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),b.setupLightsView(ne),fe===!0&&oe.setGlobalState(T.clippingPlanes,ne),ja(C,le,ne),z.updateMultisampleRenderTarget(Ne),z.updateRenderTargetMipmap(Ne),re.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ht=0,Ut=V.length;ht<Ut;ht++){let At=V[ht],{object:Et,geometry:nn,material:Ve,group:cn}=At;if(Ve.side===In&&Et.layers.test(ne.layers)){let _t=Ve.side;Ve.side=Ft,Ve.needsUpdate=!0,Mf(Et,le,ne,nn,Ve,cn),Ve.side=_t,Ve.needsUpdate=!0,Xe=!0}}Xe===!0&&(z.updateMultisampleRenderTarget(Ne),z.updateRenderTargetMipmap(Ne))}T.setRenderTarget(De,Oe,Je),T.setClearColor(X,ge),dt!==void 0&&(ne.viewport=dt),T.toneMapping=nt}function ja(C,V,le){let ne=V.isScene===!0?V.overrideMaterial:null;for(let se=0,Ne=C.length;se<Ne;se++){let Ge=C[se],{object:De,geometry:Oe,group:Je}=Ge,nt=Ge.material;nt.allowOverride===!0&&ne!==null&&(nt=ne),De.layers.test(le.layers)&&Mf(De,V,le,Oe,nt,Je)}}function Mf(C,V,le,ne,se,Ne){N!==null&&se.isNodeMaterial&&N.setObject(C,se),C.onBeforeRender(T,V,le,ne,se,Ne),C.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),se.onBeforeRender(T,V,le,ne,C,Ne),se.transparent===!0&&se.side===In&&se.forceSinglePass===!1?(se.side=Ft,se.needsUpdate=!0,T.renderBufferDirect(le,V,ne,se,C,Ne),se.side=si,se.needsUpdate=!0,T.renderBufferDirect(le,V,ne,se,C,Ne),se.side=In):T.renderBufferDirect(le,V,ne,se,C,Ne),C.onAfterRender(T,V,le,ne,se,Ne)}function Sf(C){let V=0;for(let le of C)le.texture!==null&&V++;return V}function Ur(C,V,le){V.isScene!==!0&&(V=We);let ne=F.get(C),se=b.state.lights,Ne=b.state.shadowsArray,Ge=se.state.version,De=J.getParameters(C,se.state,Ne,V,le,b.state.lightProbeGridArray),Oe=J.getProgramCacheKey(De),Je=ne.programs;ne.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,ne.fog=V.fog;let nt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ne.envMap=A.get(C.envMap||ne.environment,nt),ne.envMapRotation=ne.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Je===void 0&&(C.addEventListener("dispose",$e),Je=new Map,ne.programs=Je,ne.programVariants=new Map);let dt=Je.get(Oe);if(dt!==void 0){if(ne.currentProgram===dt&&ne.lightsStateVersion===Ge)return wf(C,De),dt}else De.uniforms=J.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,le,De),C.onBeforeCompile(De,T),dt=J.acquireProgram(De,Oe),Je.set(Oe,dt),ne.uniforms=De.uniforms;let Xe=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xe.clippingPlanes=oe.uniform),wf(C,De),ne.needsLights=Tm(C),ne.lightsStateVersion=Ge,ne.needsLights&&(Xe.ambientLightColor.value=se.state.ambient,Xe.sunLights.value=se.state.sun,Xe.sunLightShadows.value=se.state.sunShadow,Xe.directionalLights.value=se.state.directional,Xe.directionalLightShadows.value=se.state.directionalShadow,Xe.spotLights.value=se.state.spot,Xe.spotLightShadows.value=se.state.spotShadow,Xe.rectAreaLights.value=se.state.rectArea,Xe.ltc_1.value=se.state.rectAreaLTC1,Xe.ltc_2.value=se.state.rectAreaLTC2,Xe.pointLights.value=se.state.point,Xe.pointLightShadows.value=se.state.pointShadow,Xe.hemisphereLights.value=se.state.hemi,Xe.sunShadowMatrix.value=se.state.sunShadowMatrix,Xe.sunShadowCascade.value=se.state.sunShadowCascade,Xe.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Xe.spotLightMatrix.value=se.state.spotLightMatrix,Xe.spotLightMap.value=se.state.spotLightMap,Xe.pointShadowMatrix.value=se.state.pointShadowMatrix),ne.numLightProbeGrids=Sf(b.state.lightProbeGridArray),ne.currentProgram=dt,ne.uniformsList=null,dt}function bm(C,V,le,ne,se){let Ne=F.get(C),Ge=Ne.currentProgram.id+","+ne+","+se,De=Ne.programVariants.get(Ge);return De===void 0?(De=Ur(C,V,le),Ne.programVariants.set(Ge,De)):(Ne.currentProgram=De,Ne.uniformsList=null,Ne.outputColorSpace=ne,Ne.toneMapping=se),De}function bf(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Mr.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function wf(C,V){let le=F.get(C);le.outputColorSpace=V.outputColorSpace,le.batching=V.batching,le.batchingColor=V.batchingColor,le.instancing=V.instancing,le.instancingColor=V.instancingColor,le.instancingMorph=V.instancingMorph,le.skinning=V.skinning,le.morphTargets=V.morphTargets,le.morphNormals=V.morphNormals,le.morphColors=V.morphColors,le.morphTargetsCount=V.morphTargetsCount,le.numClippingPlanes=V.numClippingPlanes,le.numIntersection=V.numClipIntersection,le.vertexAlphas=V.vertexAlphas,le.vertexTangents=V.vertexTangents,le.toneMapping=V.toneMapping}function wm(C,V,le,ne,se){V.isScene!==!0&&(V=We),z.resetTextureUnits();let Ne=V.fog,Ge=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?V.environment:null,De=Y===null?T.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:rt.workingColorSpace,Oe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Je=A.get(ne.envMap||Ge,Oe),nt=ne.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,dt=!!le.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Xe=!!le.morphAttributes.position,ht=!!le.morphAttributes.normal,Ut=!!le.morphAttributes.color,At=Pn;ne.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(At=T.toneMapping);let Et=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,nn=Et!==void 0?Et.length:0,Ve=F.get(ne),cn=b.state.lights;if(fe===!0&&(de===!0||C!==K)){let Pt=C===K&&ne.id===q;oe.setState(ne,C,Pt)}let _t=!1,ls=!1;ne.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==cn.state.version||se.isBatchedMesh&&Ve.batching===!1||!se.isBatchedMesh&&Ve.batching===!0||se.isBatchedMesh&&Ve.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&Ve.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&Ve.instancing===!1||!se.isInstancedMesh&&Ve.instancing===!0||se.isSkinnedMesh&&Ve.skinning===!1||!se.isSkinnedMesh&&Ve.skinning===!0||se.isInstancedMesh&&Ve.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Ve.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Ve.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Ve.instancingMorph===!1&&se.morphTexture!==null||Ve.envMap!==Je||ne.fog===!0&&Ve.fog!==Ne||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==oe.numPlanes||Ve.numIntersection!==oe.numIntersection)||Ve.vertexAlphas!==nt||Ve.vertexTangents!==dt||Ve.morphTargets!==Xe||Ve.morphNormals!==ht||Ve.morphColors!==Ut||Ve.morphTargetsCount!==nn||Ve.numLightProbeGrids!==Sf(b.state.lightProbeGridArray)?_t=!0:(Ve.outputColorSpace!==De||Ve.toneMapping!==At)&&(ls=!0):(_t=!0,Ve.__version=ne.version);let sn=Ve.currentProgram;(_t===!0||ls===!0)&&(sn=ls===!0?bm(ne,V,se,De,At):Ur(ne,V,se),N&&ne.isNodeMaterial&&N.onUpdateProgram(ne,sn,Ve));let Qa=!1,ki=!1,cs=!1,gt=sn.getUniforms(),Jt=Ve.uniforms;if(pe.useProgram(sn.program)&&(Qa=!0,ki=!0,cs=!0),ne.id!==q&&(q=ne.id,ki=!0),Qa||K!==C){pe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),gt.setValue(H,"projectionMatrix",C.projectionMatrix),gt.setValue(H,"viewMatrix",C.matrixWorldInverse);let Gt=gt.map.cameraPosition;Gt!==void 0&&Gt.setValue(H,Ze.setFromMatrixPosition(C.matrixWorld)),be.logarithmicDepthBuffer&&gt.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&gt.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,ki=!0,cs=!0)}if(Ve.needsLights&&(cn.state.sunShadowMap.length>0&&gt.setValue(H,"sunShadowMap",cn.state.sunShadowMap,z),cn.state.directionalShadowMap.length>0&&gt.setValue(H,"directionalShadowMap",cn.state.directionalShadowMap,z),cn.state.spotShadowMap.length>0&&gt.setValue(H,"spotShadowMap",cn.state.spotShadowMap,z),cn.state.pointShadowMap.length>0&&gt.setValue(H,"pointShadowMap",cn.state.pointShadowMap,z)),se.isSkinnedMesh){gt.setOptional(H,se,"bindMatrix"),gt.setOptional(H,se,"bindMatrixInverse");let Pt=se.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),gt.setValue(H,"boneTexture",Pt.boneTexture,z))}se.isBatchedMesh&&(gt.setOptional(H,se,"batchingTexture"),gt.setValue(H,"batchingTexture",se._matricesTexture,z),gt.setOptional(H,se,"batchingIdTexture"),gt.setValue(H,"batchingIdTexture",se._indirectTexture,z),gt.setOptional(H,se,"batchingColorTexture"),se._colorsTexture!==null&&gt.setValue(H,"batchingColorTexture",se._colorsTexture,z));let kn=le.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&U.update(se,le,sn),(ki||Ve.receiveShadow!==se.receiveShadow)&&(Ve.receiveShadow=se.receiveShadow,gt.setValue(H,"receiveShadow",se.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&V.environment!==null&&(Jt.envMapIntensity.value=V.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=vy()),ki){if(gt.setValue(H,"toneMappingExposure",T.toneMappingExposure),Ve.needsLights&&Em(Jt,cs),Ne&&ne.fog===!0&&ye.refreshFogUniforms(Jt,Ne),ye.refreshMaterialUniforms(Jt,ne,he,ve,b.state.transmissionRenderTarget[C.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Pt=v,Gt=0;for(let Zn of b.state.lightProbeGridArray)Zn.texture!==null&&(Pt.textures[Gt]=Zn.texture,Pt.min[Gt]=Zn.boundingBox.min,Pt.max[Gt]=Zn.boundingBox.max,Pt.resolution[Gt]=Zn.resolution,Pt.intensity[Gt]=Zn.intensity,Gt++);for(let Zn in Pt)Pt[Zn].length=Gt;Jt.probesSH.value=Pt.textures,Jt.probesMin.value=Pt.min,Jt.probesMax.value=Pt.max,Jt.probesResolution.value=Pt.resolution,Jt.probesIntensity.value=Pt.intensity}Mr.upload(H,bf(Ve),Jt,z)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Mr.upload(H,bf(Ve),Jt,z),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&gt.setValue(H,"center",se.center),gt.setValue(H,"modelViewMatrix",se.modelViewMatrix),gt.setValue(H,"normalMatrix",se.normalMatrix),gt.setValue(H,"modelMatrix",se.matrixWorld),ne.uniformsGroups!==void 0){let Pt=ne.uniformsGroups;for(let Gt=0,Zn=Pt.length;Gt<Zn;Gt++){let Tf=Pt[Gt];Pe.update(Tf,sn),Pe.bind(Tf,sn)}}return sn}function Em(C,V){C.ambientLightColor.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Tm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,V,le){let ne=F.get(C);ne.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),F.get(C.texture).__webglTexture=V,F.get(C.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:le,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let le=F.get(C);le.__webglFramebuffer=V,le.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,le=0){Y=C,$=V,W=le;let ne=null,se=!1,Ne=!1;if(C){let De=F.get(C);if(De.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(H.FRAMEBUFFER,De.__webglFramebuffer),me.copy(C.viewport),ae.copy(C.scissor),Te=C.scissorTest,pe.viewport(me),pe.scissor(ae),pe.setScissorTest(Te),q=-1;return}else if(De.__webglFramebuffer===void 0)z.setupRenderTarget(C);else if(De.__hasExternalTextures)z.rebindTextures(C,F.get(C.texture).__webglTexture,F.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let nt=C.depthTexture;if(De.__boundDepthTexture!==nt){if(nt!==null&&F.has(nt)&&(C.width!==nt.image.width||C.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(C)}}let Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ne=!0);let Je=F.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Je[V])?ne=Je[V][le]:ne=Je[V],se=!0):C.samples>0&&z.useMultisampledRTT(C)===!1?ne=F.get(C).__webglMultisampledFramebuffer:Array.isArray(Je)?ne=Je[le]:ne=Je,me.copy(C.viewport),ae.copy(C.scissor),Te=C.scissorTest}else me.copy(D).multiplyScalar(he).round(),ae.copy(Z).multiplyScalar(he).round(),Te=ee;if(le!==0&&(ne=I),pe.bindFramebuffer(H.FRAMEBUFFER,ne)&&pe.drawBuffers(C,ne),pe.viewport(me),pe.scissor(ae),pe.setScissorTest(Te),se){let De=F.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,De.__webglTexture,le)}else if(Ne){let De=V;for(let Oe=0;Oe<C.textures.length;Oe++){let Je=F.get(C.textures[Oe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Oe,Je.__webglTexture,le,De)}}else if(C!==null&&le!==0){let De=F.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,De.__webglTexture,le)}q=-1};function Ef(C){let V=F.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=be.textureFormatReadable(C.format),V.__typeReadable=be.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,le,ne,se,Ne,Ge,De=0){if(!(C&&C.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=F.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){let Je=pe.getBoundFramebuffer(H.READ_FRAMEBUFFER);pe.bindFramebuffer(H.READ_FRAMEBUFFER,Oe);try{let nt=C.textures[De],dt=nt.format,Xe=nt.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+De);let ht=Ef(nt);if(ht.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-ne&&le>=0&&le<=C.height-se&&H.readPixels(V,le,ne,se,Me.convert(dt),Me.convert(Xe),Ne)}finally{pe.bindFramebuffer(H.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(C,V,le,ne,se,Ne,Ge,De=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=F.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(V>=0&&V<=C.width-ne&&le>=0&&le<=C.height-se){let Je=pe.getBoundFramebuffer(H.READ_FRAMEBUFFER);pe.bindFramebuffer(H.READ_FRAMEBUFFER,Oe);let nt=C.textures[De],dt=nt.format,Xe=nt.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+De);let ht=Ef(nt);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ut),H.bufferData(H.PIXEL_PACK_BUFFER,Ne.byteLength,H.STREAM_READ),H.readPixels(V,le,ne,se,Me.convert(dt),Me.convert(Xe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(H.READ_FRAMEBUFFER,Je);let At=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await $d(H,At,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ut),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ne),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ut),H.deleteSync(At),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,le=0){let ne=Math.pow(2,-le),se=Math.floor(C.image.width*ne),Ne=Math.floor(C.image.height*ne),Ge=V!==null?V.x:0,De=V!==null?V.y:0;z.setTexture2D(C,0),pe.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,le,0,0,Ge,De,se,Ne),pe.unbindTexture()},this.copyTextureToTexture=function(C,V,le=null,ne=null,se=0,Ne=0){let Ge,De,Oe,Je,nt,dt,Xe,ht,Ut,At=C.isCompressedTexture?C.mipmaps[Ne]:C.image;if(le!==null)Ge=le.max.x-le.min.x,De=le.max.y-le.min.y,Oe=le.isBox3?le.max.z-le.min.z:1,Je=le.min.x,nt=le.min.y,dt=le.isBox3?le.min.z:0;else{let gt=Math.pow(2,-se);Ge=Math.floor(C.width*gt),De=Math.floor(C.height*gt),C.isDataArrayTexture?Oe=At.depth:C.isData3DTexture?Oe=Math.floor(At.depth*gt):Oe=1,Je=0,nt=0,dt=0}ne!==null?(Xe=ne.x,ht=ne.y,Ut=ne.z):(Xe=0,ht=0,Ut=0);let Et=Me.convert(V.format),nn=Me.convert(V.type),Ve;V.isData3DTexture?(z.setTexture3D(V,0),Ve=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(z.setTexture2DArray(V,0),Ve=H.TEXTURE_2D_ARRAY):(z.setTexture2D(V,0),Ve=H.TEXTURE_2D),pe.activeTexture(H.TEXTURE0),pe.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),pe.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),pe.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let cn=pe.getParameter(H.UNPACK_ROW_LENGTH),_t=pe.getParameter(H.UNPACK_IMAGE_HEIGHT),ls=pe.getParameter(H.UNPACK_SKIP_PIXELS),sn=pe.getParameter(H.UNPACK_SKIP_ROWS),Qa=pe.getParameter(H.UNPACK_SKIP_IMAGES);pe.pixelStorei(H.UNPACK_ROW_LENGTH,At.width),pe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,At.height),pe.pixelStorei(H.UNPACK_SKIP_PIXELS,Je),pe.pixelStorei(H.UNPACK_SKIP_ROWS,nt),pe.pixelStorei(H.UNPACK_SKIP_IMAGES,dt);let ki=C.isDataArrayTexture||C.isData3DTexture,cs=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let gt=F.get(C),Jt=F.get(V),kn=F.get(gt.__renderTarget),Pt=F.get(Jt.__renderTarget);pe.bindFramebuffer(H.READ_FRAMEBUFFER,kn.__webglFramebuffer),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Gt=0;Gt<Oe;Gt++)ki&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,F.get(C).__webglTexture,se,dt+Gt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,F.get(V).__webglTexture,Ne,Ut+Gt)),H.blitFramebuffer(Je,nt,Je+Ge,nt+De,Xe,ht,Xe+Ge,ht+De,H.DEPTH_BUFFER_BIT,H.NEAREST);pe.bindFramebuffer(H.READ_FRAMEBUFFER,null),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(se!==0||C.isRenderTargetTexture||F.has(C)){let gt=F.get(C),Jt=F.get(V);pe.bindFramebuffer(H.READ_FRAMEBUFFER,O),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let kn=0;kn<Oe;kn++)ki?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gt.__webglTexture,se,dt+kn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gt.__webglTexture,se),cs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Jt.__webglTexture,Ne,Ut+kn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Jt.__webglTexture,Ne),se!==0?H.blitFramebuffer(Je,nt,Je+Ge,nt+De,Xe,ht,Xe+Ge,ht+De,H.COLOR_BUFFER_BIT,H.NEAREST):cs?H.copyTexSubImage3D(Ve,Ne,Xe,ht,Ut+kn,Je,nt,Ge,De):H.copyTexSubImage2D(Ve,Ne,Xe,ht,Je,nt,Ge,De);pe.bindFramebuffer(H.READ_FRAMEBUFFER,null),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else cs?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Ve,Ne,Xe,ht,Ut,Ge,De,Oe,Et,nn,At.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Ve,Ne,Xe,ht,Ut,At.width,At.height,Oe,Et,At.data):H.texSubImage3D(Ve,Ne,Xe,ht,Ut,Ge,De,Oe,Et,nn,At):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ne,Xe,ht,Ge,De,Et,nn,At.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ne,Xe,ht,At.width,At.height,Et,At.data):H.texSubImage2D(H.TEXTURE_2D,Ne,Xe,ht,Ge,De,Et,nn,At);pe.pixelStorei(H.UNPACK_ROW_LENGTH,cn),pe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_t),pe.pixelStorei(H.UNPACK_SKIP_PIXELS,ls),pe.pixelStorei(H.UNPACK_SKIP_ROWS,sn),pe.pixelStorei(H.UNPACK_SKIP_IMAGES,Qa),Ne===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Ve),pe.unbindTexture()},this.initRenderTarget=function(C){F.get(C).__webglFramebuffer===void 0&&z.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?z.setTextureCube(C,0):C.isData3DTexture?z.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?z.setTexture2DArray(C,0):z.setTexture2D(C,0),pe.unbindTexture()},this.resetState=function(){$=0,W=0,Y=null,pe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Np=new Uint32Array(64),Dp=new Uint32Array(8);{let s=0,e=2,t=i=>{for(let r=2;r*r<=i;r++)if(i%r===0)return 0;return 1},n=(i,r)=>{let a=BigInt(i)<<BigInt(32*r),o=0n,c=1n<<40n;for(;o<c;){let l=o+c+1n>>1n;l**BigInt(r)<=a?o=l:c=l-1n}return Number(o&0xffffffffn)};for(;s<64;)t(e)&&(s<8&&(Dp[s]=n(e,2)),Np[s++]=n(e,3)),e++}var sc=class s extends Uint8Array{static from(e,t){if(typeof e=="string"){if(t==="base64"){let a=atob(e),o=new s(a.length);for(let c=0;c<a.length;c++)o[c]=a.charCodeAt(c);return o}let i=new TextEncoder().encode(e),r=new s(i.length);return r.set(i),r}let n=new s(e.length);for(let i=0;i<e.length;i++)n[i]=e[i];return n}static byteLength(e){return typeof e=="string"?new TextEncoder().encode(e).length:e.byteLength}static alloc(e){return new s(e)}static isBuffer(e){return e instanceof s}dv(){return new DataView(this.buffer,this.byteOffset,this.byteLength)}readUInt32LE(e){return this.dv().getUint32(e,!0)}readInt16LE(e){return this.dv().getInt16(e,!0)}readUInt16LE(e){return this.dv().getUint16(e,!0)}writeInt16LE(e,t){this.dv().setInt16(t,e,!0)}writeUInt16LE(e,t){this.dv().setUint16(t,e,!0)}copy(e,t=0){e.set(this,t)}write(e,t=0){for(let n=0;n<e.length;n++)this[t+n]=e.charCodeAt(n)}toString(e,t=0,n=this.length){let i="";for(let r=t;r<n;r++)i+=e==="hex"?this[r].toString(16).padStart(2,"0"):String.fromCharCode(this[r]);return e==="base64"?btoa(i):i}};function rc(){let s=[];return{update(e){return s.push(typeof e=="string"?new TextEncoder().encode(e):e),this},digest(e){let t=0;for(let u of s)t+=u.length;let n=(t+8>>6)+1<<6,i=new Uint8Array(n),r=0;for(let u of s)i.set(u,r),r+=u.length;i[t]=128;let a=new DataView(i.buffer);a.setUint32(n-4,t*8>>>0),a.setUint32(n-8,Math.floor(t/536870912));let o=Dp.slice(),c=new Uint32Array(64),l=(u,d)=>u>>>d|u<<32-d;for(let u=0;u<n;u+=64){for(let w=0;w<16;w++)c[w]=a.getUint32(u+w*4);for(let w=16;w<64;w++){let b=c[w-15],g=c[w-2];c[w]=c[w-16]+(l(b,7)^l(b,18)^b>>>3)+c[w-7]+(l(g,17)^l(g,19)^g>>>10)}let[d,m,y,x,p,_,E,v]=o;for(let w=0;w<64;w++){let b=v+(l(p,6)^l(p,11)^l(p,25))+(p&_^~p&E)+Np[w]+c[w]|0,g=(l(d,2)^l(d,13)^l(d,22))+(d&m^d&y^m&y)|0;v=E,E=_,_=p,p=x+b|0,x=y,y=m,m=d,d=b+g|0}o[0]+=d,o[1]+=m,o[2]+=y,o[3]+=x,o[4]+=p,o[5]+=_,o[6]+=E,o[7]+=v}let h=new sc(32),f=h.dv();return o.forEach((u,d)=>f.setUint32(d*4,u)),e?h.toString(e):h}}}globalThis.Buffer||(globalThis.Buffer=sc);var $n=["CUT","THRUST","RAISE","SMASH","FEINT","GUARD","PARRY","DODGE","KICK","STEP","BREATHE","ENERGY","OPEN"],[ot,ft,Ni,Qi,ln,Kt,Ht,$t,St,Ct,Nn,lu,kp]=$n.map((s,e)=>e),wr=12;var yy=[[3,8,9,5,5,1,0,3,9,0,11,13],[3,5,7,5,4,1,0,0,6,8,8,10],[0,0,0,0,0,0,0,0,0,0,0,0],[20,20,22,13,12,7,0,0,20,0,24,30],[6,6,10,4,5,1,13,12,9,7,11,14],[0,0,0,0,0,0,0,0,0,0,0,0],[10,9,0,15,0,0,0,0,0,0,0,0],[0,9,0,12,0,0,0,0,7,0,0,0],[0,0,7,0,0,7,10,0,3,0,7,8],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]],My=[[0,0,0,4,4,0,0,0,0,9,0,0],[9,5,9,6,6,1,0,0,9,10,10,13],[0,0,0,0,0,0,0,0,0,0,0,0],[14,14,15,10,9,5,0,0,14,16,17,22],[5,5,7,4,4,1,9,8,7,8,8,11],[0,0,0,0,0,0,0,0,0,0,0,0],[0,4,0,13,0,0,0,0,0,0,0,0],[0,3,0,9,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,5,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]],Bp=[[8,6,4,0,4,10,0,4,6,0,6,0],[4,4,4,0,4,7,0,0,5,5,5,0],[0,0,0,0,0,0,0,0,0,0,0,0],[18,18,20,20,12,42,0,0,18,0,20,0],[4,4,6,0,4,6,16,10,6,5,6,0],[2,2,0,0,0,0,0,0,0,0,0,0],[26,22,0,44,0,0,0,0,0,0,0,0],[0,10,0,20,0,0,0,0,12,0,0,0],[0,0,20,0,0,38,26,0,6,0,12,0],[0,0,0,10,0,0,0,0,5,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]],Up=[22,22,24,20,22,9,15,3,22,11,24,12,30],Fp=[16,16,18,14,16,24,12,0,16,6,16,10,0],zp=[5,6,0,9,4,0,0,0,0,0,0],Op=[4,4,0,10,4,0,0,0,4,0,0],ac=(s,e,t)=>{let n=s.map((i,r)=>[...i.slice(0,11),r<11?t[r]:0,i[11]]);return n.splice(11,0,e),n},Sy=Bp.map((s,e)=>e===ot||e===St?s.map((t,n)=>n===Ct?6:0):s.map(t=>Math.trunc(t*7/10))),by=zp.map((s,e)=>e===0?0:s),wy=[ac(My,Up,by),ac(yy,Up,zp)],Ey=[ac(Sy,Fp,Op),ac(Bp,Fp,Op)];var Ty=Object.freeze({off:[new Int32Array(13).fill(100),new Int32Array(13).fill(100)],take:new Int32Array(13).fill(100),all:100,shake:100,lean:new Int32Array(13),charge:100,regen:0,combos:[]});var au=new Int32Array(338),ou=new Int32Array(338);for(let s=0;s<2;s++)for(let e=0;e<13;e++)for(let t=0;t<13;t++)au[s*169+e*13+t]=wy[s][e][t],ou[s*169+e*13+t]=Ey[s][e][t];var Hp=new Int32Array(338);for(let s=0;s<2;s++)for(let e=0;e<13;e++)for(let t=0;t<13;t++)Hp[s*169+e*13+t]=4*(au[s*169+e*13+t]-au[s*169+t*13+e])+ou[s*169+e*13+t]-ou[s*169+t*13+e];var cu=(...s)=>{let e=rc("sha256");for(let t of s)e.update(t);return e.digest()};function Er(...s){return cu(s.join("|"))}var ui=class{constructor(e){let t=Buffer.isBuffer(e)||e instanceof Uint8Array?Buffer.from(e):cu(String(e));this.a=(t.readUInt32LE(0)^t.readUInt32LE(16))>>>0,this.b=(t.readUInt32LE(4)^t.readUInt32LE(20))>>>0,this.c=(t.readUInt32LE(8)^t.readUInt32LE(24))>>>0,this.d=(t.readUInt32LE(12)^t.readUInt32LE(28))>>>0;for(let n=0;n<12;n++)this.u32()}u32(){let e=(this.a+this.b>>>0)+this.d>>>0;return this.d=this.d+1>>>0,this.a=(this.b^this.b>>>9)>>>0,this.b=this.c+(this.c<<3>>>0)>>>0,this.c=(this.c<<21|this.c>>>11)>>>0,this.c=this.c+e>>>0,e}below(e){return this.u32()%e}};var Tr=["always","near","iAmRaised","rivalRaised","myStaminaLow","rivalStaminaLow","myPostureLow","rivalPostureLow","rivalOpen","iAmBehind","iAmAhead","myHpLow","rivalHpLow","rivalJustAttacked","rivalJustDefended","iWasJustHurt","late","myEnergyReady","rivalEnergyReady","rivalInCombo","myComboNext","again"],Gp=Tr.length,Vp=Object.fromEntries(Tr.map((s,e)=>[s,e]));var Wp=(()=>{let s=r=>{let a=1n<<BigInt(r.toString(2).length+1>>1);for(;;){let o=a+r/a>>1n;if(o>=a)return a;a=o}},e=60n,t=[],n=2n<<e;for(let r=0;r<8;r++)n=s(n<<e),t.push(n);let i=new Int32Array(256);for(let r=0;r<256;r++){let a=1n<<e;for(let o=0;o<8;o++)r&128>>o&&(a=a*t[o]>>e);i[r]=Number(a>>e-16n)}return i})();var Yb=new Int32Array(wr),Kb=new Float64Array(wr);var $b=[new Int32Array(24),new Int32Array(24)],Zb=[new Float64Array(wr),new Float64Array(wr)];var hu={seats:8,facts:64,moves:31,beats:200,codeBytes:262144,weight:1536,lean:256,msPerFight:50,contexts:32,skills:12,knobs:4,senses:16};var oc=1024;var fu=(...s)=>{let e=rc("sha256");for(let t of s)e.update(t);return e.digest("hex")},Ay=s=>{let e=s<-4096?-4096:s;return Math.trunc(Wp[e&255]/(1<<-(e>>8)))},Ls=(s,e)=>s>e?e:s<-e?-e:s,es=s=>Number.isFinite(s)?Math.trunc(s):0,Ba=class s{constructor(e,t,n){this.nf=e.facts.length,this.nm=e.moves.length-(e.forced>=0?1:0),this.nature=t,this.loves=[...n.loves],this.ks=(e.senses?.length??0)*(e.knobs?.length??0),this.nk=e.knobs?.length??0;let i=this.nf*this.nm+this.ks;this.born=Int32Array.from({length:i},(r,a)=>Ls(es(n.weights[a]??0),hu.weight)),this.learned=new Int32Array(i),this.critic=new Int32Array(this.nf),this.w=new Float64Array(i),this.sessions=0,this.sync()}sync(){for(let e=0;e<this.w.length;e++)this.w[e]=(this.born[e]+this.learned[e])*oc;return this}bytes(){let e=Buffer.alloc(8+this.born.length*4+this.nf*2+2);e.write("NMND",0),e[4]=1,e[5]=this.nf,e[6]=this.nm,e[7]=this.nk?this.ks/this.nk*8+this.nk:0;let t=8;for(let n of[this.born,this.learned,this.critic])for(let i of n)e.writeInt16LE(i,t),t+=2;return e[t]=this.loves[0],e[t+1]=this.loves[1],e}static from(e,t){let n=e[5],i=e[6],r=e[7]&7,a=r*(e[7]>>3),o=n*i+a,c=Object.create(s.prototype);Object.assign(c,{nf:n,nm:i,nk:r,ks:a,nature:t,sessions:0,born:new Int32Array(o),learned:new Int32Array(o),critic:new Int32Array(n),w:new Float64Array(o)});let l=8;for(let h of[c.born,c.learned,c.critic])for(let f=0;f<h.length;f++)h[f]=e.readInt16LE(l),l+=2;return c.loves=[e[l],e[l+1]],c.sync()}copy(){let e=s.from(this.bytes(),this.nature);return e.sessions=this.sessions,e}},Ry=s=>({c:new Int32Array((s.contexts||1)*s.moves.length),n:new Int32Array(s.contexts||1)});function Cy(s,e,t,n,i){let r=e.moves.length,a=t*r;for(let o=0;o<r;o++)s.c[a+o]-=Math.trunc(s.c[a+o]*i/256);s.c[a+n]+=256,s.n[t]=s.n[t]-Math.trunc(s.n[t]*i/256)+256}var Xp={slip:[34,3],stray:[36,3],late:[45,4],impulse:[32,3],panic:[24,0],study:[50,150]},Oa=(s,e)=>Math.trunc((Xp[s][0]*(100-e)+Xp[s][1]*e)/10),uu=s=>{let e=s.u32();return e%100*10+Math.trunc(e/100)%10};function Iy(s,e,t){let n=s.manifest,i=s.read&&n.seats===2?s.read(e,t):null;return{facts:Array.from(s.see(e,t),r=>r|0).filter(r=>r>=0&&r<n.facts.length),extra:s.seeMove?Array.from(s.seeMove(e,t),r=>[r[0]|0,r[1]|0]):[],read:i?[i[0]|0,i[1]|0]:null,sense:n.knobs?Array.from(s.sense(e,t),r=>Ls(es(r),100)):null}}var ka=(s,e,t)=>{let n=s[e]??=[0,0];n[1]++,t&&n[0]++};function Py(s,e,t,n,i,r,a=null,o=0){let c=s.manifest,{nf:l,nm:h,w:f}=e,u=e.nature,d=s.open(t,n)>>>0,m=s.lead(t,n),y=Iy(s,t,n),x=f,p=!1,_=0,E=0,v=0,w=0,b={};if(a){let ae=a.gen;w=m<=-15||a.shook>0?Oa("panic",ae[2]):0;let Te=m<=-15||a.shook>0,X=xe=>xe+w,ge=y;if(a.view){let xe=uu(a.dice),ve=Oa("late",ae[1]);xe<X(ve)&&(y=a.view,p=!0),ka(b,"late",xe<ve),Te&&ka(b,"panic",xe>=ve&&xe<ve+w)}if(a.view=ge,a.spell>0)a.spell--;else{let xe=uu(a.dice),ve=Oa("impulse",ae[4]);a.spell=xe<ve+(w>>1)?1:-1,ka(b,"impulse",xe<ve)}a.spell>=0&&(x=e.w.map((xe,ve)=>Math.trunc((xe+3*e.born[ve]*oc)/4)),p=!0),v=Oa("slip",ae[0]),_=X(v),E=X(Oa("stray",ae[0]))}let g=c.moves.length,M={move:c.forced,forced:!0,facts:y.facts,extra:y.extra,p:null,off:p,did:b,knobs:null,push:null,sense:y.sense};if(e.nk){let ae=y.sense,Te=l*h;M.knobs=[],M.push=[],M.meant=[];for(let X=0;X<e.nk;X++){let ge=0;for(let he=0;he<ae.length;he++)ge+=x[Te+X*ae.length+he]*ae[he];ge=Math.trunc(ge/(oc*256));let xe=0;o&&(xe=r.u32()%(2*o+1)-o);let ve=0;if(a&&E){let he=Math.trunc((a.dice.u32()%(2*E+1)+a.dice.u32()%(2*E+1))/2)-E;if(ve=Math.trunc(he/10),!w){let we=b.miss??=[0,0];we[0]+=he<0?-he:he,we[1]+=1e3}}M.push.push(xe),M.meant.push(Ls(ge,100)),M.knobs.push(Ls(Ls(ge,100)+xe+ve,100))}}if(!d)return M;let{facts:L,extra:T}=y,R=s.lean?s.lean(t,n):null,N=m<=-15?Math.trunc(u.focus*(128+u.nerve)/256):u.focus,I=new Float64Array(h),O=new Float64Array(h),k=-1e9,$=0,W=0;y.read&&u.read&&i&&($=Ls(y.read[0],c.contexts-1),W=y.read[1]?0:Math.trunc(256*i.n[$]/(i.n[$]+768)));for(let ae=0;ae<h;ae++)if(d>>ae&1){let Te=0;for(let X of L)Te+=x[ae*l+X];for(let[X,ge]of T)ge>>ae&1&&(Te+=x[ae*l+X]);if(Te=Math.trunc(Te/oc)+(R?Ls(es(R[ae]),hu.lean):0),Te=Math.trunc(Te*N/64),W){let X=0;for(let ge=0;ge<g;ge++){let xe=i.c[$*g+ge];xe&&(X+=xe*es(s.worth(t,n,ae,ge)))}Te+=Math.trunc(Math.trunc(Math.trunc(X/i.n[$])*W/256)*u.read/2)}I[ae]=Te,Te>k&&(k=Te)}let Y=0;for(let ae=0;ae<h;ae++)d>>ae&1&&(O[ae]=Ay(I[ae]-k),Y+=O[ae]);let q=Math.trunc(r.u32()/4294967296*Y),K=-1;for(let ae=0;ae<h;ae++){let Te=O[ae];O[ae]=Math.trunc(Te*65536/Y),Te&&K<0&&(q<Te?K=ae:q-=Te)}let me=a?uu(a.dice):0;if(a&&(ka(b,"stray",me<v),(m<=-15||a.shook>0)&&ka(b,"panic",me>=v&&me<_)),a&&me<_){let ae=[];for(let Te=0;Te<h;Te++)d>>Te&1&&ae.push(Te);K=ae[a.dice.u32()%ae.length],M.off=!0}return M.move=K,M.forced=!1,M.p=O,M}var Ly=(s,e)=>{for(let t in e){let n=s[t]??=[0,0];n[0]+=e[t][0],n[1]+=e[t][1]}return s},Ny=s=>4*(es(s[0])-es(s[1]))+es(s[2]);function du(s,e,t,n,i={}){let r=s.manifest,a=e.length,o=a===2&&!!s.read,c=new ui(n),l=new ui(Er(Buffer.from(n).toString("hex"),"kit")),h=()=>c.u32(),f=e.map(()=>o?Ry(r):null),u=t.map(()=>({})),d=t.map(w=>w.gen?{gen:w.gen,dice:l,view:null,spell:-1,shook:0}:null),m=[],y=s.start(t.map(w=>({kind:w.kind,marks:[...w.marks],boost:[...w.boost],unlocks:w.unlocks}))),x=null,p=0;for(;!(x=s.over(y));){if(p++>=r.maxBeats)throw new Error("did not end in maxBeats");let w=e.map((g,M)=>Py(s,g,y,M,f[M],c,d[M],i.explore===M?14:0)),b=o?[s.read(y,0)[0],s.read(y,1)[0]]:null;y=s.play(y,w.map(g=>g.move),h,r.knobs?w.map(g=>g.knobs):void 0);for(let g of w)if(m.push(g.move&255),g.knobs)for(let M of g.knobs)m.push(M+100);if(o)for(let g=0;g<2;g++)w[1-g].forced||Cy(f[g],r,b[g],w[1-g].move,e[g].nature.forget);for(let g=0;g<a;g++)if(d[g]){Ly(u[g],w[g].did);let M=Ny(s.signal(y,g));d[g].shook=M<0?2:d[g].shook-1}i.beat&&i.beat(y,w)}let _=e.map((w,b)=>es(x.score[b])),E=Math.max(..._),v=_.indexOf(E);return{winner:_.lastIndexOf(E)===v?v:-1,counts:u,score:_,beats:p,moves:Buffer.from(m),state:y}}var It=0,Ot=1;var ts=3,Ar=4,bn=5,za=6;var Dy=[[["Return Cut",[Ht,ot],ts,It],["Cut and Point",[ot,ft],It,Ot],["Answer, Cut, Point",[Ht,ot,ft],ts,Ot],["Mirror Fall",[Ht,ot,St],ts,It]],[["False Blade",[ln,ot],bn,It],["Boot and Blade",[St,ft],It,Ot],["Twin Storm",[ln,ot,ot],bn,It],["Crossing Swallows",[St,ft,ot],It,Ot]],[["Step and Throw",[Ct,ft],bn,Ot],["Empty Hand",[ln,ft],bn,Ot],["Three Lies",[ln,Ct,ft],bn,Ot],["Vanishing Star",[$t,Ct,ft],Ar,Ot]],[["Slip and Stab",[$t,ft],Ar,Ot],["Long Step",[Ct,ft],bn,Ot],["Two Tides",[Ct,ft,ft],bn,Ot],["Dragon Tail",[ft,Ct,ft],Ot,bn]],[["Push and Shoot",[St,ft],It,Ot],["Steady Shot",[Nn,ft],za,Ot],["Running Fire",[Ct,ft,ft],bn,Ot],["Turn and Loose",[ot,Ct,ft],It,Ot]],[["Door of Light",[ft,ot],Ot,It],["Spark",[Nn,ft],za,Ot],["Falling Star",[ft,ot,St],Ot,It],["Comet",[Nn,ft,ft],za,Ot]],[["Charge",[Ct,ot],bn,It],["Run Through",[ft,ot],Ot,It],["Run Down",[Ct,ot,ot],bn,It],["Red Mist",[ft,ot,ot],Ot,It]],[["Slip Kick",[$t,St],Ar,It],["Breath and Heel",[Nn,St],za,It],["Slip, Palm, Kick",[$t,ot,St],Ar,It],["Still Water",[Nn,$t,St],za,Ar]],[["Behind You",[$t,ot],Ar,It],["Bluff",[ln,ot],bn,It],["Double Down",[ln,ot,ot],bn,It],["Last Card",[Ht,ot,ot],ts,It]],[["Shield Shove",[Kt,St],ts,It],["Stand and Swing",[Kt,ot],ts,It],["Judgement",[Kt,St,ot],ts,It],["Cathedral Bell",[Kt,ot,St],ts,It]]].map(s=>s.map(([e,t,n,i],r)=>({name:e,seq:t,skills:[n,i],tier:r}))),Uy=[[0,10],[0,10],[0,10,25],[0,10,40]],Fy=[[7,10,19,0,27,-6,5,-30,-16,-29],[-30,15,-30,-21,-24,1,31,-30,-29,-19],[-30,24,-30,19,15,32,15,-30,-24,-9]].map(s=>Int32Array.from(s)),Oy=s=>s.seq.length;function lc(s,e){return Dy[s].filter((t,n)=>e>>n&1).map(t=>{let n=Uy[t.tier],i=t.seq.map((r,a)=>a===0?0:(a===Oy(t)-1?n[n.length-1]:n[1])+Fy[Math.max(0,t.tier-1)][s]);return{...t,bonus:i}})}var fi=(s,e,t,n,i,r,a,o,c,l,h,f,u,d)=>({focus:s,instinct:e,learn:t,docility:n,pull:i,hunger:r,caution:a,read:o,forget:c,flair:l,love1:h,love2:f,patience:u,nerve:d}),cc=[{name:"Avalanche",line:"One big answer to every question.",t:fi(64,87,40,40,45,22,14,8,20,24,Ni,Qi,215,150),start:[["always",Ni,1.5],["iAmRaised",Qi,.9],["always",Ht,-.8],["always",St,-.4],["iAmBehind",Ni,.6]]},{name:"Glacier",line:"Gives nothing. Waits for you to be tired.",t:fi(66,100,34,30,45,16,18,8,20,16,Kt,Nn,235,170),start:[["always",Kt,1.4],["always",Ni,-.9],["rivalJustAttacked",Ht,.8],["rivalStaminaLow",ot,1],["rivalStaminaLow",ft,1],["always",Nn,.5],["iAmAhead",Kt,.6]]},{name:"Mirror",line:"Becomes the answer to whoever is in front.",t:fi(56,37,60,80,20,18,18,22,40,6,Ht,St,215,128),start:[["always",Ht,.3],["rivalJustAttacked",Ht,.7],["rivalJustDefended",St,.7]]},{name:"Trickster",line:"You saw the sword go up. You saw wrong.",t:fi(56,40,52,45,30,18,16,14,30,30,ln,Ct,205,128),start:[["always",Ni,1.3],["iAmRaised",ln,1.4],["always",Ct,.7],["always",Kt,-.9]]},{name:"Monk",line:"Breathes. Steps once. Cuts once.",t:fi(78,42,36,60,45,16,20,10,20,12,Nn,$t,240,200),start:[["always",$t,1.3],["always",Nn,.9],["rivalRaised",$t,.6],["always",Ni,-.8],["always",St,-.5]]},{name:"Gambler",line:"Losing? Good. Now it gets interesting.",t:fi(44,51,64,50,25,24,8,6,60,20,Ht,Qi,190,70),start:[["always",Ht,1.4],["iAmBehind",Ni,1.4],["iAmBehind",Ht,.7],["iAmBehind",Kt,-1.5],["always",Kt,-1]]},{name:"Shadow",line:"Never where the last cut landed.",t:fi(64,85,40,45,45,16,22,14,25,24,Ct,ft,220,150),start:[["always",Ct,.6],["always",ft,1.4],["near",Ct,.9],["near",ot,-.7],["iWasJustHurt",Ct,.8],["always",$t,.7],["rivalRaised",Ct,.6],["always",St,-.6]]},{name:"Berserker",line:"Forward. Always forward.",t:fi(66,70,64,25,30,18,16,12,20,26,ot,St,180,110),start:[["always",ot,.5],["near",ot,.4],["always",Kt,-1.6],["always",$t,-1.2],["always",Ct,.5],["near",Ct,-1.5],["always",Ht,-1],["iWasJustHurt",ot,.7],["again",ot,.4]]},{name:"Scholar",line:"Writes down everything you do.",t:fi(58,48,44,70,30,16,18,16,12,4,ft,Ht,230,140),start:[["always",ft,.8],["always",Kt,.5],["late",Ht,.7],["late",St,.4]]},{name:"Showman",line:"Would rather lose well than win ugly.",t:fi(52,82,50,65,30,20,12,10,35,40,St,ln,205,100),start:[["always",St,1.1],["near",St,.3],["rivalJustDefended",St,.6],["always",Ct,.3],["iAmRaised",ln,.6],["iAmAhead",Ni,.9],["always",Kt,-.6]]}];var Mw=Object.fromEntries(cc.map((s,e)=>[s.name,e])),pu=[{name:"Samurai",weapon:"Katana",mind:"Mirror",far:100,near:100,x:{[Ht]:115},take:{}},{name:"Ronin",weapon:"Dual katanas",mind:"Showman",far:85,near:108,x:{[ot]:120,[St]:105},take:{[Kt]:115}},{name:"Ninja",weapon:"Shuriken",mind:"Trickster",far:125,near:88,x:{[ln]:112},take:{[$t]:80}},{name:"Spearman",weapon:"Spear",mind:"Shadow",far:120,near:88,x:{[ft]:115},take:{}},{name:"Archer",weapon:"Bow",mind:"Scholar",far:122,near:82,x:{[ft]:110},take:{[Ct]:70}},{name:"Mage Knight",weapon:"Magic sword",mind:"Avalanche",far:100,near:92,x:{[lu]:135},take:{}},{name:"Berserker",weapon:"Greatsword",mind:"Berserker",far:95,near:105,x:{[Qi]:125,[ot]:106},take:{[$t]:115}},{name:"Monk",weapon:"Bare hands",mind:"Monk",far:50,near:108,x:{[St]:130},take:{[$t]:60},regen:1},{name:"Assassin",weapon:"Daggers",mind:"Gambler",far:65,near:112,x:{[ln]:120},take:{[$t]:70}},{name:"Paladin",weapon:"Hammer",mind:"Glacier",far:90,near:100,x:{[Qi]:120},take:{[Kt]:65,[Ct]:115}}],Sw=Int32Array.from([95,104,94,87,92,107,104,100,105,105]);var qp=s=>cc.find(e=>e.name===pu[s%pu.length].mind).t;var By=["abs","trunc","floor","ceil","round","min","max","sign","imul","clz32","sqrt"],mu=(function(s){"use strict";let e,t={},n={alloc:()=>null,isBuffer:()=>!1};{let f=(()=>{let d=["CUT","THRUST","RAISE","SMASH","FEINT","GUARD","PARRY","DODGE","KICK","STEP","BREATHE","ENERGY","OPEN"],[m,y,x,p,_,E,v,w,b,g,M,L,T]=d.map((B,F)=>F),R=12,N=[10,13,8,16,8,4,10,10,9,4,0,0,0],I={hp:100,stamina:100,posture:100,maxBeats:48,stamRegen:4,postRegen:2,breatheStam:30,breathePost:14,staggerReset:50,staleDamagePct:30,staleStamina:5},O=[[3,8,9,5,5,1,0,3,9,0,11,13],[3,5,7,5,4,1,0,0,6,8,8,10],[0,0,0,0,0,0,0,0,0,0,0,0],[20,20,22,13,12,7,0,0,20,0,24,30],[6,6,10,4,5,1,13,12,9,7,11,14],[0,0,0,0,0,0,0,0,0,0,0,0],[10,9,0,15,0,0,0,0,0,0,0,0],[0,9,0,12,0,0,0,0,7,0,0,0],[0,0,7,0,0,7,10,0,3,0,7,8],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]],k=[[0,0,0,4,4,0,0,0,0,9,0,0],[9,5,9,6,6,1,0,0,9,10,10,13],[0,0,0,0,0,0,0,0,0,0,0,0],[14,14,15,10,9,5,0,0,14,16,17,22],[5,5,7,4,4,1,9,8,7,8,8,11],[0,0,0,0,0,0,0,0,0,0,0,0],[0,4,0,13,0,0,0,0,0,0,0,0],[0,3,0,9,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,5,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]],$=[[8,6,4,0,4,10,0,4,6,0,6,0],[4,4,4,0,4,7,0,0,5,5,5,0],[0,0,0,0,0,0,0,0,0,0,0,0],[18,18,20,20,12,42,0,0,18,0,20,0],[4,4,6,0,4,6,16,10,6,5,6,0],[2,2,0,0,0,0,0,0,0,0,0,0],[26,22,0,44,0,0,0,0,0,0,0,0],[0,10,0,20,0,0,0,0,12,0,0,0],[0,0,20,0,0,38,26,0,6,0,12,0],[0,0,0,10,0,0,0,0,5,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]],W=[22,22,24,20,22,9,15,3,22,11,24,12,30],Y=[16,16,18,14,16,24,12,0,16,6,16,10,0],q=[5,6,0,9,4,0,0,0,0,0,0],K=[4,4,0,10,4,0,0,0,4,0,0],me=(B,F,z)=>{let A=B.map((S,P)=>[...S.slice(0,11),P<11?z[P]:0,S[11]]);return A.splice(11,0,F),A},ae=$.map((B,F)=>F===m||F===b?B.map((z,A)=>A===g?6:0):B.map(z=>s.trunc(z*7/10))),Te=q.map((B,F)=>F===0?0:B),X=[me(k,W,Te),me(O,W,q)],ge=[me(ae,Y,K),me($,Y,K)],xe=["Attack","Reach","Power","Defend","Dodge","Speed","Energy"],ve=[0,1,2,2,5,3,3,4,0,5,6,6,3],he=Object.freeze({off:[new Int32Array(13).fill(100),new Int32Array(13).fill(100)],take:new Int32Array(13).fill(100),all:100,shake:100,lean:new Int32Array(13),charge:100,regen:0,combos:[]}),we={breakBalance:6,kick:7,kickBalance:14},Ye=new Int32Array(338),D=new Int32Array(338);for(let B=0;B<2;B++)for(let F=0;F<13;F++)for(let z=0;z<13;z++)Ye[B*169+F*13+z]=X[B][F][z],D[B*169+F*13+z]=ge[B][F][z];let Z=new Int32Array(338);for(let B=0;B<2;B++)for(let F=0;F<13;F++)for(let z=0;z<13;z++)Z[B*169+F*13+z]=4*(Ye[B*169+F*13+z]-Ye[B*169+z*13+F])+D[B*169+F*13+z]-D[B*169+z*13+F];let ee=B=>B===m||B===y||B===p||B===_||B===L||B===g,_e=(B,F)=>F===m||F===b||F===p||F===_?1:B,Le=(B,F,z)=>F===b&&ee(z)?we.kick:Ye[_e(B,F)*169+F*13+z],fe=(B,F,z)=>F===b&&ee(z)?we.kickBalance:D[_e(B,F)*169+F*13+z];function de(B,F,z,A=!1){let S=A?Le(B,F,z):Ye[B*169+F*13+z],P=Ye[B*169+z*13+F];if(F===m||F===y||F===p||F===_||F===L||F===b)return S>=3&&P<12;let ie=et(z)||z===b;return F===v||F===w||F===E?ie&&P<=1:F===x?z!==b&&P<12:F===T?!1:P<4}let Ue=(...B)=>{let F=createHash("sha256");for(let z of B)F.update(z);return F.digest()};function Ze(...B){return Ue(B.join("|"))}class ke{constructor(F){let z=n.isBuffer(F)||F instanceof Uint8Array?n.from(F):Ue(String(F));this.a=(z.readUInt32LE(0)^z.readUInt32LE(16))>>>0,this.b=(z.readUInt32LE(4)^z.readUInt32LE(20))>>>0,this.c=(z.readUInt32LE(8)^z.readUInt32LE(24))>>>0,this.d=(z.readUInt32LE(12)^z.readUInt32LE(28))>>>0;for(let A=0;A<12;A++)this.u32()}u32(){let F=(this.a+this.b>>>0)+this.d>>>0;return this.d=this.d+1>>>0,this.a=(this.b^this.b>>>9)>>>0,this.b=this.c+(this.c<<3>>>0)>>>0,this.c=(this.c<<21|this.c>>>11)>>>0,this.c=this.c+F>>>0,F}below(F){return this.u32()%F}}function We(){return{hp:[I.hp,I.hp],st:[I.stamina,I.stamina],po:[I.posture,I.posture],raised:[0,0],open:[0,0],last:[T,T],hurt:[0,0],rep:[0,0],en:[0,0],load:[he,he],prog:[[0,0,0,0],[0,0,0,0]],next:[0,0],near:0,beat:0}}function He(B,F){if(B.open[F])return 0;let z=B.st[F];if(B.raised[F])return(z>=N[p]?1<<p:0)|1<<_;let A=1<<M;return B.en[F]>=100&&(A|=1<<L),z>=N[m]&&B.near&&(A|=1<<m),z>=N[m]&&!B.near&&(A|=1<<m),z>=N[y]&&(A|=1<<y),z>=N[x]+N[_]&&(A|=1<<x),z>=N[E]&&(A|=1<<E),z>=N[v]&&(A|=1<<v),z>=N[w]&&(A|=1<<w),z>=N[b]&&(B.near||B.next[F]>>b&1)&&(A|=1<<b),z>=N[g]&&(A|=1<<g),A}let et=B=>B===m||B===y||B===p||B===_||B===L;function H(B,F,z,A,S){let P=B.near,ie=P*169,J=[F,z];S.mv[0]=F,S.mv[1]=z;let ye=0,Ee=A.u32(),te=[0,0],oe=[!1,!1];for(let j=0;j<2;j++){S.combo[j]=-1,S.stage[j]=0;let U=B.load[j].combos;for(let Q=0;Q<U.length;Q++){let ue=B.prog[j][Q];ue&&U[Q].seq[ue]===J[j]&&(oe[j]=!0,(S.combo[j]<0||U[Q].bonus[ue]>=te[j])&&(te[j]=U[Q].bonus[ue],S.combo[j]=Q,S.stage[j]=ue))}}for(let j=0;j<2;j++)B.rep[j]=!oe[j]&&J[j]===B.last[j]&&J[j]!==M&&J[j]!==g&&J[j]!==T?s.min(2,B.rep[j]+1):0;for(let j=0;j<2;j++){let U=J[j],Q=J[1-j],ue=oe[j]?Le(P,U,Q):Ye[ie+U*13+Q],Me=oe[j]?fe(P,U,Q):D[ie+U*13+Q],Se=B.load[j],Pe=B.load[1-j];if(ue=ue?s.max(1,s.trunc((ue*Se.off[P][U]*Pe.take[Q]/100*Pe.all+5e3)/1e4)):0,Me=s.trunc((Me*Se.off[P][U]*Pe.take[Q]/100*Se.shake+5e3)/1e4),B.rep[j]){let Be=100-I.staleDamagePct*B.rep[j];ue=s.trunc(ue*Be/100),Me=s.trunc(Me*Be/100)}te[j]&&(ue=s.trunc((ue*(100+te[j])+50)/100)||(ue?1:0),Me=s.trunc((Me*(100+te[j])+50)/100)),ue>1&&(ue=s.max(1,s.trunc((ue*(80+(Ee>>>j*8&255)%41)+50)/100))),S.dmg[j]=ue,S.pos[j]=Me,S.self[j]=U===v&&!et(Q)&&Q!==b||U===p&&(Q===w||Q===g&&P)?10:0}for(let j=0;j<2;j++){let U=J[j],Q=J[1-j];B.hp[j]=s.max(0,B.hp[j]-S.dmg[1-j]),B.en[j]=U===L?0:s.min(100,B.en[j]+s.trunc((3+s.trunc((S.dmg[0]+S.dmg[1])/2)+(U===M?8:0))*B.load[j].charge/100)),B.hurt[j]=S.dmg[1-j]>=4?1:0,B.st[j]=s.min(I.stamina,s.max(0,B.st[j]-N[U]-I.staleStamina*B.rep[j])+I.stamRegen+B.load[j].regen+(U===M?I.breatheStam:U===T?12:U===g?4:0));let ue=B.po[j]-S.pos[1-j]-S.self[j];B.raised[j]=U===x&&Q!==b?1:0,U!==x&&(B.raised[j]=0),ue<=0?(B.open[j]=1,B.raised[j]=0,B.po[j]=I.staggerReset,ye|=1<<j):(B.open[j]=0,B.po[j]=s.min(I.posture,ue+I.postRegen+(U===M?I.breathePost:0))),B.last[j]=U}for(let j=0;j<2;j++){let U=B.load[j].combos,Q=B.prog[j];if(B.next[j]=0,S.done[j]=-1,S.broke[j]=0,!U.length)continue;let ue=de(P,J[j],J[1-j],oe[j])&&!B.open[j],Me=!1;for(let Se=0;Se<U.length;Se++){let Pe=U[Se].seq,Be=!0;Q[Se]&&(Pe[Q[Se]]===J[j]?(Be=!1,ue?(Me=!0,++Q[Se]===Pe.length&&(Q[Se]=0,(S.done[j]<0||Pe.length>U[S.done[j]].seq.length)&&(S.done[j]=Se))):Q[Se]=0):Q[Se]=0),Be&&ue&&Pe[0]===J[j]&&(Q[Se]=1),Q[Se]&&(B.next[j]|=1<<Pe[Q[Se]])}oe[j]&&!Me&&(S.broke[j]=1,B.open[j]||(B.po[j]-=we.breakBalance,B.po[j]<1&&(B.po[j]=1)))}let Re=!P&&(oe[0]&&_e(0,F)||oe[1]&&_e(0,z));return F===g||z===g?B.near=P?0:1:!P&&(F===p||z===p||F===_||z===_)||Re?B.near=1:P&&(F===b&&S.dmg[0]||z===b&&S.dmg[1])&&(B.near=0),B.beat++,S.staggered=ye,S}let Ie=()=>({mv:[0,0],dmg:[0,0],pos:[0,0],self:[0,0],staggered:0,combo:[-1,-1],stage:[0,0],done:[-1,-1],broke:[0,0]});function re(B){return B.hp[0]<=0||B.hp[1]<=0||B.beat>=I.maxBeats}function be(B){return B.hp[0]===B.hp[1]?-1:B.hp[0]>B.hp[1]?0:1}function pe(B,F,z){let A=s.max(z.dmg[0],z.dmg[1]);return z.staggered?32:A>=13?30:A>=6?21:B===x||F===x?18:14}return{CUT:m,THRUST:y,RAISE:x,SMASH:p,FEINT:_,GUARD:E,PARRY:v,DODGE:w,KICK:b,STEP:g,BREATHE:M,ENERGY:L,OPEN:T,ENGINE_VERSION:4,MOVES:d,NM:R,COST:N,RULES:I,DMG:X,SKILLS:xe,SKILL_OF:ve,NOLOAD:he,COMBO:we,PAY:Z,chainD:Le,chainP:fe,connects:de,sha256:Ue,seedFrom:Ze,Rng:ke,newState:We,legalMask:He,isAttack:et,step:H,newOut:Ie,finished:re,winner:be,beatTenths:pe,POS:ge}})();t.engine=f}{let f=(()=>{let{NM:u,MOVES:d,OPEN:m,CUT:y,THRUST:x,RAISE:p,SMASH:_,FEINT:E,GUARD:v,PARRY:w,DODGE:b,KICK:g,STEP:M,BREATHE:L,ENERGY:T,NOLOAD:R,PAY:N,legalMask:I,Rng:O,newState:k,newOut:$,step:W,finished:Y,winner:q,beatTenths:K,sha256:me,ENGINE_VERSION:ae}=t.engine,Te=4,X=256,ge=1024,xe=["always","near","iAmRaised","rivalRaised","myStaminaLow","rivalStaminaLow","myPostureLow","rivalPostureLow","rivalOpen","iAmBehind","iAmAhead","myHpLow","rivalHpLow","rivalJustAttacked","rivalJustDefended","iWasJustHurt","late","myEnergyReady","rivalEnergyReady","rivalInCombo","myComboNext","again"],ve=xe.length,he=Object.fromEntries(xe.map((B,F)=>[B,F])),we=B=>B===y||B===x||B===_||B===E||B===T,Ye=B=>B===v||B===w||B===b,D=(()=>{let B=P=>{let ie=1n<<BigInt(P.toString(2).length+1>>1);for(;;){let J=ie+P/ie>>1n;if(J>=ie)return ie;ie=J}},F=60n,z=[],A=2n<<F;for(let P=0;P<8;P++)A=B(A<<F),z.push(A);let S=new Int32Array(256);for(let P=0;P<256;P++){let ie=1n<<F;for(let J=0;J<8;J++)P&128>>J&&(ie=ie*z[J]>>F);S[P]=Number(ie>>F-16n)}return S})(),Z=B=>{let F=B<-4096?-4096:B,z=F>>8;return s.trunc(D[F&255]/(1<<-z))};function ee(B,F,z){let A=1-F,S=0,P=B.hp[F]-B.hp[A];return z[S++]=0,B.near&&(z[S++]=1),B.raised[F]&&(z[S++]=2),B.raised[A]&&(z[S++]=3),B.st[F]<30&&(z[S++]=4),B.st[A]<30&&(z[S++]=5),B.po[F]<40&&(z[S++]=6),B.po[A]<40&&(z[S++]=7),B.open[A]&&(z[S++]=8),P<=-15&&(z[S++]=9),P>=15&&(z[S++]=10),B.hp[F]<30&&(z[S++]=11),B.hp[A]<30&&(z[S++]=12),we(B.last[A])&&(z[S++]=13),Ye(B.last[A])&&(z[S++]=14),B.hurt[F]&&(z[S++]=15),B.beat>=24&&(z[S++]=16),B.en[F]>=100&&(z[S++]=17),B.en[A]>=100&&(z[S++]=18),B.next[A]&&(z[S++]=19),S}let _e=288;function Le(B,F,z){let A=1-F,S=B.open[A]?2:B.raised[A],P=we(B.last[A])?1:Ye(B.last[A])?2:0;return z[0]=(((((B.near*2+B.raised[F])*3+S)*2+(B.st[F]<30?1:0))*2+(B.st[A]<30?1:0))*2+(B.po[F]<40?1:0))*3+P,1}let fe=7,de=(B,F)=>B.raised[F]?5:B.next[F]?6:B.st[F]<30?4:B.raised[1-F]?3:B.near?B.hurt[F]?2:1:0,Ue=["focus","instinct","learn","docility","pull","hunger","caution","read","forget","flair","love1","love2","patience","nerve"];class Ze{constructor(F,z,A="lin"){this.id=F,this.temper={...z},this.mode=A,this.nf=A==="lin"?ve:_e+1,this.feat=A==="lin"?ee:Le,this.anchor=new Int32Array(u*this.nf),this.skill=new Int32Array(u*this.nf),this.critic=new Int32Array(this.nf),this.lessons=[],this.sessions=0,this.spars=0,this.parent=n.alloc(32),this.w=new Int32Array(u*this.nf),this.useHabit=!0,this.load=R,this.sync()}sync(){for(let F=0;F<this.w.length;F++)this.w[F]=(this.anchor[F]+this.skill[F])*ge;if(this.mode==="lin")for(let F of this.lessons)this.w[F.move*ve+F.when]+=F.bits*ge;return this}clone(){let F=new Ze(this.id,this.temper,this.mode);return F.anchor.set(this.anchor),F.skill.set(this.skill),F.critic.set(this.critic),F.lessons=this.lessons.map(z=>({...z})),F.sessions=this.sessions,F.spars=this.spars,F.parent=n.from(this.parent),F.useHabit=this.useHabit,F.load=this.load,F.sync()}serialize(){let F=u*this.nf,z=n.alloc(44+Ue.length+F*4+this.nf*2+20),A=0;z.write("LFMD",0),z[4]=Te,z[5]=this.mode==="lin"?0:1,z[6]=this.id,z[7]=this.lessons.length,z.writeUInt16LE(this.sessions,8),z.writeUInt16LE(this.spars,10),A=12,this.parent.copy(z,A),A+=32;for(let S of Ue)z[A++]=this.temper[S];for(let S of[this.anchor,this.skill,this.critic])for(let P of S)z.writeInt16LE(P,A),A+=2;return this.lessons.forEach((S,P)=>{z[A+P*4]=S.when,z[A+P*4+1]=S.move,z.writeInt16LE(S.bits,A+P*4+2)}),z}static parse(F){if(F.toString("latin1",0,4)!=="LFMD"||F[4]!==Te)throw new Error("not a mind file");let z={},A=44;for(let P of Ue)z[P]=F[A++];let S=new Ze(F[6],z,F[5]?"tab":"lin");S.sessions=F.readUInt16LE(8),S.spars=F.readUInt16LE(10),S.parent=n.from(F.subarray(12,44));for(let P of[S.anchor,S.skill,S.critic])for(let ie=0;ie<P.length;ie++)P[ie]=F.readInt16LE(A),A+=2;for(let P=0;P<F[7];P++)S.lessons.push({when:F[A+P*4],move:F[A+P*4+1],bits:F.readInt16LE(A+P*4+2)});return S.sync()}hash(){return me(this.serialize())}}let ke=()=>({c:new Int32Array(fe*13),n:new Int32Array(fe)});function We(B,F,z,A){let S=F*13;for(let P=0;P<13;P++)B.c[S+P]-=s.trunc(B.c[S+P]*A/256);B.c[S+z]+=256,B.n[F]=B.n[F]-s.trunc(B.n[F]*A/256)+256}let He=new Int32Array(u),et=new Float64Array(u);function H(B,F,z,A,S,P,ie,J,ye){let Ee=I(F,z);if(!Ee)return m;let{w:te,nf:oe}=B,Re=B.temper,j=-1e9,U=F.hp[1-z]-F.hp[z]>=15?s.trunc(Re.focus*(128+Re.nerve)/256):Re.focus,Q=0,ue=0,Me=0,Se=F.near*169,Pe=ye?new Int32Array(u):null;if(B.useHabit&&Re.read&&A){let Ae=1-z;ue=de(F,Ae),Q=F.open[Ae]?0:s.trunc(256*A.n[ue]/(A.n[ue]+768))}for(let Ae=0;Ae<u;Ae++)if(Ee>>Ae&1){let Ce=Ae===F.last[z]?te[Ae*oe+oe-1]:0;F.next[z]>>Ae&1&&(Ce+=te[Ae*oe+oe-2]);for(let $e=0;$e<ie;$e++)Ce+=te[Ae*oe+P[$e]];if(Ce=s.trunc(Ce/ge)+B.load.lean[Ae],Ce=s.trunc(Ce*U/64),Q){let $e=0;for(let tn=0;tn<13;tn++)$e+=A.c[ue*13+tn]*N[Se+Ae*13+tn];$e=s.trunc($e/A.n[ue]);let bt=s.trunc(s.trunc($e*Q/256)*Re.read/2);Ce+=bt,Pe&&(Pe[Ae]=bt)}He[Ae]=Ce,Ce>j&&(j=Ce)}let Be=0;for(let Ae=0;Ae<u;Ae++)Ee>>Ae&1?(et[Ae]=Z(He[Ae]-j),Be+=et[Ae]):et[Ae]=0;let ce=s.trunc(S.u32()/4294967296*Be),qe=-1;for(let Ae=0;Ae<u;Ae++)J&&(J[Ae]=s.trunc(et[Ae]*65536/Be)),et[Ae]&&qe<0&&(ce<et[Ae]?qe=Ae:ce-=et[Ae]);return ye&&(ye.ctx=ue,ye.conf=Q,ye.habitBits=Pe?Pe[qe]:0,ye.pick=qe,ye.parts=Array.from(P.slice(0,ie),Ae=>{let Ce=0,$e=0;for(let bt=0;bt<u;bt++)Ee>>bt&1&&(Ce+=te[bt*oe+Ae],$e++);return[Ae,s.trunc((te[qe*oe+Ae]-Ce/$e)/ge)]})),qe}let Ie=[new Int32Array(24),new Int32Array(24)],re=[new Float64Array(u),new Float64Array(u)];function be(B,F,z,A={}){let S=new O(z),P=k([B,F]),ie=$(),J=[B,F],ye=[A.habits?.[0]??ke(),A.habits?.[1]??ke()],Ee=A.log?[]:null,te=[0,0],oe=0,Re=0,j=0,U=[0,0],Q=[0,0],ue=A.mix;for(P.load[0]=B.load??R,P.load[1]=F.load??R;!Y(P);){for(let ce=0;ce<2;ce++){let qe=J[ce];if(qe.script)te[ce]=P.open[ce]?m:qe.script(P,ce,S),A.watch&&A.watch(ce,P,te[ce]);else{let Ae=qe.feat(P,ce,Ie[ce]),Ce=A.why?{}:null;te[ce]=H(qe,P,ce,ye[ce],S,Ie[ce],Ae,re[ce],Ce),Ce&&te[ce]!==m&&A.why(ce,P,te[ce],Ce,re[ce],ye[ce]);let $e=A.rec?.[ce];$e&&te[ce]!==m&&$e.push(Ie[ce],Ae,re[ce],te[ce],P.last[ce],P.next[ce])}}let Se=de(P,1),Pe=de(P,0);ue&&(ue(0,P,te[0]),ue(1,P,te[1])),W(P,te[0],te[1],S,ie),A.after&&A.after(ie,P),te[1]!==m&&!J[0].script&&We(ye[0],Se,te[1],J[0].temper.forget),te[0]!==m&&!J[1].script&&We(ye[1],Pe,te[0],J[1].temper.forget);for(let ce=0;ce<2;ce++){let qe=A.rec?.[ce];qe&&te[ce]!==m?qe.reward(ie,ce,te[ce],J[ce].temper):qe&&qe.late(ie,ce,J[ce].temper)}oe+=K(te[0],te[1],ie);let Be=P.hp[0]-P.hp[1];Be&&s.sign(Be)!==j&&(j&&Re++,j=s.sign(Be)),-Be>U[0]&&(U[0]=-Be),Be>U[1]&&(U[1]=Be),Ee&&Ee.push(P.beat,P.near,te[0],te[1],P.hp[0],P.hp[1],P.st[0],P.st[1],P.po[0],P.po[1],ie.dmg[0],ie.dmg[1],ie.staggered)}let Me=q(P);if(A.rec)for(let Se=0;Se<2;Se++)A.rec[Se]?.finish(Me<0?0:Me===Se?1:-1,J[Se].temper);return{win:Me,beats:P.beat,hp:[P.hp[0],P.hp[1]],tenths:oe,leads:Re,comeback:Me<0?0:U[Me],log:Ee,ko:P.hp[0]<=0||P.hp[1]<=0,habits:ye}}function pe(B,F){let[z,A]=B.map(ie=>Ze.parse(ie)),S=be(z,A,F,{log:!0});return{moves:me(n.from(S.log)).toString("hex"),receipt:me(n.from([ae,Te]),me(B[0]),me(B[1]),F,n.from(S.log)).toString("hex"),win:S.win}}return{MIND_VERSION:Te,Q:X,TQ:ge,FEATURES:xe,NF:ve,F:he,EXP2:D,linFeatures:ee,NT:_e,tabFeatures:Le,NCTX:fe,TEMP_KEYS:Ue,Mind:Ze,newHabits:ke,decide:H,duel:be,replayHash:pe}})();t.mind=f}{let f=(()=>{let{CUT:u,THRUST:d,RAISE:m,SMASH:y,FEINT:x,GUARD:p,PARRY:_,DODGE:E,KICK:v,STEP:w,BREATHE:b,ENERGY:g}=t.engine,M=[{marks:5,land:10,name:"first pair"},{marks:10,land:10,name:"second pair"},{marks:25,land:20,name:"three hits"},{marks:40,land:30,name:"finisher"}],L=0,T=1,R=2,N=3,I=4,O=5,k=6,$=X=>M.reduce((ge,xe,ve)=>ge|(X>=xe.marks?1<<ve:0),0),W=[[["Return Cut",[_,u],N,L],["Cut and Point",[u,d],L,T],["Answer, Cut, Point",[_,u,d],N,T],["Mirror Fall",[_,u,v],N,L]],[["False Blade",[x,u],O,L],["Boot and Blade",[v,d],L,T],["Twin Storm",[x,u,u],O,L],["Crossing Swallows",[v,d,u],L,T]],[["Step and Throw",[w,d],O,T],["Empty Hand",[x,d],O,T],["Three Lies",[x,w,d],O,T],["Vanishing Star",[E,w,d],I,T]],[["Slip and Stab",[E,d],I,T],["Long Step",[w,d],O,T],["Two Tides",[w,d,d],O,T],["Dragon Tail",[d,w,d],T,O]],[["Push and Shoot",[v,d],L,T],["Steady Shot",[b,d],k,T],["Running Fire",[w,d,d],O,T],["Turn and Loose",[u,w,d],L,T]],[["Door of Light",[d,u],T,L],["Spark",[b,d],k,T],["Falling Star",[d,u,v],T,L],["Comet",[b,d,d],k,T]],[["Charge",[w,u],O,L],["Run Through",[d,u],T,L],["Run Down",[w,u,u],O,L],["Red Mist",[d,u,u],T,L]],[["Slip Kick",[E,v],I,L],["Breath and Heel",[b,v],k,L],["Slip, Palm, Kick",[E,u,v],I,L],["Still Water",[b,E,v],k,I]],[["Behind You",[E,u],I,L],["Bluff",[x,u],O,L],["Double Down",[x,u,u],O,L],["Last Card",[_,u,u],N,L]],[["Shield Shove",[p,v],N,L],["Stand and Swing",[p,u],N,L],["Judgement",[p,v,u],N,L],["Cathedral Bell",[p,u,v],N,L]]].map(X=>X.map(([ge,xe,ve,he],we)=>({name:ge,seq:xe,skills:[ve,he],tier:we}))),Y=[[0,10],[0,10],[0,10,25],[0,10,40]],q=[[7,10,19,0,27,-6,5,-30,-16,-29],[-30,15,-30,-21,-24,1,31,-30,-29,-19],[-30,24,-30,19,15,32,15,-30,-24,-9]].map(X=>Int32Array.from(X)),K=X=>X.seq.length;function me(X,ge){return W[X].filter((xe,ve)=>ge>>ve&1).map(xe=>{let ve=Y[xe.tier],he=xe.seq.map((we,Ye)=>Ye===0?0:(Ye===K(xe)-1?ve[ve.length-1]:ve[1])+q[s.max(0,xe.tier-1)][X]);return{...xe,bonus:he}})}function ae(X,ge){let xe=-1,ve=1e9;return W[X].forEach(he=>{let we=he.skills.map(D=>M[he.tier].marks-ge[D]),Ye=s.max(0,we[0])+s.max(0,we[1]);Ye>0&&Ye<ve&&(ve=Ye,xe=we[0]>we[1]?he.skills[0]:he.skills[1])}),xe}return{TIERS:M,tierOwn:$,COMBOS:W,BONUS:Y,ADJ:q,combosFor:me,goal:ae,open:(X,ge)=>W[X].reduce((xe,ve,he)=>xe|(ve.skills.every(we=>ge[we]>=M[ve.tier].marks)?1<<he:0),0)}})();t.combos=f}{let f=(()=>{let{CUT:u,THRUST:d,RAISE:m,SMASH:y,FEINT:x,GUARD:p,PARRY:_,DODGE:E,KICK:v,STEP:w,BREATHE:b,NM:g}=t.engine,{Mind:M,NF:L,F:T,Q:R}=t.mind,N=[["rivalOpen",y,1.5],["rivalOpen",u,1.6],["rivalOpen",m,1.4],["rivalOpen",d,1.2],["rivalOpen",p,-2.5],["rivalOpen",_,-2.5],["rivalOpen",E,-2.5],["myStaminaLow",b,2.2],["myStaminaLow",m,-.8],["rivalRaised",p,.5],["rivalRaised",_,.9],["rivalRaised",E,.9],["rivalRaised",w,.7],["rivalRaised",b,-1.6],["rivalRaised",m,-.8],["always",b,-1.4],["always",u,-2.2],["near",u,2.6],["always",d,.6],["near",d,-.6],["always",w,.5],["near",w,-1],["always",E,-.9],["always",_,-.5],["rivalJustAttacked",_,.4],["rivalJustAttacked",p,.2],["rivalJustDefended",v,.6],["again",u,-.6],["again",d,-.6],["again",_,-.4],["again",p,-.3],["myPostureLow",p,-.6],["myPostureLow",E,.4]],I=(W,Y,q,K,me,ae,Te,X,ge,xe,ve,he,we,Ye)=>({focus:W,instinct:Y,learn:q,docility:K,pull:me,hunger:ae,caution:Te,read:X,forget:ge,flair:xe,love1:ve,love2:he,patience:we,nerve:Ye}),O=[{name:"Avalanche",line:"One big answer to every question.",t:I(64,87,40,40,45,22,14,8,20,24,m,y,215,150),start:[["always",m,1.5],["iAmRaised",y,.9],["always",_,-.8],["always",v,-.4],["iAmBehind",m,.6]]},{name:"Glacier",line:"Gives nothing. Waits for you to be tired.",t:I(66,100,34,30,45,16,18,8,20,16,p,b,235,170),start:[["always",p,1.4],["always",m,-.9],["rivalJustAttacked",_,.8],["rivalStaminaLow",u,1],["rivalStaminaLow",d,1],["always",b,.5],["iAmAhead",p,.6]]},{name:"Mirror",line:"Becomes the answer to whoever is in front.",t:I(56,37,60,80,20,18,18,22,40,6,_,v,215,128),start:[["always",_,.3],["rivalJustAttacked",_,.7],["rivalJustDefended",v,.7]]},{name:"Trickster",line:"You saw the sword go up. You saw wrong.",t:I(56,40,52,45,30,18,16,14,30,30,x,w,205,128),start:[["always",m,1.3],["iAmRaised",x,1.4],["always",w,.7],["always",p,-.9]]},{name:"Monk",line:"Breathes. Steps once. Cuts once.",t:I(78,42,36,60,45,16,20,10,20,12,b,E,240,200),start:[["always",E,1.3],["always",b,.9],["rivalRaised",E,.6],["always",m,-.8],["always",v,-.5]]},{name:"Gambler",line:"Losing? Good. Now it gets interesting.",t:I(44,51,64,50,25,24,8,6,60,20,_,y,190,70),start:[["always",_,1.4],["iAmBehind",m,1.4],["iAmBehind",_,.7],["iAmBehind",p,-1.5],["always",p,-1]]},{name:"Shadow",line:"Never where the last cut landed.",t:I(64,85,40,45,45,16,22,14,25,24,w,d,220,150),start:[["always",w,.6],["always",d,1.4],["near",w,.9],["near",u,-.7],["iWasJustHurt",w,.8],["always",E,.7],["rivalRaised",w,.6],["always",v,-.6]]},{name:"Berserker",line:"Forward. Always forward.",t:I(66,70,64,25,30,18,16,12,20,26,u,v,180,110),start:[["always",u,.5],["near",u,.4],["always",p,-1.6],["always",E,-1.2],["always",w,.5],["near",w,-1.5],["always",_,-1],["iWasJustHurt",u,.7],["again",u,.4]]},{name:"Scholar",line:"Writes down everything you do.",t:I(58,48,44,70,30,16,18,16,12,4,d,_,230,140),start:[["always",d,.8],["always",p,.5],["late",_,.7],["late",v,.4]]},{name:"Showman",line:"Would rather lose well than win ugly.",t:I(52,82,50,65,30,20,12,10,35,40,v,x,205,100),start:[["always",v,1.1],["near",v,.3],["rivalJustDefended",v,.6],["always",w,.3],["iAmRaised",x,.6],["iAmAhead",m,.9],["always",p,-.6]]}];function k(W,Y="lin"){let q=O[W],K=new M(W,q.t,"lin"),me=(Te,X)=>{for(let[ge,xe,ve]of Te)K.anchor[xe*L+T[ge]]+=s.round(ve*R*X/64)};if(me(N,q.t.instinct),me(q.start,64),Y==="lin")return K.sync();let ae=new M(W,q.t,"tab");for(let Te=0;Te<2;Te++)for(let X=0;X<2;X++)for(let ge=0;ge<3;ge++)for(let xe=0;xe<2;xe++)for(let ve=0;ve<2;ve++)for(let he=0;he<2;he++)for(let we=0;we<3;we++){let Ye=(((((Te*2+X)*3+ge)*2+xe)*2+ve)*2+he)*3+we,D=["always",Te&&"near",X&&"iAmRaised",ge===1&&"rivalRaised",ge===2&&"rivalOpen",xe&&"myStaminaLow",ve&&"rivalStaminaLow",he&&"myPostureLow",we===1&&"rivalJustAttacked",we===2&&"rivalJustDefended"].filter(Boolean);for(let Z=0;Z<g;Z++){let ee=0;for(let _e of D)ee+=K.anchor[Z*L+T[_e]];ae.anchor[Z*ae.nf+Ye]=ee}}return ae.sync()}return{PERSONAS:O,birth:k,FIELD:()=>O.map((W,Y)=>k(Y))}})();t.personalities=f}{let f=(()=>{let{CUT:u,THRUST:d,RAISE:m,SMASH:y,FEINT:x,GUARD:p,PARRY:_,DODGE:E,KICK:v,STEP:w,BREATHE:b,ENERGY:g,OPEN:M,SKILL_OF:L}=t.engine,{NF:T,F:R,Q:N}=t.mind,{COMBOS:I,combosFor:O}=t.combos,{birth:k,PERSONAS:$}=t.personalities,W=Object.fromEntries($.map((he,we)=>[he.name,we])),Y=[{name:"Samurai",weapon:"Katana",mind:"Mirror",far:100,near:100,x:{[_]:115},take:{}},{name:"Ronin",weapon:"Dual katanas",mind:"Showman",far:85,near:108,x:{[u]:120,[v]:105},take:{[p]:115}},{name:"Ninja",weapon:"Shuriken",mind:"Trickster",far:125,near:88,x:{[x]:112},take:{[E]:80}},{name:"Spearman",weapon:"Spear",mind:"Shadow",far:120,near:88,x:{[d]:115},take:{}},{name:"Archer",weapon:"Bow",mind:"Scholar",far:122,near:82,x:{[d]:110},take:{[w]:70}},{name:"Mage Knight",weapon:"Magic sword",mind:"Avalanche",far:100,near:92,x:{[g]:135},take:{}},{name:"Berserker",weapon:"Greatsword",mind:"Berserker",far:95,near:105,x:{[y]:125,[u]:106},take:{[E]:115}},{name:"Monk",weapon:"Bare hands",mind:"Monk",far:50,near:108,x:{[v]:130},take:{[E]:60},regen:1},{name:"Assassin",weapon:"Daggers",mind:"Gambler",far:65,near:112,x:{[x]:120},take:{[E]:70}},{name:"Paladin",weapon:"Hammer",mind:"Glacier",far:90,near:100,x:{[y]:120},take:{[p]:65,[w]:115}}],q=Int32Array.from([95,104,94,87,92,107,104,100,105,105]),K={off:[36,20,60,20,20,24,10],shake:130,lean:4},me=he=>new Array(7).fill(he);function ae(he,we){let Ye=Y[he],D=[new Int32Array(13),new Int32Array(13)],Z=new Int32Array(13),ee=new Int32Array(13),_e=s.trunc(we.reduce((fe,de)=>fe+de,0)/7);for(let fe=0;fe<13;fe++){let de=L[fe],Ue=we[de]-50;for(let ke=0;ke<2;ke++)D[ke][fe]=s.trunc(s.trunc((ke?Ye.near:Ye.far)*(Ye.x[fe]??100)/100)*q[he]/100*(100+K.off[de]*Ue/50)/100);let Ze=fe===p||fe===_||fe===E||fe===w||fe===b;Z[fe]=fe===M?100:s.trunc((Ye.take[fe]??100)*(Ze?100-2*K.off[de]*Ue/50:100)/100),ee[fe]=fe===M?0:(we[de]-_e)*K.lean}let Le=s.trunc(100-(K.guardAll??0)*(we[3]-50)/50-(K.dodgeAll??0)*(we[4]-50)/50-(K.speedAll??0)*(we[5]-50)/50);return{off:D,take:Z,all:Le,shake:s.trunc(100+K.shake*(we[2]-50)/50),lean:ee,charge:s.trunc(100+2*K.off[6]*(we[6]-50)/50),regen:Ye.regen??0}}function Te(he,we=me(50),Ye=0){let D=k(W[Y[he].mind]);D.id=he;let Z=(ee,_e,Le)=>{D.anchor[_e*T+R[ee]]+=s.round(Le*N)};Z("always",g,.6),Z("rivalOpen",g,1.2),Z("rivalEnergyReady",p,.4),Z("rivalEnergyReady",E,.5),Y[he].far>110&&(Z("near",w,1),Z("always",d,.4)),Y[he].far<80&&(Z("always",w,.9),Z("near",w,-1.6),Z("always",d,-.5));for(let ee=0;ee<12;ee++)Z("myComboNext",ee,2);return D.own=Ye,X(D,we)}function X(he,we){return he.sk=[...we],he.load=ae(he.id,we),he.load.combos=O(he.id,he.own??0),he.sync()}return{FIGHTERS:Y,BAL:q,K,FLAT:me,loadout:ae,make:Te,setSkills:X,copy:he=>{let we=he.clone();return we.sk=[...he.sk],we.own=he.own,we},HOUSE:(he=50,we=0)=>Y.map((Ye,D)=>Te(D,me(he),we)),give:(he,we)=>(he.own=we,X(he,he.sk))}})();t.fighters=f}let i=t.engine,r=t.mind,a=t.fighters,o=t.combos,c=i.NM,l=(f,u)=>f.raised[u]?5:f.next[u]?6:f.st[u]<30?4:f.raised[1-u]?3:f.near?f.hurt[u]?2:1:0,h=new Int32Array(32);return e={manifest:{plug:1,stage:"stages/scarblade",prices:[{id:"signature",what:"name and colour your energy move",lofi:50}],id:"scarblade",name:"Scarblade",version:"1.0.0",facts:r.FEATURES,moves:i.MOVES,forced:i.OPEN,seats:2,skills:i.SKILLS,maxBeats:49,contexts:7,tags:["bold","bold","heavy","heavy","trick","guard","guard","slip","trick","move","rest","heavy",""]},start(f){let u=i.newState();return u.out=i.newOut(),u.skills=f.map(d=>d.marks.map((m,y)=>m+d.boost[y])),u.load=f.map((d,m)=>{let y=a.loadout(d.kind,u.skills[m]);return y.combos=o.combosFor(d.kind,d.unlocks),y}),u},see(f,u){let d=r.linFeatures(f,u,h);return Array.from(h.subarray(0,d))},seeMove:(f,u)=>[[r.NF-1,f.last[u]<c?1<<f.last[u]:0],[r.NF-2,f.next[u]]],open:(f,u)=>i.legalMask(f,u),lean:(f,u)=>f.load[u].lean,read:(f,u)=>[l(f,1-u),f.open[1-u]],worth:(f,u,d,m)=>i.PAY[f.near*169+d*13+m],play(f,u,d){return i.step(f,u[0],u[1],{u32:d},f.out),f},over:f=>i.finished(f)?{score:[f.hp[0],f.hp[1]]}:null,signal(f,u){let d=f.out,m=d.mv[1-u];return[d.dmg[u],d.dmg[1-u],d.pos[u]-d.pos[1-u]-d.self[u],d.dmg[1-u]<=1&&(d.dmg[u]>=3||i.isAttack(m)||m===i.KICK)]},credit(f,u){let d=f.out,m=i.SKILL_OF[d.mv[u]];return d.mv[u]===i.OPEN?null:[m,4*(d.dmg[u]-d.dmg[1-u])+d.pos[u]-d.pos[1-u]-d.self[u]-[1,5,-14,-5,0,4,-4][m]]},lead:(f,u)=>f.hp[u]-f.hp[1-u],newborn(f,u){let d=a.make(f);return{weights:Array.from(d.anchor),loves:[d.temper.love1,d.temper.love2]}},show:f=>({hp:f.hp,near:f.near,moves:f.out.mv,combo:f.out.done})},e})(Object.freeze(Object.fromEntries(By.map(s=>[s,globalThis.Math[s]]))));var zy=["samurai","ronin","ninja","spearman","archer","mage","berserker","monk","assassin","paladin"],Hy=s=>Buffer.from(typeof s=="string"?Uint8Array.from(atob(s),e=>e.charCodeAt(0)):s),Gy=s=>Buffer.from(Uint8Array.from(s.match(/../g)??[],e=>parseInt(e,16)));function Vy(s,e){let t=s.map(h=>({kind:h.kind,marks:h.marks,boost:h.boost,unlocks:h.unlocks,gen:h.gen})),n=s.map(h=>Ba.from(Hy(h.mind),qp(h.kind))),i=h=>({near:h.near,raised:[...h.raised],open:[...h.open],hp:[...h.hp],en:[...h.en]}),r=i(mu.start(t.map(h=>({kind:h.kind,marks:[...h.marks],boost:[...h.boost],unlocks:h.unlocks})))),a=null,o=[],c=du(mu,n,t,typeof e=="string"?Gy(e):Buffer.from(e),{beat:(h,f)=>{let u=h.out,d={m:[...u.mv],dmg:[...u.dmg],pos:[...u.pos],stag:u.staggered,pre:r,near:h.near,raised:[...h.raised],hp:[...h.hp],st:[...h.st],po:[...h.po],en:[...h.en],combo:[...u.combo],stage:[...u.stage],done:[...u.done],broke:[...u.broke]};d.why=f.map((m,y)=>{if(m.forced||!m.p)return null;let x=n[y],p=x.nf,_=[];for(let v=0;v<x.nm;v++)m.p[v]>0&&_.push(v);let E=m.facts.map(v=>[v,Math.trunc((x.w[m.move*p+v]-_.reduce((w,b)=>w+x.w[b*p+v],0)/(_.length||1))/1024)]);return{move:m.move,p:m.p[m.move]/65536,habit:0,ctx:0,parts:E,seen:0,top:0}}),o.push(d),a=h,r=i(h)}}),l=Math.min(0,...c.score);return{beats:o,last:a,scores:c.score.map(h=>h-l),moves:fu(c.moves)}}function gu(s){if(s.rec){let o={...s.rec};return o.names=s.seats?.map(c=>c.name)??o.names,{rec:o,same:null}}let{seats:e}=s,t=Vy(e,s.seed),n=[...t.last.hp],i=n[0]>n[1]?0:n[1]>n[0]?1:-1,r={who:e.map(o=>zy[o.kind]),names:e.map(o=>o.name),beats:t.beats,win:i,hp:n,ko:n.some(o=>o<=0),combos:e.map(o=>lc(o.kind,o.unlocks).map(c=>({name:c.name,seq:c.seq,tier:c.tier}))),sk:e.map(o=>o.marks.map((c,l)=>c+o.boost[l]))},a=[];return s.moves&&a.push(s.moves===t.moves),s.scores&&a.push(s.scores.every((o,c)=>o===t.scores[c])),{rec:r,same:a.length?a.every(Boolean):null,scores:t.scores,moves:t.moves}}var Wy=$n.indexOf("SMASH"),hc=$n.indexOf("ENERGY"),xu=34,Xy=9,Yp=12,uc=(s,e,t)=>Math.min(t,Math.max(e,s)),_u=s=>Math.round(s*10)/10;function qy(s,e){let t=n=>n.trim().split(/\s+/)[0];for(let n of[i=>i,t])for(let i of e(n(s[0]),n(s[1])))if(i.length<=xu)return i;for(let n=12;n>2;n--){let i=r=>t(r).length>n?t(r).slice(0,n-1)+"…":t(r);for(let r of e(i(s[0]),i(s[1])))if(r.length<=xu)return r}return e("","")[0].trim().slice(0,xu)}function Yy(s,e){let t=s.map(r=>e?-r:r),n=Math.min(...t),i=t.length-1;for(;i>0&&t[i-1]>0;)i--;return{behind:Math.max(0,-n),turn:i,late:i/Math.max(1,t.length-1)}}function vu(s){let{rec:e}=s,t=e.names,n=[],i=s.imp,r=e.win,a=(p,_,E,v,w,b,g)=>n.push({kind:p,S:_,side:E,weight:v,title:qy(E?[t[1],t[0]]:t,w),before:b,after:g}),o=p=>{let _=[100,100];for(let E of i)E.S<p&&(_=E.hp);return _},c=p=>i.filter(_=>_.i===p.i&&_.beat>=p.b0&&_.beat<=p.b1&&(_.res==="hit"||_.res==="crush")).reduce((_,E)=>_+E.dmg,0),l=s.koAt??s.toS(s.fx.find(p=>p.type==="time").u),h=r<0?0:e.hp[r],f=Math.abs(e.hp[0]-e.hp[1]),u=r<0?null:Yy(e.beats.map(p=>p.hp[0]-p.hp[1]),r),d=100;if(r>=0)for(let p of i)p.hp[r]<p.hp[1-r]&&(d=Math.min(d,p.hp[r]));if(s.koAt!==null&&r>=0){let p=s.chains.find(R=>R.i===r&&R.fin&&R.done&&Math.abs(R.atS.at(-1)-l)<.3),_=s.chains.find(R=>R.i===r&&R.done&&Math.abs(R.atS.at(-1)-l)<.3),E=i.at(-1),v=E.i===r&&E.kind===hc,w=u.behind>=18,b=s.fx.find(R=>R.type==="win"),g=6.3+(p?1.9:_||v?.8:0)+(w?Math.min(2,u.behind/22)*(.5+.5*u.late):0)+(h<=12?1.1:h<=25?.5:0),M=s.chains.filter(R=>R.i===r&&R.b1>=E.beat-1&&R.S<l).at(-1),L=uc(M&&l-M.S<6?l-M.S+1.6:4.4,4.2,6.6),T=b?uc(b.S+2.4-l,3.2,Yp-L):4;a("end",l,r,g,(R,N)=>[...w&&d<=30?[`Down to ${d} health, ${R} wins`]:[],...w&&u.behind>=22?[`From ${u.behind} behind, ${R} wins`]:[],...h<=12?[`${R} wins with ${h} health left`]:[],...p?[`${R} ends it with ${p.name}`,`${p.name} wins it for ${R}`]:[],..._&&!p?[`${R} ends it with ${_.name}`]:[],...v?[`${R} ends it with full energy`]:[],`${R} knocks ${N} out`,`${R} wins by knockout`,`${R} wins`],L,T)}else{let p=r>=0&&f<=8,_=r<0?7.5:p?7.4:f<=18?6.2:5.4;a("end",l,Math.max(0,r),_+(u?.behind>=18?Math.min(1.2,u.behind/30):0),(E,v)=>r<0?[`${E} and ${v} finish level`,"Time runs out, and nobody wins"]:[...u.behind>=22?[`From ${u.behind} behind, ${E} wins`]:[],...p?[`${E} wins by ${f} health on time`,`${E} wins by ${f} health`]:[],`Time is up, ${E} wins ${e.hp[r]} to ${e.hp[1-r]}`,`${E} wins ${e.hp[r]} to ${e.hp[1-r]} on time`,`${E} wins on time`],5,3.4)}for(let p of s.chains){let _=p.atS.at(-1),E=uc(_-p.S+1.3,2.6,5.6),v=c(p),w=o(_+.05)[1-p.i];if(p.done&&p.fin)a("finisher",_,p.i,6.6+Math.min(1.9,v/16)+(w<=25?.3:0),b=>[`${b} lands ${p.name} for ${v}`,`${b} lands ${p.name}`,`${p.name} hits for ${v}`],E,2.1);else if(p.done)a("combo",_,p.i,(p.n>2?5.6:3.6)+Math.min(1.2,v/30),b=>[`${b} lands ${p.name} for ${v}`,`${b} lands ${p.name}`,`${p.name} hits for ${v}`],E,1.7);else if(p.broke&&p.atS.length>=2){let b=p.atS.length>=p.n;a("broken",_,1-p.i,(p.n>2?4.6:3.2)+(b&&p.n>2?1.6:0)+(p.n>2&&o(_)[1-p.i]<=25?.8:0),g=>[`${g} breaks ${p.name}`,`${g} breaks the combo`],E,1.8)}}for(let p of i){if(p.ko)continue;let _=o(p.S);if(p.res==="crush"?a("guard",p.S,p.i,5.6+Math.min(1.4,p.dmg/15),(E,v)=>[`${E} smashes through the guard`,`${E} breaks ${v}'s guard`,`${E} breaks the guard`],3,2):p.res==="hit"&&p.kind===hc&&p.dmg>=8?a("energy",p.S,p.i,5.8+Math.min(1.6,p.dmg/18),E=>[`${E}'s full energy hits for ${p.dmg}`,`${E} lets go for ${p.dmg}`],3.4,2):p.res==="hit"&&p.dmg>=17&&!p.fin&&a("blow",p.S,p.i,5+Math.min(1.4,(p.dmg-16)/8),E=>[`${E} takes ${p.dmg} health in one blow`,`${E} hits for ${p.dmg}`],2.8,1.8),(p.res==="dodge"||p.res==="parry"||p.res==="miss")&&_[p.j]<=18&&(p.kind===Wy||p.kind===hc||p.ch>=1)){let E=r===p.j;a("escape",p.S,p.j,5.2+(18-_[p.j])/9+(E?1.2:0)+(p.kind===hc?.5:0),(v,w)=>[`On ${_[p.j]} health, ${v} ${p.res==="parry"?"turns a blow away":"gets away"}`,`${v} escapes on ${_[p.j]} health`,`${v} gets away`],3,1.8)}}{let p=-9;for(let _ of i){if(_.S<p)continue;let E=i.filter(g=>g.S>=_.S&&g.S<_.S+3.2),v=[0,1].map(g=>E.reduce((M,L)=>M+(L.j===g&&L.dmg||0)+(L.i===g&&L.dmg2||0),0)),w=v[0]+v[1],b=E.at(-1).S;if(Math.min(...v)>=9&&w>=28&&!E.some(g=>g.ko)){let g=v[0]<=v[1]?0:1;a("exchange",b,g,5.2+Math.min(1.8,(w-28)/12),(M,L)=>[`${M} and ${L} trade ${w} damage`,`Both hit hard, ${w} damage`],b-_.S+2,1.7),p=b+2}}}if(u&&u.behind>=22){let p=i.filter(_=>_.beat===u.turn&&_.i===r).at(-1);p&&p.S<l-5&&a("turn",p.S,r,6.3+Math.min(1.6,u.behind/30),_=>[`From ${u.behind} behind, ${_} leads`,`${_} takes the lead`],4,2)}let y=n.filter(p=>p.kind==="end"||p.S<l-.6).sort((p,_)=>_.weight-p.weight).filter((p,_,E)=>p.kind==="end"||!E.slice(0,_).some(v=>Math.abs(v.S-p.S)<.35)),x={};for(let p of y){let _=x[p.kind]=(x[p.kind]??0)+1;_>1&&(p.weight-=Math.min(3,1.7*(_-1)))}return y.map(p=>{let _=p.kind==="end"?Yp:Xy,E=Math.min(p.before,p.S),v=Math.min(p.after,s.length-p.S,_-E);return{S:Math.round(p.S*100)/100,side:p.side,weight:_u(uc(p.weight,0,10)),title:p.title,before:_u(E),after:_u(v),kind:p.kind}}).sort((p,_)=>p.S-_.S)}var di={cut:{slash:3,backhand:3,rise:3,sweep:2,spin:2,chop:2},lunge:{thrust:3,dash:3},smash:{jump:2,whirl:3,slam:2}},Ky={kick:3,round:3,backkick:2,sweepkick:2},fc={samurai:{...di,smash:{jump:2,whirl:2,flip:2,slam:2}},mage:{...di,cut:{...di.cut,spin:3}},ronin:{...di,cut:{...di.cut,xcut:3},smash:{jump:2,whirl:3,flip:2}},assassin:{...di,cut:{...di.cut,xcut:3},smash:{jump:2,whirl:2,flip:4}},spearman:{...di,cut:{slash:2,backhand:2,rise:3,sweep:4,spin:4,chop:2},lunge:{thrust:4,dash:2}},berserker:{...di,smash:{jump:3,whirl:3,slam:3}},paladin:{...di,cut:{slash:1,backhand:1,rise:4,sweep:2,spin:3,chop:3},smash:{jump:3,whirl:2,slam:3}},monk:{cut:{slash:2,backhand:2,upper:3,hook:3,elbow:3,spinfist:3},lunge:{thrust:2,dpalm:3},smash:{jump:3,whirl:3,flip:3}},ninja:{cut:{thrust:3,xcut:4},shot:{slash:3,throwl:3,lowthrow:2,spinthrow:3},smash:{jump:1,whirl:2,flip:3}},archer:{cut:{thrust:2,bowhit:4},shot:{slash:3,kneelshot:3,spinshot:3},smash:{jump:1}}};for(let s in fc)fc[s].kick=s==="monk"?{kick:2,round:4,backkick:4,sweepkick:3}:s==="berserker"||s==="paladin"?{kick:4,round:2,sweepkick:2}:Ky;var Ha={slash:"h",backhand:"h",spin:"h",hook:"h",spinfist:"h",round:"h",bowhit:"h",rise:"v",upper:"v",chop:"v",slam:"v",jump:"v",whirl:"v",flip:"v",xcut:"v",sweep:"l",sweepkick:"l"},Rr=new Set(["jump","whirl","flip"]),yu=new Set(["kick","round","backkick","sweepkick"]),$y={v:{blockhi:5,block:1},h:{block:3,blockhi:2},l:{blocklo:1},t:{block:4,blocklo:1}},Zy={block:1.12,blockhi:1.62,blocklo:.62},Jy={h:{duck:4,lean:4,dodge:1,bflip:1},v:{sspin:4,dodge:3,lean:1,bflip:1},l:{hop:5,bflip:2},t:{sspin:4,dodge:3,lean:1}},jy={h:{hit2:3,hit:2},v:{hit:3,hit2:1},l:{hit:1,gut:1},t:{gut:3,hit:2}},Mu={slash:{ninja:{n:1,at:[-.08,1.18,.62]},archer:{n:1,at:[0,1.4,.62]}},throwl:{n:1,at:[.02,1.2,.6]},lowthrow:{n:1,at:[-.08,.78,.58]},spinthrow:{n:2,at:[0,1.2,.62]},kneelshot:{n:1,at:[0,1.16,.62]},spinshot:{n:1,at:[0,1.4,.62]}},dc={throwl:.305,lowthrow:.315,spinthrow:.475,kneelshot:.435,spinshot:.575},Kp={slash:.24,backhand:.24,thrust:.13,dash:.22,jump:.22,whirl:.24,flip:.24,skill:.34,spin:.26,sweep:.26,rise:.24,chop:.22,slam:.24,kick:0,round:.2,backkick:.12,sweepkick:.24,dpalm:.13,elbow:.12},Su={slash:.12,backhand:-.16,thrust:0,jump:1.35,whirl:1.2,flip:1.45,slam:1.5,chop:1.5,rise:1.1,sweep:.05,spin:-.08,dash:.1,xcut:.8,upper:1.3,hook:-.1,spinfist:-.1,skill:.3},Qy=(s,e,t,n)=>{let i=(s.past??={})[e]??=[],r=Object.entries(t).filter(([l])=>!n||n(l)),a=r.filter(([l])=>!i.slice(-Math.min(2,r.length-1)).includes(l)&&r.length>1);if(a.length&&(r=a),!r.length)return Object.keys(t)[0];let o=s.rnd()*r.reduce((l,h)=>l+h[1],0),c=r[0][0];for(let[l,h]of r)if(c=l,(o-=h)<0)break;return i.push(c),i.length>4&&i.shift(),c},Di=(s,e,t,n)=>Qy(s,e,t,n&&(i=>i in n.dur)),$p=(s,e,t)=>{let n=Di(s,"guard",$y[t?Ha[t.clip]||"t":"h"],e);return{clip:n,y:Zy[n]}},Zp=(s,e,t,n)=>{let i={...Jy[t&&Ha[t.clip]||"t"]};return n&&delete i.bflip,Di(s,"slip",i,e)},bu=(s,e,t)=>Di(s,"hurt",jy[Ha[t.clip]||"t"],e),Jp=(s,e)=>Di(s,"parry",{parry:1,parry2:1},e),jp={samurai:"backkick",ronin:"whirl",ninja:"flip",spearman:"spin",archer:"spinshot",mage:"whirl",berserker:"whirl",monk:"flip",assassin:"flip",paladin:"round"},wu={cut:[{slash:3,backhand:3,rise:3,xcut:2,hook:4,elbow:2},{spin:3,chop:3,rise:2,xcut:3,spinfist:4,upper:3}],kick:{kick:2,round:3,backkick:3}};var[Cr,Ir,Qp,Ns,Fi,pc,ns,Ui,Pr,Ga,Eu,Wa,e1]=$n.map((s,e)=>e),Qe=(s,e,t)=>(t=Math.min(1,Math.max(0,(t-s)/(e-s))),t*t*(3-2*t)),Tu=(s,e,t)=>s+(e-s)*t,mc=s=>Math.atan2(Math.sin(s),Math.cos(s)),em={idle:[0,2.2],stand:[0,3],run:[0,.5667],raise:[.36,2.4]},Va={ninja:{rel:.31,v:13,y:1.12},archer:{rel:.455,v:17,y:1.35}},t1={samurai:[.88,1.62],ronin:[.88,1.55],spearman:[.88,1.7],mage:[.88,1.65],assassin:[.88,1.4],berserker:[1.1,1.8],paladin:[1.18,1.55],monk:[1.3,1.38],ninja:[1.1,0],archer:[1,0]},gc=class{constructor(e,t,n,i,r){this.who=e,this.F=t,this.ev=[],this.mv=[{t0:-1e9,t1:-1e9,a:{x:n,z:i,yaw:r},b:{x:n,z:i,yaw:r},mode:"step"}],this.base="idle",this.flinch=[]}dur(e){return this.F.dur[e]}cur(e,t=this.ev){let n=t.length-1;for(;n>0&&t[n].t>e;)n--;return n}lunge(e,t){let n=this.F.root[e.clip];if(!n||t<e.t)return 0;let i=Math.min(e.stop??1e9,Math.min(e.cut??1e9,t)-e.t)*(e.rate||1)+(e.from||0),r=Math.max(0,Math.min(n.length-1.001,i*30)),a=Math.floor(r);return(n[a]+(n[a+1]-n[a])*(r-a))*(e.k??1)}rootAt(e,t){let n=this.F.root[e];if(!n)return 0;let i=Math.max(0,Math.min(n.length-1.001,t*30)),r=Math.floor(i);return n[r]+(n[r+1]-n[r])*(i-r)}clip(e,t,n={}){let i=this.ev[this.cur(e)];if(i){let a=this.lunge(i,e);if(this.ev=this.ev.filter(o=>o.t<e-1e-6),Math.abs(a)>.02&&!i.done){let o=this.pos(e,1);i.done=e,this.shift(e,o)}}else this.ev=[];let r={t:e,clip:t,from:0,rate:1,blend:.12,...n};if(this.ev.push(r),!em[t]&&!n.keep){let a=(this.dur(t)-r.from)/r.rate;this.ev.push({t:e+(n.until??a-.1),clip:this.base,from:0,rate:1,blend:n.out??.18,auto:1})}return r}setBase(e,t){this.base=e;for(let n of this.ev)n.auto&&n.t>=t&&(n.clip=e)}shift(e,t){let n=this.mv.at(-1);this.mv.push({t0:e,t1:e,a:t,b:t,mode:"step"})}move(e,t,n,i="step",r=0){let a=this.pos(e,2);this.mv=this.mv.filter(c=>c.t0<e-1e-6||c.t0===-1e9),n={x:n.x??a.x,z:n.z??a.z,yaw:a.yaw+mc((n.yaw??a.yaw)-a.yaw)};let o=Math.hypot(n.x-a.x,n.z-a.z);return this.mv.push({t0:e,t1:Math.max(t,e+.01),a,b:n,mode:i,D:o,n:Math.max(1,Math.round(o/.75)),lead:r}),n}moveK(e,t){if(t>=e.t1)return 1;if(t<=e.t0)return 0;let n=(t-e.t0)/(e.t1-e.t0);return e.mode==="run"?n:e.mode==="air"?1-(1-n)**1.6:Qe(0,1,n)}pos(e,t=0){let n=this.mv.length-1;for(;n>0&&this.mv[n].t0>e;)n--;let i=this.mv[n],r=this.moveK(i,e),a={x:Tu(i.a.x,i.b.x,r),z:Tu(i.a.z,i.b.z,r),yaw:Tu(i.a.yaw,i.b.yaw,Qe(0,i.turn??.8,r)),m:i,q:r};if(t===2)return{x:a.x,z:a.z,yaw:a.yaw};if(t){let o=this.cur(e),c=this.ev[o];if(c){let l=0;c.done&&e>=c.done||(l+=this.lunge(c,e));let h=this.ev[o-1];c.auto&&h&&!h.done&&e<c.t+c.blend&&(l+=0),l&&(a.x+=Math.sin(a.yaw)*l,a.z+=Math.cos(a.yaw)*l,a.lunge=l)}}return a}time(e,t){let n=(t-e.t)*(e.rate||1)+(e.from||0);e.stop!==void 0&&(n=Math.min(n,e.stop+(e.from||0)));let i=em[e.clip];if(i){let[r,a]=i;return n<a?Math.max(0,n):r+(n-r)%(a-r)}return Math.min(n,this.dur(e.clip)-1e-4)}clips(e){let t=this.cur(e),n=this.ev[t];if(!n)return[{clip:this.base,time:0,w:1}];let i=t?Qe(0,1,(e-n.t)/n.blend):1,r=[{clip:n.clip,time:this.time(n,e),w:i,e:n}];if(i<1){let a=this.ev[t-1];r.push({clip:a.clip,time:a.freeze!==void 0?Math.min(this.time(a,e),this.time(a,a.freeze)):this.time(a,e),w:1-i,e:a})}return r}foot(e,t,n){if(e.mode!=="step"||t>=e.t1||!e.D&&Math.abs(e.b.yaw-e.a.yaw)<.05)return null;let i=(t-e.t0)/(e.t1-e.t0)*e.n,r=Math.floor(i),a=i-r,o=n?0:.42,c=n?.58:1,l=Qe(o,c,a);return{k:Math.min(1,(r+l)/e.n),lift:Math.sin(Math.PI*Math.min(1,Math.max(0,(a-o)/(c-o))))*Math.min(.13,.045+.1*e.D/e.n)}}};function n1(s,e,t,n,i={}){let r=e.hit,a=fc[s];n.rnd??=()=>(n.n=((n.n??0)*1103515245+12345)%2147483648)/2147483648;let o=(d,m)=>Di(n,d,m,e),c=s==="monk"||s==="paladin",l=s==="monk"||s==="paladin"?.24:0,h=(d,m,y={})=>{let x=r[d];return{clip:d,from:0,t:x.t,x:x.x,y:x.y,need:m,line:Ha[d]||"t",chain:x.t+.12,blunt:c,...y}};if(i.fin&&t!==Wa){let d=jp[s],m=Rr.has(d);return d in dc?{clip:d,from:0,t:dc[d],x:0,y:Va[s].y,need:0,ranged:1,v:Va[s].v,line:"t"}:m&&Dn(s)?{clip:d,from:0,t:.675,x:0,y:1.2,need:0,ranged:1,v:13,jump:1,line:"v"}:h(d,r[d].z+(m?-.18+(s==="monk"?l:0):d==="spin"?-.13:.2),{jump:m?1:0,blunt:0,kick:0})}if(i.chain&&t===Cr&&!Dn(s)){let d=Object.fromEntries(Object.entries(wu.cut[i.chain>1?1:0]).filter(([y])=>y in a.cut)),m=o("flow",d);return h(m,r[m].z-.13+l)}if(i.chain&&t===Pr){let d=o("kick",wu.kick);return h(d,r[d].z+.2,{kick:1,blunt:0,t:d==="kick"?.29:r[d].t})}if(t===Wa){let[d,m]=t1[s];return{clip:"skill",from:0,t:d,x:0,y:1.05,need:m,ranged:!m,v:15,big:1,line:"t"}}if(t===Pr){let d=o("kick",i.raised?{kick:1}:a.kick);return h(d,r[d].z+(d==="sweepkick"?.32:.2),{kick:1,blunt:0,t:d==="kick"?.29:r[d].t})}if(t===Ns){let d=i.hop?"jump":o("smash",a.smash),m=Rr.has(d);return Dn(s)?{clip:d,from:0,t:s==="ninja"?.675:.655,x:0,y:1.2,need:0,ranged:1,v:13,jump:1,line:"v"}:h(d,r[d].z-.18+(s==="paladin"?.28:l),{jump:m?1:0,smash:1,blunt:c&&!m})}if(Dn(s)){if(t===Ir||t===Fi){let m=o("shot",i.raised?{slash:1}:a.shot);return{clip:m,from:0,t:dc[m]||Va[s].rel,x:0,y:Va[s].y,need:0,ranged:1,v:Va[s].v,line:"t"}}let d=o("cut",a.cut);return d==="thrust"?s==="ninja"?h(d,r.thrust.z+.02):{clip:"thrust",from:0,t:.35,x:0,y:1.05,need:1.22,line:"t"}:h(d,r[d].z-.02)}if(t===Ir&&(i.pure||i.chain||n.rnd()<(i.near?.62:.85))){let d=o("lunge",a.lunge);return h(d,r[d].z-(d==="dash"?.1:.02)+(c?.14:0))}let f=a.cut;i.quick||i.clash?f=s==="monk"?{slash:2,hook:3,elbow:i.clash?0:2,backhand:2}:{slash:2,backhand:2,...i.clash?{}:{rise:2,xcut:2}}:i.raised&&(f=s==="monk"?{elbow:1,hook:1,slash:1}:{chop:4,sweep:1,slash:1,backhand:1});let u=o("cut",f);return h(u,r[u].z-(u==="sweep"?.02:.13)+l)}var Dn=s=>s==="ninja"||s==="archer";function Au(s,e,t={}){let[n,i]=s.who,r=t.start??3.55,a=[new gc(n,e[n],-r,0,Math.PI/2),new gc(i,e[i],r,0,-Math.PI/2)],o=new ui(Er("stage",n,i,String(s.beats.length),String(s.hp))),c=()=>o.u32()/4294967296,l=[],h=[],f=[],u=[],d=[],m=Dn(n)||Dn(i)?2.35:2.15,y=Dn(n)||Dn(i)?4.2:3.5,x=[0,0],p=[0,0],_=(D,Z)=>a[D].pos(Z,1),E=D=>{let Z=_(0,D),ee=_(1,D);return Math.hypot(Z.x-ee.x,Z.z-ee.z)},v=(D,Z,ee)=>{let _e=_(D,Z),Le=_(1-D,ee??Z);return Math.atan2(Le.x-_e.x,Le.z-_e.z)},w=0;if(t.intro!==!1){for(let D of a)D.base="stand",D.clip(0,"stand",{blend:.01}),D.clip(1.7,"bow",{blend:.2,out:.25}),D.base="idle",D.clip(3.25,"toready",{blend:.12});h.push({u:3.4,type:"ready"}),w=3.95;for(let[D,Z]of a.entries()){let ee=D?1:-1;Z.move(3.95,4.65,{x:ee*y/2,z:0},"step")}w=4.55}else{for(let D of a)D.clip(0,"idle",{blend:.01});for(let[D,Z]of a.entries()){let ee=D?1:-1;Z.mv[0].a.x=Z.mv[0].b.x=ee*y/2}w=.2}let b=new ui(Er("book",n,i,String(s.beats.length),String(s.hp))),g=()=>b.u32()/4294967296,M=[{rnd:g},{rnd:g}],L=0,T=(D,Z,ee)=>n1(a[D].who,a[D].F,Z,M[D],{near:L,...ee}),R=(D,Z)=>$p(M[D],a[D].F,Z),N=D=>Jp(M[D],a[D].F),I=null,O=null,k=(D,Z)=>!!Z&&Z.combo?.[D]>=0,$=(D,Z)=>Z.done?.[D]>=0?s.combos[D][Z.done[D]].tier:-1,W=(D,Z,ee,_e={})=>{!_e.quick&&k(D,I)&&Z===I.m[D]&&(_e={..._e,chain:I.stage[D],fin:$(D,I)===3});let Le=1-D,fe=a[D],de=T(D,Z,_e);_e.chain&&(de.from=Math.max(de.from,de.jump?.1:.05),de.chainOf=_e.chain,de.fin=_e.fin),_e.raised&&de.jump&&(de.from=de.clip==="jump"?.28:.2),_e.raised&&!de.jump&&!de.ranged&&(de.from=de.clip==="slam"?.2:de.clip==="chop"?.12:.06);let Ze=(de.t-de.from)/1,ke=_e.raised?.1:.09;_e.res==="block"&&(de.need+=de.line==="l"?.1:.16);let We=ee,He=0,et=E(ee),H=de.ranged?0:fe.rootAt(de.clip,de.t),Ie=1;H>.3&&et<de.need+H&&(Ie=Math.max(.12,Math.min(1,(et-de.need)/H)),H*=Ie);let re=de.ranged?Math.min(Math.max(et,2),4.6):de.need+H,be=et-re,pe="step",B=ee,F;if(de.jump&&!de.ranged)We=ee+Math.max(0,(be-2.4)/4.5);else if(be>1.25){let Ee=be/5.2;pe="run",fe.clip(ee,"run",{blend:.09,keep:1,rate:.96}),We=ee+Ee-.02}else be>.05?We=ee+.12+be*.24-Math.min(.1,Ze*.3):be<-.3&&(We=ee+Math.min(.22,(-be-.3)*.25));let z=We+Ze;if(_e.tc&&z<_e.tc){let Ee=_e.tc-z;We+=Ee,z=_e.tc}de.ranged&&(He=Math.max(.02,(re-.55)/de.v));let A=_(D,pe==="run"?ee:We),S=_(Le,_e.aim??z),P=Math.atan2(S.x-A.x,S.z-A.z),ie=P-Math.atan2(de.x||0,de.ranged?9:re-H+.13),J={x:S.x-Math.sin(P)*re,z:S.z-Math.cos(P)*re,yaw:ie};if(de.jump&&!de.ranged){let Ee=We+(.3-de.from),te=z+.01;fe.move(Math.max(We,Ee),te,J,"air")}else pe==="run"?fe.move(ee,We+.03,J,"run"):be<-.05?fe.move(Math.max(ee,We-.05),Math.max(We+.12,Math.min(z-.1,We+.26)),J,"step",1):fe.move(ee,Math.max(ee+.12,Math.min(We+.12,z-.06)),J,"step");let ye=fe.clip(We,de.clip,{from:de.from,blend:ke,k:Ie});return de.fin&&(f.push({u:Math.max(We+.05,z+He-.2),d:.17,k:.34}),h.push({u:z+He,type:"finish",i:D,ts:We})),h.push({u:We,type:de.big?"energy":"swing",i:D,clip:de.clip,e:ye,rel:de.ranged?z:0,fly:He,at:z,spec:de,to:Le}),de.big&&f.push({u:We+.15,d:.45,k:.62}),{tc:z+He,ts:We,s:de,e:ye,i:D,dir:P}},Y=(D,Z,ee,_e,Le=.26,fe="step")=>{let de=_(D,Z),Ue=de.x+Math.sin(_e)*ee,Ze=de.z+Math.cos(_e)*ee,ke=Math.hypot(Ue,Ze);if(ke>6.2){let We=6.2/ke;Ue*=We,Ze*=We}a[D].move(Z,Z+Le,{x:Ue,z:Ze,yaw:_e+Math.PI},fe,1)},q=(D,Z,ee,_e={})=>{let Le=1-D.i,fe=a[Le],de=D.tc,Ue=_e.stag,Ze=_e.ko,ke=!!D.s.fin,We=k(D.i,O)&&!Ze&&!ke,He=(Z>=13||ke)&&!We,et=_(Le,de);return l.push({u:de,i:D.i,j:Le,dmg:Z,res:"hit",kind:D.kind,heavy:He,stag:Ue,ko:Ze,x:et.x-Math.sin(D.dir)*.12,y:D.s.y||1.05,z:et.z-Math.cos(D.dir)*.12,dir:D.dir,big:D.s.big,clip:D.s.clip,beat:ee,fin:ke,ch:D.s.chainOf||0}),ke&&!Ze&&f.push({u:de+.02,d:.3,k:.3}),f.push({u:de,d:0,add:ke?.18:He?.13:Z>=7?.085:.05}),fe.flinch.push({t:de,a:Math.min(1,.3+Z/16),dir:D.dir}),D.s.blunt&&!D.s.ranged&&!D.s.big&&(D.e.freeze=de+.02,a[D.i].clip(de+.13,"idle",{blend:.26})),Ze?(fe.base="fall",fe.clip(de,"fall",{blend:.07,keep:1}),Y(Le,de,.75,D.dir,.55,"air"),f.push({u:de+.02,d:.55,k:.24}),de+1.6):Ue?(fe.clip(de,"stagger",{blend:.08}),Y(Le,de,.55,D.dir,.35),f.push({u:de+.02,d:.16,k:.35}),de+.42):_e.keepRaise?(Y(Le,de,.16,D.dir,.2),de+.3):_e.trade?de+.22:We?(fe.clip(de,bu(M[Le],fe.F,D.s),{blend:.05}),Y(Le,de,.16+Math.min(.3,Z*.02),D.dir,.22),de+.34):He||D.s.kick&&Z>4?(fe.clip(de,He&&(D.s.line==="h"||D.s.line==="l"||D.s.clip==="whirl")||D.s.clip==="round"?"spinout":"knock",{blend:.06}),Y(Le,de,ke?1.7:He?1.25:.95,D.dir,ke?.46:.36,"air"),He&&f.push({u:de+.02,d:.12,k:.4}),de+(He?.86:.72)):(fe.clip(de,bu(M[Le],fe.F,D.s),{blend:.05}),Y(Le,de,.14+Z*.035,D.dir,.24),de+.36)},K=(D,Z,ee,_e,Le)=>{let fe=1-D.i,de=_(fe,D.tc),Ue=Z==="clash"?E(D.tc)/2:.62;l.push({u:D.tc,i:D.i,j:fe,dmg:ee,res:Z,kind:D.kind,x:de.x-Math.sin(D.dir)*Ue,y:Z==="dodge"?.9:Le??Math.max(1,(D.s.y||1)+.22),z:de.z-Math.cos(D.dir)*Ue,dir:D.dir,big:D.s.big,clip:D.s.clip,beat:_e,ch:D.s.chainOf||0}),f.push({u:D.tc,d:0,add:D.kind===Ns||D.s.big?.12:.07})},me=(D,Z,ee=0,_e=.42)=>{let Le=_(0,D),fe=_(1,D),de=(Le.x+fe.x)/2,Ue=(Le.z+fe.z)/2,Ze=Math.atan2(fe.x-Le.x,fe.z-Le.z)+ee,ke=Z?m:y,We=Math.hypot(Le.x-fe.x,Le.z-fe.z);Math.abs(We-ke)<.45&&We>1.5&&(ke=We);let He=Math.hypot(de,Ue),et=He>2.6?.35:He>1.3?.55:.85;de*=et,Ue*=et;let H=[{x:de-Math.sin(Ze)*ke/2,z:Ue-Math.cos(Ze)*ke/2,yaw:Ze},{x:de+Math.sin(Ze)*ke/2,z:Ue+Math.cos(Ze)*ke/2,yaw:Ze+Math.PI}],Ie=D;for(let re=0;re<2;re++){let be=re?fe:Le,pe=Math.hypot(H[re].x-be.x,H[re].z-be.z);if(pe>.06||Math.abs(mc(H[re].yaw-be.yaw))>.1){let B=Math.max(.26,Math.min(.95,_e*.5+pe*.36));a[re].move(D,D+B,H[re],"step",re),Ie=Math.max(Ie,D+B)}}return Ie},ae=0;s.beats.forEach((D,Z)=>{let ee=D.m,_e=D.pre.near,Le=Ie=>Ie===Cr||Ie===Ir||Ie===Ns||Ie===Fi||Ie===Pr||Ie===Wa;d.push(w);let fe=w,de=l.length;L=_e,I=D,O=s.beats[Z+1];let Ue=k(0,D)||k(1,D),Ze=$(0,D)===3||$(1,D)===3,ke=Ie=>D.hp[Ie]<=0,We=[0,1].filter(Ie=>Le(ee[Ie])||D.dmg[Ie]>0&&!(ee[Ie]===ns||ee[Ie]===Ui));for(let Ie=0;Ie<2;Ie++)D.why[Ie]&&ee[Ie]!==e1&&u.push({u:fe,i:Ie,b:Z,w:D.why[Ie],mv:ee[Ie],B:D});let He=fe,et=Ie=>D.stag>>Ie&1,H=Ie=>({stag:et(Ie),ko:ke(Ie)});if(We.length){ae=0;let Ie=fe+(Ue?0:.02+.1*c());if(E(fe)<1.32&&!Ue&&(Ie=me(fe,1,0,.2)-.12),E(fe)>y+1.2&&(Ie=me(fe,_e,(c()-.5)*.3)-.1),Z&&Z%7===0&&!Ue&&!D.pre.open[0]&&!D.pre.open[1]&&!D.pre.raised[0]&&!D.pre.raised[1]&&s.beats.length-Z>3&&(Ie=me(Ie,_e,(c()<.5?-1:1)*(.5+.4*c()),1)-.08),We.length===2){let[re,be]=D.dmg[0]<=D.dmg[1]?[0,1]:[1,0],pe=!D.dmg[re];if(D.dmg[be]<=6&&!D.stag&&!ke(0)&&!ke(1)&&Math.abs(D.dmg[0]-D.dmg[1])<=3&&ee[0]!==Pr&&ee[1]!==Pr&&!Dn(n)&&!Dn(i)&&ee[0]!==Wa&&ee[1]!==Wa&&!Ze){let F=W(be,ee[be]===Ns?Ns:Cr,Ie,{raised:D.pre.raised[be]&&ee[be]===Ns,res:"block",clash:ee[be]!==Ns});F.kind=ee[be];let z=a[re],A=T(re,Cr,{clash:1}),S=Math.max(Ie,F.tc-A.t),P=z.clip(S,A.clip,{blend:.09,k:0});h.push({u:S,type:"swing",i:re,clip:A.clip,e:P,at:F.tc,spec:A,to:be}),K(F,"clash",D.dmg[be],Z),l.at(-1).dmg2=D.dmg[re],l.at(-1).grazes=1,D.dmg[be]&&a[re].flinch.push({t:F.tc,a:.35,dir:F.dir}),D.dmg[re]&&a[be].flinch.push({t:F.tc,a:.35,dir:F.dir+Math.PI});for(let ie of[0,1]){let J=a[ie],ye=J.ev[J.cur(F.tc)];ye.freeze=F.tc+.03,J.clip(F.tc+.04,"idle",{blend:.3}),Y(ie,F.tc+.04,.55,ie===F.i?F.dir+Math.PI:F.dir,.34)}He=F.tc+.52}else{let F=Ie,z=null;if(!pe||Le(ee[re])){let P=D.dmg[re]?"hit":"miss";z=W(re,ee[re],Ie,{raised:D.pre.raised[re],res:P}),z.kind=ee[re]}let A=0,S=W(be,ee[be],Ie+.06,{raised:D.pre.raised[be],tc:z?z.tc+(D.dmg[re]?.34:.24):0,aim:z?z.tc+.02:void 0});S.kind=ee[be],z&&(D.dmg[re]?q(z,D.dmg[re],Z,{trade:S.ts<z.tc+.02,keepRaise:0,stag:0,ko:0}):h.push({u:z.tc,type:"whiff",i:re})),D.dmg[be]?He=q(S,D.dmg[be],Z,H(re)):(h.push({u:S.tc,type:"whiff",i:be}),He=S.tc+.36),et(be)&&!et(re)&&(a[be].clip(S.tc+.12,"stagger",{blend:.16}),He+=.2),He=Math.max(He,S.tc+.34)}}else{let re=We[0],be=1-re,pe=ee[be],B=D.pre.raised[re],F=Ie,z=a[be];if(ee[re]===Fi){let P=a[re];B||P.clip(Ie,"raise",{blend:.08,until:.3});let ie=_(re,Ie),J=v(re,Ie),ye=Math.max(0,Math.min(.5,E(Ie)-m));P.move(Ie+.02,Ie+.22,{x:ie.x+Math.sin(J)*ye,z:ie.z+Math.cos(J)*ye,yaw:J},"step"),h.push({u:Ie+.04,type:"fake",i:re});let Ee=Ie+.1;pe===ns?z.clip(Ee,N(be)):pe===Ui?Te(be,Ee+.22,re):pe===pc&&z.clip(Ee,R(be,{clip:"chop"}).clip),F=Ie+(pe===Ui?.42:.3)}let A=pe===pc?"block":"hit",S=D.dmg[re]>0;if(pe===Ga&&_e&&!S){let P=W(re,ee[re],F,{raised:B});P.kind=ee[re],Y(be,P.tc-.24,1,P.dir,.3),K(P,"miss",0,Z),f.pop(),He=P.tc+.4}else if(pe===Ga){let P=_e?m:y,ie=W(re,ee[re],F,{raised:B});ie.kind=ee[re],S?He=q(ie,D.dmg[re],Z,H(be)):(K(ie,"miss",0,Z),f.pop(),He=ie.tc+.36)}else if(pe===pc&&ee[re]!==Fi){let P=W(re,ee[re],F,{raised:B,res:"block"});P.kind=ee[re];let ie=P.tc-.17,J=R(be,P.s);if(z.clip(Math.max(fe,ie),J.clip,{blend:.08}),ee[re]===Pr)He=q(P,D.dmg[re],Z,H(be));else if(K(P,et(be)?"crush":"block",D.dmg[re],Z,J.y),et(be)||ke(be)?(l.at(-1).res="crush",He=q(P,D.dmg[re],Z,H(be)),l.splice(-2,1),l.at(-1).res=ke(be)?"hit":"crush"):(Y(be,P.tc,.2+D.dmg[re]*.05,P.dir,.26),He=P.tc+.4),!P.s.ranged&&!P.s.big&&!P.s.jump){let ye=a[re];P.e.freeze=P.tc+.03,ye.clip(P.tc+.05,"idle",{blend:.26});let Ee=_(re,P.tc+.05);Y(re,P.tc+.05,.35,P.dir+Math.PI,.3),a[re].mv.at(-1).b.yaw=a[re].mv.at(-1).a.yaw+mc(P.dir-a[re].mv.at(-1).a.yaw)}}else if(pe===ns&&ee[re]!==Fi&&D.dmg[be]>0){let P=W(re,ee[re],F,{raised:B,res:"block"});P.kind=ee[re],z.clip(Math.max(fe,P.tc-.18),N(be),{blend:.07}),K(P,"parry",0,Z),P.s.ranged||(P.e.freeze=P.tc+.03,a[re].clip(P.tc+.05,"stagger",{blend:.12}));let ie=W(be,_e||Dn(a[be].who)?Cr:Ir,P.tc+.17,{quick:1});ie.kind=ns,ie.rip=1,He=q(ie,D.dmg[be],Z,H(re))}else if(pe===ns&&ee[re]!==Fi&&!S){let P=W(re,ee[re],F,{raised:B,res:"block"});P.kind=ee[re],z.clip(Math.max(fe,P.tc-.18),N(be),{blend:.07}),K(P,"parry",0,Z),P.s.ranged||(P.e.freeze=P.tc+.03,a[re].clip(P.tc+.05,et(re)?"stagger":"hit",{blend:.12}),Y(re,P.tc+.05,.4,P.dir+Math.PI,.3),a[re].mv.at(-1).b.yaw=a[re].mv.at(-1).a.yaw+mc(P.dir-a[re].mv.at(-1).a.yaw)),He=P.tc+(et(re)?.7:.42)}else if(pe===Ui&&ee[re]!==Fi&&D.dmg[re]<=3){let P=W(re,ee[re],F,{raised:B});if(P.kind=ee[re],Te(be,P.tc,re,D.dmg[re]?null:P.s),D.dmg[re]?He=q(P,D.dmg[re],Z,{trade:1,ko:ke(be),stag:et(be)}):(K(P,"dodge",0,Z),f.pop()),He=Math.max(He,P.tc+.42),D.dmg[be]>0){let ie=W(be,Dn(a[be].who)?Ir:_e?Cr:Ir,P.tc+.2,{quick:1});ie.kind=Ui,ie.rip=1,He=q(ie,D.dmg[be],Z,H(re))}else et(re)&&a[re].clip(P.tc+.2,"stagger",{blend:.15})}else{let P=W(re,ee[re],F,{raised:B});P.kind=ee[re],pe===ns&&ee[re]!==Fi&&z.clip(Math.max(fe,P.tc-.42),N(be)),pe===Ui&&ee[re]!==Fi&&z.clip(Math.max(fe,P.tc-.12),Di(M[be],"slip",{dodge:1,sspin:1},z.F)),pe===Eu&&P.tc-fe>.45&&z.clip(fe,"breathe",{blend:.2}),pe===Qp&&(z.setBase("raise",fe),z.clip(fe+.02,"raise",{blend:.1}),h.push({u:fe,type:"raise",i:be})),S?He=q(P,D.dmg[re],Z,{...H(be),keepRaise:D.raised[be]}):(K(P,"miss",0,Z),f.pop(),He=P.tc+.36,et(be)&&a[be].clip(P.tc,"stagger")),D.dmg[be]>0}}}else{let Ie=(c()-.5)*.9,re=fe,be=ee[0]===Ga||ee[1]===Ga;re=me(fe,D.near,Ie,be?.34:.55);for(let pe=0;pe<2;pe++){let B=a[pe],F=.05+.12*c();if(ee[pe]===pc)B.clip(fe+F,R(pe).clip,{out:.2}),re=Math.max(re,fe+F+.62);else if(ee[pe]===ns)B.clip(fe+F,N(pe)),re=Math.max(re,fe+F+.5);else if(ee[pe]===Eu){let z=D.hp[pe]>=D.hp[1-pe]+8&&g()<.45?Di(M[pe],"show",{taunt:1,flourish:1},B.F):"breathe";B.clip(fe+F,z in B.F.dur?z:"breathe",{blend:.25,out:.25}),re=Math.max(re,fe+F+1.15)}else if(ee[pe]===Ui){let z=_(pe,fe+F),A=z.yaw+(c()<.5?1:-1)*2;B.clip(fe+F,Di(M[pe],"slip",{dodge:1,sspin:2},B.F)),B.move(fe+F+.04,fe+F+.3,{x:z.x+Math.sin(A)*.8,z:z.z+Math.cos(A)*.8},"air"),re=Math.max(re,fe+F+.6)}else ee[pe]===Qp&&(B.setBase("raise",fe),B.clip(fe+F,"raise",{blend:.1}),h.push({u:fe+F,type:"raise",i:pe}),re=Math.max(re,fe+F+.52))}ae++,He=Math.max(re,fe+.55)}for(let Ie=0;Ie<2;Ie++)if(!D.raised[Ie]&&a[Ie].base==="raise"){a[Ie].setBase("idle",fe);let re=a[Ie],be=re.cur(He);re.ev[be].clip==="raise"&&re.clip(He,"idle",{blend:.2})}for(let Ie=0;Ie<2;Ie++)D.broke?.[Ie]&&h.push({u:l.length>de?l.at(-1).u:fe+.2,type:"broke",i:Ie,b:Z});if(O&&(k(0,O)||k(1,O))){let Ie=l.slice(de).reduce((pe,B)=>Math.max(pe,B.u),0),re=k(0,O)?0:1,be=Ie?Ie+(ee[re]===Ui?.2:.15):fe+(ee[re]===Eu?.7:ee[re]===Ga?.36:.46);w=Math.min(He+.02,be)}else Z===s.beats.length-1?w=He:w=He+(ae?.05:.02)+c()*.1});function Te(D,Z,ee,_e){let Le=a[D],fe=_(D,Z-.24),de=v(D,Z-.24),Ue=fe.x-Math.sin(de)*1.5,Ze=fe.z-Math.cos(de)*1.5,ke=_e===null?"dodge":Zp(M[D],Le.F,_e,Math.hypot(Ue,Ze)>5.6);if(_e&&(_e.slip=ke),ke==="bflip"){Le.clip(Z-.3,"bflip",{blend:.07}),Le.move(Z-.16,Z+.18,{x:Ue,z:Ze,yaw:de},"run"),h.push({u:Z-.16,type:"dash",i:D});return}if(ke==="duck"||ke==="lean"||ke==="hop"){let re=ke==="hop"?.22:.4;Le.clip(Z-(ke==="hop"?.21:.23),ke,{blend:.07}),Le.move(Z-.2,Z+.02,{x:fe.x-Math.sin(de)*re,z:fe.z-Math.cos(de)*re,yaw:de},"air");return}let We=Math.sign(Math.sin(de)*fe.z*-1+Math.cos(de)*fe.x)||1,He=(c()<.75?-We:We)||1,et=de+He*1.42;Le.clip(Z-(ke==="sspin"?.27:.24),ke,{blend:.07});let H={x:fe.x+Math.sin(et)*1-Math.sin(de)*.12,z:fe.z+Math.cos(et)*1-Math.cos(de)*.12},Ie=_(ee,Z);Le.move(Z-.22,Z+.05,{...H,yaw:Math.atan2(Ie.x-H.x,Ie.z-H.z)},"air"),h.push({u:Z-.2,type:"dash",i:D})}let X=s.win,ge=w;if(s.ko&&X>=0){let D=a[X];D.base="stand",D.setBase("stand",w-.2);let Z=Math.max(w-.35,l.at(-1).u+1),ee=_(X,Z);D.move(Z+.05,Z+.6,{x:ee.x-Math.sin(ee.yaw)*.5,z:ee.z-Math.cos(ee.yaw)*.5},"step"),D.base="win",D.clip(Z+.35,"win",{blend:.28,keep:1}),ge=Z+4.2,D.ev.push({t:ge+2,clip:"stand",from:0,rate:1,blend:.7}),h.push({u:Z+.35,type:"win",i:X})}else{me(w,0,0,.6);for(let D of a)D.base="stand",D.clip(w+.7,"stand",{blend:.4}),D.clip(w+1.3,"bow",{blend:.3,out:.3});h.push({u:w+.7,type:"time"}),ge=w+4.4}let xe=[];s.beats.forEach((D,Z)=>{for(let ee=0;ee<2;ee++){if(!k(ee,D))continue;let _e=D.stage[ee],Le=D.done[ee]>=0?s.combos[ee][D.done[ee]]:null,fe=Le||s.combos[ee][D.combo[ee]],de=Ze=>{let ke=l.filter(We=>We.beat===Ze&&(We.i===ee||Ze!==Z));return ke.length?Math.max(...ke.map(We=>We.u)):d[Ze]+.25},Ue=xe.find(Ze=>Ze.i===ee&&Ze.b0===Z-_e&&Ze.b1===Z-1);Ue||xe.push(Ue={i:ee,b0:Z-_e,at:Array.from({length:_e},(Ze,ke)=>de(Z-_e+ke))}),Ue.b1=Z,Ue.name=fe.name,Ue.n=fe.seq.length,Ue.at.push(de(Z)),Ue.done=!!Le,Ue.fin=Le?.tier===3,Ue.broke=!!D.broke[ee],Ue.from??=d[Z]}}),f.sort((D,Z)=>D.u-Z.u);let ve=[[0,0]];{let D=0,Z=0,ee=(_e,Le)=>{_e<=D||(Z+=(_e-D)/Le,D=_e,ve.push([Z,D]))};for(let _e of f)_e.add?(ee(_e.u+.012,1),Z+=_e.add,ve.push([Z,D])):_e.d&&(ee(_e.u,1),ee(_e.u+_e.d,_e.k));ee(ge+6,1)}let he=D=>{let Z=0,ee=ve.length-1;if(D>=ve[ee][0])return ve[ee][1]+D-ve[ee][0];for(;ee-Z>1;){let Ue=Z+ee>>1;ve[Ue][0]<=D?Z=Ue:ee=Ue}let[_e,Le]=ve[Z],[fe,de]=ve[ee];return fe===_e?de:Le+(de-Le)*(D-_e)/(fe-_e)},we=D=>{let Z=0,ee=ve.length-1;for(;ee-Z>1;){let Ue=Z+ee>>1;ve[Ue][1]<D?Z=Ue:ee=Ue}let[_e,Le]=ve[Z],[fe,de]=ve[ee];return de===Le?_e:_e+(fe-_e)*(D-Le)/(de-Le)};l.sort((D,Z)=>D.u-Z.u);let Ye=[100,100];for(let D of l)Ye[D.j]=Math.max(0,Ye[D.j]-(D.dmg||0)),D.dmg2&&(Ye[D.i]=Math.max(0,Ye[D.i]-D.dmg2)),D.hp=[...Ye],D.S=we(D.u);for(let D of h)D.S=we(D.u);for(let D of xe)D.S=we(D.from),D.atS=D.at.map(we);return{T:a,imp:l,fx:h,chains:xe,say:u,beatsU:d,rec:s,tEnd:ge,length:we(ge),toU:he,toS:we,NEAR:m,FAR:y,fightFrom:t.intro!==!1?we(4.5):0,koAt:s.ko&&s.win>=0?l.at(-1).S:null}}var i1=new Float64Array(1),Vw=new Int32Array(i1.buffer);function Ru(s,e){if(e===Dh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===yr||e===La){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===yr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function tm(s){let e=new Map,t=new Map,n=s.clone();return nm(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function nm(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)nm(s.children[n],e.children[n],t)}var xc=class extends ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new _c(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _c(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new $u(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ii.extractUrlBase(e);a=Ii.resolveURL(l,this.path)}else a=Ii.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new dr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===om){try{a[ct.KHR_BINARY_GLTF]=new Zu(e)}catch(f){i&&i(f);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new sf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case ct.KHR_MATERIALS_UNLIT:a[f]=new Nu;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[f]=new Ju(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[f]=new ju;break;case ct.KHR_MESH_QUANTIZATION:a[f]=new Qu;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function s1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Dt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lu=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ze(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Nt);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new va(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new _a(h),l.distance=f;break;case"spot":l=new xa(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),pi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Nu=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return en}extendParams(e,t,n){let i=[];e.color=new ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Nt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(i)}},Du=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new je(r,r)}return Promise.all(i)}},Fu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Ou=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ku=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Bu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Nt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Vt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},zu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Hu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(r[0],r[1],r[2],Nt),Promise.all(i)}},Gu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(r[0],r[1],r[2],Nt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Vt)),Promise.all(i)}},Wu=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Xu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},qu=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Yu=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Ku=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},_c=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,f=i.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,i.mode,i.filter),d})})}else return null}},$u=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Un.TRIANGLES&&l.mode!==Un.TRIANGLE_STRIP&&l.mode!==Un.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(let m of f){let y=new it,x=new G,p=new Tt,_=new G(1,1,1),E=new na(m.geometry,m.material,u);for(let w=0;w<u;w++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,w),c.SCALE&&_.fromBufferAttribute(c.SCALE,w),E.setMatrixAt(w,y.compose(x,p,_));let v=null;for(let w in c)if(w==="_COLOR_0"){let b=c[w];E.instanceColor=new wi(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(v===null){let g=E.geometry;v=new Mt,v.name=g.name;for(let M in g.attributes)v.setAttribute(M,g.attributes[M]);for(let M in g.morphAttributes)v.morphAttributes[M]=g.morphAttributes[M];g.index!==null&&v.setIndex(g.index),v.morphTargetsRelative=g.morphTargetsRelative;for(let M of g.groups)v.addGroup(M.start,M.count,M.materialIndex);g.boundingBox!==null&&(v.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(v.boundingSphere=g.boundingSphere.clone()),v.drawRange.start=g.drawRange.start,v.drawRange.count=g.drawRange.count,v.userData=Object.assign({},g.userData),E.geometry=v}let b=c[w];v.setAttribute(w,new wi(b.array,b.itemSize,b.normalized))}Bt.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),d.push(E)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},om="glTF",Xa=12,im={JSON:1313821514,BIN:5130562},Zu=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==om)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Xa,r=new DataView(e,Xa),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===im.JSON){let l=new Uint8Array(e,Xa+a,o);this.content=n.decode(l)}else if(c===im.BIN){let l=Xa+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ju=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let f=tf[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=tf[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],d=Lr[u.componentType];l[f]=d.name,c[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let y=d.attributes[m],x=c[m];x!==void 0&&(y.normalized=x)}f(d)},o,l,Nt,u)})})}},ju=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Qu=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},vc=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,f=(n-t)/h,u=f*f,d=u*f,m=e*l,y=m-l,x=-2*d+3*u,p=d-u,_=1-x,E=p-u+f;for(let v=0;v!==o;v++){let w=a[y+v+o],b=a[y+v+c]*h,g=a[m+v+o],M=a[m+v]*h;r[v]=_*w+E*b+x*g+p*M}return r}},r1=new Tt,ef=class extends vc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return r1.fromArray(r).normalize().toArray(r),r}},Un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sm={9728:Rt,9729:Xt,9984:_r,9985:ol,9986:Ea,9987:ri},rm={33071:Tn,33648:Qs,10497:Wi},Cu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},a1={CUBICSPLINE:void 0,LINEAR:_s,STEP:xs},Iu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function o1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ws({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),s.DefaultMaterial}function Ds(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function l1(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;a.push(u)}if(i){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;o.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],u=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function c1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function h1(s){let e,t=s.extensions&&s.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pu(t.attributes):e=s.indices+":"+Pu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Pu(s.targets[n]);return e}function Pu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function nf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function u1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var f1=new it,sf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new s1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new ma(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ya(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new dr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ds(r,o,i),pi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Ii.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Cu[i.type],o=Lr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Lt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Cu[i.type],l=Lr[i.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,y,x;if(d&&d!==f){let p=Math.floor(u/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,E=t.cache.get(_);E||(y=new l(o,p*d,i.count*d/h),E=new or(y,d/h),t.cache.add(_,E)),x=new lr(E,c,u%d/h,m)}else o===null?y=new l(i.count*c):y=new l(o,u,i.count*c),x=new Lt(y,c,m);if(i.sparse!==void 0){let p=Cu.SCALAR,_=Lr[i.sparse.indices.componentType],E=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,w=new _(a[1],E,i.sparse.count*p),b=new l(a[2],v,i.sparse.count*c);o!==null&&(x=new Lt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let g=0,M=w.length;g<M;g++){let L=w[g];if(x.setX(L,b[g*c]),c>=2&&x.setY(L,b[g*c+1]),c>=3&&x.setZ(L,b[g*c+2]),c>=4&&x.setW(L,b[g*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=sm[u.magFilter]||Xt,h.minFilter=sm[u.minFilter]||ri,h.wrapS=rm[u.wrapS]||Wi,h.wrapT=rm[u.wrapT]||Wi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Rt&&h.minFilter!==Xt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(d,m){t.parse(u,d,m)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(u){return new Promise(function(d,m){let y=d;t.isImageBitmapLoader===!0&&(y=function(x){let p=new jt(x);p.needsUpdate=!0,d(p)}),t.load(Ii.resolveURL(u,r.path),y,void 0,m)})})}let f=h.then(function(u){return l===!0&&o.revokeObjectURL(c),pi(u,a),u.userData.mimeType=a.mimeType||u1(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new fr,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ur,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ws}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let f=i[ct.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new ze(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Nt),o.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Vt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=In);let h=r.alphaMode||Iu.OPAQUE;if(h===Iu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Iu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==en&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new je(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==en&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==en){let f=r.emissiveFactor;o.emissive=new ze().setRGB(f[0],f[1],f[2],Nt)}return r.emissiveTexture!==void 0&&a!==en&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(l).then(function(){let f=new a(o);return r.name&&(f.name=r.name),pi(f,r),t.associations.set(f,{materials:e}),r.extensions&&Ds(i,f,r),f})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return am(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=h1(l),f=i[h];if(f)a.push(f.promise);else{let u;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=am(new Mt,l,t),l.mode===Un.TRIANGLE_STRIP?u=u.then(d=>Ru(d,La)):l.mode===Un.TRIANGLE_FAN&&(u=u.then(d=>Ru(d,yr))),i[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?o1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let d=0,m=h.length;d<m;d++){let y=h[d],x=a[d],p,_=l[d];if(x.mode===Un.TRIANGLES||x.mode===Un.TRIANGLE_STRIP||x.mode===Un.TRIANGLE_FAN||x.mode===void 0){let E=r.isSkinnedMesh===!0,v=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");E&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=E&&v?new ti(y,_):new pt(y,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(x.mode===Un.LINES)p=new ia(y,_);else if(x.mode===Un.LINE_STRIP)p=new Ms(y,_);else if(x.mode===Un.LINE_LOOP)p=new sa(y,_);else if(x.mode===Un.POINTS)p=new ra(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&c1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),pi(p,r),x.extensions&&Ds(i,p,x),t.assignFinalMaterial(p),f.push(p)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Ds(i,f[0],r),f[0];let u=new Wt;r.extensions&&Ds(i,u,r),t.associations.set(u,{meshes:e});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt($l.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ts(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let f=a[l];if(f){o.push(f);let u=new it;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ta(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let f=0,u=i.channels.length;f<u;f++){let d=i.channels[f],m=i.samplers[d.sampler],y=d.target,x=y.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,_=i.parameters!==void 0?i.parameters[m.output]:m.output;y.node!==void 0&&(a.push(this.getDependency("node",x)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],m=f[2],y=f[3],x=f[4],p=[];for(let E=0,v=u.length;E<v;E++){let w=u[E],b=d[E],g=m[E],M=y[E],L=x[E];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let T=n._createAnimationTracks(w,b,g,M,L);if(T)for(let R=0;R<T.length;R++)p.push(T[R])}let _=new Es(r,void 0,p);return pi(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,f1)});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,m=f[0];h.pivot=new G().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new cr:l.length>1?h=new Wt:l.length===1?h=l[0]:h=new Bt,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=a),pi(h,r),r.extensions&&Ds(n,h,r),r.matrix!==void 0){let f=new it;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(h);i.associations.set(h,{...f})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Wt;n.name&&(r.name=i.createUniqueName(n.name)),pi(r,n),n.extensions&&Ds(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,f=c.length;h<f;h++){let u=c[h];u.parent!==null?r.add(tm(u)):r.add(u)}let l=h=>{let f=new Map;for(let[u,d]of i.associations)(u instanceof mn||u instanceof jt)&&f.set(u,d);return h.traverse(u=>{let d=i.associations.get(u);d!=null&&f.set(u,d)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}is[r.path]===is.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(is[r.path]){case is.weights:h=Ai;break;case is.rotation:h=Ri;break;case is.translation:case is.scale:h=Ki;break;default:n.itemSize===1?h=Ai:h=Ki;break}let f=i.interpolation!==void 0?a1[i.interpolation]:_s,u=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let y=new h(c[d]+"."+is[r.path],t.array,u,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=nf(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ri?ef:vc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function d1(s,e,t){let n=e.attributes,i=new Sn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),o.normalized){let h=nf(Lr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new G,c=new G;for(let l=0,h=r.length;l<h;l++){let f=r[l];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,m=u.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),u.normalized){let y=nf(Lr[u.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new pn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function am(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=tf[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return rt.workingColorSpace!==Nt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),pi(s,e),d1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?l1(s,e.targets,t):s})}var rf=`
#include <common>
#include <skinning_pars_vertex>
attribute vec2 uv1; varying vec2 vUv; varying vec3 vN; varying vec3 vP; varying float vShade; uniform float outline; uniform vec2 px;
void main(){ vUv=uv; vShade=uv1.x*2.-1.; float line=uv1.y*2.;
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec4 w=modelMatrix*vec4(transformed,1.); vN=normalize(mat3(modelMatrix)*objectNormal); vP=w.xyz; vec4 e=viewMatrix*w; float back=(line>1.15?.062:0.)+(outline>0.?.012:0.); line=min(line,1.); e.xyz*=1.+back/length(e.xyz); gl_Position=projectionMatrix*e;
  if(outline>0.){ vec4 e2=viewMatrix*(w+vec4(vN*.01,0.)); e2.xyz*=1.+back/length(e2.xyz); vec4 q=projectionMatrix*e2; vec2 d=q.xy/q.w-gl_Position.xy/gl_Position.w; float L=length(d*px); vec2 dir=L>1e-5?d*px/L:vec2(0.);
    float world=.0052*line*outline; float s=min(world*projectionMatrix[1][1]/gl_Position.w*px.y, 3.2*outline*line); gl_Position.xy+=dir/px*s*gl_Position.w; } }`,p1=`
uniform sampler2D map; uniform vec3 sun; uniform vec3 shadeTint; uniform vec3 shadeLight; uniform vec3 rim; uniform float rimK; uniform float flash; uniform float glow; uniform vec3 glowC; varying vec2 vUv; varying vec3 vN; varying vec3 vP; varying float vShade;
void main(){ vec3 c=texture2D(map,vUv).rgb; vec3 n=normalize(vN); vec3 v=normalize(cameraPosition-vP);
  float l=dot(n,normalize(sun))*.5+.5+vShade*.6; float lit=smoothstep(.56,.585,l); float deep=smoothstep(.27,.30,l);
  float lum=dot(c,vec3(.3,.6,.1)); float mx=max(c.r,max(c.g,c.b)), sat=mx-min(c.r,min(c.g,c.b)); float skin=step(c.b,c.g)*step(c.g,c.r)*smoothstep(.45,.6,lum); vec3 s=c*mix(shadeTint,shadeLight,smoothstep(.45,.80,lum)); vec3 o=mix(mix(s*.62,s,deep),c,lit);
  float f=1.-max(dot(n,v),0.); float side=smoothstep(-.35,.25,dot(n,normalize(vec3(-sun.x*1.4,.55,-sun.z)))+.15); float r=smoothstep(.70,.77,f)*side*step(-.45,vShade)*(.30+.70*smoothstep(.05,.16,sat))*(1.-skin);
  o=mix(o,rim,r*rimK*(1.-smoothstep(.45,.8,lum)));
  o=mix(o,c*1.05+glowC*.30,glow*.55); gl_FragColor=vec4(mix(o,vec3(1.),flash),1.); }`,m1="uniform vec3 glowC; uniform float glow,k; void main(){ gl_FragColor=vec4(glowC*glow*k,1.); }",g1="uniform vec3 ink; void main(){ gl_FragColor=vec4(ink,1.); }",Oi={px:{value:new je(640,360)},sun:{value:new G(.45,.75,.75)}},x1={samurai:{name:"The Samurai",trail:[.18,.42,1],on:0,glow:[.35,.55,1]},ronin:{name:"The Ronin",rim:[1,.4,.38],shade:[.52,.44,.56],trail:[1,.13,.12],glow:[1,.16,.14],on:.25},ninja:{name:"The Ninja",rim:[.62,.45,.95],trail:[.56,.2,1],glow:[.62,.28,1],on:.9},spearman:{name:"The Spearman",rim:[1,.86,.55],shade:[.5,.45,.52],trail:[1,.66,.14],glow:[1,.7,.22],on:0},archer:{name:"The Archer",rim:[.45,.85,.5],shade:[.46,.52,.62],trail:[.2,1,.36],glow:[.22,1,.42],on:.35},mage:{name:"The Mage Knight",rim:[.45,.62,1],trail:[.12,.45,1],glow:[.16,.52,1],on:1},berserker:{name:"The Berserker",rim:[1,.42,.36],shade:[.52,.42,.55],trail:[1,.12,.1],glow:[1,.14,.14],on:.55},monk:{name:"The Monk",rim:[1,.84,.45],shade:[.62,.5,.52],trail:[1,.7,.16],glow:[1,.72,.2],on:0},assassin:{name:"The Assassin",rim:[.66,.48,1],trail:[.52,.18,1],glow:[.6,.26,1],on:.9},paladin:{name:"The Paladin",rim:[.55,.7,1],trail:[1,.72,.2],glow:[1,.7,.2],on:.6}},lm={},_1=s=>new Promise((e,t)=>{let n=globalThis.createImageBitmap;try{globalThis.createImageBitmap=void 0,new xc().parse(s,"",e,t)}finally{globalThis.createImageBitmap=n}});async function cm(s,e={}){e={...x1[e.who]||{},...e};let t=await _1(await(lm[s]??=fetch(s).then(h=>{if(!h.ok)throw Error("Could not load "+s);return h.arrayBuffer()}).catch(h=>{throw delete lm[s],h}))),n=[];t.scene.traverse(h=>{h.isSkinnedMesh&&n.push(h)});let i=[];for(let h of n){let f=h.material.map;f.colorSpace=Kn,f.anisotropy=8,f.needsUpdate=!0,h.frustumCulled=!1;let u=new xt({vertexShader:rf,fragmentShader:p1,uniforms:{map:{value:f},sun:Oi.sun,px:Oi.px,outline:{value:0},flash:{value:0},glow:{value:0},glowC:{value:new G(...e.glow||e.rim||[.4,.6,1])},shadeTint:{value:new ze().setRGB(...e.shade||[.5,.47,.66],Nt)},shadeLight:{value:new ze().setRGB(...e.shadeLight||e.shade||[.66,.6,.74],Nt)},rim:{value:new ze().setRGB(...e.rim||[.32,.42,.92],Nt)},rimK:{value:e.rimK??.62}}}),d=new xt({vertexShader:rf,fragmentShader:g1,side:Ft,uniforms:{px:Oi.px,outline:{value:1},ink:{value:new ze().setRGB(.02,.02,.05,Nt)}}});h.material=u;let m=new ti(h.geometry,d);m.frustumCulled=!1,m.bind(h.skeleton,h.bindMatrix),h.parent.add(m),i.push(u)}let r=[],a=new G(...e.glow||e.rim||[.4,.6,1]);for(let h of n)if(/^Weapon/.test(h.name))for(let[f,u]of[[2.2,.42],[4.2,.24],[7,.13],[10.5,.07]]){let d=new xt({vertexShader:rf,fragmentShader:m1,side:Ft,transparent:!0,depthWrite:!1,blending:Xn,uniforms:{px:Oi.px,outline:{value:f},glow:{value:0},glowC:{value:a},k:{value:u}}}),m=new ti(h.geometry,d);m.frustumCulled=!1,m.renderOrder=3,m.bind(h.skeleton,h.bindMatrix),h.parent.add(m),m.visible=!1,r.push(m)}let o=h=>{for(let f of r)f.visible=h>.01,f.material.uniforms.glow.value=h;n.forEach((f,u)=>{/^Weapon/.test(f.name)&&(i[u].uniforms.glow.value=Math.min(1,h))})};o(e.glowOn??0);let c=new Ma(t.scene),l=Object.fromEntries(t.animations.map(h=>[h.name,h]));return{scene:t.scene,mixer:c,clips:l,mats:i,glow:o,look:e,bones:Object.fromEntries(n[0].skeleton.bones.map(h=>[h.name.replace(/[.]/g,""),h]))}}var ss=(s=0,e=0,t=0)=>new G(s,e,t),Us=ss(),qa=ss(),Qt=ss(),af=ss(),yc=ss(),Fs=ss(),Nr=new Tt,hm=new Tt,um=new Tt,Mc=new Tt,v1=`#include <common>
#include <skinning_pars_vertex>
uniform vec3 sun; uniform float lift; varying float h; void main(){
#include <begin_vertex>
#include <skinbase_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.); h=w.y; vec3 s=normalize(sun); float k=max(s.y,.34); w.xz-=s.xz/k*max(w.y,0.); w.y=lift; gl_Position=projectionMatrix*viewMatrix*w; }`,of={value:new G(.4,.8,.5)},lf={value:new ze(.42,.42,.58)},Sc=class s{static async load(e,t){let n=new s;n.who=e;let i=n.f=await cm(t,{who:e});n.root=i.scene,n.root.userData.actor=1,n.look=i.look,n.acts={},n.b=i.bones,n.meshes=[],i.scene.traverse(a=>{a.isSkinnedMesh&&a.material.fragmentShader?.includes("sampler2D map")&&n.meshes.push(a)});let r=new xt({vertexShader:v1,fragmentShader:"uniform vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}",uniforms:{sun:of,lift:{value:.014},tint:lf},transparent:!0,depthWrite:!1,blending:Pi,blendSrc:rl,blendDst:al,stencilWrite:!0,stencilFunc:Fh,stencilRef:1,stencilZPass:Uh,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});n.shadows=[];for(let a of n.meshes){let o=new ti(a.geometry,r);o.frustumCulled=!1,o.renderOrder=-4,o.bind(a.skeleton,a.bindMatrix),a.parent.add(o),n.shadows.push(o)}return n.legs=["L","R"].map(a=>({hip:n.b["thigh"+a],knee:n.b["shin"+a],foot:n.b["foot"+a],s:a})),n.prev=null,n.lift={L:0,R:0},n}act(e,t){let n=e+(t?"#":"");if(this.acts[n])return this.acts[n];let i=this.f.clips[e];if(!i)throw Error("no clip "+e);let r=this.f.mixer.clipAction(t?i.clone():i);return r.setLoop(Xl),r.clampWhenFinished=!0,this.acts[n]=r}pose(e){let t=new Set;e.forEach((n,i)=>{let r=this.act(n.clip,i>0&&e[0].clip===n.clip);t.add(r),!r.isRunning()&&!r.__on&&(r.reset(),r.play(),r.__on=1),r.paused=!0,r.enabled=!0,r.setEffectiveWeight(Math.max(1e-4,n.w)),r.time=n.time});for(let n in this.acts){let i=this.acts[n];i.__on&&!t.has(i)&&(i.stop(),i.__on=0)}this.f.mixer.update(0)}set(e,t,n,i){let r=e.pos(t,1),a=e.clips(t);this.pose(a);let o=this.root;o.position.set(r.x,0,r.z),o.rotation.set(0,r.yaw,0);let c=0,l=0;for(let f of e.flinch){let u=t-f.t;if(u>=0&&u<.5){let d=f.a*Math.sin(Math.min(1,u/.06)*Math.PI/2)*Math.exp(-u*8);d>c&&(c=d,l=f.dir)}}c>.01&&(Fs.set(Math.cos(l),0,-Math.sin(l)),Nr.setFromAxisAngle(Fs,c*.3),hm.setFromAxisAngle(Fs.set(0,1,0),r.yaw),this.b.spine.updateWorldMatrix(!0,!1),this.twist(this.b.spine,Nr)),o.updateMatrixWorld(!0),this.p=r,this.cl=a;let h=r.m;this.feet(e,t,r,h,n);for(let f of this.f.mats)f.uniforms.flash.value=this.flash||0}twist(e,t){e.getWorldQuaternion(um),e.parent.getWorldQuaternion(Mc),e.quaternion.copy(Mc.invert().multiply(hm.copy(t).multiply(um)))}feet(e,t,n,i,r){let a=i.D?Math.atan2(i.b.x-i.a.x,i.b.z-i.a.z)-n.yaw:0,o=Math.sin(a),c=n.lunge||0,l={};for(let h of this.legs){h.foot.getWorldPosition(Qt);let f=0,u=0,d=0,m=Math.cos(a)>=0,y=Math.abs(o)>.6?o>0:m,x=h.s==="L"===y,p=e.foot(i,t,x);if(p){let g=p.k,M=Qt.x-n.x+Math.sin(n.yaw)*c*0,L=Qt.z-n.z,T=(Y,q)=>{let K=Y.yaw-n.yaw,me=Math.cos(K),ae=Math.sin(K);return q[0]=Y.x+M*me+L*ae,q[1]=Y.z-M*ae+L*me,q},R=T(i.a,[]),N=T(i.b,[]),I=R[0]+(N[0]-R[0])*g,O=R[1]+(N[1]-R[1])*g,k=n.x-(c?Math.sin(n.yaw)*c:0),$=n.z-(c?Math.cos(n.yaw)*c:0);f=I+(n.x-k)-Qt.x,u=O+(n.z-$)-Qt.z;let W=Math.hypot(f,u);W>.62&&(f*=.62/W,u*=.62/W),d=p.lift}let _=Qt.x+f,E=Qt.z+u,v=this.prev&&this.prev[h.s],w=0;if(v&&r>0&&r<.2&&(w=Math.hypot(_-v[0],E-v[1])/r),l[h.s]=[_,E],!p&&Qt.y<.16){let g=Math.min(.1,Math.max(0,w-.5)*.035);this.lift[h.s]+=(g-this.lift[h.s])*Math.min(1,r*22),d=this.lift[h.s]}else this.lift[h.s]*=.6;i.mode==="run"&&t<i.t1&&(d=0);let b=Math.max(0,.098-Qt.y);Math.abs(f)+Math.abs(u)+d+b>.004&&this.leg(h,f,d+b,u)}this.prev=l}leg(e,t,n,i){let{hip:r,knee:a,foot:o}=e;r.getWorldPosition(Us),a.getWorldPosition(qa),o.getWorldPosition(Qt),o.getWorldQuaternion(Mc);let c=Mc.clone();af.set(Qt.x+t,Qt.y+n,Qt.z+i);let l=Us.distanceTo(qa),h=qa.distanceTo(Qt),f=Us.distanceTo(Qt),u=Math.min(Us.distanceTo(af),(l+h)*.998),d=(E,v,w)=>Math.acos(Math.min(1,Math.max(-1,(E*E+v*v-w*w)/(2*E*v)))),m=d(l,h,f),y=d(l,h,u);yc.subVectors(Us,qa),Fs.subVectors(Qt,qa);let x=ss().crossVectors(yc,Fs);if(x.lengthSq()<1e-8)return;x.normalize(),Nr.setFromAxisAngle(x,y-m);let p=(E,v)=>{let w=E.getWorldQuaternion(new Tt),b=E.parent.getWorldQuaternion(new Tt);E.quaternion.copy(b.invert().multiply(v.clone().multiply(w))),E.updateWorldMatrix(!1,!0)};p(a,Nr),o.getWorldPosition(Qt),yc.subVectors(Qt,Us).normalize(),Fs.subVectors(af,Us).normalize(),Nr.setFromUnitVectors(yc,Fs),p(r,Nr);let _=o.parent.getWorldQuaternion(new Tt);o.quaternion.copy(_.invert().multiply(c)),o.updateWorldMatrix(!1,!0)}at(e,t=ss()){return this.b[e].getWorldPosition(t)}};var yt={fog:{value:new ze(.2,.22,.4)},near:{value:14},far:{value:60},sun:{value:new G(-.4,.7,-.5)},shade:{value:new ze(.42,.44,.72)},warm:{value:new ze(1,.62,.25)},time:{value:0},rim:{value:new ze(.45,.52,.95)},rimK:{value:.5},dim:{value:0},dimC:{value:new ze(.05,.05,.12)}},bc="float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}",y1="attribute vec3 color; attribute vec4 k; varying vec3 vC,vN,vP,vO; varying vec4 vK; uniform float time; void main(){ vC=color; vK=k; vec3 p=position; if(k.w>0.){ float a=k.w; p.z+=sin(time*2.1+p.y*1.7+p.x*2.)*.16*a; p.x+=sin(time*1.6+p.y*2.3)*.07*a; } vO=p; vec4 w=modelMatrix*vec4(p,1.); vN=normalize(mat3(modelMatrix)*normal); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",M1=`varying vec3 vC,vN,vP,vO; varying vec4 vK; uniform vec3 fog,sun,shade,rim,dimC; uniform float near,far,rimK,dim; ${bc}
void main(){ vec3 n=normalize(vN),v=normalize(cameraPosition-vP); if(!gl_FrontFacing)n=-n; float l=dot(n,normalize(sun))*.5+.5; float g=0.; vec2 q=abs(n.y)>.6?vO.xz:abs(n.x)>.6?vO.zy:vO.xy; if(vK.x>.5&&vK.x<1.5)g=ns(vec2(q.x*9.,q.y*1.1))*.6+ns(vec2(q.x*26.,q.y*2.))*.4-.5; else if(vK.x>1.5&&vK.x<2.5)g=ns(q*2.6)*.6+ns(q*8.)*.4-.5; else if(vK.x>2.5)g=ns(vec2(q.x*30.,q.y*3.))-.5;
 l+=g*.16; float lit=smoothstep(.53,.56,l),deep=smoothstep(.27,.30,l); vec3 c=vC*(1.+floor(g*5.+.5)*.075); float sn=vK.z*smoothstep(.42,.5,n.y+ (ns(vO.xz*2.)-.5)*.3); c=mix(c,vec3(.86,.90,1.),sn); vec3 s=c*shade; vec3 o=mix(mix(s*.66,s,deep),c,lit); float f=1.-max(dot(n,v),0.); o+=rim*rimK*smoothstep(.74,.80,f)*step(.1,n.y+.6)*.5*(1.-vK.y); o=mix(o,vC*1.15,vK.y); float d=length(vP-cameraPosition); o=mix(o,fog,smoothstep(near,far,d)*(1.-vK.y*.6)); o=mix(o,dimC,dim*.82*(1.-vK.y*.4)); { float l0=dot(o,vec3(.30,.42,.28)); float cool0=smoothstep(-.32,-.10,o.b-o.r); vec3 r0=l0<.34?mix(vec3(.035,.006,.012),vec3(.46,.035,.06),l0/.34):l0<.62?mix(vec3(.46,.035,.06),vec3(.86,.16,.15),(l0-.34)/.28):mix(vec3(.86,.16,.15),vec3(1.,.80,.72),min(1.,(l0-.62)/.36)); gl_FragColor=vec4(mix(o,r0,cool0),1.); } }`,S1="attribute vec3 aN; attribute vec4 k; uniform vec2 px; uniform float w,time; varying float vD; void main(){ vec3 p=position; if(k.w>0.){ float a=k.w; p.z+=sin(time*2.1+p.y*1.7+p.x*2.)*.16*a; p.x+=sin(time*1.6+p.y*2.3)*.07*a; } vec4 e=modelViewMatrix*vec4(p,1.); vD=-e.z; vec4 c=projectionMatrix*e; vec3 n=normalize(normalMatrix*aN); vec2 d=normalize(n.xy+1e-5); float s=min(.011*projectionMatrix[1][1]/c.w*px.y,2.6)*w; c.xy+=d/px*s*c.w; gl_Position=c; }",b1=()=>new xt({vertexShader:y1,fragmentShader:M1,side:2,uniforms:yt}),w1=()=>new xt({vertexShader:S1,side:Ft,uniforms:{px:Oi.px,w:{value:1},near:yt.near,far:yt.far,fog:yt.fog,time:yt.time,dim:yt.dim},fragmentShader:"varying float vD; uniform float near,far,dim; uniform vec3 fog; void main(){ gl_FragColor=vec4(mix(mix(vec3(.05,.01,.015),vec3(.20,.02,.03),smoothstep(near,far,vD)),vec3(.02,.02,.05),dim*.8),1.); }"}),Dr=class{constructor(){this.P=[],this.N=[],this.C=[],this.K=[],this.A=[],this.m=new it,this.st=[]}add(e,t,n=[0,0,0,0],i){e=e.index?e.toNonIndexed():e;let r=new it().copy(this.m);i&&r.multiply(i),e=e.clone().applyMatrix4(r);let a=e.attributes.position,o=e.attributes.normal,c=new ze(t).convertLinearToSRGB(),l=f=>`${a.getX(f).toFixed(3)},${a.getY(f).toFixed(3)},${a.getZ(f).toFixed(3)}`,h=new Map;for(let f=0;f<a.count;f++){let u=l(f),d=h.get(u)||[0,0,0,new Set],m=[o.getX(f),o.getY(f),o.getZ(f)],y=m.map(x=>x.toFixed(1)).join();d[3].has(y)||(d[3].add(y),d[0]+=m[0],d[1]+=m[1],d[2]+=m[2]),h.set(u,d)}for(let f=0;f<a.count;f++){this.P.push(a.getX(f),a.getY(f),a.getZ(f)),this.N.push(o.getX(f),o.getY(f),o.getZ(f)),this.C.push(c.r,c.g,c.b),this.K.push(...n);let u=h.get(l(f)),d=Math.hypot(u[0],u[1],u[2])||1;this.A.push(u[0]/d,u[1]/d,u[2]/d)}return this}push(e=0,t=0,n=0,i=0,r=0,a=0,o=1){return this.st.push(this.m.clone()),this.m.multiply(new it().compose(new G(e,t,n),new Tt().setFromEuler(new Cn(r,i,a,"YXZ")),new G(o,o,o))),this}pop(){return this.m=this.st.pop(),this}T(e,t,n,i=0,r=0,a=0){return new it().compose(new G(e,t,n),new Tt().setFromEuler(new Cn(i,r,a,"YXZ")),new G(1,1,1))}box(e,t,n,i,r,a,o,c,l=[0,0,0]){return this.add(new qi(i,r,a),o,c,this.T(e,t,n,...l))}cyl(e,t,n,i,r,a,o,c,l=[0,0,0],h=12){return this.add(new Yi(i,r,a,h),o,c,this.T(e,t,n,...l))}ball(e,t,n,i,r,a,o=1,c=10){let l=new bs(i,c,Math.ceil(c*.7));return l.scale(1,o,1),l.computeVertexNormals(),this.add(l,r,a,this.T(e,t,n))}tor(e,t,n,i,r,a,o,c=[0,0,0],l=20){return this.add(new fa(i,r,6,l),a,o,this.T(e,t,n,...c))}sheet(e,t,n,i,r){let a=[],o=(l,h)=>e(l/t,h/n);for(let l=0;l<t;l++)for(let h=0;h<n;h++){let f=o(l,h),u=o(l+1,h),d=o(l+1,h+1),m=o(l,h+1);a.push(...f,...u,...d,...f,...d,...m)}let c=new Mt;return c.setAttribute("position",new at(a,3)),c.computeVertexNormals(),this.add(c,i,r)}mesh(e,{ink:t=1}={}){let n=new Mt,i=(o,c,l)=>n.setAttribute(o,new at(c,l));i("position",this.P,3),i("normal",this.N,3),i("color",this.C,3),i("k",this.K,4),i("aN",this.A,3);let r=new Wt,a=new pt(n,b1());if(r.add(a),t){let o=[];for(let h=0;h<this.P.length/3;h+=3)this.K[h*4+3]||o.push(h,h+1,h+2);let c=n.clone();c.setIndex(o);let l=new pt(c,w1());l.material.uniforms.w.value=t,r.add(l),r.ink=l,l.frustumCulled=!1}return a.frustumCulled=!1,r.body=a,e.add(r),r.tris=this.P.length/9,r}};function Ya(s,e,t=2.2){let n=new pt(new gn(1,1),new xt({transparent:!0,depthWrite:!1,blending:Xn,uniforms:{c:{value:new G(...s)},a:{value:1},f:{value:t}},vertexShader:"varying vec2 v; uniform float f; void main(){v=uv*2.-1.; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); c.xy+=position.xy*length(modelMatrix[0].xyz); gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 v; uniform vec3 c; uniform float a,f; void main(){ float r=max(0.,1.-length(v)); gl_FragColor=vec4(c*pow(r,f)*a,1.); }"}));return n.scale.setScalar(e),n.renderOrder=4,n}function cf(s,{n:e=260,box:t=[26,11,26],size:n=.05,color:i=[.9,.94,1],fall:r=.8,wind:a=[.5,0,.2],sway:o=.5,alpha:c=.85,long:l=0}={}){let h=new Mt,f=[],u=[],d=[];for(let y=0;y<e;y++){let x=[0,0,0].map((_,E)=>{let v=Math.sin((y*3+E+1)*12.9898)*43758.5453;return v-Math.floor(v)}),p=Math.sin(y*7.31)*.5+.5;for(let _ of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])f.push(...x),d.push(..._),u.push(.5+p,y*1.7)}h.setAttribute("position",new at(f,3)),h.setAttribute("uvv",new at(d,2)),h.setAttribute("s",new at(u,2));let m=new pt(h,new xt({transparent:!0,depthWrite:!1,uniforms:{time:yt.time,b:{value:new G(...t)},w:{value:new G(a[0],-r,a[2])},size:{value:n},c:{value:new G(...i)},sw:{value:o},al:{value:c},lg:{value:l}},vertexShader:"attribute vec2 uvv,s; varying vec2 v; varying float sp; uniform float time,size,sw,lg; uniform vec3 b,w; void main(){ v=uvv; vec3 p=position*b+w*time*(.6+s.x*.5); p.x+=sin(time*1.3+s.y)*sw; p.z+=cos(time*1.1+s.y*1.3)*sw; p=mod(p,b)-b*vec3(.5,0.,.5); sp=sin(time*(2.+s.x*3.)+s.y); vec4 e=viewMatrix*vec4(p,1.); float a=time*1.7*(s.x-.4)+s.y; vec2 q=uvv*size*s.x*smoothstep(1.0,3.2,-e.z); q.y*=1.+lg*(.4+.6*abs(sp)); q=mat2(cos(a),-sin(a),sin(a),cos(a))*q; e.xy+=q; gl_Position=projectionMatrix*e; }",fragmentShader:"varying vec2 v; uniform vec3 c; uniform float al; void main(){ float r=length(v); if(r>1.)discard; gl_FragColor=vec4(c,al*smoothstep(1.,.45,r)); }"}));return m.frustumCulled=!1,m.renderOrder=7,s.add(m),m}var E1="varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }";function fm(s){let e=new Wt;s.add(e);let t=[],n=()=>{yt.fog.value.setRGB(.205,.225,.43),yt.near.value=15,yt.far.value=62,yt.sun.value.set(-.35,.62,-.7),yt.shade.value.setRGB(.4,.42,.72),yt.rim.value.setRGB(.5,.6,1),yt.rimK.value=.5,yt.dimC.value.setRGB(.03,.032,.085)};n();let i=new pt(new bs(40,32,20),new xt({side:Ft,depthWrite:!1,uniforms:{time:yt.time,dim:yt.dim,dimC:yt.dimC},vertexShader:E1,fragmentShader:`varying vec3 d; uniform float time,dim; uniform vec3 dimC; ${bc}
   float ridge(float a,float f,float s){ return ns(vec2(a*f+s,s))*.6+ns(vec2(a*f*2.7+s,s*2.))*.28+ns(vec2(a*f*7.+s,s*3.))*.12; }
   void main(){ vec3 v=normalize(d); float a=atan(v.x,-v.z),h=v.y; vec3 c=mix(vec3(.115,.12,.24),vec3(.04,.042,.10),smoothstep(-.02,.55,h)); 
    vec2 g=vec2(a*42.,h*42.); vec2 id=floor(g); float st=step(.955,h1(id))*smoothstep(.36,.10,length(fract(g)-.5))*smoothstep(.12,.4,h); c+=st*vec3(.7,.75,1.)*(.55+.45*sin(time*2.+h1(id+3.)*30.));
    vec3 md=normalize(vec3(-.03,.118,-1.)); float m=dot(v,md); vec3 u=normalize(cross(md,vec3(0,1,0))),w=cross(u,md); vec2 q=vec2(dot(v,u),dot(v,w)); float r=length(q); float R=.128; c+=vec3(.34,.02,.05)*exp(-max(r-R,0.)*7.)*.55*step(0.,m); float disc=smoothstep(R,R-.004,r)*step(0.,m); float cr=ns(q*26.+3.)*.6+ns(q*60.)*.4; vec3 mc=vec3(1.,.115,.15); c=mix(c,mc,disc);
    float cl=ns(vec2(a*2.6+time*.010,h*15.))*.6+ns(vec2(a*7.+time*.016,h*38.))*.4; float band=smoothstep(.05,.16,h)*smoothstep(.60,.22,h); float cm=smoothstep(.55,.585,cl)*band; vec3 cc=mix(vec3(.15,.165,.35),vec3(.52,.55,.86),smoothstep(.50,0.,r-.05)*step(0.,m)); c=mix(c,cc,cm*.55*(1.-disc*.9)); float edge=smoothstep(.55,.565,cl)*(1.-smoothstep(.565,.60,cl))*band; c+=edge*vec3(.35,.38,.62)*smoothstep(.75,.0,r)*step(0.,m);
    float m1=.012+.085*pow(ridge(a,1.5,4.),1.4),m2=.004+.055*ridge(a,2.6,9.); vec3 k1=vec3(.175,.195,.40),k2=vec3(.125,.14,.31); float sn1=step(m1-.045-.05*ns(vec2(a*30.,2.)),h)*step(.09,m1); c=mix(c,mix(k1,vec3(.50,.55,.86),sn1*step(.36+(m1-h)*2.2,ns(vec2(a*34.+h*14.,h*26.)))),smoothstep(.0015,-.0015,h-m1)); c=mix(c,k2,smoothstep(.0015,-.0015,h-m2)); c=mix(c,vec3(.205,.225,.43),smoothstep(.055,-.02,h));
    c=mix(c,dimC,dim*.8); { float l0=dot(c,vec3(.30,.42,.28)); float cool0=smoothstep(-.32,-.10,c.b-c.r); vec3 r0=l0<.34?mix(vec3(.035,.006,.012),vec3(.46,.035,.06),l0/.34):l0<.62?mix(vec3(.46,.035,.06),vec3(.86,.16,.15),(l0-.34)/.28):mix(vec3(.86,.16,.15),vec3(1.,.80,.72),min(1.,(l0-.62)/.36)); gl_FragColor=vec4(mix(c,r0,cool0),1.); } }`}));i.renderOrder=-20,i.frustumCulled=!1,e.add(i);let r=new pt(new Ss(46,64),new xt({uniforms:{fog:yt.fog,near:yt.near,far:yt.far,time:yt.time,dim:yt.dim,dimC:yt.dimC,crack:{value:Array.from({length:6},()=>new mt(0,0,0,0))},lamp:{value:new G(1,.55,.22)}},vertexShader:"varying vec3 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 p; uniform vec3 fog,dimC,lamp; uniform float near,far,time,dim; uniform vec4 crack[6]; ${bc}
   float ln(float d,float w){ return smoothstep(w,w*.35,abs(d)); }
   void main(){ vec2 q=p.xz; float r=length(q),a=atan(q.y,q.x); float n=ns(q*1.7)*.6+ns(q*6.)*.4; vec3 st=vec3(.355,.37,.555); 
    float rg=r<1.5?0.:r<8.6?floor((r-1.5)/1.42)+1.:7.; float cnt=rg<.5?1.:6.+rg*5.; float u=(a/6.28318+.5)*cnt+mod(rg,2.)*.5; float id=h1(vec2(floor(u),rg)); st*=.90+.16*id; st*=1.+floor((n-.5)*5.+.5)*.045; float rr=fract((r-1.5)/1.42),w=fwidth(r)*1.1; float j=max(r<1.5?0.:smoothstep(.018+w,.006,min(rr,1.-rr)*1.42),rg>.5?smoothstep(.020+w,.006,abs(fract(u)-.5-.0)<.5?min(fract(u),1.-fract(u))/cnt*6.283*r:1.):0.); st*=1.-.62*j; st+=vec3(.10,.11,.16)*smoothstep(.055,.03,rr*1.42)*step(.02,rr)*step(1.5,r)*.6;
    float c1=max(ln(r-1.5,.035),ln(r-1.36,.016)); float em=max(c1,max(ln(r-5.74,.030),ln(r-5.58,.012))); vec2 t=q; float cres=smoothstep(.02,.0,abs(length(t)-1.02)-.030); float tri=0.; for(int i=0;i<3;i++){float x=float(i)*2.0944+.52; vec2 e=vec2(cos(x),sin(x)); vec2 f=t-e*.56; tri=max(tri,smoothstep(.02,.0,abs(length(f)-.40)-.022));} em=max(em,max(cres,tri*step(r,1.0))); st=mix(st,vec3(.185,.19,.33),em*.85);
    float sn=smoothstep(.46,.52,n*.55+smoothstep(6.4,9.6,r)*.72+ (ns(q*.7)-.5)*.35); vec3 snow=mix(vec3(.50,.55,.82),vec3(.70,.75,.97),smoothstep(.45,.5,ns(q*.45+2.)*.7+ns(q*2.3)*.3)); vec3 c=mix(st,snow,sn); float lip=smoothstep(.40,.46,n*.55+smoothstep(6.4,9.6,r)*.72+(ns(q*.7)-.5)*.35)*(1.-sn); c=mix(c,vec3(.27,.29,.50),lip*.6);
    float la=abs(fract(a/6.28318*8.)-.5)/8.*6.283*9.3; float ld=length(vec2(la,r-9.3)); float lg=exp(-ld*.62); c+=lamp*floor(lg*7.+ns(q*3.)*.6)/7.*.50; 
    float moon=smoothstep(9.,0.,length(q-vec2(-2.,-4.)))*.12; c+=vec3(.5,.55,.95)*floor(moon*40.)/40.;
    for(int i=0;i<6;i++){ vec4 k=crack[i]; if(k.z>0.){ vec2 f=q-k.xy; float d=length(f),an=atan(f.y,f.x); float ry=abs(sin(an*3.5+ns(vec2(an*2.,k.x*3.))*3.+ns(f*4.)*1.4)); float cw=smoothstep(.10,.02,ry*d*.8)*smoothstep(k.z,k.z*.4,d+ns(f*5.)*.3); c=mix(c,vec3(.09,.09,.18),cw*k.w); } }
    float d=length(p-cameraPosition); c=mix(c,fog,smoothstep(near,far,d)); c=mix(c,dimC*1.6,dim*.80); { float l0=dot(c,vec3(.30,.42,.28)); float cool0=smoothstep(-.32,-.10,c.b-c.r); vec3 r0=l0<.34?mix(vec3(.035,.006,.012),vec3(.46,.035,.06),l0/.34):l0<.62?mix(vec3(.46,.035,.06),vec3(.86,.16,.15),(l0-.34)/.28):mix(vec3(.86,.16,.15),vec3(1.,.80,.72),min(1.,(l0-.62)/.36)); gl_FragColor=vec4(mix(c,r0,cool0),1.); } }`}));r.rotation.x=-Math.PI/2,r.renderOrder=-10,e.add(r);let a=new Dr,o="#a5202b",c="#7d1622",l="#23222f",h="#5a3a2e",f="#6a6c8c",u="#c99a3a";for(let M=0;M<40;M++){let L=(M+.5)/40*Math.PI*2;a.push(Math.cos(L)*9.05,0,Math.sin(L)*9.05,-L),a.box(0,.1,0,.36,.22,1.4,M%2?"#62648a":"#585a7e",[2,0,1,0]),a.pop()}let d=[];for(let M=0;M<8;M++){let L=(M+.5)/8*Math.PI*2,T=Math.cos(L)*9.3,R=Math.sin(L)*9.3,N=new Dr;d.push([N,T,R]),N.push(T,0,R,-L),N.cyl(0,.12,0,.34,.42,.26,f,[2,0,1,0],[0,0,0],6),N.cyl(0,.72,0,.12,.15,1.05,f,[2,0,0,0],[0,0,0],8),N.cyl(0,1.3,0,.32,.2,.16,f,[2,0,0,0],[0,0,0],6),N.box(0,1.56,0,.34,.36,.34,"#ffb45a",[0,1,0,0]);for(let[I,O]of[[1,1],[1,-1],[-1,1],[-1,-1]])N.box(I*.17,1.56,O*.17,.07,.38,.07,"#4d4f70",[2,0,0,0]);N.cyl(0,1.88,0,.1,.48,.28,"#50527a",[2,0,1,0],[0,0,0],6),N.ball(0,2.08,0,.1,f,[2,0,1,0]),N.pop(),t.push([T,1.56,R])}a.push(0,0,-15.5);for(let M of[-1,1])a.cyl(M*3.1,3.1,0,.3,.37,6.2,o,[1,0,0,0],[0,0,M*.035],14),a.cyl(M*3.2,.3,0,.5,.56,.62,l,[2,0,1,0],[0,0,0],14),a.box(M*2.98,4.55,0,.36,.18,.36,l,[0,0,0,0]);a.box(0,4.72,0,7.4,.36,.34,o,[1,0,0,0]),a.box(0,5.3,0,.62,.86,.18,u,[0,0,0,0]),a.box(0,5.3,.06,.46,.68,.12,l,[0,0,0,0]);let m=(M,L,T,R,N,I,O)=>a.sheet((k,$)=>{let W=(k-.5)*R,Y=Math.PI*2*$,q=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]][Math.round($*4)];return[W*(1+(q[1]>0?.03:0)),M+O*Math.pow(Math.abs(k-.5)*2,2.6)+q[1]*L/2,q[0]*T/2]},14,4,N,I);m(6.06,.34,.44,8.7,c,[1,0,0,0],.34),m(6.38,.32,.66,9.3,l,[0,0,1,0],.44),a.sheet((M,L)=>{let T=(M-.5)*5.7,R=L*Math.PI*2,N=.085*(1+.25*Math.sin(M*70+R));return[T,4.28-.42*(1-Math.pow(Math.abs(M-.5)*2,2))+Math.cos(R)*N,.05+Math.sin(R)*N]},30,6,"#d8c79a",[3,0,0,0]);for(let M=0;M<5;M++){let L=(M-2)*.98,T=4.22-.42*(1-Math.pow(Math.abs(M-2)/2.9,2));a.sheet((R,N)=>[L+(R-.5)*.2*(1+.5*Math.sin(N*9)),T-N*.62,.1+.05*Math.sin(N*9)],1,5,"#eef0ff",[0,.15,0,.5])}a.pop();for(let M=0;M<5;M++)a.box(0,-.02+M*.16,-11.2-M*.7,6.4-M*.1,.18,.72,M%2?"#5d5f86":"#676a92",[2,0,1,0]);a.box(0,.36,-16.8,8.6,.86,5.2,"#585a80",[2,0,1,0]);let y=(M,L,T,R)=>{a.push(M,0,L,T,0,0,R),a.box(0,.5,0,9.4,1,6.4,"#55577c",[2,0,1,0]);for(let I=0;I<6;I++)a.cyl(-3.9+I*1.56,2.5,2.5,.15,.17,3.2,c,[1,0,0,0],[0,0,0],8);a.box(0,2.4,.6,7.6,2.9,3.2,"#3a2b38",[1,0,0,0]);for(let I=0;I<5;I++){let O=-3.1+I*1.55;a.box(O,2.1,2.24,1.15,2.1,.06,"#ffbf6b",[0,.92,0,0]);for(let k=-1;k<=1;k++)a.box(O+k*.38,2.1,2.29,.05,2.1,.05,"#3a2430",[0,0,0,0]);for(let k=-1;k<=1;k++)a.box(O,2.1+k*.55,2.29,1.15,.05,.05,"#3a2430",[0,0,0,0])}let N=(I,O,k,$,W)=>a.sheet((Y,q)=>{let K=Y*Math.PI*2,me=1/Math.max(Math.abs(Math.cos(K)),Math.abs(Math.sin(K))),ae=1-q,Te=Math.pow(ae,1.5),X=Math.cos(K)*me,ge=Math.sin(K)*me,xe=Math.pow(Math.max(0,(Math.abs(X)*Math.abs(ge)-.3)/.7),2)*.55*ae*ae;return[X*(O/2*(.42+.58*ae)),I+$*(1-Te*.9-.1*ae)+xe,ge*(k/2*(.1+.9*ae))]},24,6,W,[1,0,1,0]);N(4,11.6,8.6,2.1,"#2c3054"),a.box(0,5.6,0,4.6,1.1,2.4,"#3a2b38",[1,0,0,0]),N(6.1,7.6,5.2,1.9,"#2c3054"),a.box(0,8.05,0,3.4,.26,.3,l,[0,0,1,0]),a.pop()};y(-1,-400,0,1.12),y(2,27,Math.PI,1.05),y(-29,3,Math.PI/2,.9);let x=["#c9d2ff","#ffd9a0"];for(let M=0;M<8;M++){let L=M/8*Math.PI*2;if(M===2||M===6)continue;let T=Math.cos(L)*10.9,R=Math.sin(L)*10.9,N=new Dr;d.push([N,T,R]),N.push(T,0,R,Math.PI/2-L+Math.PI),N.cyl(0,2.6,0,.055,.07,5.2,l,[1,0,0,0],[0,0,0],7),N.box(.42,5.02,0,1,.07,.07,l,[0,0,1,0]);let I=M%2?"#8e1c28":"#262a5c";N.sheet((O,k)=>[.1+O*.74,4.94-k*3.05,.02],4,9,I,[3,0,0,1]),N.sheet((O,k)=>[.24+O*.46,4.45-k*.46+0,.05],3,3,x[M%2],[0,.25,0,1]),N.sheet((O,k)=>[.34+O*.26,4.35-k*.26,.08],2,2,I,[0,0,0,1]),N.pop()}let p=M=>{let L=Math.sin(M*127.1+3.7)*43758.5453;return L-Math.floor(L)};for(let M=0;M<46;M++){let L=p(M)*Math.PI*2,T=17+p(M+50)*17,R=Math.cos(L)*T,N=Math.sin(L)*T;if(Math.abs(R)<6&&Math.abs(N)>11&&Math.abs(N)<32||R<-23&&Math.abs(N-3)<7)continue;let I=.9+p(M+90)*1;a.push(R,0,N,p(M+7)*6,0,0,I),a.cyl(0,.7,0,.12,.2,1.6,"#33283a",[1,0,0,0],[0,0,0],6);for(let O=0;O<4;O++)a.add(new ca(1.55-O*.34,1.7,7,1),O%2?"#22355a":"#1d2e50",[0,0,.95,0],a.T(0,1.7+O*.98,0,0,O*.5,0));a.pop()}for(let M=0;M<22;M++){let L=p(M+200)*Math.PI*2,T=10.6+p(M+250)*5,R=Math.cos(L)*T,N=Math.sin(L)*T;if(Math.abs(R)<4.4&&Math.abs(N)>9)continue;let I=new ha(.35+p(M+300)*.55,0);I.scale(1.3,.75,1),a.add(I,"#50527a",[2,0,1,0],a.T(R,.12,N,p(M)*3,p(M+1)*3,0))}let _=a.mesh(e,{ink:1}),E=d.map(([M,L,T])=>({o:M.mesh(e),x:L,z:T})),v=t.map(M=>{let L=Ya([1,.52,.18],2.6,2.6);return L.position.set(...M),e.add(L),L}),w=Ya([.3,.34,.62],26,2);w.position.set(-9,9.4,-34),e.add(w);let b=cf(e,{n:340,size:.034}),g=cf(e,{n:26,size:.085,box:[12,7,12],fall:1.1,alpha:.5});return{group:e,floor:r,env:_,look:n,tris:_.tris,set(M,L){if(L)for(let T of E)T.o.visible=Math.hypot(L.x-T.x,L.z-T.z)>5.2;v.forEach((T,R)=>T.visible=E[R].o.visible),yt.time.value=M,v.forEach((T,R)=>T.material.uniforms.a.value=(.62+.1*Math.sin(M*7+R*2)+.06*Math.sin(M*13+R))*(1-yt.dim.value*.5))},cracks(M){let L=r.material.uniforms.crack.value;for(let T=0;T<6;T++){let R=M[T];R?L[T].set(...R):L[T].set(0,0,0,0)}}}}var hf="float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}",Ka=class{constructor(e,t=[.18,.42,1],n=160){this.max=n;let i=this.g=new Mt;this.p=new Float32Array(n*6),this.a=new Float32Array(n*4),i.setAttribute("position",new Lt(this.p,3)),i.setAttribute("uv",new Lt(this.a,2));let r=[];for(let a=0;a<n-1;a++)r.push(2*a,2*a+1,2*a+2,2*a+1,2*a+3,2*a+2);i.setIndex(r),this.m=new pt(i,new xt({transparent:!0,depthWrite:!1,side:2,blending:Pi,blendSrc:Cs,blendDst:Zi,uniforms:{tint:{value:new G(...t)},gain:{value:1}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v; uniform vec3 tint; uniform float gain; ${hf} void main(){ float age=v.x,x=v.y/.84; float s1=n(vec2(x*13.,age*4.5+x*1.5)),s2=n(vec2(x*38.,age*7.)); float streak=s1*.62+s2*.38; float edge=mix(.02,.94,pow(age,.85))+(streak-.5)*.75*(.35+age*.65); float body=smoothstep(edge,edge+.10,x); float rag=.985-(n(vec2(age*22.,3.))-.35)*.10*(.3+age); float top=1.-smoothstep(rag-.02,rag+.012,x);
        float hot=smoothstep(.50+age*.32,.80+age*.12,x+(streak-.5)*.45); vec3 c=mix(tint*.55,tint*1.25+vec3(.10,.22,.08),smoothstep(.1,.75,x+(s2-.5)*.4)); c=mix(c,vec3(.93,.98,1.),hot); float end=1.-smoothstep(.80,1.,age); float al=body*top*mix(.45+.55*smoothstep(.30,.55,streak),1.,hot)*end;
        float halo=(1.-top)*exp(-(x-rag)*16.)*.50*end*(1.-age*.6)+ (1.-body)*top*exp(-max(edge-x,0.)*9.)*.22*end; gl_FragColor=vec4((c*al+tint*halo)*gain,(al*.93+halo*.25)*gain); }`})),this.m.frustumCulled=!1,this.m.renderOrder=5,e.add(this.m)}set(e){let t=Math.min(e.length,this.max);for(let n=0;n<this.max;n++){let i=e[Math.min(n,t-1)];if(!i)break;this.p.set([i.a.x,i.a.y,i.a.z,i.b.x,i.b.y,i.b.z],n*6),this.a.set([i.age,0,i.age,1],n*4)}this.m.visible=t>1,this.g.attributes.position.needsUpdate=this.g.attributes.uv.needsUpdate=!0}},wc=class{constructor(e,t=16){this.q=[];for(let n=0;n<t;n++){let i=new pt(new gn(1,1),new xt({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},s:{value:n*7.3}},vertexShader:"varying vec2 v; void main(){v=uv; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); vec2 sc=vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz)); c.xy+=(position.xy)*sc; gl_Position=projectionMatrix*c;}",fragmentShader:`varying vec2 v; uniform float k,s; ${hf} void main(){ vec2 p=(v-.5)*2.; float a=atan(p.y,p.x); float r=length(p)+(n(vec2(a*2.2+s,s))-.5)*.55+(n(p*3.+s)-.5)*.35; float al=step(r,.72)*step(k*.95-.05,n(p*2.6+s*3.)+ (1.-k)*.35); vec3 c=mix(vec3(.46,.44,.52),vec3(.70,.66,.72),step(.1,p.y-p.x*.4+(n(p*4.+s)-.5)*.6)); gl_FragColor=vec4(c,al*.8*(1.-k*.5)); }`}));i.visible=!1,e.add(i),this.q.push(i)}}set(e){let t=0;for(let{x:n,z:i,t:r,dir:a=0,n:o=8,dur:c=.55,size:l=1}of e){if(r<0||r>c)continue;let h=r/c,f=1-(1-h)**3;for(let u=0;u<o&&t<this.q.length;u++,t++){let d=this.q[t],m=u%2?1:-1,y=u*.618%1;d.visible=!0,d.position.set(n+(m*(.15+y*.65)*f+a*f*.4)*l*Math.SQRT1_2*1.2,(.05+y*.2*f+.05)*l,i+m*(.15+y*.5)*f*.8*l);let x=(.12+.26*f*(1-y*.5))*l;d.scale.set(x*1.5,x,1),d.material.uniforms.k.value=h}}for(;t<this.q.length;t++)this.q[t].visible=!1}},Ec=class{constructor(e,t,n){this.m=new pt(new gn(2,2),new xt({transparent:!0,depthWrite:!1,side:2,blending:Xn,uniforms:{tint:{value:new G(...n)},kind:{value:t},a:{value:0},t:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v; uniform vec3 tint; uniform float kind,a,t; ${hf}
  float hex(vec2 p,float r){ p=abs(p); return max(p.x*.866+p.y*.5,p.y)-r; } float ln(float d,float w){ return smoothstep(w*1.8,w*.4,abs(d))+.35*exp(-abs(d)*26.); } float seg(vec2 p,vec2 a,vec2 b){ vec2 q=p-a,e=b-a; return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.)); } mat2 R(float x){float c=cos(x),s=sin(x);return mat2(c,-s,s,c);}
  void main(){ vec2 p=v; float r=length(p),an=atan(p.y,p.x),o=0.,fill=0.;
   if(kind<.5){ vec2 q=p*vec2(1.25,1.); float d=hex(q.yx,.78); o=ln(d,.012)+ln(hex(q.yx,.52),.008)*.8+ln(r-.30,.008)*.8; for(int i=0;i<6;i++){float x=float(i)*1.0472+.5236; vec2 e=vec2(cos(x)/1.25,sin(x)); o=max(o,ln(seg(p,e*.33,e*.88),.007)*.7);} for(int i=0;i<3;i++){float x=float(i)*2.0944+t; vec2 e=vec2(cos(x),sin(x))*.28,g=vec2(cos(x+2.0944),sin(x+2.0944))*.28; o=max(o,ln(seg(p,e,g),.006)*.8);} fill=step(d,0.)*(.16+.10*n(p*3.+t)); }
   else if(kind<1.5){ vec2 q=abs(p); float w=.56*(1.-pow(max(0.,-p.y*.96),2.4)); float d=max(q.x-w-.05*smoothstep(.55,.85,p.y),p.y-.80+q.x*.35); d=max(d,-p.y-.93); o=ln(d,.016)+ln(d+.09,.008)*.7; float dm=q.x*1.15+abs(p.y-.05)*.72-.27; o=max(o,ln(dm,.010)); o=max(o,ln(p.x,.005)*step(d,-.09)*.45); fill=step(d,0.)*(.20+.16*step(.0,p.x*.5+p.y*.3)+.08*n(p*4.)); }
   else if(kind<2.5){ float w=(n(vec2(an*2.,t*3.))-.5)*.05; o=ln(r-.72+w,.018)+ln(r-.60-w,.008)*.7+ln(r-.82+w*1.4,.006)*(.3+.7*step(.0,sin(an*2.+t*7.))); fill=step(r,.70)*.10; }
   else if(kind<3.5){ float b=an+t*.6; o=ln(r-.92,.008)+ln(r-.74,.006)+ln(r-.40,.006)*.9; float cell=floor(b*5.093),u=fract(b*5.093); vec2 g=vec2(u,(r-.76)/.14); float on=step(.35,h(floor(vec2(g.x*3.,g.y*3.))+cell*7.)); o=max(o,on*step(.0,g.y)*step(g.y,1.)*step(.15,u)*step(u,.8)*.75); for(int i=0;i<5;i++){float x=float(i)*2.5133-t*.4+1.5708; vec2 e=vec2(cos(x),sin(x))*.73,g2=vec2(cos(x+2.5133),sin(x+2.5133))*.73; o=max(o,ln(seg(p,e,g2),.006)*.85);} o=max(o,ln(r-.18,.006)*.7); fill=step(r,.92)*.05; }
   else if(kind<4.5){ float ray=pow(n(vec2(an*5.,3.+t))*.6+n(vec2(an*17.,t))*.5,3.)*2.4; float k=1.-smoothstep(.0,.95,r); o=ray*k*1.3+exp(-r*r*26.)*1.6; }
   else if(kind>5.5){ o=ln(r-.70,.012)+ln(r-.555,.007)*.8+ln(r-.31,.007)*.8; float cell=floor(an*7.003),u=fract(an*7.003); vec2 g=vec2(u,(r-.585)/.085); float on=step(.42,h(floor(vec2(g.x*4.,g.y*4.))+cell*7.)); o=max(o,on*step(0.,g.y)*step(g.y,1.)*step(.22,u)*step(u,.78)*.55); // the Paladin's compass: ring, letters, eight points
     for(int i=0;i<8;i++){ float x=float(i)*.7854; vec2 e=vec2(cos(x),sin(x)); float al=dot(p,e),ac=abs(p.x*e.y-p.y*e.x); float big=1.-mod(float(i),2.); float tip=mix(.90,.99,big),w=mix(.010,.022,big)*max(0.,1.-abs(al-.70)/(al>.70?tip-.70:.42)); o=max(o,(smoothstep(w+.006,w,ac)+.30*exp(-ac*34.)*smoothstep(tip,.70,al))*step(.28,al)*step(al,tip)); }
     fill=step(r,.70)*.05+exp(-r*r*9.)*.12; }
   else { float d=length(p-vec2(-.55,0.))-1.05; o=(ln(d,.03)+ln(d+.10,.010)*.6)*smoothstep(.98,.5,abs(p.y)); fill=smoothstep(-.35,0.,d)*step(d,0.)*.22*smoothstep(.98,.5,abs(p.y)); float ed=smoothstep(-.7,.05,p.x); o*=ed; fill*=ed; }
   vec3 c=tint*(o+fill)+vec3(1.)*pow(min(o,1.2),4.)*.55; gl_FragColor=vec4(c*a,1.); }`})),this.m.visible=!1,this.m.renderOrder=6,this.m.frustumCulled=!1,e.add(this.m)}set(e,t=0,n=1,i=0,r=1,a=0,o=0,c=0){let l=this.m;l.visible=e>.01,l.position.set(t,n,i),l.scale.setScalar(r),l.rotation.set(c,o,0,"YXZ"),l.material.uniforms.a.value=e,l.material.uniforms.t.value=a}},Tc=class{constructor(e,t,n){let i=new Wt,r=new ze(...n);if(t==="star"){let a=(l,h,f)=>{let u=[];for(let m=0;m<8;m++){let y=m*Math.PI/4,x=(m+1)*Math.PI/4,p=(m%2?.38:1)*l,_=(m%2?1:.38)*l;u.push(0,0,0,Math.cos(y)*p,Math.sin(y)*p,f,Math.cos(x)*_,Math.sin(x)*_,f)}let d=new Mt;d.setAttribute("position",new at(u,3)),i.add(new pt(d,h))},o=(l,h,f)=>new en({color:l,side:2,transparent:!0,opacity:h,depthWrite:!f,blending:f?Xn:$i});a(.165,o(r,.3,!0),0),a(.14,o(1312799,1),0),a(.125,o(15126783,1),.004),a(.1,o(9064406,1),.007);let c=new pt(new Ss(.02,14),new en({color:1312799,side:2}));c.position.z=.012,i.add(c)}else{let a=(l,h,f,u,d)=>{let m=new pt(new Yi(l,h,f,6),d);m.position.y=u,i.add(m)},o=new en({color:15007720}),c=l=>new en({color:r,transparent:!0,opacity:l,depthWrite:!1,blending:Xn});a(.006,.006,.66,0,o),a(0,.022,.09,.37,o),a(.016,.01,.7,0,c(.55)),a(.034,.016,.76,0,c(.25)),a(0,.05,.15,.38,c(.4))}this.g=i,this.kind=t,i.visible=!1,e.add(i),this.t=new Ka(e,n,24)}set(e,t,n,i=11,r=.55,a=.05){let o=this.g;if(!(n>=0&&n<r)){o.visible=!1,this.t.set([]);return}o.visible=!0;let c=t.clone().normalize();o.position.copy(e).addScaledVector(c,n*i),this.kind==="star"?(o.quaternion.setFromUnitVectors(new G(0,0,1),new G(-.52,.72,.46).normalize()),o.rotateZ(n*30)):o.quaternion.setFromUnitVectors(new G(0,1,0),c);let l=Math.min(n*i,1.5),h=[],f=new G(0,1,0).addScaledVector(c,-c.y).normalize();for(let u=0;u<20;u++){let d=u/19,m=a*(1-d*.8),y=o.position.clone().addScaledVector(c,-d*l);h.push({a:y.clone().addScaledVector(f,-m),b:y.clone().addScaledVector(f,m),age:d})}this.t.set(h)}};var vn=(s=0,e=0,t=0)=>new G(s,e,t),$a=(s,e,t,n=.1)=>Qe(s,s+n,t)*(1-Qe(e-n*1.2,e,t)),dm=["samurai","ronin","ninja","spearman","mage","berserker","assassin"],T1={berserker:1.25,paladin:1.15},uf=class{constructor(e,t=150){this.max=t;let n=this.g=new Mt;this.p=new Float32Array(t*18),this.c=new Float32Array(t*24),this.u=new Float32Array(t*12);for(let i=0;i<t;i++)this.u.set([0,-1,0,1,1,1,0,-1,1,1,1,-1],i*12);n.setAttribute("position",new Lt(this.p,3)),n.setAttribute("col",new Lt(this.c,4)),n.setAttribute("uv",new Lt(this.u,2)),this.m=new pt(n,new xt({transparent:!0,depthWrite:!1,side:2,blending:Pi,blendSrc:Cs,blendDst:Zi,vertexShader:"attribute vec4 col; varying vec4 c; varying vec2 v; void main(){c=col;v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 c; varying vec2 v; void main(){ float w=1.-abs(v.y); float a=smoothstep(0.,.35,w); vec3 k=mix(c.rgb,vec3(1.),smoothstep(.35,.9,w)*step(.01,c.a)); gl_FragColor=vec4(k*a,a*c.a); }"})),this.m.frustumCulled=!1,this.m.renderOrder=8,e.add(this.m)}begin(e){this.n=0,this.cam=e.position}add(e,t,n,i,r,a,o){if(this.n>=this.max)return;let c=vn().subVectors(t,e),l=vn().subVectors(this.cam,e).cross(c).normalize().multiplyScalar(n),h=[e.x-l.x,e.y-l.y,e.z-l.z,e.x+l.x,e.y+l.y,e.z+l.z,t.x+l.x*.2,t.y+l.y*.2,t.z+l.z*.2],f=[t.x-l.x*.2,t.y-l.y*.2,t.z-l.z*.2];this.p.set([h[0],h[1],h[2],h[3],h[4],h[5],h[6],h[7],h[8],h[0],h[1],h[2],h[6],h[7],h[8],...f],this.n*18);for(let u=0;u<6;u++)this.c.set([i,r,a,o],this.n*24+u*4);this.n++}end(){this.g.setDrawRange(0,this.n*6),this.g.attributes.position.needsUpdate=this.g.attributes.col.needsUpdate=!0}},ff=class{constructor(e){this.m=new pt(new gn(2,2),new xt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Pi,blendSrc:Cs,blendDst:Zi,uniforms:{c:{value:vn()},k:{value:0},rot:{value:0},s:{value:1},seed:{value:0},mode:{value:0}},vertexShader:"varying vec2 v; uniform float rot,s; void main(){v=position.xy; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); float a=rot; c.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*s; c.z+=.35; gl_Position=projectionMatrix*c;}",fragmentShader:`varying vec2 v; uniform vec3 c; uniform float k,seed,mode; float h(float n){return fract(sin(n*91.7+seed)*4375.5);} void main(){ float o=0.,a=0.; vec3 col=c; if(mode<.5){ float w=.040*(1.-k)*(1.-k); float x=abs(v.x)/(.35+.65*sqrt(k)); float d=abs(v.y)/(max(w*(1.-x*x),1e-4)); a=step(x,1.)*smoothstep(1.,.75,d); col=mix(c,vec3(1.),smoothstep(.95,.5,d)); float gl=exp(-abs(v.y)*16.)*(1.-x)*step(x,1.)*.5*(1.-k); gl_FragColor=vec4(col*a+c*gl,max(a,gl*.3)); }
    else { float r=length(v),an=atan(v.y,v.x)/6.28318+.5; float n=13.; float id=floor(an*n),f=abs(fract(an*n)-.5)*2.; float L=(.45+.55*h(id))*(.55+.6*k); float in_=k*k*.9*L; float w=(1.-f)*(1.-smoothstep(in_,L,r)); a=step(.52+.32*k,w)*step(in_,r); float cr=.13*(1.-k*2.2); float core=k<.45?smoothstep(cr,cr*.7,r):0.; a=max(a,core); col=mix(c,vec3(1.),max(core,step(.55,w))); a*=1.-smoothstep(.75,1.,k); gl_FragColor=vec4(col*a,a); } }`})),this.m.frustumCulled=!1,this.m.renderOrder=9,this.m.visible=!1,e.add(this.m)}set(e,t,n,i,r,a,o,c,l,h){if(this.m.visible=e,!e)return;let f=this.m.material.uniforms;this.m.position.set(t,n,i),f.k.value=r,f.rot.value=a,f.s.value=o,f.c.value.set(...c),f.seed.value=l,f.mode.value=h}},Ac=class{constructor(e,t,n){this.sc=e,this.A=t,this.F=n,this.tr=t.map(i=>[0,1,2,3].map(r=>new Ka(e,r>1?i.look.trail.map(a=>a*.85):i.look.trail))),this.dust=new wc(e,40),this.str=new uf(e),this.cuts=[0,1,2,3].map(()=>new ff(e)),this.fly=t.map(i=>i.who==="ninja"||i.who==="archer"?[0,1,2,3].map(()=>new Tc(e,i.who==="ninja"?"star":"arrow",i.look.trail)):[]),this.sig=t.map(i=>{let r={},a=i.look.trail.map(c=>c*1.05),o=(c,l)=>r[c]=new Ec(e,l,a);return({mage(){o("block",0),o("circle",3)},paladin(){o("block",1),o("circle",6),o("burst",4)},monk(){o("block",2),o("burst",4),o("ring",2)},archer(){o("block",5)}}[i.who]||(()=>{}))(),o("wave",2),o("aura",4),r}),this.halo=t.map(i=>{let r=Ya(i.look.glow.map(a=>a*.55),3.4,2.4);return e.add(r),r})}worldPt(e,t,n){let i=e.pos(t,1),r=Math.cos(i.yaw),a=Math.sin(i.yaw);return vn(i.x+n[0]*r+n[2]*a,n[1],i.z-n[0]*a+n[2]*r)}swingTrail(e,t,n,i,r){let a=t.e,o=this.F[e.who].trails[t.clip];if(!o||!o.tracks[n])return[];let c=o.tracks[n],l=Math.min(o.end,a.freeze!==void 0?a.freeze-a.t+a.from:1e9,a.done!==void 0?a.done-a.t+a.from:1e9),h=i-a.t+a.from;if(h<o.start||h>l+r)return[];let f=Math.min(h,l),u=[],d=80;for(let y=0;y<=d;y++){let x=y/d,p=f-(x*r-(h-f));if(p>f)continue;if(p<o.start)break;let _=Math.min(c.a.length-1.001,Math.max(0,(p-o.t0)/o.dt)),E=Math.floor(_),v=_-E,w=g=>[0,1,2].map(M=>g[E][M]+(g[E+1][M]-g[E][M])*v),b=p-a.from+a.t;u.push({a:this.worldPt(e,b,w(c.a)),b:this.worldPt(e,b,w(c.b)),age:x})}let m=u.length;return u.forEach((y,x)=>y.age=Math.max(y.age,(x/m)**1.5)),u}ringTrail(e,t,n,i){let r=(n-t.e.t)/i,a=(r-.7)/.34;if(!(a>0&&r<1.62))return[];let o=Math.min(1,a),c=Math.max(0,(r-1.1)/.5),l=[];for(let h=0;h<=150;h++){let f=h/150,u=o-f;if(u<0)break;let d=Math.PI*.98+u*6.05,m=1.62+.1*u,y=.98-.74*Math.cos(d+.96)+.12*u,x=(.04+1.15*Math.pow(Math.sin(Math.PI*Math.min(1,(1-u)*.95+.02)),1.1))*Math.min(1,.12+f*7)*(1-c*.45),p=Math.sin(d),_=Math.cos(d),E=m+x*.14,v=m-x*.75;l.push({b:this.worldPt(e,n,[p*E,y-x*.08,_*E]),a:this.worldPt(e,n,[p*v,y+x*.42,_*v]),age:Math.min(1,Math.max(f*.55,.08)+c*.85)})}return l}set(e,t,n,i){let r=[];this.str.begin(i);let a=0;e.T.forEach((l,h)=>{let f=this.A[h],u=l.who,d=T1[u]||1,m=this.sig[h],y=f.look.trail,x=e.fx.filter(T=>T.i===h&&T.type!=="whiff"),p=null;for(let T of x)(T.type==="swing"||T.type==="energy")&&T.u<=t&&t<T.u+2.6&&(p=T);let _=this.tr[h],E=[0,0,0,0],v=0;for(let T in m)m[T].set(0);if(this.fly[h].forEach(T=>T.set(vn(),vn(0,0,1),-1)),p){let T=t-p.u+p.e.from,R=!(p.e.done!==void 0&&t>p.e.done+.25);if(R&&!(p.clip==="skill"&&dm.includes(u))&&p.clip!=="kick"){let N=(Kp[p.clip]??.22)*d,I=yu.has(p.clip)?.55:p.clip==="thrust"||p.clip==="dpalm"?.75:1;for(let k of[0,1]){let $=this.swingTrail(l,p,k,t,N);_[k].set($),E[k]=1,_[k].m.material.uniforms.gain.value=I}let O=this.F[u].trails[p.clip];v=O?Qe(O.start-.14,O.start,T)*(1-Qe(O.end,O.end+.2,T)):0}if(p.clip==="skill"){let N=T/d;dm.includes(u)&&R&&(_[2].set(this.ringTrail(l,p,t,d)),E[2]=1),v=Math.max(v,Qe(.1,.4,N)*(1-Qe(1.3,1.6,N))),a=Math.max(a,Qe(.05,.35,N)*(1-Qe(.98,1.35,N)));let I=l.pos(t,1),O=I.yaw,k=(Y,q,K)=>this.worldPt(l,t,[Y,q,K]),$=(Y,q,K,me,ae,Te,X)=>m[Y]?.set(q,K.x,K.y,K.z,me,ae,Te,X);if(m.aura.set($a(.1,.95,N,.25)*.38,I.x,1,I.z,1.7+.3*Math.sin(t*9),t*1.2,Math.atan2(i.position.x-I.x,i.position.z-I.z)),u==="mage"&&$("circle",$a(.15,1.45,T)*.9,k(0,1.05,.95),1.05,t*1.4,O),u==="paladin"){$("circle",$a(.3,1.75,T)*.9,k(0,1.25,-.65),1.2,0,O);let Y=Qe(1.14,1.19,T)*(1-Qe(1.25,1.6,T));$("burst",Y,k(0,.25,1),1.1+Y*.4,3,Math.atan2(i.position.x-I.x,i.position.z-I.z))}if(u==="monk"){let Y=Qe(1.24,1.3,T)*(1-Qe(1.38,1.62,T));$("burst",Y,k(0,1.1,1),1.25*Y+.2,2,Math.atan2(i.position.x-I.x,i.position.z-I.z)),$("ring",$a(1.2,1.62,T),k(0,1.1,1.05),.75*Qe(1.22,1.45,T)+.12,t,O)}let W=t-p.at;W>0&&W<.55&&m.wave.set(1.2*(1-W/.55),I.x+Math.sin(O)*(u==="paladin"?1:0),.05,I.z+Math.cos(O)*(u==="paladin"?1:0),1+W*7,1,0,-Math.PI/2),r.push({x:I.x,z:I.z,t:t-(p.u+.72*d),n:12,size:1.3})}if(this.fly[h].length&&p.rel){let N=t-p.rel,I=Rr.has(p.clip),O=Mu[p.clip]?.[u]||Mu[p.clip],k=p.clip==="skill"?u==="ninja"?4:1:I?u==="ninja"?2:3:O?.n||1,$=this.worldPt(l,p.rel,I?[.05,1.75,.45]:O?.at||(u==="archer"?[0,1.4,.62]:[-.08,1.18,.62])),W=p.target||e.T[p.to].pos(p.rel+p.fly,1),Y=p.target?{res:"hit"}:e.imp.find(K=>K.i===h&&Math.abs(K.u-p.rel-p.fly)<.03),q=Y&&Y.res!=="dodge"&&Y.res!=="miss"?p.fly:1.1;if(this.fly[h].forEach((K,me)=>{if(me>=k){K.set($,vn(0,0,1),-1);return}let ae=vn(W.x,1.12-(me?.12*me:0),W.z),Te=ae.clone().sub($);me&&Te.applyAxisAngle(vn(0,1,0),(me%2?1:-1)*.07*Math.ceil(me/2)),K.set($,Te,N,p.spec.v,q,p.clip==="skill"?.17:.055),N>=0&&N<q&&p.clip==="skill"?K.g.scale.setScalar(1.7):K.g.scale.setScalar(1)}),u==="ninja"&&p.clip==="skill"&&T>.25&&T<1.095){let K=Math.min(1,(T-.25)/.25),me=l.pos(t,1);this.fly[h].forEach((ae,Te)=>{let X=xe=>{let ve=Te*Math.PI/2+xe*xe*7.5+xe*2;return vn(me.x+Math.sin(ve)*1.02,.95+.3*Math.sin(ve+Te),me.z+Math.cos(ve)*1.02)};ae.g.visible=!0,ae.g.position.copy(X(T)),ae.g.scale.setScalar(K),ae.g.quaternion.setFromUnitVectors(vn(0,0,1),vn(-.45,.72,.52).normalize()),ae.g.rotateZ(T*22);let ge=[];for(let xe=0;xe<22;xe++){let ve=X(T-xe*.012);ge.push({a:ve.clone().setY(ve.y-.09*K),b:ve.clone().setY(ve.y+.09*K),age:xe/21})}ae.t.set(ge)})}}if(Rr.has(p.clip)){let N=l.pos(p.u+.3-p.e.from,1),I=l.pos(p.at,1);r.push({x:N.x,z:N.z,t:t-(p.u+Math.max(0,.27-p.e.from)),n:6,size:.9},{x:I.x+Math.sin(I.yaw)*.5,z:I.z+Math.cos(I.yaw)*.5,t:t-(p.at+.07),n:12,dur:.6,size:1.25})}}_.forEach((T,R)=>{E[R]||T.set([])});let w=x.filter(T=>T.type==="raise"&&T.u<=t).at(-1);w&&l.clips(t)[0].clip==="raise"&&(v=Math.max(v,.55*Qe(0,.3,t-w.u))),f.f.glow((f.look.on||0)+v*.8),f.hot=v;let b=l.clips(t)[0],g=b.clip.startsWith("block"),M={blockhi:.42,blocklo:-.42}[b.clip]||0;if((g||b.clip.startsWith("parry"))&&m.block){let T=$a(.06,g?.6:.36,b.time)*b.w,R=this.worldPt(l,t,[0,{monk:1.08,paladin:1,mage:1.1,archer:1.02}[u]+M,{monk:.66,paladin:.88,mage:.74,archer:.62}[u]]),N=l.pos(t,1);u==="archer"?m.block.set(T,R.x,R.y,R.z,.75,t,N.yaw-Math.PI/2):m.block.set(T,R.x,R.y,R.z,{monk:.5,paladin:.86,mage:.66}[u]*(.85+.15*T),t,N.yaw)}let L=l.pos(t,1);this.halo[h].position.set(L.x,1.05,L.z),this.halo[h].material.uniforms.a.value=.3*v;for(let T of x)if(T.type==="dash"){let R=l.pos(T.u,1);r.push({x:R.x,z:R.z,t:t-T.u-.03,n:7,size:.95,dur:.5})}for(let T of l.mv)if(T.mode==="run"&&t>T.t0&&t<T.t1+.4)for(let R=0;R<3;R++){let N=T.t0+R*.13;if(N<T.t1){let I=l.pos(N,1);r.push({x:I.x,z:I.z,t:t-N,n:3,dur:.35,size:.75})}}});let o=e.imp.filter(l=>t>=l.u-.002&&t<l.u+.75),c=0;for(let l of o){let h=t-l.u,f=e.T[l.i].who,u=this.A[l.i].look.trail,d=this.A[l.j]?.look.trail,m=l.tool&&(l.res==="hit"||l.res==="graze"),y=l.res==="block"||l.res==="parry"||l.res==="clash"||l.res==="crush";if(l.res==="miss"||l.res==="dodge")continue;let x=l.res==="hit"||l.res==="crush"?Math.min(1.5,.55+l.dmg/16):.7,p=m?l.wood?[.93,.72,.45]:[.98,.84,.45]:y||l.res==="hurt"?[1,.74,.34]:u.map(v=>.25+v*.75),_=l.u*13.7;c<4&&h<.34&&(this.cuts[c++].set(!0,l.x,l.y,l.z,Math.min(1,h/.3),y?_:(Su[l.clip]||0)+(_%1-.5)*.3,(y?.62:.85)*x*1.15,p,_,1),!y&&l.res==="hit"&&!yu.has(l.clip)&&f!=="monk"&&f!=="paladin"&&!e.T[l.i].ranged&&c<4&&this.cuts[c++].set(!0,l.x,l.y,l.z,Math.min(1,h/.26),Su[l.clip]||0,1.35*x+.4,u.map(v=>.3+v*.7),_,0));let E=Math.round((m?15:y?13:9)*x+4);for(let v=0;v<E;v++){let w=I=>{let O=Math.sin((v*7+I)*12.9898+_)*43758.5453;return O-Math.floor(O)},b=.22+w(1)*.38;if(h>b)continue;let g=l.dir+(w(2)-.5)*(y?5.4:2.1),M=(w(3)-.25)*1.5,L=(2.2+w(4)*5.5)*x*(y?1:.9),T=vn(Math.sin(g)*Math.cos(M),Math.sin(M),Math.cos(g)*Math.cos(M)).multiplyScalar(L),R=I=>vn(l.x+T.x*I*(1-I*.6),Math.max(.03,l.y+T.y*I-5.2*I*I),l.z+T.z*I*(1-I*.6)),N=1-h/b;this.str.add(R(h),R(Math.max(0,h-.045-.03*w(5))),.013+.018*w(6)*N*(m?1.5:1),...p,N>.12?1:N*8)}if((l.heavy||l.ko)&&r.push({x:l.x+Math.sin(l.dir)*.5,z:l.z+Math.cos(l.dir)*.5,t:h-.12,n:12,dur:.65,size:1.5}),l.res!=="clash"&&l.dmg>=5&&!l.heavy&&r.push({x:l.x+Math.sin(l.dir)*.3,z:l.z+Math.cos(l.dir)*.3,t:h-.05,n:6,size:.8}),l.ko){let v=e.T[l.j].pos(l.u+1,1);r.push({x:v.x,z:v.z,t:h-.72,n:14,dur:.7,size:1.5})}}if(e.koAt!==null){let l=e.imp.at(-1),h=e.T[l.j].pos(l.u+1,1);r.push({x:h.x-Math.sin(h.yaw)*.5,z:h.z-Math.cos(h.yaw)*.5,t:t-l.u-.88,n:14,dur:.75,size:1.5})}for(;c<4;)this.cuts[c++].set(!1);this.str.end(),this.dust.set(r.filter(l=>l.t>=0)),this.dim=a}};var Zt=(s,e,t)=>s+(e-s)*t,Fn=Math.PI/180;function pm(s){let e=[],t=s.toS,n=(l,h)=>{for(;e.length&&e.at(-1).S>l-.35;)e.pop();e.push({S:l,...h})};s.fightFrom>0&&(e.push({S:0,k:"open"}),e.push({S:2.15,k:"face",i:0}),e.push({S:3.35,k:"face",i:1}));let i=[{az:-12,el:5,z:1},{az:20,el:7,z:.98},{az:-44,el:6,z:.98},{az:6,el:11,z:1.05},{az:42,el:4,z:.98},{az:-22,el:2.5,z:.95}],r=0;n(Math.max(0,t(4.35)-(s.fightFrom?.1:9)),{k:"wide",...i[0]});let a=e.at(-1).S,o=s.fx.filter(l=>l.type==="energy").map(l=>({f:l,a:t(l.u+.02),b:t(l.at-.42)})),c=l=>o.some(h=>l>h.a-1&&l<h.b+1.6);for(let l of s.beatsU){let h=t(l);h-a<3.6||c(h)||s.koAt!==null&&h>s.koAt-1.2||(r++,n(h,{k:"wide",...i[r%6]}),a=h)}for(let l of o){let h=e.findIndex(f=>f.S>l.a-.8&&f.S<l.b+1.2);h>0&&e.splice(h,1),e.push({S:l.a,k:"charge",i:l.f.i},{S:l.b,k:"wide",az:l.f.i?-22:22,el:9,z:1.12})}e.sort((l,h)=>l.S-h.S);for(let l of s.fx)if(l.type==="finish"&&!(s.koAt!==null&&l.S>s.koAt-.6)&&!c(l.S)){let h=t(l.ts-.02),f=l.S+1;for(let u=e.length-1;u>0;u--)e[u].k==="wide"&&e[u].S>h-.6&&e[u].S<f+.5&&e.splice(u,1);e.push({S:h,k:"finish",i:l.i,hit:l.S},{S:f,k:"wide",az:l.i?-18:18,el:7,z:1.05})}if(e.sort((l,h)=>l.S-h.S),s.koAt!==null){let l=s.koAt;for(let f=e.length-1;f>=0;f--)e[f].S>l-.9&&e.splice(f,1);e.push({S:l,k:"ko",i:s.imp.at(-1).i});let h=s.fx.find(f=>f.type==="win");e.push({S:t(h.u)+.15,k:"win",i:h.i})}else e.push({S:s.toS(s.fx.find(l=>l.type==="time").u),k:"wide",az:0,el:8,z:1});return s.shots=e,e}var mi=new G,On=new G;function A1(s,e,t=.55){let n=0,i=0,r=0,a=0,o=0,c=0;for(let l=-4;l<=4;l++){let h=e+l*t/4,f=s.T[0].pos(h,1),u=s.T[1].pos(h,1);n+=(f.x+u.x)/2,i+=(f.z+u.z)/2;let d=u.x-f.x,m=u.z-f.z,y=Math.hypot(d,m)||1;r+=d/y,a+=m/y,o=Math.max(o,y*(1-Math.abs(l)*.06)),c++}return{x:n/c,z:i/c,th:Math.atan2(a,r),d:o}}function Za(s,e,t,n){let i=s.shots,r=i.length-1;for(;r>0&&i[r].S>e;)r--;let a=i[r],o=e-a.S,c=s.toU(e),l=i[r+1]?i[r+1].S:s.length,h=n<.8,f=30,u=(m,y=c)=>s.T[m].pos(y,1);if(a.k==="open"){let m=Qe(.15,2.5,o);mi.set(Zt(1.4,.5,m),Zt(2.6,1.5,m),Zt(15,h?14:10.4,m)),On.set(Zt(-1.6,0,m),Zt(6.2,h?2.6:1.9,m),Zt(-4,-2,m)),f=h?44:34}else if(a.k==="face"){let m=u(a.i),y=a.i?1:-1,x=o/Math.max(.5,l-a.S),p=m.yaw+y*Zt(-34,-24,x)*Fn,_=h?2.75:2.35;if(mi.set(m.x+Math.sin(p)*_,1.12+.1*x,m.z+Math.cos(p)*_),On.set(m.x-Math.cos(m.yaw)*0,1.42,m.z),!h){let E=.42*(a.i?1:-1);On.x+=Math.cos(p)*E,On.z-=Math.sin(p)*E}f=30}else if(a.k==="charge"){let m=u(a.i),y=a.i?1:-1,x=o/Math.max(.4,l-a.S),p=m.yaw+y*Zt(-82,-62,x)*Fn,_=Zt(3.7,2.9,x)*(h?1.2:1);mi.set(m.x+Math.sin(p)*_,.5,m.z+Math.cos(p)*_),On.set(m.x+Math.sin(m.yaw)*.15,1.1,m.z+Math.cos(m.yaw)*.15),f=36}else if(a.k==="win"){let m=u(a.i),y=a.i?1:-1,x=Qe(0,4,o),p=m.yaw+y*Zt(-40,-12,x)*Fn,_=Zt(4.6,3.3,x)*(h?1.12:1);if(mi.set(m.x+Math.sin(p)*_,Zt(.45,.75,x),m.z+Math.cos(p)*_),On.set(m.x,Zt(1.05,1.22,x),m.z),!h){let E=-.55*y;On.x+=Math.cos(p)*E,On.z-=Math.sin(p)*E}f=32}else{let m=a.k==="ko",y=a.k==="finish",x=A1(s,c,m||y?.3:.55),p=a.az??0,_=a.el??5,E=a.z??1,v=o;if(m){let k=Qe(0,2.4,o);p=Zt(a.i?-26:26,a.i?14:-14,k),_=Zt(3,9,k),E=Zt(h?.9:.86,1.04,k)}else if(y){let k=Qe(0,1.6,o);p=Zt(a.i?46:-46,a.i?14:-14,k),_=Zt(1.5,6,k),E=Zt(.86,.98,k)}else p+=Math.sin(v*.35)*5;h&&(p=Math.sign(p||1)*(Math.abs(p)*.55+34));let w=x.th-Math.PI/2+p*Fn*-1,b=Math.cos(x.th+Math.PI/2+p*Fn),g=Math.sin(x.th+Math.PI/2+p*Fn);f=h?38:30;let M=Math.tan(f*Fn/2),L=M*n,T=Math.abs(Math.cos(p*Fn))*x.d/2+(h?.62:.98),R=Math.abs(Math.sin(p*Fn))*x.d/2,N=Math.max(T/L,(h?1.72:1.36)/M)*E+R*.9,I=0;for(let k of s.imp){let $=e-k.S;$>-.02&&$<.8&&k.res!=="miss"&&k.res!=="dodge"&&(I=Math.max(I,(k.heavy||k.ko||k.big?1:.45)*Qe(-.02,.05,$)*(1-Qe(.12,.75,$))))}N*=1-.13*I;let O=h?1.3:1.17;mi.set(x.x+b*N*Math.cos(_*Fn),O*.72+Math.sin(_*Fn)*N,x.z+g*N*Math.cos(_*Fn)),On.set(x.x,O,x.z)}let d=0;for(let m of s.imp){let y=e-m.S;y>=0&&y<.6&&m.res!=="miss"&&m.res!=="dodge"&&(d=Math.max(d,Math.exp(-y*9)*(m.heavy||m.ko?.085:m.big?.07:.02+Math.min(.03,(m.dmg||0)*.003))))}return mi.x+=Math.sin(e*91)*d,mi.y+=Math.cos(e*77)*d*.8,On.x+=Math.sin(e*83+1)*d*.6,On.y+=Math.cos(e*97)*d*.6,mi.y=Math.max(.22,mi.y),t.position.copy(mi),t.fov=f,t.aspect=n,t.updateProjectionMatrix(),t.lookAt(On),a}var Rc=class{constructor(e,t){this.R=e,this.base=t,this.sc=new Qr,this.cam=new kt(30,1,.08,120),this.cache={},this.world=fm(this.sc),this.lastU=-1,this.lastS=null,this.d=null,this.speed=new pt(new gn(2,2),new xt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0},c:{value:new G(1,1,1)},s:{value:0},o:{value:new je},as:{value:1}},vertexShader:"varying vec2 v; void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v; uniform float a,s,as; uniform vec3 c; uniform vec2 o; float h(float n){return fract(sin(n*127.1)*43758.5);} void main(){ vec2 p=(v-o)*vec2(as,1.); float r=length(p),t=atan(p.y,p.x)/6.28318+.5; float n=120.; float id=floor(t*n),f=abs(fract(t*n)-.5)*2.; float L=.62+.55*h(id+s); float w=step(.45,h(id*3.1+s))*smoothstep(1.,.55,f+ (1.-smoothstep(L,L+.6,r))); gl_FragColor=vec4(c,w*a*smoothstep(L,L+.25,r)); }"})),this.speed.frustumCulled=!1,this.speed.renderOrder=20,this.sc.add(this.speed)}async load(e){let t={};return Promise.all(e.map(n=>{let i=t[n]=(t[n]??-1)+1,r=this.cache[n]??=[];return r[i]??=Sc.load(n,this.base+"fighters/"+n+".glb").catch(a=>{throw r[i]=void 0,a})}))}hold(e,t,n,i){pm(e);let r=new Wt,a=new Ac(r,t,n),o=i.map(c=>{let l=new pt(new ua(.5,.64,40),new en({color:new ze().setStyle(c,Nt),transparent:!0,opacity:.85,depthWrite:!1}));return l.rotation.x=-Math.PI/2,l.position.y=.02,r.add(l),l});return{C:e,A:t,g:r,fx:a,rings:o}}take(e){if(this.d!==e){if(this.d){this.sc.remove(this.d.g);for(let t of this.d.A)this.sc.remove(t.root)}if(this.d=e,e){this.sc.add(e.g);for(let t of e.A)this.sc.add(t.root);this.C=e.C,this.A=e.A,this.fx=e.fx}this.lastS=null}}drop(e){this.d===e&&this.take(null),e.g.traverse(t=>{t.geometry?.dispose(),t.material?.dispose?.()})}sunFor(e,t,n){if(e.sunA===void 0||e.sunW!==t/n){let r=this.C,a=e.S+.001,o=r.toU(a);Za(r,a,this.cam,t/n);let c=r.T[0].pos(o,1),l=r.T[1].pos(o,1),h=e.i!==void 0&&e.k!=="ko",f=e.i?l:c;e.sunW=t/n,e.sunA=Math.atan2(this.cam.position.x-(h?f.x:(c.x+l.x)/2),this.cam.position.z-(h?f.z:(c.z+l.z)/2))-.62}let i=e.sunA;Oi.sun.value.set(Math.sin(i),.72,Math.cos(i)).normalize(),of.value.set(Math.sin(i),1.05,Math.cos(i))}render(e,t,n){this.world.look();let i=this.C,r=i.toU(e),a=i.shots,o=this.lastS===null||e<this.lastS||e-this.lastS>.25,c=a.length-1;for(;c>0&&a[c].S>e;)c--;let l=this.shot=a[c];if(this.sunFor(l,t,n),Za(i,e,this.cam,t/n),o){for(let v of this.A)v.prev=null,v.lift.L=v.lift.R=0;for(let v of[.165,.132,.099,.066,.033]){let w=i.toU(Math.max(0,e-v)),b=Math.abs(w-this.lastU);this.A.forEach((g,M)=>g.set(i.T[M],w,b)),this.lastU=w}}let h=Math.abs(r-this.lastU);this.lastU=r,this.lastS=e,this.A.forEach((v,w)=>{let b=0;for(let g of i.imp){let M=e-g.S;M>=0&&M<.075&&(g.j===w&&(g.res==="hit"||g.res==="crush")||g.grazes)&&(b=Math.max(b,.3*(1-M/.075)))}v.flash=b,v.set(i.T[w],r,h),this.d.rings[w].position.set(v.root.position.x,.02,v.root.position.z)}),this.fx.set(i,r,e,this.cam);let f=0,u=[1,1,1];for(let v of i.imp){let w=e-v.S;if((v.heavy||v.ko)&&w>=0&&w<.42){let b=1-Qe(.1,.42,w);b>f&&(f=b,u=this.A[v.i].look.trail)}}let d=Math.max(this.fx.dim*.85,f*.95);yt.dim.value=d;let m=this.shot.k==="charge"?this.A[this.shot.i].look.trail:u;yt.dimC.value.setRGB(.022+m[0]*.05,.022+m[1]*.05,.05+m[2]*.06),lf.value.setRGB(.44,.45,.62);let y=this.speed.material.uniforms,x=Math.max(f*.75,this.shot.k==="charge"?.3:0);this.speed.visible=x>.01,y.a.value=x,y.s.value=Math.floor(e*18),y.c.value.set(...m).multiplyScalar(.7).addScalar(.3),y.as.value=t/n;let p=[];for(let v of i.fx)if(v.type==="energy"&&v.spec.clip==="skill"&&r>v.at&&r<v.at+4){let w=i.T[v.i].pos(v.at,1);i.T[v.i].who==="paladin"&&p.push([w.x+Math.sin(w.yaw)*.95,w.z+Math.cos(w.yaw)*.95,2.3,1-Qe(2.8,4,r-v.at)])}for(let v of i.imp)v.kind===3&&(v.clip==="slam"||v.clip==="jump"||v.clip==="whirl"||v.clip==="flip")&&v.res!=="dodge"&&r>v.u&&r<v.u+3&&v.heavy&&p.push([v.x,v.z,1.3,.8*(1-Qe(1.8,3,r-v.u))]);this.world.cracks(p),this.world.set(e+100,this.cam.position),Oi.px.value.set(t/2,n/2);let _=this.R,E=_.domElement;return!this.off&&(E.width!==t||E.height!==n||_.getPixelRatio()!==1)&&(_.setPixelRatio(1),_.setSize(t,n,!1)),_.render(this.sc,this.cam),r}};var R1={samurai:"Samurai",ronin:"Ronin",ninja:"Ninja",spearman:"Spearman",archer:"Archer",mage:"Mage Knight",berserker:"Berserker",monk:"Monk",assassin:"Assassin",paladin:"Paladin"},C1={CUT:"I cut",THRUST:"I lunge",RAISE:"I wind up a big one",SMASH:"I bring it down hard",FEINT:"I fake it, then strike",GUARD:"I hold my guard",PARRY:"I try to turn the blow aside",DODGE:"I slip away",KICK:"I kick",BREATHE:"I catch my breath",ENERGY:"I let all of it go"},I1={paladin:{CUT:"I swing the hammer",THRUST:"I drive it straight ahead"},berserker:{CUT:"I swing hard",THRUST:"I charge"},monk:{CUT:"I strike",THRUST:"I step in and punch"},ninja:{CUT:"I stab",THRUST:"I throw a star"},archer:{CUT:"I strike with the arrow",THRUST:"I shoot"}},mm={near:"We are close",iAmRaised:"My weapon is already up",rivalRaised:"My rival’s weapon is up",myStaminaLow:"I am tired",rivalStaminaLow:"My rival is tired",myPostureLow:"My balance is going",rivalPostureLow:"My rival is losing balance",rivalOpen:"My rival is wide open",iAmBehind:"I am behind",iAmAhead:"I am ahead",myHpLow:"I am almost beaten",rivalHpLow:"My rival is almost beaten",rivalJustAttacked:"My rival just attacked",rivalJustDefended:"My rival just defended",iWasJustHurt:"That one hurt",late:"This has gone on long enough",myEnergyReady:"My energy is full",rivalEnergyReady:"My rival’s energy is full",rivalInCombo:"My rival is in the middle of a combo",myComboNext:"My combo is open"};function xm(s,e){let t=$n[s.mv],n=s.w,i=t==="STEP"?s.B.pre.near?"I step back":"I step in":I1[e]?.[t]||C1[t];if(!i)return null;let r=n.parts.filter(([a])=>mm[Tr[a]]).sort((a,o)=>o[1]-a[1])[0];return r&&r[1]>70?{t:`${mm[Tr[r[0]]]}, so ${i}.`,s:2+r[1]/200,why:1}:{t:i+(n.p<.08?". Nobody will expect it.":". That is my way."),s:n.p<.08?1.5:.4}}function P1(s){let e=[],t=s.fightFrom+.2;for(let n=0;n<s.beatsU.length;n++){let i=s.toS(s.beatsU[n]);if(i<t)continue;let r=s.say.filter(a=>a.b===n).map(a=>({q:a,r:xm(a,s.rec.who[a.i]),d:a.B.dmg[a.i]})).filter(a=>a.r).map(a=>({...a,s:a.r.s+Math.min(2,a.d/6)+(e.at(-1)?.i===a.q.i?-.8:0)})).sort((a,o)=>o.s-a.s)[0];!r||r.s<1||(e.push({S:i,E:i+2.5,i:r.q.i,t:r.r.t}),t=i+2.9)}return e}function L1(s){if(s.koAt===null)return null;let e=s.imp.at(-1),t=s.rec.win,n=e.i===t&&s.say.find(r=>r.b===e.beat&&r.i===t),i=n&&xm(n,s.rec.who[t]);return i?.why?{S:Math.min(s.toS(s.beatsU[e.beat]),s.koAt-.5),E:s.koAt+2,i:t,t:i.t}:null}var rs=(s,e)=>{let t=document.createElement("div");t.innerHTML=s;let n=t.firstElementChild;return e.append(n),n},df,pf={},gm=(s,e)=>{let t=e+s;return pf[t]?pf[t]:(df??=document.createElement("canvas").getContext("2d"),df.font=`${e} 100px XOPlay, sans-serif`,pf[t]=df.measureText(s).width/100)},wn=(s,e,t)=>Math.min(t,Math.max(s,e)),Cc=class{constructor(e,t,{names:n,colours:i,me:r=-1}){this.C=t,this.names=n,this.caps=P1(t),this.why=L1(t),this.key={},this.v=new G,this.cam=new kt(30,1,.08,120);let a=l=>`<div class="side${l}"><b></b><div class=bar><i class=late></i><i class=now></i></div><div class=mini><span><i></i></span><span class=e><i></i></span></div></div>`,o=this.box=rs("<div class=sb-duel aria-hidden=true><div class=vig></div></div>",e);this.bars=rs(`<div class=bars>${a("")}<span class=clock></span>${a(" r")}</div>`,o),this.clock=this.bars.querySelector(".clock"),this.say=rs("<div class=say></div>",o),this.nm=["nameL","nameR"].map(l=>rs(`<div class=${l}></div>`,o)),this.call=rs("<div class=call></div>",o),this.cm=[""," r"].map(l=>rs(`<div class="cmb${l}"><b></b><span></span><em></em></div>`,o)),this.fin=rs("<div class=fin><small>Finisher</small><b></b></div>",o),this.pops=Array.from({length:4},()=>rs("<div class=pop></div>",o));let c=[...this.bars.querySelectorAll(".side")];this.title=c.map(l=>l.querySelector("b")),this.now=c.map(l=>l.querySelector(".now")),this.late=c.map(l=>l.querySelector(".late")),this.st=c.map(l=>l.querySelector(".mini span i")),this.en=c.map(l=>l.querySelector(".mini .e")),c.forEach((l,h)=>{l.style.setProperty("--c",i[h]),this.title[h].textContent=n[h],this.cm[h].style.setProperty("--c",i[h]),this.nm[h].textContent=n[h];let f=document.createElement("small");f.textContent=(r===h?"Your agent, ":"")+R1[t.rec.who[h]],this.nm[h].append(f)}),this.cols=i}text(e,t,n){this.key[t]!==n&&(this.key[t]=n,e.textContent=n)}fit(e,t,n,i,r,a="italic 900"){let o=Math.floor(Math.min(i,r/(gm(n,a)+.12))*10)/10;this.key["s"+t]!==o&&(this.key["s"+t]=o,e.style.fontSize=o+"px")}free(){this.box.remove()}update(e,t,n,i){let r=this.C,a=this.names;this.key.reel!==i&&(this.key.reel=i,this.box.classList.toggle("reel",i));let o=R=>{let N=[100,100];for(let I of r.imp)I.S<=R&&(N=I.hp);return N},c=o(e),l=[0,1].map(R=>{let N=c[R];for(let I of r.imp){let O=e-I.S;if(O>=0&&O<1.1&&(I.j===R&&I.dmg||I.dmg2&&I.i===R)){let k=o(I.S-.001)[R];N=Math.max(N,I.hp[R]+(k-I.hp[R])*(1-Qe(.45,1.1,O)))}}return N}),h=r.toU(e),f=0;for(;f<r.beatsU.length&&r.beatsU[f]<=h;)f++;let u=f?r.rec.beats[f-1]:null,d=f?Qe(0,.5,h-r.beatsU[f-1]):0,m=f>1?r.rec.beats[f-2]:null,y=wn(12,t*.022,30),x=(t-2*y-(i?16:90))/2;for(let R=0;R<2;R++){this.now[R].style.transform=`scaleX(${c[R]/100})`,this.late[R].style.transform=`scaleX(${l[R]/100})`;let N=u?(m?m.st[R]:100)*(1-d)+u.st[R]*d:100,I=u?(m?m.en[R]:0)*(1-d)+u.en[R]*d:0;this.st[R].style.transform=`scaleX(${N/100})`,this.en[R].firstElementChild.style.transform=`scaleX(${I/100})`,this.en[R].classList.toggle("full",I>=99.5),this.fit(this.title[R],"n"+R,a[R],wn(18,t*.025,32),x)}let p=Math.max(0,Math.min(e,r.koAt??e)-r.fightFrom);this.bars.style.opacity=i?1:Qe(r.fightFrom-.5,r.fightFrom,e),this.text(this.clock,"clock",Math.floor(p/60)+":"+String(Math.floor(p%60)).padStart(2,"0"));for(let R=0;R<2;R++){let N=this.cm[R],I=r.chains.filter(me=>me.i===R&&e>=me.S).at(-1),O=I?I.atS.at(-1):0,k=I?e-O:9;if(!I||k>=1.15||I.fin&&k>=0){N.style.opacity=0;continue}let $=I.b0+I.name;this.key["c"+R]!==$&&(this.key["c"+R]=$,N.children[0].textContent=I.name,N.children[1].replaceChildren(...Array.from({length:I.n},()=>document.createElement("i")))),this.fit(N.children[0],"cb"+R,I.name,wn(21,t*.032,44),t*.6);let W=I.atS.filter((me,ae)=>e>=me-.01&&!(I.broke&&ae===I.atS.length-1)).length,Y=k>=0;[...N.children[1].children].forEach((me,ae)=>{me.className=ae<W?"on":""}),N.classList.toggle("no",Y&&I.broke),N.classList.toggle("yes",Y&&I.done),this.text(N.children[2],"ct"+R,Y&&I.broke?"Broken":Y&&I.done?"Combo":"");let q=Y&&I.done?1+.25*(1-Qe(0,.18,k)):1,K=Y&&I.broke?Math.sin(k*70)*7*(1-Qe(0,.35,k)):0;N.style.opacity=Qe(0,.1,e-I.S)*(1-Qe(.85,1.15,k)),N.style.transform=`translateX(${K}px) scale(${q})`}let _=r.chains.find(R=>R.done&&R.fin&&e>=R.atS.at(-1)-.02&&e<R.atS.at(-1)+1.5);if(_){let R=e-_.atS.at(-1)+.02;this.text(this.fin.children[1],"fin",_.name),this.fit(this.fin.children[1],"fin",_.name,wn(44,t*.084,124),t*.88),this.fin.classList.toggle("r",!!_.i),this.fin.style.transform=`translateX(${(_.i?1:-1)*(1-Qe(0,.16,R))*40}px)`,this.fin.style.opacity=Qe(0,.08,R)*(1-Qe(1.1,1.5,R))}else this.fin.style.opacity=0;let E=i?this.why&&e>=this.why.S&&e<this.why.E?this.why:null:this.caps.find(R=>e>=R.S&&e<R.E&&e<(r.koAt??1e9));if(this.key.cap!==E&&(this.key.cap=E,this.say.replaceChildren(),E)){let R=document.createElement("b");R.textContent=a[E.i],R.style.setProperty("--c",this.cols[E.i]),this.say.append(R," "+E.t)}this.say.style.opacity=E&&!r.chains.some(R=>R.done&&R.fin&&e>R.atS.at(-1)-.1&&e<R.atS.at(-1)+1.5)?Qe(0,.15,e-E.S)*(1-Qe(.2,0,E.E-e)):0,[[2.15,3.36],[3.35,4.24]].forEach(([R,N],I)=>{let O=this.nm[I],k=e-R,$=r.fightFrom>0&&!i;O.style.opacity=$?Qe(.05,.3,k)*(1-Qe(N-R-.18,N-R-.02,k)):0,$&&(O.style.transform=`translateX(${(1-Qe(0,.45,k))*(I?60:-60)}px)`,this.fit(O,"nm"+I,a[I],wn(38,t*.086,118),t*.88),O.lastChild.style.fontSize=wn(15,t*.019,24)+"px")});let v="",w=0;!i&&r.fightFrom>0&&e>r.fightFrom-.15&&e<r.fightFrom+.85&&(v="Fight",w=e-r.fightFrom+.15);let b=r.fx.find(R=>R.type==="win"),g=r.fx.find(R=>R.type==="time"),M=r.rec.win;if(b&&e>b.S+.75&&(v=a[b.i]+" wins",w=e-b.S-.75),g&&e>g.S&&(v=M<0?"A draw":a[M]+" wins on time",w=e-g.S),v){let R=v==="Fight";this.text(this.call,"call",v),this.call.classList.toggle("won",!R),this.fit(this.call,"call",v,R?wn(54,t*.12,170):wn(40,t*.074,104),t*.9),this.call.style.opacity=Qe(0,.12,w)*(R?1-Qe(.55,.95,w):1),this.call.style.transform=`scale(${1+.5*(1-Qe(0,.22,w))*(R?1:.5)})`}else this.call.style.opacity=0;let L=r.imp.filter(R=>e>=R.S&&e<R.S+.85).slice(-4);L.length&&(Za(r,e,this.cam,t/n),this.cam.updateMatrixWorld());let T=[];this.pops.forEach((R,N)=>{let I=L[N];if(!I){R.style.opacity=0;return}let O=e-I.S,k=I.res==="hit",$=k||I.res==="crush",W=k?(I.stag?"Off balance ":"")+I.dmg:{block:"Blocked",parry:"Parried",dodge:"Dodged",miss:"Missed",clash:"Clash",crush:"Guard broken"}[I.res];this.text(R,"p"+N,W);let Y=$&&I.dmg>=13?wn(34,t*.046,60):k?wn(26,t*.035,46):wn(18,t*.019,24),q=gm(W,"900")*Y/2+10;R.style.fontSize=Y+"px",R.style.color=k?"#fff":"#ffdf9e",this.v.set(I.x,I.y+.62,I.z).project(this.cam);let K=Qe(0,.1,O),me=46*Qe(0,.8,O),ae=wn(q,(this.v.x*.5+.5)*t,Math.max(q,t-q)),Te=wn(164,(-this.v.y*.5+.5)*n-me,n-88-Y);for(let X of T)Math.abs(X.X-ae)<X.half+q-12&&Math.abs(X.Y-Te)<(X.z+Y)/2&&(Te=X.Y+(X.z+Y)/2);T.push({X:ae,Y:Te,half:q,z:Y}),R.style.left=ae+"px",R.style.top=Te+"px",R.style.opacity=K*(1-Qe(.5,.85,O)),R.style.transform=`translate(-50%,-50%) scale(${1+.8*(1-K)})`})}};function _m(s,e){let t=[],n=i=>s.toS(i);for(let i of s.fx){let r=s.T[i.i||0].who;i.type==="swing"&&t.push([n(i.spec?.rel&&i.rel||i.at)-.09,"swing",r]),i.type==="energy"&&t.push([n(i.u+.05),"charge"],[n(i.at),"release"]),i.type==="dash"&&t.push([n(i.u),"dash"]),i.type==="win"&&t.push([n(i.u)+.75,"win"]),i.type==="finish"&&t.push([n(i.u),"finish"]),i.type==="combo"&&i.tier<3&&t.push([n(i.u),"combo"]),i.type==="broke"&&t.push([n(i.u)+.03,"broke"])}for(let i of s.chains||[])i.done&&!i.fin&&t.push([i.atS.at(-1),"combo"]);for(let i of s.imp)t.push([i.S,"hit",s.T[i.i].who,i.res,i.dmg||0,e==="training"?s.st.find(r=>i.u<r.to+.1)?.k:$n[i.kind],i.ko||i.heavy]);for(let i of s.prop||[])if(i.k==="newlog"&&t.push([i.u+.28,"log"]),i.k==="swing")for(let r=0;r<i.n;r++)t.push([i.from+r*i.dt-.2,"pass"]);if(s.st)for(let i of s.st)s.ses.marks.includes(i.k)&&t.push([i.to-.35,"mark"]);return e==="duel"&&t.push([s.fightFrom-.1,"win"]),t.sort((i,r)=>i[0]-r[0])}var Ic=class{constructor(){this.on=!1}async start(){if(!this.x){let e=this.x=new(window.AudioContext||window.webkitAudioContext),t=e.createDynamicsCompressor();this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(t),t.connect(e.destination);let n=e.sampleRate*2,i=this.noise=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0),a=1;for(let h=0;h<n;h++)a=a*16807%2147483647,r[h]=a/10737418235e-1-1;let o=e.createBufferSource();o.buffer=i,o.loop=!0;let c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=420,c.Q.value=.5;let l=e.createGain();l.gain.value=.018,o.connect(c).connect(l).connect(this.out),o.start()}await this.x.resume(),this.on=!0}stop(){this.on=!1,this.x?.suspend()}nz(e,t,n,i,r,a,o="bandpass",c=0){let l=this.x,h=l.currentTime+c,f=l.createBufferSource(),u=l.createBiquadFilter(),d=l.createGain();f.buffer=this.noise,u.type=o,u.Q.value=n,u.frequency.setValueAtTime(e,h),u.frequency.exponentialRampToValueAtTime(t,h+i+r),d.gain.setValueAtTime(1e-4,h),d.gain.linearRampToValueAtTime(a,h+i),d.gain.exponentialRampToValueAtTime(1e-4,h+i+r),f.connect(u).connect(d).connect(this.out),f.start(h,h*7%1.5),f.stop(h+i+r+.05)}tn(e,t,n,i,r=0,a="sine"){let o=this.x,c=o.currentTime+r,l=o.createOscillator(),h=o.createGain();l.type=a,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(t,c+Math.min(n,.09)),h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(i,c+.004),h.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(h).connect(this.out),l.start(c),l.stop(c+n+.05)}thud(e){this.tn(170,52,.22,e),this.nz(1500,500,.7,.002,.07,e*.6)}steel(e){for(let[t,n,i]of[[1873,.3,.5],[2561,.22,.42],[3390,.16,.34],[5210,.1,.22]])this.tn(t,t*.998,i,e*n);this.nz(5e3,3e3,.8,.001,.03,e*.6)}wood(e,t=1){this.tn(330*t,300*t,.09,e),this.tn(760*t,740*t,.05,e*.6),this.nz(2500,1500,.8,.001,.02,e*.6)}play(e){if(!this.on)return;let[,t,n,i,r,a,o]=e;t==="swing"?this.nz(700,3200,1.1,.07,.1,.3):t==="dash"?this.nz(500,1600,.9,.05,.12,.16):t==="pass"?this.nz(260,700,1.2,.18,.26,.34):t==="charge"?(this.tn(90,240,.9,.22),this.nz(300,2600,1.4,.55,.25,.14)):t==="release"?(this.tn(140,38,.6,.6),this.nz(4200,350,.7,.01,.5,.42)):t==="win"?(this.tn(120,58,.8,.65),this.nz(500,200,.7,.003,.12,.25)):t==="log"?this.wood(.4,.7):t==="combo"?(this.tn(440,440,.35,.13,0,"triangle"),this.tn(660,660,.45,.13,.07,"triangle")):t==="finish"?(this.tn(150,34,.9,.75),this.nz(5200,300,.7,.01,.7,.5),this.tn(330,330,.9,.12,.02,"triangle"),this.tn(495,495,1.1,.12,.1,"triangle")):t==="broke"?(this.nz(1800,240,1.2,.01,.22,.34),this.tn(196,110,.3,.18,0,"triangle")):t==="mark"?(this.tn(587,587,.5,.16,0,"triangle"),this.tn(880,880,.6,.16,.09,"triangle")):t==="hit"&&(typeof a=="number"?(i==="block"||i==="parry"?(this.wood(.42,1.2),this.steel(.1)):i==="hurt"?(this.thud(.55),this.wood(.3,.6)):a===0?this.thud(.42):this.wood(o?.7:.45,a===5?1.7:o?.65:1),o&&this.thud(.6)):(i==="block"||i==="parry"||i==="clash"||i==="crush")&&this.steel(.34),(i==="hit"||i==="crush")&&typeof a!="number"&&(this.thud(.35+Math.min(.5,r/24)),o&&this.tn(80,30,1.1,.7)))}};var N1="#080818cc",D1=`
.sb-duel{position:absolute;inset:0;overflow:hidden;pointer-events:none;container-type:size;--top:64px;--bot:88px;--pad:clamp(12px,2.2cqw,30px);color:#f3f1ff;font:700 15px/1.3 XOText,system-ui,sans-serif;text-align:left;letter-spacing:normal;text-transform:none}
.sb-duel *{box-sizing:border-box;margin:0;min-width:0}
.sb-duel .vig{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 45%,transparent 55%,rgba(5,5,18,.55) 100%),linear-gradient(rgba(5,6,20,.72),rgba(5,6,20,.34) 14%,transparent 26%,transparent 72%,rgba(5,6,20,.74))}
.sb-duel .bars{position:absolute;left:0;right:0;top:var(--top);padding:4px var(--pad) 0;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:clamp(10px,1.4cqw,20px);align-items:start;opacity:0}
.sb-duel.reel .bars{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.sb-duel .side{display:grid;gap:5px}
.sb-duel .side b{font:italic 900 clamp(17px,2.5cqw,32px)/1.1 XOPlay,sans-serif;white-space:nowrap;text-shadow:0 2px 0 #0008;overflow:hidden;text-overflow:ellipsis;padding-right:3px}
.sb-duel .side.r{text-align:right}
.sb-duel .bar{height:clamp(12px,1.5cqw,18px);background:${N1};transform:skewX(-24deg);position:relative;overflow:hidden;box-shadow:0 0 0 2px #06061a,0 0 0 3px #ffffff2e;margin:0 4px}
.sb-duel .side.r .bar{transform:skewX(24deg)}
.sb-duel .bar i,.sb-duel .mini i{position:absolute;inset:0;transform-origin:left}
.sb-duel .side.r .bar i,.sb-duel .side.r .mini i{transform-origin:right}
.sb-duel .bar i.late{background:#fff}
.sb-duel .bar i.now{background:linear-gradient(#ffffff55,transparent 45%),var(--c)}
.sb-duel .mini{display:flex;gap:6px;height:6px;margin:0 4px}
.sb-duel .side.r .mini{flex-direction:row-reverse}
.sb-duel .mini span{flex:1;background:#080818b0;transform:skewX(-24deg);position:relative;overflow:hidden}
.sb-duel .side.r .mini span{transform:skewX(24deg)}
.sb-duel .mini i{background:#cfd3f2}
.sb-duel .mini .e i{background:var(--c);filter:brightness(1.25)}
.sb-duel .mini .e.full i{filter:brightness(1.6)}
.sb-duel .clock{font:900 clamp(19px,2.6cqw,34px)/1.1 XOPlay,sans-serif;font-variant-numeric:tabular-nums;text-shadow:0 2px 0 #0008}
.sb-duel.reel .clock,.sb-duel.reel .mini{display:none}
.sb-duel .say{position:absolute;left:50%;bottom:calc(var(--bot) + 10px);transform:translateX(-50%);width:min(92cqw,860px);text-align:center;font:700 clamp(16px,2.05cqw,25px)/1.3 XOText,sans-serif;text-shadow:0 0 6px #04041a,0 2px 3px #04041a,0 0 18px #04041acc;text-wrap:balance;overflow-wrap:anywhere}
.sb-duel .say b{font:italic 900 1em XOPlay,sans-serif;color:var(--c)}
.sb-duel .nameL,.sb-duel .nameR{position:absolute;bottom:max(16cqh,calc(var(--bot) + 14px));font:italic 900 clamp(38px,8.6cqw,118px)/.95 XOPlay,sans-serif;white-space:nowrap;text-shadow:0 4px 0 #0009,0 0 40px #04041a}
.sb-duel .nameL small,.sb-duel .nameR small{display:block;font:700 clamp(15px,1.9cqw,24px)/1.35 XOText,sans-serif;margin-top:0;text-shadow:0 2px 3px #000}
.sb-duel .nameL{left:5cqw}.sb-duel .nameR{right:5cqw;text-align:right}
.sb-duel .call{position:absolute;left:0;right:0;top:37%;text-align:center;white-space:nowrap;font:italic 900 clamp(54px,12cqw,170px)/1 XOPlay,sans-serif;text-shadow:0 5px 0 #000a,0 0 50px #04041a}
.sb-duel .call.won{top:auto;bottom:calc(var(--bot) + 6cqh)}
.sb-duel .pop{position:absolute;font:900 clamp(26px,3.5cqw,46px)/1 XOPlay,sans-serif;transform:translate(-50%,-50%);text-shadow:0 2px 0 #000,0 0 8px #000;white-space:nowrap}
.sb-duel .pop,.sb-duel .say,.sb-duel .call,.sb-duel .nameL,.sb-duel .nameR,.sb-duel .fin,.sb-duel .cmb{opacity:0}
.sb-duel .cmb{position:absolute;left:var(--pad);top:calc(var(--top) + clamp(60px,6.4cqw,92px));max-width:62cqw;display:grid;gap:6px;justify-items:start;transform-origin:left top;text-shadow:0 2px 0 #000a,0 0 10px #04041a}
.sb-duel.reel .cmb{top:calc(var(--top) + clamp(50px,5.4cqw,76px))}
.sb-duel .cmb.r{left:auto;right:var(--pad);justify-items:end;text-align:right;transform-origin:right top}
.sb-duel .cmb b{font:italic 900 clamp(21px,3.2cqw,44px)/1.05 XOPlay,sans-serif;color:#fff}
.sb-duel .cmb span{display:flex;gap:6px;padding:0 3px}
.sb-duel .cmb span i{width:clamp(20px,2.4cqw,30px);height:clamp(7px,.8cqw,10px);transform:skewX(-24deg);background:#0a0a1ed9;box-shadow:0 0 0 1px #ffffff80}
.sb-duel .cmb.r span i{transform:skewX(24deg)}
.sb-duel .cmb span i.on{background:var(--c);box-shadow:none}
.sb-duel .cmb em{font:900 clamp(15px,1.8cqw,24px)/1 XOPlay,sans-serif;color:#ffffff;min-height:1em}
.sb-duel .cmb.yes span i{background:#ffffff;box-shadow:none}
.sb-duel .cmb.no b{color:#b9bbd6;text-decoration:line-through;text-decoration-thickness:3px;text-decoration-color:#e2394a}
.sb-duel .cmb.no em{color:#ff8d98}.sb-duel .cmb.no span i{background:#e2394a;box-shadow:none}
.sb-duel .fin{position:absolute;left:0;right:0;bottom:calc(var(--bot) + 4cqh);padding:0 5cqw;white-space:nowrap;text-shadow:0 4px 0 #000b,0 0 44px #04041a}
.sb-duel .fin.r{text-align:right}
.sb-duel .fin small{display:block;font:900 clamp(16px,1.8cqw,24px)/1 XOPlay,sans-serif;color:#ffffff}
.sb-duel .fin b{display:block;font:italic 900 clamp(42px,8.4cqw,124px)/1.02 XOPlay,sans-serif;margin-top:4px;color:#fff}
@container (max-height:460px){.sb-duel .fin{bottom:var(--bot)}}
`;async function vm(s){let e=[...document.fonts].map(n=>n.family.replace(/["']/g,"")),t=(n,i,r)=>{let a=new FontFace(n,`url(${s}fonts/${i}) format('woff2')`,{weight:"100 900",display:"block",...r});document.fonts.add(a)};e.includes("XOPlay")||(t("XOPlay","play.woff2",{stretch:"50% 150%"}),t("XOPlay","play-italic.woff2",{stretch:"50% 150%",style:"italic"})),e.includes("XOText")||t("XOText","text.woff2"),await Promise.all(["italic 900 40px XOPlay","900 40px XOPlay","700 16px XOText"].map(n=>document.fonts.load(n,"Abc 123").catch(()=>{})))}function ym(){if(document.getElementById("sb-duel-css"))return;let s=document.createElement("style");s.id="sb-duel-css",s.textContent=D1,document.head.append(s)}rt.enabled=!1;var UE="Scarblade",U1="#ffffff",F1="#ff6b78",mf,Pc,gi;function FE({files:s}){return gi&&mf===s||(mf=s,gi=Promise.all([fetch(s+"facts.json").then(e=>{if(!e.ok)throw new Error("Could not load facts.json");return e.json()}),vm(s)]).then(([e])=>{Pc=e}),gi.catch(()=>{gi=null})),gi}async function OE(s){if(!gi)throw new Error("Call load first");await gi;let{rec:e,same:t}=gu(s),n=Au(e,Pc);return{length:n.length,names:e.names,moments:vu(n),same:t,result:e.win<0?"It ends level":`${e.names[e.win]} wins`}}function O1(s){let e=s.__renderer??=new tc({canvas:s,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),t=s.__scarblade??={view:new Rc(e,mf),scenes:0};return t.scenes++,t}var as=new Ic,Ja=new Set;async function kE(s,{root:e,canvas:t,small:n=!1}){if(!gi)throw new Error("Call load first");await gi;let{rec:i,same:r}=gu(s),a=Au(i,Pc),o=i.names,c=s.seats?s.seats.findIndex(b=>b.mine):0,l=c,h=Math.max(0,c),f=[0,1].map(b=>b===h?U1:F1);ym();let u=O1(t),d=u.view,m=d.R,y=d.hold(a,await d.load(i.who),Pc,f),x=new Cc(e,a,{names:o,colours:f,me:l}),p=_m(a,"duel"),_={},E=b=>Math.min(Math.max(0,b),a.length),v=!1,w=vu(a);{let b=new un(32,32,{stencilBuffer:!0}),g=m.getRenderTarget(),M=d.d;d.take(y),Mm(m),m.setRenderTarget(b),d.off=!0;try{for(let L of[...w].sort((T,R)=>R.weight-T.weight).slice(0,n?1:2))d.render(E(L.S+.05),32,32)}finally{d.off=!1,m.setRenderTarget(g),b.dispose(),M&&d.take(M)}}return{length:a.length,names:o,colours:f,me:l,same:r,moments:w,result:i.win<0?"It ends level":`${o[i.win]} wins`,draw(b,g,M,L=1){v||(d.take(y),Mm(m),d.render(E(b),Math.max(1,Math.round(g*L)),Math.max(1,Math.round(M*L))))},words(b,g,M,L=!1){v||x.update(E(b),g,M,!!L)},score(b){let g=[100,100];for(let M of a.imp)M.S<=b&&(g=M.hp);return o.map((M,L)=>({name:M,colour:f[L],part:g[L]/100,text:String(g[L])}))},stream(){if(!as.x)return null;let b=as.x.createMediaStreamDestination();return as.out.connect(b),b.stream},async wake(){Ja.add(_);try{await as.start()}catch{Ja.delete(_)}},sleep(){Ja.delete(_),!Ja.size&&as.on&&as.stop()},tick(b,g){if(Ja.has(_)&&as.on&&g>b&&g-b<.6)for(let M of p)M[0]>b&&M[0]<=g&&as.play(M)},free(){v||(v=!0,this.sleep(),x.free(),d.drop(y),u.scenes--,!u.scenes&&!t.isConnected&&(m.dispose(),m.forceContextLoss(),delete t.__renderer,delete t.__scarblade))}}}function Mm(s){s.outputColorSpace=Nt,s.toneMapping=Pn,s.shadowMap.enabled=!1,s.autoClear=!0,s.setScissorTest(!1),s.setClearColor(789788,1)}export{U1 as MINE,F1 as THEIRS,UE as id,FE as load,OE as read,kE as scene};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
