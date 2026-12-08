(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Mo="183",Qh=0,Wl=1,Wh=2,qs=1,Xh=2,us=3,Nn=0,Gt=1,tn=2,Bn=0,Di=1,cr=2,Xl=3,jl=4,jh=5,ci=100,Yh=101,qh=102,Kh=103,Zh=104,Jh=200,$h=201,eu=202,tu=203,ba=204,Ma=205,nu=206,iu=207,su=208,ru=209,au=210,ou=211,lu=212,cu=213,Au=214,wa=0,Ea=1,Sa=2,Bi=3,Ta=4,Ca=5,Pa=6,Ra=7,wo=0,hu=1,uu=2,xn=0,dc=1,fc=2,pc=3,Eo=4,mc=5,gc=6,vc=7,Yl="attached",du="detached",_c=300,fi=301,Ni=302,pa=303,ma=304,yr=306,pi=1e3,gn=1001,Ar=1002,Rt=1003,yc=1004,ds=1005,Et=1006,Ks=1007,vn=1008,qt=1009,xc=1010,bc=1011,vs=1012,So=1013,Mn=1014,sn=1015,Un=1016,To=1017,Co=1018,_s=1020,Mc=35902,wc=35899,Ec=1021,Sc=1022,rn=1023,On=1026,Ai=1027,xr=1028,Po=1029,Ui=1030,Ro=1031,Io=1033,Zs=33776,Js=33777,$s=33778,er=33779,Ia=35840,Da=35841,La=35842,Ba=35843,Na=36196,Ua=37492,Oa=37496,Fa=37488,ka=37489,za=37490,Va=37491,Ga=37808,Ha=37809,Qa=37810,Wa=37811,Xa=37812,ja=37813,Ya=37814,qa=37815,Ka=37816,Za=37817,Ja=37818,$a=37819,eo=37820,to=37821,no=36492,io=36494,so=36495,ro=36283,ao=36284,oo=36285,lo=36286,Tc=2200,Cc=2201,fu=2202,ys=2300,xs=2301,ga=2302,ql=2303,Ri=2400,Ii=2401,hr=2402,Do=2500,pu=2501,mu=0,Pc=1,co=2,gu=3200,br=0,vu=1,Yn="",Pt="srgb",Qt="srgb-linear",ur="linear",rt="srgb",Ti=7680,Kl=519,_u=512,yu=513,xu=514,Lo=515,bu=516,Mu=517,Bo=518,wu=519,Ao=35044,Zl="300 es",_n=2e3,bs=2001;function sf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function rf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Eu(){const s=dr("canvas");return s.style.display="block",s}const gA={};function fr(...s){const e="THREE."+s.shift();console.log(e,...s)}function Su(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ce(...s){s=Su(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ne(...s){s=Su(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function pr(...s){const e=s.join(" ");e in gA||(gA[e]=!0,Ce(...s))}function af(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const of={[wa]:Ea,[Sa]:Pa,[Ta]:Ra,[Bi]:Ca,[Ea]:wa,[Pa]:Sa,[Ra]:Ta,[Ca]:Bi};class mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vA=1234567;const tr=Math.PI/180,Ms=180/Math.PI;function cn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[s&255]+kt[s>>8&255]+kt[s>>16&255]+kt[s>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function Ke(s,e,t){return Math.max(e,Math.min(t,s))}function Rc(s,e){return(s%e+e)%e}function lf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function cf(s,e,t){return s!==e?(t-s)/(e-s):0}function nr(s,e,t){return(1-t)*s+t*e}function Af(s,e,t,n){return nr(s,e,1-Math.exp(-t*n))}function hf(s,e=1){return e-Math.abs(Rc(s,e*2)-e)}function uf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function df(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ff(s,e){return s+Math.floor(Math.random()*(e-s+1))}function pf(s,e){return s+Math.random()*(e-s)}function mf(s){return s*(.5-Math.random())}function gf(s){s!==void 0&&(vA=s);let e=vA+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vf(s){return s*tr}function _f(s){return s*Ms}function yf(s){return(s&s-1)===0&&s!==0}function xf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function bf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Mf(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),A=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":s.set(o*A,l*h,l*u,o*c);break;case"YZY":s.set(l*u,o*A,l*h,o*c);break;case"ZXZ":s.set(l*h,l*u,o*A,o*c);break;case"XZX":s.set(o*A,l*f,l*d,o*c);break;case"YXY":s.set(l*d,o*A,l*f,o*c);break;case"ZYZ":s.set(l*f,l*d,o*A,o*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function lt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const st={DEG2RAD:tr,RAD2DEG:Ms,generateUUID:cn,clamp:Ke,euclideanModulo:Rc,mapLinear:lf,inverseLerp:cf,lerp:nr,damp:Af,pingpong:hf,smoothstep:uf,smootherstep:df,randInt:ff,randFloat:pf,randFloatSpread:mf,seededRandom:gf,degToRad:vf,radToDeg:_f,isPowerOfTwo:yf,ceilPowerOfTwo:xf,floorPowerOfTwo:bf,setQuaternionFromProperEuler:Mf,normalize:lt,denormalize:mn};class ${constructor(e=0,t=0){$.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],A=n[i+2],h=n[i+3],u=r[a+0],d=r[a+1],f=r[a+2],g=r[a+3];if(h!==g||l!==u||c!==d||A!==f){let p=l*u+c*d+A*f+h*g;p<0&&(u=-u,d=-d,f=-f,g=-g,p=-p);let m=1-o;if(p<.9995){const y=Math.acos(p),b=Math.sin(y);m=Math.sin(m*y)/b,o=Math.sin(o*y)/b,l=l*m+u*o,c=c*m+d*o,A=A*m+f*o,h=h*m+g*o}else{l=l*m+u*o,c=c*m+d*o,A=A*m+f*o,h=h*m+g*o;const y=1/Math.sqrt(l*l+c*c+A*A+h*h);l*=y,c*=y,A*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=A,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],A=n[i+3],h=r[a],u=r[a+1],d=r[a+2],f=r[a+3];return e[t]=o*f+A*h+l*d-c*u,e[t+1]=l*f+A*u+c*h-o*d,e[t+2]=c*f+A*d+o*u-l*h,e[t+3]=A*f-o*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),A=o(i/2),h=o(r/2),u=l(n/2),d=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=u*A*h+c*d*f,this._y=c*d*h-u*A*f,this._z=c*A*f+u*d*h,this._w=c*A*h-u*d*f;break;case"YXZ":this._x=u*A*h+c*d*f,this._y=c*d*h-u*A*f,this._z=c*A*f-u*d*h,this._w=c*A*h+u*d*f;break;case"ZXY":this._x=u*A*h-c*d*f,this._y=c*d*h+u*A*f,this._z=c*A*f+u*d*h,this._w=c*A*h-u*d*f;break;case"ZYX":this._x=u*A*h-c*d*f,this._y=c*d*h+u*A*f,this._z=c*A*f-u*d*h,this._w=c*A*h+u*d*f;break;case"YZX":this._x=u*A*h+c*d*f,this._y=c*d*h+u*A*f,this._z=c*A*f-u*d*h,this._w=c*A*h-u*d*f;break;case"XZY":this._x=u*A*h-c*d*f,this._y=c*d*h-u*A*f,this._z=c*A*f+u*d*h,this._w=c*A*h+u*d*f;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],A=t[6],h=t[10],u=n+o+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(A-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(A-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+A)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+A)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,A=t._w;return this._x=n*A+a*o+i*c-r*l,this._y=i*A+a*l+r*o-n*c,this._z=r*A+a*c+n*l-i*o,this._w=a*A-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),A=Math.sin(c);l=Math.sin(l*c)/A,t=Math.sin(t*c)/A,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_A.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_A.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),A=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*A,this.y=n+l*A+o*c-r*h,this.z=i+l*h+r*A-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return el.copy(this).projectOnVector(e),this.sub(el)}reflect(e){return this.sub(el.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const el=new I,_A=new Ht;class Xe{constructor(e,t,n,i,r,a,o,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const A=this.elements;return A[0]=e,A[1]=i,A[2]=o,A[3]=t,A[4]=r,A[5]=l,A[6]=n,A[7]=a,A[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],A=n[4],h=n[7],u=n[2],d=n[5],f=n[8],g=i[0],p=i[3],m=i[6],y=i[1],b=i[4],x=i[7],S=i[2],T=i[5],R=i[8];return r[0]=a*g+o*y+l*S,r[3]=a*p+o*b+l*T,r[6]=a*m+o*x+l*R,r[1]=c*g+A*y+h*S,r[4]=c*p+A*b+h*T,r[7]=c*m+A*x+h*R,r[2]=u*g+d*y+f*S,r[5]=u*p+d*b+f*T,r[8]=u*m+d*x+f*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],A=e[8];return t*a*A-t*o*c-n*r*A+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],A=e[8],h=A*a-o*c,u=o*l-A*r,d=c*r-a*l,f=t*h+n*u+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/f;return e[0]=h*g,e[1]=(i*c-A*n)*g,e[2]=(o*n-i*a)*g,e[3]=u*g,e[4]=(A*t-i*l)*g,e[5]=(i*r-o*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(tl.makeScale(e,t)),this}rotate(e){return this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const tl=new Xe,yA=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xA=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wf(){const s={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?ur:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return pr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return pr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qt]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:yA,fromXYZ:xA,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:yA,fromXYZ:xA,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),s}const Je=wf();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ps(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ji;class Tu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=dr("canvas")),ji.width=e.width,ji.height=e.height;const i=ji.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=dr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ef=0;class No{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(nl(i[a].image)):r.push(nl(i[a]))}else r=nl(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function nl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Tu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}let Sf=0;const il=new I;class St extends mi{constructor(e=St.DEFAULT_IMAGE,t=St.DEFAULT_MAPPING,n=gn,i=gn,r=Et,a=vn,o=rn,l=qt,c=St.DEFAULT_ANISOTROPY,A=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=cn(),this.name="",this.source=new No(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=_c;St.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,n=0,i=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],A=l[4],h=l[8],u=l[1],d=l[5],f=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(A-u)<.01&&Math.abs(h-g)<.01&&Math.abs(f-p)<.01){if(Math.abs(A+u)<.1&&Math.abs(h+g)<.1&&Math.abs(f+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,x=(d+1)/2,S=(m+1)/2,T=(A+u)/4,R=(h+g)/4,v=(f+p)/4;return b>x&&b>S?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=R/n):x>S?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=T/i,r=v/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=R/r,i=v/r),this.set(n,i,r,t),this}let y=Math.sqrt((p-f)*(p-f)+(h-g)*(h-g)+(u-A)*(u-A));return Math.abs(y)<.001&&(y=1),this.x=(p-f)/y,this.y=(h-g)/y,this.z=(u-A)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cu extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];const i={width:e,height:t,depth:n.depth},r=new St(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new No(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends Cu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ic extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pu extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ge{constructor(e,t,n,i,r,a,o,l,c,A,h,u,d,f,g,p){Ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,A,h,u,d,f,g,p)}set(e,t,n,i,r,a,o,l,c,A,h,u,d,f,g,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=A,m[10]=h,m[14]=u,m[3]=d,m[7]=f,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ge().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),a=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),A=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=a*A,d=a*h,f=o*A,g=o*h;t[0]=l*A,t[4]=-l*h,t[8]=c,t[1]=d+f*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=f+d*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*A,d=l*h,f=c*A,g=c*h;t[0]=u+g*o,t[4]=f*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*A,t[9]=-o,t[2]=d*o-f,t[6]=g+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*A,d=l*h,f=c*A,g=c*h;t[0]=u-g*o,t[4]=-a*h,t[8]=f+d*o,t[1]=d+f*o,t[5]=a*A,t[9]=g-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*A,d=a*h,f=o*A,g=o*h;t[0]=l*A,t[4]=f*c-d,t[8]=u*c+g,t[1]=l*h,t[5]=g*c+u,t[9]=d*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,d=a*c,f=o*l,g=o*c;t[0]=l*A,t[4]=g-u*h,t[8]=f*h+d,t[1]=h,t[5]=a*A,t[9]=-o*A,t[2]=-c*A,t[6]=d*h+f,t[10]=u-g*h}else if(e.order==="XZY"){const u=a*l,d=a*c,f=o*l,g=o*c;t[0]=l*A,t[4]=-h,t[8]=c*A,t[1]=u*h+g,t[5]=a*A,t[9]=d*h-f,t[2]=f*h-d,t[6]=o*A,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tf,e,Cf)}lookAt(e,t,n){const i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),ti.crossVectors(n,$t),ti.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),ti.crossVectors(n,$t)),ti.normalize(),Nr.crossVectors($t,ti),i[0]=ti.x,i[4]=Nr.x,i[8]=$t.x,i[1]=ti.y,i[5]=Nr.y,i[9]=$t.y,i[2]=ti.z,i[6]=Nr.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],A=n[1],h=n[5],u=n[9],d=n[13],f=n[2],g=n[6],p=n[10],m=n[14],y=n[3],b=n[7],x=n[11],S=n[15],T=i[0],R=i[4],v=i[8],w=i[12],B=i[1],P=i[5],N=i[9],k=i[13],H=i[2],F=i[6],V=i[10],O=i[14],ie=i[3],J=i[7],pe=i[11],ge=i[15];return r[0]=a*T+o*B+l*H+c*ie,r[4]=a*R+o*P+l*F+c*J,r[8]=a*v+o*N+l*V+c*pe,r[12]=a*w+o*k+l*O+c*ge,r[1]=A*T+h*B+u*H+d*ie,r[5]=A*R+h*P+u*F+d*J,r[9]=A*v+h*N+u*V+d*pe,r[13]=A*w+h*k+u*O+d*ge,r[2]=f*T+g*B+p*H+m*ie,r[6]=f*R+g*P+p*F+m*J,r[10]=f*v+g*N+p*V+m*pe,r[14]=f*w+g*k+p*O+m*ge,r[3]=y*T+b*B+x*H+S*ie,r[7]=y*R+b*P+x*F+S*J,r[11]=y*v+b*N+x*V+S*pe,r[15]=y*w+b*k+x*O+S*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],A=e[2],h=e[6],u=e[10],d=e[14],f=e[3],g=e[7],p=e[11],m=e[15],y=l*d-c*u,b=o*d-c*h,x=o*u-l*h,S=a*d-c*A,T=a*u-l*A,R=a*h-o*A;return t*(g*y-p*b+m*x)-n*(f*y-p*S+m*T)+i*(f*b-g*S+m*R)-r*(f*x-g*T+p*R)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],A=e[8],h=e[9],u=e[10],d=e[11],f=e[12],g=e[13],p=e[14],m=e[15],y=t*o-n*a,b=t*l-i*a,x=t*c-r*a,S=n*l-i*o,T=n*c-r*o,R=i*c-r*l,v=A*g-h*f,w=A*p-u*f,B=A*m-d*f,P=h*p-u*g,N=h*m-d*g,k=u*m-d*p,H=y*k-b*N+x*P+S*B-T*w+R*v;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/H;return e[0]=(o*k-l*N+c*P)*F,e[1]=(i*N-n*k-r*P)*F,e[2]=(g*R-p*T+m*S)*F,e[3]=(u*T-h*R-d*S)*F,e[4]=(l*B-a*k-c*w)*F,e[5]=(t*k-i*B+r*w)*F,e[6]=(p*x-f*R-m*b)*F,e[7]=(A*R-u*x+d*b)*F,e[8]=(a*N-o*B+c*v)*F,e[9]=(n*B-t*N-r*v)*F,e[10]=(f*T-g*x+m*y)*F,e[11]=(h*x-A*T-d*y)*F,e[12]=(o*w-a*P-l*v)*F,e[13]=(t*P-n*w+i*v)*F,e[14]=(g*b-f*S-p*y)*F,e[15]=(A*S-h*b+u*y)*F,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,A=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,A*o+n,A*l-i*a,0,c*l-i*o,A*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,A=a+a,h=o+o,u=r*c,d=r*A,f=r*h,g=a*A,p=a*h,m=o*h,y=l*c,b=l*A,x=l*h,S=n.x,T=n.y,R=n.z;return i[0]=(1-(g+m))*S,i[1]=(d+x)*S,i[2]=(f-b)*S,i[3]=0,i[4]=(d-x)*T,i[5]=(1-(u+m))*T,i[6]=(p+y)*T,i[7]=0,i[8]=(f+b)*R,i[9]=(p-y)*R,i[10]=(1-(u+g))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Yi.set(i[0],i[1],i[2]).length();const o=Yi.set(i[4],i[5],i[6]).length(),l=Yi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),un.copy(this);const c=1/a,A=1/o,h=1/l;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=A,un.elements[5]*=A,un.elements[6]*=A,un.elements[8]*=h,un.elements[9]*=h,un.elements[10]*=h,t.setFromRotationMatrix(un),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=_n,l=!1){const c=this.elements,A=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(l)f=r/(a-r),g=a*r/(a-r);else if(o===_n)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===bs)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=A,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=_n,l=!1){const c=this.elements,A=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i);let f,g;if(l)f=1/(a-r),g=a/(a-r);else if(o===_n)f=-2/(a-r),g=-(a+r)/(a-r);else if(o===bs)f=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=A,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Yi=new I,un=new Ge,Tf=new I(0,0,0),Cf=new I(1,1,1),ti=new I,Nr=new I,$t=new I,bA=new Ge,MA=new Ht;class an{constructor(e=0,t=0,n=0,i=an.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],A=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-A,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-A,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-A,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return MA.setFromEuler(this),this.setFromQuaternion(MA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class Uo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Pf=0;const wA=new I,qi=new Ht,Vn=new Ge,Ur=new I,Bs=new I,Rf=new I,If=new Ht,EA=new I(1,0,0),SA=new I(0,1,0),TA=new I(0,0,1),CA={type:"added"},Df={type:"removed"},Ki={type:"childadded",child:null},sl={type:"childremoved",child:null};class mt extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mt.DEFAULT_UP.clone();const e=new I,t=new an,n=new Ht,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Xe}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(EA,e)}rotateY(e){return this.rotateOnAxis(SA,e)}rotateZ(e){return this.rotateOnAxis(TA,e)}translateOnAxis(e,t){return wA.copy(e).applyQuaternion(this.quaternion),this.position.add(wA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(EA,e)}translateY(e){return this.translateOnAxis(SA,e)}translateZ(e){return this.translateOnAxis(TA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ur.copy(e):Ur.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Bs,Ur,this.up):Vn.lookAt(Ur,Bs,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),qi.setFromRotationMatrix(Vn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(CA),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Df),sl.child=e,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(CA),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,Rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,If,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,A=l.length;c<A;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),A=a(e.images),h=a(e.shapes),u=a(e.skeletons),d=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),A.length>0&&(n.images=A),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){const l=[];for(const c in o){const A=o[c];delete A.metadata,l.push(A)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}mt.DEFAULT_UP=new I(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bt extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lf={type:"move"};class va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,n),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const A=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=A.position.distanceTo(h.position),d=.02,f=.005;c.inputState.pinching&&u>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Or={h:0,s:0,l:0};function rl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class De{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=Rc(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rl(a,r,e+1/3),this.g=rl(a,r,e),this.b=rl(a,r,e-1/3)}return Je.colorSpaceToWorking(this,i),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=Ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Je.workingToColorSpace(zt.copy(this),e),Math.round(Ke(zt.r*255,0,255))*65536+Math.round(Ke(zt.g*255,0,255))*256+Math.round(Ke(zt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(zt.copy(this),t);const n=zt.r,i=zt.g,r=zt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const A=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=A<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=A,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Pt){Je.workingToColorSpace(zt.copy(this),e);const t=zt.r,n=zt.g,i=zt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(Or);const n=nr(ni.h,Or.h,t),i=nr(ni.s,Or.s,t),r=nr(ni.l,Or.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new De;De.NAMES=Ru;class Oo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new Oo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Iu extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const dn=new I,Gn=new I,al=new I,Hn=new I,Zi=new I,Ji=new I,PA=new I,ol=new I,ll=new I,cl=new I,Al=new vt,hl=new vt,ul=new vt;class nn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),dn.subVectors(e,t),i.cross(dn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){dn.subVectors(i,t),Gn.subVectors(n,t),al.subVectors(e,t);const a=dn.dot(dn),o=dn.dot(Gn),l=dn.dot(al),c=Gn.dot(Gn),A=Gn.dot(al),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,d=(c*l-o*A)*u,f=(a*A-o*l)*u;return r.set(1-d-f,f,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Al.setScalar(0),hl.setScalar(0),ul.setScalar(0),Al.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(e,t,n,i){return dn.subVectors(n,t),Gn.subVectors(e,t),dn.cross(Gn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),dn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return nn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Zi.subVectors(i,n),Ji.subVectors(r,n),ol.subVectors(e,n);const l=Zi.dot(ol),c=Ji.dot(ol);if(l<=0&&c<=0)return t.copy(n);ll.subVectors(e,i);const A=Zi.dot(ll),h=Ji.dot(ll);if(A>=0&&h<=A)return t.copy(i);const u=l*h-A*c;if(u<=0&&l>=0&&A<=0)return a=l/(l-A),t.copy(n).addScaledVector(Zi,a);cl.subVectors(e,r);const d=Zi.dot(cl),f=Ji.dot(cl);if(f>=0&&d<=f)return t.copy(r);const g=d*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Ji,o);const p=A*f-d*h;if(p<=0&&h-A>=0&&d-f>=0)return PA.subVectors(r,i),o=(h-A)/(h-A+(d-f)),t.copy(i).addScaledVector(PA,o);const m=1/(p+g+u);return a=g*m,o=u*m,t.copy(n).addScaledVector(Zi,a).addScaledVector(Ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),kr.subVectors(this.max,Ns),$i.subVectors(e.a,Ns),es.subVectors(e.b,Ns),ts.subVectors(e.c,Ns),ii.subVectors(es,$i),si.subVectors(ts,es),yi.subVectors($i,ts);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-yi.z,yi.y,ii.z,0,-ii.x,si.z,0,-si.x,yi.z,0,-yi.x,-ii.y,ii.x,0,-si.y,si.x,0,-yi.y,yi.x,0];return!dl(t,$i,es,ts,kr)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,$i,es,ts,kr))?!1:(zr.crossVectors(ii,si),t=[zr.x,zr.y,zr.z],dl(t,$i,es,ts,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qn=[new I,new I,new I,new I,new I,new I,new I,new I],fn=new I,Fr=new Fn,$i=new I,es=new I,ts=new I,ii=new I,si=new I,yi=new I,Ns=new I,kr=new I,zr=new I,xi=new I;function dl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){xi.fromArray(s,r);const o=i.x*Math.abs(xi.x)+i.y*Math.abs(xi.y)+i.z*Math.abs(xi.z),l=e.dot(xi),c=t.dot(xi),A=n.dot(xi);if(Math.max(-Math.max(l,c,A),Math.min(l,c,A))>o)return!1}return!0}const Ct=new I,Vr=new $;let Bf=0;class Ut{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ao,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ao&&(e.usage=this.usage),e}}class Dc extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Lc extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class et extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Nf=new Fn,Us=new I,fl=new I;class wn{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Nf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);const t=Us.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Us,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(fl)),this.expandByPoint(Us.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Uf=0;const on=new Ge,pl=new mt,ns=new I,en=new Fn,Os=new Fn,Bt=new I;class yt extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sf(e)?Lc:Dc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(en.min,Os.min),en.expandByPoint(Bt),Bt.addVectors(en.max,Os.max),en.expandByPoint(Bt)):(en.expandByPoint(Os.min),en.expandByPoint(Os.max))}en.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,A=o.count;c<A;c++)Bt.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(e,c),Bt.add(ns)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new I,l[v]=new I;const c=new I,A=new I,h=new I,u=new $,d=new $,f=new $,g=new I,p=new I;function m(v,w,B){c.fromBufferAttribute(n,v),A.fromBufferAttribute(n,w),h.fromBufferAttribute(n,B),u.fromBufferAttribute(r,v),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,B),A.sub(c),h.sub(c),d.sub(u),f.sub(u);const P=1/(d.x*f.y-f.x*d.y);isFinite(P)&&(g.copy(A).multiplyScalar(f.y).addScaledVector(h,-d.y).multiplyScalar(P),p.copy(h).multiplyScalar(d.x).addScaledVector(A,-f.x).multiplyScalar(P),o[v].add(g),o[w].add(g),o[B].add(g),l[v].add(p),l[w].add(p),l[B].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let v=0,w=y.length;v<w;++v){const B=y[v],P=B.start,N=B.count;for(let k=P,H=P+N;k<H;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const b=new I,x=new I,S=new I,T=new I;function R(v){S.fromBufferAttribute(i,v),T.copy(S);const w=o[v];b.copy(w),b.sub(S.multiplyScalar(S.dot(w))).normalize(),x.crossVectors(T,w);const P=x.dot(l[v])<0?-1:1;a.setXYZW(v,b.x,b.y,b.z,P)}for(let v=0,w=y.length;v<w;++v){const B=y[v],P=B.start,N=B.count;for(let k=P,H=P+N;k<H;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,A=new I,h=new I;if(e)for(let u=0,d=e.count;u<d;u+=3){const f=e.getX(u+0),g=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,f),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),A.subVectors(a,r),h.subVectors(i,r),A.cross(h),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(A),l.add(A),c.add(A),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),A.subVectors(a,r),h.subVectors(i,r),A.cross(h),n.setXYZ(u+0,A.x,A.y,A.z),n.setXYZ(u+1,A.x,A.y,A.z),n.setXYZ(u+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){const c=o.array,A=o.itemSize,h=o.normalized,u=new c.constructor(l.length*A);let d=0,f=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*A;for(let m=0;m<A;m++)u[f++]=c[d++]}return new Ut(u,A,h)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let A=0,h=c.length;A<h;A++){const u=c[A],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],A=[];for(let h=0,u=c.length;h<u;h++){const d=c[h];A.push(d.toJSON(e.data))}A.length>0&&(i[l]=A,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const A=i[c];this.setAttribute(c,A.clone(t))}const r=e.morphAttributes;for(const c in r){const A=[],h=r[c];for(let u=0,d=h.length;u<d;u++)A.push(h[u].clone(t));this.morphAttributes[c]=A}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,A=a.length;c<A;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bc{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ao,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wt=new I;class ws{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ws(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Of=0;class Kt extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=cn(),this.name="",this.type="Material",this.blending=Di,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ba,this.blendDst=Ma,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ba&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ho extends Kt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let is;const Fs=new I,ss=new I,rs=new I,as=new $,ks=new $,Du=new Ge,Gr=new I,zs=new I,Hr=new I,RA=new $,ml=new $,IA=new $;class uo extends mt{constructor(e=new ho){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new yt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bc(t,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new ws(n,3,0,!1)),is.setAttribute("uv",new ws(n,2,3,!1))}this.geometry=is,this.material=e,this.center=new $(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),Du.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-rs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Qr(Gr.set(-.5,-.5,0),rs,a,ss,i,r),Qr(zs.set(.5,-.5,0),rs,a,ss,i,r),Qr(Hr.set(.5,.5,0),rs,a,ss,i,r),RA.set(0,0),ml.set(1,0),IA.set(1,1);let o=e.ray.intersectTriangle(Gr,zs,Hr,!1,Fs);if(o===null&&(Qr(zs.set(-.5,.5,0),rs,a,ss,i,r),ml.set(0,1),o=e.ray.intersectTriangle(Gr,Hr,zs,!1,Fs),o===null))return;const l=e.ray.origin.distanceTo(Fs);l<e.near||l>e.far||t.push({distance:l,point:Fs.clone(),uv:nn.getInterpolation(Fs,Gr,zs,Hr,RA,ml,IA,new $),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Qr(s,e,t,n,i,r){as.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ks.x=r*as.x-i*as.y,ks.y=i*as.x+r*as.y):ks.copy(as),s.copy(e),s.x+=ks.x,s.y+=ks.y,s.applyMatrix4(Du)}const Wn=new I,gl=new I,Wr=new I,ri=new I,vl=new I,Xr=new I,_l=new I;class Rs{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){gl.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(gl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Wr),o=ri.dot(this.direction),l=-ri.dot(Wr),c=ri.lengthSq(),A=Math.abs(1-a*a);let h,u,d,f;if(A>0)if(h=a*l-o,u=a*o-l,f=r*A,h>=0)if(u>=-f)if(u<=f){const g=1/A;h*=g,u*=g,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-f?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=f?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(gl).addScaledVector(Wr,u),d}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);const n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,A=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),A>=0?(r=(e.min.y-u.y)*A,a=(e.max.y-u.y)*A):(r=(e.max.y-u.y)*A,a=(e.min.y-u.y)*A),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,i,r){vl.subVectors(t,e),Xr.subVectors(n,e),_l.crossVectors(vl,Xr);let a=this.direction.dot(_l),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,e);const l=o*this.direction.dot(Xr.crossVectors(ri,Xr));if(l<0)return null;const c=o*this.direction.dot(vl.cross(ri));if(c<0||l+c>a)return null;const A=-o*ri.dot(_l);return A<0?null:this.at(A/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt extends Kt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const DA=new Ge,bi=new Rs,jr=new wn,LA=new I,Yr=new I,qr=new I,Kr=new I,yl=new I,Zr=new I,BA=new I,Jr=new I;class $e extends mt{constructor(e=new yt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const A=o[l],h=r[l];A!==0&&(yl.fromBufferAttribute(h,e),a?Zr.addScaledVector(yl,A):Zr.addScaledVector(yl.sub(t),A))}t.add(Zr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(jr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(jr,LA)===null||bi.origin.distanceToSquared(LA)>(e.far-e.near)**2))&&(DA.copy(r).invert(),bi.copy(e.ray).applyMatrix4(DA),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,A=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){const p=u[f],m=a[p.materialIndex],y=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,S=b;x<S;x+=3){const T=o.getX(x),R=o.getX(x+1),v=o.getX(x+2);i=$r(this,m,e,n,c,A,h,T,R,v),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const f=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=f,m=g;p<m;p+=3){const y=o.getX(p),b=o.getX(p+1),x=o.getX(p+2);i=$r(this,a,e,n,c,A,h,y,b,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){const p=u[f],m=a[p.materialIndex],y=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,S=b;x<S;x+=3){const T=x,R=x+1,v=x+2;i=$r(this,m,e,n,c,A,h,T,R,v),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const f=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=f,m=g;p<m;p+=3){const y=p,b=p+1,x=p+2;i=$r(this,a,e,n,c,A,h,y,b,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Ff(s,e,t,n,i,r,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Nn,o),l===null)return null;Jr.copy(o),Jr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Jr);return c<t.near||c>t.far?null:{distance:c,point:Jr.clone(),object:s}}function $r(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Yr),s.getVertexPosition(l,qr),s.getVertexPosition(c,Kr);const A=Ff(s,e,t,n,Yr,qr,Kr,BA);if(A){const h=new I;nn.getBarycoord(BA,Yr,qr,Kr,h),i&&(A.uv=nn.getInterpolatedAttribute(i,o,l,c,h,new $)),r&&(A.uv1=nn.getInterpolatedAttribute(r,o,l,c,h,new $)),a&&(A.normal=nn.getInterpolatedAttribute(a,o,l,c,h,new I),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new I,materialIndex:0};nn.getNormal(Yr,qr,Kr,u.normal),A.face=u,A.barycoord=h}return A}const NA=new I,UA=new vt,OA=new vt,kf=new I,FA=new Ge,ea=new I,xl=new wn,kA=new Ge,bl=new Rs;class Mr extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yl,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ea),this.boundingBox.expandByPoint(ea)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ea),this.boundingSphere.expandByPoint(ea)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(i),e.ray.intersectsSphere(xl)!==!1&&(kA.copy(i).invert(),bl.copy(e.ray).applyMatrix4(kA),!(this.boundingBox!==null&&bl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===du?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;UA.fromBufferAttribute(i.attributes.skinIndex,e),OA.fromBufferAttribute(i.attributes.skinWeight,e),NA.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=OA.getComponent(r);if(a!==0){const o=UA.getComponent(r);FA.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(kf.copy(NA).applyMatrix4(FA),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class wr extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Er extends St{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Rt,A=Rt,h,u){super(null,a,o,l,c,A,i,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zA=new Ge,zf=new Ge;class Fo{constructor(e=[],t=[]){this.uuid=cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:zf;zA.multiplyMatrices(o,t[r]),zA.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Fo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Er(t,e,e,rn,sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ce("Skeleton: No bone found with UUID:",r),a=new wr),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class fo extends Ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const os=new Ge,VA=new Ge,ta=[],GA=new Fn,Vf=new Ge,Vs=new $e,Gs=new wn;class po extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fo(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),GA.copy(e.boundingBox).applyMatrix4(os),this.boundingBox.union(GA)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),Gs.copy(e.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),e.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,os),VA.multiplyMatrices(n,os),Vs.matrixWorld=VA,Vs.raycast(e,ta);for(let a=0,o=ta.length;a<o;a++){const l=ta[a];l.instanceId=r,l.object=this,t.push(l)}ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(i*this.count),i,this.count,xr,sn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ml=new I,Gf=new I,Hf=new Xe;class li{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ml.subVectors(n,t).cross(Gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ml),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Hf.getNormalMatrix(e),i=this.coplanarPoint(Ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new wn,Qf=new $(.5,.5),na=new I;class ko{constructor(e=new li,t=new li,n=new li,i=new li,r=new li,a=new li){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],A=r[4],h=r[5],u=r[6],d=r[7],f=r[8],g=r[9],p=r[10],m=r[11],y=r[12],b=r[13],x=r[14],S=r[15];if(i[0].setComponents(c-a,d-A,m-f,S-y).normalize(),i[1].setComponents(c+a,d+A,m+f,S+y).normalize(),i[2].setComponents(c+o,d+h,m+g,S+b).normalize(),i[3].setComponents(c-o,d-h,m-g,S-b).normalize(),n)i[4].setComponents(l,u,p,x).normalize(),i[5].setComponents(c-l,d-u,m-p,S-x).normalize();else if(i[4].setComponents(c-l,d-u,m-p,S-x).normalize(),t===_n)i[5].setComponents(c+l,d+u,m+p,S+x).normalize();else if(t===bs)i[5].setComponents(l,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=Qf.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(na.x=i.normal.x>0?e.max.x:e.min.x,na.y=i.normal.y>0?e.max.y:e.min.y,na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nc extends Kt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const mo=new I,go=new I,HA=new Ge,Hs=new Rs,ia=new wn,wl=new I,QA=new I;class zo extends mt{constructor(e=new yt,t=new Nc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)mo.fromBufferAttribute(t,i-1),go.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=mo.distanceTo(go);e.setAttribute("lineDistance",new et(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;HA.copy(i).invert(),Hs.copy(e.ray).applyMatrix4(HA);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,A=n.index,u=n.attributes.position;if(A!==null){const d=Math.max(0,a.start),f=Math.min(A.count,a.start+a.count);for(let g=d,p=f-1;g<p;g+=c){const m=A.getX(g),y=A.getX(g+1),b=sa(this,e,Hs,l,m,y,g);b&&t.push(b)}if(this.isLineLoop){const g=A.getX(f-1),p=A.getX(d),m=sa(this,e,Hs,l,g,p,f-1);m&&t.push(m)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,p=f-1;g<p;g+=c){const m=sa(this,e,Hs,l,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){const g=sa(this,e,Hs,l,f-1,d,f-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function sa(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(mo.fromBufferAttribute(o,i),go.fromBufferAttribute(o,r),t.distanceSqToSegment(mo,go,wl,QA)>n)return;wl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(wl);if(!(c<e.near||c>e.far))return{distance:c,point:QA.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const WA=new I,XA=new I;class Lu extends zo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)WA.fromBufferAttribute(t,i),XA.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+WA.distanceTo(XA);e.setAttribute("lineDistance",new et(n,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bu extends zo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Uc extends Kt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jA=new Ge,Jl=new Rs,ra=new wn,aa=new I;class Oc extends mt{constructor(e=new yt,t=new Uc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(i),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;jA.copy(i).invert(),Jl.copy(e.ray).applyMatrix4(jA);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let f=u,g=d;f<g;f++){const p=c.getX(f);aa.fromBufferAttribute(h,p),YA(aa,p,l,i,e,t,this)}}else{const u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let f=u,g=d;f<g;f++)aa.fromBufferAttribute(h,f),YA(aa,f,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function YA(s,e,t,n,i,r,a){const o=Jl.distanceSqToPoint(s);if(o<t){const l=new I;Jl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Fc extends St{constructor(e=[],t=fi,n,i,r,a,o,l,c,A){super(e,t,n,i,r,a,o,l,c,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vo extends St{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Es extends St{constructor(e,t,n=Mn,i,r,a,o=Rt,l=Rt,c,A=On,h=1){if(A!==On&&A!==Ai)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,i,r,a,o,l,A,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new No(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Nu extends Es{constructor(e,t=Mn,n=fi,i,r,a=Rt,o=Rt,l,c=On){const A={width:e,height:e,depth:1},h=[A,A,A,A,A,A];super(e,e,t,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class kc extends St{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Is extends yt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],A=[],h=[];let u=0,d=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,r,4),f("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(A,3)),this.setAttribute("uv",new et(h,2));function f(g,p,m,y,b,x,S,T,R,v,w){const B=x/R,P=S/v,N=x/2,k=S/2,H=T/2,F=R+1,V=v+1;let O=0,ie=0;const J=new I;for(let pe=0;pe<V;pe++){const ge=pe*P-k;for(let me=0;me<F;me++){const ke=me*B-N;J[g]=ke*y,J[p]=ge*b,J[m]=H,c.push(J.x,J.y,J.z),J[g]=0,J[p]=0,J[m]=T>0?1:-1,A.push(J.x,J.y,J.z),h.push(me/R),h.push(1-pe/v),O+=1}}for(let pe=0;pe<v;pe++)for(let ge=0;ge<R;ge++){const me=u+ge+F*pe,ke=u+ge+F*(pe+1),at=u+(ge+1)+F*(pe+1),ct=u+(ge+1)+F*pe;l.push(me,ke,ct),l.push(ke,at,ct),ie+=6}o.addGroup(d,ie,w),d+=ie,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class mr extends yt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],A=t/2,h=Math.PI/2*e,u=t,d=2*h+u,f=n*2+r,g=i+1,p=new I,m=new I;for(let y=0;y<=f;y++){let b=0,x=0,S=0,T=0;if(y<=n){const w=y/n,B=w*Math.PI/2;x=-A-e*Math.cos(B),S=e*Math.sin(B),T=-e*Math.cos(B),b=w*h}else if(y<=n+r){const w=(y-n)/r;x=-A+w*t,S=e,T=0,b=h+w*u}else{const w=(y-n-r)/n,B=w*Math.PI/2;x=A+e*Math.sin(B),S=e*Math.cos(B),T=e*Math.sin(B),b=h+u+w*h}const R=Math.max(0,Math.min(1,b/d));let v=0;y===0?v=.5/i:y===f&&(v=-.5/i);for(let w=0;w<=i;w++){const B=w/i,P=B*Math.PI*2,N=Math.sin(P),k=Math.cos(P);m.x=-S*k,m.y=x,m.z=S*N,o.push(m.x,m.y,m.z),p.set(-S*k,T,S*N),p.normalize(),l.push(p.x,p.y,p.z),c.push(B+v,R)}if(y>0){const w=(y-1)*g;for(let B=0;B<i;B++){const P=w+B,N=w+B+1,k=y*g+B,H=y*g+B+1;a.push(P,N,k),a.push(N,H,k)}}}this.setIndex(a),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Go extends yt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new I,A=new $;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const d=n+h/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),A.x=(a[u]/e+1)/2,A.y=(a[u+1]/e+1)/2,l.push(A.x,A.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class In extends yt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const A=[],h=[],u=[],d=[];let f=0;const g=[],p=n/2;let m=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(A),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2));function y(){const x=new I,S=new I;let T=0;const R=(t-e)/n;for(let v=0;v<=r;v++){const w=[],B=v/r,P=B*(t-e)+e;for(let N=0;N<=i;N++){const k=N/i,H=k*l+o,F=Math.sin(H),V=Math.cos(H);S.x=P*F,S.y=-B*n+p,S.z=P*V,h.push(S.x,S.y,S.z),x.set(F,R,V).normalize(),u.push(x.x,x.y,x.z),d.push(k,1-B),w.push(f++)}g.push(w)}for(let v=0;v<i;v++)for(let w=0;w<r;w++){const B=g[w][v],P=g[w+1][v],N=g[w+1][v+1],k=g[w][v+1];(e>0||w!==0)&&(A.push(B,P,k),T+=3),(t>0||w!==r-1)&&(A.push(P,N,k),T+=3)}c.addGroup(m,T,0),m+=T}function b(x){const S=f,T=new $,R=new I;let v=0;const w=x===!0?e:t,B=x===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,p*B,0),u.push(0,B,0),d.push(.5,.5),f++;const P=f;for(let N=0;N<=i;N++){const H=N/i*l+o,F=Math.cos(H),V=Math.sin(H);R.x=w*V,R.y=p*B,R.z=w*F,h.push(R.x,R.y,R.z),u.push(0,B,0),T.x=F*.5+.5,T.y=V*.5*B+.5,d.push(T.x,T.y),f++}for(let N=0;N<i;N++){const k=S+N,H=P+N;x===!0?A.push(H,H+1,k):A.push(H+1,H,k),v+=3}c.addGroup(m,v,x===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Li extends In{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Li(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sr extends yt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),A(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const b=new I,x=new I,S=new I;for(let T=0;T<t.length;T+=3)d(t[T+0],b),d(t[T+1],x),d(t[T+2],S),l(b,x,S,y)}function l(y,b,x,S){const T=S+1,R=[];for(let v=0;v<=T;v++){R[v]=[];const w=y.clone().lerp(x,v/T),B=b.clone().lerp(x,v/T),P=T-v;for(let N=0;N<=P;N++)N===0&&v===T?R[v][N]=w:R[v][N]=w.clone().lerp(B,N/P)}for(let v=0;v<T;v++)for(let w=0;w<2*(T-v)-1;w++){const B=Math.floor(w/2);w%2===0?(u(R[v][B+1]),u(R[v+1][B]),u(R[v][B])):(u(R[v][B+1]),u(R[v+1][B+1]),u(R[v+1][B]))}}function c(y){const b=new I;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(y),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function A(){const y=new I;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const x=p(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;a.push(x,1-S)}f(),h()}function h(){for(let y=0;y<a.length;y+=6){const b=a[y+0],x=a[y+2],S=a[y+4],T=Math.max(b,x,S),R=Math.min(b,x,S);T>.9&&R<.1&&(b<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,b){const x=y*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function f(){const y=new I,b=new I,x=new I,S=new I,T=new $,R=new $,v=new $;for(let w=0,B=0;w<r.length;w+=9,B+=6){y.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),T.set(a[B+0],a[B+1]),R.set(a[B+2],a[B+3]),v.set(a[B+4],a[B+5]),S.copy(y).add(b).add(x).divideScalar(3);const P=p(S);g(T,B+0,y,P),g(R,B+2,b,P),g(v,B+4,x,P)}}function g(y,b,x,S){S<0&&y.x===1&&(a[b]=y.x-1),x.x===0&&x.z===0&&(a[b]=S/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.vertices,e.indices,e.radius,e.detail)}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const A=n[i],u=n[i+1]-A,d=(a-A)/u;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new $:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,i=[],r=[],a=[],o=new I,l=new Ge;for(let d=0;d<=e;d++){const f=d/e;i[d]=this.getTangentAt(f,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const A=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);A<=c&&(c=A,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const f=Math.acos(Ke(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,f))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Ke(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],d*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ho extends En{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new $){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const A=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*A-d*h+this.aX,c=u*h+d*A+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Uu extends Ho{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function zc(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,A,h){let u=(a-r)/c-(o-r)/(c+A)+(o-a)/A,d=(o-a)/A-(l-a)/(A+h)+(l-o)/h;u*=A,d*=A,i(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const oa=new I,El=new zc,Sl=new zc,Tl=new zc;class Ou extends En{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,A;this.closed||o>0?c=i[(o-1)%r]:(oa.subVectors(i[0],i[1]).add(i[0]),c=oa);const h=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?A=i[(o+2)%r]:(oa.subVectors(i[r-1],i[r-2]).add(i[r-1]),A=oa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let f=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(A),d);g<1e-4&&(g=1),f<1e-4&&(f=g),p<1e-4&&(p=g),El.initNonuniformCatmullRom(c.x,h.x,u.x,A.x,f,g,p),Sl.initNonuniformCatmullRom(c.y,h.y,u.y,A.y,f,g,p),Tl.initNonuniformCatmullRom(c.z,h.z,u.z,A.z,f,g,p)}else this.curveType==="catmullrom"&&(El.initCatmullRom(c.x,h.x,u.x,A.x,this.tension),Sl.initCatmullRom(c.y,h.y,u.y,A.y,this.tension),Tl.initCatmullRom(c.z,h.z,u.z,A.z,this.tension));return n.set(El.calc(l),Sl.calc(l),Tl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function qA(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function Wf(s,e){const t=1-s;return t*t*e}function Xf(s,e){return 2*(1-s)*s*e}function jf(s,e){return s*s*e}function ir(s,e,t,n){return Wf(s,e)+Xf(s,t)+jf(s,n)}function Yf(s,e){const t=1-s;return t*t*t*e}function qf(s,e){const t=1-s;return 3*t*t*s*e}function Kf(s,e){return 3*(1-s)*s*s*e}function Zf(s,e){return s*s*s*e}function sr(s,e,t,n,i){return Yf(s,e)+qf(s,t)+Kf(s,n)+Zf(s,i)}class Vc extends En{constructor(e=new $,t=new $,n=new $,i=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new $){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(e,i.x,r.x,a.x,o.x),sr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fu extends En{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(e,i.x,r.x,a.x,o.x),sr(e,i.y,r.y,a.y,o.y),sr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gc extends En{constructor(e=new $,t=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ku extends En{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hc extends En{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ir(e,i.x,r.x,a.x),ir(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zu extends En{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ir(e,i.x,r.x,a.x),ir(e,i.y,r.y,a.y),ir(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qc extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new $){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],A=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(qA(o,l.x,c.x,A.x,h.x),qA(o,l.y,c.y,A.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new $().fromArray(i))}return this}}var $l=Object.freeze({__proto__:null,ArcCurve:Uu,CatmullRomCurve3:Ou,CubicBezierCurve:Vc,CubicBezierCurve3:Fu,EllipseCurve:Ho,LineCurve:Gc,LineCurve3:ku,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:zu,SplineCurve:Qc});class Vu extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const A=l[c];n&&n.equals(A)||(t.push(A),n=A)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new $l[i.type]().fromJSON(i))}return this}}class ec extends Vu{constructor(e){super(),this.type="Path",this.currentPoint=new $,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Gc(this.currentPoint.clone(),new $(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Hc(this.currentPoint.clone(),new $(e,t),new $(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new Vc(this.currentPoint.clone(),new $(e,t),new $(n,i),new $(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Qc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){const c=this.currentPoint.x,A=this.currentPoint.y;return this.absellipse(e+c,t+A,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){const c=new Ho(e,t,n,i,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const A=c.getPoint(1);return this.currentPoint.copy(A),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Tr extends ec{constructor(e){super(e),this.uuid=cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new ec().fromJSON(i))}return this}}function Jf(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Gu(s,0,i,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ip(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let A=o,h=l;for(let u=t;u<i;u+=t){const d=s[u],f=s[u+1];d<o&&(o=d),f<l&&(l=f),d>A&&(A=d),f>h&&(h=f)}c=Math.max(A-o,h-l),c=c!==0?32767/c:0}return gr(r,a,t,o,l,c,0),a}function Gu(s,e,t,n,i){let r;if(i===fp(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=KA(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=KA(a/n|0,s[a],s[a+1],r);return r&&Ss(r,r.next)&&(_r(r),r=r.next),r}function Oi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ss(t,t.next)||xt(t.prev,t,t.next)===0)){if(_r(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gr(s,e,t,n,i,r,a){if(!s)return;!a&&r&&lp(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?ep(s,n,i,r):$f(s)){e.push(l.i,s.i,c.i),_r(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=tp(Oi(s),e),gr(s,e,t,n,i,r,2)):a===2&&np(s,e,t,n,i,r):gr(Oi(s),e,t,n,i,r,1);break}}}function $f(s){const e=s.prev,t=s,n=s.next;if(xt(e,t,n)>=0)return!1;const i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,A=Math.min(i,r,a),h=Math.min(o,l,c),u=Math.max(i,r,a),d=Math.max(o,l,c);let f=n.next;for(;f!==e;){if(f.x>=A&&f.x<=u&&f.y>=h&&f.y<=d&&js(i,o,r,l,a,c,f.x,f.y)&&xt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function ep(s,e,t,n){const i=s.prev,r=s,a=s.next;if(xt(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,A=i.y,h=r.y,u=a.y,d=Math.min(o,l,c),f=Math.min(A,h,u),g=Math.max(o,l,c),p=Math.max(A,h,u),m=tc(d,f,e,t,n),y=tc(g,p,e,t,n);let b=s.prevZ,x=s.nextZ;for(;b&&b.z>=m&&x&&x.z<=y;){if(b.x>=d&&b.x<=g&&b.y>=f&&b.y<=p&&b!==i&&b!==a&&js(o,A,l,h,c,u,b.x,b.y)&&xt(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=d&&x.x<=g&&x.y>=f&&x.y<=p&&x!==i&&x!==a&&js(o,A,l,h,c,u,x.x,x.y)&&xt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=g&&b.y>=f&&b.y<=p&&b!==i&&b!==a&&js(o,A,l,h,c,u,b.x,b.y)&&xt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=g&&x.y>=f&&x.y<=p&&x!==i&&x!==a&&js(o,A,l,h,c,u,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function tp(s,e){let t=s;do{const n=t.prev,i=t.next.next;!Ss(n,i)&&Qu(n,t,t.next,i)&&vr(n,i)&&vr(i,n)&&(e.push(n.i,t.i,i.i),_r(t),_r(t.next),t=s=i),t=t.next}while(t!==s);return Oi(t)}function np(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hp(a,o)){let l=Wu(a,o);a=Oi(a,a.next),l=Oi(l,l.next),gr(a,e,t,n,i,r,0),gr(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function ip(s,e,t,n){const i=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Gu(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ap(c))}i.sort(sp);for(let r=0;r<i.length;r++)t=rp(i[r],t);return t}function sp(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function rp(s,e){const t=ap(s,e);if(!t)return e;const n=Wu(t,s);return Oi(n,n.next),Oi(t,t.next)}function ap(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,a;if(Ss(s,t))return t;do{if(Ss(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let A=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Hu(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){const h=Math.abs(i-t.y)/(n-t.x);vr(t,s)&&(h<A||h===A&&(t.x>a.x||t.x===a.x&&op(a,t)))&&(a=t,A=h)}t=t.next}while(t!==o);return a}function op(s,e){return xt(s.prev,s,e.prev)<0&&xt(e.next,s,s.next)<0}function lp(s,e,t,n){let i=s;do i.z===0&&(i.z=tc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,cp(i)}function cp(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function tc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Ap(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Hu(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function js(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Hu(s,e,t,n,i,r,a,o)}function hp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!up(s,e)&&(vr(s,e)&&vr(e,s)&&dp(s,e)&&(xt(s.prev,s,e.prev)||xt(s,e.prev,e))||Ss(s,e)&&xt(s.prev,s,s.next)>0&&xt(e.prev,e,e.next)>0)}function xt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ss(s,e){return s.x===e.x&&s.y===e.y}function Qu(s,e,t,n){const i=ca(xt(s,e,t)),r=ca(xt(s,e,n)),a=ca(xt(t,n,s)),o=ca(xt(t,n,e));return!!(i!==r&&a!==o||i===0&&la(s,t,e)||r===0&&la(s,n,e)||a===0&&la(t,s,n)||o===0&&la(t,e,n))}function la(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ca(s){return s>0?1:s<0?-1:0}function up(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Qu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function vr(s,e){return xt(s.prev,s,s.next)<0?xt(s,e,s.next)>=0&&xt(s,s.prev,e)>=0:xt(s,e,s.prev)<0||xt(s,s.next,e)<0}function dp(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Wu(s,e){const t=nc(s.i,s.x,s.y),n=nc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function KA(s,e,t,n){const i=nc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _r(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function nc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fp(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class pp{static triangulate(e,t,n=2){return Jf(e,t,n)}}class Dn{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Dn.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];ZA(e),JA(n,e);let a=e.length;t.forEach(ZA);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,JA(n,t[l]);const o=pp.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function ZA(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function JA(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Qo extends yt{constructor(e=new Tr([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new et(i,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,A=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:mp;let b,x=!1,S,T,R,v;if(m){b=m.getSpacedPoints(A),x=!0,u=!1;const K=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(A,K),T=new I,R=new I,v=new I}u||(p=0,d=0,f=0,g=0);const w=o.extractPoints(c);let B=w.shape;const P=w.holes;if(!Dn.isClockWise(B)){B=B.reverse();for(let K=0,te=P.length;K<te;K++){const Z=P[K];Dn.isClockWise(Z)&&(P[K]=Z.reverse())}}function k(K){const Z=10000000000000001e-36;let ue=K[0];for(let C=1;C<=K.length;C++){const Be=C%K.length,ve=K[Be],Oe=ve.x-ue.x,le=ve.y-ue.y,E=Oe*Oe+le*le,_=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(ue.x),Math.abs(ue.y)),L=Z*_*_;if(E<=L){K.splice(Be,1),C--;continue}ue=ve}}k(B),P.forEach(k);const H=P.length,F=B;for(let K=0;K<H;K++){const te=P[K];B=B.concat(te)}function V(K,te,Z){return te||Ne("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(te,Z)}const O=B.length;function ie(K,te,Z){let ue,C,Be;const ve=K.x-te.x,Oe=K.y-te.y,le=Z.x-K.x,E=Z.y-K.y,_=ve*ve+Oe*Oe,L=ve*E-Oe*le;if(Math.abs(L)>Number.EPSILON){const W=Math.sqrt(_),q=Math.sqrt(le*le+E*E),X=te.x-Oe/W,be=te.y+ve/W,ce=Z.x-E/q,Re=Z.y+le/q,Fe=((ce-X)*E-(Re-be)*le)/(ve*E-Oe*le);ue=X+ve*Fe-K.x,C=be+Oe*Fe-K.y;const ee=ue*ue+C*C;if(ee<=2)return new $(ue,C);Be=Math.sqrt(ee/2)}else{let W=!1;ve>Number.EPSILON?le>Number.EPSILON&&(W=!0):ve<-Number.EPSILON?le<-Number.EPSILON&&(W=!0):Math.sign(Oe)===Math.sign(E)&&(W=!0),W?(ue=-Oe,C=ve,Be=Math.sqrt(_)):(ue=ve,C=Oe,Be=Math.sqrt(_/2))}return new $(ue/Be,C/Be)}const J=[];for(let K=0,te=F.length,Z=te-1,ue=K+1;K<te;K++,Z++,ue++)Z===te&&(Z=0),ue===te&&(ue=0),J[K]=ie(F[K],F[Z],F[ue]);const pe=[];let ge,me=J.concat();for(let K=0,te=H;K<te;K++){const Z=P[K];ge=[];for(let ue=0,C=Z.length,Be=C-1,ve=ue+1;ue<C;ue++,Be++,ve++)Be===C&&(Be=0),ve===C&&(ve=0),ge[ue]=ie(Z[ue],Z[Be],Z[ve]);pe.push(ge),me=me.concat(ge)}let ke;if(p===0)ke=Dn.triangulateShape(F,P);else{const K=[],te=[];for(let Z=0;Z<p;Z++){const ue=Z/p,C=d*Math.cos(ue*Math.PI/2),Be=f*Math.sin(ue*Math.PI/2)+g;for(let ve=0,Oe=F.length;ve<Oe;ve++){const le=V(F[ve],J[ve],Be);Ue(le.x,le.y,-C),ue===0&&K.push(le)}for(let ve=0,Oe=H;ve<Oe;ve++){const le=P[ve];ge=pe[ve];const E=[];for(let _=0,L=le.length;_<L;_++){const W=V(le[_],ge[_],Be);Ue(W.x,W.y,-C),ue===0&&E.push(W)}ue===0&&te.push(E)}}ke=Dn.triangulateShape(K,te)}const at=ke.length,ct=f+g;for(let K=0;K<O;K++){const te=u?V(B[K],me[K],ct):B[K];x?(R.copy(S.normals[0]).multiplyScalar(te.x),T.copy(S.binormals[0]).multiplyScalar(te.y),v.copy(b[0]).add(R).add(T),Ue(v.x,v.y,v.z)):Ue(te.x,te.y,0)}for(let K=1;K<=A;K++)for(let te=0;te<O;te++){const Z=u?V(B[te],me[te],ct):B[te];x?(R.copy(S.normals[K]).multiplyScalar(Z.x),T.copy(S.binormals[K]).multiplyScalar(Z.y),v.copy(b[K]).add(R).add(T),Ue(v.x,v.y,v.z)):Ue(Z.x,Z.y,h/A*K)}for(let K=p-1;K>=0;K--){const te=K/p,Z=d*Math.cos(te*Math.PI/2),ue=f*Math.sin(te*Math.PI/2)+g;for(let C=0,Be=F.length;C<Be;C++){const ve=V(F[C],J[C],ue);Ue(ve.x,ve.y,h+Z)}for(let C=0,Be=P.length;C<Be;C++){const ve=P[C];ge=pe[C];for(let Oe=0,le=ve.length;Oe<le;Oe++){const E=V(ve[Oe],ge[Oe],ue);x?Ue(E.x,E.y+b[A-1].y,b[A-1].x+Z):Ue(E.x,E.y,h+Z)}}}Y(),ae();function Y(){const K=i.length/3;if(u){let te=0,Z=O*te;for(let ue=0;ue<at;ue++){const C=ke[ue];Le(C[2]+Z,C[1]+Z,C[0]+Z)}te=A+p*2,Z=O*te;for(let ue=0;ue<at;ue++){const C=ke[ue];Le(C[0]+Z,C[1]+Z,C[2]+Z)}}else{for(let te=0;te<at;te++){const Z=ke[te];Le(Z[2],Z[1],Z[0])}for(let te=0;te<at;te++){const Z=ke[te];Le(Z[0]+O*A,Z[1]+O*A,Z[2]+O*A)}}n.addGroup(K,i.length/3-K,0)}function ae(){const K=i.length/3;let te=0;oe(F,te),te+=F.length;for(let Z=0,ue=P.length;Z<ue;Z++){const C=P[Z];oe(C,te),te+=C.length}n.addGroup(K,i.length/3-K,1)}function oe(K,te){let Z=K.length;for(;--Z>=0;){const ue=Z;let C=Z-1;C<0&&(C=K.length-1);for(let Be=0,ve=A+p*2;Be<ve;Be++){const Oe=O*Be,le=O*(Be+1),E=te+ue+Oe,_=te+C+Oe,L=te+C+le,W=te+ue+le;ze(E,_,L,W)}}}function Ue(K,te,Z){l.push(K),l.push(te),l.push(Z)}function Le(K,te,Z){At(K),At(te),At(Z);const ue=i.length/3,C=y.generateTopUV(n,i,ue-3,ue-2,ue-1);He(C[0]),He(C[1]),He(C[2])}function ze(K,te,Z,ue){At(K),At(te),At(ue),At(te),At(Z),At(ue);const C=i.length/3,Be=y.generateSideWallUV(n,i,C-6,C-3,C-2,C-1);He(Be[0]),He(Be[1]),He(Be[3]),He(Be[1]),He(Be[2]),He(Be[3])}function At(K){i.push(l[K*3+0]),i.push(l[K*3+1]),i.push(l[K*3+2])}function He(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new $l[i.type]().fromJSON(i)),new Qo(n,e.options)}}const mp={generateTopUV:function(s,e,t,n,i){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],A=e[i*3+1];return[new $(r,a),new $(o,l),new $(c,A)]},generateSideWallUV:function(s,e,t,n,i,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],A=e[n*3+1],h=e[n*3+2],u=e[i*3],d=e[i*3+1],f=e[i*3+2],g=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-A)<Math.abs(a-c)?[new $(a,1-l),new $(c,1-h),new $(u,1-f),new $(g,1-m)]:[new $(o,1-l),new $(A,1-h),new $(d,1-f),new $(p,1-m)]}};function gp(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Wo extends Sr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wo(e.radius,e.detail)}}class Xo extends Sr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xo(e.radius,e.detail)}}class gi extends yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,A=l+1,h=e/o,u=t/l,d=[],f=[],g=[],p=[];for(let m=0;m<A;m++){const y=m*u-a;for(let b=0;b<c;b++){const x=b*h-r;f.push(x,-y,0),g.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const b=y+c*m,x=y+c*(m+1),S=y+1+c*(m+1),T=y+1+c*m;d.push(b,x,T),d.push(x,S,T)}this.setIndex(d),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(g,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.width,e.height,e.widthSegments,e.heightSegments)}}class jo extends yt{constructor(e=new Tr([new $(0,.5),new $(-.5,-.5),new $(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let A=0;A<e.length;A++)c(e[A]),this.addGroup(o,l,A),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new et(i,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(a,2));function c(A){const h=i.length/3,u=A.extractPoints(t);let d=u.shape;const f=u.holes;Dn.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=f.length;p<m;p++){const y=f[p];Dn.isClockWise(y)===!0&&(f[p]=y.reverse())}const g=Dn.triangulateShape(d,f);for(let p=0,m=f.length;p<m;p++){const y=f[p];d=d.concat(y)}for(let p=0,m=d.length;p<m;p++){const y=d[p];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let p=0,m=g.length;p<m;p++){const y=g[p],b=y[0]+h,x=y[1]+h,S=y[2]+h;n.push(b,x,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return vp(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const a=t[e.shapes[i]];n.push(a)}return new jo(n,e.curveSegments)}}function vp(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class qn extends yt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const A=[],h=new I,u=new I,d=[],f=[],g=[],p=[];for(let m=0;m<=n;m++){const y=[],b=m/n;let x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const T=S/t;h.x=-e*Math.cos(i+T*r)*Math.sin(a+b*o),h.y=e*Math.cos(a+b*o),h.z=e*Math.sin(i+T*r)*Math.sin(a+b*o),f.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),p.push(T+x,1-b),y.push(c++)}A.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){const b=A[m][y+1],x=A[m][y],S=A[m+1][y],T=A[m+1][y+1];(m!==0||a>0)&&d.push(b,x,T),(m!==n-1||l<Math.PI)&&d.push(x,S,T)}this.setIndex(d),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(g,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cr extends yt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],A=[],h=[],u=new I,d=new I,f=new I;for(let g=0;g<=n;g++){const p=a+g/n*o;for(let m=0;m<=i;m++){const y=m/i*r;d.x=(e+t*Math.cos(p))*Math.cos(y),d.y=(e+t*Math.cos(p))*Math.sin(y),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(d,u).normalize(),A.push(f.x,f.y,f.z),h.push(m/i),h.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=i;p++){const m=(i+1)*g+p-1,y=(i+1)*(g-1)+p-1,b=(i+1)*(g-1)+p,x=(i+1)*g+p;l.push(m,y,x),l.push(y,b,x)}this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(A,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Ts(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Xt(s){const e={};for(let t=0;t<s.length;t++){const n=Ts(s[t]);for(const i in n)e[i]=n[i]}return e}function _p(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Xu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const ju={clone:Ts,merge:Xt};var yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jt extends Kt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=_p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Yu extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jn extends Kt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=br,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sn extends Jn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class qu extends Kt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new De(16777215),this.specular=new De(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=br,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ci extends Kt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new De(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=br,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Ku extends Kt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zu extends Kt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Aa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function bp(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function $A(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Ju(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class Vi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class $u extends Vi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ri,endingEnd:Ri}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ii:r=e,o=2*t-n;break;case hr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ii:a=e,l=2*n-t;break;case hr:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,A=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*A,this._offsetNext=a*A}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,A=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),g=f*f,p=g*f,m=-u*p+2*u*g-u*f,y=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*f+1,b=(-1-d)*p+(1.5+d)*g+.5*f,x=d*p-d*g;for(let S=0;S!==o;++S)r[S]=m*a[A+S]+y*a[c+S]+b*a[l+S]+x*a[h+S];return r}}class Wc extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,A=(n-t)/(i-t),h=1-A;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*A;return r}}class ed extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class td extends Vi{interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,A=this.settings||this.DefaultSettings_,h=A.inTangents,u=A.outTangents;if(!h||!u){const g=(n-t)/(i-t),p=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*p+a[l+m]*g;return r}const d=o*2,f=e-1;for(let g=0;g!==o;++g){const p=a[c+g],m=a[l+g],y=f*d+g*2,b=u[y],x=u[y+1],S=e*d+g*2,T=h[S],R=h[S+1];let v=(n-t)/(i-t),w,B,P,N,k;for(let H=0;H<8;H++){w=v*v,B=w*v,P=1-v,N=P*P,k=N*P;const V=k*t+3*N*v*b+3*P*w*T+B*i-n;if(Math.abs(V)<1e-10)break;const O=3*N*(b-t)+6*P*v*(T-b)+3*w*(i-T);if(Math.abs(O)<1e-10)break;v=v-V/O,v=Math.max(0,Math.min(1,v))}r[g]=k*p+3*N*v*x+3*P*w*R+B*m}return r}}class An{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new td(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case xs:t=this.InterpolantFactoryMethodLinear;break;case ga:t=this.InterpolantFactoryMethodSmooth;break;case ql:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return xs;case this.InterpolantFactoryMethodSmooth:return ga;case this.InterpolantFactoryMethodBezier:return ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ne("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&rf(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ga,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],A=e[o+1];if(c!==A&&(o!==1||c!==e[0]))if(i)l=!0;else{const h=o*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){const g=t[h+f];if(g!==t[u+f]||g!==t[d+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=xs;class Gi extends An{constructor(e,t,n){super(e,t,n)}}Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=ys;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;class Xc extends An{constructor(e,t,n,i){super(e,t,n,i)}}Xc.prototype.ValueTypeName="color";class Fi extends An{constructor(e,t,n,i){super(e,t,n,i)}}Fi.prototype.ValueTypeName="number";class nd extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let A=c+o;c!==A;c+=4)Ht.slerpFlat(r,0,a,c-o,a,c,l);return r}}class ki extends An{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new nd(this.times,this.values,this.getValueSize(),e)}}ki.prototype.ValueTypeName="quaternion";ki.prototype.InterpolantFactoryMethodSmooth=void 0;class Hi extends An{constructor(e,t,n){super(e,t,n)}}Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=ys;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;class zi extends An{constructor(e,t,n,i){super(e,t,n,i)}}zi.prototype.ValueTypeName="vector";class vo{constructor(e="",t=-1,n=[],i=Do){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(wp(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(An.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const A=bp(l);l=$A(l,1,A),c=$A(c,1,A),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Fi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],A=c.name.match(r);if(A&&A.length>1){const h=A[1];let u=i[h];u||(i[h]=u=[]),u.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(Ce("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ne("AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,d,f,g){if(d.length!==0){const p=[],m=[];Ju(d,p,m,f),p.length!==0&&g.push(new h(u,p,m))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const u=c[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const d={};let f;for(f=0;f<u.length;f++)if(u[f].morphTargets)for(let g=0;g<u[f].morphTargets.length;g++)d[u[f].morphTargets[g]]=-1;for(const g in d){const p=[],m=[];for(let y=0;y!==u[f].morphTargets.length;++y){const b=u[f];p.push(b.time),m.push(b.morphTarget===g?1:0)}i.push(new Fi(".morphTargetInfluence["+g+"]",p,m))}l=d.length*a}else{const d=".bones["+t[h].name+"]";n(zi,d+".position",u,"pos",i),n(ki,d+".quaternion",u,"rot",i),n(zi,d+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Mp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return zi;case"color":return Xc;case"quaternion":return ki;case"bool":case"boolean":return Gi;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function wp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Mp(s.type);if(s.times===void 0){const t=[],n=[];Ju(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Ln={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(eh(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!eh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function eh(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class id{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(A){o++,r===!1&&i.onStart!==void 0&&i.onStart(A,a,o),r=!0},this.itemEnd=function(A){a++,i.onProgress!==void 0&&i.onProgress(A,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(A){i.onError!==void 0&&i.onError(A)},this.resolveURL=function(A){return l?l(A):A},this.setURLModifier=function(A){return l=A,this},this.addHandler=function(A,h){return c.push(A,h),this},this.removeHandler=function(A){const h=c.indexOf(A);return h!==-1&&c.splice(h,2),this},this.getHandler=function(A){for(let h=0,u=c.length;h<u;h+=2){const d=c[h],f=c[h+1];if(d.global&&(d.lastIndex=0),d.test(A))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const sd=new id;class Qi{constructor(e){this.manager=e!==void 0?e:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xn={};class Ep extends Error{constructor(e,t){super(e),this.response=t}}class jc extends Qi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ln.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Xn[e]!==void 0){Xn[e].push({onLoad:t,onProgress:n,onError:i});return}Xn[e]=[],Xn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const A=Xn[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,f=d!==0;let g=0;const p=new ReadableStream({start(m){y();function y(){h.read().then(({done:b,value:x})=>{if(b)m.close();else{g+=x.byteLength;const S=new ProgressEvent("progress",{lengthComputable:f,loaded:g,total:d});for(let T=0,R=A.length;T<R;T++){const v=A[T];v.onProgress&&v.onProgress(S)}m.enqueue(x),y()}},b=>{m.error(b)})}}});return new Response(p)}else throw new Ep(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(A=>new DOMParser().parseFromString(A,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(f=>d.decode(f))}}}).then(c=>{Ln.add(`file:${e}`,c);const A=Xn[e];delete Xn[e];for(let h=0,u=A.length;h<u;h++){const d=A[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const A=Xn[e];if(A===void 0)throw this.manager.itemError(e),c;delete Xn[e];for(let h=0,u=A.length;h<u;h++){const d=A[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ls=new WeakMap;class rd extends Qi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ln.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=ls.get(a);h===void 0&&(h=[],ls.set(a,h)),h.push({onLoad:t,onError:i})}return a}const o=dr("img");function l(){A(),t&&t(this);const h=ls.get(this)||[];for(let u=0;u<h.length;u++){const d=h[u];d.onLoad&&d.onLoad(this)}ls.delete(this),r.manager.itemEnd(e)}function c(h){A(),i&&i(h),Ln.remove(`image:${e}`);const u=ls.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onError&&f.onError(h)}ls.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function A(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ln.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class ad extends Qi{constructor(e){super(e)}load(e,t,n,i){const r=new St,a=new rd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Pr extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class od extends Pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Cl=new Ge,th=new I,nh=new I;class Yc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $(512,512),this.mapType=qt,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;th.setFromMatrixPosition(e.matrixWorld),t.position.copy(th),nh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nh),t.updateMatrixWorld(),Cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===bs||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ha=new I,ua=new Ht,Cn=new I;class qc extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ha,ua,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Cn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(ha,ua,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ai=new I,ih=new $,sh=new $;class Vt extends qc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,ih,sh),t.subVectors(sh,ih)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(tr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Sp extends Yc{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ms*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ld extends Pr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Sp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Tp extends Yc{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}}class Kc extends Pr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Rr extends qc{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=A*this.view.offsetY,l=o-A*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Cp extends Yc{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rr extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Cp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ms{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Pl=new WeakMap;class cd extends Qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ln.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Pl.has(a)===!0)i&&i(Pl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ln.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Pl.set(l,c),Ln.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ln.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const cs=-90,As=1;class Ad extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Vt(cs,As,e,t);i.layers=this.layers,this.add(i);const r=new Vt(cs,As,e,t);r.layers=this.layers,this.add(r);const a=new Vt(cs,As,e,t);a.layers=this.layers,this.add(a);const o=new Vt(cs,As,e,t);o.layers=this.layers,this.add(o);const l=new Vt(cs,As,e,t);l.layers=this.layers,this.add(l);const c=new Vt(cs,As,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,A]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(h,u,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class hd extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class ud{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Ht.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const a=this._workIndex*r;Ht.multiplyQuaternionsFlat(e,a,e,t,e,n),Ht.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){const a=1-i;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*i}}}const Zc="\\[\\]\\.:\\/",Pp=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",Rp="[^"+Zc.replace("\\.","")+"]",Ip=/((?:WC+[\/:])*)/.source.replace("WC",Jc),Dp=/(WCOD+)?/.source.replace("WCOD",Rp),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),Bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Np=new RegExp("^"+Ip+Dp+Lp+Bp+"$"),Up=["material","materials","bones","map"];class Op{constructor(e,t,n){const i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new it.Composite(e,t,n):new it(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pp,"")}static parseTrackName(e){const t=Np.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=it.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let A=0;A<e.length;A++)if(e[A].name===c){c=A;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=Op;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class dd{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Ri,endingEnd:Ri};for(let c=0;c!==a;++c){const A=r[c].createInterpolant(null);o[c]=A,A.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Cc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case pu:for(let A=0,h=l.length;A!==h;++A)l[A].evaluate(a),c[A].accumulateAdditive(o);break;case Do:default:for(let A=0,h=l.length;A!==h;++A)l[A].evaluate(a),c[A].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const a=n===fu;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Tc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Ii,i.endingEnd=Ii):(e?i.endingStart=this.zeroSlopeAtStart?Ii:Ri:i.endingStart=hr,t?i.endingEnd=this.zeroSlopeAtEnd?Ii:Ri:i.endingEnd=hr)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const Fp=new Float32Array(1);class fd extends mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let A=c[l];A===void 0&&(A={},c[l]=A);for(let h=0;h!==r;++h){const u=i[h],d=u.name;let f=A[d];if(f!==void 0)++f.referenceCount,a[h]=f;else{if(f=a[h],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,d));continue}const g=t&&t._propertyBindings[h].binding.parsedPath;f=new ud(it.create(n,d,g),u.ValueTypeName,u.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,d),a[h]=f}o[h].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],A=e._byClipCacheIndex;c._byClipCacheIndex=A,l[A]=c,l.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete h[u],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Wc(new Float32Array(2),new Float32Array(2),1,Fp),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let a=typeof e=="string"?vo.findByName(i,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Do),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const A=new dd(this,a,t,n);return this._bindAction(A,c),this._addInactiveAction(A,o,r),A}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?vo.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const A=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=A,t[A]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const rh=new Ge;class pd{constructor(e,t,n=0,i=1/0){this.ray=new Rs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ne("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rh),this}intersectObject(e,t=!0,n=[]){return ic(e,this,n,t),n.sort(ah),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ic(e[i],this,n,t);return n.sort(ah),n}}function ah(s,e){return s.distance-e.distance}function ic(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)ic(r[a],e,t,!0)}}const oh=new $;class md{constructor(e=new $(1/0,1/0),t=new $(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=oh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}function lh(s,e,t,n){const i=kp(n);switch(t){case Ec:return s*e;case xr:return s*e/i.components*i.byteLength;case Po:return s*e/i.components*i.byteLength;case Ui:return s*e*2/i.components*i.byteLength;case Ro:return s*e*2/i.components*i.byteLength;case Sc:return s*e*3/i.components*i.byteLength;case rn:return s*e*4/i.components*i.byteLength;case Io:return s*e*4/i.components*i.byteLength;case Zs:case Js:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $s:case er:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Da:case Ba:return Math.max(s,16)*Math.max(e,8)/4;case Ia:case La:return Math.max(s,8)*Math.max(e,8)/2;case Na:case Ua:case Fa:case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Oa:case za:case Va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case $a:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case eo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case to:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case no:case io:case so:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ro:case ao:return Math.ceil(s/4)*Math.ceil(e/4)*8;case oo:case lo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kp(s){switch(s){case qt:case xc:return{byteLength:1,components:1};case vs:case bc:case Un:return{byteLength:2,components:1};case To:case Co:return{byteLength:2,components:4};case Mn:case So:case sn:return{byteLength:4,components:1};case Mc:case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mo}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mo);function gd(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function zp(s){const e=new WeakMap;function t(o,l){const c=o.array,A=o.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,A),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const A=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,A);else{h.sort((d,f)=>d.start-f.start);let u=0;for(let d=1;d<h.length;d++){const f=h[u],g=h[d];g.start<=f.start+f.count+1?f.count=Math.max(f.count,g.start+g.count-f.start):(++u,h[u]=g)}h.length=u+1;for(let d=0,f=h.length;d<f;d++){const g=h[d];s.bufferSubData(c,g.start*A.BYTES_PER_ELEMENT,A,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const A=e.get(o);(!A||A.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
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
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Am=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,hm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,um=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Lm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,km=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,zm=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Eg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;const zg=`varying vec2 vUv;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
void main () {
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,$g=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,s0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,A0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,u0=`#define TOON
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
}`,d0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,_0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Vp,alphahash_pars_fragment:Gp,alphamap_fragment:Hp,alphamap_pars_fragment:Qp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:jp,aomap_pars_fragment:Yp,batching_pars_vertex:qp,batching_vertex:Kp,begin_vertex:Zp,beginnormal_vertex:Jp,bsdfs:$p,iridescence_fragment:em,bumpmap_pars_fragment:tm,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:am,color_pars_fragment:om,color_pars_vertex:lm,color_vertex:cm,common:Am,cube_uv_reflection_fragment:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:dm,displacementmap_vertex:fm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:vm,envmap_fragment:_m,envmap_common_pars_fragment:ym,envmap_pars_fragment:xm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Lm,envmap_vertex:Mm,fog_vertex:wm,fog_pars_vertex:Em,fog_fragment:Sm,fog_pars_fragment:Tm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:Im,lights_pars_begin:Dm,lights_toon_fragment:Bm,lights_toon_pars_fragment:Nm,lights_phong_fragment:Um,lights_phong_pars_fragment:Om,lights_physical_fragment:Fm,lights_physical_pars_fragment:km,lights_fragment_begin:zm,lights_fragment_maps:Vm,lights_fragment_end:Gm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:Xm,map_fragment:jm,map_pars_fragment:Ym,map_particle_fragment:qm,map_particle_pars_fragment:Km,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:Jm,morphinstance_vertex:$m,morphcolor_vertex:eg,morphnormal_vertex:tg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:ag,normal_pars_vertex:og,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:dg,opaque_fragment:fg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:vg,dithering_pars_fragment:_g,roughnessmap_fragment:yg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Mg,shadowmap_vertex:wg,shadowmask_pars_fragment:Eg,skinbase_vertex:Sg,skinning_pars_vertex:Tg,skinning_vertex:Cg,skinnormal_vertex:Pg,specularmap_fragment:Rg,specularmap_pars_fragment:Ig,tonemapping_fragment:Dg,tonemapping_pars_fragment:Lg,transmission_fragment:Bg,transmission_pars_fragment:Ng,uv_pars_fragment:Ug,uv_pars_vertex:Og,uv_vertex:Fg,worldpos_vertex:kg,background_vert:zg,background_frag:Vg,backgroundCube_vert:Gg,backgroundCube_frag:Hg,cube_vert:Qg,cube_frag:Wg,depth_vert:Xg,depth_frag:jg,distance_vert:Yg,distance_frag:qg,equirect_vert:Kg,equirect_frag:Zg,linedashed_vert:Jg,linedashed_frag:$g,meshbasic_vert:e0,meshbasic_frag:t0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:a0,meshnormal_frag:o0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:A0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:d0,points_vert:f0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:v0,sprite_frag:_0},he={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},pn={basic:{uniforms:Xt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Xt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Xt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Xt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Xt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new De(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Xt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Xt([he.points,he.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Xt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Xt([he.common,he.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Xt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Xt([he.sprite,he.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Xt([he.common,he.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Xt([he.lights,he.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};pn.physical={uniforms:Xt([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const da={r:0,b:0,g:0},wi=new an,y0=new Ge;function x0(s,e,t,n,i,r){const a=new De(0);let o=i===!0?0:1,l,c,A=null,h=0,u=null;function d(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){const x=y.backgroundBlurriness>0;b=e.get(b,x)}return b}function f(y){let b=!1;const x=d(y);x===null?p(a,o):x&&x.isColor&&(p(x,1),b=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,b){const x=d(b);x&&(x.isCubeTexture||x.mapping===yr)?(c===void 0&&(c=new $e(new Is(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Ts(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),wi.copy(b.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(y0.makeRotationFromEuler(wi)),c.material.toneMapped=Je.getTransfer(x.colorSpace)!==rt,(A!==x||h!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,A=x,h=x.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new $e(new gi(2,2),new jt({name:"BackgroundMaterial",uniforms:Ts(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Je.getTransfer(x.colorSpace)!==rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(A!==x||h!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,A=x,h=x.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(da,Xu(s)),t.buffers.color.setClear(da.r,da.g,da.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:f,addToRenderList:g,dispose:m}}function b0(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(P,N,k,H,F){let V=!1;const O=h(P,H,k,N);r!==O&&(r=O,c(r.object)),V=d(P,H,k,F),V&&f(P,H,k,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(P,N,k,H),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function A(P){return s.deleteVertexArray(P)}function h(P,N,k,H){const F=H.wireframe===!0;let V=n[N.id];V===void 0&&(V={},n[N.id]=V);const O=P.isInstancedMesh===!0?P.id:0;let ie=V[O];ie===void 0&&(ie={},V[O]=ie);let J=ie[k.id];J===void 0&&(J={},ie[k.id]=J);let pe=J[F];return pe===void 0&&(pe=u(l()),J[F]=pe),pe}function u(P){const N=[],k=[],H=[];for(let F=0;F<t;F++)N[F]=0,k[F]=0,H[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:H,object:P,attributes:{},index:null}}function d(P,N,k,H){const F=r.attributes,V=N.attributes;let O=0;const ie=k.getAttributes();for(const J in ie)if(ie[J].location>=0){const ge=F[J];let me=V[J];if(me===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(me=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(me=P.instanceColor)),ge===void 0||ge.attribute!==me||me&&ge.data!==me.data)return!0;O++}return r.attributesNum!==O||r.index!==H}function f(P,N,k,H){const F={},V=N.attributes;let O=0;const ie=k.getAttributes();for(const J in ie)if(ie[J].location>=0){let ge=V[J];ge===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(ge=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(ge=P.instanceColor));const me={};me.attribute=ge,ge&&ge.data&&(me.data=ge.data),F[J]=me,O++}r.attributes=F,r.attributesNum=O,r.index=H}function g(){const P=r.newAttributes;for(let N=0,k=P.length;N<k;N++)P[N]=0}function p(P){m(P,0)}function m(P,N){const k=r.newAttributes,H=r.enabledAttributes,F=r.attributeDivisors;k[P]=1,H[P]===0&&(s.enableVertexAttribArray(P),H[P]=1),F[P]!==N&&(s.vertexAttribDivisor(P,N),F[P]=N)}function y(){const P=r.newAttributes,N=r.enabledAttributes;for(let k=0,H=N.length;k<H;k++)N[k]!==P[k]&&(s.disableVertexAttribArray(k),N[k]=0)}function b(P,N,k,H,F,V,O){O===!0?s.vertexAttribIPointer(P,N,k,F,V):s.vertexAttribPointer(P,N,k,H,F,V)}function x(P,N,k,H){g();const F=H.attributes,V=k.getAttributes(),O=N.defaultAttributeValues;for(const ie in V){const J=V[ie];if(J.location>=0){let pe=F[ie];if(pe===void 0&&(ie==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),ie==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor)),pe!==void 0){const ge=pe.normalized,me=pe.itemSize,ke=e.get(pe);if(ke===void 0)continue;const at=ke.buffer,ct=ke.type,Y=ke.bytesPerElement,ae=ct===s.INT||ct===s.UNSIGNED_INT||pe.gpuType===So;if(pe.isInterleavedBufferAttribute){const oe=pe.data,Ue=oe.stride,Le=pe.offset;if(oe.isInstancedInterleavedBuffer){for(let ze=0;ze<J.locationSize;ze++)m(J.location+ze,oe.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ze=0;ze<J.locationSize;ze++)p(J.location+ze);s.bindBuffer(s.ARRAY_BUFFER,at);for(let ze=0;ze<J.locationSize;ze++)b(J.location+ze,me/J.locationSize,ct,ge,Ue*Y,(Le+me/J.locationSize*ze)*Y,ae)}else{if(pe.isInstancedBufferAttribute){for(let oe=0;oe<J.locationSize;oe++)m(J.location+oe,pe.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let oe=0;oe<J.locationSize;oe++)p(J.location+oe);s.bindBuffer(s.ARRAY_BUFFER,at);for(let oe=0;oe<J.locationSize;oe++)b(J.location+oe,me/J.locationSize,ct,ge,me*Y,me/J.locationSize*oe*Y,ae)}}else if(O!==void 0){const ge=O[ie];if(ge!==void 0)switch(ge.length){case 2:s.vertexAttrib2fv(J.location,ge);break;case 3:s.vertexAttrib3fv(J.location,ge);break;case 4:s.vertexAttrib4fv(J.location,ge);break;default:s.vertexAttrib1fv(J.location,ge)}}}}y()}function S(){w();for(const P in n){const N=n[P];for(const k in N){const H=N[k];for(const F in H){const V=H[F];for(const O in V)A(V[O].object),delete V[O];delete H[F]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;const N=n[P.id];for(const k in N){const H=N[k];for(const F in H){const V=H[F];for(const O in V)A(V[O].object),delete V[O];delete H[F]}}delete n[P.id]}function R(P){for(const N in n){const k=n[N];for(const H in k){const F=k[H];if(F[P.id]===void 0)continue;const V=F[P.id];for(const O in V)A(V[O].object),delete V[O];delete F[P.id]}}}function v(P){for(const N in n){const k=n[N],H=P.isInstancedMesh===!0?P.id:0,F=k[H];if(F!==void 0){for(const V in F){const O=F[V];for(const ie in O)A(O[ie].object),delete O[ie];delete F[V]}delete k[H],Object.keys(k).length===0&&delete n[N]}}}function w(){B(),a=!0,r!==i&&(r=i,c(r.object))}function B(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:B,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function M0(s,e,t){let n;function i(c){n=c}function r(c,A){s.drawArrays(n,c,A),t.update(A,n,1)}function a(c,A,h){h!==0&&(s.drawArraysInstanced(n,c,A,h),t.update(A,n,h))}function o(c,A,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,A,0,h);let d=0;for(let f=0;f<h;f++)d+=A[f];t.update(d,n,1)}function l(c,A,h,u){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<c.length;f++)a(c[f],A[f],u[f]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,A,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=A[g]*u[g];t.update(f,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function w0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==rn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const v=R===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==qt&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==sn&&!v)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const A=l(c);A!==c&&(Ce("WebGLRenderer:",c,"not supported, using",A,"instead."),c=A);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:T}}function E0(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new li,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=A(h,u,0)},this.setState=function(h,u,d){const f=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=s.get(h);if(!i||f===null||f.length===0||r&&!p)r?A(null):c();else{const y=r?0:n,b=y*4;let x=m.clippingState||null;l.value=x,x=A(f,u,b,d);for(let S=0;S!==b;++S)x[S]=t[S];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function A(h,u,d,f){const g=h!==null?h.length:0;let p=null;if(g!==0){if(p=l.value,f!==!0||p===null){const m=d+g*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,x=d;b!==g;++b,x+=4)a.copy(h[b]).applyMatrix4(y,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}const hi=4,ch=[.125,.215,.35,.446,.526,.582],Pi=20,S0=256,Qs=new Rr,Ah=new De;let Rl=null,Il=0,Dl=0,Ll=!1;const T0=new I;class sc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=T0}=r;Rl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Rl,Il,Dl),this._renderer.xr.enabled=Ll,e.scissorTest=!1,hs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fi||e.mapping===Ni?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:Un,format:rn,colorSpace:Qt,depthBuffer:!1},i=hh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=C0(r)),this._blurMaterial=R0(r,e,t),this._ggxMaterial=P0(r,e,t)}return i}_compileMaterial(e){const t=new $e(new yt,e);this._renderer.compile(t,Qs)}_sceneToCubeUV(e,t,n,i,r){const l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],A=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ah),h.toneMapping=xn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new Is,new Nt({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,p=g.material;let m=!1;const y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,m=!0):(p.color.copy(Ah),m=!0);for(let b=0;b<6;b++){const x=b%3;x===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+A[b],r.y,r.z)):x===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+A[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+A[b]));const S=this._cubeSize;hs(i,x*S,b>2?S:0,S,S),h.setRenderTarget(i),m&&h.render(g,l),h.render(e,l)}h.toneMapping=d,h.autoClear=u,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===fi||e.mapping===Ni;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());const r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;hs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Qs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),A=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-A*A),u=0+c*1.25,d=h*u,{_lodMax:f}=this,g=this._sizeLods[n],p=3*g*(n>f-hi?n-f+hi:0),m=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=f-t,hs(r,p,m,3*g,2*g),i.setRenderTarget(r),i.render(o,Qs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=f-n,hs(e,p,m,3*g,2*g),i.setRenderTarget(e),i.render(o,Qs)}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ne("blur direction must be either latitudinal or longitudinal!");const A=3,h=this._lodMeshes[i];h.material=c;const u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Pi-1),g=r/f,p=isFinite(r)?1+Math.floor(A*g):Pi;p>Pi&&Ce(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Pi}`);const m=[];let y=0;for(let R=0;R<Pi;++R){const v=R/g,w=Math.exp(-v*v/2);m.push(w),R===0?y+=w:R<p&&(y+=2*w)}for(let R=0;R<m.length;R++)m[R]=m[R]/y;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=f,u.mipInt.value=b-n;const x=this._sizeLods[i],S=3*x*(i>b-hi?i-b+hi:0),T=4*(this._cubeSize-x);hs(t,S,T,3*x,2*x),l.setRenderTarget(t),l.render(h,Qs)}}function C0(s){const e=[],t=[],n=[];let i=s;const r=s-hi+1+ch.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-hi?l=ch[a-s+hi-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),A=-c,h=1+c,u=[A,A,h,A,h,h,A,A,h,h,A,h],d=6,f=6,g=3,p=2,m=1,y=new Float32Array(g*f*d),b=new Float32Array(p*f*d),x=new Float32Array(m*f*d);for(let T=0;T<d;T++){const R=T%3*2/3-1,v=T>2?0:-1,w=[R,v,0,R+2/3,v,0,R+2/3,v+1,0,R,v,0,R+2/3,v+1,0,R,v+1,0];y.set(w,g*f*T),b.set(u,p*f*T);const B=[T,T,T,T,T,T];x.set(B,m*f*T)}const S=new yt;S.setAttribute("position",new Ut(y,g)),S.setAttribute("uv",new Ut(b,p)),S.setAttribute("faceIndex",new Ut(x,m)),n.push(new $e(S,null)),i>hi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function hh(s,e,t){const n=new bn(s,e,t);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hs(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function P0(s,e,t){return new jt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:S0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function R0(s,e,t){const n=new Float32Array(Pi),i=new I(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function uh(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function dh(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Yo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class $c extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Fc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Is(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Bn});r.uniforms.tEquirect.value=t;const a=new $e(i,r),o=t.minFilter;return t.minFilter===vn&&(t.minFilter=Et),new Ad(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}function I0(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===pa||d===ma)if(e.has(u)){const f=e.get(u).texture;return o(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const g=new $c(f.height);return g.fromEquirectangularTexture(s,u),e.set(u,g),u.addEventListener("dispose",c),o(g.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const d=u.mapping,f=d===pa||d===ma,g=d===fi||d===Ni;if(f||g){let p=t.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new sc(s)),p=f?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{const y=u.image;return f&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new sc(s)),p=f?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",A),p.texture):null}}}return u}function o(u,d){return d===pa?u.mapping=fi:d===ma&&(u.mapping=Ni),u}function l(u){let d=0;const f=6;for(let g=0;g<f;g++)u[g]!==void 0&&d++;return d===f}function c(u){const d=u.target;d.removeEventListener("dispose",c);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function A(u){const d=u.target;d.removeEventListener("dispose",A);const f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function D0(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&pr("WebGLRenderer: "+n+" extension not supported."),i}}}function L0(s,e,t,n){const i={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const f in u.attributes)e.remove(u.attributes[f]);u.removeEventListener("dispose",a),delete i[u.id];const d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const d in u)e.update(u[d],s.ARRAY_BUFFER)}function c(h){const u=[],d=h.index,f=h.attributes.position;let g=0;if(f===void 0)return;if(d!==null){const y=d.array;g=d.version;for(let b=0,x=y.length;b<x;b+=3){const S=y[b+0],T=y[b+1],R=y[b+2];u.push(S,T,T,R,R,S)}}else{const y=f.array;g=f.version;for(let b=0,x=y.length/3-1;b<x;b+=3){const S=b+0,T=b+1,R=b+2;u.push(S,T,T,R,R,S)}}const p=new(f.count>=65535?Lc:Dc)(u,1);p.version=g;const m=r.get(h);m&&e.remove(m),r.set(h,p)}function A(h){const u=r.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:A}}function B0(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function A(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let p=0;for(let m=0;m<f;m++)p+=d[m];t.update(p,n,1)}function h(u,d,f,g){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)c(u[m]/a,d[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,f);let m=0;for(let y=0;y<f;y++)m+=d[y]*g[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=A,this.renderMultiDrawInstances=h}function N0(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function U0(s,e,t){const n=new WeakMap,i=new vt;function r(a,o,l){const c=a.morphTargetInfluences,A=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=A!==void 0?A.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let B=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",B)};var d=B;u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),p===!0&&(x=3);let S=o.attributes.position.count*x,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const R=new Float32Array(S*T*4*h),v=new Ic(R,S,T,h);v.type=sn,v.needsUpdate=!0;const w=x*4;for(let P=0;P<h;P++){const N=m[P],k=y[P],H=b[P],F=S*T*4*P;for(let V=0;V<N.count;V++){const O=V*w;f===!0&&(i.fromBufferAttribute(N,V),R[F+O+0]=i.x,R[F+O+1]=i.y,R[F+O+2]=i.z,R[F+O+3]=0),g===!0&&(i.fromBufferAttribute(k,V),R[F+O+4]=i.x,R[F+O+5]=i.y,R[F+O+6]=i.z,R[F+O+7]=0),p===!0&&(i.fromBufferAttribute(H,V),R[F+O+8]=i.x,R[F+O+9]=i.y,R[F+O+10]=i.z,R[F+O+11]=H.itemSize===4?i.w:1)}}u={count:h,texture:v,size:new $(S,T)},n.set(o,u),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let p=0;p<c.length;p++)f+=c[p];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function O0(s,e,t,n,i){let r=new WeakMap;function a(c){const A=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==A&&(e.update(u),r.set(u,A)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==A&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,A))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==A&&(d.update(),r.set(d,A))}return u}function o(){r=new WeakMap}function l(c){const A=c.target;A.removeEventListener("dispose",l),n.releaseStatesOfObject(A),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:a,dispose:o}}const F0={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[Eo]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[vc]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function k0(s,e,t,n,i){const r=new bn(e,t,{type:s,depthBuffer:n,stencilBuffer:i}),a=new bn(e,t,{type:Un,depthBuffer:!1,stencilBuffer:!1}),o=new yt;o.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new et([0,2,0,0,2,0],2));const l=new Yu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new $e(o,l),A=new Rr(-1,1,1,-1,0,1);let h=null,u=null,d=!1,f,g=null,p=[],m=!1;this.setSize=function(y,b){r.setSize(y,b),a.setSize(y,b);for(let x=0;x<p.length;x++){const S=p[x];S.setSize&&S.setSize(y,b)}},this.setEffects=function(y){p=y,m=p.length>0&&p[0].isRenderPass===!0;const b=r.width,x=r.height;for(let S=0;S<p.length;S++){const T=p[S];T.setSize&&T.setSize(b,x)}},this.begin=function(y,b){if(d||y.toneMapping===xn&&p.length===0)return!1;if(g=b,b!==null){const x=b.width,S=b.height;(r.width!==x||r.height!==S)&&this.setSize(x,S)}return m===!1&&y.setRenderTarget(r),f=y.toneMapping,y.toneMapping=xn,!0},this.hasRenderPass=function(){return m},this.end=function(y,b){y.toneMapping=f,d=!0;let x=r,S=a;for(let T=0;T<p.length;T++){const R=p[T];if(R.enabled!==!1&&(R.render(y,S,x,b),R.needsSwap!==!1)){const v=x;x=S,S=v}}if(h!==y.outputColorSpace||u!==y.toneMapping){h=y.outputColorSpace,u=y.toneMapping,l.defines={},Je.getTransfer(h)===rt&&(l.defines.SRGB_TRANSFER="");const T=F0[u];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=x.texture,y.setRenderTarget(g),y.render(c,A),g=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}const vd=new St,rc=new Es(1,1),_d=new Ic,yd=new Pu,xd=new Fc,fh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),vh=new Float32Array(4);function Ds(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=fh[i];if(r===void 0&&(r=new Float32Array(i),fh[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function It(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function qo(s,e){let t=ph[e];t===void 0&&(t=new Int32Array(e),ph[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function z0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function V0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function G0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function H0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function Q0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;vh.set(n),s.uniformMatrix2fv(this.addr,!1,vh),Dt(t,n)}}function W0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;gh.set(n),s.uniformMatrix3fv(this.addr,!1,gh),Dt(t,n)}}function X0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;mh.set(n),s.uniformMatrix4fv(this.addr,!1,mh),Dt(t,n)}}function j0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Y0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function q0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function K0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function Z0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function J0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function $0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function ev(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function tv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(rc.compareFunction=t.isReversedDepthBuffer()?Bo:Lo,r=rc):r=vd,t.setTexture2D(e||r,i)}function nv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||yd,i)}function iv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||xd,i)}function sv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||_d,i)}function rv(s){switch(s){case 5126:return z0;case 35664:return V0;case 35665:return G0;case 35666:return H0;case 35674:return Q0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return j0;case 35667:case 35671:return Y0;case 35668:case 35672:return q0;case 35669:case 35673:return K0;case 5125:return Z0;case 36294:return J0;case 36295:return $0;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return sv}}function av(s,e){s.uniform1fv(this.addr,e)}function ov(s,e){const t=Ds(e,this.size,2);s.uniform2fv(this.addr,t)}function lv(s,e){const t=Ds(e,this.size,3);s.uniform3fv(this.addr,t)}function cv(s,e){const t=Ds(e,this.size,4);s.uniform4fv(this.addr,t)}function Av(s,e){const t=Ds(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function hv(s,e){const t=Ds(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function uv(s,e){const t=Ds(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function dv(s,e){s.uniform1iv(this.addr,e)}function fv(s,e){s.uniform2iv(this.addr,e)}function pv(s,e){s.uniform3iv(this.addr,e)}function mv(s,e){s.uniform4iv(this.addr,e)}function gv(s,e){s.uniform1uiv(this.addr,e)}function vv(s,e){s.uniform2uiv(this.addr,e)}function _v(s,e){s.uniform3uiv(this.addr,e)}function yv(s,e){s.uniform4uiv(this.addr,e)}function xv(s,e,t){const n=this.cache,i=e.length,r=qo(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=rc:a=vd;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function bv(s,e,t){const n=this.cache,i=e.length,r=qo(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||yd,r[a])}function Mv(s,e,t){const n=this.cache,i=e.length,r=qo(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||xd,r[a])}function wv(s,e,t){const n=this.cache,i=e.length,r=qo(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||_d,r[a])}function Ev(s){switch(s){case 5126:return av;case 35664:return ov;case 35665:return lv;case 35666:return cv;case 35674:return Av;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return vv;case 36295:return _v;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return wv}}class Sv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rv(t.type)}}class Tv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ev(t.type)}}class Cv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Bl=/(\w+)(\])?(\[|\.)?/g;function _h(s,e){s.seq.push(e),s.map[e.id]=e}function Pv(s,e,t){const n=s.name,i=n.length;for(Bl.lastIndex=0;;){const r=Bl.exec(n),a=Bl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){_h(t,c===void 0?new Sv(o,s,e):new Tv(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Cv(o),_h(t,h)),t=h}}}class _a{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Pv(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function yh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Rv=37297;let Iv=0;function Dv(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const xh=new Xe;function Lv(s){Je._getMatrix(xh,Je.workingColorSpace,s);const e=`mat3( ${xh.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(s)){case ur:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function bh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dv(s.getShaderSource(e),o)}else return r}function Bv(s,e){const t=Lv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Nv={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[Eo]:"ACESFilmic",[gc]:"AgX",[vc]:"Neutral",[mc]:"Custom"};function Uv(s,e){const t=Nv[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fa=new I;function Ov(){Je.getLuminanceCoefficients(fa);const s=fa.x.toFixed(4),e=fa.y.toFixed(4),t=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function kv(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zv(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ys(s){return s!==""}function Mh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(s){return s.replace(Vv,Hv)}const Gv=new Map;function Hv(s,e){let t=je[e];if(t===void 0){const n=Gv.get(e);if(n!==void 0)t=je[n],Ce('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ac(t)}const Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(s){return s.replace(Qv,Wv)}function Wv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sh(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const Xv={[qs]:"SHADOWMAP_TYPE_PCF",[us]:"SHADOWMAP_TYPE_VSM"};function jv(s){return Xv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Yv={[fi]:"ENVMAP_TYPE_CUBE",[Ni]:"ENVMAP_TYPE_CUBE",[yr]:"ENVMAP_TYPE_CUBE_UV"};function qv(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Yv[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const Kv={[Ni]:"ENVMAP_MODE_REFRACTION"};function Zv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Kv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Jv={[wo]:"ENVMAP_BLENDING_MULTIPLY",[hu]:"ENVMAP_BLENDING_MIX",[uu]:"ENVMAP_BLENDING_ADD"};function $v(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Jv[s.combine]||"ENVMAP_BLENDING_NONE"}function e_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function t_(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=jv(t),c=qv(t),A=Zv(t),h=$v(t),u=e_(t),d=Fv(t),f=kv(r),g=i.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ys).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ys).join(`
`),m.length>0&&(m+=`
`)):(p=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),m=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+A:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xn?"#define TONE_MAPPING":"",t.toneMapping!==xn?je.tonemapping_pars_fragment:"",t.toneMapping!==xn?Uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Bv("linearToOutputTexel",t.outputColorSpace),Ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),a=ac(a),a=Mh(a,t),a=wh(a,t),o=ac(o),o=Mh(o,t),o=wh(o,t),a=Eh(a),o=Eh(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=y+p+a,x=y+m+o,S=yh(i,i.VERTEX_SHADER,b),T=yh(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,T),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function R(P){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(g)||"",k=i.getShaderInfoLog(S)||"",H=i.getShaderInfoLog(T)||"",F=N.trim(),V=k.trim(),O=H.trim();let ie=!0,J=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(ie=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,S,T);else{const pe=bh(i,S,"vertex"),ge=bh(i,T,"fragment");Ne("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+pe+`
`+ge)}else F!==""?Ce("WebGLProgram: Program Info Log:",F):(V===""||O==="")&&(J=!1);J&&(P.diagnostics={runnable:ie,programLog:F,vertexShader:{log:V,prefix:p},fragmentShader:{log:O,prefix:m}})}i.deleteShader(S),i.deleteShader(T),v=new _a(i,g),w=zv(i,g)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=i.getProgramParameter(g,Rv)),B},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Iv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}let n_=0;class i_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new s_(e),t.set(e,n)),n}}class s_{constructor(e){this.id=n_++,this.code=e,this.usedTimes=0}}function r_(s,e,t,n,i,r){const a=new Uo,o=new i_,l=new Set,c=[],A=new Map,h=n.logarithmicDepthBuffer;let u=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,w,B,P,N){const k=P.fog,H=N.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||F,V),ie=O&&O.mapping===yr?O.image.height:null,J=d[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&Ce("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const pe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ge=pe!==void 0?pe.length:0;let me=0;H.morphAttributes.position!==void 0&&(me=1),H.morphAttributes.normal!==void 0&&(me=2),H.morphAttributes.color!==void 0&&(me=3);let ke,at,ct,Y;if(J){const ot=pn[J];ke=ot.vertexShader,at=ot.fragmentShader}else ke=v.vertexShader,at=v.fragmentShader,o.update(v),ct=o.getVertexShaderID(v),Y=o.getFragmentShaderID(v);const ae=s.getRenderTarget(),oe=s.state.buffers.depth.getReversed(),Ue=N.isInstancedMesh===!0,Le=N.isBatchedMesh===!0,ze=!!v.map,At=!!v.matcap,He=!!O,K=!!v.aoMap,te=!!v.lightMap,Z=!!v.bumpMap,ue=!!v.normalMap,C=!!v.displacementMap,Be=!!v.emissiveMap,ve=!!v.metalnessMap,Oe=!!v.roughnessMap,le=v.anisotropy>0,E=v.clearcoat>0,_=v.dispersion>0,L=v.iridescence>0,W=v.sheen>0,q=v.transmission>0,X=le&&!!v.anisotropyMap,be=E&&!!v.clearcoatMap,ce=E&&!!v.clearcoatNormalMap,Re=E&&!!v.clearcoatRoughnessMap,Fe=L&&!!v.iridescenceMap,ee=L&&!!v.iridescenceThicknessMap,se=W&&!!v.sheenColorMap,Me=W&&!!v.sheenRoughnessMap,Ee=!!v.specularMap,_e=!!v.specularColorMap,Ye=!!v.specularIntensityMap,D=q&&!!v.transmissionMap,Ae=q&&!!v.thicknessMap,re=!!v.gradientMap,xe=!!v.alphaMap,ne=v.alphaTest>0,j=!!v.alphaHash,we=!!v.extensions;let Ve=xn;v.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ve=s.toneMapping);const gt={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:ke,fragmentShader:at,defines:v.defines,customVertexShaderID:ct,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Le,batchingColor:Le&&N._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&N.instanceColor!==null,instancingMorph:Ue&&N.morphTexture!==null,outputColorSpace:ae===null?s.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Qt,alphaToCoverage:!!v.alphaToCoverage,map:ze,matcap:At,envMap:He,envMapMode:He&&O.mapping,envMapCubeUVHeight:ie,aoMap:K,lightMap:te,bumpMap:Z,normalMap:ue,displacementMap:C,emissiveMap:Be,normalMapObjectSpace:ue&&v.normalMapType===vu,normalMapTangentSpace:ue&&v.normalMapType===br,metalnessMap:ve,roughnessMap:Oe,anisotropy:le,anisotropyMap:X,clearcoat:E,clearcoatMap:be,clearcoatNormalMap:ce,clearcoatRoughnessMap:Re,dispersion:_,iridescence:L,iridescenceMap:Fe,iridescenceThicknessMap:ee,sheen:W,sheenColorMap:se,sheenRoughnessMap:Me,specularMap:Ee,specularColorMap:_e,specularIntensityMap:Ye,transmission:q,transmissionMap:D,thicknessMap:Ae,gradientMap:re,opaque:v.transparent===!1&&v.blending===Di&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:ne,alphaHash:j,combine:v.combine,mapUv:ze&&f(v.map.channel),aoMapUv:K&&f(v.aoMap.channel),lightMapUv:te&&f(v.lightMap.channel),bumpMapUv:Z&&f(v.bumpMap.channel),normalMapUv:ue&&f(v.normalMap.channel),displacementMapUv:C&&f(v.displacementMap.channel),emissiveMapUv:Be&&f(v.emissiveMap.channel),metalnessMapUv:ve&&f(v.metalnessMap.channel),roughnessMapUv:Oe&&f(v.roughnessMap.channel),anisotropyMapUv:X&&f(v.anisotropyMap.channel),clearcoatMapUv:be&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:ce&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&f(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:se&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Me&&f(v.sheenRoughnessMap.channel),specularMapUv:Ee&&f(v.specularMap.channel),specularColorMapUv:_e&&f(v.specularColorMap.channel),specularIntensityMapUv:Ye&&f(v.specularIntensityMap.channel),transmissionMapUv:D&&f(v.transmissionMap.channel),thicknessMapUv:Ae&&f(v.thicknessMap.channel),alphaMapUv:xe&&f(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ue||le),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(ze||xe),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ze&&v.map.isVideoTexture===!0&&Je.getTransfer(v.map.colorSpace)===rt,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&Je.getTransfer(v.emissiveMap.colorSpace)===rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===tn,flipSided:v.side===Gt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:we&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&v.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const B in v.defines)w.push(B),w.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(m(w,v),y(w,v),w.push(s.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function y(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),v.push(a.mask)}function b(v){const w=d[v.type];let B;if(w){const P=pn[w];B=ju.clone(P.uniforms)}else B=v.uniforms;return B}function x(v,w){let B=A.get(w);return B!==void 0?++B.usedTimes:(B=new t_(s,w,v,i),c.push(B),A.set(w,B)),B}function S(v){if(--v.usedTimes===0){const w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),A.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function R(){o.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:R}}function a_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function o_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Th(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ch(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,f,g,p,m){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:f,materialVariant:a(u),groupOrder:g,renderOrder:u.renderOrder,z:p,group:m},s[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=f,y.materialVariant=a(u),y.groupOrder=g,y.renderOrder=u.renderOrder,y.z=p,y.group=m),e++,y}function l(u,d,f,g,p,m){const y=o(u,d,f,g,p,m);f.transmission>0?n.push(y):f.transparent===!0?i.push(y):t.push(y)}function c(u,d,f,g,p,m){const y=o(u,d,f,g,p,m);f.transmission>0?n.unshift(y):f.transparent===!0?i.unshift(y):t.unshift(y)}function A(u,d){t.length>1&&t.sort(u||o_),n.length>1&&n.sort(d||Th),i.length>1&&i.sort(d||Th)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:A}}function l_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Ch,s.set(n,[a])):i>=r.length?(a=new Ch,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function c_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new De};break;case"SpotLight":t={position:new I,direction:new I,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function A_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let h_=0;function u_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function d_(s){const e=new c_,t=A_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new Ge,a=new Ge;function o(c){let A=0,h=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,f=0,g=0,p=0,m=0,y=0,b=0,x=0,S=0,T=0,R=0;c.sort(u_);for(let w=0,B=c.length;w<B;w++){const P=c[w],N=P.color,k=P.intensity,H=P.distance;let F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ui?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)A+=N.r*k,h+=N.g*k,u+=N.b*k;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],k);R++}else if(P.isDirectionalLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const O=P.shadow,ie=t.get(P);ie.shadowIntensity=O.intensity,ie.shadowBias=O.bias,ie.shadowNormalBias=O.normalBias,ie.shadowRadius=O.radius,ie.shadowMapSize=O.mapSize,n.directionalShadow[d]=ie,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=V,d++}else if(P.isSpotLight){const V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(N).multiplyScalar(k),V.distance=H,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[g]=V;const O=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,O.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[g]=O.matrix,P.castShadow){const ie=t.get(P);ie.shadowIntensity=O.intensity,ie.shadowBias=O.bias,ie.shadowNormalBias=O.normalBias,ie.shadowRadius=O.radius,ie.shadowMapSize=O.mapSize,n.spotShadow[g]=ie,n.spotShadowMap[g]=F,x++}g++}else if(P.isRectAreaLight){const V=e.get(P);V.color.copy(N).multiplyScalar(k),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=V,p++}else if(P.isPointLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const O=P.shadow,ie=t.get(P);ie.shadowIntensity=O.intensity,ie.shadowBias=O.bias,ie.shadowNormalBias=O.normalBias,ie.shadowRadius=O.radius,ie.shadowMapSize=O.mapSize,ie.shadowCameraNear=O.camera.near,ie.shadowCameraFar=O.camera.far,n.pointShadow[f]=ie,n.pointShadowMap[f]=F,n.pointShadowMatrix[f]=P.shadow.matrix,b++}n.point[f]=V,f++}else if(P.isHemisphereLight){const V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(k),V.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[m]=V,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=h,n.ambient[2]=u;const v=n.hash;(v.directionalLength!==d||v.pointLength!==f||v.spotLength!==g||v.rectAreaLength!==p||v.hemiLength!==m||v.numDirectionalShadows!==y||v.numPointShadows!==b||v.numSpotShadows!==x||v.numSpotMaps!==S||v.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=p,n.point.length=f,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,v.directionalLength=d,v.pointLength=f,v.spotLength=g,v.rectAreaLength=p,v.hemiLength=m,v.numDirectionalShadows=y,v.numPointShadows=b,v.numSpotShadows=x,v.numSpotMaps=S,v.numLightProbes=R,n.version=h_++)}function l(c,A){let h=0,u=0,d=0,f=0,g=0;const p=A.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const b=c[m];if(b.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(b.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(b.isRectAreaLight){const x=n.rectArea[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),f++}else if(b.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(p),u++}else if(b.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Ph(s){const e=new d_(s),t=[],n=[];function i(A){c.camera=A,t.length=0,n.length=0}function r(A){t.push(A)}function a(A){n.push(A)}function o(){e.setup(t)}function l(A){e.setupView(t,A)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function f_(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Ph(s),e.set(i,[o])):r>=a.length?(o=new Ph(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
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
}`,g_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],v_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Rh=new Ge,Ws=new I,Nl=new I;function __(s,e,t){let n=new ko;const i=new $,r=new $,a=new vt,o=new Ku,l=new Zu,c={},A=t.maxTextureSize,h={[Nn]:Gt,[Gt]:Nn,[tn]:tn},u=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const f=new yt;f.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new $e(f,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let m=this.type;this.render=function(T,R,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Xh&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=qs);const w=s.getRenderTarget(),B=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Bn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=m!==this.type;k&&R.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(F=>F.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,F=T.length;H<F;H++){const V=T[H],O=V.shadow;if(O===void 0){Ce("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const ie=O.getFrameExtents();i.multiply(ie),r.copy(O.mapSize),(i.x>A||i.y>A)&&(i.x>A&&(r.x=Math.floor(A/ie.x),i.x=r.x*ie.x,O.mapSize.x=r.x),i.y>A&&(r.y=Math.floor(A/ie.y),i.y=r.y*ie.y,O.mapSize.y=r.y));const J=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=J,O.map===null||k===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===us){if(V.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new bn(i.x,i.y,{format:Ui,type:Un,minFilter:Et,magFilter:Et,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Es(i.x,i.y,sn),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=On,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Rt,O.map.depthTexture.magFilter=Rt}else V.isPointLight?(O.map=new $c(i.x),O.map.depthTexture=new Nu(i.x,Mn)):(O.map=new bn(i.x,i.y),O.map.depthTexture=new Es(i.x,i.y,Mn)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=On,this.type===qs?(O.map.depthTexture.compareFunction=J?Bo:Lo,O.map.depthTexture.minFilter=Et,O.map.depthTexture.magFilter=Et):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Rt,O.map.depthTexture.magFilter=Rt);O.camera.updateProjectionMatrix()}const pe=O.map.isWebGLCubeRenderTarget?6:1;for(let ge=0;ge<pe;ge++){if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,ge),s.clear();else{ge===0&&(s.setRenderTarget(O.map),s.clear());const me=O.getViewport(ge);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),N.viewport(a)}if(V.isPointLight){const me=O.camera,ke=O.matrix,at=V.distance||me.far;at!==me.far&&(me.far=at,me.updateProjectionMatrix()),Ws.setFromMatrixPosition(V.matrixWorld),me.position.copy(Ws),Nl.copy(me.position),Nl.add(g_[ge]),me.up.copy(v_[ge]),me.lookAt(Nl),me.updateMatrixWorld(),ke.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Rh.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Rh,me.coordinateSystem,me.reversedDepth)}else O.updateMatrices(V);n=O.getFrustum(),x(R,v,O.camera,V,this.type)}O.isPointLightShadow!==!0&&this.type===us&&y(O,v),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(w,B,P)};function y(T,R){const v=e.update(g);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new bn(i.x,i.y,{format:Ui,type:Un})),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(R,null,v,u,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(R,null,v,d,g,null)}function b(T,R,v,w){let B=null;const P=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)B=P;else if(B=v.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=B.uuid,k=R.uuid;let H=c[N];H===void 0&&(H={},c[N]=H);let F=H[k];F===void 0&&(F=B.clone(),H[k]=F,R.addEventListener("dispose",S)),B=F}if(B.visible=R.visible,B.wireframe=R.wireframe,w===us?B.side=R.shadowSide!==null?R.shadowSide:R.side:B.side=R.shadowSide!==null?R.shadowSide:h[R.side],B.alphaMap=R.alphaMap,B.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,B.map=R.map,B.clipShadows=R.clipShadows,B.clippingPlanes=R.clippingPlanes,B.clipIntersection=R.clipIntersection,B.displacementMap=R.displacementMap,B.displacementScale=R.displacementScale,B.displacementBias=R.displacementBias,B.wireframeLinewidth=R.wireframeLinewidth,B.linewidth=R.linewidth,v.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const N=s.properties.get(B);N.light=v}return B}function x(T,R,v,w,B){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===us)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);const k=e.update(T),H=T.material;if(Array.isArray(H)){const F=k.groups;for(let V=0,O=F.length;V<O;V++){const ie=F[V],J=H[ie.materialIndex];if(J&&J.visible){const pe=b(T,J,w,B);T.onBeforeShadow(s,T,R,v,k,pe,ie),s.renderBufferDirect(v,null,k,pe,T,ie),T.onAfterShadow(s,T,R,v,k,pe,ie)}}}else if(H.visible){const F=b(T,H,w,B);T.onBeforeShadow(s,T,R,v,k,F,null),s.renderBufferDirect(v,null,k,F,T,null),T.onAfterShadow(s,T,R,v,k,F,null)}}const N=T.children;for(let k=0,H=N.length;k<H;k++)x(N[k],R,v,w,B)}function S(T){T.target.removeEventListener("dispose",S);for(const v in c){const w=c[v],B=T.target.uuid;B in w&&(w[B].dispose(),delete w[B])}}}function y_(s,e){function t(){let D=!1;const Ae=new vt;let re=null;const xe=new vt(0,0,0,0);return{setMask:function(ne){re!==ne&&!D&&(s.colorMask(ne,ne,ne,ne),re=ne)},setLocked:function(ne){D=ne},setClear:function(ne,j,we,Ve,gt){gt===!0&&(ne*=Ve,j*=Ve,we*=Ve),Ae.set(ne,j,we,Ve),xe.equals(Ae)===!1&&(s.clearColor(ne,j,we,Ve),xe.copy(Ae))},reset:function(){D=!1,re=null,xe.set(-1,0,0,0)}}}function n(){let D=!1,Ae=!1,re=null,xe=null,ne=null;return{setReversed:function(j){if(Ae!==j){const we=e.get("EXT_clip_control");j?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),Ae=j;const Ve=ne;ne=null,this.setClear(Ve)}},getReversed:function(){return Ae},setTest:function(j){j?ae(s.DEPTH_TEST):oe(s.DEPTH_TEST)},setMask:function(j){re!==j&&!D&&(s.depthMask(j),re=j)},setFunc:function(j){if(Ae&&(j=of[j]),xe!==j){switch(j){case wa:s.depthFunc(s.NEVER);break;case Ea:s.depthFunc(s.ALWAYS);break;case Sa:s.depthFunc(s.LESS);break;case Bi:s.depthFunc(s.LEQUAL);break;case Ta:s.depthFunc(s.EQUAL);break;case Ca:s.depthFunc(s.GEQUAL);break;case Pa:s.depthFunc(s.GREATER);break;case Ra:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=j}},setLocked:function(j){D=j},setClear:function(j){ne!==j&&(ne=j,Ae&&(j=1-j),s.clearDepth(j))},reset:function(){D=!1,re=null,xe=null,ne=null,Ae=!1}}}function i(){let D=!1,Ae=null,re=null,xe=null,ne=null,j=null,we=null,Ve=null,gt=null;return{setTest:function(ot){D||(ot?ae(s.STENCIL_TEST):oe(s.STENCIL_TEST))},setMask:function(ot){Ae!==ot&&!D&&(s.stencilMask(ot),Ae=ot)},setFunc:function(ot,kn,zn){(re!==ot||xe!==kn||ne!==zn)&&(s.stencilFunc(ot,kn,zn),re=ot,xe=kn,ne=zn)},setOp:function(ot,kn,zn){(j!==ot||we!==kn||Ve!==zn)&&(s.stencilOp(ot,kn,zn),j=ot,we=kn,Ve=zn)},setLocked:function(ot){D=ot},setClear:function(ot){gt!==ot&&(s.clearStencil(ot),gt=ot)},reset:function(){D=!1,Ae=null,re=null,xe=null,ne=null,j=null,we=null,Ve=null,gt=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let A={},h={},u=new WeakMap,d=[],f=null,g=!1,p=null,m=null,y=null,b=null,x=null,S=null,T=null,R=new De(0,0,0),v=0,w=!1,B=null,P=null,N=null,k=null,H=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,O=0;const ie=s.getParameter(s.VERSION);ie.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(ie)[1]),V=O>=1):ie.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),V=O>=2);let J=null,pe={};const ge=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),ke=new vt().fromArray(ge),at=new vt().fromArray(me);function ct(D,Ae,re,xe){const ne=new Uint8Array(4),j=s.createTexture();s.bindTexture(D,j),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let we=0;we<re;we++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Ae,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,ne):s.texImage2D(Ae+we,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ne);return j}const Y={};Y[s.TEXTURE_2D]=ct(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(s.DEPTH_TEST),a.setFunc(Bi),Z(!1),ue(Wl),ae(s.CULL_FACE),K(Bn);function ae(D){A[D]!==!0&&(s.enable(D),A[D]=!0)}function oe(D){A[D]!==!1&&(s.disable(D),A[D]=!1)}function Ue(D,Ae){return h[D]!==Ae?(s.bindFramebuffer(D,Ae),h[D]=Ae,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Ae),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Le(D,Ae){let re=d,xe=!1;if(D){re=u.get(Ae),re===void 0&&(re=[],u.set(Ae,re));const ne=D.textures;if(re.length!==ne.length||re[0]!==s.COLOR_ATTACHMENT0){for(let j=0,we=ne.length;j<we;j++)re[j]=s.COLOR_ATTACHMENT0+j;re.length=ne.length,xe=!0}}else re[0]!==s.BACK&&(re[0]=s.BACK,xe=!0);xe&&s.drawBuffers(re)}function ze(D){return f!==D?(s.useProgram(D),f=D,!0):!1}const At={[ci]:s.FUNC_ADD,[Yh]:s.FUNC_SUBTRACT,[qh]:s.FUNC_REVERSE_SUBTRACT};At[Kh]=s.MIN,At[Zh]=s.MAX;const He={[Jh]:s.ZERO,[$h]:s.ONE,[eu]:s.SRC_COLOR,[ba]:s.SRC_ALPHA,[au]:s.SRC_ALPHA_SATURATE,[su]:s.DST_COLOR,[nu]:s.DST_ALPHA,[tu]:s.ONE_MINUS_SRC_COLOR,[Ma]:s.ONE_MINUS_SRC_ALPHA,[ru]:s.ONE_MINUS_DST_COLOR,[iu]:s.ONE_MINUS_DST_ALPHA,[ou]:s.CONSTANT_COLOR,[lu]:s.ONE_MINUS_CONSTANT_COLOR,[cu]:s.CONSTANT_ALPHA,[Au]:s.ONE_MINUS_CONSTANT_ALPHA};function K(D,Ae,re,xe,ne,j,we,Ve,gt,ot){if(D===Bn){g===!0&&(oe(s.BLEND),g=!1);return}if(g===!1&&(ae(s.BLEND),g=!0),D!==jh){if(D!==p||ot!==w){if((m!==ci||x!==ci)&&(s.blendEquation(s.FUNC_ADD),m=ci,x=ci),ot)switch(D){case Di:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cr:s.blendFunc(s.ONE,s.ONE);break;case Xl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ne("WebGLState: Invalid blending: ",D);break}else switch(D){case Di:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xl:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",D);break}y=null,b=null,S=null,T=null,R.set(0,0,0),v=0,p=D,w=ot}return}ne=ne||Ae,j=j||re,we=we||xe,(Ae!==m||ne!==x)&&(s.blendEquationSeparate(At[Ae],At[ne]),m=Ae,x=ne),(re!==y||xe!==b||j!==S||we!==T)&&(s.blendFuncSeparate(He[re],He[xe],He[j],He[we]),y=re,b=xe,S=j,T=we),(Ve.equals(R)===!1||gt!==v)&&(s.blendColor(Ve.r,Ve.g,Ve.b,gt),R.copy(Ve),v=gt),p=D,w=!1}function te(D,Ae){D.side===tn?oe(s.CULL_FACE):ae(s.CULL_FACE);let re=D.side===Gt;Ae&&(re=!re),Z(re),D.blending===Di&&D.transparent===!1?K(Bn):K(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const xe=D.stencilWrite;o.setTest(xe),xe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Be(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z(D){B!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),B=D)}function ue(D){D!==Qh?(ae(s.CULL_FACE),D!==P&&(D===Wl?s.cullFace(s.BACK):D===Wh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):oe(s.CULL_FACE),P=D}function C(D){D!==N&&(V&&s.lineWidth(D),N=D)}function Be(D,Ae,re){D?(ae(s.POLYGON_OFFSET_FILL),(k!==Ae||H!==re)&&(k=Ae,H=re,a.getReversed()&&(Ae=-Ae),s.polygonOffset(Ae,re))):oe(s.POLYGON_OFFSET_FILL)}function ve(D){D?ae(s.SCISSOR_TEST):oe(s.SCISSOR_TEST)}function Oe(D){D===void 0&&(D=s.TEXTURE0+F-1),J!==D&&(s.activeTexture(D),J=D)}function le(D,Ae,re){re===void 0&&(J===null?re=s.TEXTURE0+F-1:re=J);let xe=pe[re];xe===void 0&&(xe={type:void 0,texture:void 0},pe[re]=xe),(xe.type!==D||xe.texture!==Ae)&&(J!==re&&(s.activeTexture(re),J=re),s.bindTexture(D,Ae||Y[D]),xe.type=D,xe.texture=Ae)}function E(){const D=pe[J];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function L(){try{s.compressedTexImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function W(){try{s.texSubImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function q(){try{s.texSubImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function be(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function ce(){try{s.texStorage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function Re(){try{s.texStorage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function Fe(){try{s.texImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function ee(){try{s.texImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function se(D){ke.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ke.copy(D))}function Me(D){at.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),at.copy(D))}function Ee(D,Ae){let re=c.get(Ae);re===void 0&&(re=new WeakMap,c.set(Ae,re));let xe=re.get(D);xe===void 0&&(xe=s.getUniformBlockIndex(Ae,D.name),re.set(D,xe))}function _e(D,Ae){const xe=c.get(Ae).get(D);l.get(Ae)!==xe&&(s.uniformBlockBinding(Ae,xe,D.__bindingPointIndex),l.set(Ae,xe))}function Ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),A={},J=null,pe={},h={},u=new WeakMap,d=[],f=null,g=!1,p=null,m=null,y=null,b=null,x=null,S=null,T=null,R=new De(0,0,0),v=0,w=!1,B=null,P=null,N=null,k=null,H=null,ke.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:oe,bindFramebuffer:Ue,drawBuffers:Le,useProgram:ze,setBlending:K,setMaterial:te,setFlipSided:Z,setCullFace:ue,setLineWidth:C,setPolygonOffset:Be,setScissorTest:ve,activeTexture:Oe,bindTexture:le,unbindTexture:E,compressedTexImage2D:_,compressedTexImage3D:L,texImage2D:Fe,texImage3D:ee,updateUBOMapping:Ee,uniformBlockBinding:_e,texStorage2D:ce,texStorage3D:Re,texSubImage2D:W,texSubImage3D:q,compressedTexSubImage2D:X,compressedTexSubImage3D:be,scissor:se,viewport:Me,reset:Ye}}function x_(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $,A=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,_){return d?new OffscreenCanvas(E,_):dr("canvas")}function g(E,_,L){let W=1;const q=le(E);if((q.width>L||q.height>L)&&(W=L/Math.max(q.width,q.height)),W<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const X=Math.floor(W*q.width),be=Math.floor(W*q.height);h===void 0&&(h=f(X,be));const ce=_?f(X,be):h;return ce.width=X,ce.height=be,ce.getContext("2d").drawImage(E,0,0,X,be),Ce("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+X+"x"+be+")."),ce}else return"data"in E&&Ce("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),E;return E}function p(E){return E.generateMipmaps}function m(E){s.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(E,_,L,W,q=!1){if(E!==null){if(s[E]!==void 0)return s[E];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=_;if(_===s.RED&&(L===s.FLOAT&&(X=s.R32F),L===s.HALF_FLOAT&&(X=s.R16F),L===s.UNSIGNED_BYTE&&(X=s.R8)),_===s.RED_INTEGER&&(L===s.UNSIGNED_BYTE&&(X=s.R8UI),L===s.UNSIGNED_SHORT&&(X=s.R16UI),L===s.UNSIGNED_INT&&(X=s.R32UI),L===s.BYTE&&(X=s.R8I),L===s.SHORT&&(X=s.R16I),L===s.INT&&(X=s.R32I)),_===s.RG&&(L===s.FLOAT&&(X=s.RG32F),L===s.HALF_FLOAT&&(X=s.RG16F),L===s.UNSIGNED_BYTE&&(X=s.RG8)),_===s.RG_INTEGER&&(L===s.UNSIGNED_BYTE&&(X=s.RG8UI),L===s.UNSIGNED_SHORT&&(X=s.RG16UI),L===s.UNSIGNED_INT&&(X=s.RG32UI),L===s.BYTE&&(X=s.RG8I),L===s.SHORT&&(X=s.RG16I),L===s.INT&&(X=s.RG32I)),_===s.RGB_INTEGER&&(L===s.UNSIGNED_BYTE&&(X=s.RGB8UI),L===s.UNSIGNED_SHORT&&(X=s.RGB16UI),L===s.UNSIGNED_INT&&(X=s.RGB32UI),L===s.BYTE&&(X=s.RGB8I),L===s.SHORT&&(X=s.RGB16I),L===s.INT&&(X=s.RGB32I)),_===s.RGBA_INTEGER&&(L===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),L===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),L===s.UNSIGNED_INT&&(X=s.RGBA32UI),L===s.BYTE&&(X=s.RGBA8I),L===s.SHORT&&(X=s.RGBA16I),L===s.INT&&(X=s.RGBA32I)),_===s.RGB&&(L===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),L===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),_===s.RGBA){const be=q?ur:Je.getTransfer(W);L===s.FLOAT&&(X=s.RGBA32F),L===s.HALF_FLOAT&&(X=s.RGBA16F),L===s.UNSIGNED_BYTE&&(X=be===rt?s.SRGB8_ALPHA8:s.RGBA8),L===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),L===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(E,_){let L;return E?_===null||_===Mn||_===_s?L=s.DEPTH24_STENCIL8:_===sn?L=s.DEPTH32F_STENCIL8:_===vs&&(L=s.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Mn||_===_s?L=s.DEPTH_COMPONENT24:_===sn?L=s.DEPTH_COMPONENT32F:_===vs&&(L=s.DEPTH_COMPONENT16),L}function S(E,_){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Rt&&E.minFilter!==Et?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function T(E){const _=E.target;_.removeEventListener("dispose",T),v(_),_.isVideoTexture&&A.delete(_)}function R(E){const _=E.target;_.removeEventListener("dispose",R),B(_)}function v(E){const _=n.get(E);if(_.__webglInit===void 0)return;const L=E.source,W=u.get(L);if(W){const q=W[_.__cacheKey];q.usedTimes--,q.usedTimes===0&&w(E),Object.keys(W).length===0&&u.delete(L)}n.remove(E)}function w(E){const _=n.get(E);s.deleteTexture(_.__webglTexture);const L=E.source,W=u.get(L);delete W[_.__cacheKey],a.memory.textures--}function B(E){const _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let q=0;q<_.__webglFramebuffer[W].length;q++)s.deleteFramebuffer(_.__webglFramebuffer[W][q]);else s.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)s.deleteFramebuffer(_.__webglFramebuffer[W]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const L=E.textures;for(let W=0,q=L.length;W<q;W++){const X=n.get(L[W]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(L[W])}n.remove(E)}let P=0;function N(){P=0}function k(){const E=P;return E>=i.maxTextures&&Ce("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),P+=1,E}function H(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function F(E,_){const L=n.get(E);if(E.isVideoTexture&&ve(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&L.__version!==E.version){const W=E.image;if(W===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(L,E,_);return}}else E.isExternalTexture&&(L.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,L.__webglTexture,s.TEXTURE0+_)}function V(E,_){const L=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version){Y(L,E,_);return}else E.isExternalTexture&&(L.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,L.__webglTexture,s.TEXTURE0+_)}function O(E,_){const L=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version){Y(L,E,_);return}t.bindTexture(s.TEXTURE_3D,L.__webglTexture,s.TEXTURE0+_)}function ie(E,_){const L=n.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&L.__version!==E.version){ae(L,E,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+_)}const J={[pi]:s.REPEAT,[gn]:s.CLAMP_TO_EDGE,[Ar]:s.MIRRORED_REPEAT},pe={[Rt]:s.NEAREST,[yc]:s.NEAREST_MIPMAP_NEAREST,[ds]:s.NEAREST_MIPMAP_LINEAR,[Et]:s.LINEAR,[Ks]:s.LINEAR_MIPMAP_NEAREST,[vn]:s.LINEAR_MIPMAP_LINEAR},ge={[_u]:s.NEVER,[wu]:s.ALWAYS,[yu]:s.LESS,[Lo]:s.LEQUAL,[xu]:s.EQUAL,[Bo]:s.GEQUAL,[bu]:s.GREATER,[Mu]:s.NOTEQUAL};function me(E,_){if(_.type===sn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Et||_.magFilter===Ks||_.magFilter===ds||_.magFilter===vn||_.minFilter===Et||_.minFilter===Ks||_.minFilter===ds||_.minFilter===vn)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,J[_.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,J[_.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,J[_.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,pe[_.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,pe[_.minFilter]),_.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,ge[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Rt||_.minFilter!==ds&&_.minFilter!==vn||_.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const L=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ke(E,_){let L=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",T));const W=_.source;let q=u.get(W);q===void 0&&(q={},u.set(W,q));const X=H(_);if(X!==E.__cacheKey){q[X]===void 0&&(q[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,L=!0),q[X].usedTimes++;const be=q[E.__cacheKey];be!==void 0&&(q[E.__cacheKey].usedTimes--,be.usedTimes===0&&w(_)),E.__cacheKey=X,E.__webglTexture=q[X].texture}return L}function at(E,_,L){return Math.floor(Math.floor(E/L)/_)}function ct(E,_,L,W){const X=E.updateRanges;if(X.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,L,W,_.data);else{X.sort((ee,se)=>ee.start-se.start);let be=0;for(let ee=1;ee<X.length;ee++){const se=X[be],Me=X[ee],Ee=se.start+se.count,_e=at(Me.start,_.width,4),Ye=at(se.start,_.width,4);Me.start<=Ee+1&&_e===Ye&&at(Me.start+Me.count-1,_.width,4)===_e?se.count=Math.max(se.count,Me.start+Me.count-se.start):(++be,X[be]=Me)}X.length=be+1;const ce=s.getParameter(s.UNPACK_ROW_LENGTH),Re=s.getParameter(s.UNPACK_SKIP_PIXELS),Fe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let ee=0,se=X.length;ee<se;ee++){const Me=X[ee],Ee=Math.floor(Me.start/4),_e=Math.ceil(Me.count/4),Ye=Ee%_.width,D=Math.floor(Ee/_.width),Ae=_e,re=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ye),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),t.texSubImage2D(s.TEXTURE_2D,0,Ye,D,Ae,re,L,W,_.data)}E.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ce),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Re),s.pixelStorei(s.UNPACK_SKIP_ROWS,Fe)}}function Y(E,_,L){let W=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=s.TEXTURE_3D);const q=ke(E,_),X=_.source;t.bindTexture(W,E.__webglTexture,s.TEXTURE0+L);const be=n.get(X);if(X.version!==be.__version||q===!0){t.activeTexture(s.TEXTURE0+L);const ce=Je.getPrimaries(Je.workingColorSpace),Re=_.colorSpace===Yn?null:Je.getPrimaries(_.colorSpace),Fe=_.colorSpace===Yn||ce===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let ee=g(_.image,!1,i.maxTextureSize);ee=Oe(_,ee);const se=r.convert(_.format,_.colorSpace),Me=r.convert(_.type);let Ee=b(_.internalFormat,se,Me,_.colorSpace,_.isVideoTexture);me(W,_);let _e;const Ye=_.mipmaps,D=_.isVideoTexture!==!0,Ae=be.__version===void 0||q===!0,re=X.dataReady,xe=S(_,ee);if(_.isDepthTexture)Ee=x(_.format===Ai,_.type),Ae&&(D?t.texStorage2D(s.TEXTURE_2D,1,Ee,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,Ee,ee.width,ee.height,0,se,Me,null));else if(_.isDataTexture)if(Ye.length>0){D&&Ae&&t.texStorage2D(s.TEXTURE_2D,xe,Ee,Ye[0].width,Ye[0].height);for(let ne=0,j=Ye.length;ne<j;ne++)_e=Ye[ne],D?re&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,_e.width,_e.height,se,Me,_e.data):t.texImage2D(s.TEXTURE_2D,ne,Ee,_e.width,_e.height,0,se,Me,_e.data);_.generateMipmaps=!1}else D?(Ae&&t.texStorage2D(s.TEXTURE_2D,xe,Ee,ee.width,ee.height),re&&ct(_,ee,se,Me)):t.texImage2D(s.TEXTURE_2D,0,Ee,ee.width,ee.height,0,se,Me,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ee,Ye[0].width,Ye[0].height,ee.depth);for(let ne=0,j=Ye.length;ne<j;ne++)if(_e=Ye[ne],_.format!==rn)if(se!==null)if(D){if(re)if(_.layerUpdates.size>0){const we=lh(_e.width,_e.height,_.format,_.type);for(const Ve of _.layerUpdates){const gt=_e.data.subarray(Ve*we/_e.data.BYTES_PER_ELEMENT,(Ve+1)*we/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,Ve,_e.width,_e.height,1,se,gt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,_e.width,_e.height,ee.depth,se,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ne,Ee,_e.width,_e.height,ee.depth,0,_e.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,_e.width,_e.height,ee.depth,se,Me,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ne,Ee,_e.width,_e.height,ee.depth,0,se,Me,_e.data)}else{D&&Ae&&t.texStorage2D(s.TEXTURE_2D,xe,Ee,Ye[0].width,Ye[0].height);for(let ne=0,j=Ye.length;ne<j;ne++)_e=Ye[ne],_.format!==rn?se!==null?D?re&&t.compressedTexSubImage2D(s.TEXTURE_2D,ne,0,0,_e.width,_e.height,se,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,ne,Ee,_e.width,_e.height,0,_e.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?re&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,_e.width,_e.height,se,Me,_e.data):t.texImage2D(s.TEXTURE_2D,ne,Ee,_e.width,_e.height,0,se,Me,_e.data)}else if(_.isDataArrayTexture)if(D){if(Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ee,ee.width,ee.height,ee.depth),re)if(_.layerUpdates.size>0){const ne=lh(ee.width,ee.height,_.format,_.type);for(const j of _.layerUpdates){const we=ee.data.subarray(j*ne/ee.data.BYTES_PER_ELEMENT,(j+1)*ne/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,ee.width,ee.height,1,se,Me,we)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,se,Me,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ee,ee.width,ee.height,ee.depth,0,se,Me,ee.data);else if(_.isData3DTexture)D?(Ae&&t.texStorage3D(s.TEXTURE_3D,xe,Ee,ee.width,ee.height,ee.depth),re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,se,Me,ee.data)):t.texImage3D(s.TEXTURE_3D,0,Ee,ee.width,ee.height,ee.depth,0,se,Me,ee.data);else if(_.isFramebufferTexture){if(Ae)if(D)t.texStorage2D(s.TEXTURE_2D,xe,Ee,ee.width,ee.height);else{let ne=ee.width,j=ee.height;for(let we=0;we<xe;we++)t.texImage2D(s.TEXTURE_2D,we,Ee,ne,j,0,se,Me,null),ne>>=1,j>>=1}}else if(Ye.length>0){if(D&&Ae){const ne=le(Ye[0]);t.texStorage2D(s.TEXTURE_2D,xe,Ee,ne.width,ne.height)}for(let ne=0,j=Ye.length;ne<j;ne++)_e=Ye[ne],D?re&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,se,Me,_e):t.texImage2D(s.TEXTURE_2D,ne,Ee,se,Me,_e);_.generateMipmaps=!1}else if(D){if(Ae){const ne=le(ee);t.texStorage2D(s.TEXTURE_2D,xe,Ee,ne.width,ne.height)}re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se,Me,ee)}else t.texImage2D(s.TEXTURE_2D,0,Ee,se,Me,ee);p(_)&&m(W),be.__version=X.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ae(E,_,L){if(_.image.length!==6)return;const W=ke(E,_),q=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+L);const X=n.get(q);if(q.version!==X.__version||W===!0){t.activeTexture(s.TEXTURE0+L);const be=Je.getPrimaries(Je.workingColorSpace),ce=_.colorSpace===Yn?null:Je.getPrimaries(_.colorSpace),Re=_.colorSpace===Yn||be===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Fe=_.isCompressedTexture||_.image[0].isCompressedTexture,ee=_.image[0]&&_.image[0].isDataTexture,se=[];for(let j=0;j<6;j++)!Fe&&!ee?se[j]=g(_.image[j],!0,i.maxCubemapSize):se[j]=ee?_.image[j].image:_.image[j],se[j]=Oe(_,se[j]);const Me=se[0],Ee=r.convert(_.format,_.colorSpace),_e=r.convert(_.type),Ye=b(_.internalFormat,Ee,_e,_.colorSpace),D=_.isVideoTexture!==!0,Ae=X.__version===void 0||W===!0,re=q.dataReady;let xe=S(_,Me);me(s.TEXTURE_CUBE_MAP,_);let ne;if(Fe){D&&Ae&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,Ye,Me.width,Me.height);for(let j=0;j<6;j++){ne=se[j].mipmaps;for(let we=0;we<ne.length;we++){const Ve=ne[we];_.format!==rn?Ee!==null?D?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,Ve.width,Ve.height,Ee,Ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,Ye,Ve.width,Ve.height,0,Ve.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,Ve.width,Ve.height,Ee,_e,Ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,Ye,Ve.width,Ve.height,0,Ee,_e,Ve.data)}}}else{if(ne=_.mipmaps,D&&Ae){ne.length>0&&xe++;const j=le(se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,Ye,j.width,j.height)}for(let j=0;j<6;j++)if(ee){D?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,se[j].width,se[j].height,Ee,_e,se[j].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,se[j].width,se[j].height,0,Ee,_e,se[j].data);for(let we=0;we<ne.length;we++){const gt=ne[we].image[j].image;D?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,gt.width,gt.height,Ee,_e,gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,Ye,gt.width,gt.height,0,Ee,_e,gt.data)}}else{D?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ee,_e,se[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ye,Ee,_e,se[j]);for(let we=0;we<ne.length;we++){const Ve=ne[we];D?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,Ee,_e,Ve.image[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,Ye,Ee,_e,Ve.image[j])}}}p(_)&&m(s.TEXTURE_CUBE_MAP),X.__version=q.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function oe(E,_,L,W,q,X){const be=r.convert(L.format,L.colorSpace),ce=r.convert(L.type),Re=b(L.internalFormat,be,ce,L.colorSpace),Fe=n.get(_),ee=n.get(L);if(ee.__renderTarget=_,!Fe.__hasExternalTextures){const se=Math.max(1,_.width>>X),Me=Math.max(1,_.height>>X);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?t.texImage3D(q,X,Re,se,Me,_.depth,0,be,ce,null):t.texImage2D(q,X,Re,se,Me,0,be,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),Be(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,q,ee.__webglTexture,0,C(_)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,q,ee.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(E,_,L){if(s.bindRenderbuffer(s.RENDERBUFFER,E),_.depthBuffer){const W=_.depthTexture,q=W&&W.isDepthTexture?W.type:null,X=x(_.stencilBuffer,q),be=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Be(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,C(_),X,_.width,_.height):L?s.renderbufferStorageMultisample(s.RENDERBUFFER,C(_),X,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,X,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,E)}else{const W=_.textures;for(let q=0;q<W.length;q++){const X=W[q],be=r.convert(X.format,X.colorSpace),ce=r.convert(X.type),Re=b(X.internalFormat,be,ce,X.colorSpace);Be(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,C(_),Re,_.width,_.height):L?s.renderbufferStorageMultisample(s.RENDERBUFFER,C(_),Re,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Re,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(E,_,L){const W=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(_.depthTexture);if(q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W){if(q.__webglInit===void 0&&(q.__webglInit=!0,_.depthTexture.addEventListener("dispose",T)),q.__webglTexture===void 0){q.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),me(s.TEXTURE_CUBE_MAP,_.depthTexture);const Fe=r.convert(_.depthTexture.format),ee=r.convert(_.depthTexture.type);let se;_.depthTexture.format===On?se=s.DEPTH_COMPONENT24:_.depthTexture.format===Ai&&(se=s.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,se,_.width,_.height,0,Fe,ee,null)}}else F(_.depthTexture,0);const X=q.__webglTexture,be=C(_),ce=W?s.TEXTURE_CUBE_MAP_POSITIVE_X+L:s.TEXTURE_2D,Re=_.depthTexture.format===Ai?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(_.depthTexture.format===On)Be(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,ce,X,0,be):s.framebufferTexture2D(s.FRAMEBUFFER,Re,ce,X,0);else if(_.depthTexture.format===Ai)Be(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,ce,X,0,be):s.framebufferTexture2D(s.FRAMEBUFFER,Re,ce,X,0);else throw new Error("Unknown depthTexture format")}function ze(E){const _=n.get(E),L=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const W=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){const q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",q)};W.addEventListener("dispose",q),_.__depthDisposeCallback=q}_.__boundDepthTexture=W}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(L)for(let W=0;W<6;W++)Le(_.__webglFramebuffer[W],E,W);else{const W=E.texture.mipmaps;W&&W.length>0?Le(_.__webglFramebuffer[0],E,0):Le(_.__webglFramebuffer,E,0)}else if(L){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=s.createRenderbuffer(),Ue(_.__webglDepthbuffer[W],E,!1);else{const q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,X)}}else{const W=E.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),Ue(_.__webglDepthbuffer,E,!1);else{const q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,X)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function At(E,_,L){const W=n.get(E);_!==void 0&&oe(W.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),L!==void 0&&ze(E)}function He(E){const _=E.texture,L=n.get(E),W=n.get(_);E.addEventListener("dispose",R);const q=E.textures,X=E.isWebGLCubeRenderTarget===!0,be=q.length>1;if(be||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=_.version,a.memory.textures++),X){L.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0){L.__webglFramebuffer[ce]=[];for(let Re=0;Re<_.mipmaps.length;Re++)L.__webglFramebuffer[ce][Re]=s.createFramebuffer()}else L.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){L.__webglFramebuffer=[];for(let ce=0;ce<_.mipmaps.length;ce++)L.__webglFramebuffer[ce]=s.createFramebuffer()}else L.__webglFramebuffer=s.createFramebuffer();if(be)for(let ce=0,Re=q.length;ce<Re;ce++){const Fe=n.get(q[ce]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&Be(E)===!1){L.__webglMultisampledFramebuffer=s.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ce=0;ce<q.length;ce++){const Re=q[ce];L.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,L.__webglColorRenderbuffer[ce]);const Fe=r.convert(Re.format,Re.colorSpace),ee=r.convert(Re.type),se=b(Re.internalFormat,Fe,ee,Re.colorSpace,E.isXRRenderTarget===!0),Me=C(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,se,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,L.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(L.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue(L.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),me(s.TEXTURE_CUBE_MAP,_);for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0)for(let Re=0;Re<_.mipmaps.length;Re++)oe(L.__webglFramebuffer[ce][Re],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re);else oe(L.__webglFramebuffer[ce],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(_)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ce=0,Re=q.length;ce<Re;ce++){const Fe=q[ce],ee=n.get(Fe);let se=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(se=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,ee.__webglTexture),me(se,Fe),oe(L.__webglFramebuffer,E,Fe,s.COLOR_ATTACHMENT0+ce,se,0),p(Fe)&&m(se)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,W.__webglTexture),me(ce,_),_.mipmaps&&_.mipmaps.length>0)for(let Re=0;Re<_.mipmaps.length;Re++)oe(L.__webglFramebuffer[Re],E,_,s.COLOR_ATTACHMENT0,ce,Re);else oe(L.__webglFramebuffer,E,_,s.COLOR_ATTACHMENT0,ce,0);p(_)&&m(ce),t.unbindTexture()}E.depthBuffer&&ze(E)}function K(E){const _=E.textures;for(let L=0,W=_.length;L<W;L++){const q=_[L];if(p(q)){const X=y(E),be=n.get(q).__webglTexture;t.bindTexture(X,be),m(X),t.unbindTexture()}}}const te=[],Z=[];function ue(E){if(E.samples>0){if(Be(E)===!1){const _=E.textures,L=E.width,W=E.height;let q=s.COLOR_BUFFER_BIT;const X=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=n.get(E),ce=_.length>1;if(ce)for(let Fe=0;Fe<_.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);const Re=E.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Fe=0;Fe<_.length;Fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,be.__webglColorRenderbuffer[Fe]);const ee=n.get(_[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,L,W,0,0,L,W,q,s.NEAREST),l===!0&&(te.length=0,Z.length=0,te.push(s.COLOR_ATTACHMENT0+Fe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(te.push(X),Z.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let Fe=0;Fe<_.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,be.__webglColorRenderbuffer[Fe]);const ee=n.get(_[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,ee,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const _=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function C(E){return Math.min(i.maxSamples,E.samples)}function Be(E){const _=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ve(E){const _=a.render.frame;A.get(E)!==_&&(A.set(E,_),E.update())}function Oe(E,_){const L=E.colorSpace,W=E.format,q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||L!==Qt&&L!==Yn&&(Je.getTransfer(L)===rt?(W!==rn||q!==qt)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",L)),_}function le(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=F,this.setTexture2DArray=V,this.setTexture3D=O,this.setTextureCube=ie,this.rebindTextures=At,this.setupRenderTarget=He,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Be,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function bd(s,e){function t(n,i=Yn){let r;const a=Je.getTransfer(i);if(n===qt)return s.UNSIGNED_BYTE;if(n===To)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Co)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Mc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===wc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return s.BYTE;if(n===bc)return s.SHORT;if(n===vs)return s.UNSIGNED_SHORT;if(n===So)return s.INT;if(n===Mn)return s.UNSIGNED_INT;if(n===sn)return s.FLOAT;if(n===Un)return s.HALF_FLOAT;if(n===Ec)return s.ALPHA;if(n===Sc)return s.RGB;if(n===rn)return s.RGBA;if(n===On)return s.DEPTH_COMPONENT;if(n===Ai)return s.DEPTH_STENCIL;if(n===xr)return s.RED;if(n===Po)return s.RED_INTEGER;if(n===Ui)return s.RG;if(n===Ro)return s.RG_INTEGER;if(n===Io)return s.RGBA_INTEGER;if(n===Zs||n===Js||n===$s||n===er)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ia||n===Da||n===La||n===Ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Na||n===Ua||n===Oa||n===Fa||n===ka||n===za||n===Va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Na||n===Ua)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fa)return r.COMPRESSED_R11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ga||n===Ha||n===Qa||n===Wa||n===Xa||n===ja||n===Ya||n===qa||n===Ka||n===Za||n===Ja||n===$a||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===to)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===io||n===so)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ro||n===ao||n===oo||n===lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`;class w_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new kc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new jt({vertexShader:b_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class E_ extends mi{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,A=null,h=null,u=null,d=null,f=null;const g=typeof XRWebGLBinding<"u",p=new w_,m={},y=t.getContextAttributes();let b=null,x=null;const S=[],T=[],R=new $;let v=null;const w=new Vt;w.viewport=new vt;const B=new Vt;B.viewport=new vt;const P=[w,B],N=new hd;let k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=S[Y];return ae===void 0&&(ae=new va,S[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=S[Y];return ae===void 0&&(ae=new va,S[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=S[Y];return ae===void 0&&(ae=new va,S[Y]=ae),ae.getHandSpace()};function F(Y){const ae=T.indexOf(Y.inputSource);if(ae===-1)return;const oe=S[ae];oe!==void 0&&(oe.update(Y.inputSource,Y.frame,c||a),oe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",O);for(let Y=0;Y<S.length;Y++){const ae=T[Y];ae!==null&&(T[Y]=null,S[Y].disconnect(ae))}k=null,H=null,p.reset();for(const Y in m)delete m[Y];e.setRenderTarget(b),d=null,u=null,h=null,i=null,x=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",V),i.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Ue=null,Le=null;y.depth&&(Le=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?Ai:On,Ue=y.stencil?_s:Mn);const ze={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(ze),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new bn(u.textureWidth,u.textureHeight,{format:rn,type:qt,depthTexture:new Es(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new bn(d.framebufferWidth,d.framebufferHeight,{format:rn,type:qt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ct.setContext(i),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(Y){for(let ae=0;ae<Y.removed.length;ae++){const oe=Y.removed[ae],Ue=T.indexOf(oe);Ue>=0&&(T[Ue]=null,S[Ue].disconnect(oe))}for(let ae=0;ae<Y.added.length;ae++){const oe=Y.added[ae];let Ue=T.indexOf(oe);if(Ue===-1){for(let ze=0;ze<S.length;ze++)if(ze>=T.length){T.push(oe),Ue=ze;break}else if(T[ze]===null){T[ze]=oe,Ue=ze;break}if(Ue===-1)break}const Le=S[Ue];Le&&Le.connect(oe)}}const ie=new I,J=new I;function pe(Y,ae,oe){ie.setFromMatrixPosition(ae.matrixWorld),J.setFromMatrixPosition(oe.matrixWorld);const Ue=ie.distanceTo(J),Le=ae.projectionMatrix.elements,ze=oe.projectionMatrix.elements,At=Le[14]/(Le[10]-1),He=Le[14]/(Le[10]+1),K=(Le[9]+1)/Le[5],te=(Le[9]-1)/Le[5],Z=(Le[8]-1)/Le[0],ue=(ze[8]+1)/ze[0],C=At*Z,Be=At*ue,ve=Ue/(-Z+ue),Oe=ve*-Z;if(ae.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Oe),Y.translateZ(ve),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Le[10]===-1)Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const le=At+ve,E=He+ve,_=C-Oe,L=Be+(Ue-Oe),W=K*He/E*le,q=te*He/E*le;Y.projectionMatrix.makePerspective(_,L,W,q,le,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ge(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ae=Y.near,oe=Y.far;p.texture!==null&&(p.depthNear>0&&(ae=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),N.near=B.near=w.near=ae,N.far=B.far=w.far=oe,(k!==N.near||H!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,H=N.far),N.layers.mask=Y.layers.mask|6,w.layers.mask=N.layers.mask&-5,B.layers.mask=N.layers.mask&-3;const Ue=Y.parent,Le=N.cameras;ge(N,Ue);for(let ze=0;ze<Le.length;ze++)ge(Le[ze],Ue);Le.length===2?pe(N,w,B):N.projectionMatrix.copy(w.projectionMatrix),me(Y,N,Ue)};function me(Y,ae,oe){oe===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(oe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ms*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Y){return m[Y]};let ke=null;function at(Y,ae){if(A=ae.getViewerPose(c||a),f=ae,A!==null){const oe=A.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Ue=!1;oe.length!==N.cameras.length&&(N.cameras.length=0,Ue=!0);for(let He=0;He<oe.length;He++){const K=oe[He];let te=null;if(d!==null)te=d.getViewport(K);else{const ue=h.getViewSubImage(u,K);te=ue.viewport,He===0&&(e.setRenderTargetTextures(x,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(x))}let Z=P[He];Z===void 0&&(Z=new Vt,Z.layers.enable(He),Z.viewport=new vt,P[He]=Z),Z.matrix.fromArray(K.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(K.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(te.x,te.y,te.width,te.height),He===0&&(N.matrix.copy(Z.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ue===!0&&N.cameras.push(Z)}const Le=i.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const He=h.getDepthInformation(oe[0]);He&&He.isValid&&He.texture&&p.init(He,i.renderState)}if(Le&&Le.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let He=0;He<oe.length;He++){const K=oe[He].camera;if(K){let te=m[K];te||(te=new kc,m[K]=te);const Z=h.getCameraImage(K);te.sourceTexture=Z}}}}for(let oe=0;oe<S.length;oe++){const Ue=T[oe],Le=S[oe];Ue!==null&&Le!==void 0&&Le.update(Ue,ae,c||a)}ke&&ke(Y,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),f=null}const ct=new gd;ct.setAnimationLoop(at),this.setAnimationLoop=function(Y){ke=Y},this.dispose=function(){}}}const Ei=new an,S_=new Ge;function T_(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Xu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,b,x){m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),A(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),f(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Gt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Gt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),b=y.envMap,x=y.envMapRotation;b&&(p.envMap.value=b,Ei.copy(x),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),p.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(Ei)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function A(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function C_(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const x=b.program;n.uniformBlockBinding(y,x)}function c(y,b){let x=i[y.id];x===void 0&&(f(y),x=A(y),i[y.id]=x,y.addEventListener("dispose",p));const S=b.program;n.updateUBOMapping(y,S);const T=e.render.frame;r[y.id]!==T&&(u(y),r[y.id]=T)}function A(y){const b=h();y.__bindingPointIndex=b;const x=s.createBuffer(),S=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,S,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,x),x}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const b=i[y.id],x=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,R=x.length;T<R;T++){const v=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,B=v.length;w<B;w++){const P=v[w];if(d(P,T,w,S)===!0){const N=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let F=0;F<k.length;F++){const V=k[F],O=g(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,N+H,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,H),H+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,b,x,S){const T=y.value,R=b+"_"+x;if(S[R]===void 0)return typeof T=="number"||typeof T=="boolean"?S[R]=T:S[R]=T.clone(),!0;{const v=S[R];if(typeof T=="number"||typeof T=="boolean"){if(v!==T)return S[R]=T,!0}else if(v.equals(T)===!1)return v.copy(T),!0}return!1}function f(y){const b=y.uniforms;let x=0;const S=16;for(let R=0,v=b.length;R<v;R++){const w=Array.isArray(b[R])?b[R]:[b[R]];for(let B=0,P=w.length;B<P;B++){const N=w[B],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,F=k.length;H<F;H++){const V=k[H],O=g(V),ie=x%S,J=ie%O.boundary,pe=ie+J;x+=J,pe!==0&&S-pe<O.storage&&(x+=S-pe),N.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=O.storage}}}const T=x%S;return T>0&&(x+=S-T),y.__size=x,y.__cache={},this}function g(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ce("WebGLRenderer: Unsupported uniform value type.",y),b}function p(y){const b=y.target;b.removeEventListener("dispose",p);const x=a.indexOf(b.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}const P_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pn=null;function R_(){return Pn===null&&(Pn=new Er(P_,16,16,Ui,Un),Pn.name="DFG_LUT",Pn.minFilter=Et,Pn.magFilter=Et,Pn.wrapS=gn,Pn.wrapT=gn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}class Md{constructor(e={}){const{canvas:t=Eu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=qt}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=d,p=new Set([Io,Ro,Po]),m=new Set([qt,Mn,vs,_s,To,Co]),y=new Uint32Array(4),b=new Int32Array(4);let x=null,S=null;const T=[],R=[];let v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let B=!1;this._outputColorSpace=Pt;let P=0,N=0,k=null,H=-1,F=null;const V=new vt,O=new vt;let ie=null;const J=new De(0);let pe=0,ge=t.width,me=t.height,ke=1,at=null,ct=null;const Y=new vt(0,0,ge,me),ae=new vt(0,0,ge,me);let oe=!1;const Ue=new ko;let Le=!1,ze=!1;const At=new Ge,He=new I,K=new vt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function ue(){return k===null?ke:1}let C=n;function Be(M,U){return t.getContext(M,U)}try{const M={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:A,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mo}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",gt,!1),C===null){const U="webgl2";if(C=Be(U,M),C===null)throw Be(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw Ne("WebGLRenderer: "+M.message),M}let ve,Oe,le,E,_,L,W,q,X,be,ce,Re,Fe,ee,se,Me,Ee,_e,Ye,D,Ae,re,xe;function ne(){ve=new D0(C),ve.init(),Ae=new bd(C,ve),Oe=new w0(C,ve,e,Ae),le=new y_(C,ve),Oe.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),E=new N0(C),_=new a_,L=new x_(C,ve,le,_,Oe,Ae,E),W=new I0(w),q=new zp(C),re=new b0(C,q),X=new L0(C,q,E,re),be=new O0(C,X,q,re,E),_e=new U0(C,Oe,L),se=new E0(_),ce=new r_(w,W,ve,Oe,re,se),Re=new T_(w,_),Fe=new l_,ee=new f_(ve),Ee=new x0(w,W,le,be,f,l),Me=new __(w,be,Oe),xe=new C_(C,E,Oe,le),Ye=new M0(C,ve,E),D=new B0(C,ve,E),E.programs=ce.programs,w.capabilities=Oe,w.extensions=ve,w.properties=_,w.renderLists=Fe,w.shadowMap=Me,w.state=le,w.info=E}ne(),g!==qt&&(v=new k0(g,t.width,t.height,i,r));const j=new E_(w,C);this.xr=j,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const M=ve.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=ve.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ke},this.setPixelRatio=function(M){M!==void 0&&(ke=M,this.setSize(ge,me,!1))},this.getSize=function(M){return M.set(ge,me)},this.setSize=function(M,U,Q=!0){if(j.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=M,me=U,t.width=Math.floor(M*ke),t.height=Math.floor(U*ke),Q===!0&&(t.style.width=M+"px",t.style.height=U+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(ge*ke,me*ke).floor()},this.setDrawingBufferSize=function(M,U,Q){ge=M,me=U,ke=Q,t.width=Math.floor(M*Q),t.height=Math.floor(U*Q),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(g===qt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(V)},this.getViewport=function(M){return M.copy(Y)},this.setViewport=function(M,U,Q,G){M.isVector4?Y.set(M.x,M.y,M.z,M.w):Y.set(M,U,Q,G),le.viewport(V.copy(Y).multiplyScalar(ke).round())},this.getScissor=function(M){return M.copy(ae)},this.setScissor=function(M,U,Q,G){M.isVector4?ae.set(M.x,M.y,M.z,M.w):ae.set(M,U,Q,G),le.scissor(O.copy(ae).multiplyScalar(ke).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(M){le.setScissorTest(oe=M)},this.setOpaqueSort=function(M){at=M},this.setTransparentSort=function(M){ct=M},this.getClearColor=function(M){return M.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,Q=!0){let G=0;if(M){let z=!1;if(k!==null){const de=k.texture.format;z=p.has(de)}if(z){const de=k.texture.type,ye=m.has(de),fe=Ee.getClearColor(),Se=Ee.getClearAlpha(),Pe=fe.r,Qe=fe.g,qe=fe.b;ye?(y[0]=Pe,y[1]=Qe,y[2]=qe,y[3]=Se,C.clearBufferuiv(C.COLOR,0,y)):(b[0]=Pe,b[1]=Qe,b[2]=qe,b[3]=Se,C.clearBufferiv(C.COLOR,0,b))}else G|=C.COLOR_BUFFER_BIT}U&&(G|=C.DEPTH_BUFFER_BIT),Q&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",gt,!1),Ee.dispose(),Fe.dispose(),ee.dispose(),_.dispose(),W.dispose(),be.dispose(),re.dispose(),xe.dispose(),ce.dispose(),j.dispose(),j.removeEventListener("sessionstart",cA),j.removeEventListener("sessionend",AA),vi.stop()};function we(M){M.preventDefault(),fr("WebGLRenderer: Context Lost."),B=!0}function Ve(){fr("WebGLRenderer: Context Restored."),B=!1;const M=E.autoReset,U=Me.enabled,Q=Me.autoUpdate,G=Me.needsUpdate,z=Me.type;ne(),E.autoReset=M,Me.enabled=U,Me.autoUpdate=Q,Me.needsUpdate=G,Me.type=z}function gt(M){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ot(M){const U=M.target;U.removeEventListener("dispose",ot),kn(U)}function kn(M){zn(M),_.remove(M)}function zn(M){const U=_.get(M).programs;U!==void 0&&(U.forEach(function(Q){ce.releaseProgram(Q)}),M.isShaderMaterial&&ce.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,Q,G,z,de){U===null&&(U=te);const ye=z.isMesh&&z.matrixWorld.determinant()<0,fe=Zd(M,U,Q,G,z);le.setMaterial(G,ye);let Se=Q.index,Pe=1;if(G.wireframe===!0){if(Se=X.getWireframeAttribute(Q),Se===void 0)return;Pe=2}const Qe=Q.drawRange,qe=Q.attributes.position;let Ie=Qe.start*Pe,ht=(Qe.start+Qe.count)*Pe;de!==null&&(Ie=Math.max(Ie,de.start*Pe),ht=Math.min(ht,(de.start+de.count)*Pe)),Se!==null?(Ie=Math.max(Ie,0),ht=Math.min(ht,Se.count)):qe!=null&&(Ie=Math.max(Ie,0),ht=Math.min(ht,qe.count));const wt=ht-Ie;if(wt<0||wt===1/0)return;re.setup(z,G,fe,Q,Se);let Mt,ut=Ye;if(Se!==null&&(Mt=q.get(Se),ut=D,ut.setIndex(Mt)),z.isMesh)G.wireframe===!0?(le.setLineWidth(G.wireframeLinewidth*ue()),ut.setMode(C.LINES)):ut.setMode(C.TRIANGLES);else if(z.isLine){let Ft=G.linewidth;Ft===void 0&&(Ft=1),le.setLineWidth(Ft*ue()),z.isLineSegments?ut.setMode(C.LINES):z.isLineLoop?ut.setMode(C.LINE_LOOP):ut.setMode(C.LINE_STRIP)}else z.isPoints?ut.setMode(C.POINTS):z.isSprite&&ut.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)pr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))ut.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ft=z._multiDrawStarts,Te=z._multiDrawCounts,Jt=z._multiDrawCount,tt=Se?q.get(Se).bytesPerElement:1,hn=_.get(G).currentProgram.getUniforms();for(let Tn=0;Tn<Jt;Tn++)hn.setValue(C,"_gl_DrawID",Tn),ut.render(Ft[Tn]/tt,Te[Tn])}else if(z.isInstancedMesh)ut.renderInstances(Ie,wt,z.count);else if(Q.isInstancedBufferGeometry){const Ft=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Te=Math.min(Q.instanceCount,Ft);ut.renderInstances(Ie,wt,Te)}else ut.render(Ie,wt)};function lA(M,U,Q){M.transparent===!0&&M.side===tn&&M.forceSinglePass===!1?(M.side=Gt,M.needsUpdate=!0,Br(M,U,Q),M.side=Nn,M.needsUpdate=!0,Br(M,U,Q),M.side=tn):Br(M,U,Q)}this.compile=function(M,U,Q=null){Q===null&&(Q=M),S=ee.get(Q),S.init(U),R.push(S),Q.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),M!==Q&&M.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights();const G=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const de=z.material;if(de)if(Array.isArray(de))for(let ye=0;ye<de.length;ye++){const fe=de[ye];lA(fe,Q,z),G.add(fe)}else lA(de,Q,z),G.add(de)}),S=R.pop(),G},this.compileAsync=function(M,U,Q=null){const G=this.compile(M,U,Q);return new Promise(z=>{function de(){if(G.forEach(function(ye){_.get(ye).currentProgram.isReady()&&G.delete(ye)}),G.size===0){z(M);return}setTimeout(de,10)}ve.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Jo=null;function Kd(M){Jo&&Jo(M)}function cA(){vi.stop()}function AA(){vi.start()}const vi=new gd;vi.setAnimationLoop(Kd),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(M){Jo=M,j.setAnimationLoop(M),M===null?vi.stop():vi.start()},j.addEventListener("sessionstart",cA),j.addEventListener("sessionend",AA),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;const Q=j.enabled===!0&&j.isPresenting===!0,G=v!==null&&(k===null||Q)&&v.begin(w,k);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(U),U=j.getCamera()),M.isScene===!0&&M.onBeforeRender(w,M,U,k),S=ee.get(M,R.length),S.init(U),R.push(S),At.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ue.setFromProjectionMatrix(At,_n,U.reversedDepth),ze=this.localClippingEnabled,Le=se.init(this.clippingPlanes,ze),x=Fe.get(M,T.length),x.init(),T.push(x),j.enabled===!0&&j.isPresenting===!0){const ye=w.xr.getDepthSensingMesh();ye!==null&&$o(ye,U,-1/0,w.sortObjects)}$o(M,U,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(at,ct),Z=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Z&&Ee.addToRenderList(x,M),this.info.render.frame++,Le===!0&&se.beginShadows();const z=S.state.shadowsArray;if(Me.render(z,M,U),Le===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&v.hasRenderPass())===!1){const ye=x.opaque,fe=x.transmissive;if(S.setupLights(),U.isArrayCamera){const Se=U.cameras;if(fe.length>0)for(let Pe=0,Qe=Se.length;Pe<Qe;Pe++){const qe=Se[Pe];uA(ye,fe,M,qe)}Z&&Ee.render(M);for(let Pe=0,Qe=Se.length;Pe<Qe;Pe++){const qe=Se[Pe];hA(x,M,qe,qe.viewport)}}else fe.length>0&&uA(ye,fe,M,U),Z&&Ee.render(M),hA(x,M,U)}k!==null&&N===0&&(L.updateMultisampleRenderTarget(k),L.updateRenderTargetMipmap(k)),G&&v.end(w),M.isScene===!0&&M.onAfterRender(w,M,U),re.resetDefaultState(),H=-1,F=null,R.pop(),R.length>0?(S=R[R.length-1],Le===!0&&se.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,T.pop(),T.length>0?x=T[T.length-1]:x=null};function $o(M,U,Q,G){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)Q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Ue.intersectsSprite(M)){G&&K.setFromMatrixPosition(M.matrixWorld).applyMatrix4(At);const ye=be.update(M),fe=M.material;fe.visible&&x.push(M,ye,fe,Q,K.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Ue.intersectsObject(M))){const ye=be.update(M),fe=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),K.copy(M.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),K.copy(ye.boundingSphere.center)),K.applyMatrix4(M.matrixWorld).applyMatrix4(At)),Array.isArray(fe)){const Se=ye.groups;for(let Pe=0,Qe=Se.length;Pe<Qe;Pe++){const qe=Se[Pe],Ie=fe[qe.materialIndex];Ie&&Ie.visible&&x.push(M,ye,Ie,Q,K.z,qe)}}else fe.visible&&x.push(M,ye,fe,Q,K.z,null)}}const de=M.children;for(let ye=0,fe=de.length;ye<fe;ye++)$o(de[ye],U,Q,G)}function hA(M,U,Q,G){const{opaque:z,transmissive:de,transparent:ye}=M;S.setupLightsView(Q),Le===!0&&se.setGlobalState(w.clippingPlanes,Q),G&&le.viewport(V.copy(G)),z.length>0&&Lr(z,U,Q),de.length>0&&Lr(de,U,Q),ye.length>0&&Lr(ye,U,Q),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function uA(M,U,Q,G){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){const Ie=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new bn(1,1,{generateMipmaps:!0,type:Ie?Un:qt,minFilter:vn,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const de=S.state.transmissionRenderTarget[G.id],ye=G.viewport||V;de.setSize(ye.z*w.transmissionResolutionScale,ye.w*w.transmissionResolutionScale);const fe=w.getRenderTarget(),Se=w.getActiveCubeFace(),Pe=w.getActiveMipmapLevel();w.setRenderTarget(de),w.getClearColor(J),pe=w.getClearAlpha(),pe<1&&w.setClearColor(16777215,.5),w.clear(),Z&&Ee.render(Q);const Qe=w.toneMapping;w.toneMapping=xn;const qe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),Le===!0&&se.setGlobalState(w.clippingPlanes,G),Lr(M,Q,G),L.updateMultisampleRenderTarget(de),L.updateRenderTargetMipmap(de),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ht=0,wt=U.length;ht<wt;ht++){const Mt=U[ht],{object:ut,geometry:Ft,material:Te,group:Jt}=Mt;if(Te.side===tn&&ut.layers.test(G.layers)){const tt=Te.side;Te.side=Gt,Te.needsUpdate=!0,dA(ut,Q,G,Ft,Te,Jt),Te.side=tt,Te.needsUpdate=!0,Ie=!0}}Ie===!0&&(L.updateMultisampleRenderTarget(de),L.updateRenderTargetMipmap(de))}w.setRenderTarget(fe,Se,Pe),w.setClearColor(J,pe),qe!==void 0&&(G.viewport=qe),w.toneMapping=Qe}function Lr(M,U,Q){const G=U.isScene===!0?U.overrideMaterial:null;for(let z=0,de=M.length;z<de;z++){const ye=M[z],{object:fe,geometry:Se,group:Pe}=ye;let Qe=ye.material;Qe.allowOverride===!0&&G!==null&&(Qe=G),fe.layers.test(Q.layers)&&dA(fe,U,Q,Se,Qe,Pe)}}function dA(M,U,Q,G,z,de){M.onBeforeRender(w,U,Q,G,z,de),M.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(w,U,Q,G,M,de),z.transparent===!0&&z.side===tn&&z.forceSinglePass===!1?(z.side=Gt,z.needsUpdate=!0,w.renderBufferDirect(Q,U,G,z,M,de),z.side=Nn,z.needsUpdate=!0,w.renderBufferDirect(Q,U,G,z,M,de),z.side=tn):w.renderBufferDirect(Q,U,G,z,M,de),M.onAfterRender(w,U,Q,G,z,de)}function Br(M,U,Q){U.isScene!==!0&&(U=te);const G=_.get(M),z=S.state.lights,de=S.state.shadowsArray,ye=z.state.version,fe=ce.getParameters(M,z.state,de,U,Q),Se=ce.getProgramCacheKey(fe);let Pe=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;const Qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=W.get(M.envMap||G.environment,Qe),G.envMapRotation=G.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Pe===void 0&&(M.addEventListener("dispose",ot),Pe=new Map,G.programs=Pe);let qe=Pe.get(Se);if(qe!==void 0){if(G.currentProgram===qe&&G.lightsStateVersion===ye)return pA(M,fe),qe}else fe.uniforms=ce.getUniforms(M),M.onBeforeCompile(fe,w),qe=ce.acquireProgram(fe,Se),Pe.set(Se,qe),G.uniforms=fe.uniforms;const Ie=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ie.clippingPlanes=se.uniform),pA(M,fe),G.needsLights=$d(M),G.lightsStateVersion=ye,G.needsLights&&(Ie.ambientLightColor.value=z.state.ambient,Ie.lightProbe.value=z.state.probe,Ie.directionalLights.value=z.state.directional,Ie.directionalLightShadows.value=z.state.directionalShadow,Ie.spotLights.value=z.state.spot,Ie.spotLightShadows.value=z.state.spotShadow,Ie.rectAreaLights.value=z.state.rectArea,Ie.ltc_1.value=z.state.rectAreaLTC1,Ie.ltc_2.value=z.state.rectAreaLTC2,Ie.pointLights.value=z.state.point,Ie.pointLightShadows.value=z.state.pointShadow,Ie.hemisphereLights.value=z.state.hemi,Ie.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ie.spotLightMatrix.value=z.state.spotLightMatrix,Ie.spotLightMap.value=z.state.spotLightMap,Ie.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=qe,G.uniformsList=null,qe}function fA(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=_a.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function pA(M,U){const Q=_.get(M);Q.outputColorSpace=U.outputColorSpace,Q.batching=U.batching,Q.batchingColor=U.batchingColor,Q.instancing=U.instancing,Q.instancingColor=U.instancingColor,Q.instancingMorph=U.instancingMorph,Q.skinning=U.skinning,Q.morphTargets=U.morphTargets,Q.morphNormals=U.morphNormals,Q.morphColors=U.morphColors,Q.morphTargetsCount=U.morphTargetsCount,Q.numClippingPlanes=U.numClippingPlanes,Q.numIntersection=U.numClipIntersection,Q.vertexAlphas=U.vertexAlphas,Q.vertexTangents=U.vertexTangents,Q.toneMapping=U.toneMapping}function Zd(M,U,Q,G,z){U.isScene!==!0&&(U=te),L.resetTextureUnits();const de=U.fog,ye=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,fe=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Qt,Se=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pe=W.get(G.envMap||ye,Se),Qe=G.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,qe=!!Q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!Q.morphAttributes.position,ht=!!Q.morphAttributes.normal,wt=!!Q.morphAttributes.color;let Mt=xn;G.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Mt=w.toneMapping);const ut=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ft=ut!==void 0?ut.length:0,Te=_.get(G),Jt=S.state.lights;if(Le===!0&&(ze===!0||M!==F)){const Lt=M===F&&G.id===H;se.setState(G,M,Lt)}let tt=!1;G.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Jt.state.version||Te.outputColorSpace!==fe||z.isBatchedMesh&&Te.batching===!1||!z.isBatchedMesh&&Te.batching===!0||z.isBatchedMesh&&Te.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Te.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Te.instancing===!1||!z.isInstancedMesh&&Te.instancing===!0||z.isSkinnedMesh&&Te.skinning===!1||!z.isSkinnedMesh&&Te.skinning===!0||z.isInstancedMesh&&Te.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Te.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Te.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Te.instancingMorph===!1&&z.morphTexture!==null||Te.envMap!==Pe||G.fog===!0&&Te.fog!==de||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==se.numPlanes||Te.numIntersection!==se.numIntersection)||Te.vertexAlphas!==Qe||Te.vertexTangents!==qe||Te.morphTargets!==Ie||Te.morphNormals!==ht||Te.morphColors!==wt||Te.toneMapping!==Mt||Te.morphTargetsCount!==Ft)&&(tt=!0):(tt=!0,Te.__version=G.version);let hn=Te.currentProgram;tt===!0&&(hn=Br(G,U,z));let Tn=!1,_i=!1,Wi=!1;const pt=hn.getUniforms(),Ot=Te.uniforms;if(le.useProgram(hn.program)&&(Tn=!0,_i=!0,Wi=!0),G.id!==H&&(H=G.id,_i=!0),Tn||F!==M){le.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),pt.setValue(C,"projectionMatrix",M.projectionMatrix),pt.setValue(C,"viewMatrix",M.matrixWorldInverse);const ei=pt.map.cameraPosition;ei!==void 0&&ei.setValue(C,He.setFromMatrixPosition(M.matrixWorld)),Oe.logarithmicDepthBuffer&&pt.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&pt.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),F!==M&&(F=M,_i=!0,Wi=!0)}if(Te.needsLights&&(Jt.state.directionalShadowMap.length>0&&pt.setValue(C,"directionalShadowMap",Jt.state.directionalShadowMap,L),Jt.state.spotShadowMap.length>0&&pt.setValue(C,"spotShadowMap",Jt.state.spotShadowMap,L),Jt.state.pointShadowMap.length>0&&pt.setValue(C,"pointShadowMap",Jt.state.pointShadowMap,L)),z.isSkinnedMesh){pt.setOptional(C,z,"bindMatrix"),pt.setOptional(C,z,"bindMatrixInverse");const Lt=z.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),pt.setValue(C,"boneTexture",Lt.boneTexture,L))}z.isBatchedMesh&&(pt.setOptional(C,z,"batchingTexture"),pt.setValue(C,"batchingTexture",z._matricesTexture,L),pt.setOptional(C,z,"batchingIdTexture"),pt.setValue(C,"batchingIdTexture",z._indirectTexture,L),pt.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&pt.setValue(C,"batchingColorTexture",z._colorsTexture,L));const $n=Q.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&_e.update(z,Q,hn),(_i||Te.receiveShadow!==z.receiveShadow)&&(Te.receiveShadow=z.receiveShadow,pt.setValue(C,"receiveShadow",z.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Ot.envMapIntensity.value=U.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=R_()),_i&&(pt.setValue(C,"toneMappingExposure",w.toneMappingExposure),Te.needsLights&&Jd(Ot,Wi),de&&G.fog===!0&&Re.refreshFogUniforms(Ot,de),Re.refreshMaterialUniforms(Ot,G,ke,me,S.state.transmissionRenderTarget[M.id]),_a.upload(C,fA(Te),Ot,L)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(_a.upload(C,fA(Te),Ot,L),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&pt.setValue(C,"center",z.center),pt.setValue(C,"modelViewMatrix",z.modelViewMatrix),pt.setValue(C,"normalMatrix",z.normalMatrix),pt.setValue(C,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Lt=G.uniformsGroups;for(let ei=0,Xi=Lt.length;ei<Xi;ei++){const mA=Lt[ei];xe.update(mA,hn),xe.bind(mA,hn)}}return hn}function Jd(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function $d(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(M,U,Q){const G=_.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),_.get(M.texture).__webglTexture=U,_.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){const Q=_.get(M);Q.__webglFramebuffer=U,Q.__useDefaultFramebuffer=U===void 0};const ef=C.createFramebuffer();this.setRenderTarget=function(M,U=0,Q=0){k=M,P=U,N=Q;let G=null,z=!1,de=!1;if(M){const fe=_.get(M);if(fe.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(C.FRAMEBUFFER,fe.__webglFramebuffer),V.copy(M.viewport),O.copy(M.scissor),ie=M.scissorTest,le.viewport(V),le.scissor(O),le.setScissorTest(ie),H=-1;return}else if(fe.__webglFramebuffer===void 0)L.setupRenderTarget(M);else if(fe.__hasExternalTextures)L.rebindTextures(M,_.get(M.texture).__webglTexture,_.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Qe=M.depthTexture;if(fe.__boundDepthTexture!==Qe){if(Qe!==null&&_.has(Qe)&&(M.width!==Qe.image.width||M.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(M)}}const Se=M.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(de=!0);const Pe=_.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Pe[U])?G=Pe[U][Q]:G=Pe[U],z=!0):M.samples>0&&L.useMultisampledRTT(M)===!1?G=_.get(M).__webglMultisampledFramebuffer:Array.isArray(Pe)?G=Pe[Q]:G=Pe,V.copy(M.viewport),O.copy(M.scissor),ie=M.scissorTest}else V.copy(Y).multiplyScalar(ke).floor(),O.copy(ae).multiplyScalar(ke).floor(),ie=oe;if(Q!==0&&(G=ef),le.bindFramebuffer(C.FRAMEBUFFER,G)&&le.drawBuffers(M,G),le.viewport(V),le.scissor(O),le.setScissorTest(ie),z){const fe=_.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,fe.__webglTexture,Q)}else if(de){const fe=U;for(let Se=0;Se<M.textures.length;Se++){const Pe=_.get(M.textures[Se]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Se,Pe.__webglTexture,Q,fe)}}else if(M!==null&&Q!==0){const fe=_.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fe.__webglTexture,Q)}H=-1},this.readRenderTargetPixels=function(M,U,Q,G,z,de,ye,fe=0){if(!(M&&M.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=_.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se){le.bindFramebuffer(C.FRAMEBUFFER,Se);try{const Pe=M.textures[fe],Qe=Pe.format,qe=Pe.type;if(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+fe),!Oe.textureFormatReadable(Qe)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(qe)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-G&&Q>=0&&Q<=M.height-z&&C.readPixels(U,Q,G,z,Ae.convert(Qe),Ae.convert(qe),de)}finally{const Pe=k!==null?_.get(k).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(M,U,Q,G,z,de,ye,fe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=_.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se)if(U>=0&&U<=M.width-G&&Q>=0&&Q<=M.height-z){le.bindFramebuffer(C.FRAMEBUFFER,Se);const Pe=M.textures[fe],Qe=Pe.format,qe=Pe.type;if(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+fe),!Oe.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ie=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ie),C.bufferData(C.PIXEL_PACK_BUFFER,de.byteLength,C.STREAM_READ),C.readPixels(U,Q,G,z,Ae.convert(Qe),Ae.convert(qe),0);const ht=k!==null?_.get(k).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,ht);const wt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await af(C,wt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ie),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,de),C.deleteBuffer(Ie),C.deleteSync(wt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,Q=0){const G=Math.pow(2,-Q),z=Math.floor(M.image.width*G),de=Math.floor(M.image.height*G),ye=U!==null?U.x:0,fe=U!==null?U.y:0;L.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,Q,0,0,ye,fe,z,de),le.unbindTexture()};const tf=C.createFramebuffer(),nf=C.createFramebuffer();this.copyTextureToTexture=function(M,U,Q=null,G=null,z=0,de=0){let ye,fe,Se,Pe,Qe,qe,Ie,ht,wt;const Mt=M.isCompressedTexture?M.mipmaps[de]:M.image;if(Q!==null)ye=Q.max.x-Q.min.x,fe=Q.max.y-Q.min.y,Se=Q.isBox3?Q.max.z-Q.min.z:1,Pe=Q.min.x,Qe=Q.min.y,qe=Q.isBox3?Q.min.z:0;else{const Ot=Math.pow(2,-z);ye=Math.floor(Mt.width*Ot),fe=Math.floor(Mt.height*Ot),M.isDataArrayTexture?Se=Mt.depth:M.isData3DTexture?Se=Math.floor(Mt.depth*Ot):Se=1,Pe=0,Qe=0,qe=0}G!==null?(Ie=G.x,ht=G.y,wt=G.z):(Ie=0,ht=0,wt=0);const ut=Ae.convert(U.format),Ft=Ae.convert(U.type);let Te;U.isData3DTexture?(L.setTexture3D(U,0),Te=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(L.setTexture2DArray(U,0),Te=C.TEXTURE_2D_ARRAY):(L.setTexture2D(U,0),Te=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);const Jt=C.getParameter(C.UNPACK_ROW_LENGTH),tt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),hn=C.getParameter(C.UNPACK_SKIP_PIXELS),Tn=C.getParameter(C.UNPACK_SKIP_ROWS),_i=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Mt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Mt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pe),C.pixelStorei(C.UNPACK_SKIP_ROWS,Qe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,qe);const Wi=M.isDataArrayTexture||M.isData3DTexture,pt=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const Ot=_.get(M),$n=_.get(U),Lt=_.get(Ot.__renderTarget),ei=_.get($n.__renderTarget);le.bindFramebuffer(C.READ_FRAMEBUFFER,Lt.__webglFramebuffer),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let Xi=0;Xi<Se;Xi++)Wi&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_.get(M).__webglTexture,z,qe+Xi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_.get(U).__webglTexture,de,wt+Xi)),C.blitFramebuffer(Pe,Qe,ye,fe,Ie,ht,ye,fe,C.DEPTH_BUFFER_BIT,C.NEAREST);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||_.has(M)){const Ot=_.get(M),$n=_.get(U);le.bindFramebuffer(C.READ_FRAMEBUFFER,tf),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,nf);for(let Lt=0;Lt<Se;Lt++)Wi?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ot.__webglTexture,z,qe+Lt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ot.__webglTexture,z),pt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$n.__webglTexture,de,wt+Lt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,$n.__webglTexture,de),z!==0?C.blitFramebuffer(Pe,Qe,ye,fe,Ie,ht,ye,fe,C.COLOR_BUFFER_BIT,C.NEAREST):pt?C.copyTexSubImage3D(Te,de,Ie,ht,wt+Lt,Pe,Qe,ye,fe):C.copyTexSubImage2D(Te,de,Ie,ht,Pe,Qe,ye,fe);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else pt?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(Te,de,Ie,ht,wt,ye,fe,Se,ut,Ft,Mt.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(Te,de,Ie,ht,wt,ye,fe,Se,ut,Mt.data):C.texSubImage3D(Te,de,Ie,ht,wt,ye,fe,Se,ut,Ft,Mt):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,de,Ie,ht,ye,fe,ut,Ft,Mt.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,de,Ie,ht,Mt.width,Mt.height,ut,Mt.data):C.texSubImage2D(C.TEXTURE_2D,de,Ie,ht,ye,fe,ut,Ft,Mt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Jt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,hn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Tn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,_i),de===0&&U.generateMipmaps&&C.generateMipmap(Te),le.unbindTexture()},this.initRenderTarget=function(M){_.get(M).__webglFramebuffer===void 0&&L.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?L.setTextureCube(M,0):M.isData3DTexture?L.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?L.setTexture2DArray(M,0):L.setTexture2D(M,0),le.unbindTexture()},this.resetState=function(){P=0,N=0,k=null,le.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}const I_=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Eo,AddEquation:ci,AddOperation:uu,AdditiveAnimationBlendMode:pu,AdditiveBlending:cr,AgXToneMapping:gc,AlphaFormat:Ec,AlwaysCompare:wu,AlwaysDepth:Ea,AlwaysStencilFunc:Kl,AnimationAction:dd,AnimationClip:vo,AnimationMixer:fd,ArcCurve:Uu,ArrayCamera:hd,AttachedBindMode:Yl,BackSide:Gt,BasicDepthPacking:gu,BezierInterpolant:td,Bone:wr,BooleanKeyframeTrack:Gi,Box2:md,Box3:Fn,BoxGeometry:Is,BufferAttribute:Ut,BufferGeometry:yt,ByteType:xc,Cache:Ln,Camera:qc,CanvasTexture:Vo,CapsuleGeometry:mr,CatmullRomCurve3:Ou,CineonToneMapping:pc,CircleGeometry:Go,ClampToEdgeWrapping:gn,Color:De,ColorKeyframeTrack:Xc,ColorManagement:Je,ConeGeometry:Li,ConstantAlphaFactor:cu,ConstantColorFactor:ou,CubeCamera:Ad,CubeDepthTexture:Nu,CubeReflectionMapping:fi,CubeRefractionMapping:Ni,CubeTexture:Fc,CubeUVReflectionMapping:yr,CubicBezierCurve:Vc,CubicBezierCurve3:Fu,CubicInterpolant:$u,CullFaceBack:Wl,CullFaceFront:Wh,CullFaceNone:Qh,Curve:En,CurvePath:Vu,CustomBlending:jh,CustomToneMapping:mc,CylinderGeometry:In,Data3DTexture:Pu,DataArrayTexture:Ic,DataTexture:Er,DefaultLoadingManager:sd,DepthFormat:On,DepthStencilFormat:Ai,DepthTexture:Es,DetachedBindMode:du,DirectionalLight:rr,DiscreteInterpolant:ed,DoubleSide:tn,DstAlphaFactor:nu,DstColorFactor:su,EllipseCurve:Ho,EqualCompare:xu,EqualDepth:Ta,EquirectangularReflectionMapping:pa,EquirectangularRefractionMapping:ma,Euler:an,EventDispatcher:mi,ExternalTexture:kc,ExtrudeGeometry:Qo,FileLoader:jc,Float32BufferAttribute:et,FloatType:sn,FogExp2:Oo,FrontSide:Nn,Frustum:ko,GLSL3:Zl,GreaterCompare:bu,GreaterDepth:Pa,GreaterEqualCompare:Bo,GreaterEqualDepth:Ca,Group:bt,HalfFloatType:Un,HemisphereLight:od,IcosahedronGeometry:Wo,ImageBitmapLoader:cd,ImageLoader:rd,ImageUtils:Tu,InstancedBufferAttribute:fo,InstancedMesh:po,IntType:So,InterleavedBuffer:Bc,InterleavedBufferAttribute:ws,Interpolant:Vi,InterpolateBezier:ql,InterpolateDiscrete:ys,InterpolateLinear:xs,InterpolateSmooth:ga,KeepStencilOp:Ti,KeyframeTrack:An,Layers:Uo,LessCompare:yu,LessDepth:Sa,LessEqualCompare:Lo,LessEqualDepth:Bi,Light:Pr,Line:zo,LineBasicMaterial:Nc,LineCurve:Gc,LineCurve3:ku,LineLoop:Bu,LineSegments:Lu,LinearFilter:Et,LinearInterpolant:Wc,LinearMipmapLinearFilter:vn,LinearMipmapNearestFilter:Ks,LinearSRGBColorSpace:Qt,LinearToneMapping:dc,LinearTransfer:ur,Loader:Qi,LoaderUtils:ms,LoadingManager:id,LoopOnce:Tc,LoopPingPong:fu,LoopRepeat:Cc,Material:Kt,MathUtils:st,Matrix3:Xe,Matrix4:Ge,MaxEquation:Zh,Mesh:$e,MeshBasicMaterial:Nt,MeshDepthMaterial:Ku,MeshDistanceMaterial:Zu,MeshPhongMaterial:qu,MeshPhysicalMaterial:Sn,MeshStandardMaterial:Jn,MeshToonMaterial:Ci,MinEquation:Kh,MirroredRepeatWrapping:Ar,MixOperation:hu,MultiplyBlending:jl,MultiplyOperation:wo,NearestFilter:Rt,NearestMipmapLinearFilter:ds,NearestMipmapNearestFilter:yc,NeutralToneMapping:vc,NeverCompare:_u,NeverDepth:wa,NoBlending:Bn,NoColorSpace:Yn,NoToneMapping:xn,NormalAnimationBlendMode:Do,NormalBlending:Di,NotEqualCompare:Mu,NotEqualDepth:Ra,NumberKeyframeTrack:Fi,Object3D:mt,ObjectSpaceNormalMap:vu,OctahedronGeometry:Xo,OneFactor:$h,OneMinusConstantAlphaFactor:Au,OneMinusConstantColorFactor:lu,OneMinusDstAlphaFactor:iu,OneMinusDstColorFactor:ru,OneMinusSrcAlphaFactor:Ma,OneMinusSrcColorFactor:tu,OrthographicCamera:Rr,PCFShadowMap:qs,PCFSoftShadowMap:Xh,PMREMGenerator:sc,Path:ec,PerspectiveCamera:Vt,Plane:li,PlaneGeometry:gi,PointLight:Kc,Points:Oc,PointsMaterial:Uc,PolyhedronGeometry:Sr,PropertyBinding:it,PropertyMixer:ud,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:zu,Quaternion:Ht,QuaternionKeyframeTrack:ki,QuaternionLinearInterpolant:nd,R11_EAC_Format:Fa,RED_GREEN_RGTC2_Format:oo,RED_RGTC1_Format:ro,REVISION:Mo,RG11_EAC_Format:za,RGBAFormat:rn,RGBAIntegerFormat:Io,RGBA_ASTC_10x10_Format:$a,RGBA_ASTC_10x5_Format:Ka,RGBA_ASTC_10x6_Format:Za,RGBA_ASTC_10x8_Format:Ja,RGBA_ASTC_12x10_Format:eo,RGBA_ASTC_12x12_Format:to,RGBA_ASTC_4x4_Format:Ga,RGBA_ASTC_5x4_Format:Ha,RGBA_ASTC_5x5_Format:Qa,RGBA_ASTC_6x5_Format:Wa,RGBA_ASTC_6x6_Format:Xa,RGBA_ASTC_8x5_Format:ja,RGBA_ASTC_8x6_Format:Ya,RGBA_ASTC_8x8_Format:qa,RGBA_BPTC_Format:no,RGBA_ETC2_EAC_Format:Oa,RGBA_PVRTC_2BPPV1_Format:Ba,RGBA_PVRTC_4BPPV1_Format:La,RGBA_S3TC_DXT1_Format:Js,RGBA_S3TC_DXT3_Format:$s,RGBA_S3TC_DXT5_Format:er,RGBFormat:Sc,RGB_BPTC_SIGNED_Format:io,RGB_BPTC_UNSIGNED_Format:so,RGB_ETC1_Format:Na,RGB_ETC2_Format:Ua,RGB_PVRTC_2BPPV1_Format:Da,RGB_PVRTC_4BPPV1_Format:Ia,RGB_S3TC_DXT1_Format:Zs,RGFormat:Ui,RGIntegerFormat:Ro,RawShaderMaterial:Yu,Ray:Rs,Raycaster:pd,RedFormat:xr,RedIntegerFormat:Po,ReinhardToneMapping:fc,RenderTarget:Cu,RepeatWrapping:pi,ReverseSubtractEquation:qh,SIGNED_R11_EAC_Format:ka,SIGNED_RED_GREEN_RGTC2_Format:lo,SIGNED_RED_RGTC1_Format:ao,SIGNED_RG11_EAC_Format:Va,SRGBColorSpace:Pt,SRGBTransfer:rt,Scene:Iu,ShaderChunk:je,ShaderLib:pn,ShaderMaterial:jt,Shape:Tr,ShapeGeometry:jo,ShapeUtils:Dn,ShortType:bc,Skeleton:Fo,SkinnedMesh:Mr,Source:No,Sphere:wn,SphereGeometry:qn,SplineCurve:Qc,SpotLight:ld,Sprite:uo,SpriteMaterial:ho,SrcAlphaFactor:ba,SrcAlphaSaturateFactor:au,SrcColorFactor:eu,StaticDrawUsage:Ao,StringKeyframeTrack:Hi,SubtractEquation:Yh,SubtractiveBlending:Xl,TangentSpaceNormalMap:br,Texture:St,TextureLoader:ad,TorusGeometry:Cr,Triangle:nn,TriangleFanDrawMode:co,TriangleStripDrawMode:Pc,TrianglesDrawMode:mu,UVMapping:_c,Uint16BufferAttribute:Dc,Uint32BufferAttribute:Lc,UniformsLib:he,UniformsUtils:ju,UnsignedByteType:qt,UnsignedInt101111Type:wc,UnsignedInt248Type:_s,UnsignedInt5999Type:Mc,UnsignedIntType:Mn,UnsignedShort4444Type:To,UnsignedShort5551Type:Co,UnsignedShortType:vs,VSMShadowMap:us,Vector2:$,Vector3:I,Vector4:vt,VectorKeyframeTrack:zi,WebGLCoordinateSystem:_n,WebGLCubeRenderTarget:$c,WebGLRenderTarget:bn,WebGLRenderer:Md,WebGLUtils:bd,WebGPUCoordinateSystem:bs,WebXRController:va,WrapAroundEnding:hr,ZeroCurvatureEnding:Ri,ZeroFactor:Jh,ZeroSlopeEnding:Ii,createCanvasElement:Eu,error:Ne,log:fr,warn:Ce,warnOnce:pr},Symbol.toStringTag,{value:"Module"})),D_={Common:"#b5c7da",Uncommon:"#64e4a1",Rare:"#5cbaff",Epic:"#be8cff",Legendary:"#f8c86d",Mythical:"#ff728e",Divine:"#fff0bd"},L_=JSON.parse('[{"id":"fireball","name":"Ember Lance","icon":"flame","description":"Conjure and launch a small sphere of fire.","category":"Magic","baseRank":"Uncommon"},{"id":"water-drop","name":"Water Drop","icon":"drop","description":"Create a small amount of clean water.","category":"Magic","baseRank":"Common"},{"id":"lightning","name":"Stormcaller","icon":"bolt","description":"Discharge electricity toward a target.","category":"Magic","baseRank":"Rare"},{"id":"wind-gust","name":"Gale Palm","icon":"wind","description":"Produce a short burst of wind.","category":"Magic","baseRank":"Uncommon"},{"id":"stone-spike","name":"Earthfang","icon":"stone","description":"Raise a small spike of earth.","category":"Magic","baseRank":"Uncommon"},{"id":"frost-touch","name":"Winter’s Kiss","icon":"snow","description":"Cool an object through direct contact.","category":"Magic","baseRank":"Uncommon"},{"id":"light","name":"Wisp Light","icon":"spark","description":"Create a light that follows you.","category":"Magic","baseRank":"Common"},{"id":"mist","name":"Veil of Mist","icon":"drop","description":"Generate a thin layer of mist.","category":"Magic","baseRank":"Common"},{"id":"ember","name":"Ember","icon":"flame","description":"Create a tiny enduring flame.","category":"Magic","baseRank":"Common"},{"id":"gravity","name":"Gravitic Grasp","icon":"orbit","description":"Briefly increase the weight of a small object.","category":"Magic","baseRank":"Epic"},{"id":"barrier","name":"Aegis Ward","icon":"shield","description":"Create a temporary magical barrier.","category":"Magic","baseRank":"Rare"},{"id":"mana-absorption","name":"Aether Siphon","icon":"orbit","description":"Absorb a small amount of ambient magical energy.","category":"Magic","baseRank":"Rare"},{"id":"crimson-dragonfire","name":"Crimson Dragonfire","icon":"flame","description":"Unleash a concentrated torrent of dragonlike flame; consumes substantial mana.","category":"Magic","baseRank":"Legendary"},{"id":"frost-sovereign","name":"Frost Sovereign","icon":"snow","description":"Create a field of biting frost that slows foes and freezes exposed water.","category":"Magic","baseRank":"Legendary"},{"id":"heavenfall-thunder","name":"Heavenfall Thunder","icon":"bolt","description":"Call a devastating lightning strike on a visible point within range.","category":"Magic","baseRank":"Mythical"},{"id":"void-rend","name":"Void Rend","icon":"orbit","description":"Tear open a brief spatial rift that damages targets in its path.","category":"Magic","baseRank":"Mythical"},{"id":"astral-dominion","name":"Astral Dominion","icon":"spark","description":"Shape multiple streams of raw mana into coordinated magical attacks.","category":"Magic","baseRank":"Mythical"},{"id":"celestial-inferno","name":"Celestial Inferno","icon":"flame","description":"Ignite a broad area with intense magical fire at a steep mana cost.","category":"Magic","baseRank":"Mythical"},{"id":"swordsmanship","name":"Blade Adept","icon":"sword","description":"Improve familiarity with swords and basic sword techniques.","category":"Combat","baseRank":"Common"},{"id":"archery","name":"Hawkeye Archery","icon":"bow","description":"Improve accuracy with a bow.","category":"Combat","baseRank":"Common"},{"id":"shield-mastery","name":"Ironbulwark","icon":"shield","description":"Improve control when blocking with shields.","category":"Combat","baseRank":"Uncommon"},{"id":"quick-step","name":"Phantom Step","icon":"step","description":"Move a short distance with a quick burst of speed.","category":"Combat","baseRank":"Uncommon"},{"id":"stone-skin","name":"Stonehide","icon":"stone","description":"Temporarily harden the outer layer of your skin.","category":"Combat","baseRank":"Uncommon"},{"id":"heavy-strike","name":"Titan Strike","icon":"hammer","description":"Deliver a deliberate strike with greater force.","category":"Combat","baseRank":"Uncommon"},{"id":"parry","name":"Silver Parry","icon":"sword","description":"Improve the timing of defensive weapon movements.","category":"Combat","baseRank":"Uncommon"},{"id":"throwing","name":"Throwing","icon":"hand","description":"Improve accuracy when throwing small objects.","category":"Combat","baseRank":"Common"},{"id":"balance","name":"Balance","icon":"step","description":"Maintain footing more easily.","category":"Combat","baseRank":"Common"},{"id":"grip","name":"Grip","icon":"hand","description":"Hold weapons and tools more securely.","category":"Combat","baseRank":"Common"},{"id":"sprint","name":"Sprint","icon":"wind","description":"Briefly increase your running speed.","category":"Combat","baseRank":"Common"},{"id":"impact-guard","name":"Shock Ward","icon":"shield","description":"Reduce the force of a single physical impact.","category":"Combat","baseRank":"Uncommon"},{"id":"moonveil-blade","name":"Moonveil Blade","icon":"sword","description":"Release a crescent of magical force from a weapon swing.","category":"Combat","baseRank":"Epic"},{"id":"crimson-edge","name":"Crimson Edge","icon":"sword","description":"Infuse a blade with penetrating crimson mana for a short time.","category":"Combat","baseRank":"Legendary"},{"id":"ninefold-blade","name":"Ninefold Blade","icon":"sword","description":"Execute a sequence of rapid, precise cuts with demanding stamina cost.","category":"Combat","baseRank":"Legendary"},{"id":"titanbreaker","name":"Titanbreaker","icon":"hammer","description":"Channel an overwhelming blow that can fracture heavy defenses.","category":"Combat","baseRank":"Mythical"},{"id":"last-bastion","name":"Last Bastion","icon":"shield","description":"Create a powerful temporary ward around yourself and nearby allies.","category":"Combat","baseRank":"Legendary"},{"id":"starfall-archer","name":"Starfall Archer","icon":"bow","description":"Guide a mana-infused arrow through a curved trajectory toward a visible target.","category":"Combat","baseRank":"Legendary"},{"id":"storage","name":"Storage","icon":"box","description":"Store small nonliving objects within a separate magical space.","category":"Utility","baseRank":"Uncommon"},{"id":"cleaning","name":"Cleaning","icon":"spark","description":"Remove dirt and minor impurities from surfaces.","category":"Utility","baseRank":"Common"},{"id":"thread","name":"Thread","icon":"thread","description":"Create and manipulate thin magical threads.","category":"Utility","baseRank":"Uncommon"},{"id":"pebble-creation","name":"Pebble Creation","icon":"stone","description":"Create a handful of tiny stones.","category":"Utility","baseRank":"Common"},{"id":"sticky-hands","name":"Sticky Hands","icon":"hand","description":"Improve your grip on surfaces and objects.","category":"Utility","baseRank":"Common"},{"id":"glowing-fingernails","name":"Glowing Fingernails","icon":"spark","description":"Make your fingernails glow faintly.","category":"Utility","baseRank":"Common"},{"id":"drying","name":"Drying","icon":"wind","description":"Remove a small amount of moisture from fabric.","category":"Utility","baseRank":"Common"},{"id":"minor-repair","name":"Minor Repair","icon":"hammer","description":"Restore small damaged objects.","category":"Utility","baseRank":"Uncommon"},{"id":"marking","name":"Marking","icon":"gem","description":"Leave a small visible magical mark on a surface.","category":"Utility","baseRank":"Common"},{"id":"warming","name":"Warming","icon":"flame","description":"Gently warm a small object.","category":"Utility","baseRank":"Common"},{"id":"sorting","name":"Sorting","icon":"box","description":"Identify differences between similar objects.","category":"Utility","baseRank":"Common"},{"id":"float","name":"Float","icon":"wind","description":"Briefly reduce the effect of gravity on yourself.","category":"Utility","baseRank":"Rare"},{"id":"wayfarer-s-gate","name":"Wayfarer’s Gate","icon":"orbit","description":"Open a short-lived passage to a nearby location you can clearly perceive.","category":"Utility","baseRank":"Legendary"},{"id":"aether-forge","name":"Aether Forge","icon":"hammer","description":"Shape raw mana into temporary simple tools and weapons.","category":"Utility","baseRank":"Epic"},{"id":"vault-of-echoes","name":"Vault of Echoes","icon":"box","description":"Preserve a limited collection of objects within a stable magical vault.","category":"Utility","baseRank":"Legendary"},{"id":"appraisal","name":"Appraisal","icon":"eye","description":"Identify basic properties of objects and creatures.","category":"Knowledge","baseRank":"Uncommon"},{"id":"memory","name":"Memory","icon":"book","description":"Improve your ability to remember information.","category":"Knowledge","baseRank":"Uncommon"},{"id":"language","name":"Language","icon":"book","description":"Understand unfamiliar spoken languages more easily.","category":"Knowledge","baseRank":"Uncommon"},{"id":"prediction","name":"Moment’s Foresight","icon":"clock","description":"Occasionally anticipate an approaching movement.","category":"Knowledge","baseRank":"Epic"},{"id":"mana-sight","name":"Aether Sight","icon":"eye","description":"Perceive faint traces of magical energy.","category":"Knowledge","baseRank":"Uncommon"},{"id":"map-sense","name":"Map Sense","icon":"orbit","description":"Improve your sense of direction.","category":"Knowledge","baseRank":"Common"},{"id":"calculation","name":"Calculation","icon":"book","description":"Perform simple mental calculations more easily.","category":"Knowledge","baseRank":"Common"},{"id":"reading","name":"Reading","icon":"book","description":"Improve reading speed and comprehension.","category":"Knowledge","baseRank":"Common"},{"id":"copy","name":"Mirror Art","icon":"hand","description":"Temporarily reproduce a simple observed action.","category":"Knowledge","baseRank":"Epic"},{"id":"observation","name":"Observation","icon":"eye","description":"Notice small changes in your surroundings.","category":"Knowledge","baseRank":"Common"},{"id":"scent-recognition","name":"Scent Recognition","icon":"paw","description":"Recognize familiar scents.","category":"Knowledge","baseRank":"Common"},{"id":"echo-recall","name":"Echo Recall","icon":"music","description":"Recall a recently heard sound.","category":"Knowledge","baseRank":"Common"},{"id":"chronicle-of-ages","name":"Chronicle of Ages","icon":"book","description":"Recall studied information with exceptional clarity.","category":"Knowledge","baseRank":"Legendary"},{"id":"oracle-s-glimpse","name":"Oracle’s Glimpse","icon":"eye","description":"Perceive several likely immediate outcomes of an action; none are guaranteed.","category":"Knowledge","baseRank":"Mythical"},{"id":"arcane-codex","name":"Arcane Codex","icon":"book","description":"Read the structure of familiar spells and identify their casting requirements.","category":"Knowledge","baseRank":"Legendary"},{"id":"regeneration","name":"Vital Renewal","icon":"heart","description":"Gradually recover from minor physical injuries.","category":"Life","baseRank":"Rare"},{"id":"healing-touch","name":"Merciful Touch","icon":"heart","description":"Restore minor injuries through physical contact.","category":"Life","baseRank":"Uncommon"},{"id":"cooking","name":"Cooking","icon":"pot","description":"Improve your understanding of food preparation.","category":"Life","baseRank":"Common"},{"id":"plant-growth","name":"Plant Growth","icon":"leaf","description":"Accelerate the growth of small plants.","category":"Life","baseRank":"Uncommon"},{"id":"rest","name":"Rest","icon":"moon","description":"Recover slightly faster while sleeping.","category":"Life","baseRank":"Common"},{"id":"herbalism","name":"Herbalism","icon":"leaf","description":"Recognize common useful herbs.","category":"Life","baseRank":"Common"},{"id":"smithing","name":"Smithing","icon":"hammer","description":"Improve familiarity with metalworking.","category":"Life","baseRank":"Common"},{"id":"fishing","name":"Fishing","icon":"drop","description":"Improve your ability to fish.","category":"Life","baseRank":"Common"},{"id":"tailoring","name":"Tailoring","icon":"thread","description":"Improve basic sewing and garment repair.","category":"Life","baseRank":"Common"},{"id":"breath-control","name":"Breath Control","icon":"wind","description":"Improve control of your breathing.","category":"Life","baseRank":"Common"},{"id":"poison-resistance","name":"Venom Ward","icon":"shield","description":"Reduce the effects of certain mild poisons.","category":"Life","baseRank":"Uncommon"},{"id":"soothing-voice","name":"Soothing Voice","icon":"music","description":"Speak with a calmer, more reassuring tone.","category":"Life","baseRank":"Common"},{"id":"phoenix-renewal","name":"Phoenix Renewal","icon":"heart","description":"Rapidly recover from serious nonfatal injuries at a substantial resource cost.","category":"Life","baseRank":"Mythical"},{"id":"saint-s-benediction","name":"Saint’s Benediction","icon":"heart","description":"Heal multiple nearby allies and ease common harmful conditions.","category":"Life","baseRank":"Legendary"},{"id":"verdant-dominion","name":"Verdant Dominion","icon":"leaf","description":"Guide existing plants into protective barriers and useful shapes.","category":"Life","baseRank":"Legendary"},{"id":"soul-sight","name":"Soulseer","icon":"eye","description":"Perceive faint traces of spiritual energy.","category":"Spirit","baseRank":"Rare"},{"id":"monster-taming","name":"Beast Covenant","icon":"paw","description":"Improve your ability to build trust with certain creatures.","category":"Spirit","baseRank":"Rare"},{"id":"silence","name":"Silent Veil","icon":"moon","description":"Reduce sound produced by your movements.","category":"Spirit","baseRank":"Common"},{"id":"spirit-lantern","name":"Wraithlight","icon":"spark","description":"Create a light visible to certain spiritual beings.","category":"Spirit","baseRank":"Uncommon"},{"id":"dream-recall","name":"Dream Recall","icon":"moon","description":"Remember dreams more clearly.","category":"Spirit","baseRank":"Common"},{"id":"soul-whisper","name":"Whisper of Souls","icon":"music","description":"Sense faint echoes of nearby spiritual presences.","category":"Spirit","baseRank":"Epic"},{"id":"calm-mind","name":"Calm Mind","icon":"heart","description":"Maintain concentration during mild distractions.","category":"Spirit","baseRank":"Common"},{"id":"night-vision","name":"Nocturne Sight","icon":"eye","description":"See more clearly in low light.","category":"Spirit","baseRank":"Uncommon"},{"id":"lucky-charm","name":"Lucky Charm","icon":"gem","description":"Conjure a small decorative magical charm.","category":"Spirit","baseRank":"Common"},{"id":"feather-fall","name":"Sylph’s Descent","icon":"wind","description":"Slow a short fall.","category":"Spirit","baseRank":"Uncommon"},{"id":"sense-danger","name":"Omen Sense","icon":"eye","description":"Occasionally notice signs of approaching danger.","category":"Spirit","baseRank":"Rare"},{"id":"spirit-thread","name":"Astral Thread","icon":"thread","description":"Create a faint thread of spiritual energy.","category":"Spirit","baseRank":"Rare"},{"id":"soulbound-pact","name":"Soulbound Pact","icon":"paw","description":"Form a mutual magical pact with a willing compatible creature.","category":"Spirit","baseRank":"Legendary"},{"id":"astral-projection","name":"Astral Projection","icon":"moon","description":"Temporarily separate awareness from the body while remaining tethered to it.","category":"Spirit","baseRank":"Mythical"},{"id":"spirit-sovereignty","name":"Spirit Sovereignty","icon":"spark","description":"Communicate with and command consenting lesser spirits through mana.","category":"Spirit","baseRank":"Legendary"},{"id":"hero","name":"Hero","icon":"sword","description":"Receive a divine blessing that accelerates combat learning, strengthens resolve and grants affinity for holy magic.","category":"Divine","baseRank":"Divine"},{"id":"sword-master","name":"Sword Master","icon":"sword","description":"Gain extraordinary sword control, precise instincts and accelerated mastery of sword techniques.","category":"Divine","baseRank":"Divine"},{"id":"archmage","name":"Archmage","icon":"book","description":"Receive vast magical aptitude, enhanced mana control and exceptional learning across spell disciplines.","category":"Divine","baseRank":"Divine"},{"id":"saint","name":"Saint","icon":"heart","description":"Gain exceptional healing aptitude and the ability to cast powerful restorative blessings.","category":"Divine","baseRank":"Divine"},{"id":"dragon-sovereign","name":"Dragon Sovereign","icon":"flame","description":"Gain draconic magical affinity, enhanced elemental resistance and the ability to channel a burst of dragonfire.","category":"Divine","baseRank":"Divine"},{"id":"lord-of-shadows","name":"Lord of Shadows","icon":"moon","description":"Shape nearby shadows into temporary constructs and conceal your presence in darkness.","category":"Divine","baseRank":"Divine"},{"id":"spirit-king","name":"Spirit King","icon":"paw","description":"Perceive spirits clearly and establish powerful voluntary spiritual contracts.","category":"Divine","baseRank":"Divine"},{"id":"fateweaver","name":"Fateweaver","icon":"thread","description":"Sense immediate threads of possibility and briefly guide one uncertain outcome, within strict limits.","category":"Divine","baseRank":"Divine"},{"id":"celestial-guardian","name":"Celestial Guardian","icon":"shield","description":"Manifest a radiant protective ward and gain exceptional defensive affinity.","category":"Divine","baseRank":"Divine"},{"id":"worldwalker","name":"Worldwalker","icon":"orbit","description":"Gain exceptional spatial affinity and teleport a limited distance to a visible safe point.","category":"Divine","baseRank":"Divine"},{"id":"sage-of-the-first-light","name":"Sage of the First Light","icon":"eye","description":"Analyze mana patterns with unusual precision and gain extraordinary magical comprehension.","category":"Divine","baseRank":"Divine"},{"id":"divine-artificer","name":"Divine Artificer","icon":"hammer","description":"Receive divine aptitude for crafting and shape mana into simple temporary artifacts.","category":"Divine","baseRank":"Divine"},{"id":"beast-sovereign","name":"Beast Sovereign","icon":"paw","description":"Understand the intent of many creatures and develop exceptional aptitude for earning their trust.","category":"Divine","baseRank":"Divine"},{"id":"starborn-oracle","name":"Starborn Oracle","icon":"clock","description":"Receive fleeting visions of possible immediate futures with substantial concentration and mana costs.","category":"Divine","baseRank":"Divine"},{"id":"queen-s-grace","name":"Queen’s Grace","icon":"spark","description":"Radiate a calming divine presence and gain exceptional aptitude for supportive magic; cannot override free will.","category":"Divine","baseRank":"Divine"},{"id":"eternal-flame","name":"Eternal Flame","icon":"flame","description":"Conjure a sustained divine flame and gain extraordinary affinity for fire magic.","category":"Divine","baseRank":"Divine"}]'),wd={rankColors:D_,skills:L_},_o=wd.rankColors,eA=wd.skills,Kn=new Map(eA.map(s=>[s.id,s])),B_=["All Skills","Divine",...new Set(eA.map(s=>s.category).filter(s=>s!=="Divine"))];function N_(s,e){const t=s.trim().toLocaleLowerCase();return eA.filter(n=>(e==="All Skills"||(e==="Divine"?n.baseRank==="Divine":n.category===e))&&n.name.toLocaleLowerCase().includes(t))}const U_={file:"fireball.webp",fallback:"flame",installed:!1},O_={file:"lightning.webp",fallback:"bolt",installed:!1},F_={file:"light.webp",fallback:"spark",installed:!1},k_={file:"mist.webp",fallback:"drop",installed:!1},z_={file:"ember.webp",fallback:"flame",installed:!1},V_={file:"gravity.webp",fallback:"orbit",installed:!1},G_={file:"barrier.webp",fallback:"shield",installed:!1},H_={file:"swordsmanship.webp",fallback:"sword",installed:!1},Q_={file:"archery.webp",fallback:"bow",installed:!1},W_={file:"parry.webp",fallback:"sword",installed:!1},X_={file:"throwing.webp",fallback:"hand",installed:!1},j_={file:"balance.webp",fallback:"step",installed:!1},Y_={file:"grip.webp",fallback:"hand",installed:!1},q_={file:"sprint.webp",fallback:"wind",installed:!1},K_={file:"titanbreaker.webp",fallback:"hammer",installed:!1},Z_={file:"storage.webp",fallback:"box",installed:!1},J_={file:"cleaning.webp",fallback:"spark",installed:!1},$_={file:"thread.webp",fallback:"thread",installed:!1},ey={file:"drying.webp",fallback:"wind",installed:!1},ty={file:"marking.webp",fallback:"gem",installed:!1},ny={file:"warming.webp",fallback:"flame",installed:!1},iy={file:"sorting.webp",fallback:"box",installed:!1},sy={file:"float.webp",fallback:"wind",installed:!1},ry={file:"appraisal.webp",fallback:"eye",installed:!1},ay={file:"memory.webp",fallback:"book",installed:!1},oy={file:"language.webp",fallback:"book",installed:!1},ly={file:"prediction.webp",fallback:"clock",installed:!1},cy={file:"calculation.webp",fallback:"book",installed:!1},Ay={file:"reading.webp",fallback:"book",installed:!1},hy={file:"copy.webp",fallback:"hand",installed:!1},uy={file:"observation.webp",fallback:"eye",installed:!1},dy={file:"regeneration.webp",fallback:"heart",installed:!1},fy={file:"cooking.webp",fallback:"pot",installed:!1},py={file:"rest.webp",fallback:"moon",installed:!1},my={file:"herbalism.webp",fallback:"leaf",installed:!1},gy={file:"smithing.webp",fallback:"hammer",installed:!1},vy={file:"fishing.webp",fallback:"drop",installed:!1},_y={file:"tailoring.webp",fallback:"thread",installed:!1},yy={file:"silence.webp",fallback:"moon",installed:!1},xy={file:"hero.webp",fallback:"sword",installed:!1},by={file:"archmage.webp",fallback:"book",installed:!1},My={file:"saint.webp",fallback:"heart",installed:!1},wy={file:"fateweaver.webp",fallback:"thread",installed:!1},Ey={file:"worldwalker.webp",fallback:"orbit",installed:!1},Sy={fireball:U_,"water-drop":{file:"water-drop.webp",fallback:"drop",installed:!1},lightning:O_,"wind-gust":{file:"wind-gust.webp",fallback:"wind",installed:!1},"stone-spike":{file:"stone-spike.webp",fallback:"stone",installed:!1},"frost-touch":{file:"frost-touch.webp",fallback:"snow",installed:!1},light:F_,mist:k_,ember:z_,gravity:V_,barrier:G_,"mana-absorption":{file:"mana-absorption.webp",fallback:"orbit",installed:!1},"crimson-dragonfire":{file:"crimson-dragonfire.webp",fallback:"flame",installed:!1},"frost-sovereign":{file:"frost-sovereign.webp",fallback:"snow",installed:!1},"heavenfall-thunder":{file:"heavenfall-thunder.webp",fallback:"bolt",installed:!1},"void-rend":{file:"void-rend.webp",fallback:"orbit",installed:!1},"astral-dominion":{file:"astral-dominion.webp",fallback:"spark",installed:!1},"celestial-inferno":{file:"celestial-inferno.webp",fallback:"flame",installed:!1},swordsmanship:H_,archery:Q_,"shield-mastery":{file:"shield-mastery.webp",fallback:"shield",installed:!1},"quick-step":{file:"quick-step.webp",fallback:"step",installed:!1},"stone-skin":{file:"stone-skin.webp",fallback:"stone",installed:!1},"heavy-strike":{file:"heavy-strike.webp",fallback:"hammer",installed:!1},parry:W_,throwing:X_,balance:j_,grip:Y_,sprint:q_,"impact-guard":{file:"impact-guard.webp",fallback:"shield",installed:!1},"moonveil-blade":{file:"moonveil-blade.webp",fallback:"sword",installed:!1},"crimson-edge":{file:"crimson-edge.webp",fallback:"sword",installed:!1},"ninefold-blade":{file:"ninefold-blade.webp",fallback:"sword",installed:!1},titanbreaker:K_,"last-bastion":{file:"last-bastion.webp",fallback:"shield",installed:!1},"starfall-archer":{file:"starfall-archer.webp",fallback:"bow",installed:!1},storage:Z_,cleaning:J_,thread:$_,"pebble-creation":{file:"pebble-creation.webp",fallback:"stone",installed:!1},"sticky-hands":{file:"sticky-hands.webp",fallback:"hand",installed:!1},"glowing-fingernails":{file:"glowing-fingernails.webp",fallback:"spark",installed:!1},drying:ey,"minor-repair":{file:"minor-repair.webp",fallback:"hammer",installed:!1},marking:ty,warming:ny,sorting:iy,float:sy,"wayfarer-s-gate":{file:"wayfarer-s-gate.webp",fallback:"orbit",installed:!1},"aether-forge":{file:"aether-forge.webp",fallback:"hammer",installed:!1},"vault-of-echoes":{file:"vault-of-echoes.webp",fallback:"box",installed:!1},appraisal:ry,memory:ay,language:oy,prediction:ly,"mana-sight":{file:"mana-sight.webp",fallback:"eye",installed:!1},"map-sense":{file:"map-sense.webp",fallback:"orbit",installed:!1},calculation:cy,reading:Ay,copy:hy,observation:uy,"scent-recognition":{file:"scent-recognition.webp",fallback:"paw",installed:!1},"echo-recall":{file:"echo-recall.webp",fallback:"music",installed:!1},"chronicle-of-ages":{file:"chronicle-of-ages.webp",fallback:"book",installed:!1},"oracle-s-glimpse":{file:"oracle-s-glimpse.webp",fallback:"eye",installed:!1},"arcane-codex":{file:"arcane-codex.webp",fallback:"book",installed:!1},regeneration:dy,"healing-touch":{file:"healing-touch.webp",fallback:"heart",installed:!1},cooking:fy,"plant-growth":{file:"plant-growth.webp",fallback:"leaf",installed:!1},rest:py,herbalism:my,smithing:gy,fishing:vy,tailoring:_y,"breath-control":{file:"breath-control.webp",fallback:"wind",installed:!1},"poison-resistance":{file:"poison-resistance.webp",fallback:"shield",installed:!1},"soothing-voice":{file:"soothing-voice.webp",fallback:"music",installed:!1},"phoenix-renewal":{file:"phoenix-renewal.webp",fallback:"heart",installed:!1},"saint-s-benediction":{file:"saint-s-benediction.webp",fallback:"heart",installed:!1},"verdant-dominion":{file:"verdant-dominion.webp",fallback:"leaf",installed:!1},"soul-sight":{file:"soul-sight.webp",fallback:"eye",installed:!1},"monster-taming":{file:"monster-taming.webp",fallback:"paw",installed:!1},silence:yy,"spirit-lantern":{file:"spirit-lantern.webp",fallback:"spark",installed:!1},"dream-recall":{file:"dream-recall.webp",fallback:"moon",installed:!1},"soul-whisper":{file:"soul-whisper.webp",fallback:"music",installed:!1},"calm-mind":{file:"calm-mind.webp",fallback:"heart",installed:!1},"night-vision":{file:"night-vision.webp",fallback:"eye",installed:!1},"lucky-charm":{file:"lucky-charm.webp",fallback:"gem",installed:!1},"feather-fall":{file:"feather-fall.webp",fallback:"wind",installed:!1},"sense-danger":{file:"sense-danger.webp",fallback:"eye",installed:!1},"spirit-thread":{file:"spirit-thread.webp",fallback:"thread",installed:!1},"soulbound-pact":{file:"soulbound-pact.webp",fallback:"paw",installed:!1},"astral-projection":{file:"astral-projection.webp",fallback:"moon",installed:!1},"spirit-sovereignty":{file:"spirit-sovereignty.webp",fallback:"spark",installed:!1},hero:xy,"sword-master":{file:"sword-master.webp",fallback:"sword",installed:!1},archmage:by,saint:My,"dragon-sovereign":{file:"dragon-sovereign.webp",fallback:"flame",installed:!1},"lord-of-shadows":{file:"lord-of-shadows.webp",fallback:"moon",installed:!1},"spirit-king":{file:"spirit-king.webp",fallback:"paw",installed:!1},fateweaver:wy,"celestial-guardian":{file:"celestial-guardian.webp",fallback:"shield",installed:!1},worldwalker:Ey,"sage-of-the-first-light":{file:"sage-of-the-first-light.webp",fallback:"eye",installed:!1},"divine-artificer":{file:"divine-artificer.webp",fallback:"hammer",installed:!1},"beast-sovereign":{file:"beast-sovereign.webp",fallback:"paw",installed:!1},"starborn-oracle":{file:"starborn-oracle.webp",fallback:"clock",installed:!1},"queen-s-grace":{file:"queen-s-grace.webp",fallback:"spark",installed:!1},"eternal-flame":{file:"eternal-flame.webp",fallback:"flame",installed:!1}},Ih={flame:"M12 2C13 8 20 9 20 16a8 8 0 0 1-16 0c0-4 3-7 5-9 0 4 1 5 2 5 3-3 3-7 1-10Z M12 14c3 3 4 4 3 6a3 3 0 0 1-6 0c0-2 2-4 3-6Z",drop:"M12 2C9 7 4 12 4 16a8 8 0 0 0 16 0c0-4-5-9-8-14Z M8 16c0 3 2 4 4 4",bolt:"M13 2 4 14h7l-1 8 10-13h-7l1-7Z",wind:"M2 8h14a3 3 0 1 0-3-3 M2 12h18a2 2 0 1 1-2 2 M3 16h9a3 3 0 1 1-3 3",stone:"M3 17 8 5l7-3 6 8-2 10-12 1Z M8 5l4 8 9-3 M12 13l7 7",snow:"M12 2v20 M3 7l18 10 M3 17 21 7 M9 3l3 3 3-3 M9 21l3-3 3 3 M3 10l4-1-1-4 M21 14l-4 1 1 4",sword:"M4 20 18 4l3-1-1 4L6 21 M4 16l4 4 M2 22l3-3",bow:"M4 3c11 0 17 6 17 17L4 3Z M3 21 21 3 M16 3h5v5",shield:"M12 2 21 6v7c0 4-4 7-9 9-5-2-9-5-9-9V6Z M12 6v12 M7 11h10",heart:"M12 21 3 12C-2 5 7 1 12 8c5-7 14-3 9 4Z M5 13h4l2-4 2 7 2-3h4",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",box:"M3 7 12 3l9 4v12l-9 3-9-3Z M3 7l9 4 9-4 M12 11v11 M7 5l9 4",thread:"M3 3c16 0 16 18 0 18 M21 3C5 3 5 21 21 21 M12 2v20",leaf:"M3 20C1 5 13 2 21 3c1 11-5 19-18 17Z M3 20 17 7",spark:"M12 2 14 9l8 3-8 3-2 7-2-7-8-3 8-3Z M4 3v5 M2 5h5",moon:"M20 16A9 9 0 1 1 9 3a8 8 0 0 0 11 13Z M19 3v6 M16 6h6",book:"M12 6C8 2 3 3 2 5v15c4-2 7-2 10 1 3-3 6-3 10-1V5c-1-2-6-3-10 1Z M12 6v15",hammer:"M4 3h13l3 4-3 4H4Z M10 11v11h4V11",hand:"M7 12V5a2 2 0 0 1 4 0v5-7a2 2 0 0 1 4 0v7-5a2 2 0 0 1 4 0v9c0 5-4 8-8 8-4 0-7-4-8-7s2-4 4-1Z",paw:"M8 11c-3 0-4-5-1-6s4 5 1 6Z M16 11c3 0 4-5 1-6s-4 5-1 6Z M3 13c-3-1-2-5 0-5s4 6 0 5Z M21 13c3-1 2-5 0-5s-4 6 0 5Z M5 19c0-3 4-7 7-7s7 4 7 7-4 2-7 2-7 1-7-2Z",orbit:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z M2 12c0-4 20-4 20 0s-20 4-20 0Z M12 2v20",clock:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z M12 5v7l4 3",pot:"M4 9h16l-2 10H6Z M2 12h2 M20 12h2 M6 6h12 M10 3h4 M9 9V7 M15 9V7",step:"M8 2c3 0 3 5 1 7-3 3-5 2-5-1S6 2 8 2Z M17 13c3 0 4 4 2 7-2 3-5 2-5-1s1-6 3-6Z",music:"M9 18V4l12-2v14 M9 18c0 4-7 4-7 0s7-4 7 0Z M21 16c0 4-7 4-7 0s7-4 7 0Z",gem:"M3 7 8 2h8l5 5-9 15Z M3 7h18 M8 2l4 20 4-20"},Ed=Sy;function Sd(s,e,t,n,i){const r=_o[e.baseRank];let a=0;for(const l of e.id)a=a*31+l.charCodeAt(0)>>>0;s.save(),s.translate(t+i/2,n+i/2),s.scale(i/128,i/128);const o=s.createRadialGradient(0,0,4,0,0,65);o.addColorStop(0,r+"75"),o.addColorStop(.65,r+"22"),o.addColorStop(1,r+"00"),s.fillStyle=o,s.fillRect(-64,-64,128,128),s.strokeStyle=r+"77",s.lineWidth=1;for(const l of[43,49])s.beginPath(),s.arc(0,0,l,0,2*Math.PI),s.stroke();s.save(),s.rotate(a%8*Math.PI/16);for(let l=0;l<8;l++)s.rotate(Math.PI/4),s.fillStyle=r+(l%2?"80":"ce"),s.fillRect(-1.15,-54,2.3,2.3);s.restore(),s.scale(3,3),s.translate(-12,-12),s.shadowColor=r,s.shadowBlur=13,s.strokeStyle=r,s.lineWidth=1.18,s.lineCap="round",s.lineJoin="round",s.stroke(new Path2D(Ih[Ed[e.id]?.fallback??e.icon]??Ih.spark)),s.restore()}function Td(s,e){const t=Ed[s.id];if(!t?.installed)return;const n=new Image;n.onload=()=>e(n),n.src=`./assets/skills/${t.file}`}const ar=240,or=286;class Ty{constructor(e,t,n){this.skill=e,this.face.width=ar,this.face.height=or,this.texture=new Vo(this.face),this.texture.colorSpace=Pt,this.mesh=new $e(t,new Nt({map:this.texture,transparent:!0,depthWrite:!1,toneMapped:!1,side:tn})),this.mesh.name="Skill card: "+e.id,this.paint(),Td(e,i=>{this.disposed||(this.illustration=i,this.paint(),n())})}skill;mesh;home=new I;face=document.createElement("canvas");texture;selected=!1;illustration;disposed=!1;select(e){this.selected!==e&&(this.selected=e,this.paint())}paint(){const e=this.face.getContext("2d"),t=_o[this.skill.baseRank];e.clearRect(0,0,ar,or),e.save();const n=e.createLinearGradient(0,0,0,or);n.addColorStop(0,"#172c50df"),n.addColorStop(.45,"#0e2143d7"),n.addColorStop(1,"#090f25f2"),e.fillStyle=n,e.beginPath(),e.roundRect(13,13,214,260,6),e.fill(),e.shadowBlur=this.skill.baseRank==="Divine"?23:15,e.shadowColor=t,e.strokeStyle=t,e.lineWidth=3,e.stroke(),e.shadowBlur=0,e.strokeStyle=t+"77",e.lineWidth=1,e.strokeRect(19,19,202,248);for(const[i,r,a,o]of[[21,21,1,1],[219,21,-1,1],[21,265,1,-1],[219,265,-1,-1]])e.beginPath(),e.moveTo(i,r+o*22),e.lineTo(i,r+o*6),e.lineTo(i+a*6,r),e.lineTo(i+a*22,r),e.stroke();this.illustration?e.drawImage(this.illustration,29,28,182,182):Sd(e,this.skill,18,19,204),e.strokeStyle=t+"55",e.beginPath(),e.moveTo(32,218),e.lineTo(208,218),e.stroke(),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#f7f1ff",e.font="700 19px Georgia, serif",e.fillText(this.skill.name,ar/2,244,193),this.selected&&(e.shadowBlur=10,e.shadowColor="#ffe6a7",e.lineWidth=3,e.strokeStyle="#ffe6a7",e.strokeRect(5,5,230,276),e.shadowBlur=0,e.fillStyle="#ffe6a7",e.beginPath(),e.arc(208,39,13,0,Math.PI*2),e.fill(),e.fillStyle="#2a1a14",e.font="bold 18px sans-serif",e.fillText("✓",208,39)),e.restore(),this.texture.needsUpdate=!0}dispose(){this.disposed=!0,this.mesh.removeFromParent(),this.mesh.material.dispose(),this.texture.dispose()}}class Cy{constructor(e,t){this.invalidate=t,this.root.name="Library of Souls",this.particlesGeometry.setAttribute("position",new Ut(this.positions,3)),this.particles=new Oc(this.particlesGeometry,new jt({transparent:!0,depthWrite:!1,depthTest:!1,blending:cr,uniforms:{alpha:{value:.85}},vertexShader:"void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize=9.; }",fragmentShader:"uniform float alpha; void main(){float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(1.,.78,.38,alpha*pow(max(0.,1.-r),2.));}"})),this.particles.visible=!1,this.particles.frustumCulled=!1,this.particles.renderOrder=16;const n=new Nt({color:10934783,transparent:!0,opacity:.52,depthWrite:!1,toneMapped:!1});for(const i of[.24,.35,.5]){const r=new $e(new Cr(i,.007,5,42),n);r.rotation.x=-Math.PI/2,this.circle.add(r)}this.circle.visible=!1,this.root.add(this.particles,this.circle),e.add(this.root)}invalidate;root=new bt;circle=new bt;geometry=new gi(1,or/ar);ray=new pd;pointer=new $;target=new I;aim=new I;roll=new Ht;bounds=new md;yAxis=new I(0,1,0);particlesGeometry=new yt;positions=new Float32Array(144);particles;origin=new I;cards=[];activeId;hoverId;since=0;departure;acquiredAt=-1/0;columns=6;stage;show(e,t,n){this.clear(),this.stage=e,this.columns=n,this.circle.visible=!0,this.since=performance.now(),this.cards=t.map(i=>new Ty(i,this.geometry,this.invalidate));for(const i of this.cards)this.root.add(i.mesh)}decorate(e,t){this.activeId=e;for(const n of this.cards)n.select(t.has(n.skill.id))}hover(e){this.hoverId=e}clear(){for(const e of this.cards)e.dispose();this.cards=[],this.stage=void 0,this.particles.visible=!1,this.circle.visible=!1,this.activeId=this.hoverId=void 0,this.departure=void 0,this.acquiredAt=-1/0}dissolve(){this.departure=performance.now()}acquire(e){const t=this.cards.find(n=>n.skill.id===e);t&&(this.origin.copy(t.mesh.position),this.acquiredAt=performance.now())}pick(e,t,n){this.root.updateWorldMatrix(!0,!0),this.pointer.set(e/innerWidth*2-1,1-t/innerHeight*2),this.ray.setFromCamera(this.pointer,n);const i=this.ray.intersectObjects(this.cards.map(r=>r.mesh),!1)[0]?.object;return this.cards.find(r=>r.mesh===i)?.skill.id}positionSoul(e,t){if(!this.stage)return;if(this.stage.isConnected){const o=this.stage.getBoundingClientRect();this.bounds.min.set(o.left,o.top),this.bounds.max.set(o.right,o.bottom)}e.updateMatrixWorld();const n=(this.bounds.min.x+this.bounds.max.x)/2,i=this.bounds.max.y-21,r=4.3,a=r*Math.tan(st.degToRad(e.fov/2));this.target.set((2*n/innerWidth-1)*a*e.aspect,(1-2*i/innerHeight)*a,-r),e.localToWorld(this.target),t.copy(this.target),this.circle.position.copy(t),this.circle.position.y-=.24}update(e,t,n,i){if(!this.stage||!this.cards.length)return 0;const r=this.bounds.max.x-this.bounds.min.x,a=this.bounds.max.y-this.bounds.min.y,o=r/(this.columns+.76),l=a/3,c=Math.max(16,Math.min(o*.97,l*.95*ar/or)),A=Math.tan(st.degToRad(e.fov/2)),h=this.departure===void 0?0:st.clamp((n-this.departure)/450,0,1);this.cards.forEach((f,g)=>{const p=g%this.columns,m=Math.floor(g/this.columns),y=p-(this.columns-1)/2,b=y/(this.columns/2),x=f.skill.id===this.activeId,S=this.bounds.min.x+r/2+y*o+Math.sign(y)*o*.36,T=i?0:Math.sin((n-this.since)*.002+g*.34)*2.7,R=this.bounds.min.y+l*(m+.5)-b*b*12+T,v=2.5-Math.abs(b)*.74-(x?.24:0),w=v*A;this.target.set((2*S/innerWidth-1)*w*e.aspect,(1-2*R/innerHeight)*w,-v),e.localToWorld(this.target),f.home.copy(this.target),f.mesh.position.copy(f.home).lerp(t,h*h*.35),f.mesh.quaternion.copy(e.quaternion).multiply(this.roll.setFromAxisAngle(this.yAxis,b*.3));const B=2*w*c/innerHeight;f.mesh.scale.setScalar(B*(x?1.09:1)*(1-h*.72)),f.mesh.renderOrder=x?14:10;const P=i?1:st.clamp((n-this.since-g*21)/310,0,1);f.mesh.material.opacity=P*(1-h);const N=this.hoverId===f.skill.id?1.45:x?1.23:1;f.mesh.material.color.setRGB(N,N,N),f.mesh.updateMatrixWorld()});const u=(n-this.acquiredAt)/750,d=(n-this.since)/760;if(this.particles.visible=!i&&(u<1.22||h>0||d<1),this.particles.visible){for(let f=0;f<48;f++){const g=f*2.39996;if(u<1.22){const p=st.clamp(u-f/180,0,1);this.aim.copy(this.origin).lerp(t,p),this.aim.y+=Math.sin(p*Math.PI)*.32;const m=Math.sin(p*Math.PI)*.09;this.aim.x+=Math.cos(g)*m,this.aim.y+=Math.sin(g)*m}else{const p=this.cards[f%this.cards.length].home;this.aim.copy(p).lerp(t,h||Math.max(0,1-d)),this.aim.x+=Math.cos(g)*.11,this.aim.y+=Math.sin(g)*.13}this.aim.toArray(this.positions,f*3)}this.particlesGeometry.attributes.position.needsUpdate=!0}return i?0:Math.max(0,1-Math.abs(u-1)*5)}}function Py(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new yt;let c=0;for(let A=0;A<s.length;++A){const h=s[A];let u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,A),c+=d}}if(t){let A=0;const h=[];for(let u=0;u<s.length;++u){const d=s[u].index;for(let f=0;f<d.count;++f)h.push(d.getX(f)+A);A+=s[u].attributes.position.count}l.setIndex(h)}for(const A in r){const h=Dh(r[A]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;l.setAttribute(A,h)}for(const A in a){const h=a[A][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[A]=[];for(let u=0;u<h;++u){const d=[];for(let g=0;g<a[A].length;++g)d.push(a[A][g][u]);const f=Dh(d);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;l.morphAttributes[A].push(f)}}return l}function Dh(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const A=s[c];if(e===void 0&&(e=A.array.constructor),e!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=A.itemSize),t!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=A.normalized),n!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=A.gpuType),i!==A.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*t}const a=new e(r),o=new Ut(a,t,n);let l=0;for(let c=0;c<s.length;++c){const A=s[c];if(A.isInterleavedBufferAttribute){const h=l/t;for(let u=0,d=A.count;u<d;u++)for(let f=0;f<t;f++){const g=A.getComponent(u,f);o.setComponent(u+h,f,g)}}else a.set(A.array,l);l+=A.count*t}return i!==void 0&&(o.gpuType=i),o}function Lh(s,e){if(e===mu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===co||e===Pc){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===co)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Ry(s){const e=new Map,t=new Map,n=s.clone();return Cd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Cd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Cd(s.children[n],e.children[n],t)}class Ko extends Qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ny(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Wy(t)}),this.register(function(t){return new Xy(t)}),this.register(function(t){return new jy(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new ky(t)}),this.register(function(t){return new zy(t)}),this.register(function(t){return new Vy(t)}),this.register(function(t){return new By(t)}),this.register(function(t){return new Gy(t)}),this.register(function(t){return new Oy(t)}),this.register(function(t){return new Qy(t)}),this.register(function(t){return new Hy(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new Bh(t,Ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bh(t,Ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yy(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ms.extractUrlBase(e);a=ms.resolveURL(c,this.path)}else a=ms.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new jc(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(A){t(A),r.manager.itemEnd(e)},o)}catch(A){o(A)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Pd){try{a[Ze.KHR_BINARY_GLTF]=new qy(e)}catch(h){i&&i(h);return}r=JSON.parse(a[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new lx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let A=0;A<this.pluginCallbacks.length;A++){const h=this.pluginCallbacks[A](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let A=0;A<r.extensionsUsed.length;++A){const h=r.extensionsUsed[A],u=r.extensionsRequired||[];switch(h){case Ze.KHR_MATERIALS_UNLIT:a[h]=new Ly;break;case Ze.KHR_DRACO_MESH_COMPRESSION:a[h]=new Ky(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:a[h]=new Zy;break;case Ze.KHR_MESH_QUANTIZATION:a[h]=new Jy;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Iy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Tt(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Dy{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const A=new De(16777215);l.color!==void 0&&A.setRGB(l.color[0],l.color[1],l.color[2],Qt);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new rr(A),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Kc(A),c.distance=h;break;case"spot":c=new ld(A),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Rn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Ly{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){const i=[];e.color=new De(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(i)}}class By{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Tt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Ny{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new $(r,r)}return Promise.all(i)}}class Uy{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Tt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Oy{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class Fy{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Pt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class ky{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class zy{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],Qt),Promise.all(i)}}class Vy{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Tt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}}class Gy{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],Qt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Pt)),Promise.all(i)}}class Hy{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class Qy{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class Wy{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Xy{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class jy{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Bh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,A=i.count,h=i.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(A,h,u,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(A*h);return a.decodeGltfBuffer(new Uint8Array(d),A,h,u,i.mode,i.filter),d})})}else return null}}class Yy{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==ln.TRIANGLES&&c.mode!==ln.TRIANGLE_STRIP&&c.mode!==ln.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(A=>(l[c]=A,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const A=c.pop(),h=A.isGroup?A.children:[A],u=c[0].count,d=[];for(const f of h){const g=new Ge,p=new I,m=new Ht,y=new I(1,1,1),b=new po(f.geometry,f.material,u);for(let x=0;x<u;x++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),b.setMatrixAt(x,g.compose(p,m,y));for(const x in l)if(x==="_COLOR_0"){const S=l[x];b.instanceColor=new fo(S.array,S.itemSize,S.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&f.geometry.setAttribute(x,l[x]);mt.prototype.copy.call(b,f),this.parser.assignFinalMaterial(b),d.push(b)}return A.isGroup?(A.clear(),A.add(...d),A):d[0]}))}}const Pd="glTF",Xs=12,Nh={JSON:1313821514,BIN:5130562};class qy{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Xs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Xs,r=new DataView(e,Xs);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Nh.JSON){const c=new Uint8Array(e,Xs+a,o);this.content=n.decode(c)}else if(l===Nh.BIN){const c=Xs+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ky{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const A in a){const h=oc[A]||A.toLowerCase();o[h]=a[A]}for(const A in e.attributes){const h=oc[A]||A.toLowerCase();if(a[A]!==void 0){const u=n.accessors[e.attributes[A]],d=gs[u.componentType];c[h]=d.name,l[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(A){return new Promise(function(h,u){i.decodeDracoFile(A,function(d){for(const f in d.attributes){const g=d.attributes[f],p=l[f];p!==void 0&&(g.normalized=p)}h(d)},o,c,Qt,u)})})}}class Zy{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Jy{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}}class Rd extends Vi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,A=i-t,h=(n-t)/A,u=h*h,d=u*h,f=e*c,g=f-c,p=-2*d+3*u,m=d-u,y=1-p,b=m-u+h;for(let x=0;x!==o;x++){const S=a[g+x+o],T=a[g+x+l]*A,R=a[f+x+o],v=a[f+x]*A;r[x]=y*S+b*T+p*R+m*v}return r}}const $y=new Ht;class ex extends Rd{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return $y.fromArray(r).normalize().toArray(r),r}}const ln={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},gs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Uh={9728:Rt,9729:Et,9984:yc,9985:Ks,9986:ds,9987:vn},Oh={33071:gn,33648:Ar,10497:pi},Ul={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},oc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},oi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},tx={CUBICSPLINE:void 0,LINEAR:xs,STEP:ys},Ol={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function nx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Jn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),s.DefaultMaterial}function Si(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Rn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ix(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,A=e.length;c<A;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,A=e.length;c<A;c++){const h=e[c];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(u)}if(i){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(u)}if(r){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const A=c[0],h=c[1],u=c[2];return n&&(s.morphAttributes.position=A),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function sx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function rx(s){let e;const t=s.extensions&&s.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fl(t.attributes):e=s.indices+":"+Fl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Fl(s.targets[n]);return e}function Fl(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function lc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ax(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const ox=new Ge;class lx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Iy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new ad(this.options.manager):this.textureLoader=new cd(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Si(r,o,i),Rn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,A]of a.children.entries())r(A,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(ms.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Ul[i.type],o=gs[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Ut(c,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Ul[i.type],c=gs[i.componentType],A=c.BYTES_PER_ELEMENT,h=A*l,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0;let g,p;if(d&&d!==h){const m=Math.floor(u/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let b=t.cache.get(y);b||(g=new c(o,m*d,i.count*d/A),b=new Bc(g,d/A),t.cache.add(y,b)),p=new ws(b,l,u%d/A,f)}else o===null?g=new c(i.count*l):g=new c(o,u,i.count*l),p=new Ut(g,l,f);if(i.sparse!==void 0){const m=Ul.SCALAR,y=gs[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,S=new y(a[1],b,i.sparse.count*m),T=new c(a[2],x,i.sparse.count*l);o!==null&&(p=new Ut(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let R=0,v=S.length;R<v;R++){const w=S[R];if(p.setX(w,T[R*l]),l>=2&&p.setY(w,T[R*l+1]),l>=3&&p.setZ(w,T[R*l+2]),l>=4&&p.setW(w,T[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=f}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(A){A.flipY=!1,A.name=a.name||o.name||"",A.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(A.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return A.magFilter=Uh[u.magFilter]||Et,A.minFilter=Uh[u.minFilter]||vn,A.wrapS=Oh[u.wrapS]||pi,A.wrapT=Oh[u.wrapT]||pi,A.generateMipmaps=!A.isCompressedTexture&&A.minFilter!==Rt&&A.minFilter!==Et,i.associations.set(A,{textures:e}),A}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const u=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const A=Promise.resolve(l).then(function(h){return new Promise(function(u,d){let f=u;t.isImageBitmapLoader===!0&&(f=function(g){const p=new St(g);p.needsUpdate=!0,u(p)}),t.load(ms.resolveURL(h,r.path),f,void 0,d)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Rn(h,a),h.userData.mimeType=a.mimeType||ax(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=A,A}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Uc,Kt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Nc,Kt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Jn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[Ze.KHR_MATERIALS_UNLIT]){const h=i[Ze.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Qt),o.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Pt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=tn);const A=r.alphaMode||Ol.OPAQUE;if(A===Ol.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,A===Ol.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Nt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new $(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Nt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Nt){const h=r.emissiveFactor;o.emissive=new De().setRGB(h[0],h[1],h[2],Qt)}return r.emissiveTexture!==void 0&&a!==Nt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),Rn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Si(i,h,r),h})}createUniqueName(e){const t=it.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Fh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],A=rx(c),h=i[A];if(h)a.push(h.promise);else{let u;c.extensions&&c.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=Fh(new yt,c,t),i[A]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const A=a[l].material===void 0?nx(this.cache):this.getDependency("material",a[l].material);o.push(A)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),A=l[l.length-1],h=[];for(let d=0,f=A.length;d<f;d++){const g=A[d],p=a[d];let m;const y=c[d];if(p.mode===ln.TRIANGLES||p.mode===ln.TRIANGLE_STRIP||p.mode===ln.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Mr(g,y):new $e(g,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===ln.TRIANGLE_STRIP?m.geometry=Lh(m.geometry,Pc):p.mode===ln.TRIANGLE_FAN&&(m.geometry=Lh(m.geometry,co));else if(p.mode===ln.LINES)m=new Lu(g,y);else if(p.mode===ln.LINE_STRIP)m=new zo(g,y);else if(p.mode===ln.LINE_LOOP)m=new Bu(g,y);else if(p.mode===ln.POINTS)m=new Oc(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&sx(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Rn(m,r),p.extensions&&Si(i,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,f=h.length;d<f;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Si(i,h[0],r),h[0];const u=new bt;r.extensions&&Si(i,u,r),t.associations.set(u,{meshes:e});for(let d=0,f=h.length;d<f;d++)u.add(h[d]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(st.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Rr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Rn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let c=0,A=a.length;c<A;c++){const h=a[c];if(h){o.push(h);const u=new Ge;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Fo(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],A=[];for(let h=0,u=i.channels.length;h<u;h++){const d=i.channels[h],f=i.samplers[d.sampler],g=d.target,p=g.node,m=i.parameters!==void 0?i.parameters[f.input]:f.input,y=i.parameters!==void 0?i.parameters[f.output]:f.output;g.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(f),A.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(A)]).then(function(h){const u=h[0],d=h[1],f=h[2],g=h[3],p=h[4],m=[];for(let b=0,x=u.length;b<x;b++){const S=u[b],T=d[b],R=f[b],v=g[b],w=p[b];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const B=n._createAnimationTracks(S,T,R,v,w);if(B)for(let P=0;P<B.length;P++)m.push(B[P])}const y=new vo(r,void 0,m);return Rn(y,i),y})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,A=o.length;c<A;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const A=c[0],h=c[1],u=c[2];u!==null&&A.traverse(function(d){d.isSkinnedMesh&&d.bind(u,ox)});for(let d=0,f=h.length;d<f;d++)A.add(h[d]);if(A.userData.pivot!==void 0&&h.length>0){const d=A.userData.pivot,f=h[0];A.pivot=new I().fromArray(d),A.position.x-=d[0],A.position.y-=d[1],A.position.z-=d[2],f.position.set(0,0,0),delete A.userData.pivot}return A})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let A;if(r.isBone===!0?A=new wr:c.length>1?A=new bt:c.length===1?A=c[0]:A=new mt,A!==c[0])for(let h=0,u=c.length;h<u;h++)A.add(c[h]);if(r.name&&(A.userData.name=r.name,A.name=a),Rn(A,r),r.extensions&&Si(n,A,r),r.matrix!==void 0){const h=new Ge;h.fromArray(r.matrix),A.applyMatrix4(h)}else r.translation!==void 0&&A.position.fromArray(r.translation),r.rotation!==void 0&&A.quaternion.fromArray(r.rotation),r.scale!==void 0&&A.scale.fromArray(r.scale);if(!i.associations.has(A))i.associations.set(A,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(A);i.associations.set(A,{...h})}return i.associations.get(A).nodes=e,A}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new bt;n.name&&(r.name=i.createUniqueName(n.name)),Rn(r,n),n.extensions&&Si(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let A=0,h=l.length;A<h;A++){const u=l[A];u.parent!==null?r.add(Ry(u)):r.add(u)}const c=A=>{const h=new Map;for(const[u,d]of i.associations)(u instanceof Kt||u instanceof St)&&h.set(u,d);return A.traverse(u=>{const d=i.associations.get(u);d!=null&&h.set(u,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];oi[r.path]===oi.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let c;switch(oi[r.path]){case oi.weights:c=Fi;break;case oi.rotation:c=ki;break;case oi.translation:case oi.scale:c=zi;break;default:n.itemSize===1?c=Fi:c=zi;break}const A=i.interpolation!==void 0?tx[i.interpolation]:xs,h=this._getArrayFromAccessor(n);for(let u=0,d=l.length;u<d;u++){const f=new c(l[u]+"."+oi[r.path],t.array,h,A);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),a.push(f)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=lc(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ki?ex:Rd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function cx(s,e,t){const n=e.attributes,i=new Fn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const A=lc(gs[o.componentType]);i.min.multiplyScalar(A),i.max.multiplyScalar(A)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new I,l=new I;for(let c=0,A=r.length;c<A;c++){const h=r[c];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],d=u.min,f=u.max;if(d!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(f[2]))),u.normalized){const g=lc(gs[u.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new wn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Fh(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=oc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Je.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),Rn(s,e),cx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ix(s,e.targets,t):s})}class Id{constructor(e,t){this.root=e,this.mixer=new fd(e),this.clips=new Map(t.map(n=>[n.name,n])),this.mixer.addEventListener("finished",({action:n})=>{this.pendingCompletion=n})}root;mixer;clips;fading=new Map;current;pendingCompletion;has(e){return this.clips.has(e)}get speed(){return this.mixer.timeScale}set speed(e){this.mixer.timeScale=e}get playing(){return this.speed>0&&(this.current?.action.isRunning()===!0||this.fading.size>0)}get time(){return this.current?.action.time??0}get name(){return this.current?.action.getClip().name}get duration(){return this.current?.action.getClip().duration??0}play(e,{loop:t=!0,fade:n=.24,priority:i=0,restart:r=!1,complete:a}={}){const o=this.clips.get(e);if(!o||this.current&&i<this.current.priority)return!1;const l=this.mixer.clipAction(o),c=this.current?.action;return l===c&&!r||(this.fading.delete(l),l.reset().setEffectiveWeight(1).setEffectiveTimeScale(1).setLoop(t?Cc:Tc,t?1/0:1),l.clampWhenFinished=!t,l.play(),c&&c!==l&&(n>0?(c.crossFadeTo(l,n,!1),this.fading.set(c,n)):c.stop()),this.current={action:l,priority:i,complete:a},this.mixer.update(0)),!0}sample(e,t){this.rest(),this.play(e,{fade:0})&&(this.current.action.time=t,this.mixer.update(0))}update(e){this.mixer.update(e);for(const[n,i]of this.fading){const r=i-e*this.speed;r<=0?(n.stop(),this.fading.delete(n)):this.fading.set(n,r)}const t=this.pendingCompletion;if(this.pendingCompletion=void 0,t&&t===this.current?.action){const n=this.current.complete;this.current.priority=0,n?.()}}rest(){this.mixer.stopAllAction(),this.current=void 0,this.pendingCompletion=void 0,this.fading.clear()}dispose(){this.rest(),this.mixer.uncacheRoot(this.root)}}const Ax="assets/environments/divine/celestial-sanctuary/celestial-sanctuary.glb",Dd=.62,Ld=-4.3;async function hx(){const s=new Ko,e=document.getElementById("sanctuary-glb")?.textContent?.trim();if(!e)return s.loadAsync(`./${Ax}`);const t=Uint8Array.from(atob(e),n=>n.charCodeAt(0));return s.parseAsync(t.buffer,"")}function ux(s){if(!(s instanceof Jn))return s;const e=1-s.roughness;return new qu({name:s.name,color:s.color,emissive:s.emissive,shininess:9+e*64,specular:new De().lerpColors(new De(1578004),s.color,s.metalness*.64),opacity:s.opacity,transparent:s.transparent,side:s.side})}class dx{root=new bt;pending;constructor(e){this.root.name="Aeloria’s Celestial Sanctuary",e.add(this.root)}load(){return this.pending??=this.addModel().catch(e=>{throw this.pending=void 0,e})}async addModel(){const{scene:e}=await hx();e.updateMatrixWorld(!0);const t=new Map;if(e.traverse(r=>{if(!(r instanceof $e)||Array.isArray(r.material))return;const a=r.material,o=t.get(a)??[];o.push(r),t.set(a,o)}),t.size===0)throw new Error("The sanctuary contains no renderable architecture");const n=new bt;n.name="Approved sanctuary (batched by material)";for(const[r,a]of t){const o=a.map(A=>A.geometry.clone().applyMatrix4(A.matrixWorld)),l=Py(o),c=ux(r);if(l){const A=new $e(l,c);A.name=r.name,n.add(A)}else a.forEach((A,h)=>n.add(new $e(o[h].clone(),c)));for(const A of o)A.dispose()}this.root.add(n);const i=new Set;e.traverse(r=>{r instanceof $e&&i.add(r.geometry)});for(const r of i)r.dispose();for(const r of t.keys())r instanceof Jn&&r.dispose()}}const fx="assets/characters/aeloria/aeloria-rig.glb";class px{anchor=new bt;attention=new I;headPosition=new I;headPose=new Ht;look=new Ht;lookEuler=new an;castingHand=new I;head;hand;rig;animation;previousCue;reduced=!1;yaw=0;pitch=0;constructor(e){this.anchor.name="Aeloria",this.anchor.position.set(0,Dd+.003,Ld),e.add(this.anchor)}setVisible(e){this.anchor.visible=e}async load(){if(this.rig)return;const e=document.getElementById("aeloria-rig-glb")?.textContent,t=e?`data:model/gltf-binary;base64,${e}`:`./${fx}`,{scene:n,animations:i}=await new Ko().loadAsync(t);this.rig=n,this.anchor.add(n);const r=n.getObjectByName("Head");r instanceof wr&&(this.head=r),this.hand=n.getObjectByName("HandL")??n.getObjectByName("Hand.L"),n.traverse(a=>{a instanceof Mr&&(a.frustumCulled=!1)}),this.animation=new Id(n,i),this.animation.sample("idle",.7),this.headPose.copy(this.head?.quaternion??this.headPose)}ambient(e=!1){this.animation?.play(e?"breathe":"idle")}act(e,t,n=2,i){t||this.animation?.play(e,{loop:!1,priority:n,complete:()=>{this.ambient(),i?.()}})}setCue(e,t){e.gesture!==this.previousCue&&(this.previousCue=e.gesture,!t&&(e.gesture==="idle"||e.gesture==="breathe"?this.ambient(e.gesture==="breathe"):this.act(e.gesture==="blink"?"speak":e.gesture,!1,1)))}casting(e){const t=this.animation;if(e||!this.hand||!t?.name||!["present-library","manifest","blessing"].includes(t.name))return;const n=t.time/t.duration,i=st.smoothstep(n,.2,.4)*(1-st.smoothstep(n,.67,.96));return{position:this.hand.getWorldPosition(this.castingHand),strength:i}}update(e,t,n){if(!this.animation||!this.anchor.visible)return;if(this.head&&this.head.quaternion.copy(this.headPose),t){this.reduced||this.animation.sample("idle",.7),this.reduced=!0,this.head&&this.headPose.copy(this.head.quaternion);return}if(this.reduced&&this.ambient(),this.reduced=!1,this.animation.update(e),!this.head||!this.rig)return;this.headPose.copy(this.head.quaternion),n&&(this.head.getWorldPosition(this.headPosition),this.rig.worldToLocal(this.attention.copy(n)),this.rig.worldToLocal(this.headPosition),this.attention.sub(this.headPosition));const i=n?st.clamp(Math.atan2(this.attention.x,this.attention.z)*.48,-.22,.22):0,r=n?st.clamp(-Math.atan2(this.attention.y,Math.hypot(this.attention.x,this.attention.z))*.38,-.11,.11):0;this.yaw=st.damp(this.yaw,i,3,e),this.pitch=st.damp(this.pitch,r,3,e),this.head.quaternion.multiply(this.look.setFromEuler(this.lookEuler.set(this.pitch,this.yaw,0)))}}class mx{group=new bt;petals;motes;transform=new mt;active="ambient";constructor(e){const t=new Tr;t.moveTo(0,-.11),t.quadraticCurveTo(-.14,.04,-.035,.11),t.quadraticCurveTo(.09,.135,.101,.03),t.quadraticCurveTo(.086,-.055,0,-.11),this.petals=new po(new jo(t,6),new Nt({color:16777215,side:tn,transparent:!0,opacity:.8,depthWrite:!1}),24),this.motes=new po(new Xo(.022),new Nt({color:16777215}),34);for(let n=0;n<this.petals.count;n++)this.petals.setColorAt(n,new De(n%2?15767997:16761816));for(let n=0;n<this.motes.count;n++)this.motes.setColorAt(n,new De(n%3?15972197:16773857));this.petals.frustumCulled=this.motes.frustumCulled=!1,this.group.add(this.petals,this.motes),e.add(this.group)}show(e){this.active=e}update(e,t){this.draw(this.petals,e,!1),this.draw(this.motes,e,this.active==="gift",t)}draw(e,t,n,i){for(let r=0;r<e.count;r++){const a=r*2.39996+t*.35,o=(r*.61803+t*.14)%1,l=n?.3+.6*(1-o):this.active==="farewell"?1.35+r%8*.29:2.2+r%11*.58;this.transform.position.set(Math.cos(a)*l,n?.95+o*1.3:.25+3.7*(1-o),(n?-3.22:-1.55)+Math.sin(a)*l),i&&r%3===0&&this.transform.position.lerp(i.position,i.strength*.86),this.transform.rotation.set(a*1.1,a*.9,a*.6);const c=st.smoothstep(o,0,.12)*(1-st.smoothstep(o,.86,1)),A=.88+.12*Math.sin(t*1.7+r*2.41);this.transform.scale.setScalar(c*A*(this.active==="ambient"?.66:1)),this.transform.updateMatrix(),e.setMatrixAt(r,this.transform.matrix)}e.instanceMatrix.needsUpdate=!0}}const ui="bald";function Bd(s){return typeof s=="number"?[s,s,s]:s}const kl=s=>Array.isArray(s)&&s.length===3&&s.every(Number.isFinite);function gx(s){if(!s||typeof s!="object")return!1;const e=s;return kl(e.position)&&kl(e.rotationDegrees)&&(typeof e.scale=="number"||kl(e.scale))&&Bd(e.scale).every(t=>Number.isFinite(t)&&t>0)}function vx(s){let e=0,t=0;return s.traverse(n=>{if(!(n instanceof $e))return;e++;const i=n.geometry;t+=(i.index?.count??i.getAttribute("position")?.count??0)/3}),{meshes:e,triangles:Math.floor(t)}}function _x(s){const e=new Set;return s.traverse(t=>{if(t instanceof $e)for(const n of[t.material].flat())e.add(n)}),e}function ya(s){const e=new Set,t=new Set;s.traverse(r=>{r instanceof $e&&e.add(r.geometry),r instanceof Mr&&t.add(r.skeleton)});for(const r of t)r.dispose();const n=new Set;for(const r of _x(s)){for(const a of Object.values(r))a instanceof St&&n.add(a);r.dispose()}for(const r of e)r.dispose();const i=new Set;for(const r of n)typeof ImageBitmap<"u"&&r.image instanceof ImageBitmap&&i.add(r.image),r.dispose();for(const r of i)r.close();s.removeFromParent()}const yo=/^[a-z0-9][a-z0-9-]{0,79}$/,zl=/^assets\/characters\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.glb$/,kh=/^assets\/characters\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(?:webp|png|jpg)$/,yx=s=>Array.isArray(s)&&s.length===3&&s.every(Number.isFinite);function Nd(s){if(typeof s!="object"||!s)return!1;const e=s;return typeof e.baseModelId=="string"&&yo.test(e.baseModelId)&&typeof e.hairstyleId=="string"&&yo.test(e.hairstyleId)}const zh=document.getElementById("creator-standalone"),cc=zh?.textContent?JSON.parse(zh.textContent):void 0,tA=s=>cc?.assets[s]??`./${s}`;class xx{bases=new Map;hairstyles=new Map;async load(){try{const e=cc?cc.registry:await fetch(tA("assets/characters/creator-registry.json"),{signal:AbortSignal.timeout(8e3)}).then(t=>t.ok?t.json():void 0);if(!Array.isArray(e?.bases)||!Array.isArray(e?.hairstyles))return;for(const t of e.bases)t?.status==="ready"&&typeof t.id=="string"&&yo.test(t.id)&&typeof t.name=="string"&&typeof t.model=="string"&&zl.test(t.model)&&yx(t.anchor)&&(t.animatedModel===void 0||typeof t.animatedModel=="string"&&zl.test(t.animatedModel))&&(t.baldThumbnail===void 0||typeof t.baldThumbnail=="string"&&kh.test(t.baldThumbnail))&&(t.headBone===void 0||typeof t.headBone=="string")&&this.bases.set(t.id,t);for(const t of e.hairstyles){if(t?.status!=="ready"||typeof t.id!="string"||!yo.test(t.id)||t.id===ui||typeof t.name!="string"||typeof t.model!="string"||!zl.test(t.model)||typeof t.thumbnail!="string"||!kh.test(t.thumbnail)||!t.fits)continue;const n={};for(const i of this.bases.keys()){const r=Object.hasOwn(t.fits,i)?t.fits[i]:void 0;gx(r)&&(n[i]=r)}Object.keys(n).length&&this.hairstyles.set(t.id,{...t,fits:n})}}catch{}}defaultAppearance(){const e=this.bases.values().next().value;return e?{baseModelId:e.id,hairstyleId:ui}:void 0}supports(e){const t=this.hairstyles.get(e.hairstyleId)?.fits;return this.bases.has(e.baseModelId)&&(e.hairstyleId===ui||t!==void 0&&Object.hasOwn(t,e.baseModelId))}hairName(e){return e===ui?"Bald":this.hairstyles.get(e)?.name??e}}const bx=new Ko;async function Vh(s){const e=await bx.loadAsync(tA(s));if(vx(e.scene).meshes===0)throw ya(e.scene),new Error("The GLB contains no geometry.");return e}class Mx{constructor(e){this.registry=e,this.root.visible=!1,this.anchor.name="HairAnchor"}registry;root=new bt;models=new Map;hairstyles=new Map;anchor=new bt;activeBase;activeHair;motion;reduced=!0;idleVariation=18;sequence=0;clear(){this.sequence++,this.root.visible=!1,this.motion?.dispose(),this.motion=void 0,this.activeHair?.scene.removeFromParent(),this.anchor.removeFromParent(),this.activeBase?.scene.removeFromParent(),this.activeBase=this.activeHair=void 0}cancelSelection(){this.sequence++}get ready(){return this.activeBase!==void 0}update(e,t){if(!(!this.motion||!this.root.visible)&&(t!==this.reduced&&(this.reduced=t,t&&this.motion.sample("idle",.6)),!t)){if(this.idleVariation-=e,this.idleVariation<=0){this.idleVariation=23;const n=this.motion;n.play("relaxed",{loop:!1,fade:.55,complete:()=>n.play("idle",{fade:.55})})}this.motion.update(e)}}async select(e){if(!this.registry.supports(e))throw new Error("This hairstyle does not fit the selected base.");const t=++this.sequence,n=this.registry.bases.get(e.baseModelId),i=e.hairstyleId===ui?void 0:this.registry.hairstyles.get(e.hairstyleId),r=this.models.get(n.id),a=i&&this.hairstyles.get(i.id),[o,l]=await Promise.allSettled([r??Vh(n.animatedModel??n.model),a??(i?Vh(i.model):void 0)]),c=o.status==="fulfilled"?o.value:void 0,A=l.status==="fulfilled"?l.value:void 0;if(t!==this.sequence||!c||l.status==="rejected"){if(c&&!r&&ya(c.scene),A&&!a&&ya(A.scene),t===this.sequence)throw new Error("Could not load the selected appearance.");return!1}if(this.activeHair?.scene.removeFromParent(),this.activeBase!==c){this.motion?.dispose(),this.anchor.removeFromParent(),this.activeBase?.scene.removeFromParent(),this.root.add(c.scene),c.scene.add(this.anchor),this.anchor.position.fromArray(n.anchor),this.anchor.rotation.set(0,0,0),this.anchor.scale.setScalar(1);const h=n.headBone&&c.scene.getObjectByName(n.headBone);h instanceof wr&&h.attach(this.anchor),c.scene.traverse(u=>{u instanceof Mr&&(u.frustumCulled=!1)}),this.motion=new Id(c.scene,c.animations),this.motion.sample("idle",.6),this.reduced=!0,this.idleVariation=18}if(A&&i){const h=i.fits[n.id],[u,d,f]=h.rotationDegrees;A.scene.position.fromArray(h.position),A.scene.rotation.set(st.degToRad(u),st.degToRad(d),st.degToRad(f)),A.scene.scale.fromArray(Bd(h.scale)),this.anchor.add(A.scene),this.useCache(this.hairstyles,i.id,A,3)}return this.activeBase=c,this.activeHair=A,this.useCache(this.models,n.id,c,2),!0}useCache(e,t,n,i){if(e.delete(t),e.set(t,n),e.size<=i)return;const r=e.keys().next().value;ya(e.get(r).scene),e.delete(r)}}const wx=1250;class Ex{constructor(e){this.forms=e;for(const t of Object.values(e)){const n=t.clone();n.visible=!1,n.traverse(i=>{i instanceof $e&&(i.material=this.light,i.renderOrder=1)}),t.parent?.add(n),this.silhouettes.set(t,n)}}forms;light=new Nt({color:14085631,transparent:!0,blending:cr,depthWrite:!1});silhouettes=new Map;preview(e,t,n){const i=st.smoothstep(t,.38,.94);this.light.opacity=(1-st.smoothstep(t,.52,.94))*.84;for(const[r,a]of Object.entries(this.forms)){const o=this.silhouettes.get(a);a.visible=r===e&&i>0,o.visible=a.visible&&this.light.opacity>0,a.visible&&(a.scale.set(.18+.82*i,Math.max(.04,i),.18+.82*i),a.rotation.y=n,o.scale.copy(a.scale).multiplyScalar(1.02),o.rotation.copy(a.rotation))}}hide(){for(const e of Object.values(this.forms))e.visible=!1,this.silhouettes.get(e).visible=!1}}function Sx(s){const e=new s.Group;e.name="PlayerSoul";const t=new s.Mesh(new s.IcosahedronGeometry(.105,4),new s.MeshBasicMaterial({color:15334143}));e.add(t);const n=document.createElement("canvas");n.width=n.height=128;const i=n.getContext("2d"),r=i.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.14,"rgba(205,239,255,.9)"),r.addColorStop(.35,"rgba(110,184,255,.40)"),r.addColorStop(.7,"rgba(104,138,255,.08)"),r.addColorStop(1,"rgba(70,105,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128);const a=new s.CanvasTexture(n);a.colorSpace=s.SRGBColorSpace;function o(f,g,p){const m=new s.Sprite(new s.SpriteMaterial({map:a,color:p,transparent:!0,opacity:g,blending:s.AdditiveBlending,depthWrite:!1}));return m.scale.set(f,f,1),e.add(m),m}const l=o(.92,.85,10930943),c=o(.43,1,16777215),A=[];for(let f=0;f<24;f++){const g=o(.025+f%5*.006,.8,f%5===0?16770738:12967423);A.push(g)}const h=new s.PointLight(12245247,.6,2,2);e.add(h);function u(f){const g=1+.055*Math.sin(f*2.5);t.scale.setScalar(g),l.scale.set(.92*g,.92*g,1),c.scale.set(.43*g,.43*g,1);for(let p=0;p<A.length;p++){const m=p*2.399963+f*(.27+.04*(p%5)),y=.16+.095*(.5+.5*Math.sin(p*7.1+f*.8)),b=.15*Math.sin(p*1.8+f*.85);A[p].position.set(Math.cos(m)*y,b,Math.sin(m)*y),A[p].material.opacity=.25+.55*(.5+.5*Math.sin(p*3+f*2))}h.intensity=.6+.07*Math.sin(f*2.5)}function d(){e.traverse(f=>{f.geometry&&f.geometry.dispose(),f.material&&f.material.dispose()}),a.dispose()}return u(0),{root:e,update:u,dispose:d}}const Tx="data:model/gltf-binary;base64,Z2xURgIAAADknwAAgAkAAEpTT057InNjZW5lIjowLCJzY2VuZXMiOlt7Im5vZGVzIjpbMF19XSwiYXNzZXQiOnsidmVyc2lvbiI6IjIuMCIsImdlbmVyYXRvciI6Imh0dHBzOi8vZ2l0aHViLmNvbS9taWtlZGgvdHJpbWVzaCJ9LCJhY2Nlc3NvcnMiOlt7ImNvbXBvbmVudFR5cGUiOjUxMjUsInR5cGUiOiJTQ0FMQVIiLCJidWZmZXJWaWV3IjowLCJjb3VudCI6Mzg0MCwibWF4IjpbNjQxXSwibWluIjpbMF19LHsiY29tcG9uZW50VHlwZSI6NTEyNiwidHlwZSI6IlZFQzMiLCJieXRlT2Zmc2V0IjowLCJidWZmZXJWaWV3IjoxLCJjb3VudCI6NjQyLCJtYXgiOlswLjEwNDk5OTk5NjcyMTc0NDU0LDAuMTA0OTk5OTk2NzIxNzQ0NTQsMC4xMDQ5OTk5OTY3MjE3NDQ1NF0sIm1pbiI6Wy0wLjEwNDk5OTk5NjcyMTc0NDU0LC0wLjEwNDk5OTk5NjcyMTc0NDU0LC0wLjEwNDk5OTk5NjcyMTc0NDU0XX0seyJjb21wb25lbnRUeXBlIjo1MTI2LCJ0eXBlIjoiVkVDMyIsImJ5dGVPZmZzZXQiOjAsImJ1ZmZlclZpZXciOjIsImNvdW50Ijo2NDIsIm1heCI6WzAuMTQ0OTk5OTk1ODI3Njc0ODcsMC4xNDQ5OTk5OTU4Mjc2NzQ4NywwLjE0NDk5OTk5NTgyNzY3NDg3XSwibWluIjpbLTAuMTQ0OTk5OTk1ODI3Njc0ODcsLTAuMTQ0OTk5OTk1ODI3Njc0ODcsLTAuMTQ0OTk5OTk1ODI3Njc0ODddfSx7ImNvbXBvbmVudFR5cGUiOjUxMjYsInR5cGUiOiJWRUMzIiwiYnl0ZU9mZnNldCI6MCwiYnVmZmVyVmlldyI6MywiY291bnQiOjY0MiwibWF4IjpbMC4yMTk5OTk5OTg4MDc5MDcxLDAuMjE5OTk5OTk4ODA3OTA3MSwwLjIxOTk5OTk5ODgwNzkwNzFdLCJtaW4iOlstMC4yMTk5OTk5OTg4MDc5MDcxLC0wLjIxOTk5OTk5ODgwNzkwNzEsLTAuMjE5OTk5OTk4ODA3OTA3MV19XSwibWVzaGVzIjpbeyJuYW1lIjoiU291bF9Db3JlIiwiZXh0cmFzIjp7InNoYXBlIjoic3BoZXJlIiwicmFkaXVzIjowLjEwNX0sInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjF9LCJpbmRpY2VzIjowLCJtb2RlIjo0LCJtYXRlcmlhbCI6MH1dfSx7Im5hbWUiOiJTb3VsX0lubmVyQXVyYSIsImV4dHJhcyI6eyJzaGFwZSI6InNwaGVyZSIsInJhZGl1cyI6MC4xNDV9LCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoyfSwiaW5kaWNlcyI6MCwibW9kZSI6NCwibWF0ZXJpYWwiOjF9XX0seyJuYW1lIjoiU291bF9PdXRlckF1cmEiLCJleHRyYXMiOnsic2hhcGUiOiJzcGhlcmUiLCJyYWRpdXMiOjAuMjJ9LCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjozfSwiaW5kaWNlcyI6MCwibW9kZSI6NCwibWF0ZXJpYWwiOjJ9XX1dLCJtYXRlcmlhbHMiOlt7InBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuODc4NDMxMzcyNTQ5MDE5NiwwLjk2MDc4NDMxMzcyNTQ5MDIsMS4wLDEuMF0sInJvdWdobmVzc0ZhY3RvciI6MS4wLCJtZXRhbGxpY0ZhY3RvciI6MC4wfSwiZW1pc3NpdmVGYWN0b3IiOlswLjgyLDAuOTQsMS4wXSwibmFtZSI6IlNvdWxfQ29yZSIsImFscGhhTW9kZSI6Ik9QQVFVRSIsImRvdWJsZVNpZGVkIjpmYWxzZX0seyJwYnJNZXRhbGxpY1JvdWdobmVzcyI6eyJiYXNlQ29sb3JGYWN0b3IiOlswLjU2MDc4NDMxMzcyNTQ5MDIsMC43ODgyMzUyOTQxMTc2NDcsMS4wLDAuMTI5NDExNzY0NzA1ODgyMzddLCJyb3VnaG5lc3NGYWN0b3IiOjEuMCwibWV0YWxsaWNGYWN0b3IiOjAuMH0sImVtaXNzaXZlRmFjdG9yIjpbMC4yMiwwLjQ3LDAuOF0sIm5hbWUiOiJTb3VsX0lubmVyQXVyYSIsImFscGhhTW9kZSI6IkJMRU5EIiwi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AQAAAM0AAABgAQAAzQAAADgAAABiAQAAYAEAAGIBAABfAAAAzQAAAGIBAABgAQAAOAAAAM4AAABoAQAAzgAAABEAAABmAQAAaAEAAGYBAABhAAAAzgAAAGYBAABoAQAAXwAAAGkBAABhAQAAaQEAAGEAAABnAQAAYQEAAGcBAAAcAAAAaQEAAGcBAABhAQAAOAAAAGgBAABiAQAAaAEAAGEAAABpAQAAYgEAAGkBAABfAAAAaAEAAGkBAABiAQAAEQAAANEAAACaAQAA0QAAADkAAACcAQAAmgEAAJwBAABuAAAA0QAAAJwBAACaAQAAOQAAANAAAACUAQAA0AAAAAUAAACSAQAAlAEAAJIBAABsAAAA0AAAAJIBAACUAQAAbgAAAJ4BAACbAQAAngEAAGwAAACTAQAAmwEAAJMBAAAfAAAAngEAAJMBAACbAQAAOQAAAJQBAACcAQAAlAEAAGwAAACeAQAAnAEAAJ4BAABuAAAAlAEAAJ4BAACcAQAAHAAAAKQBAABlAQAApAEAAHAAAACmAQAAZQEAAKYBAABgAAAApAEAAKYBAABlAQAAcAAAAKUBAACoAQAApQEAAB8AAACXAQAAqAEAAJcBAABtAAAApQEAAJcBAACoAQAAYAAAAJgBAABkAQAAmAEAAG0AAACWAQAAZAEAAJYBAAAJAAAAmAEAAJYBAABkAQAAcAAAAKgBAACmAQAAqAEAAG0AAACYAQAApgEAAJgBAABgAAAAqAEAAJgBAACmAQAAEQAAAJoBAABmAQAAmgEAAG4AAACdAQAAZgEAAJ0BAABhAAAAmgEAAJ0BAABmAQAAbgAAAJsBAACpAQAAmwEAAB8AAAClAQAAqQEAAKUBAABwAAAAmwEAAKUBAACpAQAAYQAAAKcBAABnAQAApwEAAHAAAACkAQAAZwEAAKQBAAAcAAAApwEAAKQBAABnAQAAbgAAAKkBAACdAQAAqQEAAHAAAACnAQAAnQEAAKcBAABhAAAAqQEAAKcBAACdAQAABQAAAEYCAADgAAAARgIAAJYAAABJAgAA4AAAAEkCAAA9AAAARgIAAEkCAADgAAAAlgAAAEcCAABXAgAARwIAACgAAABUAgAAVwIAAFQCAACZAAAARwIAAFQCAABXAgAAPQAAAFUCAADhAAAAVQIAAJkAAABTAgAA4QAAAFMCAAASAAAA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XQAAAFYBAABYAQAAVgEAAE8AAABIAQAAWAEAAEgBAABaAAAAVgEAAEgBAABYAQAAFgAAAB8BAABKAQAAHwEAAFAAAABNAQAASgEAAE0BAABbAAAAHwEAAE0BAABKAQAAUAAAACABAABXAQAAIAEAABgAAABUAQAAVwEAAFQBAABdAAAAIAEAAFQBAABXAQAAWwAAAFkBAABLAQAAWQEAAF0AAABVAQAASwEAAFUBAAAbAAAAWQEAAFUBAABLAQAAUAAAAFcBAABNAQAAVwEAAF0AAABZAQAATQEAAFkBAABbAAAAVwEAAFkBAABNAQAAAwAAAG4BAACzAAAAbgEAAGMAAABwAQAAswAAAHABAAAxAAAAbgEAAHABAACzAAAAYwAAAG8BAAB3AQAAbwEAAB0AAAB1AQAAdwEAAHUBAABlAAAAbwEAAHUBAAB3AQAAMQAAAHYBAAC0AAAAdgEAAGUAAAB0AQAAtAAAAHQBAAAPAAAAdgEAAHQBAAC0AAAAYwAAAHcBAABwAQAAdwEAAGUAAAB2AQAAcAEAAHYBAAAxAAAAdwEAAHYBAABwAQAAHQAAAHMBAACMAQAAcwEAAGQAAACOAQAAjAEAAI4BAABrAAAAcwEAAI4BAACMAQAAZAAAAHIBAACCAQAAcgEAAAkAAACAAQAAggEAAIABAABoAAAAcgEAAIABAACCAQAAawAAAJABAACNAQAAkAEAAGgAAACBAQAAjQEAAIEBAAAeAAAAkAEAAIEBAACNAQAAZAAAAIIBAACOAQAAggEAAGgAAACQAQAAjgEAAJABAABrAAAAggEAAJABAACOAQAADwAAAIMBAAC3AAAAgwEAAGkAAACFAQAAtwAAAIUBAAAyAAAAgwEAAIUBAAC3AAAAaQAAAIQBAACHAQAAhAEAAB4AAAB9AQAAhwEAAH0BAABnAAAAhAEAAH0BAACHAQAAMgAAAH4BAAC2AAAAfgEAAGcAAAB8AQAAtgAAAHwBAAAEAAAAfgEAAHwBAAC2AAAAaQAAAIcBAACFAQAAhwEAAGcAAAB+AQAAhQEAAH4BAAAyAAAAhwEAAH4BAACFAQAAHQAAAIwBAAB1AQAAjAEAAGsAAACPAQAAdQEAAI8BAABlAAAAjAEAAI8BAAB1AQAAawAAAI0BAACRAQAAjQEAAB4AAACEAQAAkQEAAIQBAABpAAAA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dQAAAMEBAAC+AQAAwQEAAHIAAACxAQAAvgEAALEBAAAgAAAAwQEAALEBAAC+AQAAUgAAALMBAAC/AQAAswEAAHIAAADBAQAAvwEAAMEBAAB1AAAAswEAAMEBAAC/AQAAHQAAAMgBAABzAQAAyAEAAHcAAADKAQAAcwEAAMoBAABkAAAAyAEAAMoBAABzAQAAdwAAAMkBAADMAQAAyQEAACAAAAC1AQAAzAEAALUBAABzAAAAyQEAALUBAADMAQAAZAAAALcBAAByAQAAtwEAAHMAAAC0AQAAcgEAALQBAAAJAAAAtwEAALQBAAByAQAAdwAAAMwBAADKAQAAzAEAAHMAAAC3AQAAygEAALcBAABkAAAAzAEAALcBAADKAQAAGQAAAL0BAAB4AQAAvQEAAHUAAADAAQAAeAEAAMABAABmAAAAvQEAAMABAAB4AQAAdQAAAL4BAADNAQAAvgEAACAAAADJAQAAzQEAAMkBAAB3AAAAvgEAAMkBAADNAQAAZgAAAMsBAAB5AQAAywEAAHcAAADIAQAAeQEAAMgBAAAdAAAAywEAAMgBAAB5AQAAdQAAAM0BAADAAQAAzQEAAHcAAADLAQAAwAEAAMsBAABmAAAAzQEAAMsBAADAAQAABAAAAHwBAADeAAAAfAEAAGcAAAB/AQAA3gAAAH8BAAA8AAAAfAEAAH8BAADeAAAAZwAAAH0BAACLAQAAfQEAAB4AAACJAQAAiwEAAIkBAABqAAAAfQEAAIkBAACLAQAAPAAAAIoBAADfAAAAigEAAGoAAACIAQAA3wAAAIgBAAASAAAAigEAAIgBAADfAAAAZwAAAIsBAAB/AQAAiwEAAGoAAACKAQAAfwEAAIoBAAA8AAAAiwEAAIoBAAB/AQAAHgAAAIEBAACqAQAAgQEAAGgAAACsAQAAqgEAAKwBAABxAAAAgQEAAKwBAACqAQAAaAAAAIABAACZAQAAgAEAAAkAAACWAQAAmQEAAJYBAABtAAAAgAEAAJYBAACZAQAAcQAAAK4BAACrAQAArgEAAG0AAACXAQAAqwEAAJcBAAAfAAAArgEAAJcBAACrAQAAaAAAAJkBAACsAQAAmQEAAG0AAACuAQAArAEAAK4BAABxAAAAmQEAAK4BAACsAQAAEgAAAJ8BAADhAAAAnwEAAG8AAAChAQAA4QAAAKEBAAA9AAAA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";class Cx{anchor=new bt;effect=Sx(I_);model=new bt;proceduralCore=this.effect.root.children.find(e=>e instanceof $e);sprites=this.effect.root.children.filter(e=>e instanceof uo);lamp=this.effect.root.children.find(e=>e instanceof Kc);spriteOpacities=this.sprites.map(e=>e.material.opacity);constructor(e){this.anchor.name="Player soul anchor",this.anchor.visible=!1,this.effect.root.add(this.model),this.anchor.add(this.effect.root),e.add(this.anchor)}async load(){if(this.model.children.length)return;const e=await new Ko().loadAsync(Tx);e.scene.name="Approved soul GLB",e.scene.traverse(n=>{if(!(n instanceof $e)||!(n.material instanceof Jn))return;const i=n.material;i.depthWrite=!1,i.name==="Soul_Core"&&(i.transparent=!0,i.emissiveIntensity=1.65,i.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          float facing = max(0.0, dot(normal, normalize(vViewPosition)));
          diffuseColor.a *= smoothstep(0.0, 0.8, facing);
        `)})});const t=this.sprites[1];t&&(t.material.depthTest=!1,t.renderOrder=2),this.model.add(e.scene),this.proceduralCore&&(this.proceduralCore.visible=!1)}libraryPulse(e){e<=0||(this.effect.root.scale.multiplyScalar(1+e*.4),this.lamp&&(this.lamp.intensity*=1+e*1.8))}animate(e,t=0,n=!1){const i=n?0:e;this.effect.root.position.y=Math.sin(i*1.65)*.105,this.sprites.forEach((o,l)=>{o.material.opacity=this.spriteOpacities[l]}),this.effect.update(i);const r=Math.sin(Math.PI*t),a=1-st.smoothstep(t,.58,1);this.effect.root.scale.setScalar(a*(1+.25*r)),this.model.scale.setScalar(1+.055*Math.sin(i*2.5)),this.sprites.forEach((o,l)=>{o.material.opacity=Math.min(1,o.material.opacity*(1+.65*r))*a,l>=2&&o.position.multiplyScalar(1-.58*r)}),this.lamp&&(this.lamp.intensity*=a*(1+1.4*r))}}function Px(s,e){const t=e(),n=t.clone(),i=t.clone(),r=t.clone();function a(h,u,d,f,g,p){const m=new Ci({color:d});for(const y of[-1,1]){const b=new $e(u,m);b.position.set(y*f,g,-.025),b.rotation.z=y*p,h.add(b)}}a(n,new Li(.075,.26,8),16108730,.216,1.7,-.97),a(i,new Li(.105,.27,5),4277097,.155,1.9,-.32),a(r,new Li(.073,.32,9),14989689,.17,1.91,-.36);const o=new bt,l=new $e(new Wo(.39,0),new Jn({color:7329279,emissive:3377370,emissiveIntensity:.7,metalness:.3,roughness:.24,flatShading:!0}));l.position.y=.95,l.scale.y=1.32,o.add(l);const c=new Nt({color:12709119});for(const h of[-.6,1.1]){const u=new $e(new Cr(.54,.013,7,48),c);u.position.y=.95,u.rotation.set(.63,.42,h),o.add(u)}const A={human:t,elf:n,beastkin:i,drakeborn:r,wisp:o};for(const h of Object.values(A))s.add(h),h.visible=!1;return A}const Rx=new I(-.53,.22,-.82).normalize();function Ix(){const s=new jt({side:Gt,depthWrite:!1,uniforms:{sun:{value:Rx}},vertexShader:`
      varying vec3 direction;
      void main() {
        direction = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform vec3 sun;
      varying vec3 direction;
      void main() {
        vec3 ray = normalize(direction);
        vec3 horizon = vec3(.91, .55, .57);
        vec3 zenith = vec3(.14, .39, .76);
        vec3 sky = mix(horizon, zenith, smoothstep(-.09,.44,ray.y));
        sky = mix(sky, vec3(.89,.69,.80), (1.-smoothstep(-.68,-.06,ray.y)));
        float facing = max(dot(ray,sun),0.);
        sky += vec3(.55,.32,.18)*pow(facing,17.);
        sky += vec3(.79,.59,.34)*pow(facing,82.);
        sky += vec3(2.3,1.82,1.16)*smoothstep(.9981,.9990,facing);
        float rays = sin(13.*atan(ray.x-sun.x,ray.y-sun.y)+.6);
        sky += vec3(.13,.078,.024)*pow(facing,18.)*pow(.5+.5*rays,4.);
        gl_FragColor=vec4(sky,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),e=new $e(new qn(230,40,20),s);return e.renderOrder=-5,e}function Dx(){const e=new Uint8Array(65536),t=[4,8,16,32,64].map((r,a)=>({frequency:r,weight:.54**a,grid:Float32Array.from({length:r**2},(o,l)=>(Math.sin(l*138.721+a*37.719)*41378.261%1+1)%1)})),n=t.reduce((r,a)=>r+a.weight,0);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=0;for(const{frequency:l,weight:c,grid:A}of t){const h=a*l/256,u=r*l/256,d=Math.floor(h),f=Math.floor(u),g=h-d,p=u-f,m=(y,b)=>A[b%l*l+y%l];o+=c*st.lerp(st.lerp(m(d,f),m(d+1,f),g*g*(3-2*g)),st.lerp(m(d,f+1),m(d+1,f+1),g*g*(3-2*g)),p*p*(3-2*p))}e[r*256+a]=Math.round(255*o/n)}const i=new Er(e,256,256,xr);return i.wrapS=i.wrapT=pi,i.magFilter=Et,i.minFilter=vn,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Vl(s,e,t,n){const i=new jt({transparent:!0,depthWrite:!1,uniforms:{field:{value:s},elapsed:{value:0},scale:{value:t},layer:{value:n}},vertexShader:`
      varying vec3 world;
      void main() {
        world = (modelMatrix * vec4(position,1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
      }`,fragmentShader:`
      uniform sampler2D field;
      uniform float elapsed, scale, layer;
      varying vec3 world;
      void main() {
        vec2 p = world.xz*scale+vec2(layer*.31,layer*.19);
        p += elapsed*vec2(.0013,-.0007);
        float wide = texture2D(field,p*.56).r;
        float fine = texture2D(field,mat2(.79,.61,-.61,.79)*p*1.35).r;
        float density = .72*wide + .28*fine;
        float adjacent = texture2D(field,(p+vec2(-.012,-.014))*.56).r;
        float sunlight = clamp(.6 + (wide-adjacent)*8.,0.,1.);
        vec3 shadow = mix(vec3(.39,.48,.71),vec3(.64,.49,.69),fine);
        vec3 cloud = mix(shadow,vec3(1.44,1.24,1.08),sunlight*smoothstep(.27,.62,density));
        float distanceToEye = length(cameraPosition-world);
        cloud = mix(cloud,vec3(.93,.60,.65),smoothstep(32.,176.,distanceToEye)*.89);
        float opacity = layer == 0. ? .94 : smoothstep(.40,.65,density)*.9;
        opacity *= 1.-smoothstep(125.,196.,distanceToEye);
        gl_FragColor = vec4(cloud,opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),r=new $e(new gi(440,440),i);return r.rotation.x=-Math.PI/2,r.position.y=e,r.renderOrder=n-4,r}function Lx(){const s=document.createElement("canvas");s.width=256,s.height=128;const e=s.getContext("2d"),t=(i,r,a,o,l)=>{e.save(),e.translate(i,r),e.scale(a,o);const c=e.createRadialGradient(0,-.19,.07,0,0,1);c.addColorStop(0,l),c.addColorStop(.53,"rgba(240, 223, 239, .82)"),c.addColorStop(.76,"rgba(201, 170, 207, .41)"),c.addColorStop(1,"rgba(235, 202, 220, 0)"),e.fillStyle=c,e.fillRect(-1,-1,2,2),e.restore()};t(128,87,114,34,"rgba(204, 175, 208, .91)");for(const[i,r,a,o]of[[55,78,43,27],[86,58,42,40],[115,51,44,44],[153,69,41,34],[197,75,43,29]])t(i,r,a,o,"rgba(255, 247, 238, .94)");const n=new Vo(s);return n.colorSpace=Pt,n}function Bx(s){const e=Lx(),t=[];for(const[n,i,r,a]of[[-14,-.4,-22,26],[8,.65,-29,28],[23,-.9,-26,25]]){const o=new uo(new ho({map:e,transparent:!0,depthWrite:!1,opacity:.82}));o.position.set(n,i,r),o.scale.set(a,a*.42,1),t.push(o),s.add(o)}for(let n=0;n<17;n++){const i=n/17*Math.PI*2+Math.sin(n*3.19)*.12,r=18+n*17%33,a=new uo(new ho({map:e,transparent:!0,depthWrite:!1,opacity:.83-r*.006}));a.position.set(Math.sin(i)*r,.25-n%4*1.9,Math.cos(i)*r);const o=13+r*.32+n%5;a.scale.set(o,o*(.28+n%4*.051),1),t.push(a),s.add(a)}return t}function Nx(s){const e=new Nt({color:14075086}),t=new In(1,.18,1.25,10),n=new In(.1,.14,.92,7);for(const[i,r,a,o]of[[-24,-1.3,-35,2.5],[25,-3.2,-46,3.4],[-43,-2.6,-54,3.2],[1,-4.1,-68,3.2],[41,-4,-30,1.8]]){const l=new bt;l.position.set(i,r,a),l.scale.setScalar(o),l.rotation.y=i*.24;const c=new $e(t,e);l.add(c);for(const A of[-.59,-.19,.22,.62]){const h=new $e(n,e);h.position.set(A,1,0),h.scale.y=.8+.28*Math.abs(Math.sin(i+A*8)),l.add(h)}s.add(l)}}class Ux{clouds;banks;bankOrigins;constructor(e){e.add(Ix());const t=Dx();this.clouds=[Vl(t,-22,.025,0),Vl(t,-10,.031,1),Vl(t,-4.8,.042,2)],e.add(...this.clouds),this.banks=Bx(e),this.bankOrigins=this.banks.map(n=>n.position.x),Nx(e)}update(e){for(const t of this.clouds)t.material.uniforms.elapsed.value=e;this.banks.forEach((t,n)=>{t.position.x=this.bankOrigins[n]+Math.sin(e*.057+n*2.39)*.93})}}class Ox{surface;constructor(e){this.surface=new $e(new Go(1.72,64),new jt({transparent:!0,depthWrite:!1,uniforms:{elapsed:{value:0},strength:{value:0}},vertexShader:`
        varying vec2 point;
        void main() {
          point = uv*2.-1.;
          gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 point;
        uniform float elapsed,strength;
        void main() {
          float radius = length(point);
          float angle = atan(point.y,point.x);
          float ribbon = sin(angle*5.+radius*16.-elapsed*.9)*.5+.5;
          float radiance = exp(-radius*3.)*.63 + ribbon*.24 + exp(-pow(abs(radius-.84)*16.,2.))*.41;
          vec3 color = mix(vec3(1.18,.50,.58),vec3(1.55,1.13,.61),ribbon);
          gl_FragColor = vec4(color,radiance*(1.-smoothstep(.83,1.,radius))*strength);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.surface.position.set(0,4.25,-7.57),this.surface.visible=!1,e.add(this.surface)}update(e,t,n,i,r){const{elapsed:a,strength:o}=this.surface.material.uniforms,l=n?1.1:t?.84:0;a.value=e,o.value=r?l:st.damp(o.value,l,5,i),this.surface.visible=o.value>.008}}function Yt(s,e,t,n=0,i=0,r=0){const a=new $e(e,t);return a.position.set(n,i,r),s.add(a),a}function Fx(s){const e=new bt;s.add(e);const t=new Ci({color:2307922}),n=new Ci({color:6521e3}),i=new Ci({color:1514806}),r=new Ci({color:16108730}),a=new Jn({color:14989689,metalness:.65,roughness:.35}),o=new Ci({color:1516089}),l=new Nt({color:3289185}),c=new Nt({color:15854582});for(const u of[-1,1]){const d=new bt;e.add(d),d.position.set(.145*u,.77,0),Yt(d,new In(.11,.082,.6,8),t,0,-.27),Yt(d,new mr(.087,.13,3,9),o,0,-.59,.047).rotation.x=.37,Yt(e,new qn(.051,12,8),c,u*.073,1.655,.16).scale.set(1,.53,.27),Yt(e,new qn(.024,10,8),l,u*.067,1.657,.173).scale.set(.78,1,.29),Yt(e,new mr(.078,.4,4,9),n,.33*u,1.14).rotation.z=.23*u,Yt(e,new qn(.073,10,8),r,.39*u,.9,.025)}Yt(e,new In(.3,.27,.56,12),t,0,1.07),Yt(e,new In(.281,.29,.06,14),a,0,1),Yt(e,new In(.142,.23,.13,10),n,0,1.39),Yt(e,new qn(.218,16,12),r,0,1.645).scale.set(.86,1.12,.85),Yt(e,new qn(.219,16,12),i,0,1.735,-.049).scale.set(.97,.86,1);for(let u=-2;u<=2;u++)Yt(e,new Li(.077,.29,5),i,u*.074,1.69+u*.013,.103).rotation.z=Math.PI-.36;const A=new Tr;A.moveTo(-.24,.63),A.quadraticCurveTo(-.4,.13,-.31,-.48),A.quadraticCurveTo(0,-.64,.31,-.48),A.quadraticCurveTo(.4,.13,.24,.63),A.closePath();const h=Yt(e,new Qo(A,{depth:.035,bevelEnabled:!1,curveSegments:8}),n,0,.77,-.395);return h.rotation.x=.16,e}class kx{scene=new Iu;renderer;camera=new Vt(49,1,.08,300);soul=new Cx(this.scene);library=new Cy(this.scene,()=>{this.needsRender=!0});libraryDim=!1;forms=new bt;manifestation=new Ex(Px(this.forms,()=>Fx(this.forms)));playerModel;creatorKey=new rr(16770772,.85);creatorDetail=!1;creatorZoom=1;race="human";previewAngle=-.33;cameraGoal=new I;aim=new I;aimGoal=new I;cut=!0;formingSince=0;onManifested;motion=matchMedia("(prefers-reduced-motion: reduce)");goddess=new px(this.scene);rebirth=new mx(this.scene);farewell=!1;sanctuary=new dx(this.scene);portal=new Ox(this.scene);background;bodyShadow;yaw=0;pitch=.26;zoom=3.7;drag;previous=performance.now();elapsed=0;pixelRatio=Math.min(devicePixelRatio,1.5);qualitySeconds=0;qualityFrames=0;needsRender=!0;view="title";constructor(e,t){this.playerModel=new Mx(t),this.forms.add(this.playerModel.root),this.renderer=new Md({canvas:e,antialias:!0}),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.toneMapping=Eo,this.renderer.toneMappingExposure=1.04,this.scene.fog=new Oo(15845575,.026),this.scene.add(new od(16773089,12296125,.92));const n=new rr(16766631,1.78);n.position.set(-7,8,-6),this.scene.add(n);const i=new rr(16772852,.76);i.position.set(3,5,7),this.scene.add(i),this.creatorKey.position.set(-1,3.5,4),this.creatorKey.visible=!1,this.scene.add(this.creatorKey),this.background=new Ux(this.scene),this.soul.anchor.position.set(.83,1.4,.24),this.forms.position.set(.83,.07,.24),this.scene.add(this.forms),this.addContactShadow(0,Dd+.012,Ld,1.5),this.bodyShadow=this.addContactShadow(.83,.066,.24,1.05),this.bodyShadow.visible=!1,this.rebirth.show("ambient");const r=()=>{this.renderer.setSize(innerWidth,innerHeight,!1),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.needsRender=!0};addEventListener("resize",r),this.motion.addEventListener("change",()=>{this.needsRender=!0}),r(),e.addEventListener("contextmenu",o=>o.preventDefault()),e.addEventListener("pointerdown",o=>{!this.canOrbit()||this.drag||![0,2].includes(o.button)||(this.drag={id:o.pointerId,x:o.clientX,y:o.clientY},e.setPointerCapture(o.pointerId))}),e.addEventListener("pointermove",o=>{if(!(!this.canOrbit()||this.drag?.id!==o.pointerId)){if(this.view==="creator"){this.rotatePreview((o.clientX-this.drag.x)*.012),this.drag={id:o.pointerId,x:o.clientX,y:o.clientY};return}this.yaw=st.clamp(this.yaw-(o.clientX-this.drag.x)*.006,-.63,.57),this.pitch=st.clamp(this.pitch+(o.clientY-this.drag.y)*.004,.13,.31),this.drag={id:o.pointerId,x:o.clientX,y:o.clientY},this.needsRender=!0}});const a=o=>{this.drag?.id===o.pointerId&&(this.drag=void 0)};e.addEventListener("lostpointercapture",a),e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("wheel",o=>{if(this.canOrbit()){if(o.preventDefault(),this.view==="creator"){const l=o.deltaY*(o.deltaMode===1?16:o.deltaMode===2?160:1);this.creatorZoom=st.clamp(this.creatorZoom*Math.exp(st.clamp(l*.0012,-.3,.3)),.73,1.4)}else this.zoom=st.clamp(this.zoom+o.deltaY*.005,5,7.1);this.needsRender=!0}},{passive:!1}),e.addEventListener("keydown",o=>{if(this.view==="creator"){switch(o.key){case"ArrowLeft":this.rotatePreview(-.2);break;case"ArrowRight":this.rotatePreview(.2);break;case"+":case"=":this.creatorZoom=Math.max(.73,this.creatorZoom*.9);break;case"-":this.creatorZoom=Math.min(1.4,this.creatorZoom*1.1);break;default:return}o.preventDefault(),this.needsRender=!0}}),this.renderer.setAnimationLoop(o=>{const l=Math.max(0,(o-this.previous)/1e3),c=Math.min(l,.05);if(this.previous=o,this.elapsed+=Math.min(l,.15),this.view==="black"||this.view==="title"||this.motion.matches&&!this.needsRender)return;this.needsRender=!1;const A=this.motion.matches?0:this.elapsed;if(this.background.update(A),this.portal.update(A,this.farewell,this.view==="reincarnating",c,this.motion.matches),this.goddess.update(Math.min(l,.15),this.motion.matches,this.soul.anchor.visible?this.soul.anchor.position:void 0),this.playerModel.update(Math.min(l,.15),this.motion.matches),this.rebirth.update(A,this.goddess.casting(this.motion.matches)),this.view==="manifestation"){const u=this.motion.matches?1:Math.min(1,(o-this.formingSince)/wx);if(this.soul.animate(A,u,this.motion.matches),this.showBody(u),u===1){const d=this.onManifested;this.setView("preview"),d?.()}}else this.soul.anchor.visible&&this.soul.animate(A,0,this.motion.matches);this.updateCamera(c),this.libraryDim&&this.library.positionSoul(this.camera,this.soul.anchor.position);const h=this.library.update(this.camera,this.soul.anchor.position,o,this.motion.matches);this.soul.libraryPulse(h),this.renderer.toneMappingExposure=this.libraryDim?.46:1.04,this.motion.matches||this.adjustResolution(l),this.renderer.render(this.scene,this.camera)})}async loadOpeningAssets(){const e=await Promise.allSettled([this.sanctuary.load(),this.soul.load(),this.goddess.load()]);this.needsRender=!0;for(const t of e)if(t.status==="rejected")throw t.reason}speak(e,t){this.needsRender=!0,this.goddess.setCue(e,this.motion.matches),this.farewell=t===8,this.rebirth.show(this.farewell?"farewell":e.gesture==="blessing"?"gift":"ambient")}setView(e){e!==this.view&&((this.view==="black"||e==="title")&&(this.cut=!0),this.view=e,this.goddess.setVisible(e!=="creator"),this.creatorKey.visible=e==="creator",this.needsRender=!0,this.farewell=e==="reincarnating",this.rebirth.show(this.farewell?"farewell":"ambient"),this.drag=void 0,this.onManifested=void 0,this.soul.anchor.visible=e==="awakening"||e==="soul"||e==="selection"||e==="manifestation",this.bodyShadow.visible=e==="preview"||e==="creator"||e==="farewell"||e==="reincarnating",this.showBody(this.bodyShadow.visible?1:0),e==="soul"&&(this.yaw=-.1,this.pitch=.2,this.zoom=6.25))}manifest(e,t){this.race=e,this.previewAngle=-.33,this.setView("manifestation"),this.goddess.act("manifest",this.motion.matches,3),this.rebirth.show("gift"),this.formingSince=performance.now(),this.onManifested=t}preview(e){this.needsRender=!0,this.race=e,this.setView("preview"),this.showBody(1)}async selectAppearance(e){const t=await this.playerModel.select(e);return t&&(this.showBody(1),this.needsRender=!0),t}cancelAppearanceSelection(){this.playerModel.cancelSelection()}clearAppearance(){this.playerModel.clear(),this.needsRender=!0}openCreator(){this.creatorDetail=!1,this.creatorZoom=1,this.setView("creator")}frameCreator(e,t=!1){this.creatorDetail=e,this.creatorZoom=1,t&&(this.previewAngle=-.33),this.showBody(1),this.needsRender=!0}showBody(e){const t=this.race==="human"&&this.playerModel.ready,n=this.playerModel.root;if(n.visible=t&&e>0,!t&&e>0?this.manifestation.preview(this.race,e,this.previewAngle):this.manifestation.hide(),n.visible){const i=st.smoothstep(e,.3,.96);n.scale.setScalar(Math.max(.01,i)),n.rotation.y=this.previewAngle}}rotatePreview(e){this.view!=="preview"&&this.view!=="creator"||(this.previewAngle+=e,this.needsRender=!0,this.showBody(1))}adjustResolution(e){this.qualitySeconds+=e,this.qualityFrames++,!(this.qualitySeconds<1.3||this.qualityFrames<3)&&(this.qualityFrames/this.qualitySeconds<24&&this.pixelRatio>.58&&(this.pixelRatio=Math.max(.58,this.pixelRatio*.8),this.renderer.setPixelRatio(this.pixelRatio)),this.qualitySeconds=0,this.qualityFrames=0)}showGifts(e,t,n){this.libraryDim||this.goddess.act("present-library",this.motion.matches,2),this.libraryDim=!0,this.library.show(e,t,n),this.library.positionSoul(this.camera,this.soul.anchor.position),this.library.update(this.camera,this.soul.anchor.position,performance.now(),this.motion.matches),this.rebirth.show("gift"),this.needsRender=!0}decorateGifts(e,t){this.library.decorate(e,new Set(t)),this.needsRender=!0}pickGift(e,t){return this.library.pick(e,t,this.camera)}hoverGift(e){this.library.hover(e),this.needsRender=!0}acquireGift(e){this.library.acquire(e)}dissolveGifts(){this.library.dissolve(),this.needsRender=!0}clearGifts(){this.library.clear(),this.libraryDim=!1,this.soul.anchor.position.set(.83,1.4,.24),this.needsRender=!0}canOrbit(){return this.view==="soul"||this.view==="creator"}addContactShadow(e,t,n,i){const r=document.createElement("canvas");r.width=r.height=64;const a=r.getContext("2d"),o=a.createRadialGradient(32,32,0,32,32,31);o.addColorStop(0,"rgba(88, 55, 85, 0.33)"),o.addColorStop(1,"rgba(88, 55, 85, 0)"),a.fillStyle=o,a.fillRect(0,0,64,64);const l=Yt(this.scene,new gi(i,i),new Nt({map:new Vo(r),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),e,t,n);return l.rotation.x=-Math.PI/2,l}updateCamera(e){const t=this.camera.aspect>1.2&&innerWidth>970;switch(this.view){case"awakening":this.cameraGoal.set(t?-1.65:-.55,3.85,9.1),this.aimGoal.set(.1,1.48,-2.3);break;case"soul":this.cameraGoal.copy(this.soul.anchor.position),this.cameraGoal.x+=Math.sin(this.yaw)*Math.cos(this.pitch)*this.zoom,this.cameraGoal.y+=Math.sin(this.pitch)*this.zoom,this.cameraGoal.z+=Math.cos(this.yaw)*Math.cos(this.pitch)*this.zoom,this.aimGoal.set(.15,1.42,-2.35);break;case"farewell":this.cameraGoal.set(t?-1.8:-.55,3.17,6.8),this.aimGoal.set(.17,1.45,-2.44);break;case"reincarnating":this.cameraGoal.set(.67,2.76,-.15),this.aimGoal.set(0,4.25,-7.57);break;case"creator":{const i=this.forms.position.x,r=this.creatorDetail?1.56:.84,a=(this.creatorDetail?1.17:this.camera.aspect<.8?3.55:3.15)*this.creatorZoom;this.cameraGoal.set(i,r+a*.065,a),this.aimGoal.set(i,r,0);break}case"selection":if(this.libraryDim){this.cameraGoal.set(.2,3.3,7.1),this.aimGoal.set(t?1.08:.25,1.69,-2.45);break}case"manifestation":case"preview":this.cameraGoal.set(.9,2.65,5.5),this.aimGoal.set(t?-2:.68,t?1.51:-.03,-2.15);break}const n=this.cut||this.motion.matches?1:1-Math.exp(-8*e);this.cut=!1,this.camera.position.lerp(this.cameraGoal,n),this.aim.lerp(this.aimGoal,n),this.camera.lookAt(this.aim)}}function nA(s,e=!1){if(!s.length)return e?void 0:"Choose at least one gift.";if(new Set(s).size!==s.length)return"Each gift can only be chosen once.";if(s.some(n=>!Kn.has(n)))return"That gift is unavailable.";const t=s.filter(n=>Kn.get(n)?.baseRank==="Divine").length;if(t>1)return"You can choose only one Divine gift.";if(t&&s.length>1)return"Release your other gifts before changing between a Divine gift and non-Divine gifts.";if(s.length>3)return"Release one gift before choosing another. You can choose up to three non-Divine gifts."}function Zo(s){return Array.isArray(s)&&s.every(e=>typeof e=="string")&&!nA(s)}class Ud{chosen=new Set;get ids(){return[...this.chosen]}has(e){return this.chosen.has(e)}acquire(e){const t=nA([...this.chosen,e]);return t||this.chosen.add(e),t}release(e){this.chosen.delete(e)}clear(){this.chosen.clear()}}const Ir=[{id:"memory",name:"Memorybound",icon:"◇",description:"Begin again with the memories of your life on Earth."},{id:"new-soul",name:"New Soul",icon:"✦",description:"Start your new life with a clean slate."}],iA=[{id:"human",name:"Human",icon:"☼",description:"Mortal and adaptable, with a gift for finding their place."},{id:"elf",name:"Elf",icon:"♧",description:"Long-lived folk with keen senses and an affinity for magic."},{id:"beastkin",name:"Beastkin",icon:"❖",description:"Agile folk with animal features and sharp instincts."},{id:"drakeborn",name:"Drakeborn",icon:"♢",description:"Rare descendants of dragons, marked by scales and horns."},{id:"wisp",name:"Wisp",icon:"✧",description:"A monster race formed from light and stray magical energy."}],zx=[{id:"appraisal",name:"Appraisal",icon:"◎",description:"Attune yourself to the properties of unfamiliar things."},{id:"ember",name:"Embercraft",icon:"✦",description:"Begin with an affinity for conjuring and shaping flame."},{id:"mending",name:"Mending Light",icon:"✚",description:"Begin with an affinity for restorative magic."},{id:"step",name:"Windstep",icon:"↝",description:"Sense the movement of air and move lightly on your feet."}],sA=[{id:"gentle",name:"Gentle",icon:"◌",description:"Death is intended to return you to a safe checkpoint."},{id:"standard",name:"Standard",icon:"◇",description:"Death is intended to carry a cost before you return."},{id:"iron-soul",name:"Iron Soul",icon:"✦",description:"Death is intended to be permanent for this character."}],Ac={mode:"memory",name:"",age:16,race:"human",skillIds:[],difficulty:"standard"},Od="astral-vow.character",rA="astral-vow.confirmed-gifts",Fd=new Map(zx.map(s=>[s.id,s.name])),Vx=s=>Kn.get(s)?.name??Fd.get(s)??s;function lr(s,e){return s.some(t=>t.id===e)}function kd(s){if(!s||typeof s!="object")return!1;const e=s;return typeof e.name=="string"&&e.name.trim().length>0&&e.name.length<=32&&typeof e.age=="number"&&Number.isInteger(e.age)&&e.age>=13&&e.age<=19&&lr(Ir,e.mode)&&lr(iA,e.race)&&lr(sA,e.difficulty)}function Gx(){try{const s=JSON.parse(localStorage.getItem(Od)??"null"),e=s?.character;if(!kd(e)||typeof s.savedAt!="string")return;if(s.version===2&&Zo(s.character.skillIds))return(!Nd(s.character.appearance)||e.race!=="human")&&delete s.character.appearance,s;if(s.version===1&&Fd.has(s.character.skill)){const{mode:t,name:n,age:i,race:r,difficulty:a}=e;return{version:2,savedAt:s.savedAt,character:{mode:t,name:n,age:i,race:r,difficulty:a,skillIds:[s.character.skill]}}}}catch{}}function Hx(s){if(!kd(s)||!Zo(s.skillIds))throw new Error("Invalid character");if(s.appearance&&(s.race!=="human"||!Nd(s.appearance)))throw new Error("Invalid appearance");const e={version:2,savedAt:new Date().toISOString(),character:s};return localStorage.setItem(Od,JSON.stringify(e)),zd(),e}function Qx(){try{const s=JSON.parse(localStorage.getItem(rA)??"null");if(s?.version===1&&lr(Ir,s.mode)&&Zo(s.skillIds))return{mode:s.mode,skillIds:s.skillIds}}catch{}}function Wx(s,e){if(!lr(Ir,s)||!Zo(e))throw new Error("Invalid gifts");localStorage.setItem(rA,JSON.stringify({version:1,mode:s,skillIds:e}))}function zd(){try{localStorage.removeItem(rA)}catch{}}const Xx={title:["death","ready","appearance-dialogue"],death:["transition"],transition:["awakening","death"],awakening:["introduction"],introduction:["mode"],mode:["skills"],skills:["mode","skill-confirmation"],"skill-confirmation":["skills","appearance-dialogue"],"appearance-dialogue":["manifestation"],manifestation:["identity"],identity:["race"],race:["identity","hair-appearance","difficulty"],"hair-appearance":["race","difficulty"],difficulty:["race","hair-appearance","character-confirmation"],"character-confirmation":["difficulty","farewell"],farewell:["reincarnating"],reincarnating:["ready"],ready:["title"]};class jx{current="title";get state(){return this.current}advance(e){return Xx[this.current].includes(e)?(this.current=e,!0):!1}}function nt(s,e,t={}){let n={expression:"gentle-smile",gesture:"idle"};return e.map((i,r)=>{const a=t[r];return a&&(n={expression:a[0],gesture:a[1]}),{...n,id:`aeloria.${s}.${r+1}`,text:i}})}const Yx={awakening:{scene:1,lines:nt("awakening",["Oh! There you are!","Goodness, aren't you a precious little thing?","Hehe... forgive me. I suppose this must all be rather confusing for you.","Come now, there's no need to be frightened. You're perfectly safe here with me."],{0:["pleasant-surprise","welcome"],1:["gentle-smile","head-tilt"],2:["soft-laughter","cover-mouth"]}),choices:[{label:"Where am I?",target:{node:"sanctuary"}},{label:"Who are you?",target:{node:"introduce"}},{label:"What happened to me?",target:{node:"previous-life"}}]},sanctuary:{scene:1,lines:nt("sanctuary",["You're in my little sanctuary, a place between life and death.","Mortals aren't usually permitted to visit, so consider yourself a very special guest."]),next:{node:"identity-and-death"}},introduce:{scene:1,lines:nt("introduce",["Oh dear, where are my manners?","My name is Aeloria, the Goddess of Love and Rebirth.","Although, you may simply call me Aeloria. There's no need to be so formal with me, sweetheart."],{0:["gentle-smile","hand-over-heart"]}),next:{node:"explain-death"}},"previous-life":{scene:1,lines:nt("previous-life",["Ah... I was wondering when you would ask.","I'm afraid your previous life has come to an end, my dear.","I know that may be difficult to accept. But please, don't be afraid."],{0:["concerned","hand-over-heart"]}),next:{node:"name-only"}},"identity-and-death":{scene:2,lines:nt("identity-and-death",["My name is Aeloria, the Goddess of Love and Rebirth.","I'm afraid your previous life has come to an end, my dear.","I know that may be difficult to accept. But please, don't be afraid."],{0:["gentle-smile","hand-over-heart"],1:["concerned","idle"]}),next:{node:"second-chance"}},"explain-death":{scene:2,lines:nt("explain-death",["I'm afraid your previous life has come to an end, my dear.","I know that may be difficult to accept. But please, don't be afraid."],{0:["concerned","idle"]}),next:{node:"second-chance"}},"name-only":{scene:2,lines:nt("name-only",["My name is Aeloria, the Goddess of Love and Rebirth."]),next:{node:"second-chance"}},"second-chance":{scene:2,lines:nt("second-chance",["Every soul that comes before me carries a story. Some are beautiful, some are heartbreaking, and many end far too soon.","But an ending does not mean that your story is without value.","And yours, my dear, is not quite finished.","I have decided to offer you something rather special.","Another life."],{0:["thoughtful","idle"],2:["gentle-smile","hand-over-heart"]}),choices:[{label:"Another life?",target:{node:"new-world"}},{label:"You're going to reincarnate me?",target:{node:"new-world"}},{label:"Why are you helping me?",target:{node:"new-world"}}]},"new-world":{scene:2,lines:nt("new-world",["Hehe! That's right!","A completely new world awaits you. One filled with magic, magnificent creatures, beautiful kingdoms and countless adventures.","There will be wonderful people to meet, friendships to treasure, and perhaps someone who will make your heart flutter.","Oh, how exciting!","Ahem... forgive me. I do get a little carried away when it comes to matters of the heart.","I am the Goddess of Love, after all."],{0:["excited-smile","welcome"],3:["excited-smile","clasp-hands"],4:["playful-grin","idle"]}),next:{node:"responsibility"}},responsibility:{scene:3,lines:nt("responsibility",["However, there is something important you must understand.","This new world is not a fairy tale where everything will conveniently work out for you.","Its people have lives, dreams, fears and loved ones of their own.","Pain is real. Loss is real. And the choices you make will have consequences.","You may encounter creatures far stronger than yourself. Please don't rush into danger simply because you believe yourself to be special.","I would much rather see you return home safely than watch you throw away your precious new life.","Promise me you'll take care of yourself, won't you?"],{0:["concerned","idle"],6:["gentle-smile","head-tilt"]}),choices:[{label:"I promise.",target:{node:"promise"}},{label:"I'll do my best.",target:{node:"best"}},{label:"I want to become the strongest.",target:{node:"strongest"}}]},promise:{scene:3,lines:nt("promise",["That's what I like to hear. Good."]),next:{node:"gifts"}},best:{scene:3,lines:nt("best",["That's all anyone can ask of you, my dear."]),next:{node:"gifts"}},strongest:{scene:3,lines:nt("strongest",["My, my! Such ambition from such a tiny little soul!","Hehe... I look forward to seeing what you become.","Just remember that true strength is not measured by power alone."],{0:["playful-grin","head-tilt"],2:["thoughtful","idle"]}),next:{node:"gifts"}},gifts:{scene:4,lines:nt("gifts",["Oh, sweetheart! I have something rather special prepared for you.","Among these gifts are abilities that even the mightiest mortals could spend their entire lives dreaming of possessing.","I can grant you one Divine blessing, or you may freely choose up to three of my other gifts.","Would you like to become a legendary swordsman? A magnificent mage? Perhaps a hero whose name will be remembered for centuries?","Hehe... although, between you and me, the most extraordinary gifts aren't always the ones that look the prettiest.","Choose whatever makes your heart flutter, my dear. This is your story, after all."],{0:["serene","blessing"],2:["soft-laughter","cover-mouth"],3:["serene","extend-hand"]}),choices:[{label:"I'm ready to choose my abilities.",target:{node:"choose-skills"}},{label:"Can you explain how these abilities work?",target:{node:"explain-abilities"}},{label:"Are there limits to what I can choose?",target:{node:"ability-limits"}}]},"explain-abilities":{scene:4,lines:nt("explain-abilities",["Think of them as little seeds of possibility.","Some may appear insignificant at first, but with patience, knowledge and dedication, they may grow into something extraordinary.","Even the most powerful gift can be wasted if its owner never learns how to use it."]),next:{node:"choose-skills"}},"ability-limits":{scene:4,lines:nt("ability-limits",["One Divine blessing takes all of your starting gifts. Otherwise, you may choose up to three gifts of any other rank.","Take your time. You can release any gift and make a different choice before you confirm.","And some souls, well... would like enough power to frighten the heavens themselves.","I suppose everyone has their own idea of an adventure."],{0:["thoughtful","idle"],3:["playful-grin","head-tilt"]}),next:{node:"choose-skills"}},"choose-skills":{scene:4,lines:nt("choose-skills",["Now, shall we discover yours?"],{0:["serene","blessing"]}),choices:[{label:"Choose Your Skills",target:{finish:"skills"}}]},"reaction-power":{scene:5,lines:nt("reaction-power",["My goodness! You certainly aren't lacking in ambition.","Try not to accidentally destroy an entire kingdom, alright?"],{0:["playful-grin","idle"]}),next:{node:"forgetting-body"}},"reaction-healing":{scene:5,lines:nt("reaction-healing",["Aww... you wish to protect others?","That's a beautiful thing, my dear. The world could always use another kind heart."],{0:["closed-eye-smile","idle"]}),next:{node:"forgetting-body"}},"reaction-magic":{scene:5,lines:nt("reaction-magic",["Oh, a little magician in the making!","Magic is a beautiful thing. I hope you'll discover just how wonderful it can be."],{0:["excited-smile","idle"]}),next:{node:"forgetting-body"}},"reaction-physical":{scene:5,lines:nt("reaction-physical",["A warrior's path, is it?","How brave. But do remember to protect yourself as well as those you care about."],{0:["concerned","idle"]}),next:{node:"forgetting-body"}},"reaction-monster":{scene:5,lines:nt("reaction-monster",["How fascinating!","You may discover that even creatures feared by mortals are capable of affection and loyalty."],{0:["pleasant-surprise","idle"]}),next:{node:"forgetting-body"}},"reaction-few":{scene:5,lines:nt("reaction-few",["Oh? You wish to earn your strength yourself?","There's something quite admirable about that."],{0:["gentle-smile","idle"]}),next:{node:"forgetting-body"}},review:{scene:5,lines:nt("review",["All finished, sweetheart?","Let's see what you've chosen.","Oh? How interesting...","I wonder what kind of person you'll become with these gifts."],{0:["gentle-smile","idle"],1:["thoughtful","touch-chin"]}),next:{node:"$reaction"}},"forgetting-body":{scene:5,lines:nt("forgetting-body",["Wonderful. Your gifts are ready.","Now, what else are we forgetting?","Oh!","Your body, of course!"],{0:["gentle-smile","idle"],2:["pleasant-surprise","idle"],3:["soft-laughter","cover-mouth"]}),next:{node:"appearance"}},appearance:{scene:6,lines:nt("appearance",["Goodness, imagine if I accidentally sent you into the world looking like this!","You would make quite the adorable little nightlight, wouldn't you?","Although, I suppose that wouldn't make for much of an adventure.","Come closer, darling.","Your new body should be something you feel comfortable living in.","Human, elf, demon, beastkin... or perhaps something a little more unusual.","I won't judge you. Every living creature possesses its own kind of beauty.","Tell me, my precious soul...","What would you like to look like in your next life?"],{0:["playful-grin","idle"],2:["soft-laughter","idle"],3:["gentle-smile","extend-hand"],6:["serene","blessing"]}),choices:[{label:"Create Your Character",target:{finish:"appearance"}}]},"new-form":{scene:7,lines:nt("new-form",["Oh, look at you!","Absolutely wonderful!","I think your new form suits you beautifully.","How lovely it is to see a little soul become someone new.","From this moment forward, that body is yours. Take care of it, alright?","You'll grow, change, become stronger, and perhaps one day look back on this moment with fondness."],{0:["pleasant-surprise","clasp-hands"],3:["closed-eye-smile","hand-over-heart"]}),next:{node:"farewell"}},farewell:{scene:8,lines:nt("farewell",["Well then... I suppose our time together is almost over.","I must admit, saying goodbye is my least favorite part of being a goddess.","There's so much waiting for you beyond that light.","You may become a hero, a wanderer, a scholar, or simply someone who lives a quiet and happy life.","Whatever you choose, I hope it brings you happiness.","Remember to cherish the people who stand beside you. Listen to their hearts, respect their wishes, and never take their kindness for granted.","Love is a rather extraordinary power, you know.","It cannot always be measured, learned from a book, or defeated with a sword.","And sometimes, it is the very thing that gives us the strength to continue.","Now go, my precious soul.","Live freely. Laugh often. Love deeply.","And may your new life become a story worth remembering."],{0:["bittersweet-smile","idle"],5:["gentle-smile","idle"],9:["closed-eye-smile","hand-over-heart"],11:["serene","blessing"]}),choices:[{label:"Thank you, Aeloria.",target:{node:"thanks"}},{label:"Will I ever see you again?",target:{node:"see-again"}},{label:"I'm ready to begin my new life.",target:{node:"ready-to-leave"}}]},thanks:{scene:8,lines:nt("thanks",["You're very welcome, sweetheart.","Watching you discover your happiness is more than enough for me."],{0:["closed-eye-smile","farewell-wave"]}),choices:[{label:"Begin Your New Life",target:{finish:"reincarnation"}}]},"see-again":{scene:8,lines:nt("see-again",["Hehe... who knows?","The threads of fate have a rather mysterious way of bringing people together.","Perhaps our paths will cross again someday."],{0:["playful-grin","farewell-wave"]}),choices:[{label:"Begin Your New Life",target:{finish:"reincarnation"}}]},"ready-to-leave":{scene:8,lines:nt("ready-to-leave",["Then off you go, my dear.","Your adventure awaits!"],{0:["gentle-smile","farewell-wave"]}),choices:[{label:"Begin Your New Life",target:{finish:"reincarnation"}}]}},Gh={appraisal:"neutral",ember:"magic",mending:"healing",step:"neutral"};function qx(s){if(Object.hasOwn(Gh,s))return Gh[s];const e=Kn.get(s);return e?["saint","healing-touch"].includes(e.id)||/heal|protect|barrier/i.test(e.description)?"healing":e.baseRank==="Divine"||e.baseRank==="Mythical"?"power":e.category==="Combat"?"physical":e.category==="Magic"?"magic":/beast|dragon|monster/i.test(e.description)?"monster":"neutral":"neutral"}function Kx(s){const e=s.map(qx);return["healing","power","magic","physical","monster"].find(t=>e.includes(t))??"neutral"}class Zx{constructor(e,t="neutral",n=Yx){this.key=e,this.reaction=t,this.script=n}key;reaction;script;index=0;get node(){return this.script[this.key]}get line(){return this.node.lines[this.index]}get last(){return this.index===this.node.lines.length-1}advance(e){if(!this.last){e===void 0&&this.index++;return}const t=e===void 0?this.node.next:this.node.choices?.[e]?.target;if(t){if("finish"in t)return t.finish;this.key=t.node==="$reaction"?this.reaction==="neutral"?"forgetting-body":`reaction-${this.reaction}`:t.node,this.index=0}}}class Jx{constructor(e,t,n,i){this.chamber=t,this.selection=n,this.actions=i,this.root.className="library screen",this.root.innerHTML=`
      <header class="library-head">
        <div><p class="eyebrow">Aeloria · Divine Gifts</p><h1 tabindex="-1">The Library of Souls</h1>
        <p>Choose one Divine blessing or up to three other gifts.</p></div>
        <button type="button" class="quiet" data-library="back">Reincarnation mode</button>
      </header>
      <div class="library-filters">
        <div class="library-categories" role="group" aria-label="Gift categories">
          ${B_.map(r=>`<button type="button" data-category="${r}" aria-pressed="${r==="All Skills"}">${r}</button>`).join("")}
        </div>
        <label class="sr-only" for="skill-search">Search gifts by name</label>
        <input type="search" id="skill-search" placeholder="Search the library…">
      </div>
      <div class="library-legend" aria-label="Rank colors">
        ${Object.entries(_o).map(([r,a])=>`<span style="--rank:${a}">${r}</span>`).join("")}
      </div>
      <div class="library-grid">
        <div class="library-browse">
          <div class="library-stage" tabindex="0" aria-label="Three-dimensional gift wall. Use arrow keys to inspect a gift or Page Up and Page Down to turn pages.">
            <p data-empty hidden>No gifts match your search.</p>
          </div>
          <div class="library-pages">
            <button type="button" data-library="previous" aria-label="Previous page">‹</button>
            <span data-pages aria-live="polite"></span>
            <button type="button" data-library="next" aria-label="Next page">›</button>
            <details class="library-access"><summary>Text list</summary><div data-access aria-label="Gifts on this page"></div></details>
          </div>
        </div>
        <aside class="library-inspect" aria-label="Gift inspection">
          <p class="eyebrow">Gift inspection</p>
          <div data-inspection></div>
          <button type="button" class="primary" data-library="acquire" disabled>Acquire Gift</button>
          <p data-message role="status"></p>
        </aside>
      </div>
      <footer class="library-footer">
        <div><p class="eyebrow">Selected gifts <span data-count></span></p><div data-gifts></div></div>
        <button type="button" class="primary" data-library="review" disabled>Review Gifts</button>
      </footer>
      <section class="library-review" role="dialog" aria-modal="true" aria-labelledby="review-gifts-title" hidden>
        <div class="creation-panel">
          <h2 id="review-gifts-title" tabindex="-1">Confirm your gifts</h2><div data-review></div>
          <p data-review-error role="alert"></p>
          <div class="actions"><button type="button" class="quiet" data-library="cancel">Return to Library</button>
          <button type="button" class="primary" data-library="confirm">Confirm Gifts</button></div>
        </div>
      </section>`,e.replaceChildren(this.root),this.stage=this.element(".library-stage"),this.root.addEventListener("click",this.handle),this.root.addEventListener("input",r=>{r.target.id==="skill-search"&&this.filter()}),this.stage.addEventListener("pointerdown",r=>{r.button!==0||this.pointer||(this.stage.setPointerCapture(r.pointerId),this.pointer={x:r.clientX,y:r.clientY,id:r.pointerId,moved:!1})}),this.stage.addEventListener("pointermove",r=>{const a=this.pointer;a?(a.moved||=Math.hypot(r.clientX-a.x,r.clientY-a.y)>8,a.moved&&this.stage.classList.add("dragging")):this.chamber.hoverGift(this.chamber.pickGift(r.clientX,r.clientY))}),this.stage.addEventListener("pointerleave",()=>this.chamber.hoverGift(void 0)),this.stage.addEventListener("pointerup",r=>{const a=this.pointer;if(!a||r.pointerId!==a.id)return;const o=r.clientX-a.x;if(a.moved||Math.hypot(o,r.clientY-a.y)>8)Math.abs(o)>35&&this.turn(o<0?1:-1);else{const l=this.chamber.pickGift(r.clientX,r.clientY);l&&this.inspect(Kn.get(l))}this.cancelPointer()}),this.stage.addEventListener("pointercancel",()=>this.cancelPointer()),this.stage.addEventListener("lostpointercapture",()=>this.cancelPointer()),this.root.addEventListener("keydown",r=>{if(this.reviewing){if(r.key==="Escape")r.preventDefault(),this.actions.cancel();else if(r.key==="Tab"){const[o,l]=this.root.querySelectorAll(".library-review button");r.shiftKey&&document.activeElement===o?(r.preventDefault(),l.focus()):!r.shiftKey&&(document.activeElement===l||document.activeElement===this.element("#review-gifts-title"))&&(r.preventDefault(),o.focus())}return}if(r.target!==this.stage)return;const a=this.visible.findIndex(o=>o.id===this.active?.id);if(r.key==="PageDown"||r.key==="PageUp")r.preventDefault(),this.turn(r.key==="PageDown"?1:-1);else if(r.key.startsWith("Arrow")){r.preventDefault();const o={ArrowRight:1,ArrowLeft:-1,ArrowDown:this.columns,ArrowUp:-this.columns}[r.key]??0;this.inspect(this.visible[Math.max(0,Math.min(this.visible.length-1,a<0?0:a+o))])}else(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),this.active?this.toggle():this.inspect(this.visible[0]))}),this.narrow.addEventListener("change",this.reflow),window.addEventListener("scroll",this.scroll,{passive:!0}),this.filter(),this.element("h1").focus()}chamber;selection;actions;root=document.createElement("main");stage;narrow=matchMedia("(max-width: 700px)");page=0;active;list=[];visible=[];pointer;reviewing=!1;closed=!1;element(e){return this.root.querySelector(e)}get columns(){return this.narrow.matches?4:6}get pageSize(){return this.columns*3}get pages(){return Math.max(1,Math.ceil(this.list.length/this.pageSize))}reflow=()=>{this.page=Math.min(this.page,this.pages-1),this.renderPage()};scroll=()=>this.chamber.hoverGift(void 0);cancelPointer(){this.pointer=void 0,this.stage.classList.remove("dragging")}handle=e=>{if(!(e.target instanceof Element)||e.detail>1)return;const t=e.target.closest("button");if(!(!t||t.disabled)){if(t.dataset.category){for(const n of this.root.querySelectorAll("[data-category]"))n.setAttribute("aria-pressed",String(n===t));this.filter();return}if(t.dataset.inspect){this.inspect(Kn.get(t.dataset.inspect)),this.element(".library-access").open=!1,this.element('[data-library="acquire"]').focus({preventScroll:!0});return}if(t.dataset.release){this.selection.release(t.dataset.release),this.updateSelection(),this.element('[data-library="acquire"]').focus();return}switch(t.dataset.library){case"back":this.actions.back();break;case"previous":this.turn(-1);break;case"next":this.turn(1);break;case"acquire":this.toggle();break;case"review":this.actions.review();break;case"cancel":this.actions.cancel();break;case"confirm":{const n=this.selection.ids,i=nA(n);i?this.element("[data-review-error]").textContent=i:this.actions.confirm(n);break}}}};filter(){const e=this.element('[data-category][aria-pressed="true"]').dataset.category;this.list=N_(this.element("#skill-search").value,e),this.page=0,this.renderPage()}turn(e){const t=Math.max(0,Math.min(this.pages-1,this.page+e));t!==this.page&&(this.page=t,this.renderPage())}renderPage(){this.visible=this.list.slice(this.page*this.pageSize,(this.page+1)*this.pageSize),this.element("[data-pages]").textContent=`${this.page+1} / ${this.pages} · ${this.list.length} ${this.list.length===1?"gift":"gifts"}`,this.element('[data-library="previous"]').disabled=this.page===0,this.element('[data-library="next"]').disabled=this.page+1===this.pages,this.element("[data-empty]").hidden=this.visible.length>0,this.element("[data-access]").innerHTML=this.visible.map(e=>`<button type="button" data-inspect="${e.id}">${e.name} · ${e.baseRank}</button>`).join(""),this.chamber.showGifts(this.stage,this.visible,this.columns),this.inspect(this.active&&this.visible.includes(this.active)?this.active:void 0)}inspect(e){this.active=e;const t=this.element("[data-inspection]");if(this.element("[data-message]").textContent="",!e)t.innerHTML="<h2>Select a gift</h2><p>Inspect a card to discover its current ability.</p>";else{t.innerHTML=`<canvas width="220" height="220" aria-hidden="true"></canvas>
        <h2>${e.name}</h2><p class="library-rank" style="--rank:${_o[e.baseRank]}">${e.baseRank} · ${e.category}</p>
        <p>${e.description}</p>`;const i=t.querySelector("canvas").getContext("2d");Sd(i,e,0,0,220),Td(e,r=>{i.clearRect(0,0,220,220),i.drawImage(r,0,0,220,220)})}this.updateSelection()}toggle(){const e=this.active;if(!e||this.closed||this.reviewing)return;const t=this.element("[data-message]");if(this.selection.has(e.id))this.selection.release(e.id),t.textContent=`${e.name} released.`;else{const n=this.selection.acquire(e.id);if(n){t.textContent=n;return}this.chamber.acquireGift(e.id),t.textContent=`${e.name} acquired.`}this.updateSelection()}updateSelection(){const e=this.selection.ids,t=this.active&&this.selection.has(this.active.id),n=this.element('[data-library="acquire"]');n.disabled=!this.active,n.textContent=t?"Release Gift":"Acquire Gift",this.element("[data-count]").textContent=String(e.length),this.element("[data-gifts]").innerHTML=e.length?e.map(i=>`<button type="button" data-release="${i}" aria-label="Release ${Kn.get(i).name}">${Kn.get(i).name} <span aria-hidden="true">×</span></button>`).join(""):"<span>No gifts chosen yet.</span>",this.element('[data-library="review"]').disabled=e.length===0,this.chamber.decorateGifts(this.active?.id,e)}review(e){this.reviewing=e;const t=this.element(".library-review");t.hidden=!e;for(const n of this.root.children)n!==t&&n instanceof HTMLElement&&(n.inert=e);e?(this.element("[data-review]").innerHTML=`<ul>${this.selection.ids.map(n=>{const i=Kn.get(n);return`<li><strong>${i.name}</strong> · ${i.baseRank}<p>${i.description}</p></li>`}).join("")}</ul>`,this.element("[data-review-error]").textContent="",this.element("#review-gifts-title").focus()):this.element('[data-library="review"]').focus()}error(e){this.element("[data-review-error]").textContent=e}close(e,t){if(this.closed=!0,this.narrow.removeEventListener("change",this.reflow),window.removeEventListener("scroll",this.scroll),this.root.inert=!0,this.root.style.visibility="hidden",!e||matchMedia("(prefers-reduced-motion: reduce)").matches){this.chamber.clearGifts(),t();return}this.chamber.dissolveGifts(),window.setTimeout(()=>{this.chamber.clearGifts(),t()},465)}}const $x=["Eyes","Eyebrows","Face","Skin","Body","Clothing"];class eb{constructor(e,t,n,i){this.registry=t,this.look=n;const r=document.createElement("main");this.screen=r,r.className="live-creator screen",r.innerHTML=`
      <header class="live-creator-title">
        <p>✧ &nbsp; Aeloria’s Celestial Sanctuary &nbsp; ✧</p>
        <h1 tabindex="-1">Your New Life</h1>
      </header>
      <nav class="live-creator-categories" aria-label="Appearance categories">
        <button type="button" data-frame="face" aria-current="page">Hair</button>
        ${$x.map(l=>`<button type="button" disabled>${l} <span>Locked</span></button>`).join("")}
      </nav>
      <section class="live-creator-collection" aria-labelledby="live-hair-title">
        <header><h2 id="live-hair-title">Hairstyles</h2><button type="button" class="quiet" data-reset-hair>Reset</button></header>
        <label class="live-creator-base" hidden>Character base <select aria-label="Character base"></select></label>
        <div class="live-creator-choices" aria-label="Hairstyle selection"></div>
        <p class="live-creator-status" role="status"></p>
      </section>
      <footer class="live-creator-footer">
        <button type="button" class="quiet" data-creator-back>← Back</button>
        <div class="live-creator-camera" aria-label="Character camera">
          <button type="button" class="quiet" data-rotate="-1" aria-label="Rotate left">↶</button>
          <button type="button" class="quiet" data-frame="body" aria-pressed="true">Full body</button>
          <button type="button" class="quiet" data-frame="face" aria-pressed="false">Face &amp; hair</button>
          <button type="button" class="quiet" data-rotate="1" aria-label="Rotate right">↷</button>
          <button type="button" class="quiet" data-frame="reset">Reset camera</button>
          <small>Drag to turn · Scroll to zoom</small>
        </div>
        <button type="button" class="primary" data-creator-confirm>Confirm Appearance</button>
      </footer>`,this.choices=r.querySelector(".live-creator-choices"),this.status=r.querySelector(".live-creator-status"),this.confirm=r.querySelector("[data-creator-confirm]");const a=r.querySelector("select");for(const l of t.bases.values())a.add(new Option(l.name,l.id,!1,l.id===n.baseModelId));a.closest("label").hidden=t.bases.size<2,a.addEventListener("change",()=>{o({baseModelId:a.value,hairstyleId:ui})});const o=async l=>{const c=++this.request;this.confirm.disabled=!0,this.status.textContent="Loading appearance…";try{if(!await i.select(l)||c!==this.request||!r.isConnected)return;const A=this.look.baseModelId!==l.baseModelId;this.look=l,A&&this.drawChoices(),this.updateSelection()}catch{if(c!==this.request||!r.isConnected)return;a.value=this.look.baseModelId,this.status.textContent="Couldn’t load that appearance. Your previous selection is still active."}finally{c===this.request&&r.isConnected&&(this.confirm.disabled=!1)}};r.addEventListener("click",l=>{if(!(l.target instanceof Element))return;const c=l.target.closest("button");if(c&&(c.hasAttribute("data-creator-back")&&i.back(),c.hasAttribute("data-creator-confirm")&&i.confirm(),c.hasAttribute("data-reset-hair")&&o({...this.look,hairstyleId:ui}),c.dataset.hairstyle&&o({...this.look,hairstyleId:c.dataset.hairstyle}),c.dataset.rotate&&i.rotate(Number(c.dataset.rotate)*Math.PI/6),c.dataset.frame)){const{frame:A}=c.dataset;i.frame(A==="face",A==="reset");for(const h of r.querySelectorAll("[data-frame][aria-pressed]"))h.setAttribute("aria-pressed",String(h.getAttribute("data-frame")===(A==="reset"?"body":A)))}}),this.drawChoices(),this.updateSelection(),e.replaceChildren(r),r.querySelector("h1").focus({preventScroll:!0})}registry;look;screen;choices;status;confirm;request=0;drawChoices(){this.choices.replaceChildren();const e=this.registry.bases.get(this.look.baseModelId);this.addChoice(ui,"Bald",e?.baldThumbnail);for(const t of this.registry.hairstyles.values())Object.hasOwn(t.fits,this.look.baseModelId)&&this.addChoice(t.id,t.name,t.thumbnail)}addChoice(e,t,n){const i=document.createElement("button");if(i.type="button",i.dataset.hairstyle=e,n){const a=document.createElement("img");a.src=tA(n),a.alt="",a.loading="lazy",i.append(a)}const r=document.createElement("span");r.textContent=t,i.append(r),this.choices.append(i)}updateSelection(){for(const e of this.choices.querySelectorAll("button"))e.setAttribute("aria-pressed",String(e.dataset.hairstyle===this.look.hairstyleId));this.status.textContent=this.registry.hairName(this.look.hairstyleId)}}const dt=document.querySelector("#interface"),aA=document.querySelector("#world"),Zt=new jx,Ls=new xx,Vd=Ls.load(),xo=matchMedia("(prefers-reduced-motion: reduce)"),tb='<span class="sigil" aria-hidden="true"><span>✦</span></span>',xa='<span class="arrow" aria-hidden="true"></span>';let We={...Ac},Cs=Gx(),fs=Qx(),jn,Gd=new Ud,Gl=!1,ft,bo,Ps,di;function yn(s,e,t="secondary"){return`<button type="button" class="${t}" data-action="${s}">${e}</button>`}function oA(s){return`<div class="badge">${tb}<span>${s}</span></div>`}function Dr(){dt.querySelector("h1")?.focus({preventScroll:!0})}function Hd(){ft.setView("title"),dt.innerHTML=`
    <main class="title-screen screen">
      <header class="topline">${oA("Aeloria’s Celestial Sanctuary")}<span class="edition">CHAPTER I <i></i> THE AFTERLIFE</span></header>
      <div class="title-content">
        <div class="title-crest" aria-hidden="true"><span>✧</span><b>✦</b><span>✧</span></div>
        <h1 tabindex="-1">Astral <em>Vow</em></h1>
        <div class="eyebrow title-kicker">A Life Beyond Earth</div>
        <p>When your life on Earth ends, Aeloria, the Goddess of Love and Rebirth, offers you a choice. Who will you become in your next life?</p>
        <div class="title-actions">
          ${fs?yn("resume-gifts","Continue Character Creation "+xa,"primary"):""}
          ${Cs?yn("continue","Continue "+xa,"primary")+yn("new","New Journey","quiet"):yn("new","Begin Reincarnation "+xa,"primary")}
        </div>
      </div>
      <footer class="title-footer"><span>✧ &nbsp; PHASE ONE</span><span>REINCARNATION CHAMBER &nbsp; / &nbsp; UPDATE 1.4.2</span></footer>
    </main>`,Dr()}function Qd(s=!1){ft.setView("black"),dt.innerHTML=`<main class="death screen">
    <div class="death-content">
      <h1 tabindex="-1">You Died</h1>
      <button type="button" class="death-start" data-action="awaken" ${s?"":"hidden"}>Start Your New Life</button>
      ${s?'<p role="alert">The opening assets could not load. Select Start Your New Life to try again.</p>':""}
    </div>
  </main>`;const e=dt.querySelector(".death-start");s||window.setTimeout(()=>{e.isConnected&&(e.hidden=!1)},2e3),Dr()}function Wd(){return ft.loadOpeningAssets().then(()=>!0,s=>(console.error("Could not load the opening assets",s),!1))}async function nb(){if(!Zt.advance("transition"))return;dt.querySelector("main")?.classList.add("departing"),dt.querySelector(".death-start").disabled=!0;const[s]=await Promise.all([bo,new Promise(e=>window.setTimeout(e,xo.matches?0:700))]);if(!s){Zt.advance("death"),bo=Wd(),Qd(!0);return}Zt.advance("awakening"),ft.setView("awakening"),dt.innerHTML='<main class="soul-awakening screen" aria-label="Soul awakening"></main>',window.setTimeout(()=>_t("introduction"),xo.matches?100:1150)}function Xd(){if(!Ps)return;const{line:s,node:e,last:t}=Ps,n=Zt.state==="farewell",i=t?e.choices:void 0,r=s.text;ft.setView(n?"farewell":"soul"),ft.speak(s,e.scene),dt.innerHTML=`
    <main class="dialogue soul-dialogue screen" data-scene="${e.scene}">
      ${n?"":'<div class="soul-controls"><span><kbd>DRAG</kbd> Orbit</span><span><kbd>SCROLL</kbd> Zoom</span></div>'}
      <section class="dialogue-box" aria-label="Conversation">
        <header class="dialogue-heading">
          <h1 class="speaker" tabindex="-1">Aeloria</h1>
          ${n?"":yn("skip-dialogue","Skip Dialogue","quiet")}
        </header>
        <p class="spoken-line"><span class="sr-only">${r}</span><span data-reveal aria-hidden="true"></span></p>
        <div class="actions">
          ${yn("line","Reveal line","quiet")}
          ${i?`<div class="response" hidden>
            ${i.length>1?'<span class="eyebrow">Your response</span>':""}
            <div class="response-choices">${i.map((c,A)=>yn(`response-${A}`,c.label,i.length>1?"secondary":"primary")).join("")}</div>
          </div>`:""}
        </div>
      </section>
    </main>`;const a=dt.querySelector("[data-reveal]"),o=dt.querySelector('button[data-action="line"]');let l=0;if(di=()=>{if(cancelAnimationFrame(l),di=void 0,a.textContent=r,i){const c=document.activeElement===o;o.hidden=!0;const A=dt.querySelector(".response");A.hidden=!1,c&&A.querySelector("button")?.focus()}else o.textContent="Continue"},xo.matches)di();else{const c=performance.now(),A=h=>{const u=Math.floor((h-c)/17);u>=r.length?di?.():(a.textContent=r.slice(0,u),l=requestAnimationFrame(A))};l=requestAnimationFrame(A)}Dr()}function Hl(s,e,t){return`<fieldset class="choices" aria-label="${e}">${t.map(n=>`
    <label class="choice">
      <input type="radio" name="${s}" value="${n.id}" ${We[s]===n.id?"checked":""}>
      <span class="choice-icon" aria-hidden="true">${n.icon}</span>
      <span><strong>${n.name}</strong><small>${n.description}</small></span>
      <span class="choice-mark" aria-hidden="true"></span>
    </label>`).join("")}</fieldset>`}const jd=["mode"],ib=["identity","race","difficulty","character-confirmation"],hc={mode:{tab:"Origin",title:"Choose your reincarnation",description:"Decide what you remember when you wake in your next life."},identity:{tab:"Identity",title:"Who will you be?",description:"Give your new self a name and choose a teenage starting age."},race:{tab:"Race",title:"Choose your race",description:"Choose the form you will take in your next life."},difficulty:{tab:"Difficulty",title:"Choose a death difficulty",description:"Set the intended consequences of death for your future journey."},"character-confirmation":{tab:"Confirm",title:"Confirm your appearance",description:"Review your choices before saving your character."}};function uc(s){return Object.hasOwn(hc,s)}function sb(s){return jd.some(e=>e===s)}const Ql=(s,e)=>s.find(t=>t.id===e)?.name??"";function Yd(){const s=[["Name","","character-name"],["Starting age",String(We.age)],["Reincarnation",Ql(Ir,We.mode)],["Race",Ql(iA,We.race)],["Starting gifts",We.skillIds.map(Vx).join(", ")],["Death difficulty",Ql(sA,We.difficulty)]];return We.appearance&&We.race==="human"&&s.push(["Hairstyle","","hairstyle-name"]),`<dl class="summary">${s.map(([e,t,n])=>`<div><dt>${e}</dt><dd ${n?`data-${n}`:""}>${t}</dd></div>`).join("")}</dl>`}function rb(s){switch(s){case"mode":return Hl("mode","Reincarnation mode",Ir);case"identity":return`<div class="identity">
      <label>Character name<input name="name" autocomplete="off" maxlength="32" required placeholder="Enter a name"></label>
      <label>Starting age<select name="age">${Array.from({length:7},(e,t)=>{const n=t+13;return`<option ${We.age===n?"selected":""}>${n}</option>`}).join("")}</select></label>
    </div>`;case"race":return Hl("race","Race",iA);case"difficulty":return Hl("difficulty","Death difficulty",sA);case"character-confirmation":return Yd()}}function qd(){const s=dt.querySelector("[data-character-name]");s&&(s.textContent=We.name);const e=dt.querySelector("[data-hairstyle-name]");e&&We.appearance&&(e.textContent=Ls.hairName(We.appearance.hairstyleId))}function ab(s){const e=sb(s);e?ft.setView("selection"):ft.preview(We.race);const t=e?jd:ib,n=t.indexOf(s),i=hc[s],r=s==="character-confirmation"?"Confirm Appearance & Save":"Continue";dt.innerHTML=`
    <main class="creation screen ${e?"ability-selection":"body-creation"}">
      <section class="creation-panel">
        ${oA(e?"Reincarnation Gifts":"Character Creation")}
        <ol class="steps" aria-label="${e?"Ability selection progress":"Character creation progress"}">${t.map((o,l)=>`<li ${l===n?'aria-current="step"':""} class="${l<n?"done":""}"><span>${l+1}</span>${hc[o].tab}</li>`).join("")}</ol>
        <form>
          <h1 tabindex="-1">${i.title}</h1>
          <p>${i.description}${s==="character-confirmation"&&Cs?" Saving will replace your current character.":""}</p>
          ${rb(s)}
          <div role="alert" class="error"></div>
          <div class="actions">${n>0?yn("back","← Back","quiet"):""}<button type="submit" class="primary">${r} ${xa}</button></div>
        </form>
      </section>
      ${e?"":`<div class="preview-controls" aria-label="Character preview">
        ${yn("rotate-left","Rotate left","quiet")}${yn("rotate-right","Rotate right","quiet")}
      </div>`}
    </main>`;const a=dt.querySelector('input[name="name"]');a&&(a.value=We.name),qd(),Dr()}function ob(){ft.preview(We.race),dt.innerHTML=`
    <main class="creation body-creation screen">
      <section class="creation-panel complete">
        ${oA("Aeloria’s Celestial Sanctuary")}
        <div class="eyebrow">✧ &nbsp; PHASE ONE COMPLETE</div>
        <h1 tabindex="-1">Reincarnation is ready.</h1>
        <p>Your character is saved in this browser.</p>
        ${Yd()}
        <div class="actions">${yn("title","Return to Title","primary")}</div>
      </section>
    </main>`,qd(),Dr()}function _t(s){const e=Zt.state;if(Zt.advance(s))if(e==="hair-appearance"&&(aA.removeAttribute("tabindex"),ft.cancelAppearanceSelection()),di?.(),Ps=void 0,s==="skills")ft.setView("selection"),jn?jn.review(!1):jn=new Jx(dt,ft,Gd,{back:()=>{jn?.close(!1,()=>{jn=void 0,_t("mode")})},review:()=>_t("skill-confirmation"),cancel:()=>_t("skills"),confirm:t=>{if(!(Gl||Zt.state!=="skill-confirmation")){try{Wx(We.mode,t)}catch{jn?.error("Could not save your gifts. Check whether browser storage is available.");return}We.skillIds=t,fs={mode:We.mode,skillIds:t},Gl=!0,jn?.close(!0,()=>{jn=void 0,Gl=!1,_t("appearance-dialogue")})}}});else if(s==="skill-confirmation")jn?.review(!0);else if(uc(s))ab(s);else if(s==="introduction"||s==="appearance-dialogue"||s==="farewell"){const t=s==="introduction"?"awakening":s==="farewell"?"new-form":"review";Ps=new Zx(t,Kx(We.skillIds)),Xd()}else s==="manifestation"?(dt.innerHTML='<main class="manifesting screen" aria-label="Your new form is appearing"></main>',lb()):s==="hair-appearance"?cb():s==="reincarnating"?(ft.setView("reincarnating"),dt.innerHTML='<main class="reincarnating screen" aria-label="Crossing the reincarnation portal"></main>',window.setTimeout(()=>_t("ready"),xo.matches?0:1150)):s==="death"?Qd():s==="ready"?ob():s==="title"&&Hd()}async function lb(){await Vd;const s=Ls.defaultAppearance();if(s)try{await ft.selectAppearance(s)&&(We.appearance=s)}catch{ft.clearAppearance()}Zt.state==="manifestation"&&ft.manifest(We.race,()=>_t("identity"))}function cb(){const s=We.appearance;if(!s){_t("difficulty");return}ft.openCreator(),aA.tabIndex=0,new eb(dt,Ls,s,{select:async e=>!await ft.selectAppearance(e)||Zt.state!=="hair-appearance"?!1:(We.appearance=e,!0),frame:(e,t)=>ft.frameCreator(e,t),rotate:e=>ft.rotatePreview(e),back:()=>_t("race"),confirm:()=>_t("difficulty")})}async function Ab(){const s=Cs;if(!s||(await Vd,Zt.state!=="title"||Cs!==s))return;We={...s.character};const e=We.appearance;if(e&&Ls.supports(e))try{await ft.selectAppearance(e)}catch{ft.clearAppearance()}else ft.clearAppearance();Zt.state==="title"&&_t("ready")}function Hh(s){if(!Ps||di)return;const e=Ps.advance(s);e==="skills"?_t("mode"):e==="appearance"?_t("manifestation"):e==="reincarnation"?_t("reincarnating"):Xd()}const hb={race:"identity",difficulty:"race","character-confirmation":"difficulty"},ub={mode:"skills",identity:"race",race:"difficulty",difficulty:"character-confirmation"};function db(){dt.addEventListener("click",s=>{if(!(s.target instanceof Element))return;const e=s.target.closest("button");if(e&&s.detail>1){s.preventDefault();return}const t=e?.dataset.action;if(!t)return;if(t.startsWith("response-")){Hh(Number(t.slice(9)));return}const n=Zt.state;switch(t){case"title":_t("title");break;case"new":n==="title"&&(zd(),fs=void 0,We={...Ac},ft.clearAppearance(),Gd=new Ud,_t("death"));break;case"continue":n==="title"&&Cs&&Ab();break;case"resume-gifts":if(n==="title"&&fs){const i=fs;bo.then(r=>{!r||Zt.state!=="title"||(We={...Ac,...i},_t("appearance-dialogue"))})}break;case"awaken":nb();break;case"skip-dialogue":n==="introduction"?_t("mode"):n==="appearance-dialogue"&&_t("manifestation");break;case"line":di?di():Hh();break;case"back":{const i=uc(n)&&hb[n];n==="difficulty"&&We.race==="human"&&We.appearance?_t("hair-appearance"):i&&_t(i);break}case"rotate-left":ft.rotatePreview(-Math.PI/6);break;case"rotate-right":ft.rotatePreview(Math.PI/6);break}}),dt.addEventListener("input",s=>{const e=s.target;e instanceof HTMLInputElement&&e.name==="name"&&(We.name=e.value,e.setCustomValidity(""))}),dt.addEventListener("change",s=>{const e=s.target;if(e instanceof HTMLSelectElement&&e.name==="age"&&(We.age=Number(e.value)),!(!(e instanceof HTMLInputElement)||e.type!=="radio"||!e.checked))switch(e.name){case"mode":We.mode=e.value;break;case"race":We.race=e.value,ft.preview(We.race);break;case"difficulty":We.difficulty=e.value;break}}),dt.addEventListener("submit",s=>{s.preventDefault();const e=Zt.state;if(!uc(e)||s.target!==dt.querySelector("form"))return;if(e==="identity"){const n=dt.querySelector('input[name="name"]');if(We.name=n.value.trim(),!We.name){n.setCustomValidity("Enter a character name."),n.reportValidity();return}}if(e==="race"&&We.race==="human"&&We.appearance){_t("hair-appearance");return}const t=ub[e];if(t){_t(t);return}if(e==="character-confirmation")try{We.race!=="human"&&delete We.appearance,Cs=Hx(We),fs=void 0,_t("farewell")}catch{dt.querySelector(".error").textContent="The character could not be saved. Check that this browser allows site storage and try again."}}),Hd()}try{ft=new kx(aA,Ls),bo=Wd(),db()}catch(s){console.error(s),dt.innerHTML='<main class="intro screen"><div class="intro-copy"><h1>Could not open the chamber</h1><p>Try a browser with WebGL 2 and graphics acceleration enabled.</p></div></main>'}
