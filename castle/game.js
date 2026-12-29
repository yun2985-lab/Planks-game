var y0=0,ku=1,_0=2;var Eo=1,M0=2,wa=3,ds=0,fi=1,qe=2,Bi=0,Sa=1,Fu=2,Nu=3,Uu=4,Xe=5;var Nr=100,b0=101,w0=102,S0=103,vc=104,vn=200,we=201,E0=202,T0=203,Ea=204,zn=205,A0=206,R0=207,C0=208,P0=209,I0=210,L0=211,D0=212,z0=213,k0=214,Wl=0,ql=1,Xl=2,da=3,$l=4,Yl=5,Lr=6,Zl=7,Ou=0,F0=1,N0=2,Hi=0,Bu=1,Hu=2,Vu=3,Gu=4,Wu=5,qu=6,Xu=7;var $u=300,Gs=301,ur=302,To=303,Ao=304,cs=1e3,yi=1001,Kl=1002,fn=1003,yc=1004;var Yu=1005;var Ge=1006,U0=1007;var di=1008;var Ri=1009,Zu=1010,Ku=1011,Ta=1012,_c=1013,Ci=1014,Vi=1015,Wn=1016,Mc=1017,bc=1018,Ur=1020,Ju=35902,Qu=35899,ju=1021,tf=1022,Sn=1023,hs=1026,ps=1027,ef=1028,wc=1029,pi=1030,Sc=1031;var Ec=1033,Ro=33776,Co=33777,Po=33778,Io=33779,Tc=35840,Ac=35841,Rc=35842,Cc=35843,Pc=36196,Ic=37492,Lc=37496,Dc=37488,zc=37489,Lo=37490,kc=37491,Fc=37808,Nc=37809,Uc=37810,Oc=37811,Bc=37812,Hc=37813,Vc=37814,Gc=37815,Wc=37816,qc=37817,Xc=37818,$c=37819,Yc=37820,Zc=37821,Kc=36492,Jc=36494,Qc=36495,jc=36283,th=36284,Do=36285,eh=36286;var oo=2300,Jl=2301,Vl=2302,Ru=2303,Cu=2400,Pu=2401,Iu=2402;var O0=3200;var nf=0,B0=1,Ws="",ui="srgb",Dr="srgb-linear",lo="linear",Ue="srgb";var Gl=7680;var H0=519,V0=512,G0=513,W0=514,sf=515,q0=516,X0=517,rf=518,af=519,$0=35044,Qn=35048;var zo="300 es",Oi=2e3,co=2001;function Zg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Kg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kg.Float16Array=Float16Array);function Jg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Y0(){let n=ho("canvas");return n.style.display="block",n}var $d={},pa=null;function of(...n){let t="THREE."+n.shift();pa?pa("log",t,...n):console.log(t,...n)}function Z0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ne(...n){n=Z0(n);let t="THREE."+n.shift();if(pa)pa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function jt(...n){n=Z0(n);let t="THREE."+n.shift();if(pa)pa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ls(...n){let t=n.join(" ");t in $d||($d[t]=!0,ne(...n))}function K0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var J0={[Wl]:Wl,[Xl]:Lr,[$l]:$l,[da]:Yl,[ql]:ql,[Lr]:Xl,[Zl]:Zl,[Yl]:da},us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ru=Math.PI/180,Ql=180/Math.PI;function ko(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[e&63|128]+Zn[e>>8&255]+"-"+Zn[e>>16&255]+Zn[e>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function Te(n,t,e){return Math.max(t,Math.min(e,n))}function Qg(n,t){return(n%t+t)%t}function au(n,t,e){return(1-e)*n+e*t}function nh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function lf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=lf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function t1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=lf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let o=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],v=r[a+2],x=r[a+3];if(d!==x||o!==u||c!==p||h!==v){let f=o*u+c*p+h*v+d*x;f<0&&(u=-u,p=-p,v=-v,x=-x,f=-f);let m=1-l;if(f<.9995){let _=Math.acos(f),y=Math.sin(_);m=Math.sin(m*_)/y,l=Math.sin(l*_)/y,o=o*m+u*l,c=c*m+p*l,h=h*m+v*l,d=d*m+x*l}else{o=o*m+u*l,c=c*m+p*l,h=h*m+v*l,d=d*m+x*l;let _=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=_,c*=_,h*=_,d*=_}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],v=r[a+3];return t[e]=l*v+h*d+o*p-c*u,t[e+1]=o*v+h*u+c*d-l*p,t[e+2]=c*v+h*p+l*u-o*d,t[e+3]=h*v-l*d-o*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(s/2),d=l(r/2),u=o(i/2),p=o(s/2),v=o(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*v,this._y=c*p*d-u*h*v,this._z=c*h*v+u*p*d,this._w=c*h*d-u*p*v;break;case"YXZ":this._x=u*h*d+c*p*v,this._y=c*p*d-u*h*v,this._z=c*h*v-u*p*d,this._w=c*h*d+u*p*v;break;case"ZXY":this._x=u*h*d-c*p*v,this._y=c*p*d+u*h*v,this._z=c*h*v+u*p*d,this._w=c*h*d-u*p*v;break;case"ZYX":this._x=u*h*d-c*p*v,this._y=c*p*d+u*h*v,this._z=c*h*v-u*p*d,this._w=c*h*d+u*p*v;break;case"YZX":this._x=u*h*d+c*p*v,this._y=c*p*d+u*h*v,this._z=c*h*v-u*p*d,this._w=c*h*d-u*p*v;break;case"XZY":this._x=u*h*d-c*p*v,this._y=c*p*d-u*h*v,this._z=c*h*v+u*p*d,this._w=c*h*d+u*p*v;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],d=e[10],u=i+l+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>l&&i>d){let p=2*Math.sqrt(1+i-l-d);this._w=(h-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>d){let p=2*Math.sqrt(1+l-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+d-i-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=i*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-i*c,this._z=r*h+a*c+i*o-s*l,this._w=a*h-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*i),h=2*(l*e-r*s),d=2*(r*i-a*e);return this.x=e+o*c+a*d-l*h,this.y=i+o*h+l*c-r*d,this.z=s+o*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ou.copy(this).projectOnVector(t),this.sub(ou)}reflect(t){return this.sub(ou.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ou=new nt,Yd=new Dn,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c)}set(t,e,i,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],v=i[8],x=s[0],f=s[3],m=s[6],_=s[1],y=s[4],S=s[7],E=s[2],M=s[5],g=s[8];return r[0]=a*x+l*_+o*E,r[3]=a*f+l*y+o*M,r[6]=a*m+l*S+o*g,r[1]=c*x+h*_+d*E,r[4]=c*f+h*y+d*M,r[7]=c*m+h*S+d*g,r[2]=u*x+p*_+v*E,r[5]=u*f+p*y+v*M,r[8]=u*m+p*S+v*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-i*r*h+i*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=h*a-l*c,u=l*o-h*r,p=c*r-a*o,v=e*d+i*u+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(l*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*o)*x,t[5]=(s*r-l*e)*x,t[6]=p*x,t[7]=(i*o-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lu.makeScale(t,e)),this}rotate(t){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lu.makeRotation(-t)),this}translate(t,e){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lu=new ae,Zd=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e1(){let n={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ue&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ue&&(s.r=fa(s.r),s.g=fa(s.g),s.b=fa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ws?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dr]:{primaries:t,whitePoint:i,transfer:lo,toXYZ:Zd,fromXYZ:Kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:Zd,fromXYZ:Kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),n}var Re=e1();function Hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jr,jl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{jr===void 0&&(jr=ho("canvas")),jr.width=t.width,jr.height=t.height;let s=jr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=jr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hs(e[i]/255)*255):e[i]=Hs(e[i]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n1=0,ma=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=ko(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(cu(s[a].image)):r.push(cu(s[a]))}else r=cu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function cu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var i1=0,hu=new nt,Gn=class n extends us{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=yi,s=yi,r=Ge,a=di,l=Sn,o=Ri,c=n.DEFAULT_ANISOTROPY,h=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=ko(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cs:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cs:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=$u;Gn.DEFAULT_ANISOTROPY=1;var fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Te(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,o=t.elements,c=o[0],h=o[4],d=o[8],u=o[1],p=o[5],v=o[9],x=o[2],f=o[6],m=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(v-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(v+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,S=(p+1)/2,E=(m+1)/2,M=(h+u)/4,g=(d+x)/4,b=(v+f)/4;return y>S&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=g/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=M/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=g/r,s=b/r),this.set(i,s,r,e),this}let _=Math.sqrt((f-v)*(f-v)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-v)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends us{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Gn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ma(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends tc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},uo=class extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends Gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ze=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,l,o,c,h,d,u,p,v,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c,h,d,u,p,v,x,f)}set(t,e,i,s,r,a,l,o,c,h,d,u,p,v,x,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=v,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ta.setFromMatrixColumn(t,0).length(),r=1/ta.setFromMatrixColumn(t,1).length(),a=1/ta.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,v=l*h,x=l*d;e[0]=o*h,e[4]=-o*d,e[8]=c,e[1]=p+v*c,e[5]=u-x*c,e[9]=-l*o,e[2]=x-u*c,e[6]=v+p*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,p=o*d,v=c*h,x=c*d;e[0]=u+x*l,e[4]=v*l-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-l,e[2]=p*l-v,e[6]=x+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,p=o*d,v=c*h,x=c*d;e[0]=u-x*l,e[4]=-a*d,e[8]=v+p*l,e[1]=p+v*l,e[5]=a*h,e[9]=x-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,p=a*d,v=l*h,x=l*d;e[0]=o*h,e[4]=v*c-p,e[8]=u*c+x,e[1]=o*d,e[5]=x*c+u,e[9]=p*c-v,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,p=a*c,v=l*o,x=l*c;e[0]=o*h,e[4]=x-u*d,e[8]=v*d+p,e[1]=d,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*d+v,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*o,p=a*c,v=l*o,x=l*c;e[0]=o*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=p*d-v,e[2]=v*d-p,e[6]=l*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s1,t,r1)}lookAt(t,e,i){let s=this.elements;return Si.subVectors(t,e),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),ir.crossVectors(i,Si),ir.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),ir.crossVectors(i,Si)),ir.normalize(),xl.crossVectors(Si,ir),s[0]=ir.x,s[4]=xl.x,s[8]=Si.x,s[1]=ir.y,s[5]=xl.y,s[9]=Si.y,s[2]=ir.z,s[6]=xl.z,s[10]=Si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],v=i[2],x=i[6],f=i[10],m=i[14],_=i[3],y=i[7],S=i[11],E=i[15],M=s[0],g=s[4],b=s[8],A=s[12],T=s[1],D=s[5],F=s[9],U=s[13],W=s[2],X=s[6],Z=s[10],j=s[14],J=s[3],R=s[7],N=s[11],I=s[15];return r[0]=a*M+l*T+o*W+c*J,r[4]=a*g+l*D+o*X+c*R,r[8]=a*b+l*F+o*Z+c*N,r[12]=a*A+l*U+o*j+c*I,r[1]=h*M+d*T+u*W+p*J,r[5]=h*g+d*D+u*X+p*R,r[9]=h*b+d*F+u*Z+p*N,r[13]=h*A+d*U+u*j+p*I,r[2]=v*M+x*T+f*W+m*J,r[6]=v*g+x*D+f*X+m*R,r[10]=v*b+x*F+f*Z+m*N,r[14]=v*A+x*U+f*j+m*I,r[3]=_*M+y*T+S*W+E*J,r[7]=_*g+y*D+S*X+E*R,r[11]=_*b+y*F+S*Z+E*N,r[15]=_*A+y*U+S*j+E*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],v=t[3],x=t[7],f=t[11],m=t[15],_=o*p-c*u,y=l*p-c*d,S=l*u-o*d,E=a*p-c*h,M=a*u-o*h,g=a*d-l*h;return e*(x*_-f*y+m*S)-i*(v*_-f*E+m*M)+s*(v*y-x*E+m*g)-r*(v*S-x*M+f*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-i*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],v=t[12],x=t[13],f=t[14],m=t[15],_=e*l-i*a,y=e*o-s*a,S=e*c-r*a,E=i*o-s*l,M=i*c-r*l,g=s*c-r*o,b=h*x-d*v,A=h*f-u*v,T=h*m-p*v,D=d*f-u*x,F=d*m-p*x,U=u*m-p*f,W=_*U-y*F+S*D+E*T-M*A+g*b;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/W;return t[0]=(l*U-o*F+c*D)*X,t[1]=(s*F-i*U-r*D)*X,t[2]=(x*g-f*M+m*E)*X,t[3]=(u*M-d*g-p*E)*X,t[4]=(o*T-a*U-c*A)*X,t[5]=(e*U-s*T+r*A)*X,t[6]=(f*S-v*g-m*y)*X,t[7]=(h*g-u*S+p*y)*X,t[8]=(a*F-l*T+c*b)*X,t[9]=(i*T-e*F-r*b)*X,t[10]=(v*M-x*S+m*_)*X,t[11]=(d*S-h*M-p*_)*X,t[12]=(l*A-a*D-o*b)*X,t[13]=(e*D-i*A+s*b)*X,t[14]=(x*y-v*E-f*_)*X,t[15]=(h*E-d*y+u*_)*X,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+i,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,d=l+l,u=r*c,p=r*h,v=r*d,x=a*h,f=a*d,m=l*d,_=o*c,y=o*h,S=o*d,E=i.x,M=i.y,g=i.z;return s[0]=(1-(x+m))*E,s[1]=(p+S)*E,s[2]=(v-y)*E,s[3]=0,s[4]=(p-S)*M,s[5]=(1-(u+m))*M,s[6]=(f+_)*M,s[7]=0,s[8]=(v+y)*g,s[9]=(f-_)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ta.set(s[0],s[1],s[2]).length(),l=ta.set(s[4],s[5],s[6]).length(),o=ta.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zi.copy(this);let c=1/a,h=1/l,d=1/o;return Zi.elements[0]*=c,Zi.elements[1]*=c,Zi.elements[2]*=c,Zi.elements[4]*=h,Zi.elements[5]*=h,Zi.elements[6]*=h,Zi.elements[8]*=d,Zi.elements[9]*=d,Zi.elements[10]*=d,e.setFromRotationMatrix(Zi),i.x=a,i.y=l,i.z=o,this}makePerspective(t,e,i,s,r,a,l=Oi,o=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),v,x;if(o)v=r/(a-r),x=a*r/(a-r);else if(l===Oi)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===co)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=Oi,o=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),v,x;if(o)v=1/(a-r),x=a/(a-r);else if(l===Oi)v=-2/(a-r),x=-(a+r)/(a-r);else if(l===co)v=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ta=new nt,Zi=new ze,s1=new nt(0,0,0),r1=new nt(1,1,1),ir=new nt,xl=new nt,Si=new nt,Jd=new ze,Qd=new Dn,_i=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qd.setFromEuler(this),this.setFromQuaternion(Qd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},a1=0,jd=new nt,ea=new Dn,ks=new ze,vl=new nt,io=new nt,o1=new nt,l1=new Dn,t0=new nt(1,0,0),e0=new nt(0,1,0),n0=new nt(0,0,1),i0={type:"added"},c1={type:"removed"},na={type:"childadded",child:null},uu={type:"childremoved",child:null},fu=!0,du=!0,fs=class n extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=ko(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new nt,e=new _i,i=new Dn,s=new nt(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new ae}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=fu,this.matrixWorldAutoUpdate=du,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ea.setFromAxisAngle(t,e),this.quaternion.multiply(ea),this}rotateOnWorldAxis(t,e){return ea.setFromAxisAngle(t,e),this.quaternion.premultiply(ea),this}rotateX(t){return this.rotateOnAxis(t0,t)}rotateY(t){return this.rotateOnAxis(e0,t)}rotateZ(t){return this.rotateOnAxis(n0,t)}translateOnAxis(t,e){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(t0,t)}translateY(t){return this.translateOnAxis(e0,t)}translateZ(t){return this.translateOnAxis(n0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ks.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vl.copy(t):vl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ks.lookAt(io,vl,this.up):ks.lookAt(vl,io,this.up),this.quaternion.setFromRotationMatrix(ks),s&&(ks.extractRotation(s.matrixWorld),ea.setFromRotationMatrix(ks),this.quaternion.premultiply(ea.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(i0),na.child=t,this.dispatchEvent(na),na.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(c1),uu.child=t,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ks.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ks.multiply(t.parent.matrixWorld)),t.applyMatrix4(ks),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(i0),na.child=t,this.dispatchEvent(na),na.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,o1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,l1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];r(t.shapes,d)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),v=a(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),du}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),du=t}};fs.DEFAULT_UP=new nt(0,1,0);var Ir=class extends fs{constructor(){super(),this.isGroup=!0,this.type="Group"}},h1={type:"move"},xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,i),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&u>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(h1)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ir;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function pu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Pe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=Qg(t,1),e=Te(e,0,1),i=Te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=pu(a,r,t+1/3),this.g=pu(a,r,t),this.b=pu(a,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=ui){function i(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ui){let i=Q0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=fa(t.r),this.g=fa(t.g),this.b=fa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ui){return Re.workingToColorSpace(Kn.copy(this),t),Math.round(Te(Kn.r*255,0,255))*65536+Math.round(Te(Kn.g*255,0,255))*256+Math.round(Te(Kn.b*255,0,255))}getHexString(t=ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(Kn.copy(this),e);let i=Kn.r,s=Kn.g,r=Kn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=h<=.5?d/(a+l):d/(2-a-l),a){case i:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-i)/d+2;break;case r:o=(i-s)/d+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=ui){Re.workingToColorSpace(Kn.copy(this),t);let e=Kn.r,i=Kn.g,s=Kn.b;return t!==ui?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Tr),Ki.s===0&&(Ki.h=Tr.h),Tr.s===0&&(Tr.h=Ki.h);let i=au(Ki.h,Tr.h,e),s=au(Ki.s,Tr.s,e),r=au(Ki.l,Tr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new Pe;Pe.NAMES=Q0;var Mi=class extends fs{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ji=new nt,Fs=new nt,mu=new nt,Ns=new nt,ia=new nt,sa=new nt,s0=new nt,gu=new nt,xu=new nt,vu=new nt,yu=new fe,_u=new fe,Mu=new fe,fo=class n{constructor(t=new nt,e=new nt,i=new nt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ji.subVectors(t,e),s.cross(Ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ji.subVectors(s,e),Fs.subVectors(i,e),mu.subVectors(t,e);let a=Ji.dot(Ji),l=Ji.dot(Fs),o=Ji.dot(mu),c=Fs.dot(Fs),h=Fs.dot(mu),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*o-l*h)*u,v=(a*h-l*o)*u;return r.set(1-p-v,v,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ns)===null?!1:Ns.x>=0&&Ns.y>=0&&Ns.x+Ns.y<=1}static getInterpolation(t,e,i,s,r,a,l,o){return this.getBarycoord(t,e,i,s,Ns)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Ns.x),o.addScaledVector(a,Ns.y),o.addScaledVector(l,Ns.z),o)}static getInterpolatedAttribute(t,e,i,s,r,a){return yu.setScalar(0),_u.setScalar(0),Mu.setScalar(0),yu.fromBufferAttribute(t,e),_u.fromBufferAttribute(t,i),Mu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yu,r.x),a.addScaledVector(_u,r.y),a.addScaledVector(Mu,r.z),a}static isFrontFacing(t,e,i,s){return Ji.subVectors(i,e),Fs.subVectors(t,e),Ji.cross(Fs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),Fs.subVectors(this.a,this.b),Ji.cross(Fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,l;ia.subVectors(s,i),sa.subVectors(r,i),gu.subVectors(t,i);let o=ia.dot(gu),c=sa.dot(gu);if(o<=0&&c<=0)return e.copy(i);xu.subVectors(t,s);let h=ia.dot(xu),d=sa.dot(xu);if(h>=0&&d<=h)return e.copy(s);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(i).addScaledVector(ia,a);vu.subVectors(t,r);let p=ia.dot(vu),v=sa.dot(vu);if(v>=0&&p<=v)return e.copy(r);let x=p*c-o*v;if(x<=0&&c>=0&&v<=0)return l=c/(c-v),e.copy(i).addScaledVector(sa,l);let f=h*v-p*d;if(f<=0&&d-h>=0&&p-v>=0)return s0.subVectors(r,s),l=(d-h)/(d-h+(p-v)),e.copy(s).addScaledVector(s0,l);let m=1/(f+x+u);return a=x*m,l=u*m,e.copy(i).addScaledVector(ia,a).addScaledVector(sa,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},or=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Qi):Qi.fromBufferAttribute(r,a),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yl.copy(i.boundingBox)),yl.applyMatrix4(t.matrixWorld),this.union(yl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(so),_l.subVectors(this.max,so),ra.subVectors(t.a,so),aa.subVectors(t.b,so),oa.subVectors(t.c,so),!bu(u1,ra,aa,oa,_l)))return!1;sr.subVectors(aa,ra),rr.subVectors(oa,aa),Ar.subVectors(ra,oa);let e=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Ar.z,Ar.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Ar.z,0,-Ar.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Ar.y,Ar.x,0];return bu(e,ra,aa,oa,_l)?(Ml.crossVectors(sr,rr),e=[Ml.x,Ml.y,Ml.z],bu(e,ra,aa,oa,_l)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Us=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Qi=new nt,yl=new or,ra=new nt,aa=new nt,oa=new nt,sr=new nt,rr=new nt,Ar=new nt,so=new nt,_l=new nt,Ml=new nt,Rr=new nt,u1=[1,0,0,0,1,0,0,0,1];function bu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Rr.fromArray(n,r);let l=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),o=t.dot(Rr),c=e.dot(Rr),h=i.dot(Rr);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var An=new nt,bl=new Kt,f1=0,Be=class extends us{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$0,this.updateRanges=[],this.gpuType=Vi,this.version=0,this._normalizationScale=t!==void 0?lf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bl.fromBufferAttribute(this,e),bl.applyMatrix3(t),this.setXY(e,bl.x,bl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix3(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):t1(t,this.array)}};var po=class extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var mo=class extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var gn=class extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}},d1=new or,ro=new nt,wu=new nt,va=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):d1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ro,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(wu)),this.expandByPoint(ro.copy(t.center).sub(wu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},p1=0,Ui=new ze,Su=new fs,la=new nt,Ei=new or,ao=new or,as=new nt,wl=new nt,Sl=new nt,hn=class n extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=ko(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zg(t)?mo:po)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return Su.lookAt(t),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(la).negate(),this.translate(la.x,la.y,la.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(wl.addVectors(this.boundingBox.min,Ei.min),Sl.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(wl),this.boundingBox.expandByPoint(Sl)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new va);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];ao.setFromBufferAttribute(l),this.morphTargetsRelative?(wl.addVectors(Ei.min,ao.min),Sl.addVectors(Ei.max,ao.max),Ei.expandByPoint(wl),Ei.expandByPoint(Sl)):(Ei.expandByPoint(ao.min),Ei.expandByPoint(ao.max))}Ei.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)as.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(as));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)as.fromBufferAttribute(l,c),o&&(la.fromBufferAttribute(t,c),as.add(la)),s=Math.max(s,i.distanceToSquared(as))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Be(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)l[A]=new nt,o[A]=new nt;let h=new nt,d=new nt,u=new nt,p=new Kt,v=new Kt,x=new Kt,f=new nt,m=new nt;function _(A,T,D){c[A]=c[T]=c[D]=1,h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,T),u.fromBufferAttribute(i,D),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,T),x.fromBufferAttribute(r,D),d.sub(h),u.sub(h),v.sub(p),x.sub(p);let F=1/(v.x*x.y-x.x*v.y);isFinite(F)&&(f.copy(d).multiplyScalar(x.y).addScaledVector(u,-v.y).multiplyScalar(F),m.copy(u).multiplyScalar(v.x).addScaledVector(d,-x.x).multiplyScalar(F),l[A].add(f),l[T].add(f),l[D].add(f),o[A].add(m),o[T].add(m),o[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,T=y.length;A<T;++A){let D=y[A],F=D.start,U=D.count;for(let W=F,X=Math.min(t.count,F+U);W<X;W+=3)_(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let S=new nt,E=new nt,M=new nt,g=new nt;function b(A){M.fromBufferAttribute(s,A),g.copy(M);let T=l[A];S.copy(T),S.sub(M.multiplyScalar(M.dot(T))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),E.crossVectors(g,T);let F=E.dot(o[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,F)}for(let A=0,T=i.count;A<T;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new nt,r=new nt,a=new nt,l=new nt,o=new nt,c=new nt,h=new nt,d=new nt;if(t)for(let u=0,p=t.count;u<p;u+=3){let v=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),l.fromBufferAttribute(i,v),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),l.add(h),o.add(h),c.add(h),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)as.fromBufferAttribute(t,e),as.normalize(),t.setXYZ(e,as.x,as.y,as.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),p=0,v=0;for(let x=0,f=o.length;x<f;x++){l.isInterleavedBufferAttribute?p=o[x]*l.data.stride+l.offset:p=o[x]*h;for(let m=0;m<h;m++)u[v++]=c[p++]}return new Be(u,h,d)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,i);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,i);o.push(p)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let c=i[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Eu=new nt,m1=new nt,g1=new ae,ji=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Eu.subVectors(i,e).cross(m1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||g1.getNormalMatrix(t),s=this.coplanarPoint(Eu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},x1=0,zr=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=ko(),this.name="",this.type="Material",this.blending=Sa,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=zn,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gl,this.stencilZFail=Gl,this.stencilZPass=Gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ji().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Os=new nt,Tu=new nt,El=new nt,Tl=new nt,go=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Os.copy(this.origin).addScaledVector(this.direction,e),Os.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Tu.copy(t).add(e).multiplyScalar(.5),El.copy(e).sub(t).normalize(),Tl.copy(this.origin).sub(Tu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(El),l=Tl.dot(this.direction),o=-Tl.dot(El),c=Tl.lengthSq(),h=Math.abs(1-a*a),d,u,p,v;if(h>0)if(d=a*o-l,u=a*l-o,v=r*h,d>=0)if(u>=-v)if(u<=v){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*l)+u*(a*d+u+2*o)+c}else u=r,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*o)+c;else u=-r,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*o)+c;else u<=-v?(d=Math.max(0,-(-a*r+l)),u=d>0?-r:Math.min(Math.max(-r,-o),r),p=-d*d+u*(u+2*o)+c):u<=v?(d=0,u=Math.min(Math.max(-r,-o),r),p=u*(u+2*o)+c):(d=Math.max(0,-(a*r+l)),u=d>0?r:Math.min(Math.max(-r,-o),r),p=-d*d+u*(u+2*o)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tu).addScaledVector(El,u),p}intersectSphere(t,e){if(t.radius<0)return null;Os.subVectors(t.center,this.origin);let i=Os.dot(this.direction),s=Os.dot(Os)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(t.min.z-u.z)*d,o=(t.max.z-u.z)*d):(l=(t.max.z-u.z)*d,o=(t.min.z-u.z)*d),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Os)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,v=e.x-a.x,x=e.y-a.y,f=e.z-a.z,m=i.x-a.x,_=i.y-a.y,y=i.z-a.z,S=Math.abs(o),E=Math.abs(c),M=Math.abs(h),g,b,A,T,D,F,U,W,X,Z,j,J;if(S>=E&&S>=M?(A=o,F=d,X=v,J=m,o>=0?(g=c,b=h,T=u,D=p,U=x,W=f,Z=_,j=y):(g=h,b=c,T=p,D=u,U=f,W=x,Z=y,j=_)):E>=M?(A=c,F=u,X=x,J=_,c>=0?(g=h,b=o,T=p,D=d,U=f,W=v,Z=y,j=m):(g=o,b=h,T=d,D=p,U=v,W=f,Z=m,j=y)):(A=h,F=p,X=f,J=y,h>=0?(g=o,b=c,T=d,D=u,U=v,W=x,Z=m,j=_):(g=c,b=o,T=u,D=d,U=x,W=v,Z=_,j=m)),A===0)return null;let R=g/A,N=b/A,I=1/A,O=T-R*F,tt=D-N*F,w=U-R*X,V=W-N*X,z=Z-R*J,H=j-N*J,L=z*V-H*w,k=O*H-tt*z,$=w*tt-V*O;if(s){if(L<0||k<0||$<0)return null}else if((L<0||k<0||$<0)&&(L>0||k>0||$>0))return null;let Q=L+k+$;if(Q===0)return null;let ot=I*(L*F+k*X+$*J);return(Q>0?ot<0:ot>0)?null:this.at(ot/Q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nc=class extends zr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},r0=new ze,Cr=new go,Al=new va,a0=new nt,Rl=new nt,Cl=new nt,Pl=new nt,o0=new nt,l0=new nt,c0=new nt,Il=new Kt,Ll=new Kt,Dl=new Kt,Au=new fe,zl=new fe,h0=new nt,kl=new nt,ie=class extends fs{constructor(t=new hn,e=new nc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){zl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=o[c];d!==0&&(Au.fromBufferAttribute(a[c],e),l?zl.addScaledVector(Au,d):zl.addScaledVector(Au.sub(i),d))}i.add(zl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),Cr.copy(t.ray).recast(t.near),!(Al.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Al,a0)===null||Cr.origin.distanceToSquared(a0)>(t.far-t.near)**2))&&(r0.copy(r).invert(),Cr.copy(t.ray).applyMatrix4(r0),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let v=0,x=u.length;v<x;v++){let f=u[v],m=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let S=_,E=y;S<E;S+=3){let M=l.getX(S),g=l.getX(S+1),b=l.getX(S+2);s=Fl(this,m,t,i,c,h,d,M,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=v,m=x;f<m;f+=3){let _=l.getX(f),y=l.getX(f+1),S=l.getX(f+2);s=Fl(this,a,t,i,c,h,d,_,y,S),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let v=0,x=u.length;v<x;v++){let f=u[v],m=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let S=_,E=y;S<E;S+=3){let M=S,g=S+1,b=S+2;s=Fl(this,m,t,i,c,h,d,M,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=v,m=x;f<m;f+=3){let _=f,y=f+1,S=f+2;s=Fl(this,a,t,i,c,h,d,_,y,S),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function v1(n,t,e,i,s,r,a,l){let o;if(t.side===fi?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,t.side===ds,l),o===null)return null;kl.copy(l),kl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(kl);return c<e.near||c>e.far?null:{distance:c,point:kl.clone(),object:n}}function Fl(n,t,e,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,Rl),n.getVertexAttribute("position",o,Cl),n.getVertexAttribute("position",c,Pl);let h=v1(n,t,e,i,Rl,Cl,Pl,h0);if(h){let d=new nt;fo.getBarycoord(h0,Rl,Cl,Pl,d),s&&(n.getVertexAttribute("uv",l,Il),n.getVertexAttribute("uv",o,Ll),n.getVertexAttribute("uv",c,Dl),h.uv=new Kt().addScaledVector(Il,d.x).addScaledVector(Ll,d.y).addScaledVector(Dl,d.z)),r&&(n.getVertexAttribute("uv1",l,Il),n.getVertexAttribute("uv1",o,Ll),n.getVertexAttribute("uv1",c,Dl),h.uv1=new Kt().addScaledVector(Il,d.x).addScaledVector(Ll,d.y).addScaledVector(Dl,d.z)),a&&(n.getVertexAttribute("normal",l,o0),n.getVertexAttribute("normal",o,l0),n.getVertexAttribute("normal",c,c0),h.normal=new nt().addScaledVector(o0,d.x).addScaledVector(l0,d.y).addScaledVector(c0,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new nt,materialIndex:0};fo.getNormal(Rl,Cl,Pl,u.normal),h.face=u,h.barycoord=d}return h}var Ti=class extends Gn{constructor(t=null,e=1,i=1,s,r,a,l,o,c=fn,h=fn,d,u){super(null,a,l,o,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class extends Be{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Pr=new va,y1=new Kt(.5,.5),Nl=new nt,kr=class{constructor(t=new ji,e=new ji,i=new ji,s=new ji,r=new ji,a=new ji){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi,i=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],v=r[8],x=r[9],f=r[10],m=r[11],_=r[12],y=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,p-h,m-v,E-_).normalize(),s[1].setComponents(c+a,p+h,m+v,E+_).normalize(),s[2].setComponents(c+l,p+d,m+x,E+y).normalize(),s[3].setComponents(c-l,p-d,m-x,E-y).normalize(),i)s[4].setComponents(o,u,f,S).normalize(),s[5].setComponents(c-o,p-u,m-f,E-S).normalize();else if(s[4].setComponents(c-o,p-u,m-f,E-S).normalize(),e===Oi)s[5].setComponents(c+o,p+u,m+f,E+S).normalize();else if(e===co)s[5].setComponents(o,u,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(t){Pr.center.set(0,0,0);let e=y1.distanceTo(t.center);return Pr.radius=.7071067811865476+e,Pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Nl.x=s.normal.x>0?t.max.x:t.min.x,Nl.y=s.normal.y>0?t.max.y:t.min.y,Nl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},u0=new ze,ic=class n{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];u0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new kr),i[s].setFromProjectionMatrix(u0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new kr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xo=class extends Gn{constructor(t=[],e=Gs,i,s,r,a,l,o,c,h){super(t,e,i,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vo=class extends Gn{constructor(t,e,i,s,r,a,l,o,c){super(t,e,i,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends Gn{constructor(t,e,i=Ci,s,r,a,l=fn,o=fn,c,h=hs,d=1){if(h!==hs&&h!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ma(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yo=class extends ts{constructor(t,e=Ci,i=Gs,s,r,a=fn,l=fn,o,c=hs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_o=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ya=class n extends hn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],d=[],u=0,p=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new gn(c,3)),this.setAttribute("normal",new gn(h,3)),this.setAttribute("uv",new gn(d,2));function v(x,f,m,_,y,S,E,M,g,b,A){let T=S/g,D=E/b,F=S/2,U=E/2,W=M/2,X=g+1,Z=b+1,j=0,J=0,R=new nt;for(let N=0;N<Z;N++){let I=N*D-U;for(let O=0;O<X;O++){let tt=O*T-F;R[x]=tt*_,R[f]=I*y,R[m]=W,c.push(R.x,R.y,R.z),R[x]=0,R[f]=0,R[m]=M>0?1:-1,h.push(R.x,R.y,R.z),d.push(O/g),d.push(1-N/b),j+=1}}for(let N=0;N<b;N++)for(let I=0;I<g;I++){let O=u+I+X*N,tt=u+I+X*(N+1),w=u+(I+1)+X*(N+1),V=u+(I+1)+X*N;o.push(O,tt,V),o.push(tt,w,V),J+=6}l.addGroup(p,J,A),p+=J,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _a=class n extends hn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],v=0,x=[],f=i/2,m=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new gn(d,3)),this.setAttribute("normal",new gn(u,3)),this.setAttribute("uv",new gn(p,2));function _(){let S=new nt,E=new nt,M=0,g=(e-t)/i;for(let b=0;b<=r;b++){let A=[],T=b/r,D=T*(e-t)+t;for(let F=0;F<=s;F++){let U=F/s,W=U*o+l,X=Math.sin(W),Z=Math.cos(W);E.x=D*X,E.y=-T*i+f,E.z=D*Z,d.push(E.x,E.y,E.z),S.set(X,g,Z).normalize(),u.push(S.x,S.y,S.z),p.push(U,1-T),A.push(v++)}x.push(A)}for(let b=0;b<s;b++)for(let A=0;A<r;A++){let T=x[A][b],D=x[A+1][b],F=x[A+1][b+1],U=x[A][b+1];(t>0||A!==0)&&(h.push(T,D,U),M+=3),(e>0||A!==r-1)&&(h.push(D,F,U),M+=3)}c.addGroup(m,M,0),m+=M}function y(S){let E=v,M=new Kt,g=new nt,b=0,A=S===!0?t:e,T=S===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,f*T,0),u.push(0,T,0),p.push(.5,.5),v++;let D=v;for(let F=0;F<=s;F++){let W=F/s*o+l,X=Math.cos(W),Z=Math.sin(W);g.x=A*Z,g.y=f*T,g.z=A*X,d.push(g.x,g.y,g.z),u.push(0,T,0),M.x=X*.5+.5,M.y=Z*.5*T+.5,p.push(M.x,M.y),v++}for(let F=0;F<s;F++){let U=E+F,W=D+F;S===!0?h.push(W,W+1,U):h.push(W+1,W,U),b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mo=class n extends _a{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,i,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var We=class n extends hn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(i),o=Math.floor(s),c=l+1,h=o+1,d=t/l,u=e/o,p=[],v=[],x=[],f=[];for(let m=0;m<h;m++){let _=m*u-a;for(let y=0;y<c;y++){let S=y*d-r;v.push(S,-_,0),x.push(0,0,1),f.push(y/l),f.push(1-m/o)}}for(let m=0;m<o;m++)for(let _=0;_<l;_++){let y=_+c*m,S=_+c*(m+1),E=_+1+c*(m+1),M=_+1+c*m;p.push(y,S,M),p.push(S,E,M)}this.setIndex(p),this.setAttribute("position",new gn(v,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var bo=class n extends hn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,h=[],d=new nt,u=new nt,p=[],v=[],x=[],f=[];for(let m=0;m<=i;m++){let _=[],y=m/i,S=a+y*l,E=t*Math.cos(S),M=Math.sqrt(t*t-E*E),g=0;m===0&&a===0?g=.5/e:m===i&&o===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let A=b/e,T=s+A*r;d.x=-M*Math.cos(T),d.y=E,d.z=M*Math.sin(T),v.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),f.push(A+g,1-y),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let y=h[m][_+1],S=h[m][_],E=h[m+1][_],M=h[m+1][_+1];(m!==0||a>0)&&p.push(y,S,M),(m!==i-1||o<Math.PI)&&p.push(S,E,M)}this.setIndex(p),this.setAttribute("position",new gn(v,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Or(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(f0(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(f0(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function jn(n){let t={};for(let e=0;e<n.length;e++){let i=Or(n[e]);for(let s in i)t[s]=i[s]}return t}function f0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var j0={clone:Or,merge:jn},M1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ge=class extends zr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M1,this.fragmentShader=b1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Or(t.uniforms),this.uniformsGroups=_1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ma=class extends ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var sc=class extends zr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends zr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ca(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ul(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var lr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ac=class extends lr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Pu:r=t,l=2*e-i;break;case Iu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Pu:a=t,o=2*i-e;break;case Iu:a=1,o=i+s[1]-s[0];break;default:a=t-1,o=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(i-e)/(s-e),x=v*v,f=x*v,m=-u*f+2*u*x-u*v,_=(1+u)*f+(-1.5-2*u)*x+(-.5+u)*v+1,y=(-1-p)*f+(1.5+p)*x+.5*v,S=p*f-p*x;for(let E=0;E!==l;++E)r[E]=m*a[h+E]+_*a[c+E]+y*a[o+E]+S*a[d+E];return r}},oc=class extends lr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*d+a[o+u]*h;return r}},lc=class extends lr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cc=class extends lr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(i-e)/(s-e),x=1-v;for(let f=0;f!==l;++f)r[f]=a[c+f]*x+a[o+f]*v;return r}let u=l*2,p=t-1;for(let v=0;v!==l;++v){let x=a[c+v],f=a[o+v],m=p*u+v*2,_=d[m],y=d[m+1],S=t*u+v*2,E=h[S],M=h[S+1],g=S1(i,e,_,E,s);r[v]=tp(g,x,y,M,f)}return r}};function tp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function w1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function S1(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let l=tp(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let o=w1(r,t,e,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ca(e,this.TimeBufferType),this.values=ca(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ca(t.times,Array),values:ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ul(t.settings)&&(i.settings={inTangents:ca(t.settings.inTangents,Array),outTangents:ca(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oo:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case Vl:e=this.InterpolantFactoryMethodSmooth;break;case Ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ne("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ul(this.settings)&&(d0(this.settings.inTangents,t),d0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ul(this.settings)&&(p0(this.settings.inTangents,t),p0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){jt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){jt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Jg(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vl,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let d=l*i,u=d-i,p=d+i;for(let v=0;v!==i;++v){let x=e[d+v];if(x!==e[u+v]||x!==e[p+v]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let d=l*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function d0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function p0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=Jl;var cr=class extends Ai{constructor(t,e,i){super(t,e,i)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=oo;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};hc.prototype.ValueTypeName="color";var uc=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};uc.prototype.ValueTypeName="number";var fc=class extends lr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Dn.slerpFlat(r,0,a,c-l,a,c,o);return r}},wo=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Ai{constructor(t,e,i){super(t,e,i)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=oo;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};dc.prototype.ValueTypeName="vector";var pc=class{constructor(t,e,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],v=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ep=new pc,mc=class{constructor(t){this.manager=t!==void 0?t:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ol=new nt,Bl=new Dn,os=new nt,Vs=class extends fs{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ol,Bl,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Bl,os.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ol,Bl,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Bl,os.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ar=new nt,m0=new Kt,g0=new Kt,Jn=class extends Vs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ql*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ru*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ql*2*Math.atan(Math.tan(ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ar.x,ar.y).multiplyScalar(-t/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ar.x,ar.y).multiplyScalar(-t/ar.z)}getViewSize(t,e){return this.getViewBounds(t,m0,g0),e.subVectors(g0,m0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ru*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gc=class extends Vs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var xn=class extends hn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ha=-90,ua=1,ba=class extends fs{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jn(ha,ua,t,e);s.layers=this.layers,this.add(s);let r=new Jn(ha,ua,t,e);r.layers=this.layers,this.add(r);let a=new Jn(ha,ua,t,e);a.layers=this.layers,this.add(a);let l=new Jn(ha,ua,t,e);l.layers=this.layers,this.add(l);let o=new Jn(ha,ua,t,e);o.layers=this.layers,this.add(o);let c=new Jn(ha,ua,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},xc=class extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hf="\\[\\]\\.:\\/",E1=new RegExp("["+hf+"]","g"),uf="[^"+hf+"]",T1="[^"+hf.replace("\\.","")+"]",A1=/((?:WC+[\/:])*)/.source.replace("WC",uf),R1=/(WCOD+)?/.source.replace("WCOD",T1),C1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uf),P1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uf),I1=new RegExp("^"+A1+R1+C1+P1+"$"),L1=["material","materials","bones","map"],Hl=["__proto__","constructor","prototype"],Lu=class{constructor(t,e,i){let s=i||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},rn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E1,"")}static parseTrackName(t){let e=I1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);L1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=i(l.children);if(o)return o}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hl.includes(i)||Hl.includes(e.objectIndex)||Hl.includes(s)||Hl.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=Lu;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ub=new Float32Array(1);var x0=new ze,So=class{constructor(t,e,i=0,s=1/0){this.ray=new go(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return x0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(x0),this}intersectObject(t,e=!0,i=[]){return Du(t,this,i,e),i.sort(v0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Du(t[s],this,i,e);return i.sort(v0),i}};function v0(n,t){return n.distance-t.distance}function Du(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,l=r.length;a<l;a++)Du(r[a],t,e,!0)}}var zu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Bs=D1();function D1(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(i[o]=0,i[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(i[o]=1024>>-c-14,i[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(i[o]=c+15<<10,i[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(i[o]=31744,i[o|256]=64512,s[o]=24,s[o|256]=24):(i[o]=31744,i[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function z1(n){Math.abs(n)>65504&&ne("DataUtils.toHalfFloat(): Value out of range."),n=Te(n,-65504,65504),Bs.floatView[0]=n;let t=Bs.uint32View[0],e=t>>23&511;return Bs.baseTable[e]+((t&8388607)>>Bs.shiftTable[e])}function k1(n){let t=n>>10;return Bs.uint32View[0]=Bs.mantissaTable[Bs.offsetTable[t]+(n&1023)]+Bs.exponentTable[t],Bs.floatView[0]}var Fr=class{static toHalfFloat(t){return z1(t)}static fromHalfFloat(t){return k1(t)}};function ff(n,t,e,i){let s=F1(i);switch(e){case ju:return n*t;case ef:return n*t/s.components*s.byteLength;case wc:return n*t/s.components*s.byteLength;case pi:return n*t*2/s.components*s.byteLength;case Sc:return n*t*2/s.components*s.byteLength;case tf:return n*t*3/s.components*s.byteLength;case Sn:return n*t*4/s.components*s.byteLength;case Ec:return n*t*4/s.components*s.byteLength;case Ro:case Co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Po:case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:case Cc:return Math.max(n,16)*Math.max(t,8)/4;case Tc:case Rc:return Math.max(n,8)*Math.max(t,8)/2;case Pc:case Ic:case Dc:case zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lc:case Lo:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Kc:case Jc:case Qc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case jc:case th:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Do:case eh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F1(n){switch(n){case Ri:case Zu:return{byteLength:1,components:1};case Ta:case Ku:case Wn:return{byteLength:2,components:1};case Mc:case bc:return{byteLength:2,components:4};case Ci:case _c:case Vi:return{byteLength:4,components:1};case Ju:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function U1(n){let t=new WeakMap;function e(o,c){let h=o.array,d=o.usage,u=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,d),o.onUploadCallback();let v;if(h instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=n.HALF_FLOAT;else if(h instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=n.SHORT;else if(h instanceof Uint32Array)v=n.UNSIGNED_INT;else if(h instanceof Int32Array)v=n.INT;else if(h instanceof Int8Array)v=n.BYTE;else if(h instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let v=1;v<u.length;v++){let x=u[p],f=u[v];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++p,u[p]=f)}u.length=p+1;for(let v=0,x=u.length;v<x;v++){let f=u[v];n.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var O1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B1=`#ifdef USE_ALPHAHASH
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
#endif`,H1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q1=`#ifdef USE_AOMAP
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
#endif`,X1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$1=`#ifdef USE_BATCHING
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
#endif`,Y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q1=`#ifdef USE_IRIDESCENCE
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
#endif`,j1=`#ifdef USE_BUMPMAP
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lx=`#define PI 3.141592653589793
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
} // validated`,cx=`vec3 transformedNormal = objectNormal;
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
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ex=`#ifdef USE_GRADIENTMAP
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
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Px=`#ifdef USE_ANISOTROPY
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
#endif`,Ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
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
#endif`,Fx=`uniform sampler2D dfgLUT;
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
}`,Nx=`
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qx=`#if defined( USE_MORPHCOLORS )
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
#endif`,jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ov=`#ifdef USE_NORMALMAP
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
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wv=`float getShadowMask() {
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
}`,Sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ov=`uniform sampler2D t2D;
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`uniform float backgroundBlurriness;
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`#include <common>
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
}`,qv=`#if DEPTH_PACKING == 3200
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
}`,Xv=`#define DISTANCE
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
}`,$v=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`uniform float scale;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,jv=`uniform vec3 diffuse;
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
}`,ty=`#define LAMBERT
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
}`,ey=`#define LAMBERT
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
}`,ny=`#define MATCAP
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
}`,iy=`#define MATCAP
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
}`,sy=`#define NORMAL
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
}`,ry=`#define NORMAL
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
}`,ay=`#define PHONG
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
}`,oy=`#define PHONG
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
}`,ly=`#define STANDARD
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
}`,cy=`#define STANDARD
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
}`,hy=`#define TOON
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
}`,uy=`#define TOON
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
}`,fy=`uniform float size;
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
}`,dy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 color;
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
}`,gy=`uniform float rotation;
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
}`,xy=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:O1,alphahash_pars_fragment:B1,alphamap_fragment:H1,alphamap_pars_fragment:V1,alphatest_fragment:G1,alphatest_pars_fragment:W1,aomap_fragment:q1,aomap_pars_fragment:X1,batching_pars_vertex:$1,batching_vertex:Y1,begin_vertex:Z1,beginnormal_vertex:K1,bsdfs:J1,iridescence_fragment:Q1,bumpmap_pars_fragment:j1,clipping_planes_fragment:tx,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:sx,color_pars_fragment:rx,color_pars_vertex:ax,color_vertex:ox,common:lx,defaultnormal_vertex:cx,displacementmap_pars_vertex:hx,displacementmap_vertex:ux,emissivemap_fragment:fx,emissivemap_pars_fragment:dx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:xx,envmap_pars_fragment:vx,envmap_pars_vertex:yx,envmap_physical_pars_fragment:Px,envmap_vertex:_x,fog_vertex:Mx,fog_pars_vertex:bx,fog_fragment:wx,fog_pars_fragment:Sx,gradientmap_pars_fragment:Ex,lightmap_pars_fragment:Tx,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Rx,lights_pars_begin:Cx,lights_toon_fragment:Ix,lights_toon_pars_fragment:Lx,lights_phong_fragment:Dx,lights_phong_pars_fragment:zx,lights_physical_fragment:kx,lights_physical_pars_fragment:Fx,lights_fragment_begin:Nx,lights_fragment_maps:Ux,lights_fragment_end:Ox,lightprobes_pars_fragment:Bx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Wx,map_fragment:qx,map_pars_fragment:Xx,map_particle_fragment:$x,map_particle_pars_fragment:Yx,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Kx,morphinstance_vertex:Jx,morphcolor_vertex:Qx,morphnormal_vertex:jx,morphtarget_pars_vertex:tv,morphtarget_vertex:ev,normal_fragment_begin:nv,normal_fragment_maps:iv,normal_pars_fragment:sv,normal_pars_vertex:rv,normal_vertex:av,normalmap_pars_fragment:ov,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:uv,opaque_fragment:fv,packing:dv,premultiplied_alpha_fragment:pv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:xv,roughnessmap_fragment:vv,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:_v,shadowmap_pars_vertex:Mv,shadowmap_vertex:bv,shadowmask_pars_fragment:wv,skinbase_vertex:Sv,skinning_pars_vertex:Ev,skinning_vertex:Tv,skinnormal_vertex:Av,specularmap_fragment:Rv,specularmap_pars_fragment:Cv,tonemapping_fragment:Pv,tonemapping_pars_fragment:Iv,transmission_fragment:Lv,transmission_pars_fragment:Dv,uv_pars_fragment:zv,uv_pars_vertex:kv,uv_vertex:Fv,worldpos_vertex:Nv,background_vert:Uv,background_frag:Ov,backgroundCube_vert:Bv,backgroundCube_frag:Hv,cube_vert:Vv,cube_frag:Gv,depth_vert:Wv,depth_frag:qv,distance_vert:Xv,distance_frag:$v,equirect_vert:Yv,equirect_frag:Zv,linedashed_vert:Kv,linedashed_frag:Jv,meshbasic_vert:Qv,meshbasic_frag:jv,meshlambert_vert:ty,meshlambert_frag:ey,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:ay,meshphong_frag:oy,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:hy,meshtoon_frag:uy,points_vert:fy,points_frag:dy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:xy},Uo=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ya(5,5,5),r=new ge({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fi,blending:Bi});r.uniforms.tEquirect.value=e;let a=new ie(s,r),l=e.minFilter;return e.minFilter===di&&(e.minFilter=Ge),new ba(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},rh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ba(1,10,null),this._boxMesh=new ie(new ya(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Gs||t.mapping===ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=ip(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=np(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ip(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=np(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ah(n,t,e){return new Uo(n,{minFilter:di,generateMipmaps:t,type:Wn,colorSpace:Dr,depthBuffer:e})}function Ra(n,t,e){return new ge({name:n,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:fi,blending:Bi,depthTest:!1,depthWrite:!1})}function np(n){return Ra(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ip(n){return Ra(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vy=256,sp=256,yy=512,mf=class{constructor(t){this._cubeMapGenerator=new rh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nh(6/r),16),vy),l=Math.min(2*a,sp),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ah(a,!1,!1),i.texture.minFilter=Ge);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=_y());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gs||t.mapping===ur?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nh(s),sp),yy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ah(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function _y(){return Ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Nt={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},gs={basic:{uniforms:jn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:jn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:jn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:jn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:jn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Pe(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:jn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:jn([Nt.points,Nt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:jn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:jn([Nt.common,Nt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:jn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:jn([Nt.sprite,Nt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:jn([Nt.common,Nt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:jn([Nt.lights,Nt.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};gs.physical={uniforms:jn([gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var ih={r:0,b:0,g:0},My=new ze,Sp=new ae;Sp.set(-1,0,0,0,1,0,0,0,1);function by(n,t,e,i,s,r){let a=new Pe(0),l=s===!0?0:1,o,c,h=null,d=0,u=null,p=new WeakMap,v=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let g=M.mapping;(g===Gs||g===ur||g===To||g===Ao)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(E):M=t.get(M)}return M}function f(E){let M=E.background,g=p.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(E,g));let b=E.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==b){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;v===null&&(v=new mf(n)),g.renderTarget=v.fromTexture(M,b,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function m(E){let M=!1,g=x(E);g===null?y(a,l):g&&g.isColor&&(y(g,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,M){let g=x(M);g&&g.isCubeTexture?(c===void 0&&(c=new ie(new ya(1,1,1),new ge({name:"BackgroundCubeMaterial",uniforms:Or(gs.backgroundCube.uniforms),vertexShader:gs.backgroundCube.vertexShader,fragmentShader:gs.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(My.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sp),c.material.toneMapped=Re.getTransfer(g.colorSpace)!==Ue,(h!==g||d!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new ie(new We(2,2),new ge({name:"BackgroundMaterial",uniforms:Or(gs.background.uniforms),vertexShader:gs.background.vertexShader,fragmentShader:gs.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=Re.getTransfer(g.colorSpace)!==Ue,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function y(E,M){E.getRGB(ih,cf(n)),e.buffers.color.setClear(ih.r,ih.g,ih.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),l=M,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,y(a,l)},render:m,addToRenderList:_,dispose:S}}function wy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function l(D,F,U,W,X){let Z=!1,j=d(D,W,U,F);r!==j&&(r=j,c(r.object)),Z=p(D,W,U,X),Z&&v(D,W,U,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(D,F,U,W),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function o(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function d(D,F,U,W){let X=W.wireframe===!0,Z=i[F.id];Z===void 0&&(Z={},i[F.id]=Z);let j=D.isInstancedMesh===!0?D.id:0,J=Z[j];J===void 0&&(J={},Z[j]=J);let R=J[U.id];R===void 0&&(R={},J[U.id]=R);let N=R[X];return N===void 0&&(N=u(o()),R[X]=N),N}function u(D){let F=[],U=[],W=[];for(let X=0;X<e;X++)F[X]=0,U[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:W,object:D,attributes:{},index:null}}function p(D,F,U,W){let X=r.attributes,Z=F.attributes,j=0,J=U.getAttributes();for(let R in J)if(J[R].location>=0){let I=X[R],O=Z[R];if(O===void 0&&(R==="instanceMatrix"&&D.instanceMatrix&&(O=D.instanceMatrix),R==="instanceColor"&&D.instanceColor&&(O=D.instanceColor)),I===void 0||I.attribute!==O||O&&I.data!==O.data)return!0;j++}return r.attributesNum!==j||r.index!==W}function v(D,F,U,W){let X={},Z=F.attributes,j=0,J=U.getAttributes();for(let R in J)if(J[R].location>=0){let I=Z[R];I===void 0&&(R==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),R==="instanceColor"&&D.instanceColor&&(I=D.instanceColor));let O={};O.attribute=I,I&&I.data&&(O.data=I.data),X[R]=O,j++}r.attributes=X,r.attributesNum=j,r.index=W}function x(){let D=r.newAttributes;for(let F=0,U=D.length;F<U;F++)D[F]=0}function f(D){m(D,0)}function m(D,F){let U=r.newAttributes,W=r.enabledAttributes,X=r.attributeDivisors;U[D]=1,W[D]===0&&(n.enableVertexAttribArray(D),W[D]=1),X[D]!==F&&(n.vertexAttribDivisor(D,F),X[D]=F)}function _(){let D=r.newAttributes,F=r.enabledAttributes;for(let U=0,W=F.length;U<W;U++)F[U]!==D[U]&&(n.disableVertexAttribArray(U),F[U]=0)}function y(D,F,U,W,X,Z,j){j===!0?n.vertexAttribIPointer(D,F,U,X,Z):n.vertexAttribPointer(D,F,U,W,X,Z)}function S(D,F,U,W){x();let X=W.attributes,Z=U.getAttributes(),j=F.defaultAttributeValues;for(let J in Z){let R=Z[J];if(R.location>=0){let N=X[J];if(N===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(N=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(N=D.instanceColor)),N!==void 0){let I=N.normalized,O=N.itemSize,tt=t.get(N);if(tt===void 0)continue;let w=tt.buffer,V=tt.type,z=tt.bytesPerElement,H=V===n.INT||V===n.UNSIGNED_INT||N.gpuType===_c;if(N.isInterleavedBufferAttribute){let L=N.data,k=L.isInterleavedBuffer===!0?L.stride:L.itemSize,$=N.offset;if(L.isInstancedInterleavedBuffer||L.isInstancedBufferAttribute){for(let Q=0;Q<R.locationSize;Q++)m(R.location+Q,L.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let Q=0;Q<R.locationSize;Q++)f(R.location+Q);n.bindBuffer(n.ARRAY_BUFFER,w);for(let Q=0;Q<R.locationSize;Q++)y(R.location+Q,O/R.locationSize,V,I,k*z,($+O/R.locationSize*Q)*z,H)}else{if(N.isInstancedBufferAttribute){for(let L=0;L<R.locationSize;L++)m(R.location+L,N.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let L=0;L<R.locationSize;L++)f(R.location+L);n.bindBuffer(n.ARRAY_BUFFER,w);for(let L=0;L<R.locationSize;L++)y(R.location+L,O/R.locationSize,V,I,O*z,O/R.locationSize*L*z,H)}}else if(j!==void 0){let I=j[J];if(I!==void 0)switch(I.length){case 2:n.vertexAttrib2fv(R.location,I);break;case 3:n.vertexAttrib3fv(R.location,I);break;case 4:n.vertexAttrib4fv(R.location,I);break;default:n.vertexAttrib1fv(R.location,I)}}}}_()}function E(){A();for(let D in i){let F=i[D];for(let U in F){let W=F[U];for(let X in W){let Z=W[X];for(let j in Z)h(Z[j].object),delete Z[j];delete W[X]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let U in F){let W=F[U];for(let X in W){let Z=W[X];for(let j in Z)h(Z[j].object),delete Z[j];delete W[X]}}delete i[D.id]}function g(D){for(let F in i){let U=i[F];for(let W in U){let X=U[W];if(X[D.id]===void 0)continue;let Z=X[D.id];for(let j in Z)h(Z[j].object),delete Z[j];delete X[D.id]}}}function b(D){for(let F in i){let U=i[F],W=D.isInstancedMesh===!0?D.id:0,X=U[W];if(X!==void 0){for(let Z in X){let j=X[Z];for(let J in j)h(j[J].object),delete j[J];delete X[Z]}delete U[W],Object.keys(U).length===0&&delete i[F]}}}function A(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function Sy(n,t,e){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),e.update(c,i,1)}function a(o,c,h){h!==0&&(n.drawArraysInstanced(i,o,c,h),e.update(c,i,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Ey(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Sn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let b=g===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Ri&&g!==Vi&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:S,maxSamples:E,samples:M}}function Ty(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ji,l=new ae,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let v=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,m=n.get(d);if(!s||v===null||v.length===0||r&&!f)r?h(null):c();else{let _=r?0:i,y=_*4,S=m.clippingState||null;o.value=S,S=h(v,u,y,p);for(let E=0;E!==y;++E)S[E]=e[E];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,v){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=o.value,v!==!0||f===null){let m=p+x*4,_=u.matrixWorldInverse;l.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,S=p;y!==x;++y,S+=4)a.copy(d[y]).applyMatrix4(_,l),a.normal.toArray(f,S),f[S+3]=a.constant}o.value=f,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var rp=256,Ay=3,Ry=20,Ep=256,Tp=16,Cy=3,Py=new nt,Iy=new Pe,oh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:l=Py}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,u=o.autoClearColor,p=o.autoClearDepth,v=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(Iy));let f=new ba(i,s,h);return f.position.copy(l),f.update(o,t),o.autoClear=d,o.autoClearColor=u,o.autoClearDepth=p,o.autoClearStencil=v,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rp,nh(t))}_fromTexture(t,e){t.mapping===Gs||t.mapping===ur?this._setSize(t.image.length===0?rp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ah(t,!1,!1),i=Math.log2(t)-Ay;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ah(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ly(),this._integrationMaterial=Dy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Tp);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-Cy)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Ep*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Ly(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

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
	`)}function Dy(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function zy(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ry}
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
	`)}function ky(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===To||p===Ao)if(t.has(u)){let v=t.get(u).texture;return l(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let x=new Uo(v.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===To||p===Ao,x=p===Gs||p===ur;if(v||x){let f=e.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new oh(n)),f=v?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let _=u.image;return v&&_&&_.height>0||x&&_&&o(_)?(i===null&&(i=new oh(n)),f=v?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function l(u,p){return p===To?u.mapping=Gs:p===Ao&&(u.mapping=ur),u}function o(u){let p=0,v=6;for(let x=0;x<v;x++)u[x]!==void 0&&p++;return p===v}function c(u){let p=u.target;p.removeEventListener("dispose",c);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Fy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ls("WebGLRenderer: "+i+" extension not supported."),s}}}function Ny(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function l(v){o(v.target)}function o(v){v.index!==null&&t.remove(v.index);for(let f in v.attributes)t.remove(v.attributes[f]);v.removeEventListener("dispose",l),delete s[v.id],a.unregister(v);let x=r.get(v);x&&(t.remove(x),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(v){let x=v.attributes;for(let f in x)t.update(x[f],n.ARRAY_BUFFER)}function d(v){let x=v.index,f=v.attributes.position,m=0;if(f===void 0)return;let _=x!==null?x.count:f.count-1,y=f.count>=65535?mo:po,S=new y(Math.ceil(_/3)*6,1),E=S.array;if(x!==null){let g=x.array;m=x.version;for(let b=0,A=0;b<_;b+=3){let T=g[b+0],D=g[b+1],F=g[b+2];E[A++]=T,E[A++]=D,E[A++]=D,E[A++]=F,E[A++]=F,E[A++]=T}}else{m=f.version;for(let g=0,b=0;g<_;g+=3){let A=g+0,T=g+1,D=g+2;E[b++]=A,E[b++]=T,E[b++]=T,E[b++]=D,E[b++]=D,E[b++]=A}}S.version=m;let M=r.get(v);M&&t.remove(M),r.set(v,S)}function u(v){let x=r.get(v);if(x){let f=v.index;f!==null&&x.version<f.version&&d(v)}else d(v);return r.get(v)}function p(){for(let v in s){let x=s[v].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Uy(n,t,e){let i;function s(d){i=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let x=0;for(let f=0;f<p;f++)x+=u[f];e.update(x,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Oy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function By(n,t,e){let i=new WeakMap,s=new fe;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(l);if(u===void 0||u.count!==d){let A=function(){g.dispose(),i.delete(l),l.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],y=0;p===!0&&(y=1),v===!0&&(y=2),x===!0&&(y=3);let S=l.attributes.position.count*y,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*E*4*d),g=new uo(M,S,E,d);g.type=Vi,g.needsUpdate=!0;let b=y*4;for(let T=0;T<d;T++){let D=f[T],F=m[T],U=_[T],W=S*E*4*T;for(let X=0;X<D.count;X++){let Z=X*b;p===!0&&(s.fromBufferAttribute(D,X),M[W+Z+0]=s.x,M[W+Z+1]=s.y,M[W+Z+2]=s.z,M[W+Z+3]=0),v===!0&&(s.fromBufferAttribute(F,X),M[W+Z+4]=s.x,M[W+Z+5]=s.y,M[W+Z+6]=s.z,M[W+Z+7]=0),x===!0&&(s.fromBufferAttribute(U,X),M[W+Z+8]=s.x,M[W+Z+9]=s.y,M[W+Z+10]=s.z,M[W+Z+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new Kt(S,E)},i.set(l,u),l.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let v=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",v),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Hy(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Vy={[Bu]:"LINEAR_TONE_MAPPING",[Hu]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[Gu]:"ACES_FILMIC_TONE_MAPPING",[qu]:"AGX_TONE_MAPPING",[Xu]:"NEUTRAL_TONE_MAPPING",[Wu]:"CUSTOM_TONE_MAPPING"};function Gy(n,t,e,i,s,r){let a=new wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new hn;h.setAttribute("position",new gn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gn([0,2,0,0,2,0],2));let d=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ie(h,d),p=new gc(-1,1,1,-1,0,1),v=null,x=null,f=!1,m,_=null,y=[],S=!1,E=performance.now();this.setSize=function(M,g){a.setSize(M,g),l!==null&&l.setSize(M,g),o!==null&&o.setSize(M,g);for(let b=0;b<y.length;b++){let A=y[b];A.setSize&&A.setSize(M,g)}},this.setEffects=function(M){y=M,S=y.length>0&&y[0].isRenderPass===!0;let g=a.width,b=a.height;y.length>0&&l===null&&(l=new wn(g,b,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),o=new wn(g,b,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&y.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new ts(g,b),r===!0&&(c.format=ps,c.type=Ur)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<y.length;T++){let D=y[T];D.setSize&&D.setSize(g,b),A&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,g){if(f||M.toneMapping===Hi&&y.length===0)return!1;if(_=g,g!==null){let b=g.width,A=g.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return S===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Hi,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=m,f=!0;let g=performance.now(),b=(g-E)/1e3;E=g;let A=a,T=l;for(let D=0;D<y.length;D++){let F=y[D];F.enabled!==!1&&(F.render(M,T,A,b),F.needsSwap!==!1&&(A=T,T=T===l?o:l))}if(v!==M.outputColorSpace||x!==M.toneMapping){v=M.outputColorSpace,x=M.toneMapping,d.defines={},Re.getTransfer(v)===Ue&&(d.defines.SRGB_TRANSFER="");let D=Vy[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(_),M.render(u,p),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Ap=new Gn,Rp=new ts(1,1),Cp=new yo(1),Pp=new uo,Ip=new ec,Lp=new xo,ap=[],op=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function Ca(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function kn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ch(n,t){let e=op[t];e===void 0&&(e=new Int32Array(t),op[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Wy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function qy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;n.uniform2fv(this.addr,t),Fn(e,t)}}function Xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;n.uniform3fv(this.addr,t),Fn(e,t)}}function $y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;n.uniform4fv(this.addr,t),Fn(e,t)}}function Yy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(kn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fn(e,t)}else{if(kn(e,i))return;hp.set(i),n.uniformMatrix2fv(this.addr,!1,hp),Fn(e,i)}}function Zy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(kn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fn(e,t)}else{if(kn(e,i))return;cp.set(i),n.uniformMatrix3fv(this.addr,!1,cp),Fn(e,i)}}function Ky(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(kn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fn(e,t)}else{if(kn(e,i))return;lp.set(i),n.uniformMatrix4fv(this.addr,!1,lp),Fn(e,i)}}function Jy(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Qy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;n.uniform2iv(this.addr,t),Fn(e,t)}}function jy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;n.uniform3iv(this.addr,t),Fn(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;n.uniform4iv(this.addr,t),Fn(e,t)}}function e_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;n.uniform2uiv(this.addr,t),Fn(e,t)}}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;n.uniform3uiv(this.addr,t),Fn(e,t)}}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;n.uniform4uiv(this.addr,t),Fn(e,t)}}function hh(n){return n.version===0&&(n.compareFunction=af,n.needsUpdate=!0),n}function r_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=hh(Rp):r=Ap,e.setTexture2D(t||r,s)}function a_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ip,s)}function o_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=hh(Cp):r=Lp,e.setTextureCube(t||r,s)}function l_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pp,s)}function c_(n){switch(n){case 5126:return Wy;case 35664:return qy;case 35665:return Xy;case 35666:return $y;case 35674:return Yy;case 35675:return Zy;case 35676:return Ky;case 5124:case 35670:return Jy;case 35667:case 35671:return Qy;case 35668:case 35672:return jy;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}function h_(n,t){n.uniform1fv(this.addr,t)}function u_(n,t){let e=Ca(t,this.size,2);n.uniform2fv(this.addr,e)}function f_(n,t){let e=Ca(t,this.size,3);n.uniform3fv(this.addr,e)}function d_(n,t){let e=Ca(t,this.size,4);n.uniform4fv(this.addr,e)}function p_(n,t){let e=Ca(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function m_(n,t){let e=Ca(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function g_(n,t){let e=Ca(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function x_(n,t){n.uniform1iv(this.addr,t)}function v_(n,t){n.uniform2iv(this.addr,t)}function y_(n,t){n.uniform3iv(this.addr,t)}function __(n,t){n.uniform4iv(this.addr,t)}function M_(n,t){n.uniform1uiv(this.addr,t)}function b_(n,t){n.uniform2uiv(this.addr,t)}function w_(n,t){n.uniform3uiv(this.addr,t)}function S_(n,t){n.uniform4uiv(this.addr,t)}function E_(n,t,e){let i=this.cache,s=t.length,r=ch(e,s);kn(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=hh(Rp):a=Ap;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function T_(n,t,e){let i=this.cache,s=t.length,r=ch(e,s);kn(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ip,r[a])}function A_(n,t,e){let i=this.cache,s=t.length,r=ch(e,s);kn(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=hh(Cp):a=Lp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function R_(n,t,e){let i=this.cache,s=t.length,r=ch(e,s);kn(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pp,r[a])}function C_(n){switch(n){case 5126:return h_;case 35664:return u_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return __;case 5125:return M_;case 36294:return b_;case 36295:return w_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}var gf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=c_(e.type)}},xf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C_(e.type)}},vf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},df=/(\w+)(\])?(\[|\.)?/g;function up(n,t){n.seq.push(t),n.map[t.id]=t}function P_(n,t,e){let i=n.name,s=i.length;for(df.lastIndex=0;;){let r=df.exec(i),a=df.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){up(e,c===void 0?new gf(l,n,t):new xf(l,n,t));break}else{let d=e.map[l];d===void 0&&(d=new vf(l),up(e,d)),e=d}}}var Aa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);P_(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function fp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var I_=37297,L_=0;function D_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var dp=new ae;function z_(n){Re._getMatrix(dp,Re.workingColorSpace,n);let t=`mat3( ${dp.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(n)){case lo:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function pp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+D_(n.getShaderSource(t),l)}else return r}function k_(n,t){let e=z_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F_={[Bu]:"Linear",[Hu]:"Reinhard",[Vu]:"Cineon",[Gu]:"ACESFilmic",[qu]:"AgX",[Xu]:"Neutral",[Wu]:"Custom"};function N_(n,t){let e=F_[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sh=new nt;function U_(){Re.getLuminanceCoefficients(sh);let n=sh.x.toFixed(4),t=sh.y.toFixed(4),e=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function B_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function H_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function No(n){return n!==""}function mp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yf(n){return n.replace(V_,G_)}function G_(n,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yf(e)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(n){return n.replace(W_,q_)}function q_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var X_={[Eo]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function $_(n){return X_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y_={[ur]:"ENVMAP_MODE_REFRACTION"};function Z_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Y_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K_={[Ou]:"ENVMAP_BLENDING_MULTIPLY",[F0]:"ENVMAP_BLENDING_MIX",[N0]:"ENVMAP_BLENDING_ADD"};function J_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":K_[n.combine]||"ENVMAP_BLENDING_NONE"}function Q_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=$_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Z_(e),d=J_(e),u=O_(e),p=B_(r),v=s.createProgram(),x,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(No).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(No).join(`
`),f.length>0&&(f+=`
`)):(x=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),f=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?_e.tonemapping_pars_fragment:"",e.toneMapping!==Hi?N_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,k_("linearToOutputTexel",e.outputColorSpace),U_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(No).join(`
`)),a=yf(a),a=mp(a,e),a=gp(a,e),l=yf(l),l=mp(l,e),l=gp(l,e),a=xp(a),l=xp(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=m+x+a,y=m+f+l,S=fp(s,s.VERTEX_SHADER,_),E=fp(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(T){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(E)||"",W=D.trim(),X=F.trim(),Z=U.trim(),j=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,S,E);else{let R=pp(s,S,"vertex"),N=pp(s,E,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+W+`
`+R+`
`+N)}else W!==""?ne("WebGLProgram: Program Info Log:",W):(X===""||Z==="")&&(J=!1);J&&(T.diagnostics={runnable:j,programLog:W,vertexShader:{log:X,prefix:x},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(S),s.deleteShader(E),g=new Aa(s,v),b=H_(s,v)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(v,I_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=E,this}var j_=0,_f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mf(t),e.set(t,i)),i}},Mf=class{constructor(t){this.id=j_++,this.code=t,this.usedTimes=0}};function t2(n){return n===pi||n===Lo||n===Do}function e2(n,t,e,i,s,r){let a=new ga,l=new _f,o=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return o.add(g),g===0?"uv":`uv${g}`}function v(g,b,A,T,D,F){let U=T.fog,W=D.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,j=t.get(g.envMap||X,Z),J=u[g.type],R=i.precision;g.precision!==null&&(R=i.getMaxPrecision(g.precision),R!==g.precision&&ne("WebGLProgram.getParameters:",g.precision,"not supported, using",R,"instead."));let N=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,I=N!==void 0?N.length:0,O=0;W.morphAttributes.position!==void 0&&(O=1),W.morphAttributes.normal!==void 0&&(O=2),W.morphAttributes.color!==void 0&&(O=3);let tt,w,V,z;if(J){let kt=gs[J];tt=kt.vertexShader,w=kt.fragmentShader}else{tt=g.vertexShader,w=g.fragmentShader;let kt=l.getVertexShaderStage(g),ye=l.getFragmentShaderStage(g);l.update(g,kt,ye),V=kt.id,z=ye.id}let H=n.getRenderTarget(),L=n.state.buffers.depth.getReversed(),k=D.isInstancedMesh===!0,$=D.isBatchedMesh===!0,Q=!!g.map,ot=!!g.matcap,xt=!!j,wt=xt&&j.isPMREMTexture===!0,At=!!g.aoMap,Vt=!!g.lightMap,Ft=!!g.bumpMap&&g.wireframe===!1,Dt=!!g.normalMap,Qt=!!g.displacementMap,le=!!g.emissiveMap,pn=!!g.metalnessMap,Qe=!!g.roughnessMap,Pn=g.anisotropy>0,K=g.clearcoat>0,Ni=g.diffuseRoughness>0,ln=g.dispersion>0,cn=g.retroreflectivity>0,Rt=g.iridescence>0,In=g.sheen>0,te=g.transmission>0,ce=Pn&&!!g.anisotropyMap,B=K&&!!g.clearcoatMap,C=K&&!!g.clearcoatNormalMap,it=K&&!!g.clearcoatRoughnessMap,yt=Ni&&!!g.diffuseRoughnessMap,mt=Rt&&!!g.iridescenceMap,Et=Rt&&!!g.iridescenceThicknessMap,Ct=In&&!!g.sheenColorMap,ht=In&&!!g.sheenRoughnessMap,ut=!!g.specularMap,Tt=!!g.specularColorMap,Gt=!!g.specularIntensityMap,q=te&&!!g.transmissionMap,ct=te&&!!g.thicknessMap,_t=!!g.gradientMap,bt=!!g.alphaMap,Lt=g.alphaTest>0,zt=!!g.alphaHash,ee=!!g.extensions,Mt=Hi;g.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let me=wt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Yt={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:tt,fragmentShader:w,defines:g.defines,customVertexShaderID:V,customFragmentShaderID:z,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:R,batching:$,batchingColor:$&&D._colorsTexture!==null,instancing:k,instancingColor:k&&D.instanceColor!==null,instancingMorph:k&&D.morphTexture!==null,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Q,matcap:ot,envMap:xt,envMapMode:xt&&j.mapping,envMapPMREM:wt,envMapMaxLod:wt?me.length-1:null,envMapSize:wt?me[0].width:null,aoMap:At,lightMap:Vt,bumpMap:Ft,normalMap:Dt,displacementMap:Qt,emissiveMap:le,normalMapObjectSpace:Dt&&g.normalMapType===B0,normalMapTangentSpace:Dt&&g.normalMapType===nf,packedNormalMap:Dt&&g.normalMapType===nf&&t2(g.normalMap.format),metalnessMap:pn,roughnessMap:Qe,anisotropy:Pn,anisotropyMap:ce,clearcoat:K,clearcoatMap:B,clearcoatNormalMap:C,clearcoatRoughnessMap:it,diffuseRoughness:Ni,diffuseRoughnessMap:yt,dispersion:ln,retroreflection:cn,iridescence:Rt,iridescenceMap:mt,iridescenceThicknessMap:Et,sheen:In,sheenColorMap:Ct,sheenRoughnessMap:ht,specularMap:ut,specularColorMap:Tt,specularIntensityMap:Gt,transmission:te,transmissionMap:q,thicknessMap:ct,gradientMap:_t,opaque:g.transparent===!1&&g.blending===Sa&&g.alphaToCoverage===!1,alphaMap:bt,alphaTest:Lt,alphaHash:zt,combine:g.combine,mapUv:Q&&p(g.map.channel),aoMapUv:At&&p(g.aoMap.channel),lightMapUv:Vt&&p(g.lightMap.channel),bumpMapUv:Ft&&p(g.bumpMap.channel),normalMapUv:Dt&&p(g.normalMap.channel),displacementMapUv:Qt&&p(g.displacementMap.channel),emissiveMapUv:le&&p(g.emissiveMap.channel),metalnessMapUv:pn&&p(g.metalnessMap.channel),roughnessMapUv:Qe&&p(g.roughnessMap.channel),anisotropyMapUv:ce&&p(g.anisotropyMap.channel),clearcoatMapUv:B&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ht&&p(g.sheenRoughnessMap.channel),specularMapUv:ut&&p(g.specularMap.channel),specularColorMapUv:Tt&&p(g.specularColorMap.channel),specularIntensityMapUv:Gt&&p(g.specularIntensityMap.channel),transmissionMapUv:q&&p(g.transmissionMap.channel),thicknessMapUv:ct&&p(g.thicknessMap.channel),alphaMapUv:bt&&p(g.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Dt||Pn),vertexNormals:!!W.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!W.attributes.uv&&(Q||bt),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||W.attributes.normal===void 0&&Dt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:L,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:O,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(kt=>kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Q&&g.map.isVideoTexture===!0&&Re.getTransfer(g.map.colorSpace)===Ue,decodeVideoTextureEmissive:le&&g.emissiveMap.isVideoTexture===!0&&Re.getTransfer(g.emissiveMap.colorSpace)===Ue,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===qe,flipSided:g.side===fi,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ee&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&g.extensions.multiDraw===!0||$)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Yt.vertexUv1s=o.has(1),Yt.vertexUv2s=o.has(2),Yt.vertexUv3s=o.has(3),o.clear(),Yt}function x(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)b.push(A),b.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(f(b,g),m(b,g)),b.push(g.customProgramCacheKey),b.join()}function f(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let b=u[g.type],A;if(b){let T=gs[b];A=j0.clone(T.uniforms)}else A=g.uniforms;return A}function y(g,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new Q_(n,b,g,s),c.push(A),h.set(b,A)),A}function S(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){l.remove(g)}function M(){l.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:M}}function n2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function i2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function yp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _p(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,v,x,f,m){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:v,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:m},n[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=v,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=f,_.group=m),t++,_}function o(u,p,v,x,f,m,_){_.reversedDepth===!0&&(f=-f);let y=l(u,p,v,x,f,m);v.transmission>0?i.push(y):v.transparent===!0?s.push(y):e.push(y)}function c(u,p,v,x,f,m){let _=l(u,p,v,x,f,m);v.transmission>0?i.unshift(_):v.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,p){e.length>1&&e.sort(u||i2),i.length>1&&i.sort(p||yp),s.length>1&&s.sort(p||yp)}function d(){for(let u=t,p=n.length;u<p;u++){let v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:d,sort:h}}function s2(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new _p,n.set(i,[a])):s>=r.length?(a=new _p,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function r2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new Pe};break;case"SpotLight":e={position:new nt,direction:new nt,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":e={color:new Pe,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function a2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var o2=0;function l2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function c2(n){let t=new r2,e=a2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new nt,r=new ze,a=new ze;function l(c){let h=0,d=0,u=0,p=0,v=0,x=0,f=0,m=0,_=0,y=0,S=0,E=0,M=0,g=0,b=0,A=0;c.sort(l2);for(let D=0,F=c.length;D<F;D++){let U=c[D],W=U.color,X=U.intensity,Z=U.distance,j=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===pi?j=U.shadow.map.texture:j=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=W.r*X,d+=W.g*X,u+=W.b*X;else if(U.isSunLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let R=U.shadow,N=e.get(U);N.shadowIntensity=R.intensity,N.shadowBias=R.bias,N.shadowNormalBias=R.normalBias,N.shadowRadius=R.radius,N.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),i.sunShadow[v]=N,i.sunShadowMap[v]=j;let I=R.getViewportCount();for(let O=0;O<I;O++)i.sunShadowMatrix[x+O]=R.getMatrix(O),i.sunShadowCascade[x+O]=R._cascadeData[O];x+=I,v++}i.sun[p]=J,p++}else if(U.isDirectionalLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let R=U.shadow,N=e.get(U);N.shadowIntensity=R.intensity,N.shadowBias=R.bias,N.shadowNormalBias=R.normalBias,N.shadowRadius=R.radius,N.shadowMapSize=R.mapSize,i.directionalShadow[f]=N,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=U.shadow.matrix,E++}i.directional[f]=J,f++}else if(U.isSpotLight){let J=t.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(W).multiplyScalar(X),J.distance=Z,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,i.spot[_]=J;let R=U.shadow;if(U.map&&(i.spotLightMap[b]=U.map,b++,R.updateMatrices(U),U.castShadow&&A++),i.spotLightMatrix[_]=R.matrix,U.castShadow){let N=e.get(U);N.shadowIntensity=R.intensity,N.shadowBias=R.bias,N.shadowNormalBias=R.normalBias,N.shadowRadius=R.radius,N.shadowMapSize=R.mapSize,i.spotShadow[_]=N,i.spotShadowMap[_]=j,g++}_++}else if(U.isRectAreaLight){let J=t.get(U);J.color.copy(W).multiplyScalar(X),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),i.rectArea[y]=J,y++}else if(U.isPointLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){let R=U.shadow,N=e.get(U);N.shadowIntensity=R.intensity,N.shadowBias=R.bias,N.shadowNormalBias=R.normalBias,N.shadowRadius=R.radius,N.shadowMapSize=R.mapSize,N.shadowCameraNear=R.camera.near,N.shadowCameraFar=R.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=j,i.pointShadowMatrix[m]=U.shadow.matrix,M++}i.point[m]=J,m++}else if(U.isHemisphereLight){let J=t.get(U);J.skyColor.copy(U.color).multiplyScalar(X),J.groundColor.copy(U.groundColor).multiplyScalar(X),i.hemi[S]=J,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let T=i.hash;(T.sunLength!==p||T.directionalLength!==f||T.pointLength!==m||T.spotLength!==_||T.rectAreaLength!==y||T.hemiLength!==S||T.numSunShadows!==v||T.numDirectionalShadows!==E||T.numPointShadows!==M||T.numSpotShadows!==g||T.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=f,i.spot.length=_,i.rectArea.length=y,i.point.length=m,i.hemi.length=S,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-A,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=A,T.sunLength=p,T.directionalLength=f,T.pointLength=m,T.spotLength=_,T.rectAreaLength=y,T.hemiLength=S,T.numSunShadows=v,T.numDirectionalShadows=E,T.numPointShadows=M,T.numSpotShadows=g,T.numSpotMaps=b,i.version=o2++)}function o(c,h){let d=0,u=0,p=0,v=0,x=0,f=0,m=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let S=c[_];if(S.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(S.isSpotLight){let E=i.spot[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),v++}else if(S.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),f++}}}return{setup:l,setupView:o,state:i}}function Mp(n){let t=new c2(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){i.push(d)}function o(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function h2(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Mp(n),t.set(s,[l])):r>=a.length?(l=new Mp(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var u2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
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
}`,d2=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],p2=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],bp=new ze,Fo=new nt,pf=new nt;function m2(n,t,e){let i=new kr,s=new Kt,r=new Kt,a=new fe,l=new sc,o=new rc,c={},h=e.maxTextureSize,d={[ds]:fi,[fi]:ds,[qe]:qe},u=new ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:u2,fragmentShader:f2}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new hn;v.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ie(v,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eo;let m=this.type;this.render=function(M,g,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===M0&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Eo);let A=n.getRenderTarget(),T=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Bi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=m!==this.type;U&&g.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(X=>X.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,X=M.length;W<X;W++){let Z=M[W],j=Z.shadow;if(j===void 0){ne("WebGLShadowMap:",Z,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let J=j.getFrameExtents();s.multiply(J),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,j.mapSize.y=r.y));let R=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=R,j.map===null||U===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===wa){if(Z.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new wn(s.x,s.y,{format:pi,type:Wn,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),j.map.texture.name=Z.name+".shadowMap",j.map.depthTexture=new ts(s.x,s.y,Vi),j.map.depthTexture.name=Z.name+".shadowMapDepth",j.map.depthTexture.format=hs,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=fn,j.map.depthTexture.magFilter=fn}else Z.isPointLight?(j.map=new Uo(s.x),j.map.depthTexture=new yo(s.x,Ci)):(j.map=new wn(s.x,s.y),j.map.depthTexture=new ts(s.x,s.y,Ci)),j.map.depthTexture.name=Z.name+".shadowMap",j.map.depthTexture.format=hs,this.type===Eo?(j.map.depthTexture.compareFunction=R?rf:sf,j.map.depthTexture.minFilter=Ge,j.map.depthTexture.magFilter=Ge):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=fn,j.map.depthTexture.magFilter=fn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let N=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();Z.isPointLight!==!0&&j.updateMatrices(Z,b);let I=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:b.layers;for(let O=0;O<N;O++){let tt=j.getCamera(O);if(Z.isPointLight){let w=j.camera,V=j.matrix,z=Z.distance||w.far;z!==w.far&&(w.far=z,w.updateProjectionMatrix()),Fo.setFromMatrixPosition(Z.matrixWorld),w.position.copy(Fo),pf.copy(w.position),pf.add(d2[O]),w.up.copy(p2[O]),w.lookAt(pf),w.updateMatrixWorld(),V.makeTranslation(-Fo.x,-Fo.y,-Fo.z),bp.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),j._frustum.setFromProjectionMatrix(bp,w.coordinateSystem,w.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,O),n.clear();else{O===0&&(n.setRenderTarget(j.map),n.clear());let w=j.getViewport(O);a.set(r.x*w.x,r.y*w.y,r.x*w.z,r.y*w.w),F.viewport(a)}i=j.getFrustum(O),S(g,b,tt,Z,I,this.type)}j.isPointLightShadow!==!0&&this.type===wa&&_(j,b),j.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(A,T,D)};function _(M,g){let b=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new wn(s.x,s.y,{format:pi,type:Wn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(g,null,b,u,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(g,null,b,p,x,null)}function y(M,g,b,A){let T=null,D=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)T=D;else if(T=b.isPointLight===!0?o:l,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=T.uuid,U=g.uuid,W=c[F];W===void 0&&(W={},c[F]=W);let X=W[U];X===void 0&&(X=T.clone(),W[U]=X,g.addEventListener("dispose",E)),T=X}if(T.visible=g.visible,T.wireframe=g.wireframe,A===wa?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:d[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=n.properties.get(T);F.light=b}return T}function S(M,g,b,A,T,D){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===wa)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let W=t.update(M),X=M.material;if(Array.isArray(X)){let Z=W.groups;for(let j=0,J=Z.length;j<J;j++){let R=Z[j],N=X[R.materialIndex];if(N&&N.visible){let I=y(M,N,A,D);M.onBeforeShadow(n,M,g,b,W,I,R),n.renderBufferDirect(b,null,W,I,M,R),M.onAfterShadow(n,M,g,b,W,I,R)}}}else if(X.visible){let Z=y(M,X,A,D);M.onBeforeShadow(n,M,g,b,W,Z,null),n.renderBufferDirect(b,null,W,Z,M,null),M.onAfterShadow(n,M,g,b,W,Z,null)}}let U=M.children;for(let W=0,X=U.length;W<X;W++)S(U[W],g,b,A,T,D)}function E(M){M.target.removeEventListener("dispose",E);for(let b in c){let A=c[b],T=M.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function g2(n,t){function e(){let q=!1,ct=new fe,_t=null,bt=new fe(0,0,0,0);return{setMask:function(Lt){_t!==Lt&&!q&&(n.colorMask(Lt,Lt,Lt,Lt),_t=Lt)},setLocked:function(Lt){q=Lt},setClear:function(Lt,zt,ee,Mt,me){me===!0&&(Lt*=Mt,zt*=Mt,ee*=Mt),ct.set(Lt,zt,ee,Mt),bt.equals(ct)===!1&&(n.clearColor(Lt,zt,ee,Mt),bt.copy(ct))},reset:function(){q=!1,_t=null,bt.set(-1,0,0,0)}}}function i(){let q=!1,ct=!1,_t=null,bt=null,Lt=null;return{setReversed:function(zt){if(ct!==zt){let ee=t.get("EXT_clip_control");zt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),ct=zt;let Mt=Lt;Lt=null,this.setClear(Mt)}},getReversed:function(){return ct},setTest:function(zt){zt?L(n.DEPTH_TEST):k(n.DEPTH_TEST)},setMask:function(zt){_t!==zt&&!q&&(n.depthMask(zt),_t=zt)},setFunc:function(zt){if(ct&&(zt=J0[zt]),bt!==zt){switch(zt){case Wl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case Xl:n.depthFunc(n.LESS);break;case da:n.depthFunc(n.LEQUAL);break;case $l:n.depthFunc(n.EQUAL);break;case Yl:n.depthFunc(n.GEQUAL);break;case Lr:n.depthFunc(n.GREATER);break;case Zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=zt}},setLocked:function(zt){q=zt},setClear:function(zt){Lt!==zt&&(Lt=zt,ct&&(zt=1-zt),n.clearDepth(zt))},reset:function(){q=!1,_t=null,bt=null,Lt=null,ct=!1}}}function s(){let q=!1,ct=null,_t=null,bt=null,Lt=null,zt=null,ee=null,Mt=null,me=null;return{setTest:function(Yt){q||(Yt?L(n.STENCIL_TEST):k(n.STENCIL_TEST))},setMask:function(Yt){ct!==Yt&&!q&&(n.stencilMask(Yt),ct=Yt)},setFunc:function(Yt,kt,ye){(_t!==Yt||bt!==kt||Lt!==ye)&&(n.stencilFunc(Yt,kt,ye),_t=Yt,bt=kt,Lt=ye)},setOp:function(Yt,kt,ye){(zt!==Yt||ee!==kt||Mt!==ye)&&(n.stencilOp(Yt,kt,ye),zt=Yt,ee=kt,Mt=ye)},setLocked:function(Yt){q=Yt},setClear:function(Yt){me!==Yt&&(n.clearStencil(Yt),me=Yt)},reset:function(){q=!1,ct=null,_t=null,bt=null,Lt=null,zt=null,ee=null,Mt=null,me=null}}}let r=new e,a=new i,l=new s,o={},c=new WeakMap,h={},d={},u={},p=new WeakMap,v=[],x=null,f=!1,m=null,_=null,y=null,S=null,E=null,M=null,g=null,b=new Pe(0,0,0),A=0,T=!1,D=null,F=null,U=null,W=null,X=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,J=0,R=n.getParameter(n.VERSION);R.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(R)[1]),j=J>=1):R.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),j=J>=2);let N=null,I={},O=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),w=new fe().fromArray(O),V=new fe().fromArray(tt);function z(q,ct,_t,bt){let Lt=new Uint8Array(4),zt=n.createTexture();n.bindTexture(q,zt),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<_t;ee++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(ct+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return zt}let H={};H[n.TEXTURE_2D]=z(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),L(n.DEPTH_TEST),a.setFunc(da),Dt(!1),Qt(ku),L(n.CULL_FACE),Vt(Bi);function L(q){h[q]!==!0&&(n.enable(q),h[q]=!0)}function k(q){h[q]!==!1&&(n.disable(q),h[q]=!1)}function $(q,ct){return q===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ct&&u[n.READ_FRAMEBUFFER]===ct?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ct),u[n.DRAW_FRAMEBUFFER]=ct,u[n.READ_FRAMEBUFFER]=ct,!0):u[q]===ct?!1:(n.bindFramebuffer(q,ct),u[q]=ct,!0)}function Q(q){return q===n.FRAMEBUFFER&&(q=n.DRAW_FRAMEBUFFER),u[q]||null}function ot(q,ct){let _t=v,bt=!1;if(q){_t=p.get(ct),_t===void 0&&(_t=[],p.set(ct,_t));let Lt=q.textures;if(_t.length!==Lt.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let zt=0,ee=Lt.length;zt<ee;zt++)_t[zt]=n.COLOR_ATTACHMENT0+zt;_t.length=Lt.length,bt=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,bt=!0);bt&&n.drawBuffers(_t)}function xt(q){return x!==q?(n.useProgram(q),x=q,!0):!1}let wt={[Nr]:n.FUNC_ADD,[b0]:n.FUNC_SUBTRACT,[w0]:n.FUNC_REVERSE_SUBTRACT};wt[S0]=n.MIN,wt[vc]=n.MAX;let At={[vn]:n.ZERO,[we]:n.ONE,[E0]:n.SRC_COLOR,[Ea]:n.SRC_ALPHA,[I0]:n.SRC_ALPHA_SATURATE,[C0]:n.DST_COLOR,[A0]:n.DST_ALPHA,[T0]:n.ONE_MINUS_SRC_COLOR,[zn]:n.ONE_MINUS_SRC_ALPHA,[P0]:n.ONE_MINUS_DST_COLOR,[R0]:n.ONE_MINUS_DST_ALPHA,[L0]:n.CONSTANT_COLOR,[D0]:n.ONE_MINUS_CONSTANT_COLOR,[z0]:n.CONSTANT_ALPHA,[k0]:n.ONE_MINUS_CONSTANT_ALPHA};function Vt(q,ct,_t,bt,Lt,zt,ee,Mt,me,Yt){if(q===Bi){f===!0&&(k(n.BLEND),f=!1);return}if(f===!1&&(L(n.BLEND),f=!0),q!==Xe){if(q!==m||Yt!==T){if((_!==Nr||E!==Nr)&&(n.blendEquation(n.FUNC_ADD),_=Nr,E=Nr),Yt)switch(q){case Sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fu:n.blendFunc(n.ONE,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:jt("WebGLState: Invalid blending: ",q);break}else switch(q){case Sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nu:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uu:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",q);break}y=null,S=null,M=null,g=null,b.set(0,0,0),A=0,m=q,T=Yt}return}Lt=Lt||ct,zt=zt||_t,ee=ee||bt,(ct!==_||Lt!==E)&&(n.blendEquationSeparate(wt[ct],wt[Lt]),_=ct,E=Lt),(_t!==y||bt!==S||zt!==M||ee!==g)&&(n.blendFuncSeparate(At[_t],At[bt],At[zt],At[ee]),y=_t,S=bt,M=zt,g=ee),(Mt.equals(b)===!1||me!==A)&&(n.blendColor(Mt.r,Mt.g,Mt.b,me),b.copy(Mt),A=me),m=q,T=!1}function Ft(q,ct){q.side===qe?k(n.CULL_FACE):L(n.CULL_FACE);let _t=q.side===fi;ct&&(_t=!_t),Dt(_t),q.blending===Sa&&q.transparent===!1?Vt(Bi):Vt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let bt=q.stencilWrite;l.setTest(bt),bt&&(l.setMask(q.stencilWriteMask),l.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),l.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),pn(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?L(n.SAMPLE_ALPHA_TO_COVERAGE):k(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(q){D!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),D=q)}function Qt(q){q!==y0?(L(n.CULL_FACE),q!==F&&(q===ku?n.cullFace(n.BACK):q===_0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):k(n.CULL_FACE),F=q}function le(q){q!==U&&(j&&n.lineWidth(q),U=q)}function pn(q,ct,_t){q?(L(n.POLYGON_OFFSET_FILL),(W!==ct||X!==_t)&&(W=ct,X=_t,a.getReversed()&&(ct=-ct,_t=-_t),n.polygonOffset(ct,_t))):k(n.POLYGON_OFFSET_FILL)}function Qe(q){q?L(n.SCISSOR_TEST):k(n.SCISSOR_TEST)}function Pn(q){q===void 0&&(q=n.TEXTURE0+Z-1),N!==q&&(n.activeTexture(q),N=q)}function K(q,ct,_t){_t===void 0&&(N===null?_t=n.TEXTURE0+Z-1:_t=N);let bt=I[_t];bt===void 0&&(bt={type:void 0,texture:void 0},I[_t]=bt),(bt.type!==q||bt.texture!==ct)&&(N!==_t&&(n.activeTexture(_t),N=_t),n.bindTexture(q,ct||H[q]),bt.type=q,bt.texture=ct)}function Ni(){let q=I[N];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ln(){try{n.compressedTexImage2D(...arguments)}catch(q){jt("WebGLState:",q)}}function cn(){try{n.compressedTexImage3D(...arguments)}catch(q){jt("WebGLState:",q)}}function Rt(){try{n.texSubImage2D(...arguments)}catch(q){jt("WebGLState:",q)}}function In(){try{n.texSubImage3D(...arguments)}catch(q){jt("WebGLState:",q)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(q){jt("WebGLState:",q)}}function ce(){try{n.compressedTexSubImage3D(...arguments)}catch(q){jt("WebGLState:",q)}}function B(){try{n.texStorage2D(...arguments)}catch(q){jt("WebGLState:",q)}}function C(){try{n.texStorage3D(...arguments)}catch(q){jt("WebGLState:",q)}}function it(){try{n.texImage2D(...arguments)}catch(q){jt("WebGLState:",q)}}function yt(){try{n.texImage3D(...arguments)}catch(q){jt("WebGLState:",q)}}function mt(q){return d[q]!==void 0?d[q]:n.getParameter(q)}function Et(q,ct){d[q]!==ct&&(n.pixelStorei(q,ct),d[q]=ct)}function Ct(q){w.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),w.copy(q))}function ht(q){V.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),V.copy(q))}function ut(q,ct){let _t=c.get(ct);_t===void 0&&(_t=new WeakMap,c.set(ct,_t));let bt=_t.get(q);bt===void 0&&(bt=n.getUniformBlockIndex(ct,q.name),n.uniformBlockBinding(ct,bt,bt),_t.set(q,bt))}function Tt(q,ct,_t){let Lt=c.get(ct).get(q);o[Lt]!==_t&&(n.bindBufferBase(n.UNIFORM_BUFFER,Lt,_t),o[Lt]=_t)}function Gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},N=null,I={},u={},o={},p=new WeakMap,v=[],x=null,f=!1,m=null,_=null,y=null,S=null,E=null,M=null,g=null,b=new Pe(0,0,0),A=0,T=!1,D=null,F=null,U=null,W=null,X=null,w.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:L,disable:k,bindFramebuffer:$,getBoundFramebuffer:Q,drawBuffers:ot,useProgram:xt,setBlending:Vt,setMaterial:Ft,setFlipSided:Dt,setCullFace:Qt,setLineWidth:le,setPolygonOffset:pn,setScissorTest:Qe,activeTexture:Pn,bindTexture:K,unbindTexture:Ni,compressedTexImage2D:ln,compressedTexImage3D:cn,texImage2D:it,texImage3D:yt,pixelStorei:Et,getParameter:mt,updateUBOMapping:ut,uniformBlockBinding:Tt,texStorage2D:B,texStorage3D:C,texSubImage2D:Rt,texSubImage3D:In,compressedTexSubImage2D:te,compressedTexSubImage3D:ce,scissor:Ct,viewport:ht,reset:Gt}}function x2(n,t,e,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,d=new Set,u,p=new WeakMap,v=new Set,x=new FinalizationRegistry(B=>v.delete(B)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,C){return f?new OffscreenCanvas(B,C):ho("canvas")}function _(B,C,it){let yt=1,mt=ce(B);if((mt.width>it||mt.height>it)&&(yt=it/Math.max(mt.width,mt.height)),yt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Et=Math.floor(yt*mt.width),Ct=Math.floor(yt*mt.height);u===void 0&&(u=m(Et,Ct));let ht=C?m(Et,Ct):u;return ht.width=Et,ht.height=Ct,ht.getContext("2d").drawImage(B,0,0,Et,Ct),ne("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Et+"x"+Ct+")."),ht}else return"data"in B&&ne("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),B;return B}function y(B){return B.type===Vi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function S(B){n.generateMipmap(B)}function E(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(B,C,it,yt,mt,Et=!1){if(B!==null){if(n[B]!==void 0)return n[B];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Ct;yt&&(Ct=t.get("EXT_texture_norm16"),Ct||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=C;if(C===n.RED&&(it===n.FLOAT&&(ht=n.R32F),it===n.HALF_FLOAT&&(ht=n.R16F),it===n.UNSIGNED_BYTE&&(ht=n.R8),it===n.UNSIGNED_SHORT&&Ct&&(ht=Ct.R16_EXT),it===n.SHORT&&Ct&&(ht=Ct.R16_SNORM_EXT)),C===n.RED_INTEGER&&(it===n.UNSIGNED_BYTE&&(ht=n.R8UI),it===n.UNSIGNED_SHORT&&(ht=n.R16UI),it===n.UNSIGNED_INT&&(ht=n.R32UI),it===n.BYTE&&(ht=n.R8I),it===n.SHORT&&(ht=n.R16I),it===n.INT&&(ht=n.R32I)),C===n.RG&&(it===n.FLOAT&&(ht=n.RG32F),it===n.HALF_FLOAT&&(ht=n.RG16F),it===n.UNSIGNED_BYTE&&(ht=n.RG8),it===n.UNSIGNED_SHORT&&Ct&&(ht=Ct.RG16_EXT),it===n.SHORT&&Ct&&(ht=Ct.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(it===n.UNSIGNED_BYTE&&(ht=n.RG8UI),it===n.UNSIGNED_SHORT&&(ht=n.RG16UI),it===n.UNSIGNED_INT&&(ht=n.RG32UI),it===n.BYTE&&(ht=n.RG8I),it===n.SHORT&&(ht=n.RG16I),it===n.INT&&(ht=n.RG32I)),C===n.RGB_INTEGER&&(it===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),it===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),it===n.UNSIGNED_INT&&(ht=n.RGB32UI),it===n.BYTE&&(ht=n.RGB8I),it===n.SHORT&&(ht=n.RGB16I),it===n.INT&&(ht=n.RGB32I)),C===n.RGBA_INTEGER&&(it===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),it===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),it===n.UNSIGNED_INT&&(ht=n.RGBA32UI),it===n.BYTE&&(ht=n.RGBA8I),it===n.SHORT&&(ht=n.RGBA16I),it===n.INT&&(ht=n.RGBA32I)),C===n.RGB&&(it===n.UNSIGNED_SHORT&&Ct&&(ht=Ct.RGB16_EXT),it===n.SHORT&&Ct&&(ht=Ct.RGB16_SNORM_EXT),it===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),it===n.UNSIGNED_INT_10F_11F_11F_REV&&(ht=n.R11F_G11F_B10F)),C===n.RGBA){let ut=Et?lo:Re.getTransfer(mt);it===n.FLOAT&&(ht=n.RGBA32F),it===n.HALF_FLOAT&&(ht=n.RGBA16F),it===n.UNSIGNED_BYTE&&(ht=ut===Ue?n.SRGB8_ALPHA8:n.RGBA8),it===n.UNSIGNED_SHORT&&Ct&&(ht=Ct.RGBA16_EXT),it===n.SHORT&&Ct&&(ht=Ct.RGBA16_SNORM_EXT),it===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),it===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function g(B,C){let it;return B?C===null||C===Ci||C===Ur?it=n.DEPTH24_STENCIL8:C===Vi?it=n.DEPTH32F_STENCIL8:C===Ta&&(it=n.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ci||C===Ur?it=n.DEPTH_COMPONENT24:C===Vi?it=n.DEPTH_COMPONENT32F:C===Ta&&(it=n.DEPTH_COMPONENT16),it}function b(B,C){return y(B)===!0||B.isFramebufferTexture&&B.minFilter!==fn&&B.minFilter!==Ge?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function A(B){let C=new WeakRef(B);i.get(B).__ref=C,v.add(C),x.register(B,C,C)}function T(B){let C=i.get(B).__ref;C!==void 0&&(v.delete(C),x.unregister(C))}function D(B){U(B.target)}function F(B){W(B.target)}function U(B){B.removeEventListener("dispose",D),T(B),Z(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&d.delete(B)}function W(B){B.removeEventListener("dispose",F),T(B),J(B)}function X(){for(let B of v){let C=B.deref();C!==void 0&&(C.isRenderTarget===!0?W(C):U(C))}v.clear(),d.clear()}function Z(B){let C=i.get(B);if(C.__webglInit===void 0)return;let it=B.source,yt=p.get(it);if(yt){let mt=yt[C.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&j(B),Object.keys(yt).length===0&&p.delete(it)}i.remove(B)}function j(B){let C=i.get(B);n.deleteTexture(C.__webglTexture);let it=B.source,yt=p.get(it);delete yt[C.__cacheKey],a.memory.textures--}function J(B){let C=i.get(B);C.__depthDisposeCallback&&C.__depthDisposeCallback();let it=B.depthTexture;if(it&&it.renderTarget===B&&U(it),B.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(C.__webglFramebuffer[mt]))for(let Et=0;Et<C.__webglFramebuffer[mt].length;Et++)n.deleteFramebuffer(C.__webglFramebuffer[mt][Et]);else n.deleteFramebuffer(C.__webglFramebuffer[mt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[mt])}else{if(Array.isArray(C.__webglFramebuffer))for(let mt=0;mt<C.__webglFramebuffer.length;mt++)n.deleteFramebuffer(C.__webglFramebuffer[mt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let mt=0;mt<C.__webglColorRenderbuffer.length;mt++)C.__webglColorRenderbuffer[mt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[mt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let yt=B.textures;for(let mt=0,Et=yt.length;mt<Et;mt++){let Ct=i.get(yt[mt]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),a.memory.textures--),i.remove(yt[mt])}i.remove(B)}let R=0;function N(){R=0}function I(){return R}function O(B){R=B}function tt(){let B=R;return B>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,B}function w(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.mipmapsAutoUpdate),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function V(B,C){let it=i.get(B);if(B.isVideoTexture&&In(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&it.__version!==B.version){let yt=B.image;if(yt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(it,B,C);return}}else B.isExternalTexture&&(it.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,it.__webglTexture,n.TEXTURE0+C)}function z(B,C){let it=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&it.__version!==B.version){Vt(it,B,C);return}else B.isExternalTexture&&(it.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,it.__webglTexture,n.TEXTURE0+C)}function H(B,C){let it=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&it.__version!==B.version){Vt(it,B,C);return}e.bindTexture(n.TEXTURE_3D,it.__webglTexture,n.TEXTURE0+C)}function L(B,C){let it=i.get(B);if(B.version>0&&it.__version!==B.version){Ft(it,B,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture,n.TEXTURE0+C)}let k={[cs]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[Kl]:n.MIRRORED_REPEAT},$={[fn]:n.NEAREST,[yc]:n.NEAREST_MIPMAP_NEAREST,[Yu]:n.NEAREST_MIPMAP_LINEAR,[Ge]:n.LINEAR,[U0]:n.LINEAR_MIPMAP_NEAREST,[di]:n.LINEAR_MIPMAP_LINEAR},Q={[V0]:n.NEVER,[af]:n.ALWAYS,[G0]:n.LESS,[sf]:n.LEQUAL,[W0]:n.EQUAL,[rf]:n.GEQUAL,[q0]:n.GREATER,[X0]:n.NOTEQUAL};function ot(B,C){let it=C.magFilter,yt=C.minFilter;if(C.type===Vi&&C.format!==hs&&C.format!==ps&&t.has("OES_texture_float_linear")===!1&&((it!==fn||yt!==fn&&yt!==yc)&&ls("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),it=fn,yt=yt!==fn&&yt!==Ge&&C.mipmaps.length>0?yc:fn),n.texParameteri(B,n.TEXTURE_WRAP_S,k[C.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,k[C.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,k[C.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,$[it]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,$[yt]),C.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,Q[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===fn||C.minFilter!==Yu&&C.minFilter!==di||C.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function xt(B,C){let it=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",D),A(C));let yt=C.source,mt=p.get(yt);mt===void 0&&(mt={},p.set(yt,mt));let Et=w(C);if(Et!==B.__cacheKey){mt[Et]===void 0&&(mt[Et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,it=!0),mt[Et].usedTimes++;let Ct=mt[B.__cacheKey];Ct!==void 0&&(mt[B.__cacheKey].usedTimes--,Ct.usedTimes===0&&j(C)),B.__cacheKey=Et,B.__webglTexture=mt[Et].texture}return it}function wt(B,C,it){return Math.floor(Math.floor(B/it)/C)}function At(B,C,it,yt){let Et=B.updateRanges;if(Et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,it,yt,C.data);else{Et.sort((Gt,q)=>Gt.start-q.start);let Ct=0;for(let Gt=1;Gt<Et.length;Gt++){let q=Et[Ct],ct=Et[Gt],_t=q.start+q.count,bt=wt(ct.start,C.width,4),Lt=wt(q.start,C.width,4);ct.start<=_t+1&&bt===Lt&&wt(ct.start+ct.count-1,C.width,4)===bt?q.count=Math.max(q.count,ct.start+ct.count-q.start):(++Ct,Et[Ct]=ct)}Et.length=Ct+1;let ht=e.getParameter(n.UNPACK_ROW_LENGTH),ut=e.getParameter(n.UNPACK_SKIP_PIXELS),Tt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Gt=0,q=Et.length;Gt<q;Gt++){let ct=Et[Gt],_t=Math.floor(ct.start/4),bt=Math.ceil(ct.count/4),Lt=_t%C.width,zt=Math.floor(_t/C.width),ee=bt,Mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(n.TEXTURE_2D,0,Lt,zt,ee,Mt,it,yt,C.data)}B.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ht),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function Vt(B,C,it){let yt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(yt=n.TEXTURE_3D);let mt=xt(B,C),Et=C.source;e.bindTexture(yt,B.__webglTexture,n.TEXTURE0+it);let Ct=i.get(Et);if(Et.version!==Ct.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+it),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Mt=Re.getPrimaries(Re.workingColorSpace),me=C.colorSpace===Ws?null:Re.getPrimaries(C.colorSpace),Yt=C.colorSpace===Ws||Mt===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let ut=_(C.image,!1,s.maxTextureSize);ut=te(C,ut);let Tt=r.convert(C.format,C.colorSpace),Gt=r.convert(C.type),q=M(C.internalFormat,Tt,Gt,C.normalized,C.colorSpace,C.isVideoTexture);ot(yt,C);let ct,_t=C.mipmaps,bt=C.isVideoTexture!==!0,Lt=Ct.__version===void 0||mt===!0,zt=Et.dataReady,ee=b(C,ut);if(C.isDepthTexture)q=g(C.format===ps,C.type),Lt&&(bt?e.texStorage2D(n.TEXTURE_2D,1,q,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,q,ut.width,ut.height,0,Tt,Gt,null));else if(C.isDataTexture)if(_t.length>0){bt&&Lt&&e.texStorage2D(n.TEXTURE_2D,ee,q,_t[0].width,_t[0].height);for(let Mt=0,me=_t.length;Mt<me;Mt++)ct=_t[Mt],bt?zt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,ct.width,ct.height,Tt,Gt,ct.data):e.texImage2D(n.TEXTURE_2D,Mt,q,ct.width,ct.height,0,Tt,Gt,ct.data);C.generateMipmaps=!1}else bt?(Lt&&e.texStorage2D(n.TEXTURE_2D,ee,q,ut.width,ut.height),zt&&At(C,ut,Tt,Gt)):e.texImage2D(n.TEXTURE_2D,0,q,ut.width,ut.height,0,Tt,Gt,ut.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){bt&&Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,q,_t[0].width,_t[0].height,ut.depth);for(let Mt=0,me=_t.length;Mt<me;Mt++)if(ct=_t[Mt],C.format!==Sn)if(Tt!==null)if(bt){if(zt)if(C.layerUpdates.size>0){let Yt=ff(ct.width,ct.height,C.format,C.type);for(let kt of C.layerUpdates){let ye=ct.data.subarray(kt*Yt/ct.data.BYTES_PER_ELEMENT,(kt+1)*Yt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,kt,ct.width,ct.height,1,Tt,ye)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,ct.width,ct.height,ut.depth,Tt,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,q,ct.width,ct.height,ut.depth,0,ct.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?zt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,ct.width,ct.height,ut.depth,Tt,Gt,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,q,ct.width,ct.height,ut.depth,0,Tt,Gt,ct.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{bt&&Lt&&e.texStorage2D(n.TEXTURE_2D,ee,q,_t[0].width,_t[0].height);for(let Mt=0,me=_t.length;Mt<me;Mt++)ct=_t[Mt],C.format!==Sn?Tt!==null?bt?zt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,ct.width,ct.height,Tt,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,q,ct.width,ct.height,0,ct.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?zt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,ct.width,ct.height,Tt,Gt,ct.data):e.texImage2D(n.TEXTURE_2D,Mt,q,ct.width,ct.height,0,Tt,Gt,ct.data)}else if(C.isDataArrayTexture)if(bt){if(Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,q,ut.width,ut.height,ut.depth),zt)if(C.layerUpdates.size>0){let Mt=ff(ut.width,ut.height,C.format,C.type);for(let me of C.layerUpdates){let Yt=ut.data.subarray(me*Mt/ut.data.BYTES_PER_ELEMENT,(me+1)*Mt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,ut.width,ut.height,1,Tt,Gt,Yt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Gt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,q,ut.width,ut.height,ut.depth,0,Tt,Gt,ut.data);else if(C.isData3DTexture)bt?(Lt&&e.texStorage3D(n.TEXTURE_3D,ee,q,ut.width,ut.height,ut.depth),zt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Gt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,q,ut.width,ut.height,ut.depth,0,Tt,Gt,ut.data);else if(C.isFramebufferTexture){if(Lt)if(bt)e.texStorage2D(n.TEXTURE_2D,ee,q,ut.width,ut.height);else{let Mt=ut.width,me=ut.height;for(let Yt=0;Yt<ee;Yt++)e.texImage2D(n.TEXTURE_2D,Yt,q,Mt,me,0,Tt,Gt,null),Mt>>=1,me>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Mt=n.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==Mt){Mt.appendChild(ut),d.add(C),Mt.onpaint=ye=>{let Tn=ye.changedElements;for(let $i of d)Tn.includes($i.image)&&($i.needsUpdate=!0)},Mt.requestPaint();return}let me;try{me=Mt.getElementImageDefaultSize(ut)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;Mt.requestPaint();return}let Yt=Math.ceil(me.width),kt=Math.ceil(me.height);if(Yt===0||kt===0)return;(Lt||B.__width!==Yt||B.__height!==kt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Yt,kt,0,n.RGBA,n.UNSIGNED_BYTE,null),B.__width=Yt,B.__height=kt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ut,{width:Yt,height:kt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(bt&&Lt){let Mt=ce(_t[0]);e.texStorage2D(n.TEXTURE_2D,ee,q,Mt.width,Mt.height)}for(let Mt=0,me=_t.length;Mt<me;Mt++)ct=_t[Mt],bt?zt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Tt,Gt,ct):e.texImage2D(n.TEXTURE_2D,Mt,q,Tt,Gt,ct);C.generateMipmaps=!1}else if(bt){if(Lt){let Mt=ce(ut);e.texStorage2D(n.TEXTURE_2D,ee,q,Mt.width,Mt.height)}zt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Gt,ut)}else e.texImage2D(n.TEXTURE_2D,0,q,Tt,Gt,ut);y(C)&&C.mipmapsAutoUpdate===!0&&S(yt),Ct.__version=Et.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Ft(B,C,it){if(C.image.length!==6)return;let yt=xt(B,C),mt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+it);let Et=i.get(mt);if(mt.version!==Et.__version||yt===!0){e.activeTexture(n.TEXTURE0+it);let Ct=Re.getPrimaries(Re.workingColorSpace),ht=C.colorSpace===Ws?null:Re.getPrimaries(C.colorSpace),ut=C.colorSpace===Ws||Ct===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Tt=C.isCompressedTexture||C.image[0].isCompressedTexture,Gt=C.image[0]&&C.image[0].isDataTexture,q=[];for(let kt=0;kt<6;kt++)!Tt&&!Gt?q[kt]=_(C.image[kt],!0,s.maxCubemapSize):q[kt]=Gt?C.image[kt].image:C.image[kt],q[kt]=te(C,q[kt]);let ct=q[0],_t=r.convert(C.format,C.colorSpace),bt=r.convert(C.type),Lt=M(C.internalFormat,_t,bt,C.normalized,C.colorSpace),zt=C.isVideoTexture!==!0,ee=Et.__version===void 0||yt===!0,Mt=mt.dataReady,me=b(C,ct);ot(n.TEXTURE_CUBE_MAP,C);let Yt;if(C.isDepthTexture){if(Lt=g(C.format===ps,C.type),ee)if(zt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Lt,ct.width,ct.height);else for(let kt=0;kt<6;kt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Lt,ct.width,ct.height,0,_t,bt,null)}else if(Tt){zt&&ee&&e.texStorage2D(n.TEXTURE_CUBE_MAP,me,Lt,ct.width,ct.height);for(let kt=0;kt<6;kt++){Yt=q[kt].mipmaps;for(let ye=0;ye<Yt.length;ye++){let Tn=Yt[ye];C.format!==Sn?_t!==null?zt?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ye,0,0,Tn.width,Tn.height,_t,Tn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ye,Lt,Tn.width,Tn.height,0,Tn.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ye,0,0,Tn.width,Tn.height,_t,bt,Tn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ye,Lt,Tn.width,Tn.height,0,_t,bt,Tn.data)}}}else{if(Yt=C.mipmaps,zt&&ee){Yt.length>0&&me++;let kt=ce(q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,me,Lt,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(Gt){zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,q[kt].width,q[kt].height,_t,bt,q[kt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Lt,q[kt].width,q[kt].height,0,_t,bt,q[kt].data);for(let ye=0;ye<Yt.length;ye++){let $i=Yt[ye].image[kt].image;zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ye+1,0,0,$i.width,$i.height,_t,bt,$i.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ye+1,Lt,$i.width,$i.height,0,_t,bt,$i.data)}}else{zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,_t,bt,q[kt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Lt,_t,bt,q[kt]);for(let ye=0;ye<Yt.length;ye++){let Tn=Yt[ye];zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ye+1,0,0,_t,bt,Tn.image[kt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ye+1,Lt,_t,bt,Tn.image[kt])}}}y(C)&&C.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Et.__version=mt.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Dt(B,C,it,yt,mt,Et){let Ct=r.convert(it.format,it.colorSpace),ht=r.convert(it.type),ut=M(it.internalFormat,Ct,ht,it.normalized,it.colorSpace),Tt=i.get(C),Gt=i.get(it);if(Gt.__renderTarget=C,!Tt.__hasExternalTextures){let q=Math.max(1,C.width>>Et),ct=Math.max(1,C.height>>Et);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,Et,ut,q,ct,C.depth,0,Ct,ht,null):e.texImage2D(mt,Et,ut,q,ct,0,Ct,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),Rt(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,mt,Gt.__webglTexture,0,cn(C)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,mt,Gt.__webglTexture,Et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(B,C,it){if(n.bindRenderbuffer(n.RENDERBUFFER,B),C.depthBuffer){let yt=C.depthTexture,mt=yt&&yt.isDepthTexture?yt.type:null,Et=g(C.stencilBuffer,mt),Ct=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Rt(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,cn(C),Et,C.width,C.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,cn(C),Et,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Et,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,B)}else{let yt=C.textures;for(let mt=0;mt<yt.length;mt++){let Et=yt[mt],Ct=r.convert(Et.format,Et.colorSpace),ht=r.convert(Et.type),ut=M(Et.internalFormat,Ct,ht,Et.normalized,Et.colorSpace);Rt(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,cn(C),ut,C.width,C.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,cn(C),ut,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ut,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(B,C,it){let yt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(C.depthTexture);mt.__renderTarget=C;let Et=yt?C.depthTexture.image[0]:C.depthTexture.image;(!mt.__webglTexture||Et.width!==C.width||Et.height!==C.height)&&(Et.width=C.width,Et.height=C.height,C.depthTexture.needsUpdate=!0),yt?L(C.depthTexture,0):V(C.depthTexture,0);let Ct=mt.__webglTexture,ht=cn(C),ut=yt?n.TEXTURE_CUBE_MAP_POSITIVE_X+it:n.TEXTURE_2D,Tt=C.depthTexture.format===ps?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===hs)Rt(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Tt,ut,Ct,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Tt,ut,Ct,0);else if(C.depthTexture.format===ps)Rt(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Tt,ut,Ct,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Tt,ut,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(B){let C=i.get(B),it=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let yt=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),yt){let mt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,yt.removeEventListener("dispose",mt)};yt.addEventListener("dispose",mt),C.__depthDisposeCallback=mt}C.__boundDepthTexture=yt}if(B.depthTexture&&!C.__autoAllocateDepthBuffer)if(it)for(let yt=0;yt<6;yt++)le(C.__webglFramebuffer[yt],B,yt);else B.texture.mipmaps.length>0?le(C.__webglFramebuffer[0],B,0):le(C.__webglFramebuffer,B,0);else if(it){C.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[yt]),C.__webglDepthbuffer[yt]===void 0)C.__webglDepthbuffer[yt]=n.createRenderbuffer(),Qt(C.__webglDepthbuffer[yt],B,!1);else{let mt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=C.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Et)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Qt(C.__webglDepthbuffer,B,!1);else{let mt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(B,C,it){let yt=i.get(B);C!==void 0&&Dt(yt.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),it!==void 0&&pn(B)}function Pn(B){let C=B.texture,it=i.get(B),yt=i.get(C);B.addEventListener("dispose",F),A(B);let mt=B.textures,Et=B.isWebGLCubeRenderTarget===!0,Ct=mt.length>1;if(Ct||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=C.version,a.memory.textures++),Et){it.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(C.mipmaps.length>0){it.__webglFramebuffer[ht]=[];for(let ut=0;ut<C.mipmaps.length;ut++)it.__webglFramebuffer[ht][ut]=n.createFramebuffer()}else it.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(C.mipmaps.length>0){it.__webglFramebuffer=[];for(let ht=0;ht<C.mipmaps.length;ht++)it.__webglFramebuffer[ht]=n.createFramebuffer()}else it.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let ht=0,ut=mt.length;ht<ut;ht++){let Tt=i.get(mt[ht]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),a.memory.textures++)}if(B.samples>0&&Rt(B)===!1){it.__webglMultisampledFramebuffer=n.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let ht=0;ht<mt.length;ht++){let ut=mt[ht];it.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,it.__webglColorRenderbuffer[ht]);let Tt=r.convert(ut.format,ut.colorSpace),Gt=r.convert(ut.type),q=M(ut.internalFormat,Tt,Gt,ut.normalized,ut.colorSpace,B.isXRRenderTarget===!0),ct=cn(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,q,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,it.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(it.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(it.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Et){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),ot(n.TEXTURE_CUBE_MAP,C);for(let ht=0;ht<6;ht++)if(C.mipmaps.length>0)for(let ut=0;ut<C.mipmaps.length;ut++)Dt(it.__webglFramebuffer[ht][ut],B,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ut);else Dt(it.__webglFramebuffer[ht],B,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);y(C)?S(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let ht=0,ut=mt.length;ht<ut;ht++){let Tt=mt[ht],Gt=i.get(Tt),q=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(q=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(q,Gt.__webglTexture),ot(q,Tt),Dt(it.__webglFramebuffer,B,Tt,n.COLOR_ATTACHMENT0+ht,q,0),y(Tt)&&S(q)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ht=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,yt.__webglTexture),ot(ht,C),C.mipmaps.length>0)for(let ut=0;ut<C.mipmaps.length;ut++)Dt(it.__webglFramebuffer[ut],B,C,n.COLOR_ATTACHMENT0,ht,ut);else Dt(it.__webglFramebuffer,B,C,n.COLOR_ATTACHMENT0,ht,0);y(C)?S(ht):C.mipmaps.length>0&&n.texParameteri(ht,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&pn(B)}function K(B){let C=B.textures;for(let it=0,yt=C.length;it<yt;it++){let mt=C[it];if(y(mt)&&mt.mipmapsAutoUpdate===!0){let Et=E(B),Ct=i.get(mt).__webglTexture;e.bindTexture(Et,Ct),S(Et),e.unbindTexture()}}}let Ni=[];function ln(B){if(B.samples>0){if(Rt(B)===!1){let C=B.textures,it=B.width,yt=B.height,mt=n.COLOR_BUFFER_BIT,Et=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(B),ht=C.length>1;if(ht)for(let Tt=0;Tt<C.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Tt=0;Tt<C.length;Tt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let Gt=i.get(C[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Gt,0)}n.blitFramebuffer(0,0,it,yt,0,0,it,yt,mt,n.NEAREST),o===!0&&(Ni.length=0,Ni.push(n.COLOR_ATTACHMENT0+Tt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Ni.push(Et),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ni))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Tt=0;Tt<C.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let Gt=i.get(C[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,Gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&o){let C=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function cn(B){return Math.min(s.maxSamples,B.samples)}function Rt(B){let C=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function In(B){let C=a.render.frame;h.get(B)!==C&&(h.set(B,C),B.update())}function te(B,C){let it=B.colorSpace,yt=B.format,mt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||it!==Dr&&it!==Ws&&(Re.getTransfer(it)===Ue?(yt!==Sn||mt!==Ri)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",it)),C}function ce(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=N,this.getTextureUnits=I,this.setTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=H,this.setTextureCube=L,this.rebindTextures=Qe,this.setupRenderTarget=Pn,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Rt,this.dispose=X}function v2(n,t){function e(i,s=Ws){let r,a=Re.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===Mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ju)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zu)return n.BYTE;if(i===Ku)return n.SHORT;if(i===Ta)return n.UNSIGNED_SHORT;if(i===_c)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Vi)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===ju)return n.ALPHA;if(i===tf)return n.RGB;if(i===Sn)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===ef)return n.RED;if(i===wc)return n.RED_INTEGER;if(i===pi)return n.RG;if(i===Sc)return n.RG_INTEGER;if(i===Ec)return n.RGBA_INTEGER;if(i===Ro||i===Co||i===Po||i===Io)if(a===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tc||i===Ac||i===Rc||i===Cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pc||i===Ic||i===Lc||i===Dc||i===zc||i===Lo||i===kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pc||i===Ic)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dc)return r.COMPRESSED_R11_EAC;if(i===zc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Lo)return r.COMPRESSED_RG11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fc||i===Nc||i===Uc||i===Oc||i===Bc||i===Hc||i===Vc||i===Gc||i===Wc||i===qc||i===Xc||i===$c||i===Yc||i===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$c)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kc||i===Jc||i===Qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Kc)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jc||i===th||i===Do||i===eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_2=`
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

}`,bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new _o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ge({vertexShader:y2,fragmentShader:_2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new We(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wf=class extends us{constructor(t,e){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,p=null,v=null,x=typeof XRWebGLBinding<"u",f=new bf,m={},_=e.getContextAttributes(),y=null,S=null,E=[],M=[],g=new Kt,b=null,A=null,T=new Jn;T.viewport=new fe;let D=new Jn;D.viewport=new fe;let F=[T,D],U=new xc,W=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let V=E[w];return V===void 0&&(V=new xa,E[w]=V),V.getTargetRaySpace()},this.getControllerGrip=function(w){let V=E[w];return V===void 0&&(V=new xa,E[w]=V),V.getGripSpace()},this.getHand=function(w){let V=E[w];return V===void 0&&(V=new xa,E[w]=V),V.getHandSpace()};function Z(w){let V=M.indexOf(w.inputSource);if(V===-1)return;let z=E[V];z!==void 0&&(z.update(w.inputSource,w.frame,c||a),z.dispatchEvent({type:w.type,data:w.inputSource}))}function j(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",J);for(let w=0;w<E.length;w++){let V=M[w];V!==null&&(M[w]=null,E[w].disconnect(V))}W=null,X=null,f.reset();for(let w in m)delete m[w];if(t.setRenderTarget(y),p=null,u=null,d=null,s=null,S=null,tt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),A!==null){let w=A.camera;w.fov=A.fov,w.zoom=A.zoom,w.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){r=w,i.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){l=w,i.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(w){c=w},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(w){if(s=w,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",j),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,H=null,L=null;_.depth&&(L=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=_.stencil?ps:hs,H=_.stencil?Ur:Ci);let k={colorFormat:e.RGBA8,depthFormat:L,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(k),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new wn(u.textureWidth,u.textureHeight,{format:Sn,type:Ri,depthTexture:new ts(u.textureWidth,u.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function J(w){for(let V=0;V<w.removed.length;V++){let z=w.removed[V],H=M.indexOf(z);H>=0&&(M[H]=null,E[H].disconnect(z))}for(let V=0;V<w.added.length;V++){let z=w.added[V],H=M.indexOf(z);if(H===-1){for(let k=0;k<E.length;k++)if(k>=M.length){M.push(z),H=k;break}else if(M[k]===null){M[k]=z,H=k;break}if(H===-1)break}let L=E[H];L&&L.connect(z)}}function R(w,V){V===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(V.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(s===null)return;let V=w.near,z=w.far;f.texture!==null&&(f.depthNear>0&&(V=f.depthNear),f.depthFar>0&&(z=f.depthFar)),U.near=D.near=T.near=V,U.far=D.far=T.far=z,(W!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),W=U.near,X=U.far),U.layers.mask=w.layers.mask|6,T.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let H=w.parent,L=U.cameras;R(U,H);for(let k=0;k<L.length;k++)R(L[k],H);U.projectionMatrix.copy(T.projectionMatrix),U.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&w.isPerspectiveCamera&&(A={camera:w,fov:w.fov,zoom:w.zoom}),N(w,U,H)};function N(w,V,z){z===null?w.matrix.copy(V.matrixWorld):(w.matrix.copy(z.matrixWorld),w.matrix.invert(),w.matrix.multiply(V.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(V.projectionMatrix),w.projectionMatrixInverse.copy(V.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Ql*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(w){o=w,u!==null&&(u.fixedFoveation=w),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=w)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(w){return m[w]};let I=null;function O(w,V){if(h=V.getViewerPose(c||a),v=V,h!==null){let z=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let H=!1;z.length!==U.cameras.length&&(U.cameras.length=0,H=!0);for(let Q=0;Q<z.length;Q++){let ot=z[Q],xt=null;if(p!==null)xt=p.getViewport(ot);else{let At=d.getViewSubImage(u,ot);xt=At.viewport,Q===0&&(t.setRenderTargetTextures(S,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(S))}let wt=F[Q];wt===void 0&&(wt=new Jn,wt.layers.enable(Q),wt.viewport=new fe,F[Q]=wt),wt.matrix.fromArray(ot.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(ot.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(xt.x,xt.y,xt.width,xt.height),Q===0&&(U.matrix.copy(wt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),H===!0&&U.cameras.push(wt)}let L=s.enabledFeatures;if(L&&L.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Q=d.getDepthInformation(z[0]);Q&&Q.isValid&&Q.texture&&f.init(Q,s.renderState)}if(L&&L.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Q=0;Q<z.length;Q++){let ot=z[Q].camera;if(ot){let xt=m[ot];xt||(xt=new _o,m[ot]=xt);let wt=d.getCameraImage(ot);xt.sourceTexture=wt}}}}for(let z=0;z<E.length;z++){let H=M[z],L=E[z];H!==null&&L!==void 0&&L.update(H,V,c||a)}I&&I(w,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),v=null}let tt=new wp;tt.setAnimationLoop(O),this.setAnimationLoop=function(w){I=w},this.dispose=function(){}}},M2=new ze,Dp=new ae;Dp.set(-1,0,0,0,1,0,0,0,1);function b2(n,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,cf(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,y,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,S)):m.isMeshMatcapMaterial?(r(f,m),v(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&l(f,m)):m.isPointsMaterial?o(f,m,_,y):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===fi&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===fi&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,S=_.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(M2.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Dp),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function l(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function o(f,m,_,y){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=y*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,_){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fi&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let _=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function w2(n,t,e,i){let s={},r={};function a(_,y){let S=y.program;i.uniformBlockBinding(_,S,s[_.id])}function l(_,y){let S=s[_.id];S===void 0&&(v(_),S=o(_),s[_.id]=S,_.addEventListener("dispose",f));let E=y.program;i.updateUBOMapping(_,E);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function o(_){let y=n.createBuffer(),S=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],S=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,g=S.length;M<g;M++){let b=S[M];if(Array.isArray(b))for(let A=0,T=b.length;A<T;A++)h(b[A],M,A,E);else h(b,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,S,E){if(u(_,y,S,E)===!0){let M=_.__offset,g=_.value;if(Array.isArray(g)){let b=0;for(let A=0;A<g.length;A++){let T=g[A],D=x(T,!0);d(T,_.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function d(_,y,S){typeof _=="number"||typeof _=="boolean"?y[S]=_:_.isMatrix3?(y[S]=_.elements[0],y[S+1]=_.elements[1],y[S+2]=_.elements[2],y[S+3]=0,y[S+4]=_.elements[3],y[S+5]=_.elements[4],y[S+6]=_.elements[5],y[S+7]=0,y[S+8]=_.elements[6],y[S+9]=_.elements[7],y[S+10]=_.elements[8],y[S+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-S),S):_.toArray(y,S)}function u(_,y,S,E){let M=_.value,g=y+"_"+S;if(Array.isArray(M)){E[g]===void 0&&(E[g]=[]);let b=E[g],A=!1;for(let T=0;T<M.length;T++)p(M[T],b,T)===!0&&(A=!0);return A}return p(M,E,g)}function p(_,y,S){if(y[S]===void 0)return typeof _=="number"||typeof _=="boolean"?y[S]=_:ArrayBuffer.isView(_)?y[S]=_.slice():y[S]=_.clone(),!0;{let E=y[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return y[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function v(_){let y=_.uniforms,S=0,E=16;for(let g=0,b=y.length;g<b;g++){let A=Array.isArray(y[g])?y[g]:[y[g]];for(let T=0,D=A.length;T<D;T++){let F=A[T],U=Array.isArray(F.value)?F.value:[F.value],W=Array.isArray(y[g])||Array.isArray(F.value),X=S;for(let j=0,J=U.length;j<J;j++){let R=U[j],N=x(R,W),I=S%E,O=I%N.boundary,tt=I+O;S+=O,tt!==0&&E-tt<N.storage&&(S+=E-tt),j===0&&(X=S),S+=N.storage}let Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((S-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}let M=S%E;return M>0&&(S+=E-M),_.__size=S,_.__cache={},this}function x(_,y){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(_){let y=_.target;y.removeEventListener("dispose",f),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:m}}var S2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ms=null;function E2(){return ms===null&&(ms=new Ti(S2,16,16,pi,Wn),ms.name="DFG_LUT",ms.minFilter=Ge,ms.magFilter=Ge,ms.wrapS=yi,ms.wrapT=yi,ms.generateMipmaps=!1,ms.needsUpdate=!0),ms}var lh=class{constructor(t={}){let{canvas:e=Y0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ri}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let x=p,f=new Set([Ec,Sc,wc]),m=new Set([Ri,Ci,Ta,Ur,Mc,bc]),_=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,g=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,F=null,U=null,W=null,X=null;this._outputColorSpace=ui;let Z=0,j=0,J=null,R=-1,N=null,I=new fe,O=new fe,tt=null,w=new Pe(0),V=0,z=e.width,H=e.height,L=1,k=null,$=null,Q=new fe(0,0,z,H),ot=new fe(0,0,z,H),xt=!1,wt=new kr,At=new ic,Vt=!1,Ft=!1,Dt=new ze,Qt=new nt,le=new fe,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function Pn(){return J===null?L:1}let K=i;function Ni(P,Y){return e.getContext(P,Y)}let ln,cn,Rt,In,te,ce,B,C,it,yt,mt,Et,Ct,ht,ut,Tt,Gt,q,ct,_t,bt,Lt,zt;try{let P={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),K===null){let Y="webgl2";if(K=Ni(Y,P),K===null)throw Ni(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(P){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),jt("WebGLRenderer: "+P.message),P}function ee(){ln=new Fy(K),ln.init(),bt=new v2(K,ln),cn=new Ey(K,ln,t,bt),Rt=new g2(K,ln),cn.reversedDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),U=K.createFramebuffer(),W=K.createFramebuffer(),X=K.createFramebuffer(),In=new Oy(K),te=new n2,ce=new x2(K,ln,Rt,te,cn,bt,In),B=new ky(T),C=new U1(K),Lt=new wy(K,C),it=new Ny(K,C,In,Lt),yt=new Hy(K,it,C,Lt,In),q=new By(K,cn,ce),ut=new Ty(te),mt=new e2(T,B,ln,cn,Lt,ut),Et=new b2(T,te),Ct=new s2,ht=new h2(ln),Gt=new by(T,B,Rt,yt,v,o),Tt=new m2(T,yt,cn),zt=new w2(K,In,cn,Rt),ct=new Sy(K,ln,In),_t=new Uy(K,ln,In),In.programs=mt.programs,T.capabilities=cn,T.extensions=ln,T.properties=te,T.renderLists=Ct,T.shadowMap=Tt,T.state=Rt,T.info=In}x!==Ri&&(A=new Gy(x,e.width,e.height,l,s,r));let Mt=new wf(T,K);this.xr=Mt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let P=ln.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ln.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(P){P===void 0||P===L||(L=P,this.setSize(z,H,!1))},this.getSize=function(P){return P.set(z,H)},this.setSize=function(P,Y,at=!0){if(Mt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}z=P,H=Y,e.width=Math.floor(P*L),e.height=Math.floor(Y*L),at===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(z*L,H*L).floor()},this.setDrawingBufferSize=function(P,Y,at){z=P,H=Y,L=at,e.width=Math.floor(P*at),e.height=Math.floor(Y*at),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,Y)},this.setEffects=function(P){if(x===Ri){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Y=0;Y<P.length;Y++)if(P[Y].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy(Q)},this.setViewport=function(P,Y,at,st){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,Y,at,st),Rt.viewport(I.copy(Q).multiplyScalar(Pn()).round())},this.getScissor=function(P){return P.copy(ot)},this.setScissor=function(P,Y,at,st){P.isVector4?ot.set(P.x,P.y,P.z,P.w):ot.set(P,Y,at,st),Rt.scissor(O.copy(ot).multiplyScalar(Pn()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(P){Rt.setScissorTest(xt=P)},this.setOpaqueSort=function(P){k=P},this.setTransparentSort=function(P){$=P},this.getClearColor=function(P){return P.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,at=!0){let st=0;if(P){let rt=!1;if(J!==null){let Pt=J.texture.format;rt=f.has(Pt)}if(rt){let Pt=J.texture.type,Wt=m.has(Pt),It=Gt.getClearColor(),Ut=Gt.getClearAlpha(),Zt=It.r,se=It.g,Ae=It.b;Wt?(_[0]=Zt,_[1]=se,_[2]=Ae,_[3]=Ut,K.clearBufferuiv(K.COLOR,0,_)):(y[0]=Zt,y[1]=se,y[2]=Ae,y[3]=Ut,K.clearBufferiv(K.COLOR,0,y))}else st|=K.COLOR_BUFFER_BIT}Y&&(st|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(st|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&K.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),F=P},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),A!==null&&A.dispose(),Gt.dispose(),Ct.dispose(),ht.dispose(),ce.dispose(),te.dispose(),B.dispose(),yt.dispose(),it.dispose(),Lt.dispose(),zt.dispose(),mt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Nd),Mt.removeEventListener("sessionend",Ud),wr.stop()};function me(P){P.preventDefault(),of("WebGLRenderer: Context Lost."),D=!0}function Yt(){of("WebGLRenderer: Context Restored."),D=!1;let P=In.autoReset,Y=Tt.enabled,at=Tt.autoUpdate,st=Tt.needsUpdate,rt=Tt.type;ee(),In.autoReset=P,Tt.enabled=Y,Tt.autoUpdate=at,Tt.needsUpdate=st,Tt.type=rt}function kt(P){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ye(P){let Y=P.target;Y.removeEventListener("dispose",ye),Tn(Y)}function Tn(P){$i(P),te.remove(P)}function $i(P){let Y=te.get(P).programs;Y!==void 0&&(Y.forEach(function(at){mt.releaseProgram(at)}),(P.isShaderMaterial||P.isNodeMaterial)&&mt.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,at,st,rt,Pt){Y===null&&(Y=pn);let Wt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,It=Xg(P,Y,at,st,rt);Rt.setMaterial(st,Wt);let Ut=at.index,Zt=1;if(st.wireframe===!0){if(Ut=it.getWireframeAttribute(at),Ut===void 0)return;Zt=2}let se=at.drawRange,Ae=at.attributes.position,Xt=se.start*Zt,Ee=(se.start+se.count)*Zt;Pt!==null&&(Xt=Math.max(Xt,Pt.start*Zt),Ee=Math.min(Ee,(Pt.start+Pt.count)*Zt)),Ut!==null?(Xt=Math.max(Xt,0),Ee=Math.min(Ee,Ut.count)):Ae!=null&&(Xt=Math.max(Xt,0),Ee=Math.min(Ee,Ae.count));let mn=Ee-Xt;if(mn<0||mn===1/0)return;Lt.setup(rt,st,It,at,Ut);let je,Ve=ct;if(Ut!==null&&(je=C.get(Ut),Ve=_t,Ve.setIndex(je)),rt.isMesh)st.wireframe===!0?(Rt.setLineWidth(st.wireframeLinewidth*Pn()),Ve.setMode(K.LINES)):Ve.setMode(K.TRIANGLES);else if(rt.isLine){let $n=st.linewidth;$n===void 0&&($n=1),Rt.setLineWidth($n*Pn()),rt.isLineSegments?Ve.setMode(K.LINES):rt.isLineLoop?Ve.setMode(K.LINE_LOOP):Ve.setMode(K.LINE_STRIP)}else rt.isPoints?Ve.setMode(K.POINTS):rt.isSprite&&Ve.setMode(K.TRIANGLES);if(rt.isBatchedMesh)if(ln.get("WEBGL_multi_draw"))Ve.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let $n=rt._multiDrawStarts,qt=rt._multiDrawCounts,hi=rt._multiDrawCount,Fe=Ut?C.get(Ut).bytesPerElement:1,Sr=te.get(st).currentProgram.getUniforms();for(let Yn=0;Yn<hi;Yn++)Sr.setValue(K,"_gl_DrawID",Yn),Ve.render($n[Yn]/Fe,qt[Yn])}else if(rt.isInstancedMesh)Ve.renderInstances(Xt,mn,rt.count);else if(at.isInstancedBufferGeometry){let $n=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,qt=Math.min(at.instanceCount,$n);Ve.renderInstances(Xt,mn,qt)}else Ve.render(Xt,mn)};function Fd(P,Y,at,st){F!==null&&P.isNodeMaterial&&F.setObject(st,P),Vt===!0&&ut.setState(P,at,!1),P.transparent===!0&&P.side===qe&&P.forceSinglePass===!1?(P.side=fi,P.needsUpdate=!0,no(P,Y,st),P.side=ds,P.needsUpdate=!0,no(P,Y,st),P.side=qe):no(P,Y,st)}this.compile=function(P,Y,at=null){at===null&&(at=P),F!==null&&F.renderStart(P,Y,at),M=ht.get(at),M.init(Y),b.push(M),at.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Y.layers)&&(M.pushLight(rt),rt.castShadow&&M.pushShadow(rt))}),P!==at&&P.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Y.layers)&&(M.pushLight(rt),rt.castShadow&&M.pushShadow(rt))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Ft=this.localClippingEnabled,Vt=ut.init(this.clippingPlanes,Ft),Vt===!0&&ut.setGlobalState(this.clippingPlanes,Y),F!==null&&Tt.render(M.state.shadowsArray,at,Y);let st=new Set;return P.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Pt=rt.material;if(Pt)if(Array.isArray(Pt))for(let Wt=0;Wt<Pt.length;Wt++){let It=Pt[Wt];Fd(It,at,Y,rt),st.add(It)}else Fd(Pt,at,Y,rt),st.add(Pt)}),M=b.pop(),F!==null&&F.renderEnd(),st},this.compileAsync=function(P,Y,at=null){let st=this.compile(P,Y,at);return new Promise(rt=>{function Pt(){if(st.forEach(function(Wt){let Ut=te.get(Wt).currentProgram;(Ut===void 0||Ut.isReady())&&st.delete(Wt)}),st.size===0){rt(P);return}setTimeout(Pt,10)}ln.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let iu=null;function Wg(P){iu&&iu(P)}function Nd(){wr.stop()}function Ud(){wr.start()}let wr=new wp;wr.setAnimationLoop(Wg),typeof self<"u"&&wr.setContext(self),this.setAnimationLoop=function(P){iu=P,Mt.setAnimationLoop(P),P===null?wr.stop():wr.start()},Mt.addEventListener("sessionstart",Nd),Mt.addEventListener("sessionend",Ud),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(P,Y);let at=Mt.enabled===!0&&Mt.isPresenting===!0,st=A!==null&&(J===null||at)&&A.begin(T,J);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(Y),Y=Mt.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,Y,J),M=ht.get(P,b.length),M.init(Y),M.state.textureUnits=ce.getTextureUnits(),b.push(M),Dt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?At.setFromArrayCamera(Y):wt.setFromProjectionMatrix(Dt,Oi,Y.reversedDepth),Ft=this.localClippingEnabled,Vt=ut.init(this.clippingPlanes,Ft),E=Ct.get(P,g.length),E.init(),g.push(E),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Wt=T.xr.getDepthSensingMesh();Wt!==null&&su(Wt,Y,-1/0,T.sortObjects)}su(P,Y,0,T.sortObjects),E.finish(),F!==null&&F.updateLights(M.state.lightsArray),T.sortObjects===!0&&E.sort(k,$),Qe=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Qe&&Gt.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&ut.beginShadows();let rt=M.state.shadowsArray;if(Tt.render(rt,P,Y),Vt===!0&&ut.endShadows(),(st&&A.hasRenderPass())===!1){let Wt=E.opaque,It=E.transmissive;if(M.setupLights(),Y.isArrayCamera){let Ut=Y.cameras;if(It.length>0)for(let Zt=0,se=Ut.length;Zt<se;Zt++){let Ae=Ut[Zt];Bd(Wt,It,P,Ae)}Qe&&Gt.render(P);for(let Zt=0,se=Ut.length;Zt<se;Zt++){let Ae=Ut[Zt];Od(E,P,Ae,Ae.viewport)}}else It.length>0&&Bd(Wt,It,P,Y),Qe&&Gt.render(P),Od(E,P,Y)}J!==null&&j===0&&(ce.updateMultisampleRenderTarget(J),ce.updateRenderTargetMipmap(J)),st&&A.end(T),P.isScene===!0&&P.onAfterRender(T,P,Y),Lt.resetDefaultState(),R=-1,N=null,b.pop(),b.length>0?(M=b[b.length-1],ce.setTextureUnits(M.state.textureUnits),Vt===!0&&ut.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,F!==null&&F.renderEnd()};function su(P,Y,at,st){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)at=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)M.pushLight(P),P.castShadow&&M.pushShadow(P);else if(P.isSprite){let Wt=Y.isArrayCamera?At:wt;if(!P.frustumCulled||P.intersectsFrustum(Wt)){st&&le.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Dt);let It=yt.update(P),Ut=P.material;Ut.visible&&E.push(P,It,Ut,at,le.z,null,Y)}}else if(P.isMesh||P.isLine||P.isPoints){let Wt=Y.isArrayCamera?At:wt;if(!P.frustumCulled||P.intersectsFrustum(Wt)){let It=yt.update(P),Ut=P.material;if(st&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),le.copy(P.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),le.copy(It.boundingSphere.center)),le.applyMatrix4(P.matrixWorld).applyMatrix4(Dt)),Array.isArray(Ut)){let Zt=It.groups;for(let se=0,Ae=Zt.length;se<Ae;se++){let Xt=Zt[se],Ee=Ut[Xt.materialIndex];Ee&&Ee.visible&&E.push(P,It,Ee,at,le.z,Xt,Y)}}else Ut.visible&&E.push(P,It,Ut,at,le.z,null,Y)}}}let Pt=P.children;for(let Wt=0,It=Pt.length;Wt<It;Wt++)su(Pt[Wt],Y,at,st)}function Od(P,Y,at,st){let{opaque:rt,transmissive:Pt,transparent:Wt}=P;M.setupLightsView(at),Vt===!0&&ut.setGlobalState(T.clippingPlanes,at),st&&Rt.viewport(I.copy(st)),rt.length>0&&ml(rt,Y,at),Pt.length>0&&ml(Pt,Y,at),Wt.length>0&&ml(Wt,Y,at),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Bd(P,Y,at,st){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[st.id]===void 0){let Xt=ln.has("EXT_color_buffer_half_float")||ln.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[st.id]=new wn(1,1,{generateMipmaps:!0,type:Xt?Wn:Ri,minFilter:di,samples:Math.max(4,cn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Re.workingColorSpace})}let Pt=M.state.transmissionRenderTarget[st.id],Wt=st.viewport||I;Pt.setSize(Wt.z*T.transmissionResolutionScale,Wt.w*T.transmissionResolutionScale);let It=T.getRenderTarget(),Ut=T.getActiveCubeFace(),Zt=T.getActiveMipmapLevel();T.setRenderTarget(Pt),T.getClearColor(w),V=T.getClearAlpha(),V<1&&T.setClearColor(16777215,.5),T.clear(),Qe&&Gt.render(at);let se=T.toneMapping;T.toneMapping=Hi;let Ae=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),M.setupLightsView(st),Vt===!0&&ut.setGlobalState(T.clippingPlanes,st),ml(P,at,st),ce.updateMultisampleRenderTarget(Pt),ce.updateRenderTargetMipmap(Pt),ln.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ee=0,mn=Y.length;Ee<mn;Ee++){let je=Y[Ee],{object:Ve,geometry:$n,material:qt,group:hi}=je;if(qt.side===qe&&Ve.layers.test(st.layers)){let Fe=qt.side;qt.side=fi,qt.needsUpdate=!0,Hd(Ve,at,st,$n,qt,hi),qt.side=Fe,qt.needsUpdate=!0,Xt=!0}}Xt===!0&&(ce.updateMultisampleRenderTarget(Pt),ce.updateRenderTargetMipmap(Pt))}T.setRenderTarget(It,Ut,Zt),T.setClearColor(w,V),Ae!==void 0&&(st.viewport=Ae),T.toneMapping=se}function ml(P,Y,at){let st=Y.isScene===!0?Y.overrideMaterial:null;for(let rt=0,Pt=P.length;rt<Pt;rt++){let Wt=P[rt],{object:It,geometry:Ut,group:Zt}=Wt,se=Wt.material;se.allowOverride===!0&&st!==null&&(se=st),It.layers.test(at.layers)&&Hd(It,Y,at,Ut,se,Zt)}}function Hd(P,Y,at,st,rt,Pt){F!==null&&rt.isNodeMaterial&&F.setObject(P,rt),P.onBeforeRender(T,Y,at,st,rt,Pt),P.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),rt.onBeforeRender(T,Y,at,st,P,Pt),rt.transparent===!0&&rt.side===qe&&rt.forceSinglePass===!1?(rt.side=fi,rt.needsUpdate=!0,T.renderBufferDirect(at,Y,st,rt,P,Pt),rt.side=ds,rt.needsUpdate=!0,T.renderBufferDirect(at,Y,st,rt,P,Pt),rt.side=qe):T.renderBufferDirect(at,Y,st,rt,P,Pt),P.onAfterRender(T,Y,at,st,rt,Pt)}function Vd(P){let Y=0;for(let at of P)at.texture!==null&&Y++;return Y}function no(P,Y,at){Y.isScene!==!0&&(Y=pn);let st=te.get(P),rt=M.state.lights,Pt=M.state.shadowsArray,Wt=rt.state.version,It=mt.getParameters(P,rt.state,Pt,Y,at,M.state.lightProbeGridArray),Ut=mt.getProgramCacheKey(It),Zt=st.programs;st.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Y.environment:null,st.fog=Y.fog;let se=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;st.envMap=B.get(P.envMap||st.environment,se),st.envMapRotation=st.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,Zt===void 0&&(P.addEventListener("dispose",ye),Zt=new Map,st.programs=Zt,st.programVariants=new Map);let Ae=Zt.get(Ut);if(Ae!==void 0){if(st.currentProgram===Ae&&st.lightsStateVersion===Wt)return Wd(P,It),Ae}else It.uniforms=mt.getUniforms(P),F!==null&&P.isNodeMaterial&&F.build(P,at,It),P.onBeforeCompile(It,T),Ae=mt.acquireProgram(It,Ut),Zt.set(Ut,Ae),st.uniforms=It.uniforms;let Xt=st.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xt.clippingPlanes=ut.uniform),Wd(P,It),st.needsLights=Yg(P),st.lightsStateVersion=Wt,st.needsLights&&(Xt.ambientLightColor.value=rt.state.ambient,Xt.sunLights.value=rt.state.sun,Xt.sunLightShadows.value=rt.state.sunShadow,Xt.directionalLights.value=rt.state.directional,Xt.directionalLightShadows.value=rt.state.directionalShadow,Xt.spotLights.value=rt.state.spot,Xt.spotLightShadows.value=rt.state.spotShadow,Xt.rectAreaLights.value=rt.state.rectArea,Xt.ltc_1.value=rt.state.rectAreaLTC1,Xt.ltc_2.value=rt.state.rectAreaLTC2,Xt.pointLights.value=rt.state.point,Xt.pointLightShadows.value=rt.state.pointShadow,Xt.hemisphereLights.value=rt.state.hemi,Xt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Xt.sunShadowCascade.value=rt.state.sunShadowCascade,Xt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=rt.state.spotLightMatrix,Xt.spotLightMap.value=rt.state.spotLightMap,Xt.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.numLightProbeGrids=Vd(M.state.lightProbeGridArray),st.currentProgram=Ae,st.uniformsList=null,Ae}function qg(P,Y,at,st,rt){let Pt=te.get(P),Wt=Pt.currentProgram.id+","+st+","+rt,It=Pt.programVariants.get(Wt);return It===void 0?(It=no(P,Y,at),Pt.programVariants.set(Wt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=st,Pt.toneMapping=rt),It}function Gd(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=Aa.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Wd(P,Y){let at=te.get(P);at.outputColorSpace=Y.outputColorSpace,at.batching=Y.batching,at.batchingColor=Y.batchingColor,at.instancing=Y.instancing,at.instancingColor=Y.instancingColor,at.instancingMorph=Y.instancingMorph,at.skinning=Y.skinning,at.morphTargets=Y.morphTargets,at.morphNormals=Y.morphNormals,at.morphColors=Y.morphColors,at.morphTargetsCount=Y.morphTargetsCount,at.numClippingPlanes=Y.numClippingPlanes,at.numIntersection=Y.numClipIntersection,at.vertexAlphas=Y.vertexAlphas,at.vertexTangents=Y.vertexTangents,at.toneMapping=Y.toneMapping}function Xg(P,Y,at,st,rt){Y.isScene!==!0&&(Y=pn),ce.resetTextureUnits();let Pt=Y.fog,Wt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?Y.environment:null,It=J===null?T.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Re.workingColorSpace,Ut=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,Zt=B.get(st.envMap||Wt,Ut),se=st.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Ae=!!at.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Xt=!!at.morphAttributes.position,Ee=!!at.morphAttributes.normal,mn=!!at.morphAttributes.color,je=Hi;st.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(je=T.toneMapping);let Ve=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,$n=Ve!==void 0?Ve.length:0,qt=te.get(st),hi=M.state.lights;if(Vt===!0&&(Ft===!0||P!==N)){let sn=P===N&&st.id===R;ut.setState(st,P,sn)}let Fe=!1,Sr=!1;st.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==hi.state.version||rt.isBatchedMesh&&qt.batching===!1||!rt.isBatchedMesh&&qt.batching===!0||rt.isBatchedMesh&&qt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&qt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&qt.instancing===!1||!rt.isInstancedMesh&&qt.instancing===!0||rt.isSkinnedMesh&&qt.skinning===!1||!rt.isSkinnedMesh&&qt.skinning===!0||rt.isInstancedMesh&&qt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&qt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&qt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&qt.instancingMorph===!1&&rt.morphTexture!==null||qt.envMap!==Zt||st.fog===!0&&qt.fog!==Pt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==ut.numPlanes||qt.numIntersection!==ut.numIntersection)||qt.vertexAlphas!==se||qt.vertexTangents!==Ae||qt.morphTargets!==Xt||qt.morphNormals!==Ee||qt.morphColors!==mn||qt.morphTargetsCount!==$n||qt.numLightProbeGrids!==Vd(M.state.lightProbeGridArray)?Fe=!0:(qt.outputColorSpace!==It||qt.toneMapping!==je)&&(Sr=!0):(Fe=!0,qt.__version=st.version);let Yn=qt.currentProgram;(Fe===!0||Sr===!0)&&(Yn=Sr===!0?qg(st,Y,rt,It,je):no(st,Y,rt),F&&st.isNodeMaterial&&F.onUpdateProgram(st,Yn,qt));let gl=!1,nr=!1,Er=!1,De=Yn.getUniforms(),Un=qt.uniforms;if(Rt.useProgram(Yn.program)&&(gl=!0,nr=!0,Er=!0),st.id!==R&&(R=st.id,nr=!0),gl||N!==P){Rt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),De.setValue(K,"projectionMatrix",P.projectionMatrix),De.setValue(K,"viewMatrix",P.matrixWorldInverse);let Ln=De.map.cameraPosition;Ln!==void 0&&Ln.setValue(K,Qt.setFromMatrixPosition(P.matrixWorld)),cn.logarithmicDepthBuffer&&De.setValue(K,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&De.setValue(K,"isOrthographic",P.isOrthographicCamera===!0),N!==P&&(N=P,nr=!0,Er=!0)}if(qt.needsLights&&(hi.state.sunShadowMap.length>0&&De.setValue(K,"sunShadowMap",hi.state.sunShadowMap,ce),hi.state.directionalShadowMap.length>0&&De.setValue(K,"directionalShadowMap",hi.state.directionalShadowMap,ce),hi.state.spotShadowMap.length>0&&De.setValue(K,"spotShadowMap",hi.state.spotShadowMap,ce),hi.state.pointShadowMap.length>0&&De.setValue(K,"pointShadowMap",hi.state.pointShadowMap,ce)),rt.isSkinnedMesh){De.setOptional(K,rt,"bindMatrix"),De.setOptional(K,rt,"bindMatrixInverse");let sn=rt.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),De.setValue(K,"boneTexture",sn.boneTexture,ce))}rt.isBatchedMesh&&(De.setOptional(K,rt,"batchingTexture"),De.setValue(K,"batchingTexture",rt._matricesTexture,ce),De.setOptional(K,rt,"batchingIdTexture"),De.setValue(K,"batchingIdTexture",rt._indirectTexture,ce),De.setOptional(K,rt,"batchingColorTexture"),rt._colorsTexture!==null&&De.setValue(K,"batchingColorTexture",rt._colorsTexture,ce));let Yi=at.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&q.update(rt,at,Yn),(nr||qt.receiveShadow!==rt.receiveShadow)&&(qt.receiveShadow=rt.receiveShadow,De.setValue(K,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&Y.environment!==null&&(Un.envMapIntensity.value=Y.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=E2()),nr){if(De.setValue(K,"toneMappingExposure",T.toneMappingExposure),qt.needsLights&&$g(Un,Er),Pt&&st.fog===!0&&Et.refreshFogUniforms(Un,Pt),Et.refreshMaterialUniforms(Un,st,L,H,M.state.transmissionRenderTarget[P.id]),qt.needsLights&&qt.numLightProbeGrids>0){let sn=S,Ln=0;for(let rs of M.state.lightProbeGridArray)rs.texture!==null&&(sn.textures[Ln]=rs.texture,sn.min[Ln]=rs.boundingBox.min,sn.max[Ln]=rs.boundingBox.max,sn.resolution[Ln]=rs.resolution,sn.intensity[Ln]=rs.intensity,Ln++);for(let rs in sn)sn[rs].length=Ln;Un.probesSH.value=sn.textures,Un.probesMin.value=sn.min,Un.probesMax.value=sn.max,Un.probesResolution.value=sn.resolution,Un.probesIntensity.value=sn.intensity}Aa.upload(K,Gd(qt),Un,ce)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Aa.upload(K,Gd(qt),Un,ce),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&De.setValue(K,"center",rt.center),De.setValue(K,"modelViewMatrix",rt.modelViewMatrix),De.setValue(K,"normalMatrix",rt.normalMatrix),De.setValue(K,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){let sn=st.uniformsGroups;for(let Ln=0,rs=sn.length;Ln<rs;Ln++){let Xd=sn[Ln];zt.update(Xd,Yn),zt.bind(Xd,Yn)}}return Yn}function $g(P,Y){P.ambientLightColor.needsUpdate=Y,P.sunLights.needsUpdate=Y,P.sunLightShadows.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function Yg(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(P,Y,at){let st=te.get(P);st.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),te.get(P.texture).__webglTexture=Y,te.get(P.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:at,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){let at=te.get(P);at.__webglFramebuffer=Y,at.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,at=0){J=P,Z=Y,j=at;let st=null,rt=!1,Pt=!1;if(P){let It=te.get(P);if(It.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(K.FRAMEBUFFER,It.__webglFramebuffer),I.copy(P.viewport),O.copy(P.scissor),tt=P.scissorTest,Rt.viewport(I),Rt.scissor(O),Rt.setScissorTest(tt),R=-1;return}else if(It.__webglFramebuffer===void 0)ce.setupRenderTarget(P);else if(It.__hasExternalTextures)ce.rebindTextures(P,te.get(P.texture).__webglTexture,te.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let se=P.depthTexture;if(It.__boundDepthTexture!==se){if(se!==null&&te.has(se)&&(P.width!==se.image.width||P.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(P)}}let Ut=P.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Pt=!0);let Zt=te.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Zt[Y])?st=Zt[Y][at]:st=Zt[Y],rt=!0):P.samples>0&&ce.useMultisampledRTT(P)===!1?st=te.get(P).__webglMultisampledFramebuffer:Array.isArray(Zt)?st=Zt[at]:st=Zt,I.copy(P.viewport),O.copy(P.scissor),tt=P.scissorTest}else I.copy(Q).multiplyScalar(L).round(),O.copy(ot).multiplyScalar(L).round(),tt=xt;if(at!==0&&(st=U),Rt.bindFramebuffer(K.FRAMEBUFFER,st)&&Rt.drawBuffers(P,st),Rt.viewport(I),Rt.scissor(O),Rt.setScissorTest(tt),rt){let It=te.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Y,It.__webglTexture,at)}else if(Pt){let It=Y;for(let Ut=0;Ut<P.textures.length;Ut++){let Zt=te.get(P.textures[Ut]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ut,Zt.__webglTexture,at,It)}}else if(P!==null&&at!==0){let It=te.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,It.__webglTexture,at)}R=-1};function qd(P){let Y=te.get(P);return(Y.__readFormat!==P.format||Y.__readType!==P.type)&&(Y.__readFormat=P.format,Y.__readType=P.type,Y.__formatReadable=cn.textureFormatReadable(P.format),Y.__typeReadable=cn.textureTypeReadable(P.type)),Y}this.readRenderTargetPixels=function(P,Y,at,st,rt,Pt,Wt,It=0){if(!(P&&P.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ut=Ut[Wt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Zt=Rt.getBoundFramebuffer(K.READ_FRAMEBUFFER);Rt.bindFramebuffer(K.READ_FRAMEBUFFER,Ut);try{let se=P.textures[It],Ae=se.format,Xt=se.type;P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+It);let Ee=qd(se);if(Ee.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-st&&at>=0&&at<=P.height-rt&&K.readPixels(Y,at,st,rt,bt.convert(Ae),bt.convert(Xt),Pt)}finally{Rt.bindFramebuffer(K.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(P,Y,at,st,rt,Pt,Wt,It=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ut=Ut[Wt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(Y>=0&&Y<=P.width-st&&at>=0&&at<=P.height-rt){let Zt=Rt.getBoundFramebuffer(K.READ_FRAMEBUFFER);Rt.bindFramebuffer(K.READ_FRAMEBUFFER,Ut);let se=P.textures[It],Ae=se.format,Xt=se.type;P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+It);let Ee=qd(se);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,mn),K.bufferData(K.PIXEL_PACK_BUFFER,Pt.byteLength,K.STREAM_READ),K.readPixels(Y,at,st,rt,bt.convert(Ae),bt.convert(Xt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(K.READ_FRAMEBUFFER,Zt);let je=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await K0(K,je,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,mn),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Pt),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(mn),K.deleteSync(je),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,at=0){let st=Math.pow(2,-at),rt=Math.floor(P.image.width*st),Pt=Math.floor(P.image.height*st),Wt=Y!==null?Y.x:0,It=Y!==null?Y.y:0;ce.setTexture2D(P,0),Rt.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,at,0,0,Wt,It,rt,Pt),Rt.unbindTexture()},this.copyTextureToTexture=function(P,Y,at=null,st=null,rt=0,Pt=0){let Wt,It,Ut,Zt,se,Ae,Xt,Ee,mn,je=P.isCompressedTexture?P.mipmaps[Pt]:P.image;if(at!==null)Wt=at.max.x-at.min.x,It=at.max.y-at.min.y,Ut=at.isBox3?at.max.z-at.min.z:1,Zt=at.min.x,se=at.min.y,Ae=at.isBox3?at.min.z:0;else{let De=Math.pow(2,-rt);Wt=Math.floor(P.width*De),It=Math.floor(P.height*De),P.isDataArrayTexture?Ut=je.depth:P.isData3DTexture?Ut=Math.floor(je.depth*De):Ut=1,Zt=0,se=0,Ae=0}st!==null?(Xt=st.x,Ee=st.y,mn=st.z):(Xt=0,Ee=0,mn=0);let Ve=bt.convert(Y.format),$n=bt.convert(Y.type),qt;Y.isData3DTexture?(ce.setTexture3D(Y,0),qt=K.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ce.setTexture2DArray(Y,0),qt=K.TEXTURE_2D_ARRAY):(ce.setTexture2D(Y,0),qt=K.TEXTURE_2D),Rt.activeTexture(K.TEXTURE0),Rt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Y.flipY),Rt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Rt.pixelStorei(K.UNPACK_ALIGNMENT,Y.unpackAlignment);let hi=Rt.getParameter(K.UNPACK_ROW_LENGTH),Fe=Rt.getParameter(K.UNPACK_IMAGE_HEIGHT),Sr=Rt.getParameter(K.UNPACK_SKIP_PIXELS),Yn=Rt.getParameter(K.UNPACK_SKIP_ROWS),gl=Rt.getParameter(K.UNPACK_SKIP_IMAGES);Rt.pixelStorei(K.UNPACK_ROW_LENGTH,je.width),Rt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,je.height),Rt.pixelStorei(K.UNPACK_SKIP_PIXELS,Zt),Rt.pixelStorei(K.UNPACK_SKIP_ROWS,se),Rt.pixelStorei(K.UNPACK_SKIP_IMAGES,Ae);let nr=P.isDataArrayTexture||P.isData3DTexture,Er=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){let De=te.get(P),Un=te.get(Y),Yi=te.get(De.__renderTarget),sn=te.get(Un.__renderTarget);Rt.bindFramebuffer(K.READ_FRAMEBUFFER,Yi.__webglFramebuffer),Rt.bindFramebuffer(K.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let Ln=0;Ln<Ut;Ln++)nr&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,te.get(P).__webglTexture,rt,Ae+Ln),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,te.get(Y).__webglTexture,Pt,mn+Ln)),K.blitFramebuffer(Zt,se,Zt+Wt,se+It,Xt,Ee,Xt+Wt,Ee+It,K.DEPTH_BUFFER_BIT,K.NEAREST);Rt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(rt!==0||P.isRenderTargetTexture||te.has(P)){let De=te.get(P),Un=te.get(Y);Rt.bindFramebuffer(K.READ_FRAMEBUFFER,W),Rt.bindFramebuffer(K.DRAW_FRAMEBUFFER,X);for(let Yi=0;Yi<Ut;Yi++)nr?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,De.__webglTexture,rt,Ae+Yi):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,De.__webglTexture,rt),Er?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Un.__webglTexture,Pt,mn+Yi):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Un.__webglTexture,Pt),rt!==0?K.blitFramebuffer(Zt,se,Zt+Wt,se+It,Xt,Ee,Xt+Wt,Ee+It,K.COLOR_BUFFER_BIT,K.NEAREST):Er?K.copyTexSubImage3D(qt,Pt,Xt,Ee,mn+Yi,Zt,se,Wt,It):K.copyTexSubImage2D(qt,Pt,Xt,Ee,Zt,se,Wt,It);Rt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Er?P.isDataTexture||P.isData3DTexture?K.texSubImage3D(qt,Pt,Xt,Ee,mn,Wt,It,Ut,Ve,$n,je.data):Y.isCompressedArrayTexture?K.compressedTexSubImage3D(qt,Pt,Xt,Ee,mn,je.width,je.height,Ut,Ve,je.data):K.texSubImage3D(qt,Pt,Xt,Ee,mn,Wt,It,Ut,Ve,$n,je):P.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Pt,Xt,Ee,Wt,It,Ve,$n,je.data):P.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Pt,Xt,Ee,je.width,je.height,Ve,je.data):K.texSubImage2D(K.TEXTURE_2D,Pt,Xt,Ee,Wt,It,Ve,$n,je);Rt.pixelStorei(K.UNPACK_ROW_LENGTH,hi),Rt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Fe),Rt.pixelStorei(K.UNPACK_SKIP_PIXELS,Sr),Rt.pixelStorei(K.UNPACK_SKIP_ROWS,Yn),Rt.pixelStorei(K.UNPACK_SKIP_IMAGES,gl),Pt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&K.generateMipmap(qt),Rt.unbindTexture()},this.initRenderTarget=function(P){te.get(P).__webglFramebuffer===void 0&&ce.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ce.setTextureCube(P,0):P.isData3DTexture?ce.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ce.setTexture2DArray(P,0):ce.setTexture2D(P,0),Rt.unbindTexture()},this.resetState=function(){Z=0,j=0,J=null,Rt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var On=.011111111111111112,Bn=.7,es=90*Bn,vt=0,dt=1.65,Me=(n,t,e)=>n<t?t:n>e?e:n,He=n=>(n- -4.5)/.0625+.5,$e=n=>(n- -8)/.0625+.5,Oe=(n,t)=>Me(Math.floor($e(t)+.5),1,192)*146+Me(Math.floor(He(n)+.5),1,144),Pa=n=>{let t=()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};return t.at=e=>e===void 0?n:n=e,t},uh=(n,t,e)=>{let i=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1274126177)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},ti=n=>n*n*(3-2*n),Ia=(n,t,e)=>{let i=Math.floor(n),s=Math.floor(t),r=ti(n-i),a=ti(t-s);return(uh(i,s,e)*(1-r)+uh(i+1,s,e)*r)*(1-a)+(uh(i,s+1,e)*(1-r)+uh(i+1,s+1,e)*r)*a},ei=[1,.9238795325112867,.7071067811865476,.3826834323650898,0,-.3826834323650898,-.7071067811865476,-.9238795325112867,-1,-.9238795325112867,-.7071067811865476,-.3826834323650898,0,.3826834323650898,.7071067811865476,.9238795325112867],xs=(n,t,e,i)=>{for(let s=Math.max(1,Math.floor($e(t-e)));s<=Math.min(192,Math.floor($e(t+e))+1);s++)for(let r=Math.max(1,Math.floor(He(n-e)));r<=Math.min(144,Math.floor(He(n+e))+1);r++){let a=-4.5+(r-.5)*.0625-n,l=-8+(s-.5)*.0625-t,o=Math.sqrt(a*a+l*l)/e;o<1&&i(s*146+r,o)}};var Pi={quake:{n:"\uC9C0\uC9C4",w:"\uBCBD\uC744 \uB450\uB4DC\uB824 \uB2E4\uC838\uC694",long:7},storm:{n:"\uD0DC\uD48D",w:"\uBCBD\uC744 \uB2E4\uC9C0\uACE0 \uADF8\uBB3C\uC744 \uCCD0\uC694",long:13},tidal:{n:"\uD574\uC77C",w:"\uBCBD\uC744 \uB192\uC774 \uC313\uC544\uC694",long:14},bolt:{n:"\uBCBC\uB77D",w:"\uBA3C \uACF3\uC5D0 \uB192\uC740 \uD0D1\uC744 \uC138\uC6CC\uC694",long:10.5},twist:{n:"\uD68C\uC624\uB9AC",w:"\uD1A1\uD1A1 \uB20C\uB7EC \uBC00\uC5B4\uB0B4\uC694",long:15},fire:{n:"\uD654\uC0B0",w:"\uBD88\uB369\uC774\uB97C \uB20C\uB7EC \uC2DD\uD600\uC694",long:12},flood:{n:"\uD64D\uC218",w:"\uC131 \uB4A4\uCABD\uC744 \uB9C9\uC544\uC694",long:11}},zp=11,Rf=[1,3,5,7],Cf=14,T2=[["quake","twist","bolt"],["storm","flood","twist","bolt","quake"],["fire","tidal","storm","flood"],["tidal","fire","storm","bolt","flood","quake","twist"]],A2=1.5,Sf=2.2,Pf=3.2,kp=Pf;function Fp(n){let t=n.r,e=new Set;n.D=Rf.map((i,s)=>{let r=T2[s].filter(l=>!e.has(l)),a=r[Math.floor(t()*r.length)];return e.add(a),Np(n,a,n.W[i].hit+5.2,n.vs?zp-2:zp,s)})}var Np=(n,t,e,i,s)=>({k:t,w:e,t:e+i,e:e+i+Pi[t].long,a:n.r()<.5?-1:1,s:n.r()*1e3|0,p:.82+.1*s+.06*(n.level-1),on:0});function Up(n){let t=n.W.findIndex((s,r)=>s.hit>n.t+1&&r<9&&!n.D.some(a=>a.w>s.hit&&a.w<s.hit+14));if(t<0)return!1;let e=Object.keys(Pi),i=Np(n,e[Math.floor(n.r()*e.length)],n.W[t].hit+4,8,1);return n.D.push(i),n.D.sort((s,r)=>s.t-r.t),n.K.push(...If(n,i)),!0}var If=(n,t)=>t.k==="tidal"?[{t:t.t+A2,H:.265*t.p*(n.vs?.9:n.f),w:n.vs?2:2.3,a:0,s:t.s,k:"tidal"}]:t.k==="storm"?[.6,4.2,7.8].map((e,i)=>({t:t.t+e,H:(.165+.012*i)*t.p*n.f,w:.95,a:t.a,s:t.s+i*17,k:"storm"})):[],fh=n=>n.D.find(t=>n.t>=t.w&&n.t<t.e),Lf=(n,t)=>{for(let e of n.D)if(e.k==="tidal"&&t>e.t-9.5&&t<e.t+5)return ti(Me((t-e.t+9.5)/3.2,0,1))*(1-ti(Me((t-e.t-.6)/3.4,0,1)));return 0},La=(n,t)=>{for(let e of n.D)if(e.k==="quake"&&t>e.t&&t<e.e){let i=0;for(let s of[0,2.2,4.4]){let r=(t-e.t-s)/1.5;r>0&&r<1&&(i=4*r*(1-r))}return i*e.p}return 0},Da=(n,t)=>{for(let e of n.D)if(e.k==="storm"&&t>e.t-4&&t<e.e)return e.a*ti(Me(Math.min((t-e.t+4)/4,(e.e-t)/2.5),0,1));return 0},Ef=(n,t,e)=>n.dome>0&&(t-vt)*(t-vt)+(e-dt)*(e-dt)<qs*qs,Tf=(n,t,e,i,s,r)=>{let a=0;for(let l of n.parts)l.hp>0&&ni(l,t-vt,e-dt)<i&&(l.pinch=(l.pinch??0)+(l.w?s:r)*n.soft,a=l.w?1:2);return a};function Af(n,t,e,i,s,r){let a=n.s;s*=.5+.5*n.soft,xs(t,e,i,(l,o)=>{if(a.o[l]>a.b[l])return;let c=(1-o*o)*(1-o*o),h=Math.min(s*c*1.25,Math.max(0,a.b[l]-a.b0[l]+.2));a.b[l]-=h,a.k[l]=r?Math.max(a.k[l],.9*c):a.k[l]*(1-.6*c),a.r[l]=1,r&&(a.m[l]*=1-.6*c)});for(let l=n.blocks.length;l--;){let o=n.blocks[l];(o.x-t)*(o.x-t)+(o.z-e)*(o.z-e)<i*i*.5&&(n.blocks.splice(l,1),n.gap(o))}for(let l of n.crabs)l.st<3&&(l.x-t)*(l.x-t)+(l.z-e)*(l.z-e)<i*i*1.6&&n.beat(l,8,null)}var Oo=(n,t,e,i)=>{t=Me(t,-4.2,4.2),e=Me(e,-2.4,3.7),n.shells.push({id:n.no++,x:t,z:e,v:i,a:n.r(),t:n.t})},Op={quake:{begin(n,t){t.c=[];for(let e=0;e<(t.p>1?3:2);e++){let i=Math.floor(n.r()*16);t.c.push({x:vt+ei[i]*1.55,z:dt-.2+ei[(i+12)%16]*1.45,a:i,m:1.5+1.1*n.r(),w:0,y:.4+.5*n.r()})}},run(n,t,e,i){for(let s of[0,2.2,4.4])if(i>=s&&i-e<s){n.say({k:"jolt",d:t,i:s/2.2});for(let r of n.parts)r.hp>0&&(r.pinch=(r.pinch??0)+(r.w?.014:.055)*(.6+.8*n.r())*t.p*n.soft)}for(let s of t.c){if(s.m<=0)continue;let r=Math.min(s.m,.62*e);if(s.m-=r,s.w+=r,s.x+=ei[s.a]*r,s.z+=ei[(s.a+12)%16]*r,s.w>.17){s.w=0;let a=n.r();s.a=(s.a+(a<.36?1:a<.72?15:0))%16}if(s.x<-4.2||s.x>4.2||s.z<-2.6||s.z>3.8){s.m=0;continue}n.parts.some(a=>a.hp>0&&ni(a,s.x-vt,s.z-dt)<.14)||(n.s.x.dig(He(s.x),$e(s.z),1.75,.022*e,.36),s.m<s.y&&(s.y=-1,Oo(n,s.x+.2,s.z,n.r()<.4?4:2)))}}},storm:{begin(n,t){n.rain=Math.max(n.rain,t.e-t.t-1.5)},run(n,t,e){for(let i of n.crabs)i.st<2&&(i.x=Me(i.x+t.a*.1*e,-4.2,4.2));if(!n.dome)for(let i of n.parts)i.hp>0&&(i.pinch=(i.pinch??0)+(i.w?.0036:.01)*t.p*n.soft*e)},end(n){for(let t=0;t<2+n.people;t++)Oo(n,-3+6*n.r(),-1.2+2*n.r(),n.r()<.5?2:1)}},tidal:{early(n,t,e){if(!t.sh&&e>t.t-7){t.sh=1;for(let i=0;i<6+Math.round(n.people*1.2);i++){let s=n.r();Oo(n,-3.4+6.8*n.r(),-3.9+1.7*n.r(),s<.5?1:s<.84?2:4),n.shells.at(-1).z=-3.9+1.8*n.r()}}}},bolt:{times:n=>{let t=3+Math.round(n.p*1.6);return Array.from({length:t},(e,i)=>Sf+(Pi.bolt.long-Sf-1)*i/(t-1))},run(n,t,e,i){let s=Op.bolt.times(t);if(t.i??=0,t.i<s.length&&!t.at&&i>=s[t.i]-Sf&&(t.at=R2(n),n.say({k:"aim",d:t,x:t.at.x,z:t.at.z})),t.at&&i>=s[t.i]){let{x:r,z:a,rod:l}=t.at;if(t.i++,t.at=null,Ef(n,r,a)){n.say({k:"bolt",x:r,z:a,dome:!0});return}if(l&&n.parts[l]?.hp>0){for(let h of n.p)h.on&&n.pay(h,1);n.say({k:"bolt",x:r,z:a,rod:!0});return}let o=Tf(n,r,a,.1,.17*t.p,.34*t.p);Af(n,r,a,.36,.42*t.p,!0),o||n.leave("glass",r,a),n.say({k:"bolt",x:r,z:a,hit:o})}}},twist:{begin(n,t){t.x=-t.a*4.2,t.z=-.5+2*n.r(),t.vx=t.vz=0,t.hp=1},run(n,t,e,i,s){if(t.gone)return;let r=n.s,a=i>10.5;if(a)t.gx=t.a*5,t.gz=.6;else if(t.gx===void 0||i>t.nx){t.nx=i+2.4,t.go=(t.go??0)+1;let _=n.blocks;if(t.go!==3&&_.length){let y=_[Math.floor(n.r()*_.length)];t.gx=y.x,t.gz=y.z}else t.gx=vt+t.a*.9*(t.go>2?1:-1),t.gz=dt-.95}let l=t.gx,o=t.gz,c=l-t.x,h=o-t.z,d=Math.sqrt(c*c+h*h)+1e-6,u=.6*Math.min(1,d*2),p=ei[(Math.floor(s*5)+t.s)%16]*.32;if(t.vx-=t.vx*1.5*e,t.vz-=t.vz*1.5*e,t.x+=(c/d*u-h/d*p+t.vx)*e,t.z+=(h/d*u+c/d*p+t.vz)*e,Ef(n,t.x,t.z)){let _=t.x-vt,y=t.z-dt,S=qs/Math.sqrt(_*_+y*y+1e-6);t.x=vt+_*S,t.z=dt+y*S}let v=t.hp*t.p,x=Oe(t.x,t.z),f=r.k[x],m=r.x.dig(He(t.x),$e(t.z),5.6,.115*v*e*(1-.5*f),.1);if(m>0){let _=Math.floor(n.r()*16),y=.8+.4*n.r();r.x.pile(He(t.x+ei[_]*y),$e(t.z+ei[(_+12)%16]*y),4.5,m*.55,.3)}r.h[x]>.02&&r.x.suck(He(t.x),$e(t.z),9,.006*e,1.4),Tf(n,t.x,t.z,.24,.045*v*e,.1*v*e);for(let _ of n.crabs)_.st<3&&_.k!==2&&(_.x-t.x)*(_.x-t.x)+(_.z-t.z)*(_.z-t.z)<.12&&n.beat(_,9,null);if(t.hp<.2||t.x<-4.35||t.x>4.35||t.z<-3.6){t.gone=n.n,t.e=Math.min(t.e,s+1.6);let _=t.hp<.2||!a;for(let y=0;y<(_?4:2);y++)Oo(n,t.x+(n.r()-.5)*.9,t.z+(n.r()-.5)*.9,_?2:1);n.say({k:"calmed",d:t,x:t.x,z:t.z,won:_})}}},fire:{run(n,t,e,i,s){let r=6+Math.round(3.4*t.p+n.people*.5),a=(Pi.fire.long-Pf-.8)/r;if(t.i??=0,t.i<r&&i>=t.i*a){t.i++;let l=n.r,o=l(),c=n.blocks,h,d;if(o<.52&&c.length){let u=c[Math.floor(l()*c.length)];h=u.x,d=u.z}else if(o<.8){let u=n.parts.filter(v=>v.hp>0),p=u[Math.floor(l()*u.length)]??n.parts[0];h=vt+p.x,d=dt+p.z}else h=-3.2+6.4*l(),d=-1+4*l();n.fire.push({id:n.no++,x:Me(h+(l()-.5)*.3,-4.1,4.1),z:Me(d+(l()-.5)*.3,-2.2,3.6),t:s,c:0,p:t.p,a:l()}),n.say({k:"spit",d:t})}}},flood:{begin(n,t){let e=n.r;t.xs=[(e()-.5)*1.5,t.a*(1.9+.8*e())],t.p>1&&t.xs.push(-t.a*(2+.8*e()))},run(n,t,e,i){let s=n.s,r=ti(Me(Math.min(i/1.2,(Pi.flood.long-2-i)/1.2),0,1));if(!(r<=0))for(let a of t.xs){let l=He(a);for(let o=186;o<192;o++)for(let c=Math.max(1,Math.floor(l-6));c<=Math.min(144,l+7);c++){let h=o*146+c,d=1-(c-l)*(c-l)/49;if(d<=0)continue;let u=.125*t.p*r*d;s.h[h]<u&&(s.h[h]=u,s.s[h]=Math.max(s.s[h],u*.075)),s.v[h-146]=Math.min(s.v[h-146],-.85*r)}}},end(n){for(let t=0;t<2+n.people;t++)Oo(n,-3+6*n.r(),2.6+n.r(),n.r()<.5?2:1)}}};function R2(n){let t=n.s,e=n.parts.findIndex(l=>l.hp>0&&l.b===3);if(e>=0){let l=n.parts[e];return{x:vt+l.x,z:dt+l.z,rod:e}}let i=.34,s=-1;for(let l=76;l<=190;l++)for(let o=3;o<142;o++){let c=l*146+o,h=t.b[c]-t.b0[c];h>i&&t.o[c]<t.b[c]&&(i=h,s=c)}if(s>=0)return{x:-4.5+(s%146-.5)*.0625,z:-8+(Math.floor(s/146)-.5)*.0625};let r=n.parts.filter(l=>l.hp>0&&l.w&&l.r),a=r[Math.floor(n.r()*r.length)]??n.parts[0];return{x:vt+a.x,z:dt+a.z-.05}}function Bp(n,t,e){let i=.92*Math.min(1,La(n,e))*(.45+.55*n.soft);if(i!==n.shake&&(n.shake=i,n.s.x.set(11,i)),n.done){n.fire.length=0;return}for(let s of n.D){if(s.on>2)continue;let r=Op[s.k];if(s.on===0){if(e<s.w-n.sight)continue;s.on=1,s.hp0=n.hp,n.say({k:"omen",d:s})}if(s.on===1){if(r.early?.(n,s,e),e<s.t)continue;s.on=2,r.begin?.(n,s),n.say({k:"doom",d:s})}r.run?.(n,s,t,e-s.t,e),e>=s.e&&(s.on=3,r.end?.(n,s),n.passed(s))}for(let s=n.fire.length;s--;){let r=n.fire[s];if(e<r.t+Pf)continue;n.fire.splice(s,1);let a={k:"bang",x:r.x,z:r.z,cool:r.c>1};if(Ef(n,r.x,r.z)){a.dome=!0,n.say(a);continue}r.c>1?(a.hit=0,Af(n,r.x,r.z,.2,.07,!1)):(a.hit=Tf(n,r.x,r.z,.14,.115*r.p,.27*r.p),Af(n,r.x,r.z,.32,.36*r.p,!1)),!a.hit&&n.r()<.7&&n.leave("lava",r.x,r.z),n.say(a)}}function Hp(n,t,e,i,s){if(n.n-t.tapped<6)return;if(s===2){let l=n.D.find(d=>d.on===2&&d.k==="twist"&&!d.gone);if(!l)return;t.tapped=n.n;let o=l.x-vt,c=l.z-dt,h=Math.sqrt(o*o+c*c)+1e-6;l.vx+=o/h*.75,l.vz+=c/h*.75,l.hp-=.055/(1+.35*(n.people-1)),t.score+=6,n.say({k:"push",d:l,p:t.id,x:l.x,z:l.z});return}let r=.42,a=null;for(let l of n.fire){let o=(l.x-e)*(l.x-e)+(l.z-i)*(l.z-i);o<r&&l.c<2&&(r=o,a=l)}a&&(t.tapped=n.n,a.c++,t.score+=8,a.c===2&&n.gain(t,2),n.say({k:"cool",x:a.x,z:a.z,c:a.c,p:t.id,f:a}))}var qn=[{k:"hand",n:"\uBE60\uB978 \uC190",w:"\uC0BD\uC9C8\uC774 18% \uBE68\uB77C\uC838\uC694",r:0,m:3,ic:59},{k:"wide",n:"\uD070 \uC0BD",w:"\uD55C \uBC88\uC5D0 \uBAA8\uB798\uB97C 25% \uB354 \uC62E\uACA8\uC694",r:0,m:2,ic:24},{k:"firm",n:"\uCC30\uC9C4 \uBC18\uC8FD",w:"\uB0B4 \uBCBD\uC774 \uB450 \uBC30 \uBE68\uB9AC \uAD73\uC5B4\uC694",r:0,m:2,ic:2},{k:"moat",n:"\uBAA9\uB9C8\uB978 \uB3C4\uB791",w:"\uB3C4\uB791\uC774 \uBB3C\uC744 \uB450 \uBC30\uB85C \uB9C8\uC154\uC694",r:0,m:2,ic:1,one:1},{k:"purse",n:"\uC870\uAC1C \uC774\uC6C3",w:"\uC800\uC808\uB85C \uBAA8\uC774\uB294 \uC870\uAC1C\uAC00 22% \uBE68\uB77C\uC838\uC694",r:0,m:3,ic:22},{k:"pals",n:"\uB3D9\uBB3C \uB2E8\uACE8",w:"\uB3D9\uBB3C \uCE5C\uAD6C\uAC00 \uC870\uAC1C 2\uAC1C\uC529 \uC2F8\uC838\uC694",r:0,m:2,ic:26},{k:"tools",n:"\uC54C\uB730 \uBAA9\uC218",w:"\uBB3C\uB9C9\uC774\uC640 \uB3C4\uAD6C\uAC00 1\uAC1C\uC529 \uC2F8\uC838\uC694",r:0,m:2,ic:25},{k:"hunt",n:"\uAC8C \uC0AC\uB0E5\uAFBC",w:"\uAC8C\uB97C \uC138\uAC8C \uCE58\uACE0 \uC870\uAC1C\uB97C 1\uAC1C \uB354 \uBC1B\uC544\uC694",r:0,m:2,ic:23},{k:"gems",n:"\uBCF4\uBB3C \uC9C0\uB3C4",w:"\uBCF4\uBB3C\uC774 \uB354 \uBB3B\uD788\uACE0 \uC870\uAC1C\uAC00 2\uAC1C \uB354 \uB098\uC640\uC694",r:0,m:2,ic:18},{k:"mason",n:"\uBBF8\uC7A5\uC774",w:"\uC131\uACFC \uAC74\uBB3C\uC744 80% \uBE68\uB9AC \uACE0\uCCD0\uC694",r:0,m:2,ic:19},{k:"root",n:"\uBFCC\uB9AC \uBAA8\uB798",w:"\uB0B4\uAC00 \uC313\uC740 \uBCBD\uC774 \uBB3C\uC5D0 \uB35C \uAE4E\uC5EC\uC694",r:0,m:2,ic:31},{k:"tidy",n:"\uC90D\uB294 \uC190",w:"\uBC14\uB2F7\uAC00\uC5D0 \uB0A8\uC740 \uC870\uAC1C\uAC00 \uC800\uC808\uB85C \uBAA8\uC5EC\uC694",r:0,m:1,ic:41},{k:"glad",n:"\uB9C9\uC544 \uB0B8 \uAE30\uC068",w:"\uD30C\uB3C4\uB97C \uB9C9\uC73C\uBA74 \uC870\uAC1C\uB97C 2\uAC1C \uB354 \uBC1B\uC544\uC694",r:0,m:2,ic:21},{k:"pad",n:"\uD2BC\uD2BC\uD55C \uBC29\uD328",w:"\uBC1B\uB294 \uD30C\uB3C4 \uACF5\uACA9\uC774 15% \uC57D\uD574\uC838\uC694",r:0,m:2,ic:20,vs:1},{k:"high",n:"\uD558\uB298 \uB192\uC774",w:"\uBCBD\uC744 1.2m\uAE4C\uC9C0 \uC313\uC744 \uC218 \uC788\uC5B4\uC694",r:1,m:1,ic:63},{k:"again",n:"\uB2E4\uC2DC \uC11C\uB294 \uBCBD",w:"\uBB34\uB108\uC9C4 \uB0B4 \uBCBD\uC774 \uC2A4\uC2A4\uB85C \uB2E4\uC2DC \uC11C\uC694",r:1,m:1,ic:0},{k:"heal",n:"\uC228 \uC26C\uB294 \uC131",w:"\uC131\uC774 17\uCD08\uB9C8\uB2E4 1%\uC529 \uB098\uC544\uC694",r:1,m:2,ic:62,one:1},{k:"brave",n:"\uB9C8\uC9C0\uB9C9 \uC6A9\uAE30",w:"\uC131\uC774 30% \uC544\uB798\uAC00 \uB418\uBA74 \uD55C \uBC88 \uD06C\uAC8C \uB418\uC0B4\uC544\uB098\uC694",r:1,m:1,ic:46,one:1},{k:"moon",n:"\uB2EC\uC758 \uD798",w:"\uBC14\uB2F7\uBB3C\uC774 3cm \uB0AE\uC544\uC838\uC694",r:1,m:2,ic:61,one:1},{k:"swift",n:"\uB3D9\uBB3C \uB300\uC7A5",w:"\uB0B4 \uB3D9\uBB3C\uC774 30% \uBE68\uB9AC \uC6C0\uC9C1\uC5EC\uC694",r:1,m:2,ic:10},{k:"bank",n:"\uC870\uAC1C \uC774\uC790",w:"\uD30C\uB3C4\uAC00 \uC9C0\uB098\uBA74 \uAC00\uC9C4 \uC870\uAC1C 6\uAC1C\uB9C8\uB2E4 1\uAC1C\uB97C \uB354 \uBC1B\uC544\uC694",r:1,m:1,ic:22},{k:"calm",n:"\uC7AC\uD574 \uB300\uBE44",w:"\uC7AC\uD574 \uD53C\uD574\uAC00 40% \uC904\uC5B4\uC694",r:1,m:1,ic:45,one:1},{k:"plan",n:"\uBAA8\uB798 \uAC74\uCD95\uAC00",w:"\uBAA8\uB798 \uAC74\uBB3C\uC774 \uC870\uAC1C 2\uAC1C \uC2F8\uACE0 \uB354 \uD2BC\uD2BC\uD574\uC694",r:1,m:1,ic:43},{k:"free",n:"\uB364 \uD558\uB098",w:"\uB124 \uBC88\uC9F8\uB85C \uC0AC\uB294 \uAC83\uB9C8\uB2E4 \uACF5\uC9DC\uC608\uC694",r:1,m:1,ic:57},{k:"power",n:"\uAC70\uC13C \uBC14\uB2E4",w:"\uB0B4\uAC00 \uBCF4\uB0B4\uB294 \uD30C\uB3C4\uAC00 18% \uB192\uC544\uC838\uC694",r:1,m:2,ic:33,vs:1},{k:"thorn",n:"\uAC00\uC2DC \uC131",w:"\uD30C\uB3C4 \uACF5\uACA9\uC744 \uBC1B\uC73C\uBA74 \uC791\uC740 \uD30C\uB3C4\uB97C \uB418\uB3CC\uB824\uC694",r:1,m:1,ic:39,vs:1},{k:"greed",n:"\uC695\uC2EC \uD56D\uC544\uB9AC",w:"\uC870\uAC1C\uAC00 \uB450 \uBC30\uB85C \uBAA8\uC5EC\uC694",bad:"\uBC14\uB2E4\uC758 \uD30C\uB3C4\uAC00 10% \uB192\uC544\uC838\uC694",r:2,m:1,ic:22,one:1},{k:"glass",n:"\uC720\uB9AC \uC131",w:"\uC190\uC774 45% \uBE68\uB77C\uC838\uC694",bad:"\uC131\uC774 25% \uB354 \uC798 \uB179\uC544\uC694",r:2,m:1,ic:60,one:1},{k:"gale",n:"\uD3ED\uD48D \uBD80\uB974\uAE30",w:"\uADC0\uD55C \uD2B9\uC131\uC744 \uBC14\uB85C \uD558\uB098 \uB354 \uACE8\uB77C\uC694",bad:"\uC7AC\uD574\uAC00 \uD55C \uBC88 \uB354 \uC640\uC694",r:2,m:1,ic:51,one:1},{k:"debt",n:"\uBE4C\uB9B0 \uC870\uAC1C",w:"\uC870\uAC1C 20\uAC1C\uB97C \uBC14\uB85C \uBC1B\uC544\uC694",bad:"80\uCD08 \uB3D9\uC548 \uC870\uAC1C\uAC00 \uC800\uC808\uB85C \uC548 \uBAA8\uC5EC\uC694",r:2,m:2,ic:22},{k:"feast",n:"\uAC8C \uC794\uCE58",w:"\uAC8C\uB9C8\uB2E4 \uC870\uAC1C\uB97C 2\uAC1C \uB354 \uBC1B\uC544\uC694",bad:"\uAC8C\uAC00 60% \uB354 \uC640\uC694",r:2,m:1,ic:35,one:1}],J3=Object.fromEntries(qn.map((n,t)=>[n.k,t])),Bo=[["\uD754\uD55C \uD2B9\uC131","#3aa9dc"],["\uADC0\uD55C \uD2B9\uC131","#f0a020"],["\uB300\uAC00\uAC00 \uC788\uB294 \uD2B9\uC131","#b4489a"]],dh=n=>36+14*n,zf=n=>2+(n.re??0),C2=(n,t,e)=>(t.has[e.k]??0)<e.m&&!(e.vs&&!n.vs)&&!(e.one&&n.people>1&&n.p.some(i=>i!==t&&(i.has[e.k]??0)>0))&&!(e.k==="gale"&&n.t>n.W[8].t);function Df(n,t){let e=n.r,i=qn.map((r,a)=>({c:r,i:a})).filter(r=>C2(n,t,r.c)),s=[];for(let r=0;r<3&&i.length;r++){let a=e(),l=t.fine?1:a<.62?0:a<.88?1:2,o=i.filter(h=>h.c.r===l);o.length||(o=i);let c=o[Math.floor(e()*o.length)];s.push(c.i),i.splice(i.indexOf(c),1)}t.offer=s}function Vp(n,t,e){if(!t.on||n.done||!(e>0))return;t.xp+=e*(1+.22*n.town("school"));let i=0;for(;t.xp>=dh(t.lv);)t.xp-=dh(t.lv),t.lv++,t.due++,i++;i&&(t.offer||(t.re=0,Df(n,t)),n.say({k:"level",p:t.id,lv:t.lv}))}function Gp(n,t,e){if(!t.offer||n.done)return;if(e===3){let r=zf(t);if(t.shells<r)return;t.shells-=r,t.re=(t.re??0)+1,Df(n,t),n.say({k:"fresh",p:t.id});return}let i=t.offer[e],s=qn[i];if(s){if(t.has[s.k]=(t.has[s.k]??0)+1,t.took.push(i),t.offer=null,t.fine=0,t.due--,t.re=0,t.score+=20,s.k==="debt")n.pay(t,20),t.owe=80*.7;else if(s.k==="gems")for(let r=0;r<3;r++)n.gem();else s.k==="gale"&&(n.call(),t.due++,t.fine=1);n.traits(),n.say({k:"trait",p:t.id,i}),t.due>0&&Df(n,t)}}var za=[[0,1.9],[.8227,1.425],[-.8227,1.425],[1.6454,.95],[-1.6454,.95],[1.6454,0],[-1.6454,0],[1.6454,-.95],[-1.6454,-.95],[.8227,-1.425],[-.8227,-1.425],[0,-1.9]],P2=za.map(([n,t],e)=>za.map((i,s)=>s!==e&&(i[0]-n)*(i[0]-n)+(i[1]-t)*(i[1]-t)<1?s:-1).filter(i=>i>=0)),Wp=.475,Hn=9,Ye=[{k:"market",n:"\uC870\uAC1C \uC2DC\uC7A5",w:"14\uCD08\uB9C8\uB2E4 \uC870\uAC1C\uB97C \uBC8C\uC5B4 \uC640\uC694",c:6,H:.54,r:.32,hard:.9},{k:"forge",n:"\uBAA8\uB798 \uACF5\uBC29",w:"\uC190\uC774 \uBE68\uB77C\uC9C0\uACE0 \uBB3C\uB9C9\uC774\xB7\uB3C4\uAD6C\uAC00 \uC2F8\uC838\uC694",c:7,H:.64,r:.31,hard:1},{k:"school",n:"\uBAA8\uB798 \uB3C4\uC11C\uAD00",w:"\uACBD\uD5D8\uCE58\uB97C \uB354 \uB9CE\uC774 \uC5BB\uC5B4\uC694",c:7,H:.68,r:.32,hard:1},{k:"light",n:"\uBAA8\uB798 \uB4F1\uB300",w:"\uC7AC\uD574\uB97C \uC77C\uCC0D \uC54C\uB9AC\uACE0 \uBCBC\uB77D\uC744 \uB300\uC2E0 \uB9DE\uC544\uC694",c:6,H:1.2,r:.25,hard:1.1},{k:"camp",n:"\uC18C\uB77C\uAC8C \uBCD1\uC601",w:"\uC18C\uB77C\uAC8C \uBCD1\uC0AC\uAC00 \uB098\uC640 \uAC8C\uB97C \uCAD3\uC544\uC694",c:8,H:.59,r:.33,hard:1.2},{k:"shrine",n:"\uC9C4\uC8FC \uC2E0\uC804",w:"\uC131\uC774 \uC870\uAE08\uC529 \uB0AB\uACE0 \uC7AC\uD574 \uD53C\uD574\uAC00 \uC904\uC5B4\uC694",c:8,H:.71,r:.32,hard:1.1},{k:"port",n:"\uBAA8\uB798 \uD56D\uAD6C",w:"\uD30C\uB3C4\uAC00 \uC9C0\uB098\uBA74 \uC870\uAC1C\uB97C \uC2E4\uC5B4 \uC640\uC694",c:7,H:.5,r:.33,hard:1.3,sea:!0},{k:"wonder",n:"\uD558\uB298 \uD0D1",w:"\uB2E4\uB978 \uBAA8\uB798 \uAC74\uBB3C\uC774 \uBAA8\uB450 \uC808\uBC18 \uB354 \uC138\uC838\uC694",c:16,H:1.6,r:.35,hard:1.5,late:2,max:1}],qp=Object.fromEntries(Ye.map((n,t)=>[n.k,t])),ka=["\uBAA8\uB798 \uB9C8\uC744","\uBAA8\uB798 \uB3C4\uC2DC","\uBAA8\uB798 \uC655\uAD6D","\uBAA8\uB798 \uC81C\uAD6D"],I2=[0,2,5,8],Xp=n=>za.map(([t,e],i)=>({k:"house",x:t,z:e,r:.27,H:.5,w:0,hard:1,plot:i,i:n+i,b:-1,lv:0,p:0,acc:0})),$p={houses(){return this.parts.filter(n=>n.plot!==void 0&&n.hp>0)},rent(n,t,e){let i=Ye[t],s=e?Math.ceil(i.c*(.55+.45*e.lv)):i.c+this.houses().length;return Math.max(2,s-(n.has.plan?2:0))},site(n,t){let e=this.parts[Hn+t],i=Ye[n];return!e||!i?!1:e.hp>0?e.b===n&&e.lv<3:!(i.sea&&t<7)&&!(i.late>this.era)&&!(i.max&&this.houses().filter(s=>s.b===n).length>=i.max)},near(n){let t=0;for(let e of P2[n])this.parts[Hn+e].hp>0&&t++;return t},yield_(n){return n.lv*(1+.25*this.near(n.plot))*(n.b!==7&&this.wonder?1.5:1)},town(n){return this.tw[n]??0},count(){let n=this.houses();this.wonder=n.some(t=>t.b===7),this.tw={};for(let t of n)this.tw[Ye[t.b].k]=(this.tw[Ye[t.b].k]??0)+this.yield_(t)},found(n,t,e){let i=Ye[t],s=this.parts[Hn+e];if(this.done||!this.site(t,e))return;let r=this.s,a=s.hp>0?s:null,l=this.rent(n,t,a),o=vt+s.x,c=dt+s.z;if(n.shells<l)return;if(n.shells-=l,n.score+=14*l,this.gain(n,l),a){s.lv++,s.H=i.H*(1+.1*(s.lv-1)),s.hp=Math.min(1,s.hp+.5),s.n2=this.n,this.count(),this.redo(),this.say({k:"raise",q:s,p:n.id});return}for(let p of this.items)if(!p.gone&&!Le[p.i].free&&(p.x-o)*(p.x-o)+(p.z-c)*(p.z-c)<(i.r+Le[p.i].r*.5)*(i.r+Le[p.i].r*.5)){p.gone=-9999;let v=this.p[p.p];v&&Le[p.i].tab>0&&(v.shells=Math.min(60,v.shells+Le[p.i].c))}this.items=this.items.filter(p=>p.gone!==-9999),this.blocks=this.blocks.filter(p=>(p.x-o)*(p.x-o)+(p.z-c)*(p.z-c)>.13),this.gaps=this.gaps.filter(p=>(p.x-o)*(p.x-o)+(p.z-c)*(p.z-c)>.16);for(let p of this.crabs)p.k!==2&&(p.x-o)*(p.x-o)+(p.z-c)*(p.z-c)<.13&&this.beat(p,9,n);let h=0,d=0;xs(o,c,i.r+.05,p=>{h+=r.b0[p],d++}),h=h/d+.035,s.in=[],s.ring=[],xs(o,c,i.r+.42,(p,v)=>{v*=i.r+.42,v<i.r+.02?s.in.push(p):v<i.r+.085&&s.ring.push(p);let x=v<i.r+.07?1:Me((i.r+.42-v)/.35,0,1),f=h-.02-.75*Math.max(0,v-i.r-.06);v<i.r+.02?(r.b[p]=h,r.h[p]=0,r.k[p]=.85,r.m[p]=.4,r.r[p]=.2):r.b[p]<f&&(r.b[p]+=(f-r.b[p])*x,r.r[p]=.8)}),s.b=t,s.lv=1,s.hp=1,s.r=i.r,s.H=i.H,s.hard=i.hard*(n.has.plan?1.5:1),s.base=h,s.wet=-9,s.p=n.id,s.n=this.n,s.n2=0,s.acc=0,s.pinch=0,s.hurt=0,s.fell=0,this.count(),this.held=!0,this.slow(),this.redo(),this.say({k:"house",q:s,p:n.id});let u=this.houses().length;for(;this.era<3&&u>=I2[this.era+1];){this.era++;for(let p of this.parts)p.w&&p.hp>0&&(p.hp=Math.min(1,p.hp+.12));for(let p of this.p)p.on&&(this.pay(p,3),this.gain(p,8));this.redo(),this.say({k:"era",e:this.era,p:n.id})}},live(n){if(this.done)return;let t=0;for(let e of this.parts){if(e.plot===void 0||!(e.hp>0))continue;let i=this.yield_(e),s=this.p[e.p]?.on?this.p[e.p]:this.p.find(r=>r.on);s&&(e.b===0?(e.acc+=n/10*i,e.acc>=1&&(e.acc-=1,this.pay(s,1),e.n1=this.n,this.say({k:"earn",q:e,p:s.id,v:1}))):e.b===5?t+=i:e.b===4&&(e.acc+=n,e.acc>4&&(e.acc=0,this.men.filter(r=>r.h===e.plot).length<e.lv+(i>e.lv*1.4?1:0)&&this.men.push({id:this.no++,h:e.plot,x:vt+e.x+(e.x>0?-.1:.1),z:dt+e.z-.36,st:0,t:0,c:0,d:-1,cd:0,p:s.id}))))}if(t=t/14*.01*1.4+this.any("heal")/12*.01,t>0)for(let e of this.parts)e.w&&e.hp>0&&e.hp<1&&(e.hp=Math.min(1,e.hp+t*n));this.march(n)},march(n){let t=this.s;for(let e=this.men.length;e--;){let i=this.men[e],s=this.parts[Hn+i.h];if(!(s.hp>0)||s.b!==4){this.men.splice(e,1);continue}i.t+=n,i.cd-=n;let r=vt+s.x,a=dt+s.z,l=6.5,o=null;for(let m of this.crabs){if(m.st>2)continue;let _=(m.x-r)*(m.x-r)+(m.z-a)*(m.z-a),y=_+.4*((m.x-i.x)*(m.x-i.x)+(m.z-i.z)*(m.z-i.z));_<6.8&&y<l&&(l=y,o=m)}let c=this.men.indexOf(i)%3,h=o?o.x:r+(c-1)*.3,d=o?o.z:a-.42,u=h-i.x,p=d-i.z,v=Math.sqrt(u*u+p*p)+1e-6,x=o?.17+(o.k===2?.16:0):.05,f=t.h[this.at(i.x,i.z)];if(v>x){let m=(o?.66:.4)*n*(f>.05?.5:1),_=i.x+u/v*m,y=i.z+p/v*m,S=this.parts.find(E=>E.hp>0&&ni(E,_-vt,y-dt)<.06);if(S){let E=i.x-vt-S.x,M=i.z-dt-S.z,g=Math.sqrt(E*E+M*M)+1e-6,b=E*p-M*u>0?1:-1;i.x+=(E*.35-M*b)/g*m,i.z+=(M*.35+E*b)/g*m}else i.x=_,i.z=y;i.c=u/v,i.d=p/v,i.st=1}else i.st=o?2:0,o&&(i.c=u/v,i.d=p/v,i.cd<=0&&(i.cd=.85,i.n1=this.n,this.beat(o,1+(s.lv>2?1:0),this.p[i.p]?.on?this.p[i.p]:null),this.say({k:"stab",x:o.x,z:o.z,m:i})));f>.1&&(i.x=Me(i.x+.3*n*t.u[this.at(i.x,i.z)],-4.2,4.2),i.z=Me(i.z+.3*n*t.v[this.at(i.x,i.z)],-2.6,3.7))}}};var L2=1.3,ns=1,Ff=.9,Yp=.55,Nf=8;var D2=.25,mh=5,Le=[{k:"stone",tab:1,c:3,n:"\uB3CC",w:"\uBB3C\uC0B4\uC744 \uB9C9\uACE0 \uBCBD\uC744 \uC9C0\uCF1C\uC694",r:.24,up:1},{k:"tetra",tab:1,c:5,n:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC",w:"\uD30C\uB3C4\uB97C \uBD80\uC234\uC11C \uD798\uC744 \uBE7C\uC694",r:.28,up:1},{k:"fence",tab:1,c:4,n:"\uB098\uBB34\uD310",w:"\uD070 \uD30C\uB3C4\uB97C \uB9C9\uC544\uC694. \uC624\uB798 \uB9DE\uC73C\uBA74 \uBD80\uB7EC\uC838\uC694",r:.1,up:1},{k:"tower",tab:1,c:3,n:"\uBAA8\uB798\uD0D1",w:"\uC591\uB3D9\uC774\uB85C \uCC0D\uC740 \uB2E8\uB2E8\uD55C \uD0D1\uC774\uC5D0\uC694",r:.26},{k:"coral",tab:1,c:4,n:"\uC0B0\uD638",w:"\uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC790\uB77C\uC11C \uD30C\uB3C4\uB97C \uC57D\uD558\uAC8C \uD574\uC694",r:.3,up:1},{k:"sponge",tab:1,c:4,n:"\uC2A4\uD380\uC9C0",w:"\uACE0\uC778 \uBB3C\uC744 \uCB49\uCB49 \uBE68\uC544\uB4E4\uC5EC\uC694",r:.26,up:1},{k:"duck",tab:1,c:6,n:"\uC624\uB9AC \uD29C\uBE0C",w:"\uBB3C\uC774 \uCC28\uBA74 \uAC19\uC774 \uB5A0\uC62C\uB77C \uB9C9\uC544\uC694",r:.2,up:1},{k:"penguin",tab:2,c:9,n:"\uD3AD\uADC4",w:"\uBC00\uB824\uC628 \uBB3C\uC744 \uC5BC\uB824 \uC5BC\uC74C\uBCBD\uC744 \uB9CC\uB4E4\uC5B4\uC694",r:.24,up:1},{k:"whale",tab:2,c:12,n:"\uC544\uAE30 \uACE0\uB798",w:"\uBC14\uB2E4\uC5D0 \uB450\uBA74 \uD30C\uB3C4\uB97C \uC0BC\uCF30\uB2E4 \uBFDC\uC5B4\uC694",r:.55,up:1,sea:!0},{k:"turtle",tab:2,c:8,n:"\uAC70\uBD81\uC774",w:"\uB3CC\uC544\uB2E4\uB2C8\uBA70 \uB0AE\uC544\uC9C4 \uBCBD\uC744 \uACE0\uCCD0\uC694",r:.3,up:1},{k:"squid",tab:2,c:9,n:"\uBB38\uC5B4",w:"\uB2E4\uB9AC\uB85C \uAC8C\uB97C \uBD99\uC7A1\uC544 \uB358\uC838\uC694",r:.34,up:1},{k:"gull",tab:2,c:8,n:"\uAC08\uB9E4\uAE30",w:"\uD558\uB298\uC5D0\uC11C \uAC8C\uB97C \uB09A\uC544\uCC44\uC694",r:0,free:!0},{k:"pit",tab:3,c:3,n:"\uAD6C\uB369\uC774",w:"\uB9DB\uC788\uB294 \uB0C4\uC0C8\uB85C \uAC8C\uB97C \uBD88\uB7EC \uC3D9 \uBE60\uB728\uB824\uC694",r:.26,up:1},{k:"clam",tab:3,c:6,n:"\uBB3C\uCD1D\uC870\uAC1C",w:"\uB2E4\uAC00\uC624\uB294 \uAC8C\uC5D0\uAC8C \uBB3C\uC744 \uC3F4\uC694",r:.24,up:1},{k:"lamp",tab:3,c:3,n:"\uB4F1\uBD88",w:"\uBC24\uC744 \uBC1D\uD788\uACE0 \uAC8C\uB97C \uB290\uB9AC\uAC8C \uD574\uC694",r:.16,up:1},{k:"pearl",tab:3,c:6,n:"\uC9C4\uC8FC\uC870\uAC1C",w:"9\uCD08\uB9C8\uB2E4 \uC870\uAC1C\uB97C \uB9CC\uB4E4\uC5B4\uC694",r:.24,up:1},{k:"mend",tab:4,c:5,n:"\uC131 \uACE0\uCE58\uAE30",w:"\uC131 \uC804\uCCB4\uB97C \uC870\uAE08\uC529 \uACE0\uCCD0\uC694",r:0,free:!0},{k:"bubble",tab:4,c:8,n:"\uBE44\uB217\uBC29\uC6B8",w:"13\uCD08 \uB3D9\uC548 \uC131\uC744 \uBB3C\uC5D0\uC11C \uC9C0\uCF1C\uC694",r:0,free:!0},{k:"ebb",tab:4,c:10,n:"\uC370\uBB3C",w:"25\uCD08 \uB3D9\uC548 \uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694",r:0,free:!0},{k:"net",tab:0,c:4,n:"\uD574\uCD08 \uADF8\uBB3C",w:"\uBAA8\uB798\uB97C \uAF49 \uBD99\uC7A1\uC544 \uC4F8\uB824 \uAC00\uC9C0 \uC54A\uAC8C \uD574\uC694",r:.3,up:1},{k:"reed",tab:0,c:3,n:"\uAC2F\uD480",w:"\uBFCC\uB9AC\uB85C \uBAA8\uB798\uB97C \uBD99\uC7A1\uACE0 \uC870\uAE08\uC529 \uB2E4\uC2DC \uC313\uC544\uC694",r:.18,up:1},{k:"sun",tab:4,c:7,n:"\uD587\uC0B4",w:"\uBAA8\uB4E0 \uBCBD\uC744 \uD55C \uBC88\uC5D0 \uB2E8\uB2E8\uD558\uAC8C \uAD73\uD600\uC694",r:0,free:!0},{k:"surf",tab:5,c:7,n:"\uD070 \uD30C\uB3C4",w:"\uC0C1\uB300 \uC131\uC5D0 \uD070 \uD30C\uB3C4\uB97C \uBCF4\uB0B4\uC694",r:0,free:!0},{k:"trio",tab:5,c:7,n:"\uC5F0\uC18D \uD30C\uB3C4",w:"\uD30C\uB3C4 \uC138 \uAC1C\uB97C \uC787\uB2EC\uC544 \uBCF4\uB0B4\uC694",r:0,free:!0},{k:"gang",tab:5,c:5,n:"\uAC8C \uB5BC",w:"\uAC8C \uB124 \uB9C8\uB9AC\uAC00 \uC0C1\uB300 \uC131\uC73C\uB85C \uBAB0\uB824\uAC00\uC694",r:0,free:!0},{k:"rain",tab:5,c:6,n:"\uC18C\uB098\uAE30",w:"\uBE44\uB97C \uB0B4\uB824\uC11C \uC0C1\uB300 \uBCBD\uC744 \uBB34\uB974\uAC8C \uD574\uC694",r:0,free:!0},{k:"ink",tab:5,c:4,n:"\uBA39\uBB3C",w:"\uC0C1\uB300 \uD654\uBA74\uC5D0 \uBA39\uBB3C\uC744 \uBFCC\uB824\uC694",r:0,free:!0},{k:"thief",tab:5,c:4,n:"\uAC08\uB9E4\uAE30 \uB3C4\uB451",w:"\uC0C1\uB300 \uC870\uAC1C\uB97C \uD6D4\uCCD0\uC11C \uAC00\uC838\uC640\uC694",r:0,free:!0},{k:"mirror",tab:5,c:5,n:"\uAC70\uC6B8\uC870\uAC1C",w:"\uB2E4\uC74C\uC5D0 \uC624\uB294 \uACF5\uACA9\uC744 \uADF8\uB300\uB85C \uB3CC\uB824\uC918\uC694",r:0,free:!0},{k:"glass",tab:-1,c:0,n:"\uC720\uB9AC \uAE30\uB465",w:"",r:.12},{k:"lava",tab:-1,c:0,n:"\uAC80\uC740 \uBC14\uC704",w:"",r:.2}],Zp=n=>{let t=0;for(let e=0;e+1<n.length;e++)t+=Math.sqrt((n[e+1][0]-n[e][0])*(n[e+1][0]-n[e][0])+(n[e+1][1]-n[e][1])*(n[e+1][1]-n[e][1]));return t},Hr=n=>Math.max(1,Math.ceil(Zp(n)/.5-.12)),$s=n=>.5+.15*n,z2=n=>Math.ceil(Le[n.i].c*(.7+.4*n.lv)),Kp={small:"\uBCBD\uC744 \uC774\uC5B4 \uB450\uBA74 \uCDA9\uBD84\uD574\uC694",plain:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC\uC640 \uC0B0\uD638\uAC00 \uC88B\uC544\uC694",twin:"\uD3AD\uADC4\uC774 \uC88B\uC544\uC694",left:"\uC624\uB978\uCABD\uC744 \uB192\uAC8C \uC313\uC544\uC694",right:"\uC67C\uCABD\uC744 \uB192\uAC8C \uC313\uC544\uC694",swell:"\uC2A4\uD380\uC9C0\uC640 \uACE0\uB798\uAC00 \uC88B\uC544\uC694",three:"\uD3AD\uADC4\uACFC \uC624\uB9AC \uD29C\uBE0C\uAC00 \uC88B\uC544\uC694",cross:"\uC591\uC606\uC744 \uB192\uAC8C \uC313\uC544\uC694",king:"\uACE0\uB798\uC640 \uBE44\uB217\uBC29\uC6B8\uC774 \uC88B\uC544\uC694",more:"\uBC14\uB2E4\uAC00 \uC810\uC810 \uB192\uC544\uC838\uC694"},Gi=Object.fromEntries(Le.map((n,t)=>[n.k,t])),k2=(n,t,e)=>{let i=t<-1.5?-.02+(t+1.5)*.062:t<1.4?-.02+(t+1.5)*.074:t<2.6?.1946+(t-1.4)*.052:.257+(t-2.6)*.125,s=Me((t+3)/3,0,1);return i+=(Ia(n*.42+9,t*.2,e)-.5)*.05*s+(Ia(n*1.1,t*.8,e+1)-.5)*.022*s+(Ia(n*.5,t*.5,e+3)-.5)*.05*(1-s),i},Vr=[{k:"keep",x:0,z:.02,r:.4,H:1.45,w:.3,hard:1.9},{k:"tower",x:-.82,z:-.7,r:.25,H:.98,w:.11,hard:1.1},{k:"tower",x:.82,z:-.7,r:.25,H:.98,w:.11,hard:1.1},{k:"tower",x:-.82,z:.72,r:.25,H:.98,w:.1,hard:1.1},{k:"tower",x:.82,z:.72,r:.25,H:.98,w:.1,hard:1.1},{k:"gate",x:0,z:-.72,x1:-.6,x2:.6,t:.22,H:.64,w:.08,hard:.95},{k:"wall",x:-.82,z:.01,z1:-.48,z2:.5,t:.2,H:.56,w:.06,hard:.85},{k:"wall",x:.82,z:.01,z1:-.48,z2:.5,t:.2,H:.56,w:.06,hard:.85},{k:"wall",x:0,z:.7,x1:-.6,x2:.6,t:.2,H:.56,w:.08,hard:.85}],ni=(n,t,e)=>{if(n.r)return Math.sqrt((t-n.x)*(t-n.x)+(e-n.z)*(e-n.z))-n.r;let i=n.x1!==void 0?Math.max(n.x1-t,t-n.x2):Math.abs(t-n.x)-n.t/2,s=n.z1!==void 0?Math.max(n.z1-e,e-n.z2):Math.abs(e-n.z)-n.t/2,r=Math.max(i,0),a=Math.max(s,0);return r||a?Math.sqrt(r*r+a*a):Math.max(i,s)},kf=n=>(n=1+n*n,1/(n*n)),Uf={small:"\uC794\uC794\uD55C \uD30C\uB3C4",plain:"\uBCF4\uD1B5 \uD30C\uB3C4",twin:"\uC5F0\uB2EC\uC544 \uB450 \uBC88",left:"\uC624\uB978\uCABD\uC5D0\uC11C",right:"\uC67C\uCABD\uC5D0\uC11C",swell:"\uAE38\uACE0 \uD070 \uB108\uC6B8",three:"\uC5F0\uB2EC\uC544 \uC138 \uBC88",cross:"\uC591\uCABD\uC5D0\uC11C",king:"\uC655\uD30C\uB3C4",more:"\uC5F0\uC7A5\uC804 \uD30C\uB3C4"};async function Jp(n){let t=typeof n=="string"?await(await fetch(n)).arrayBuffer():n,e=await WebAssembly.compile(t);return()=>{let i=new WebAssembly.Instance(e).exports,s=i.memory.buffer,r=a=>new Float32Array(s,i.field(a),28324);return{x:i,b0:r(0),b:r(1),o:r(2),h:r(3),u:r(4),v:r(5),s:r(6),m:r(7),k:r(8),r:r(9),f:r(10),hit:r(11),sp:r(12),Z:r(13),e:r(14),P:r(15),Q:r(16),dr:r(17),ar:r(18),in:new Float32Array(s,i.shore(),146),half:new Uint16Array(s,i.halves(),27648*8)}}}var F2=[0,1,-1,146,-146],ph=["b0","b","o","h","u","v","s","m","k","r","f","hit","sp","P","Q","dr","ar"],N2=["D","fire","rain","men","era","saved","lows","peb","gaps","grown","n","tide","wave","items","shells","crabs","blocks","gems","no","hp","done","won","fell","high","end","spawn","ebb","dome"],Xs=[{hp:2,v:.46,up:.11,dig:.005,pay:1,s:1},{hp:5,v:.3,up:.09,dig:.007,pay:2,s:1.12},{hp:26,v:.25,up:.24,dig:.02,pay:8,s:2.7}],U2=[.52,.55,1,.85],O2=.5,qs=1.56,Br=3,B2=45,H2=3.4,is=class{constructor({sea:t,seed:e=1,humans:i=1,bots:s=0,me:r=0,level:a=1,vs:l=!1}){let o=this.s=t(),c=this.r=Pa(e);this.rs=c.at,Object.assign(this,{seed:e,humans:i,me:r,level:a,n:0,upTo:1/0,events:[],q:[],done:!1,won:!1,quiet:!1,tide:-.04,wave:-1,items:[],shells:[],crabs:[],blocks:[],gems:[],peb:[],gaps:[],spawn:[],ebb:0,dome:0,no:0,hp:1,vs:l,ver:0,rain:0,D:[],fire:[],men:[],era:0,saved:0,lows:0,up:1,tough:1,tw:{},wonder:!1,shake:0,wind:0,mirror:0,thief:null,foeT:0,people:l?1:i+s}),o.x.set(0,.94+.06*a);let h=e%9973;for(let d=0;d<194;d++)for(let u=0;u<146;u++){let p=-4.5+(u-.5)*.0625,v=-8+(d-.5)*.0625,x=d*146+u,f=k2(p,v,h),m=Math.sqrt((p-vt)*(p-vt)+(v-dt)*(v-dt)*1.1),_=ti(Me((1.75-m)/.55,0,1));f+=.1*_,o.b0[x]=o.b[x]=f,o.o[x]=-9,o.h[x]=Math.max(0,this.tide-f);let y=ti(Me((f-.02)/.16,0,1));o.k[x]=.86-.24*y,o.m[x]=1-.9*ti(Me((f+.02)/.17,0,1)),o.r[x]=.08+.8*y}this.parts=Vr.map((d,u)=>({...d,i:u,hp:1,base:0,ring:[],in:[],wet:-9,hurt:0}));for(let d of this.parts){let u=[];for(let v=1;v<=192;v++)for(let x=1;x<=144;x++){let f=-4.5+(x-.5)*.0625-vt,m=-8+(v-.5)*.0625-dt;if(Math.abs(f)>1.4||Math.abs(m)>1.4)continue;let _=ni(d,f,m);_<.02?d.in.push(v*146+x):_<.085&&u.push(v*146+x)}let p=0;for(let v of d.in)p+=o.b[v];d.base=p/d.in.length,d.ring=u}for(let d of this.parts)d.ring=d.ring.filter(u=>!this.parts.some(p=>p!==d&&p.in.includes(u)));this.parts.push(...Xp(Hn).map(d=>({...d,hp:0,base:0,ring:[],in:[],wet:-9,hurt:0}))),this.stand(),this.p=Array.from({length:Nf},(d,u)=>({id:u,on:l?u===r:u<i+s,human:u<i,x:vt+(u%4-1.5)*.9,z:dt-1.9-.5*(u>>2),t:0,act:!1,jobs:[],cur:null,shells:7,pay:0,found:0,score:0,built:0,crabs:0,busy:0,tapped:-99,xp:0,lv:1,due:0,offer:null,has:{},took:[],re:0,fine:0,owe:0,buys:0,ai:null})),this.plan(),Fp(this),this.lay();for(let d=0;d<6;d++)this.gem()}say(t){this.quiet||this.events.push(t)}get t(){return this.n*On}at(t,e){return Oe(t,e)}plan(){let t=this.r,e=["small","plain","twin",t()<.5?"left":"right","swell","plain",t()<.5?"left":"right","three","cross","king"],i=[.14,.175,.16,.205,.19,.24,.245,.2,.24,.32],s=(1+.05*(this.people-1))*(.92+.08*this.level)*(this.vs?1.14:1),r=[1,2,2,3,4,4,5,6,6,5],a=1+.3*(this.people-1);this.f=s;let l=22;if(this.W=e.map((o,c)=>{let h={k:o,H:i[c]*s*(1+.014*c),t:l,w:o==="swell"?1.7:o==="king"?1.45:.8+.04*c,a:o==="left"?1:o==="right"?-1:0,s:t()*1e3|0,crabs:Math.round(r[c]*a*(.95+.15*this.level))};return h.hit=l+5.2,l+=(o==="three"?28:o==="twin"||o==="swell"?26.5:25)-.2*c+(Rf.includes(c)?this.vs?Cf-6:Cf:0),h}),this.end=this.W[9].hit+15,this.vs)for(let o=0;o<10;o++){let c=this.W[9].t+17+11.5*o;this.W.push({k:"more",H:(.27+.028*o)*s,t:c,w:1.15,a:0,s:t()*1e3|0,crabs:2,hit:c+5.2}),this.end=c+20}this.high=.085+.01*(this.people-1)+.018*(this.level-1)+(this.vs?.02:0),this.W.forEach((o,c)=>{for(let h=0;h<o.crabs;h++)this.spawn.push({t:o.hit+1.8+14*(h+t())/o.crabs,k:c>=4&&t()<.18+.03*c?1:0,a:o.a,r:t()})}),this.spawn.push({t:this.W[9].t-14,k:2,a:0,r:.5}),this.spawn.sort((o,c)=>o.t-c.t)}lay(){let t=this.W;this.K=t.flatMap(e=>{let i=[];return e.k==="twin"?i.push([e.t,1],[e.t+3.1,1.08]):e.k==="three"?i.push([e.t,.95],[e.t+2.9,1],[e.t+5.8,1.12]):i.push([e.t,1]),i.map(([s,r])=>({t:s,H:e.H*r,w:e.w,a:e.a,s:e.s,k:e.k}))}).concat(this.D.flatMap(e=>If(this,e)))}sea(t){let e=this.s,i=e.in,s=t+3;for(let o=0;o<146;o++){let c=-4.5+(o-.5)*.0625,h=s*.2+c*.03,d=s*.31+.3-c*.045,u=p=>(p-=Math.floor(p),p=p<.5?p*2:2-p*2,ti(p)*2-1);i[o]=u(h)*.017+u(d)*.01}let r=(this.most??=new Float64Array(146)).fill(0),a=(this.sums??=new Float64Array(146)).fill(0);for(let o of this.K){if(t<o.t-7||t>o.t+9)continue;let c=o.k==="foe"?ti(Me((t-o.t+3.2)/1.4,0,1)):1,h=o._n??=Float64Array.from({length:146},(u,p)=>Ia((-4.5+(p-.5)*.0625)*.45+50,o.s*.37,o.s)),d=o._l??=Float64Array.from(h,(u,p)=>(u-.5)*1.15+(Ia((-4.5+(p-.5)*.0625)*1.25+20,o.s*.73+3,o.s+7)-.5)*.55);for(let u=0;u<146;u++){let p=-4.5+(u-.5)*.0625,v=h[u],x=.8+.4*v,f=d[u],m;o.k==="cross"?m=.8*(kf((t-o.t-(p+4.5)*.24-f)/o.w)+kf((t-o.t-(4.5-p)*.24-f)/o.w)):m=kf((t-o.t-(o.a*p+0)*.27-f)/o.w)*(o.a?1.1-.055*o.a*p:1);let _=o.H*x*m*c*(o.k==="foe"?1:this.up);a[u]+=_,_>r[u]&&(r[u]=_)}}let l=1-.6*Lf(this,t);for(let o=0;o<146;o++)i[o]=i[o]*l+(r[o]+(a[o]-r[o])*O2)*(l+(1-l)*Me((r[o]-.1)*8,0,1));if(this.ebb>0){let o=1-.45*ti(Me(Math.min(this.ebb,18-this.ebb)/2.5,0,1));for(let c=0;c<146;c++)i[c]*=o}}stand(){let t=this.s.o;for(let e of this.parts)if(e.hp>0){let i=e.base+e.H*(.3+.7*e.hp);for(let s of e.in)t[s]=Math.max(t[s],i)}}step(){if(this.n>=this.upTo)return!1;for(;this.q.length&&this.q[0].n<=this.n;)this.act(this.q.shift());let t=this.s,e=this.n++,i=this.t;if(this.done&&!this.won&&i>this.fell+14)return!0;if(e%3===0){let s=i/this.W[9].t,r=this.vs&&s>1?1+(s-1)*5:Me(s,0,1),a=this.won?Me((i-this.end)/12,0,1):0;this.ebb>0&&(this.ebb=Math.max(0,this.ebb-3*On)),this.tide=-.04+(this.high+.04)*r-a*.2-.13*ti(Me(Math.min(this.ebb,18-this.ebb)/3.5,0,1))-.21*Lf(this,i)-this.lows,t.x.setTide(this.tide),this.sea(i)}if(t.x.water(On),e%3===0){let s=3*On;Bp(this,s,i),t.x.sand(s);for(let r of this.p)r.on&&this.work(r,s);for(e%9===0&&this.harm(9*On),this.life(s,i),this.crawl(s,i),this.guard(s,i),this.stem(s,i),this.shower(s),this.live(s),this.vs&&this.evil(s);this.wave+1<this.W.length&&i>this.W[this.wave+1].t-1.2;)this.wave++,this.say({k:"wave",i:this.wave,w:this.W[this.wave]});if(!this.done&&i>this.end){this.done=this.won=!0;for(let r of this.crabs)r.st<3&&this.beat(r,99,null);this.say({k:"over",won:!0})}}return!0}act(t){let e=this.p[t.p];if(!e||t.k!=="gone"&&!Number.isFinite(t.x+t.z))return;let i=Me(t.x/100,-4.5+.2,-4.5+8.8),s=Me(t.z/100,-5,3.9);if(t.k==="l"){if(t.f===0)e.cur={t:t.t,L:[[i,s]],s:0,i:0,on:!1,id:this.no++};else if(e.cur){let r=e.cur.L.at(-1);if((i-r[0])*(i-r[0])+(s-r[1])*(s-r[1])>9e-4&&e.cur.L.length<40&&e.cur.L.push([i,s]),t.f===2){let l=e.cur;if(e.cur=null,l.t===3){if(l.c=Hr(l.L),l.c>e.shells){this.say({k:"poor",p:e.id});return}e.shells-=l.c,e.score+=12*l.c}e.jobs.length>3&&this.back(e,e.jobs.pop()),e.jobs.push(l)}}}else if(t.k==="h")this.tap(e,i,s,t.i);else if(t.k==="g"){let r=this.p[t.i];r?.on&&r!==e&&e.shells>=Br&&!this.done&&(e.shells-=Br,r.shells=Math.min(60,r.shells+Br),e.score+=10,this.say({k:"gave",p:e.id,to:r.id,v:Br}))}else if(t.k==="i")this.place(e,t.i,i,s,t.a|0);else if(t.k==="p")Gp(this,e,t.i|0);else if(t.k==="b")this.found(e,t.i|0,t.a|0);else if(t.k==="c"){for(let r of e.jobs)this.back(e,r);e.jobs.length=0,e.cur=null}else t.k==="gone"&&(e.on=!1,e.act=!1,this.traits())}back(t,e){if(e.c){let i=Zp(e.L);t.shells=Math.min(60,t.shells+(e.on?i>0?Math.floor(e.c*Math.max(0,1-e.w/i)+.2):0:e.c))}}tap(t,e,i,s){if(s>1)return Hp(this,t,e,i,s);if(s===1){let l=this.thief;l&&l.st<2&&(l.st=3,l.t=0,t.shells=Math.min(60,t.shells+l.got),this.say({k:"chased",p:t.id,x:l.x,z:l.z,v:l.got,from:l.from}));return}let r=.36,a=null;for(let l of this.crabs){if(l.st>3)continue;let o=(l.x-e)*(l.x-e)+(l.z-i)*(l.z-i),c=l.k===2?o*.4:o;c<r&&(r=c,a=l)}if(a){if(this.n-t.tapped<9)return;t.tapped=this.n,this.beat(a,1+(t.has.hunt??0),t),this.say({k:"tap",x:a.x,z:a.z,c:a,p:t.id});return}for(let l=this.shells.length;l--;){let o=this.shells[l];(o.x-e)*(o.x-e)+(o.z-i)*(o.z-i)<.16&&this.pick(t,l)}}pick(t,e){let i=this.shells.splice(e,1)[0];this.pay(t,i.v),t.score+=6*i.v,this.gain(t,i.v),this.say({k:"shell",p:t.id,x:i.x,z:i.z,v:i.v})}pay(t,e){t.shells=Math.min(60,t.shells+e),t.found+=e}beat(t,e,i){if(t.st>3||(t.hp-=e,t.hurt=this.n,t.hp>0))return;t.st=5,t.t=0;let s=i?Xs[t.k].pay+(t.k===2?0:(i.has.hunt??0)+2*this.any("feast")):0;if(i){if(t.k===2)for(let r of this.p)r.on&&(this.pay(r,s),this.gain(r,14));else this.pay(i,s),this.gain(i,2*Xs[t.k].pay);i.crabs++,i.score+=20*Xs[t.k].pay}this.say({k:"beaten",x:t.x,z:t.z,c:t,p:i?i.id:-1,v:s})}work(t,e){let i=this.s.x,s=t.has;t.owe>0?t.owe-=e:t.pay+=e*(1+.22*(s.purse??0))*(s.greed?2:1),t.pay>=mh&&!this.done&&(t.pay-=mh,this.pay(t,1),this.say({k:"gift",p:t.id})),t.busy=0,e*=L2*(1+.18*(s.hand??0))*(s.glass?1.45:1)*(1+.06*Math.min(4,this.town("forge")));let r=t.jobs[0];if(!r||this.done&&!this.won){t.act=t.team=!1;return}if(this.people>1){let l=!1;if(t.act)for(let o of this.p)o!==t&&o.on&&o.act&&(o.x-t.x)*(o.x-t.x)+(o.z-t.z)*(o.z-t.z)<.72&&(l=!0);l&&!t.team&&this.say({k:"team",p:t.id,x:t.x,z:t.z}),t.team=l,l&&(e*=1.6)}if(!r.on){let[l,o]=r.L[0],c=l-t.x,h=o-t.z,d=Math.sqrt(c*c+h*h),u=(2.6+3*d)*e;if(t.t=r.t,d>u){t.x+=c/d*u,t.z+=h/d*u,t.act=!1;return}t.x=l,t.z=o,r.on=!0,r.w=0,r.y0=this.rise(l,o),this.say({k:"start",p:t.id,t:r.t})}if(t.act=!0,t.busy=1,r.L.length===1){r.s+=e;let l=Math.sqrt(t.x*t.x+(t.z-dt)*(t.z-dt))+1e-6;this.dab(t,r,e,-(t.z-dt)/l,t.x/l,r.s<.05),r.s>.85&&this.next(t);return}let a=U2[r.t]*e;for(;a>0;){let l=r.L[r.i],o=r.L[r.i+1];if(!o){this.next(t);return}let c=o[0]-t.x,h=o[1]-t.z,d=Math.sqrt(c*c+h*h),u=o[0]-l[0],p=o[1]-l[1],v=Math.sqrt(u*u+p*p)+1e-9;r.dx=u/v,r.dz=p/v,d<=a?(t.x=o[0],t.z=o[1],r.i++,a-=d,r.w+=d):(t.x+=c/d*a,t.z+=h/d*a,r.w+=a,a=0)}this.dab(t,r,e,r.dx,r.dz,!1)}next(t){let e=t.jobs.shift();t.act=!1,this.say({k:"ready",p:t.id,t:e.t,x:t.x,z:t.z,h:this.along(e.L,e.t)})}depth(t,e){return Math.min(Ff,Math.max(.3,this.s.b0[Oe(t,e)]+.86))}along(t,e){let i=this.s,s=0;for(let[r,a]of t){let l=Oe(r,a),o=0;for(let c of F2){let h=i.b[l+c]-i.b0[l+c];o=Math.max(o,e?-h:h)}s+=o}return s/t.length}rise(t,e){let i=Oe(t,e),s=this.s.b,r=this.s.b0;return s[i]-r[i]}dab(t,e,i,s,r,a){let l=this.s.x,o=He(t.x),c=$e(t.z),h=t.x-vt,d=t.z-dt;for(let u=this.shells.length;u--;){let p=this.shells[u];(p.x-t.x)*(p.x-t.x)+(p.z-t.z)*(p.z-t.z)<.12&&this.pick(t,u)}if(e.t===0){let u=this.parts.filter(_=>_.hp>0&&_.hp<1&&ni(_,h,d)<.13).sort((_,y)=>_.hp-y.hp)[0];if(u){let _=.03*i;u.hp=Math.min(1,u.hp+_*2.4*(1+.8*(t.has.mason??0))/u.hard),t.score+=_*1400,t.built+=_,this.gain(t,_*14);return}if(this.parts.some(_=>_.hp>0&&ni(_,h,d)<.05))return;let p=-r,v=s;p*h+v*d<0&&(p=-p,v=-v),l.dig(o+p*7.4,c+v*7.4,3,.017*i,.24);let x=this.top(t),f=1+.25*(t.has.wide??0),m=l.pile(o,c,3.3,.034*i*f,e.L.length>1?x+.05:Math.min(x,Math.max(0,e.y0)+.3*f)+.05);l.pat(o-s*3,c-r*3,3.2,i*1.5),t.built+=m,t.score+=m*1e3,this.gain(t,m*13),(a||e.w>=(e.nb??.1))&&(e.nb=(e.nb??.1)+.262,this.block(t,t.x,t.z,s,r))}else if(e.t===1){let u=this.depth(t.x,t.z),p=e.L.length>1?u:Math.min(u,Math.max(0,-e.y0)+.38),v=Me((-this.rise(t.x,t.z)-.18)/.4,0,1),x=l.dig(o,c,3.4+1.9*v,(.052+.06*v)*i*(1+.25*(t.has.wide??0)),p+.05);t.score+=x*250,this.gain(t,x*6);for(let f=this.gems.length;f--;){let m=this.gems[f];if((m.x-t.x)*(m.x-t.x)+(m.z-t.z)*(m.z-t.z)<.14&&(m.dug+=x,m.deep?-this.rise(m.x,m.z)>.58:m.dug>.012)){let _=m.v+2*(t.has.gems??0),y=!m.deep&&this.r()<.5;y?(m.deep=1,m.v=_<10?8:12):this.gems.splice(f,1),this.pay(t,_),t.score+=15*_,this.gain(t,5),this.say({k:"gem",p:t.id,x:m.x,z:m.z,v:_,more:y}),this.regem=this.n+1440}}}else if(e.t===2){let u=l.pat(o,c,3.7,i*3.4);t.score+=u*.22,this.gain(t,u*.012);for(let p of this.blocks)(p.x-t.x)*(p.x-t.x)+(p.z-t.z)*(p.z-t.z)<.06&&p.firm<2&&(p.firm=Math.min(2,p.firm+i*4.5),p.firm===2&&this.say({k:"firm",x:p.x,z:p.z,hard:!0}))}else l.pat(o,c,3.4,i*2),(a||e.w>=(e.nb??.05))&&(e.nb=(e.nb??.05)+.15,this.stud(t,t.x,t.z))}block(t,e,i,s,r){if(!this.parts.some(a=>a.hp>0&&ni(a,e-vt,i-dt)<.12)){for(let a of this.blocks)if((a.x-e)*(a.x-e)+(a.z-i)*(a.z-i)<.034){a.n=this.n,a.low=0,a.id2=this.no++;return}this.blocks.length>109||(this.blocks.push({id:this.no++,x:e,z:i,dx:s,dz:r,n:this.n,p:t.id,firm:0,low:0,top:0}),this.say({k:"block",p:t.id,x:e,z:i}))}}stud(t,e,i){for(let s of this.peb)if((s.x-e)*(s.x-e)+(s.z-i)*(s.z-i)<.008){s.hp=1,s.n=this.n;return}this.peb.length>139&&this.peb.shift(),this.peb.push({id:this.no++,x:e,z:i,hp:1,n:this.n,p:t.id}),this.held=!0,this.say({k:"stud",p:t.id,x:e,z:i})}hold(){let t=this.s.ar;t.fill(0);let e=(i,s,r,a)=>{for(let l=Math.max(1,Math.floor($e(s-r)));l<=Math.min(192,Math.floor($e(s+r))+1);l++)for(let o=Math.max(1,Math.floor(He(i-r)));o<=Math.min(144,Math.floor(He(i+r))+1);o++){let c=-4.5+(o-.5)*.0625-i,h=-8+(l-.5)*.0625-s,d=1-(c*c+h*h)/(r*r);if(d>0){let u=l*146+o;t[u]=Math.max(t[u],a*Math.min(1,d*2.5))}}};for(let i of this.blocks){let s=Math.max(i.firm>1?.55*(i.firm-1):0,.24*(this.p[i.p]?.has.root??0));s>0&&e(i.x,i.z,.23+.32*Math.max(0,Math.min(ns,i.top)-.35),s)}for(let i of this.peb)e(i.x,i.z,.21,.96*Math.min(1,i.hp*1.6));for(let i of this.items)i.gone||(i.k==="net"?e(i.x,i.z,$s(i.lv),.92*Math.min(1,i.hp*2)):i.k==="reed"&&e(i.x,i.z,.28+.3*i.full+.08*i.lv,.25+.55*i.full));this.held=!1}gem(){let t=this.r;for(let e=0;e<20;e++){let i=-4.5+.9+t()*7.2,s=-1.4+t()*4.4;if(this.parts.some(a=>(a.w||a.hp>0)&&ni(a,i-vt,s-dt)<.45)||this.gems.some(a=>(a.x-i)*(a.x-i)+(a.z-s)*(a.z-s)<.6))continue;let r=t();this.gems.push({id:this.no++,x:i,z:s,v:r<.6?4:r<.9?6:10,dug:0});return}}place(t,e,i,s,r){let a=Le[e];if(!a||a.tab<0||this.done)return;let l=this.s,o=l.b[Oe(i,s)],c=a.up&&this.over(e,i,s),h=this.cost(t,e,c);if(h>t.shells)return;let d=()=>{t.shells-=h,t.buys++,t.score+=12*a.c,this.gain(t,.8*a.c)};if(c){if(d(),c.lv++,c.n2=this.n,a.k==="stone")for(let p of c.cells)p[1]*=1.28;else if(a.k==="fence"){c.hp=Math.min(1,c.hp)+.9;for(let p of c.cells)p[1]*=1.12}else a.k==="net"&&(c.hp=1);this.held=!0,this.slow(),this.redo(),this.say({k:"grow",it:c,p:t.id});return}if(a.k==="bubble"){if(this.dome>0)return;this.dome=9,d(),xs(vt,dt,qs,p=>{l.h[p]=0}),this.redo(),this.say({k:"dome",p:t.id});return}if(a.k==="ebb"){if(this.ebb>0)return;this.ebb=18,d(),this.say({k:"ebb",p:t.id});return}if(a.k==="mend"){let p=0;for(let v of this.parts)v.hp>0&&v.hp<1&&(v.hp=Math.min(1,v.hp+.22),p++);if(!p)return;d(),this.say({k:"heal",p:t.id}),this.redo();return}if(a.k==="sun"){if(!this.blocks.length)return;d();for(let p of this.blocks)p.firm=2,l.x.cure(He(p.x),$e(p.z),3.9,.9,1);this.hold(),this.say({k:"sun",p:t.id});return}if(a.tab===5){if(!this.vs||a.k==="mirror"&&this.mirror>0)return;d(),a.k==="mirror"?(this.mirror=B2,this.say({k:"shield",p:t.id})):this.say({k:"send",w:a.k,p:t.id});return}if(a.k==="gull"&&this.items.filter(p=>p.i===e).length>=3||this.items.length>56||!a.free&&!this.free(e,i,s))return;d();let u={id:this.no++,i:e,k:a.k,x:i,z:s,a:(r%16+16)%16,y:o,p:t.id,hp:1,n:this.n,cells:[],cd:1.2,st:0,t:0,lv:1,full:0,c:h};if(a.k==="tower"){for(let p=1;p<=192;p++)for(let v=1;v<=144;v++){let x=-4.5+(v-.5)*.0625-i,f=-8+(p-.5)*.0625-s,m=Math.sqrt(x*x+f*f);if(m>.3)continue;let _=p*146+v,y=ti(Me((.265-m)/.09,0,1));y<=0||(l.b[_]=Math.max(l.b[_],o+.5*y),l.k[_]=Math.max(l.k[_],y),l.m[_]=.5,l.r[_]=.12)}t.built+=.07}else if(a.k==="stone")for(let p=1;p<=192;p++)for(let v=1;v<=144;v++){let x=-4.5+(v-.5)*.0625-i,f=-8+(p-.5)*.0625-s,m=(x*x+f*f)/.0484;m<1&&u.cells.push([p*146+v,.36*Math.sqrt(1-m*m)])}else if(a.k==="fence"){let p=ei[u.a],v=ei[(u.a+12)%16],x=.52;for(let f=-x;f<=x;f+=.02)for(let m of[-.022,.022]){let _=Oe(i+p*f-v*m,s+v*f+p*m);u.cells.some(y=>y[0]===_)||u.cells.push([_,.46])}}else if(a.k==="tetra")for(let[p,v]of[[0,0],[.15,.04],[-.11,.12],[-.05,-.15]])for(let x=1;x<=192;x++)for(let f=1;f<=144;f++){let m=-4.5+(f-.5)*.0625-i-p,_=-8+(x-.5)*.0625-s-v;(m*m+_*_)/.0064<1&&!u.cells.some(S=>S[0]===x*146+f)&&u.cells.push([x*146+f,p||v?.2:.34])}else if(a.k==="duck")for(let p=1;p<=192;p++)for(let v=1;v<=144;v++){let x=-4.5+(v-.5)*.0625-i,f=-8+(p-.5)*.0625-s;x*x+f*f<.066&&u.cells.push([p*146+v,.22])}else a.k==="gull"?(u.x=vt,u.z=dt,u.cd=2):a.k==="pearl"&&(u.cd=6);this.items.push(u),(a.k==="tetra"||a.k==="coral")&&this.slow(),(a.k==="net"||a.k==="reed")&&(this.held=!0),this.redo(),this.say({k:"place",it:u,p:t.id})}leave(t,e,i){let s=this.s,r=Gi[t],a=t==="glass"?.11:.2,l=t==="glass"?.44:.27;if(this.items.length>58||this.parts.some(c=>c.hp>0&&ni(c,e-vt,i-dt)<a))return;let o={id:this.no++,i:r,k:t,x:e,z:i,a:0,y:s.b[Oe(e,i)],p:0,hp:1,n:this.n,cells:[],cd:0,st:0,t:0,lv:1,full:0,c:0};xs(e,i,a,(c,h)=>o.cells.push([c,t==="glass"?l:l*Math.sqrt(1-h*h)])),this.items.push(o),this.redo()}gap(t){this.gaps.length>29&&this.gaps.shift(),this.gaps.push({x:t.x,z:t.z,dx:t.dx,dz:t.dz,top:t.top,n:this.n,p:t.p})}cost(t,e,i){let s=Le[e],r=t.has,a=i?z2(i):s.c;return s.tab===2?a=Math.max(3,a-2*(r.pals??0)):(s.tab===1||s.tab===3)&&(a=Math.max(1,a-(r.tools??0)-(this.town("forge")>2.4?2:this.town("forge")>0?1:0))),r.free&&t.buys%4===3&&s.tab!==5?0:a}top(t){return ns+(t.has.high?.2:0)}any(t){let e=0;for(let i of this.p)i.on&&i.has[t]>e&&(e=i.has[t]);return e}gain(t,e){Vp(this,t,e)}call(){return Up(this)}traits(){this.up=1+.1*this.any("greed"),this.s.x.set(8,.08*(1+.9*this.any("moat"))),this.any("feast")&&!this.fed&&(this.fed=!0,this.spawn.filter(i=>i.k<2&&!(i.foe>=0)).forEach((i,s)=>{s%5<3&&this.spawn.push({...i,t:i.t+.9,r:(i.r+.37)%1})}),this.spawn.sort((i,s)=>i.t-s.t))}get soft(){return(this.any("calm")?.6:1)*(1-.25*Math.min(1,this.town("shrine")))}get sight(){return this.town("light")>0?5:0}passed(t){if(!this.done){for(let e of this.p)e.on&&(e.fine=1,this.pay(e,2),this.gain(e,14),e.score+=60);this.say({k:"passed",d:t})}}shower(t){let e=.03*this.any("moon");if(this.lows+=(e-this.lows)*Math.min(1,t*.4),this.rain<=0)return;let i=Da(this,this.t)?.5:1;this.rain=Math.max(0,this.rain-t),this.s.x.rain(t,i*Math.min(1,this.rain*1.5));for(let s of this.blocks)s.firm>0&&(s.firm=Math.max(0,s.firm-t/6.5*i*this.soft));this.rain===0&&this.say({k:"dry"})}free(t,e,i){let s=Le[t];return(s.sea?i>-4.6&&i<-1.9:i>-4.4&&i<3.7)&&!this.parts.some(r=>r.hp>0&&ni(r,e-vt,i-dt)<s.r)&&!this.items.some(r=>{if(r.gone||Le[r.i].free||r.k==="net"!=(s.k==="net"))return!1;let a=r.k==="fence"||s.k==="fence"?.12:.55*(Le[r.i].r+s.r);return(r.x-e)*(r.x-e)+(r.z-i)*(r.z-i)<a*a})}over(t,e,i){let s=Math.max(.22,Le[t].r*.9);return this.items.find(r=>r.i===t&&!r.gone&&r.lv<3&&(r.x-e)*(r.x-e)+(r.z-i)*(r.z-i)<s*s)}redo(){let t=this.s.o;t.fill(-9),this.stand();for(let e of this.items)if(!e.gone){for(let[i,s]of e.cells)t[i]=Math.max(t[i],e.y+s);if(e.ice)for(let[i,s]of e.ice)t[i]=Math.max(t[i],s)}if(this.dome>0){let e=this.s.b;for(let i=60;i<=192;i++)for(let s=1;s<=144;s++){let r=-4.5+(s-.5)*.0625-vt,a=-8+(i-.5)*.0625-dt,l=Math.sqrt(r*r+a*a);if(l>qs-.07&&l<qs+.07){let o=i*146+s;t[o]=Math.max(t[o],e[o]+1.2)}}}}slow(){let t=this.s.dr;t.fill(0);for(let e of this.items){if(e.gone||e.k!=="coral"&&e.k!=="tetra")continue;let i=e.k==="coral"?.3+.34*e.full+.12*(e.lv-1):.5+.1*(e.lv-1),s=e.k==="coral"?(.1+.55*e.full)*(.7+.3*e.lv):.42*(.7+.3*e.lv);for(let r=Math.max(1,Math.floor($e(e.z-i)));r<=Math.min(192,Math.floor($e(e.z+i))+1);r++)for(let a=Math.max(1,Math.floor(He(e.x-i)));a<=Math.min(144,Math.floor(He(e.x+i))+1);a++){let l=-4.5+(a-.5)*.0625-e.x,o=-8+(r-.5)*.0625-e.z,c=1-(l*l+o*o)/(i*i);c>0&&(t[r*146+a]=Math.min(1.4,t[r*146+a]+s*Math.min(1,c*2)))}}}stem(t,e){let i=this.s,s=i.h,r=i.o,a=i.b,l=!1;this.dome>0&&(this.dome=Math.max(0,this.dome-t),this.dome===0&&(l=!0,this.say({k:"burst"}))),this.grown=(this.grown??0)+t;let o=this.grown>1;o&&(this.grown=0);let c=!1;for(let h of this.items){if(h.gone)continue;let d=h.lv,u=Oe(h.x,h.z);if(h.k==="coral")h.full<1&&(h.full=Math.min(1,h.full+t/38*(.8+.2*d)),c=!0);else if(h.k==="reed")h.full=Math.min(1,h.full+t/32),s[u]<.02&&(this.n-1)%9===0&&i.x.pile(He(h.x),$e(h.z),4.6+3.4*h.full+d,(4e-4+5e-4*h.full)*(.7+.3*d)*.1,.36);else if(h.k==="sponge"){let p=.055+.045*d;if(s[u]>.006||s[u+3]>.006||s[u-3]>.006||s[u+438]>.006||s[u-438]>.006){if(h.full<p){let v=i.x.suck(He(h.x),$e(h.z),11+2.5*d,(.022+.014*d)*t,.35);h.full+=v,h.drink=v>2e-5?this.n:h.drink??-99}}else h.full=Math.max(0,h.full-t*p/7)}else if(h.k==="duck"){let p=-9;for(let[x]of h.cells){let f=Math.max(s[x+146]>.02?a[x+146]+s[x+146]:-9,s[x-146]>.02?a[x-146]+s[x-146]:-9,s[x+1]>.02?a[x+1]+s[x+1]:-9,s[x-1]>.02?a[x-1]+s[x-1]:-9);f>p&&(p=f)}let v=Math.max(a[u],p>-9?p-.05:-9);h.y+=(v-h.y)*Math.min(1,t*(v>h.y?9:3));for(let x of h.cells)x[1]=.2+.05*d,r[x[0]]=Math.max(a[x[0]],h.y+x[1])}else if(h.k==="penguin"){if(h.st===0)if(h.cd<=0){let p=.62+.14*d,v=0;h.cd=.1;for(let x=0;x<12;x++){let f=Oe(h.x+ei[x*4%16]*p*(.5+.04*x),h.z+ei[(x*4+12)%16]*p*(.5+.04*x));s[f]>.05&&v++}v>2&&(h.st=1,h.cd=.45,h.n1=this.n,this.say({k:"breath",it:h}))}else h.cd-=t;else if(h.st===1){if(h.cd-=t,h.cd<=0){let p=.62+.14*d;h.ice=[];for(let v=Math.floor($e(h.z-p));v<=$e(h.z+p)+1;v++)for(let x=Math.floor(He(h.x-p));x<=He(h.x+p)+1;x++){if(x<1||v<12||x>144||v>192)continue;let f=-4.5+(x-.5)*.0625-h.x,m=-8+(v-.5)*.0625-h.z,_=f*f+m*m,y=v*146+x;_>p*p||_<.03||s[y]<.02||r[y]>a[y]||(h.ice.push([y,a[y]+s[y]+.05+.02*d,s[y]]),s[y]=0)}h.st=2,h.cd=3.6+1.2*d,l=!0,this.say({k:"ice",it:h})}}else if(h.cd-=t,h.cd<=0){for(let[p,,v]of h.ice)s[p]=Math.min(s[p]+v*.8,.8),i.m[p]=1;this.say({k:"thaw",it:h,ice:h.ice.length}),h.ice=null,h.st=0,h.cd=6.5-d,l=!0}}else if(h.k==="whale"){h.cd-=t;let p=a[u]+s[u];h.st===0?h.cd<=0&&p>this.tide+.055&&(h.st=1,h.cd=1.9+.3*d,h.got=0,this.say({k:"gulp",it:h})):h.st===1?(h.got+=i.x.suck(He(h.x),$e(h.z)+3,15+3*d,(.16+.09*d)*t,.2),h.cd<=0&&(h.st=2,h.cd=2.6,h.n1=this.n,this.say({k:"spout",it:h,got:h.got}))):h.cd<=0&&(h.st=0,h.cd=3.2)}}c&&o&&this.slow(),l&&this.redo()}harm(t){let e=this.s,i=(1+.15*this.era)*(this.any("glass")?.8:1),s=0,r=!1,a=!1;for(let o of this.parts){if(o.hp>0){let c=o.hard*(o.w?i:1),h=0,d=-9;for(let u of o.ring){let p=e.h[u];p>.012&&(h+=Math.min(p,.26)*(.12+2.7*Math.min(e.sp[u],1)),d=Math.max(d,e.e[u]))}if(h=h/o.ring.length,d>o.wet&&(o.wet=Math.min(d+.05,o.base+o.H)),h>0&&!(this.done&&this.won)&&(o.hp-=h*t*.88/c,o.hurt=1),o.pinch&&(o.hp-=o.pinch/c,o.pinch=0,o.hurt=1),o.hurt===1&&(r=!0),o.hp<=0){o.hp=0;let u=o.H*.16;for(let p of o.in)e.b[p]=Math.max(e.b[p],o.base+u),e.k[p]=.2,e.m[p]=.8,e.r[p]=1;o.w?this.say({k:"part",i:o.i,x:vt+o.x,z:dt+o.z}):(o.fell=this.n,this.count(),this.say({k:"ruin",q:o,x:vt+o.x,z:dt+o.z})),o.k==="keep"&&(a=!0)}}o.hurt=Math.max(0,o.hurt-t),s+=o.w*o.hp}if(s<.33&&!a&&!this.saved&&!this.done&&this.any("brave")){this.saved=this.n,s=0;for(let o of this.parts)o.w&&o.hp>0&&(o.hp=Math.min(1,o.hp+.28),s+=o.w*o.hp);this.ebb<10&&(this.ebb=10),r=!0,this.say({k:"brave"})}this.hp=s,(a||s<D2)&&!this.done&&(this.done=!0,this.fell=this.t,this.say({k:"over",won:!1}));for(let o of this.items)if(o.k==="fence"&&!o.gone){let c=0;for(let[h]of o.cells){let d=Math.max(e.h[h+146],e.h[h-146],e.h[h+1],e.h[h-1]),u=Math.max(e.sp[h+146],e.sp[h-146],e.sp[h+1],e.sp[h-1]);c+=d*(.25+u)}o.hp-=c/o.cells.length*t*.42,o.hp<=0&&(o.gone=this.n,r=!0,this.say({k:"snap",it:o}))}r&&this.redo();for(let o=this.blocks.length;o--;){let c=this.blocks[o],h=Oe(c.x,c.z),d=Math.max(e.b[h],e.b[h+1],e.b[h-1],e.b[h+146],e.b[h-146])-e.b0[h];c.top=Math.max(c.top*(this.n-c.n<60?1:.9995),d),this.n-c.n>70&&d<Math.max(.1,Math.min(c.top,.56)*.5)&&(this.blocks.splice(o,1),this.gap(c),this.say({k:"crumble",x:c.x,z:c.z}))}for(let o of this.p)if(o.on&&o.has.again&&(o.wait=(o.wait??0)-t)<0){o.wait=.5;let c=this.gaps.findIndex(h=>h.p===o.id&&this.n-h.n>220&&e.h[Oe(h.x,h.z)]<.05);if(c>=0){let h=this.gaps.splice(c,1)[0];if(this.n-h.n<3600){o.wait=3.2;for(let d=0;d<9;d++)e.x.pile(He(h.x),$e(h.z),3.3,.0045,Math.max(.3,Math.min(ns,h.top*.85)));e.x.pat(He(h.x),$e(h.z),3.3,.6),this.block(o,h.x,h.z,h.dx,h.dz),this.say({k:"rise",x:h.x,z:h.z})}}}let l=(o,c)=>{let h=Oe(o,c),d=e.sp[h];return Math.min(e.h[h],.3)*(.15+d)};for(let o=this.peb.length;o--;){let c=this.peb[o];c.hp-=l(c.x,c.z)*t*.3,c.hp<=0&&(this.peb.splice(o,1),this.held=!0,this.say({k:"shed",x:c.x,z:c.z}))}for(let o of this.items)if(o.k==="net"&&!o.gone){let c=$s(o.lv)*.6;o.hp-=(l(o.x,o.z)+l(o.x+c,o.z)+l(o.x-c,o.z)+l(o.x,o.z-c))*t*.055/(.7+.3*o.lv),o.hp<=0&&(o.gone=this.n,this.held=!0,this.say({k:"torn",it:o}))}(this.held||(this.n-1)%45===0)&&this.hold();for(let o of this.blocks)e.h[Oe(o.x,o.z)]<.02&&o.firm<1&&(o.firm=Math.min(1,o.firm+t/20*(1+(this.p[o.p]?.has.firm??0))),o.firm===1&&this.say({k:"firm",x:o.x,z:o.z})),e.x.cure(He(o.x),$e(o.z),3.7+5.5*Math.max(0,Math.min(ns,o.top)-.35),t*.5,.5+.45*Math.min(1,o.firm));this.regem&&this.n>this.regem&&(this.regem=0,this.gems.length<6&&this.gem()),this.items=this.items.filter(o=>!o.gone||this.n-o.gone<270)}life(t,e){let i=this.s,s=this.r;for(let r=0;r<this.W.length;r++){let a=this.W[r];if(a.h0===void 0&&e>a.t-1&&(a.h0=this.hp),!a.left&&e>a.hit+3.6){if(a.left=!0,this.hp>a.h0-(this.vs?.022:.003)&&!this.done){for(let o of this.p)o.on&&(this.pay(o,2+2*(o.has.glad??0)),o.score+=40,this.gain(o,12));this.say({k:"kept",i:r,w:a})}else if(!this.done){for(let o of this.p)o.on&&this.gain(o,6);this.say({k:"leak",i:r})}if(!this.done){for(let o of this.p)if(o.on&&o.has.bank){let c=Math.min(5,Math.floor(o.shells/6));c&&(this.pay(o,c),this.say({k:"rent",p:o.id,v:c}))}for(let o of this.parts)if(o.b===6&&o.hp>0){let c=Math.round(1.6*this.yield_(o)+.2),h=this.p[o.p]?.on?this.p[o.p]:this.p.find(d=>d.on);h&&(this.pay(h,c),o.n1=this.n,this.say({k:"earn",q:o,p:h.id,v:c}))}}let l=3+Math.round(this.people*1.2)+(r>4?1:0);for(let o=0;o<l;o++)for(let c=0;c<9;c++){let h=-4.5+1.2+s()*6.6,d=-1.9+s()*2.5,u=Oe(h,d);if(i.h[u]>.05||i.b[u]-i.b0[u]>.12||Math.abs(h)<1.2&&d>.7)continue;let p=s();this.shells.push({id:this.no++,x:h,z:d,v:p<.72?1:p<.93?2:4,a:s(),t:e});break}}}for(let r=this.shells.length;r--;){let a=this.shells[r];if(e-a.t>2.2){let l=this.p.find(o=>o.on&&o.has.tidy&&(o.id+a.id)%2===0)??this.p.find(o=>o.on&&o.has.tidy);if(l){this.pick(l,r);continue}}e-a.t>1.5&&i.h[Oe(a.x,a.z)]>.05&&(this.shells.splice(r,1),this.say({k:"lost",x:a.x,z:a.z}))}}crawl(t,e){let i=this.s,s=this.r;for(;this.spawn.length&&this.spawn[0].t<e;){let r=this.spawn.shift();if(this.done)continue;let a=Xs[r.k],l=r.x!==void 0?r.x:r.a?-r.a*(1.2+2.6*r.r):(r.r-.5)*6.4;this.crabs.push({id:this.no++,k:r.k,x:l,z:-3.1,tx:l,tz:0,st:0,t:0,dug:0,c:0,d:1,foe:r.foe??-1,hp:r.hp?r.hp:r.k===2?a.hp*(.75+.25*this.people)*(.9+.1*this.level):a.hp,max:0,hurt:-999,by:0});let o=this.crabs.at(-1);o.max=o.hp,this.say({k:"crab",c:o})}for(let r=this.crabs.length;r--;){let a=this.crabs[r],l=Xs[a.k],o=Oe(a.x,a.z),c=i.h[o];if(a.t+=t,a.st>3){a.t>(a.st===6?1.7:1.1)&&this.crabs.splice(r,1);continue}if(a.st===3){a.by||(a.st=0);continue}if(c>.1&&a.k!==2&&(a.x=Me(a.x+.45*t*.5*(i.u[o]+i.u[o-1]),-4.5+.3,-4.5+8.7),a.z=Me(a.z+.45*t*.5*(i.v[o]+i.v[o-146]),-4.6,3.4),a.st===2&&(a.st=0)),a.st===0){let f=1e9,m=vt,_=dt-.95;for(let y of this.blocks){let S=(y.x-a.x)*(y.x-a.x)+(y.z-a.z)*(y.z-a.z)*.7+s()*.5;S<f&&(f=S,m=y.x,_=y.z)}if(f>9||s()<.22){let y=1e9;for(let S of this.parts){if(S.hp<=0)continue;let E=S.x1!==void 0?Me(a.x-vt,S.x1,S.x2):S.x,M=S.z1!==void 0?Me(a.z-dt,S.z1,S.z2):S.z,g=(E+vt-a.x)*(E+vt-a.x)+(M+dt-a.z)*(M+dt-a.z);g<y&&(y=g,m=vt+E,_=dt+M)}}if(a.k!==2){for(let y of this.items)if(y.k==="pit"&&y.st===0&&(y.x-a.x)*(y.x-a.x)+(y.z-a.z)*(y.z-a.z)<11&&s()<.34+.08*y.lv){m=y.x,_=y.z;break}}a.tx=m,a.tz=_,a.st=1,a.t=0}let h=a.tx-a.x,d=a.tz-a.z,u=Math.sqrt(h*h+d*d)+1e-9,p=l.v*t*(c>.05?.6:1);for(let f of this.items)f.k==="lamp"&&(f.x-a.x)*(f.x-a.x)+(f.z-a.z)*(f.z-a.z)<1.1+.4*f.lv&&(p*=.45);let v=c>.1;if(a.st===1&&!v){let f=-9;for(let m=1;m<9;m++){let _=.07*m;if(_>u+.07)break;f=Math.max(f,i.b[Oe(a.x+h/u*_,a.z+d/u*_)]),m===1&&f>i.b[o]+.02&&(p=Math.min(p,l.up*t*.0625/(f-i.b[o])))}a.k!==2&&f-i.b[o]>Yp?(p=0,a.c=h/u,a.d=d/u,i.b[o]>i.b0[o]-.09?(a.st=2,a.at=-1,a.t=0,a.stuck=0):a.stuck||(a.stuck=this.n,this.say({k:"stuck",x:a.x,z:a.z,c:a}))):f-i.b[o]<Yp*.6&&(a.stuck=0)}this.done&&(p=0);let x=this.parts.find(f=>f.hp>0&&ni(f,a.x+h/u*.1*l.s-vt,a.z+d/u*.1*l.s-dt)<.03);if(a.st===1)x?(a.st=2,a.at=x.i,a.t=0):u<.05?(a.st=2,a.at=-1,a.t=0):(a.x+=h/u*Math.min(u,p),a.z+=d/u*Math.min(u,p),a.c=h/u,a.d=d/u,a.t>14&&(a.st=0));else if(a.st===2)if(a.at>=0){let f=this.parts[a.at];if(f.hp<=0){a.st=0;continue}f.pinch=(f.pinch??0)+l.dig*t*1.5,a.t>9&&(a.st=0)}else{let f=i.x.dig(He(a.x),$e(a.z),2.6*(a.k===2?1.6:1),l.dig*t,.1);a.dug+=f,(a.t>6||f<=0)&&(a.st=0,a.dug=0)}}}evil(t){this.K.length>24&&(this.K=this.K.filter(s=>s.k!=="foe"||s.t>this.t-12)),this.mirror>0&&(this.mirror=Math.max(0,this.mirror-t));let e=this.thief,i=this.p[this.me];e&&(e.t+=t,e.st===0?e.t>2.2&&(e.st=1,e.t=0,this.say({k:"sits",x:e.x,z:e.z,from:e.from})):e.st===1?e.t>.6&&(e.t-=.6,e.n++,i.shells>0&&e.got<e.max&&(i.shells--,e.got++,this.say({k:"took",x:e.x,z:e.z,p:i.id})),(e.n>7||e.got>=e.max)&&(e.st=2,e.t=0,this.say({k:"stolen",x:e.x,z:e.z,v:e.got,from:e.from}))):e.t>2.4&&(this.thief=null))}foe(t){if(this.done)return 0;if(this.mirror>0&&!t.back&&t.w!=="shells")return this.mirror=0,this.say({k:"mirror",a:t}),-1;let e=this.t,i=this.r;if(t.w==="wave"){let s=Math.max(e+H2,this.foeT+2.8),r=t.n??1,a=s;for(let l=0;l<r;l++,s+=2.7)this.K.push({t:s,H:t.v,w:.92,a:0,s:i()*1e3|0,k:"foe",from:t.from,x:(i()-.5)*1.8});return this.foeT=s-2.7,this.ver++,a+5.2-e}if(t.w==="crabs"){for(let s=0;s<t.v;s++)this.spawn.push({t:e+1.4+.45*s,k:0,a:0,r:i(),foe:t.from});return this.spawn.sort((s,r)=>s.t-r.t),1.6}return t.w==="king"?(this.spawn.push({t:e+1.6,k:2,a:0,r:i(),foe:t.from,hp:t.v}),this.spawn.sort((s,r)=>s.t-r.t),1.8):t.w==="rain"?(this.rain=Math.min(16,this.rain+9),.1):t.w==="thief"?this.thief?0:(this.thief={x:i()<.5?-1.25:1.25,z:dt-1.05,st:0,t:0,n:0,got:0,max:6,from:t.from},2.2):(t.w==="shells"&&this.pay(this.p[this.me],t.v),0)}guard(t,e){if(this.done)return;let i=this.s,s=this.crabs,r=(l,o,c)=>{let h=o*o,d=null;for(let u of s){if(u.st>2||c&&!c(u))continue;let p=(u.x-l.x)*(u.x-l.x)+(u.z-l.z)*(u.z-l.z);p<h&&(h=p,d=u)}return d},a=t;for(let l of this.items){if(l.gone)continue;let o=this.p[l.p];if(t=a*(1+(Le[l.i].tab===2?.3*(o?.has.swift??0):0)),l.cd-=t,l.k==="pit")if(l.st===0&&l.cd<=0){let c=r(l,.22+.05*l.lv);c&&(c.k===2?(this.beat(c,4+3*l.lv,o),l.st=2,l.cd=14):(l.st=1,l.c=c.id,l.cd=1.6,c.st=3,c.by=l.id,c.x=l.x,c.z=l.z),this.say({k:"trap",it:l}))}else if(l.st===1&&l.cd<=0){let c=s.find(h=>h.id===l.c);c&&(c.by=0,c.st=1,this.beat(c,99,o)),l.st=2,l.cd=8.5-2*l.lv}else l.st===2&&l.cd<=0&&(l.st=0,l.cd=0);else if(l.k==="clam"){if(l.cd<=0){let c=r(l,1.95+.25*l.lv);if(c&&i.h[Oe(l.x,l.z)]<.14){l.cd=1.55-.3*l.lv,l.n1=this.n,l.tx=c.x,l.tz=c.z;let h=Math.sqrt((c.x-l.x)*(c.x-l.x)+(c.z-l.z)*(c.z-l.z))+1e-6,d=c.k===2?.02:.13;c.x+=(c.x-l.x)/h*d,c.z+=(c.z-l.z)/h*d,this.beat(c,1,o),this.say({k:"squirt",it:l,x:c.x,z:c.z})}else l.cd=.15}}else if(l.k==="gull")if(l.t+=t,l.st===0&&l.cd<=0){let c=r({x:vt,z:dt-.6},3.6);c?(l.st=1,l.t=0,l.c=c.id,l.cd=1):l.cd=.4}else if(l.st===1&&l.cd<=0){let c=s.find(h=>h.id===l.c&&h.st<4);l.st=2,l.t=0,l.cd=1.7,c?(l.tx=c.x,l.tz=c.z,c.k===2?(this.beat(c,4,o),l.c=-1):(c.by=0,c.st=1,this.beat(c,99,o),c.st=6,c.t=0,c.by=l.id),this.say({k:"swoop",it:l,x:l.tx,z:l.tz})):(l.c=-1,l.tx=l.x,l.tz=l.z)}else l.st===2&&l.cd<=0&&(l.st=0,l.cd=4.6,l.t=0);else if(l.k==="squid"){if(l.st===0&&l.cd<=0){let c=r(l,.95+.12*l.lv);c?(l.st=1,l.c=c.id,l.cd=1.5-.25*l.lv,l.t=0,l.tx=c.x,l.tz=c.z,c.k!==2&&(c.st=3,c.by=l.id),this.say({k:"grab",it:l})):l.cd=.2}else if(l.st===1){l.t+=t;let c=s.find(h=>h.id===l.c);c&&c.k===2&&(this.beat(c,(2+1.3*l.lv)*t,o),l.tx=c.x,l.tz=c.z),(l.cd<=0||!c||c.st>3)&&(c&&c.k!==2&&c.st===3&&(c.by=0,c.st=1,this.beat(c,99,o),this.say({k:"throw",it:l,x:c.x,z:c.z})),l.st=0,l.cd=1.9-.4*l.lv)}}else if(l.k==="turtle"){if(l.st===0){let c=.3,h=null;for(let d of this.blocks){let u=Oe(d.x,d.z),p=Math.max(i.b[u],i.b[u+1],i.b[u-1])-i.b0[u],v=Math.sqrt((d.x-l.x)*(d.x-l.x)+(d.z-l.z)*(d.z-l.z)),x=p-Math.max(0,d.top*.75-.3)+.03*v;x<c&&(c=x,h=d)}for(let d of this.gaps){if(this.n-d.n>4500)continue;let u=this.rise(d.x,d.z)-.05+.03*Math.sqrt((d.x-l.x)*(d.x-l.x)+(d.z-l.z)*(d.z-l.z));u<c&&i.h[Oe(d.x,d.z)]<.1&&(c=u,h=d)}h&&l.cd<=0?(l.st=1,l.tx=h.x,l.tz=h.z,l.t=0,l.up=Math.max(.46,Math.min(ns,h.top*.92))):l.cd<=-2&&(l.cd=0)}if(l.st===1){let c=l.tx-l.x,h=l.tz-l.z,d=Math.sqrt(c*c+h*h);if(l.t+=t,l.c1=c/(d+1e-9),l.c2=h/(d+1e-9),d>.27){let u=(.34+.09*l.lv)*t;l.x+=l.c1*u,l.z+=l.c2*u,l.t>12&&(l.st=0,l.cd=.5)}else l.st=2,l.t=0}else if(l.st===2){l.t+=t;let c=i.x.pile(He(l.tx),$e(l.tz),3.3,(.011+.007*l.lv)*t,l.up??.46);i.x.pat(He(l.tx),$e(l.tz),3.3,t*1.6),o.built+=c;for(let h of this.blocks)(h.x-l.tx)*(h.x-l.tx)+(h.z-l.tz)*(h.z-l.tz)<.03&&(h.top=Math.min(h.top,Math.max(.3,this.rise(h.x,h.z))));if(l.t>1.7){l.st=0,l.cd=.3;for(let h=this.gaps.length;h--;){let d=this.gaps[h];if((d.x-l.tx)*(d.x-l.tx)+(d.z-l.tz)*(d.z-l.tz)<.01&&this.rise(d.x,d.z)>.3){this.gaps.splice(h,1),this.block(o,d.x,d.z,d.dx,d.dz);for(let u of this.blocks)(u.x-d.x)*(u.x-d.x)+(u.z-d.z)*(u.z-d.z)<.001&&(u.top=Math.max(u.top,d.top*.9))}}}}}else l.k==="pearl"&&l.cd<=0&&(l.cd=6,l.n1=this.n,this.pay(o,l.lv),this.say({k:"pearl",it:l,p:l.p}))}}stop(t){if(!this.done){this.done=this.won=!0,this.first=!!t,this.end=this.t,this.rain=0;for(let e of this.crabs)e.st<3&&this.beat(e,99,null)}}get stars(){return this.won?this.hp>=.8?3:this.hp>=.5?2:1:0}save(){let t=this.s,e=new Float32Array(ph.length*t.b.length),i={};ph.forEach((s,r)=>e.set(t[s],r*t.b.length));for(let s of N2)i[s]=this[s];return{a:e.buffer,j:JSON.stringify({...i,regem:this.regem,r:this.rs(),p:this.p.map(({ai:s,...r})=>r),fed:this.fed??!1,parts:this.parts.map(({hp:s,wet:r,hurt:a,pinch:l=0,plot:o,...c})=>o===void 0?{hp:s,wet:r,hurt:a,pinch:l}:{hp:s,wet:r,hurt:a,pinch:l,b:c.b,lv:c.lv,H:c.H,r:c.r,hard:c.hard,base:c.base,p:c.p,acc:c.acc,n:c.n,n1:c.n1,n2:c.n2,fell:c.fell,in:c.in,ring:c.ring}),W:this.W,K:this.K},(s,r)=>s[0]==="_"?void 0:r)}}load({a:t,j:e}){let i=this.s,s=new Float32Array(t),r=JSON.parse(e),a=i.b.length;if(s.length!==ph.length*a)return;ph.forEach((u,p)=>i[u].set(s.subarray(p*a,(p+1)*a)));let{p:l,parts:o,r:c,...h}=r;this.fed=!1,Object.assign(this,h),this.rs(c),l.forEach((u,p)=>Object.assign(this.p[p],u)),o.forEach((u,p)=>Object.assign(this.parts[p],u)),this.q=this.q.filter(u=>u.n>=this.n),i.x.setTide(this.tide),this.held=!1;let d=this.fed;this.fed=!0,this.traits(),this.fed=d,this.count(),this.shake=-1}sum(){let t=this.s.x.sum()>>>0,e=i=>{t=Math.imul(t^Math.floor(i*4096),16777619)>>>0};for(let i of this.p)e(i.x),e(i.z),e(i.shells),e(i.jobs.length),e(i.xp),e(i.lv),e(i.took.length);for(let i of this.parts)e(i.hp+(i.b??0));for(let i of this.men)e(i.x+i.z);for(let i of this.fire)e(i.x+i.c);for(let i of this.D)e(i.on+(i.x??0));e(this.era),e(this.items.length),e(this.shells.length),e(this.blocks.length),e(this.peb.length);for(let i of this.crabs)e(i.x+i.z+i.hp);for(let i of this.items)e(i.x+i.st);return t}get order(){return this.p.filter(t=>t.on||t.score>0).sort((t,e)=>e.score-t.score||t.id-e.id)}};Object.assign(is.prototype,$p);var fr=(n=0,t=0,e=0)=>new nt(n,t,e),tn=n=>({value:n}),Ho=(n,t,e)=>n+(t-n)*e,en=(n,t,e)=>n<t?t:n>e?e:n,vs=(n,t,e)=>{let i=en((e-n)/(t-n),0,1);return i*i*(3-2*i)};var ys=globalThis.location?.search.includes("test")?"":"?v=6",gi=[[.9,.055,.035],[.02,.2,.78],[.96,.52,.015],[.035,.46,.1],[.8,.07,.36],[.015,.5,.58],[.34,.09,.62],[.95,.23,.02]],Gr=["#ff5a4d","#5aa2ff","#ffcf3a","#5fd97a","#ff7ac0","#3fd9e6","#b58aff","#ff9a4a"],gt={eye:tn(fr()),sunDir:tn(fr(0,1,0)),sunC:tn(fr()),skyC:tn(fr()),gndC:tn(fr()),horC:tn(fr()),zenC:tn(fr()),glC:tn(fr()),time:tn(0),tide:tn(0),eve:tn(0),star:tn(0),warm:tn(0),night:tn(0),litK:tn(0),wind:tn(0),fL:tn(null),fG:tn(null),fA:tn(null),fB:tn(null),fF:tn(null),fW:tn(null),fS:tn(null),fI:tn(null),inT:tn(new fe),gul:tn([new fe,new fe])},xe=`precision highp float; precision highp sampler2D;
uniform vec3 eye,sunDir,sunC,skyC,gndC,horC,zenC,glC; uniform float time,tide,eve,star,warm,night,wind;
const vec2 F0=vec2(${(-4.5).toFixed(1)},${(-8).toFixed(1)}), FS=vec2(${(144*.0625).toFixed(1)},${(192*.0625).toFixed(1)});
vec2 fuv(vec2 p){ return clamp((p-F0)/FS,.0035,.9965); }
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y); }
float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(k*sqrt(k)); }
/* clear sky; what the air sends from far away is its lowest part */
vec3 clear(vec3 d){ float y=max(d.y,0.), c=dot(d,sunDir), k=1.-exp(-y*4.6); vec3 a=mix(horC,zenC,k)+glC*(hg(c,.55)*.20+hg(c,.86)*.035)*(1.-.55*k); return a; }
vec3 airy(vec3 c,vec3 p){ vec3 r=p-eye; float L=length(r), T=exp(-L*.0011-max(0.,L-60.)*.0010); return c*T+clear(normalize(vec3(r.x,max(r.y,.0),r.z)))*(1.-T); }
vec3 agr(vec3 c){ return c; }`,gh=[[0,34,57,[4.62,3.94,3.02],[.37,.49,.69],[.46,.35,.23],[.74,.82,.92],[.15,.3,.6],[.34,.3,.22]],[.34,28,71,[4.86,3.84,2.63],[.38,.45,.64],[.38,.29,.21],[.88,.84,.82],[.15,.28,.54],[.56,.45,.3]],[.57,21,88,[4.95,3.55,2.1],[.43,.42,.52],[.36,.26,.18],[1.02,.84,.68],[.165,.235,.44],[.84,.58,.32]],[.7,11.5,112,[5.4,3.1,1.36],[.42,.36,.45],[.31,.2,.14],[1.08,.7,.48],[.175,.19,.36],[1.08,.58,.24]],[.79,5.6,131,[5,2.25,.74],[.37,.28,.4],[.25,.145,.11],[.98,.48,.34],[.145,.14,.31],[1.15,.45,.16]],[.835,2.6,140,[1.9,.62,.18],[.27,.225,.37],[.14,.09,.09],[.66,.31,.3],[.085,.092,.24],[.78,.27,.11]],[.865,1.6,145,[0,0,0],[.175,.18,.33],[.075,.065,.08],[.34,.2,.265],[.038,.05,.15],[.36,.14,.09]],[.93,38,-46,[.5,.7,1.16],[.13,.165,.31],[.045,.05,.075],[.135,.15,.265],[.016,.026,.08],[.09,.1,.15]],[1.1,44,-54,[.62,.84,1.36],[.125,.165,.315],[.04,.048,.075],[.095,.13,.25],[.011,.02,.066],[.07,.1,.17]],[3,50,-60,[.64,.88,1.42],[.125,.165,.315],[.04,.048,.075],[.085,.125,.245],[.01,.019,.064],[.07,.1,.17]]],Fa=(n,t,e,i)=>n.value.set(Ho(t[0],e[0],i),Ho(t[1],e[1],i),Ho(t[2],e[2],i));function Of(n){let t=0;for(;t<gh.length-2&&gh[t+1][0]<=n;)t++;let e=gh[t],i=gh[t+1],s=en((n-e[0])/(i[0]-e[0]),0,1),r=n>=.865,a=(r&&e[1]<10?i[1]-5*(1-s):Ho(e[1],i[1],s))*Math.PI/180,l=(r&&e[1]<10?i[2]:Ho(e[2],i[2],s))*Math.PI/180;gt.sunDir.value.set(Math.sin(l)*Math.cos(a),Math.sin(a),-Math.cos(l)*Math.cos(a)),Fa(gt.sunC,e[3],i[3],s),Fa(gt.skyC,e[4],i[4],s),Fa(gt.gndC,e[5],i[5],s),Fa(gt.horC,e[6],i[6],s),Fa(gt.zenC,e[7],i[7],s),Fa(gt.glC,e[8],i[8],s),gt.eve.value=vs(.4,.78,n)*(1-.6*vs(.84,.93,n)),gt.night.value=gt.star.value=vs(.835,.93,n),gt.warm.value=vs(.74,.87,n)}var V2="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",_s=n=>({value:n}),Qp=Wn,Na=64,pr=256,Vo={W:Na,H:pr,dt:1/14},dr=(n,t,e={})=>{let{mips:i=!1,...s}=e;return new wn(n,t,{type:Qp,format:Sn,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:i,minFilter:i?di:Ge,magFilter:Ge,wrapS:yi,wrapT:yi,...s})},Go=class{constructor(t,e,i=null,s=4){this.r=t;let r=new hn;r.setAttribute("position",new gn([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new ie(r),this.quad.frustumCulled=!1,this.sc=new Mi,this.sc.add(this.quad),this.cam=new Vs;let a=(h,d,u={})=>new ge({uniforms:h,vertexShader:V2,fragmentShader:"precision highp float; precision highp sampler2D; varying vec2 u;"+d,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Bi,...u}),l=(h,d)=>{let u=new Ti(new Uint16Array(h*d*4),h,d,Sn,Qp);return u.minFilter=u.magFilter=Ge,u.wrapS=u.wrapT=yi,u.needsUpdate=!0,u};this.A=l(144,192),this.B=l(144,192),this.I=l(Na,pr),this.I.wrapT=cs,this.line=new Float32Array(146);let o=144*s,c=192*s;this.F=dr(o,c,{count:2});for(let h of this.F.textures)h.minFilter=h.magFilter=Ge;if(this.H=[dr(o,c,{format:pi}),dr(o,c,{format:pi}),dr(o,c,{format:pi})],this.T=dr(o,c,{format:pi}),this.C=dr(144,192,{format:pi,mips:!0}),this.soft=a({...gt,tn:_s(e.sandn),rub:_s(e.rub),px:_s(new Kt)},`${xe} uniform sampler2D fA,fB,tn,rub; layout(location=1) out highp vec4 o2; float ht(vec2 p){ return texture2D(tn,p/3.).b*.0630-.0393; }
			void main(){ vec2 q=u*vec2(${144}.,${192}.)-.5, i=floor(q), f=q-i; vec4 a=vec4(1.-f.x,2.-f.x,1.+f.x,f.x), X=vec4(a.x*a.x*a.x,(4.-6.*f.x*f.x+3.*f.x*f.x*f.x),(4.-6.*(1.-f.x)*(1.-f.x)+3.*(1.-f.x)*(1.-f.x)*(1.-f.x)),f.x*f.x*f.x)/6., Y=vec4((1.-f.y)*(1.-f.y)*(1.-f.y),(4.-6.*f.y*f.y+3.*f.y*f.y*f.y),(4.-6.*(1.-f.y)*(1.-f.y)+3.*(1.-f.y)*(1.-f.y)*(1.-f.y)),f.y*f.y*f.y)/6.;
			vec4 dX=vec4(-.5*(1.-f.x)*(1.-f.x),-2.*f.x+1.5*f.x*f.x,2.*(1.-f.x)-1.5*(1.-f.x)*(1.-f.x),.5*f.x*f.x), dY=vec4(-.5*(1.-f.y)*(1.-f.y),-2.*f.y+1.5*f.y*f.y,2.*(1.-f.y)-1.5*(1.-f.y)*(1.-f.y),.5*f.y*f.y);
			vec3 b=vec3(0.), e=vec3(0.), w=vec3(0.); float fo=0., r=0., k=0., m=0.; for(int y=0;y<4;y++) for(int x=0;x<4;x++){ ivec2 p=clamp(ivec2(i)+ivec2(x-1,y-1),ivec2(0),ivec2(${143},${191})); vec4 s=texelFetch(fA,p,0), t=texelFetch(fB,p,0); float W=X[x]*Y[y]; vec3 g=vec3(W,dX[x]*Y[y],X[x]*dY[y]); b+=s.r*g; float wt=smoothstep(.0008,.004,t.r); e+=(s.r+t.r)*wt*g; w+=wt*g; fo+=t.a*W; r+=s.a*W; k+=max(s.b,0.)*W; m+=s.g*W; }
			vec2 P=F0+u*FS; float fr=1.-smoothstep(.22,.56,k), am=r*(1.-.85*smoothstep(.62,.95,m)), dn=ht(P)*am*(1.-fr*.75)+(texture2D(rub,P*.62).b-.42)*.050*am*fr+(texture2D(rub,P.yx*1.9).b-.42)*.014*am;
			gl_FragColor=vec4(b.x,b.yz/${.0625},b.x+dn); float E=w.x>.004?e.x/w.x:-9.; vec2 s=w.x>.004?(e.yz-E*w.yz)/w.x/${.0625}:vec2(0.); float d=w.x>.004?E-b.x-smoothstep(.35,.0,w.x)*.05:-1.; o2=vec4(d,s,fo); }`.replace(`precision highp float; precision highp sampler2D;
`,`
`),{glslVersion:null}),this.copy=a({t:_s(this.F.textures[0])},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).a,0.,0.,1.); }"),this.none=a({},"void main(){ gl_FragColor=vec4(-9.,0.,0.,1.); }"),this.tone=a({t:_s(null)},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).r,0.,0.,1.); }"),this.jump=a({t:_s(null),d:_s(new Kt),k:_s(0),l:_s(0)},"uniform sampler2D t; uniform vec2 d; uniform float k,l; void main(){ vec2 m=texture2D(t,u).xy; for(int j=1;j<4;j++){ float f=float(j); vec2 q=u+d*f; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) break; vec2 a=texture2D(t,q).xy; a.x-=k*f; a.y+=l*f; if(a.x>m.x) m=a; } gl_FragColor=vec4(m,0.,1.); }"),this.other=i,this.L=dr(144,192,{mips:!0}),this.emit=a({...gt},`${xe} uniform sampler2D fW,fB; void main(){ vec4 B=texture2D(fW,u), V=texture2D(fB,u); float f=clamp(B.w,0.,1.2), s=min(length(V.yz),1.6); gl_FragColor=vec4(vec3(.03,.46,1.)*night*f*(.22+.85*s)*smoothstep(-.02,.01,B.x),1.); }`),!i){let h=new We(2,2),d=this.sg=new xn;d.index=h.index,d.setAttribute("position",h.attributes.position),this.sa=new un(new Float32Array(256),4).setUsage(Qn),this.sc4=new un(new Float32Array(256),4).setUsage(Qn),d.setAttribute("a",this.sa),d.setAttribute("c",this.sc4),d.instanceCount=0;let u=new ie(d,new ge({uniforms:{},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:qe,blending:Xe,blendSrc:we,blendDst:we,vertexShader:`${xe} attribute vec4 a,c; varying vec2 q; varying vec4 k; void main(){ float R=a.z*5.; q=position.xy*R; k=vec4(c.rgb,a.z); gl_Position=vec4((a.xy+q-F0)/FS*2.-1.,0.,1.); }`,fragmentShader:"precision highp float; varying vec2 q; varying vec4 k; void main(){ float h=k.a, d=dot(q,q)+h*h; gl_FragColor=vec4(k.rgb*h*h*h/(d*sqrt(d))*max(0.,1.-dot(q,q)/(h*h*25.)),1.); }"}));u.frustumCulled=!1,this.ss=new Mi,this.ss.add(u)}this.nl=0,this.tops=i?.tops??new Mi,this.still=dr(o,c,{format:pi}),this.old=!0,this.tick=0,this.fresh=!0,gt.fC??=_s(null),this.sh=this.H[0].texture,this.bind(),this.max={blending:Xe,blendEquation:vc,blendSrc:we,blendDst:we,depthTest:!1,depthWrite:!1,toneMapped:!1,side:qe}}bind(){gt.fA.value=this.A,gt.fB.value=this.B,gt.fF.value=this.F.textures[0],gt.fW.value=this.F.textures[1],gt.fS.value=this.sh,gt.fI.value=this.I,gt.fC.value=this.C.texture,gt.fL.value=this.L.texture}light(t,e,i,s,r,a){if(this.nl>63)return;let l=this.nl++;this.sa.setXYZW(l,t,e,i,0),this.sc4.setXYZW(l,s,r,a,1)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}load(t){let e=t.s;e.x.pack();let i=27648*4;this.A.image.data.set(e.half.subarray(0,i)),this.B.image.data.set(e.half.subarray(i,2*i)),this.A.needsUpdate=this.B.needsUpdate=!0,this.coming(t)}coming(t){let e=t.t,i=Math.floor((e+pr*Vo.dt*.92)/Vo.dt),s=t._in??={row:-1,ver:0,d:new Uint16Array(Na*pr*4)};(s.row<0||s.ver!==t.ver||s.row>i+9)&&(s.ver=t.ver,s.row=Math.floor(e/Vo.dt)-8);let r=this.I.image.data!==s.d;if(r&&(this.I.image.data=s.d),s.row<i){let a=this.line,l=t.s.in,o=s.d;a.set(l);let c=0;for(;s.row<i&&c++<300;){s.row++,t.sea(s.row*Vo.dt);let h=(s.row%pr+pr)%pr;for(let d=0;d<Na;d++){let u=l[1+Math.round(d/(Na-1)*143)];o[(h*Na+d)*4]=Fr.toHalfFloat(u)}}l.set(a),this.I.needsUpdate=!0}else r&&(this.I.needsUpdate=!0);gt.inT.value.set(e,1/(pr*Vo.dt),0,0)}update(){let t=this.r,e=this.other??this,i=this.other?this.other.quick:this.quick,s=t.autoClear;t.autoClear=!1,this.pass(this.soft,this.F),this.old&&(this.old=!1,this.pass(this.none,this.still),t.render(this.tops,this.cam));let[r,a,l]=this.H;this.pass(this.copy,r),this.tone.uniforms.t.value=this.still.texture,Object.assign(this.tone,this.max),this.pass(this.tone,r),this.tone.blending=Bi,i?.children.length&&(t.setRenderTarget(r),t.render(i,this.cam)),this.tone.uniforms.t.value=r.texture,this.pass(this.tone,this.C);let o=e.nl>0||gt.night.value>0;if(gt.litK.value=o?1:0,o&&(this.L.texture.generateMipmaps=!e.nl,this.pass(this.emit,this.L)),e.nl&&(e.sg.instanceCount=e.nl,e.sa.needsUpdate=e.sc4.needsUpdate=!0,this.L.texture.generateMipmaps=!0,t.setRenderTarget(this.L),t.render(e.ss,this.cam)),e.nl=0,this.tick++&1&&!this.fresh){t.setRenderTarget(null),t.autoClear=s;return}this.fresh=!1;let c=gt.sunDir.value,h=Math.hypot(c.x,c.z),d=c.y/h,u=this.jump.uniforms,p=144*.0625/r.width*1.15,v=r,x=a,f=p;for(let m=0;m<5;m++)u.t.value=v.texture,u.d.value.set(c.x/h*f/(144*.0625),c.z/h*f/(192*.0625)),u.k.value=d*f,u.l.value=f,this.pass(this.jump,x),v=x,x=x===a?l:a,f*=m===0?3.4:3.6;gt.fS.value=this.sh=v.texture,t.setRenderTarget(null),t.autoClear=s}setFine(t){let e=144*t,i=192*t;if(this.F.width!==e){for(let s of[this.F,...this.H,this.still])s.setSize(e,i);this.old=!0}}},Bf={VS:"varying float hy; vec4 onto(vec3 p){ hy=p.y; return vec4((p.xz-F0)/FS*2.-1.,0.,1.); }",FS:"precision highp float; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"},mr="uniform sampler2D fS,fC,fF,fL; uniform float litK; vec3 lamps(vec2 p){ if(litK<.5) return vec3(0.); vec2 q=(p-F0)/FS, o=max(abs(q-.5)-.5,0.)*FS; return (texture2D(fL,q).rgb+textureLod(fL,q,2.3).rgb*.75+textureLod(fL,q,4.).rgb*.5)*exp(-dot(o,o)*.42-length(o)*.25); } float sunny(vec3 p,float soft){ vec2 d=sunDir.xz/max(length(sunDir.xz),.01), a=(p.xz-F0-FS)/min(d,-.001)*-1., b=(F0-p.xz)/max(d,.001); float t=max(max(max(a.x*step(d.x,0.),a.y*step(d.y,0.)),max(b.x*step(0.,d.x),b.y*step(0.,d.y))),0.); vec2 q=(p.xz+d*(t+.02*step(.0001,t))-F0)/FS; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return 1.; vec2 s=texture2D(fS,q).xy; s.x-=t*sunDir.y/max(length(sunDir.xz),.01); s.y+=t; return 1.-smoothstep(.004,.018+.055*s.y*1.+soft,s.x-p.y); }";var Wo=async(n,t=!1,e=2)=>{let i=await createImageBitmap(await(await fetch(n+ys)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new Gn(i);return s.flipY=!1,s.wrapS=s.wrapT=cs,s.minFilter=di,s.generateMipmaps=!0,s.anisotropy=e,t&&(s.colorSpace=ui),s.needsUpdate=!0,s};function jp(n=512){let t=11,e=()=>(t=t*16807%2147483647)/2147483647,i=new Float32Array(n*n);for(let c=10,h=1;c<200;c*=2,h*=.56){let d=new Float32Array(c*c);for(let x=0;x<c*c;x++){let f=e();d[x]=f*f*(.4+f)}let u=new Float32Array(n),p=new Int32Array(n),v=new Int32Array(n);for(let x=0;x<n;x++){let f=x*c/n,m=Math.floor(f),_=f-m;p[x]=m,v[x]=(m+1)%c,u[x]=_*_*(3-2*_)}for(let x=0,f=0;x<n;x++){let m=p[x]*c,_=v[x]*c,y=u[x];for(let S=0;S<n;S++,f++){let E=u[S],M=p[S],g=v[S];i[f]+=h*((d[m+M]*(1-E)+d[m+g]*E)*(1-y)+(d[_+M]*(1-E)+d[_+g]*E)*y)}}}let s=new Uint8Array(n*n*4),r=n-1,a=(c,h)=>i[(h&r)*n+(c&r)],l=c=>Math.max(0,Math.min(255,c));for(let c=0,h=0;c<n;c++)for(let d=0;d<n;d++)s[h++]=l(127.5+(a(d+1,c)-a(d-1,c))*300),s[h++]=l(127.5+(a(d,c+1)-a(d,c-1))*300),s[h++]=l(a(d,c)*118),s[h++]=255*e();let o=new Ti(s,n,n,Sn);return o.wrapS=o.wrapT=cs,o.magFilter=Ge,o.minFilter=di,o.generateMipmaps=!0,o.anisotropy=2,o.needsUpdate=!0,o}function tm(n=256){let t=23,e=()=>(t=t*16807%2147483647)/2147483647,i=new Uint8Array(n*n*4),s=new Float32Array(n*n);for(let a=0;a<4;a++){s.fill(0);for(let l=8,o=.62;l<100;l*=2,o*=.45){let c=new Float32Array(l*l);for(let h=0;h<l*l;h++)c[h]=e();for(let h=0,d=0;h<n;h++){let u=h*l/n,p=Math.floor(u),v=u-p,x=v*v*(3-2*v),f=p*l,m=(p+1)%l*l;for(let _=0;_<n;_++,d++){let y=_*l/n,S=Math.floor(y),E=(S+1)%l,M=y-S,g=M*M*(3-2*M);s[d]+=o*((c[f+S]*(1-g)+c[f+E]*g)*(1-x)+(c[m+S]*(1-g)+c[m+E]*g)*x)}}}for(let l=0;l<n*n;l++)i[l*4+a]=Math.max(0,Math.min(255,(s[l]/1.08-.5)*1.35*255+127.5))}let r=new Ti(i,n,n,Sn);return r.wrapS=r.wrapT=cs,r.magFilter=Ge,r.minFilter=di,r.generateMipmaps=!0,r.anisotropy=1,r.needsUpdate=!0,r}async function qo(n,t){let e=await(await fetch(n+ys)).blob(),i=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),s=new DataView(i),r=s.getUint32(0,!0),a={},l=4,o=[];for(let h=0;h<r;h++)o.push([s.getUint32(l,!0),s.getUint32(l+4,!0),s.getFloat32(l+8,!0)]),l+=12;let c=()=>{l+=(4-l%4)%4};return o.forEach(([h,d,u],p)=>{let v=new hn,x=new Int16Array(i,l,h*3);l+=h*6,c();let f=new Int8Array(i,l,h*4);l+=h*4;let m=new Uint8Array(i,l,h);l+=h,c();let _=new Uint16Array(i,l,d*3);l+=d*6,c();let y=new Int8Array(h*4),S=new Uint8Array(h*4),E=new Uint8Array(f.buffer,f.byteOffset,h*4);for(let M=0;M<h;M++)y[M*4]=f[M*4],y[M*4+1]=f[M*4+1],y[M*4+2]=f[M*4+2],S[M*4]=E[M*4+3],S[M*4+1]=m[M];v.setAttribute("position",new Be(x,3,!0)),v.setAttribute("nor",new Be(y,4,!0)),v.setAttribute("ak",new Be(S,4,!1)),v.setIndex(new Be(_,1)),v.userData.s=u,a[t[p]]=v}),a}var xh=n=>{let t=a=>a-Math.floor(a),e=t(n[0]*.1031),i=t(n[1]*.1031),s=e,r=e*(i+33.33)+i*(s+33.33)+s*(e+33.33);return e+=r,i+=r,s+=r,t((e+i)*s)},vh=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=l=>l*l*(3-2*l),r=s(n-e),a=s(t-i);return(xh([e,i])*(1-r)+xh([e+1,i])*r)*(1-a)+(xh([e,i+1])*(1-r)+xh([e+1,i+1])*r)*a},Xo=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},$o=(n,t)=>{let e=Math.hypot(Math.max(0,Math.abs(n)-4.5)/5.4,Math.max(0,t-4)/6.4);return e+(vh(n*.33+5,t*.33+5)-.5)*.34*Xo(0,.35,e)},gr=(n,t)=>{let e=$o(n,t),i=Math.max(0,t-4);return Xo(0,.42,i/6.4)*(.16+.62*vh(n*.42+3,t*.42+3)+.12*vh(n*1.3,t*1.3))*(1-Xo(.45,.92,e))+(vh(n*.7,t*.7)-.5)*.1*Xo(0,.3,e)-2.3*Xo(.46,1.3,e)};var Ms=n=>({value:n}),em=`uniform sampler2D fI; uniform vec4 inT; const float AL=.055;
float dep(float s){ return .36+tide+.04+AL*min(s,90.); }
/* what the wave looks like s metres before the field: height, slope towards the land */
vec2 swell(float x,float s,float lag){ float D0=dep(0.), dp=dep(s), T=(2./(AL*3.132))*(sqrt(dp)-sqrt(D0)), u=(x+4.5)/9.; float a=smoothstep(16.6,12.,T); vec2 q=vec2(clamp(u,.01,.99),(inT.x+T-lag)*inT.y); float h=texture2D(fI,q).r, g=texture2D(fI,q+vec2(0.,.12*inT.y)).r, k=pow(D0/dp,.25)*a; return vec2(h,-(g-h)/.12/(3.132*sqrt(dp)))*k; }
/* how the ground goes on outside: low dunes, then down into the sea; r: 0 at the field, 1 where the water begins */
uniform sampler2D fG; vec4 island(vec2 p){ return textureLod(fG,(p-vec2(-16.,-8.))/vec2(32.,28.),0.); }
/* how much of the field's own water still counts here */
float own(vec2 p){ return 1.-smoothstep(0.,1.,max(max(0.,abs(p.x)-4.5)/mix(5.,.8,smoothstep(-1.8,.8,p.y)),max(0.,p.y-4.)/.8)); }`;function G2(){let e=new Uint16Array(229376),i=Fr.toHalfFloat,s=.06;for(let a=0,l=0;a<224;a++)for(let o=0;o<256;o++){let c=-16+(o+.5)/256*32,h=-8+(a+.5)/224*28,d=gr(c,h);e[l++]=i(d),e[l++]=i((gr(c+s,h)-gr(c-s,h))/(2*s)),e[l++]=i((gr(c,h+s)-gr(c,h-s))/(2*s)),e[l++]=i($o(c,h))}let r=new Ti(e,256,224,Sn,Wn);return r.magFilter=r.minFilter=Ge,r.needsUpdate=!0,r}function nm(n,t){gt.fG.value=G2();let e=[],i=[],s=[60,40,28,21,17,14.5];for(let u=13;u>4.6;u-=.42)s.push(u);for(let u of s)e.push(-u);for(let u=0;u<=144;u++)e.push(-4.5+u*.0625);for(let u of s.reverse())e.push(u);for(let u of[4e3,1800,800,420,240,150,105,84,70,60,52,46,41,37,33.6,30.6])i.push(-u);for(let u=28;u>14;u-=.75)i.push(-u);for(let u=14;u>8.05;u-=.3)i.push(-u);for(let u=0;u<=192;u++)i.push(-8+u*.0625);for(let u=4.28;u<14.5;u+=.34)i.push(u);for(let u of[15.5,17,19,22,26,32,40,52,70,95,140,220,400,800,1800,4e3])i.push(u);let r=e.length,a=i.length,l=new Float32Array(r*a*3),o=new Uint32Array((r-1)*(a-1)*6);for(let u=0,p=0;u<a;u++)for(let v=0;v<r;v++)l[p++]=Math.abs(i[u])>60?e[v]*(1+(Math.abs(i[u])-60)/40):e[v],l[p++]=i[u],l[p++]=0;for(let u=0,p=0;u<a-1;u++)for(let v=0;v<r-1;v++){let x=u*r+v,f=x+1,m=x+r,_=m+1;v+u&1?(o[p++]=x,o[p++]=m,o[p++]=f,o[p++]=f,o[p++]=m,o[p++]=_):(o[p++]=x,o[p++]=m,o[p++]=_,o[p++]=x,o[p++]=_,o[p++]=f)}let c=new hn;c.setAttribute("position",new Be(l,3)),c.setIndex(new Be(o,1));let h=new ge({uniforms:{...gt,tn:Ms(t.sandn),tc:Ms(t.sandc),rub:Ms(t.rub),lace:Ms(t.foam),rip:Ms(t.rip),noi:Ms(t.noi),gui:Ms(0),br:Ms(new fe(0,0,.22,0)),brc:Ms(new nt(1,1,1))},defines:{FINE:1},vertexShader:`${xe} uniform sampler2D fF,fW; ${em} varying vec3 P; varying float sf; void main(){ vec2 p=position.xy, q=fuv(p); vec4 A=textureLod(fF,q,0.), B=textureLod(fW,q,0.); float s=-8.-p.y, w=smoothstep(-.006,.006,B.x), y; y=mix(A.a,A.r+B.x+B.w*.020*(vn(p*17.+time*3.)-.2),w); float o=own(p); if(o<1.&&s<0.){ float g=A.a+island(p).r, e=tide+.012*sin(p.x*1.1+time*.8)+.010*sin(p.y*.9-time*.6); y=mix(max(g,e),y,o); } sf=y; if(s>0.){ float e=tide+swell(p.x,s,0.).x+(vn(p*.35+vec2(0.,time*.5))-.5)*.05*smoothstep(0.,6.,s); y=mix(e,y,smoothstep(1.1,0.,s)); } P=vec3(p.x,y,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${xe} ${mr} ${em} uniform sampler2D fW,fA,fB,tn,tc,rub,lace,rip,noi; uniform float gui; uniform vec4 br,gul[2]; uniform vec3 brc; float wing(vec2 p,vec4 g){ if(g.w<=0.) return 0.; vec2 q=p-g.xy, d=normalize(vec2(1.,g.z)); q=vec2(dot(q,d),dot(q,vec2(-d.y,d.x))); float w=smoothstep(.72,.30,abs(q.y))*smoothstep(.13,.03,abs(q.x+abs(q.y)*.12)-.02), b=smoothstep(.30,.10,abs(q.x))*smoothstep(.10,.03,abs(q.y)); return max(w,b); } varying vec3 P; varying float sf;
		vec3 sky(vec3 r){ vec3 c=clear(r); float y=max(r.y,0.); vec2 q=r.xz/(y+.22); float a=texture2D(noi,q*.14+vec2(time*.0015,0.)).r; c=mix(c,c*.66+(sunC*.150+skyC*.55),smoothstep(.45,.85,a)*smoothstep(.03,.30,y)*.55); return c; }
		float sw; float cover(float l,float f){ return smoothstep(l*.96-.05-sw,l*.96+.07+sw,f); }
		void main(){ vec3 r=P-eye; float L=length(r); vec3 v=r/L; float s=-8.-P.z, out1=max(max(abs(P.x)-4.5,P.z-4.),s); vec2 wp=P.xz; if(out1>0.) wp.y+=(vn(P.xz*vec2(.8,.3))-.5)*min(1.2,.35*out1)*step(s,0.); vec2 uv=fuv(wp);
			vec4 G_=vec4(0.), B=texture2D(fW,uv), T=texture2D(fB,uv); vec4 M3=texture2D(noi,P.xz*.23); float d=B.x, fo=B.w, ow=1., rr=0.; if(P.z<-.6) fo=mix(fo,texture2D(fW,fuv(wp+(M3.rg-.5)*vec2(1.15,.7)+(M3.ba-.5)*.25)).w,smoothstep(-.6,-2.,P.z)); vec2 ws=B.yz, vel=T.yz; float px=max(L*.0011,.0004); sw=smoothstep(9.,34.,L)*.55;
			if(s>0.){ vec2 e=swell(P.x,s,0.), e1=swell(P.x,s,.55), e2=swell(P.x,s,1.3); float dp=dep(s), k=smoothstep(1.1,0.,s), br=smoothstep(.34,.62,max(e.x,0.)/dp)*1.2+max(smoothstep(.30,.60,e1.x/dp)*.85,smoothstep(.30,.60,e2.x/dp)*.60); float bo=smoothstep(.66,.92,vn(P.xz*vec2(.13,.62)+vec2(0.,time*.30))*.72+vn(P.xz*vec2(.7,2.9)+vec2(5.,time*.42))*.38)*smoothstep(26.,7.,s)*.26; ws=mix(vec2(0.,e.y),ws,k); d=mix(tide+e.x-(tide-dp),d,k); fo=mix(max(br*(.55+.6*vn(P.xz*vec2(1.1,2.3)+vec2(3.,time*.4))),bo),fo,k); vel=mix(vec2(0.,.25),vel,k); }
			if(out1>0.&&s<0.){ ow=own(P.xz); G_=island(P.xz); rr=G_.a; if(ow<1.){ float gy=texture2D(fF,uv).a+G_.r, e=tide+.012*sin(P.x*1.1+time*.8)+.010*sin(P.z*.9-time*.6), dd=e-gy, sr=.5+.5*sin(time*.7+M3.r*5.); d=mix(dd,d,ow); fo=mix(smoothstep(.16,.0,dd)*(.35+.5*sr)*smoothstep(-.02,.0,dd)+smoothstep(.75,.95,M3.g+M3.b*.4)*.12*smoothstep(.2,1.,dd),fo,ow); ws*=ow; vel=mix(vec2(.10,-.08),vel,ow); } }
			float wc=smoothstep(0.,.0055+px*.6,d), shin=0.;
			// small waves on the water
			float sp=length(vel), lo=1./(1.+L*.05); vec2 dr=vel*.35+vec2(.10,.16); float ph=fract(time*.42), p2=fract(ph+.5), pw=abs(ph*2.-1.); vec2 wn=vec2(0.);
			if(d>-.02){ vec2 o=dr*(ph-.5)*2.2, o2=dr*(p2-.5)*2.2; vec2 a=mix(texture2D(rip,(P.xz-o)*.62).xy,texture2D(rip,(P.xz-o2)*.62+.37).xy,pw)-.5, b=mix(texture2D(rip,(P.zx-o.yx)*1.9).yx,texture2D(rip,(P.zx-o2.yx)*1.9+.61).yx,pw)-.5; wn=(a*1.25+b*.80)*(.30+.55*min(sp,1.6))*smoothstep(.002,.10,d); if(s>-1.||rr>.9){ vec2 q=P.xz*vec2(.115,.17)+vec2(0.,time*.05), q2=P.xz*vec2(.031,.047)+vec2(time*.006,time*.014); float k=max(smoothstep(-1.,4.,s),smoothstep(.9,1.8,rr)); wn+=((texture2D(rip,q).xy-.5)*1.25+(texture2D(rip,q2.yx).yx-.5)*1.15)*k*mix(1.,.55,smoothstep(20.,300.,L)); } }
			vec3 nw=normalize(vec3(-ws.x*.92-wn.x*.42,1.,-ws.y*.92-wn.y*.42));
			// the place on the ground that is seen here
			vec2 p=P.xz; float under=max(d,0.); if(under>0.){ vec3 t=refract(v,nw,.752); p+=clamp(t.xz/max(-t.y,.25)*under,-.6,.6); } vec2 us=out1>0.?uv:fuv(p);
			vec4 A=texture2D(fF,us), S=texture2D(fA,us); bool deep=s>1.6||rr>1.55; float near=under<.22?1.:0.; vec2 g=A.yz; float m=S.g, rg=S.a, fk=max(S.b,0.), tb=max(-S.b,0.); g+=G_.gb; if(s>.5){ rg=0.; m=1.; g=vec2(0.,AL); } if(ow<1.){ float dy=P.y-tide, k=1.-ow; rg=mix(rg,.88*smoothstep(.10,.30,dy),k); m=mix(m,mix(1.,.10,smoothstep(.03,.22,dy)),k); fk=mix(fk,.62,k); }
			// Dampness spreads beyond the simulation cell where the last wave stopped.
            if (out1<0. && s<=0. && under<.01) {
                vec2 dx=vec2(.084/FS.x,0.), dz=vec2(0.,.084/FS.y);
                float fringe=.25*(textureLod(fA,us+dx,0.).g+textureLod(fA,us-dx,0.).g+
                                  textureLod(fA,us+dz,0.).g+textureLod(fA,us-dz,0.).g);
                m=mix(m,fringe,.54);
            }
            float dry=1.-smoothstep(.15,.80,m), fresh=1.-smoothstep(.22,.56,fk), am=rg*(1.-.85*smoothstep(.62,.95,m)), film=smoothstep(.80,.985,m);
			vec4 N1=vec4(.5), N2=N1, Q=N1, Q2=N1, M1=N1, M2=N1; float gr=.5; vec2 g2=vec2(0.); vec3 a1=vec3(0.), a2=a1; if(!deep){ N1=texture2D(tn,p/3.); a1=texture2D(tc,p/3.).rgb; M1=texture2D(noi,p*.13); a2=a1; if(near>.5){ N2=texture2D(tn,p.yx/1.13+.31); a2=texture2D(tc,p.yx/1.13+.31).rgb; Q=texture2D(rub,p*.62); Q2=texture2D(rub,p.yx*1.9); if(L<16.){ gr=texture2D(rub,p*7.3).a; g2=vec2(gr,texture2D(rub,p.yx*6.1).a)-.5; } } } vec2 dt=(N1.xy-.5)*3.2*(1.-fresh*.75)*am+(Q.xy-.5)*2.6*am*fresh+(Q2.xy-.5)*(1.1*am+.12)+(N2.yx-.5)*(.25*am+.16*(1.-film)); dt+=g2*(.34*(1.-film)+.03)*smoothstep(16.,3.,L);
			vec3 n=normalize(vec3(-g.x-dt.x*.92,1.,-g.y-dt.y*.92)), ng=normalize(vec3(-g.x,1.,-g.y)); float H=A.a+G_.r, h3=textureLod(fC,us-g/(length(g)+.7)*.32*step(out1,0.)/FS,2.2).r, /* what stands higher over there, where the ground looks to, takes light away */ cav=out1>0.?1.:clamp(1.-max(0.,h3-H-.01)*2.6,.25,1.)*clamp(1.+(H-A.r)*7.,.70,1.12);
			// inside a ditch: light comes in from above and from the sand on the other side; the ground lies there in layers
			float zz=p.y, old=zz<-1.5?-.02+(zz+1.5)*.062:zz<1.4?-.02+(zz+1.5)*.074:.1946+(zz-1.4)*.052, down=old-A.r, dg=out1>0.||s>0.?0.:smoothstep(.02,.20,down), dk=0.; vec3 bo=vec3(0.); if(dg>.0){ float e=max(0.,h3-H), lo=old-textureLod(fF,us-g/(length(g)+.5)*.17/FS,0.).r, lo2=old-textureLod(fF,us-g/(length(g)+.5)*.33/FS,0.).r; dk=max(smoothstep(.10,.80,down),smoothstep(.22,.72,max(lo,lo2))*smoothstep(.0,.16,down)); /* a deep ditch is dark, also where one sees only its upper edge */ cav=mix(cav,clamp(1.05/(1.+e*2.),.42,1.)*clamp(1.+(H-A.r)*7.,.74,1.12)*(1.-.42*dk),dg); bo=vec3(.20,.145,.090)*sunC*(.30+.70*sunDir.y)*dg*(1.-.75*dk); }
			vec3 alb=mix(a1,a2,.35+.4*M1.r); alb*=.96+.27*(M1.g-.5)+.17*(M1.b-.5); alb=mix(alb*vec3(1.10,1.02,.925),pow(alb,vec3(1.27))*vec3(.70,.665,.62),1.-dry); alb*=mix(1.,.70,film); alb=mix(alb,alb*.90,fresh*dry); if(dg>.0){ float ly=texture2D(noi,vec2(p.x*.035+p.y*.05,H*1.35+p.x*.012)).g, l2=texture2D(noi,vec2(p.x*.09,H*3.7+p.y*.03)).r; alb*=mix(vec3(1.),mix(vec3(.80,.77,.73),vec3(1.10,1.07,1.02),smoothstep(.36,.62,ly*.7+l2*.3)),dg*.85)*mix(vec3(1.),vec3(.44,.39,.35),dg*dk); } if(ow<1.){ float gs=smoothstep(.62,.86,H-tide+(M1.g-.5)*.5)*smoothstep(1.05,.75,rr)*(1.-ow); alb=mix(alb,mix(vec3(.085,.135,.030),vec3(.20,.22,.062),M1.b)*(.65+.7*Q.b),gs*.9); }
			float sh=sunny(vec3(p.x,H,p.y),px)*(1.-.62*max(wing(p,gul[0]),wing(p,gul[1]))), nl=dot(n,sunDir), lt=sh*smoothstep(-.03,.12,dot(ng,sunDir)); float df=max(nl,0.)*(.90+.25*pow(abs(1.-max(dot(n,-v),0.)),3.)); vec3 hv=normalize(sunDir-v); vec3 su=sunC*lt, am2=(skyC*(.48+.52*n.y)+gndC*(.26+.26*(1.-n.y)))*cav*mix(.77,1.,smoothstep(.25,1.,cav));
			vec3 T1=vec3(1.), ca=vec3(1.); if(under>.004){ float ps=under*(1./max(-refract(v,vec3(0.,1.,0.),.752).y,.3)+1.25); T1=exp(-vec3(3.95,1.18,.67)*ps*mix(1.,.70,smoothstep(-4.,-.6,P.z))); vec2 cu=p*.92+wn*.05; float c1=texture2D(lace,cu+vec2(time*.035,time*.021)).b, c2=texture2D(lace,cu.yx*1.17-vec2(time*.027,-time*.033)).b; float cs=min(c1,c2); cs=cs*cs*5.2+.40; ca=vec3(mix(1.,cs,smoothstep(.015,.12,under)*mix(.22,1.,smoothstep(.50,.10,under))*smoothstep(.15,.75,texture2D(noi,p*.047+vec2(time*.004,0.)).g+.12)*(1.-smoothstep(.5,1.1,fo)))); }
			float mu=smoothstep(.005,.036,tb); fo*=1.-.74*mu; vec3 lm=lamps(P.xz); vec3 c=alb*(su*df*ca+am2+bo+lm*(.55+.45*n.y)); float gl=smoothstep(.972,1.,fract(gr*7.3+dot(v,vec3(23.,41.,31.))))*smoothstep(14.,2.,L)*dry; c+=su*gl*pow(max(dot(n,hv),0.),6.)*.9*step(under,.001);
			// what the water holds: its own colour, sand carried along
			vec3 lw=sunC*.20*sh*(.4+sunDir.y)+skyC*.95+lm*.55; lw=mix(lw,vec3(dot(lw,vec3(.33)))*vec3(.94,1.,1.05),.55); if(under>0.){ float tu=1.-exp(-tb*95.-under*.25*smoothstep(2.,-4.,s)); vec3 bc=mix(vec3(.014,.275,.265),vec3(.006,.085,.165),smoothstep(.25,1.1,under+max(0.,s)*.06))*lw*1.55; c=c*T1*smoothstep(1.6,-1.4,s)*smoothstep(1.55,1.2,rr)+bc*(1.-T1); c=mix(c,mix(vec3(.46,.37,.25),vec3(.27,.155,.072),mu)*lw*1.15,tu*mix(.85,.95,mu)); c=mix(c,vec3(.44,.56,.54)*lw*1.25,(1.-exp(-max(fo,0.)*1.1))*smoothstep(.0,.10,under)*.60); }
			// a film of water or the water's face: what it mirrors
			float gw=max(wc,film*(1.-.75*am)*.92); if(gw>.01){ vec3 nf=wc>.5?nw:normalize(vec3(-g.x-dt.x*.16,1.,-g.y-dt.y*.16)); nf=normalize(mix(nf,vec3(0.,1.,0.),smoothstep(8.,120.,L)*.55)); vec3 rf=reflect(v,nf); rf.y=abs(rf.y)+.012; rf=normalize(rf); float co=max(dot(nf,-v),0.), F=.02+.98*pow(abs(1.-co),5.); F*=1.-smoothstep(.3,1.1,fo)*.7; // A wind-roughened surface reflects a broad sky lobe under the sun glint.
            float grazing=1.-clamp(co,0.,1.);
            float rough=mix(.24,.08,wc)+.12*min(1.,fo);
            vec3 rc=mix(sky(rf),horC,rough*grazing);
            float scatter=pow(max(dot(v,sunDir),0.),4.)*smoothstep(.04,.32,under)*(1.-smoothstep(.35,1.2,under));
            c+=vec3(.055,.36,.29)*sunC*sh*scatter*max(0.,1.-nf.y)*2.4;
             float oc=0.; if(P.z>-2.6&&abs(P.x)<3.5&&out1<0.&&F*gw>.03){ float y0=max(sf,H)+.02; for(int i=1;i<5;i++){ float t=.10*float(i*i)*.85+.05; vec3 q=vec3(P.x,y0,P.z)+rf*t; oc=max(oc,smoothstep(-.02,.06,textureLod(fC,fuv(q.xz),.5+float(i)*.3).r-q.y)); } } rc=mix(rc,vec3(.42,.33,.23)*(sunC*.10+skyC*.8),oc); float ro=wc>.5?mix(420.,110.,smoothstep(4.,60.,L)):70., sg=pow(max(dot(nf,hv),0.),ro)*(ro+8.)*.040; c=c*(1.-F*gw)+rc*F*gw+sunC*sh*sg*F*gw*(wc>.5?8.:2.2*smoothstep(1.1,.3,length(g)))*(1.-oc); float halo=pow(max(dot(nf,hv),0.),26.);
            c+=sunC*sh*gw*(1.-oc)*halo*(.024+.14*grazing);
            shin=F*gw; }
			// foam
			float ff=fo+.34*smoothstep(.030,.004,d)*smoothstep(-.001,.004,d)*smoothstep(.10,.5,sp)*step(s,0.); if(ff>.015){ vec2 fv=vel*min(1.,1.25/max(sp,.01)); float r1=fract(time*.70), r2=fract(r1+.5), rw=abs(r1*2.-1.); vec2 o=fv*(r1-.5)*1.35, o2=fv*(r2-.5)*1.35; const mat2 R=mat2(.891,-.454,.454,.891); vec2 wq=M3.rg*.17+(s>2.?texture2D(noi,P.xz*.043).rg*1.9:vec2(0.)); vec3 l1=texture2D(lace,R*(P.xz-o+wq)*1.02).rgb, l2=texture2D(lace,R*(P.xz-o2+wq)*1.02+.43).rgb, l3=texture2D(lace,R*(P.zx-o.yx+wq)*2.1).rgb, l4=texture2D(lace,R*(P.zx-o2.yx+wq)*2.1+.2).rgb; float f1=ff*mix(.70,1.28,M3.b*.65+M3.a*.35); float fa=f1*.85, k=mix(max(cover(l1.r,f1)*(.50+.50*cover(l3.r,f1*1.7)),cover(l3.r,fa)*.62),max(cover(l2.r,f1)*(.50+.50*cover(l4.r,f1*1.7)),cover(l4.r,fa)*.62),rw); float bu=mix(l3.g,l4.g,rw), lu=mix(l1.r,l2.r,rw), th=smoothstep(.2,1.1,ff); vec2 fg=ws*.8+((texture2D(rub,(P.xz-o)*1.3).xy-.5)*1.15*th+(texture2D(rip,(P.xz-o2)*1.4).xy-.5)*.75)*mix(1.,.6,eve); vec3 fn=normalize(vec3(-fg.x,1.,-fg.y)); float fs=sunny(vec3(P.x,max(P.y,H)+.012,P.z),px), fl=max(dot(fn,sunDir),0.)*.80+.20*max(sunDir.y,.12); vec3 fc=vec3(.86,.875,.87)*(sunC*fs*fl*(.80+.25*bu)+(skyC*(.72+.35*fn.y)+gndC*.25)*(.80+.25*bu)*mix(1.,cav,.5)+lm*.75)*(1.-.32*night); fc+=vec3(.045,.37,.58)*night*(.14+.95*min(sp,1.5))*(.35+.65*bu)*.95*step(-.02,d); k*=mix(.80,1.,th); k*=mix(.80+.20*bu,1.,th); if(d<.001) k*=.72*smoothstep(1.5,.6,length(g)); /* water that carries much earth has brown foam, and less of it */ fc*=mix(vec3(1.),vec3(.94,.78,.58),mu); c=mix(c,fc,clamp(k,0.,.97)); }
			if(gui>.01){ vec2 q=abs(P.xz-vec2(0.,1.36))-vec2(1.55,1.22); float b=length(max(q,0.))+min(max(q.x,q.y),0.)-.25, w=.022+L*.0012, al=abs(P.x)*1.05-P.z; c=mix(c,vec3(1.,.97,.88)*(.9+sunC.g*.5),gui*step(P.z,2.0)*smoothstep(w,w*.5,abs(b))*smoothstep(-.25,.05,sin(al*13.+time*3.5))*.92); }
			if(br.w>0.){ float q=length(P.xz-br.xy)-br.z, w=.010+L*.0012, a=atan(P.z-br.y,P.x-br.x); c=mix(c,brc*(.8+sunC.g*.45),br.w*(smoothstep(w,w*.35,abs(q))*(.55+.45*step(.0,sin(a*12.+time*2.)))*.85+smoothstep(0.,-br.z,q)*.0+smoothstep(.0,-.02,q)*.07)); }
			gl_FragColor=vec4(airy(c,P),1.); }`}),d=new ie(c,h);return d.frustumCulled=!1,n.add(d),{me:d,mat:h}}function im(n){let t=new ie(new We(2,2),new ge({uniforms:{...gt,inv:Ms(new ze)},depthWrite:!1,toneMapped:!1,vertexShader:"uniform mat4 inv; varying vec3 d; void main(){ vec4 a=inv*vec4(position.xy,1.,1.); d=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`${xe} varying vec3 d; float fb(vec2 p){ float a=0., k=.5; for(int i=0;i<5;i++){ a+=k*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; k*=.5; } return a; }
		void main(){ vec3 v=normalize(d); float y=v.y; vec3 c=clear(vec3(v.x,max(y,0.),v.z)); vec2 q=v.xz/(max(y,0.)+.13); float w=fb(q*vec2(.5,.9)+vec2(time*.004,0.)), a=fb(q*vec2(.8,1.9)+w*1.4+vec2(time*.006,2.)); float cl=smoothstep(.46,.80,a)*smoothstep(.0,.10,y); float s=max(dot(v,sunDir),0.); vec3 lit=sunC*(.21+.22*pow(s,6.)+.16*pow(s,40.))+skyC*.80+horC*.32; float dk=smoothstep(.5,.95,a); lit+=sunC*.38*pow(s,9.)*(1.-dk)*smoothstep(.46,.57,a); c=mix(c,lit*(1.-.46*dk),cl*.84); float cu=smoothstep(.50,.62,fb(vec2(atan(v.x,-v.z)*7.,y*26.)+vec2(time*.004,0.))-.9*abs(y-.055)*7.)*step(0.,y); c=mix(c,(sunC*(.24+.35*pow(s,5.))+skyC*.85+horC*.35)*.98,cu*.80);
			if(y<.17){ float an=atan(v.x,v.z); vec3 hz=clear(normalize(vec3(v.x,.03,v.z))), li=sunC*.055+skyC*.62; float n1=fb(vec2(an*2.1+1.7,4.2)), n2=fb(vec2(an*11.+3.,1.)), h1=.105*smoothstep(.40,.86,n1)*(.72+.5*n2)+.004; c=mix(c,mix(hz,vec3(.62,.50,.52)*li,.40+.22*smoothstep(0.,h1,y)*(1.-n2*.7)),smoothstep(h1+.0016,h1-.0016,y)*step(.42,n1)); float n3=fb(vec2(an*3.7+9.3,7.7)), h2=.052*smoothstep(.50,.80,n3)*(.6+.8*fb(vec2(an*21.,5.))); vec3 gc=mix(vec3(.60,.46,.40),vec3(.20,.27,.15),smoothstep(.35,.7,fb(vec2(an*34.,y*160.))+y*9.-.1)); c=mix(c,mix(hz,gc*li*1.15,.62),smoothstep(h2+.0012,h2-.0012,y)*step(.52,n3)); }
			float dd=dot(v,sunDir); float mo=night*step(.001,sunC.b); c+=sunC*(smoothstep(.99955,.99985,dd)*mix(30.,7.,mo)*(1.-mo*.35*vn(v.xy*260.))+pow(max(dd,0.),1400.)*mix(2.2,.8,mo)+pow(max(dd,0.),120.)*mix(.10,.05,mo))*smoothstep(-.004,.006,y);
			if(star>0.){ vec3 g=v*150., i=floor(g), p=fract(g)-.5; float t=h12(i.xy+i.z*17.3); vec3 of=vec3(h12(i.yz+t),h12(i.zx+t*3.),h12(i.xy+t*5.))-.5; c+=star*vec3(.85,.92,1.1)*smoothstep(.20,.0,length(p-of*.6))*smoothstep(.968,1.,t)*(1.+3.*fract(t*91.))*smoothstep(.04,.35,y)*(.8+.2*sin(time*3.+t*90.))*(1.-cl); }
			gl_FragColor=vec4(c,1.); }`}));return t.frustumCulled=!1,t.renderOrder=5,n.add(t),t}var sm=[[.8,.76,.68],[.4,.41,.42],[.3,.36,.41],[.45,.31,.21],[.74,.5,.41],[.2,.2,.22],[.66,.6,.5]],rm={x:0,y:0,z:0,w:1},yh=n=>n-Math.floor(n),dn=n=>({value:n}),Wr=(n=0,t=0,e=0)=>new nt(n,t,e),Yo=`${mr} uniform sampler2D fW,fA,tc,rub,noi; const float skip=.075; vec3 skyr(vec3 r){ vec3 c=clear(vec3(r.x,abs(r.y)*.9+.02,r.z)); return mix(vec3(.40,.31,.22)*(sunC*.12+skyC*.8),c,smoothstep(-.12,.10,r.y)); }
vec3 lit(vec3 P,vec3 a,vec3 n,float ao,float gl,float ro,float so){ vec3 v=normalize(P-eye); vec4 A=texture2D(fF,fuv(P.xz)); float nl=dot(n,sunDir); vec3 sd=sunDir/max(length(sunDir.xz),.02); float sh=sunny(P+n*(.006+so)+sd*skip,so); float lo=clamp((P.y-A.a)*3.2+.32,.3,1.); vec3 c=a*(lamps(P.xz)*exp(-max(0.,P.y-A.a)*1.0)*(.55+.30*n.y)*ao*1.4+sunC*sh*max(nl,0.)+(skyC*(.58+.42*n.y)+gndC*(.60-.50*n.y)*(1.+.42*sunDir.y*(1.-night)*lo))*ao*lo); if(gl>.001){ vec3 h=normalize(sunDir-v); float F=.04+.96*pow(abs(1.-max(dot(n,-v),0.)),5.); c=c*(1.-F*gl)+skyr(reflect(v,n))*F*gl*ao+sunC*sh*step(0.,nl)*pow(max(dot(n,h),0.),ro)*(ro+8.)*.040*(.04+.96*pow(abs(1.-max(dot(h,-v),0.)),5.))*gl*6.; } return c; }
/* sand on all sides of a thing */
int side(vec3 n){ vec3 a=abs(n); return a.y>max(a.x,a.z)*1.15?1:a.x>a.z?0:2; } vec2 flat2(vec3 p,int s){ return s==1?p.xz:s==0?p.zy:p.xy; }
vec3 grain(vec3 p,vec3 n){ return texture2D(tc,flat2(p,side(n))/2.1).rgb; }
vec3 bump(vec3 p,vec3 n,float s,float k){ int i=side(n); vec2 a=(texture2D(rub,flat2(p,i)*s).xy-.5)*k; return normalize(n-(i==1?vec3(a.x,0.,a.y):i==0?vec3(0.,a.y,a.x):vec3(a.x,a.y,0.))); }`,Hf=`${xe} attribute vec3 position; attribute vec4 nor,ak; uniform float sc;`,xr=n=>new Ma({glslVersion:zo,toneMapped:!1,...n,vertexShader:`#define attribute in
#define varying out
#define texture2D texture
#define textureLod textureLod
uniform mat4 viewMatrix,projectionMatrix;
`+n.vertexShader,fragmentShader:`#define varying in
#define texture2D texture
`+n.fragmentShader.replace("precision highp float; precision highp sampler2D;","precision highp float; precision highp sampler2D; layout(location=0) out highp vec4 oCol;").replaceAll("gl_FragColor","oCol")});function fm(n,t,e,i,s){let r={keep:[6,.26,.44,.12,.075,.4],tower:[5,.3,.42,.1,.058,.25],wall:[0,0,0,0,0,0],gate:[0,0,0,0,0,0]},a="uniform vec4 pos,st,sz; vec3 shape(vec3 q,inout vec3 nn,out float e0){ float e=1.-st.x, c=e<.002?0.:vn(q.xz*4.3+st.w)*.62+vn(q.xz*12.+st.w)*.38; e0=e; if(e<.002){ q.y-=st.z; return q; } float k=clamp(e*(.30+1.30*c)-.02*0.,0.,.94), y=max(q.y,0.); q.y=q.y<0.?q.y:y*(1.-k); float mo=smoothstep(.42,.93,e), rr=sz.z>0.?length(q.xz)/sz.z:abs(q.z)/.16; q.y=mix(q.y,min(y,sz.y*(sz.z>0.?.20:.26)*max(0.,1.15-rr*rr*.8)*(.75+.5*c)),q.y<0.?0.:mo); nn=normalize(mix(nn,normalize(vec3(q.x*2.2,.9,q.z*2.2)),mo*.8)); y=max(q.y,0.); float lo=smoothstep(.30,.0,y/sz.y); q.xz+=nn.xz*(e*.11*lo-.055*e*smoothstep(.1,.5,y/sz.y)*(.3+1.4*vn(vec2(atan(q.z,q.x)*3.+st.w,y*9.)))); q.y-=st.z; return q; } vec3 world(vec3 q){ float c=cos(pos.w), s=sin(pos.w); return vec3(q.x*c+q.z*s,q.y,-q.x*s+q.z*c)+pos.xyz; }",l=[1,2,3].map(p=>({...Vr[0],k:"age"+p,tall:[0,1.28,1.92,2.4][p]})),o=[...Vr,...l].map((p,v)=>{let x=i[p.k]??s[p.k],f=p.tall?0:p.k==="wall"&&p.z1!==void 0?p.x<0?-Math.PI/2:Math.PI/2:p.k==="gate"?Math.PI:p.k==="wall"?0:p.k==="tower"?v*1.3:.35,m=p.z1!==void 0?(p.z2-p.z1)/1.2:1,_={...gt,sc:dn(x.userData.s),pos:dn(new fe(vt+p.x,0,dt+p.z,f)),st:dn(new fe(1,-9,0,v*3.7)),sz:dn(new fe(m,p.H,p.r??0,0)),win:dn(new fe(...(r[p.k]??r.wall).slice(0,4))),wi2:dn(new Kt(...(r[p.k]??r.wall).slice(4))),tc:dn(e.sandc),rub:dn(e.rub),noi:dn(e.noi)},y=new ie(x,xr({uniforms:_,vertexShader:`${Hf} ${a} varying vec3 Q,P,N; varying vec2 E; varying float kd; void main(){ float e; kd=ak.y; vec3 a=position*sc; a.x*=sz.x; Q=a; vec3 nn=nor.xyz; vec3 q=shape(a,nn,e); float c=cos(pos.w), s=sin(pos.w); N=vec3(nn.x*c+nn.z*s,nn.y,-nn.x*s+nn.z*c); P=world(q); E=vec2(ak.x/255.,e); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${xe} ${Yo} uniform vec4 pos,st,sz,win; uniform vec2 wi2; varying vec3 Q,P,N; varying vec2 E; varying float kd; void main(){ vec3 n=normalize(N); if(kd>2.){ /* the golden star */ vec3 g=lit(P,vec3(1.,.66,.16),n,1.,1.,60.,.02)+vec3(1.6,.95,.25)*(.20+.8*night+.4*eve)*st.x; gl_FragColor=vec4(airy(g,P),1.); return; } float e=E.y; vec4 M=texture2D(noi,vec2(P.x+P.z*.83,P.y)*.52+st.w*.13); float nz=M.r, er=clamp(e*1.5*(.4+1.2*nz),0.,1.); n=bump(P,n,1.7,.30+1.5*er); n=bump(P+.37,n,6.3,.22+.35*er); vec3 a=grain(P,n); a*=.93+.10*texture2D(noi,vec2((Q.x+Q.z)*.06,P.y*7.2)).g+.12*(M.b-.5); float dry=smoothstep(.35,.95,E.x)*(.55+.45*smoothstep(0.,.5,Q.y/sz.y)); a=mix(pow(a,vec3(1.16))*vec3(.87,.765,.65),a*vec3(1.01,.925,.82),dry);
				float wl=st.y+.055*(M.a-.35), wt=smoothstep(wl+.025,wl-.02,P.y); wt=max(wt,smoothstep(.10,.0,Q.y)*.55); a=mix(a,pow(a,vec3(1.30))*vec3(.62,.58,.545),wt); float ao=E.x*mix(1.,.75,er);
                // Compacted layers break up the cut faces. Keep exposed ridges pale.
                float seam=texture2D(noi,vec2((P.x+.6*P.z)*.21,P.y*4.6+.16*M.g)).r;
                float face=1.-abs(n.y);
                a*=1.+face*(.32*(seam-.5)+.18*(M.a-.5));
                ao*=mix(.75,1.,smoothstep(.0,.80,ao));
                vec3 c=lit(P,a,n,ao,wt*.72*smoothstep(-9.,-1.,st.y),mix(35.,94.,wt),.006);
				if(warm>0.&&win.x>0.){ float s=6.28319/win.x, an=atan(Q.z,Q.x)+win.y, r=length(Q.xz); an=mod(an+s*.5,s)-s*.5; float x=r*sin(an), y=Q.y-win.z; float d=y>0.?length(vec2(x,y))-wi2.x*.5:max(abs(x)-wi2.x*.5,-y-win.w); float fl=.86+.14*sin(time*7.+st.w*3.+floor((an+3.)/s))*sin(time*11.3+st.w); c+=vec3(3.4,1.45,.36)*warm*st.x*fl*(smoothstep(.004,-.006,d)*2.2+.10*exp(-max(d,0.)*22.))*step(r,wi2.y); }
				gl_FragColor=vec4(airy(c,P),1.); }`}));y.frustumCulled=!1,y.renderOrder=-2,n.add(y);let S=new ie(x,xr({uniforms:_,...t.max,vertexShader:`${Hf} ${a} ${Bf.VS} void main(){ float e; vec3 nn=nor.xyz, a=position*sc; a.x*=sz.x; gl_Position=onto(world(shape(a,nn,e))); }`,fragmentShader:"precision highp float; precision highp sampler2D; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"}));return S.frustumCulled=!1,t.tops.add(S),{m:y,t:S,u:_,sink:0,tall:p.tall}}),c=new We(1,1,14,5);c.translate(.5,0,0);let h=new ie(c,xr({uniforms:{...gt,at:dn(Wr()),tc:dn(e.sandc),rub:dn(e.rub),noi:dn(e.noi)},side:qe,vertexShader:`${xe} attribute vec3 position; uniform vec3 at; varying vec3 P,N; varying vec2 k; void main(){ float x=position.x, w=time*5.2-x*7.5; vec3 q=vec3(x*.46,position.y*.24*(1.-x*.86)-.05*x*x,.055*x*sin(w)+.02*x*sin(w*1.7+1.)); vec3 d=normalize(vec3(.86,0.,.42)); P=at+d*q.x+vec3(0.,q.y,0.)+vec3(-d.z,0.,d.x)*q.z; float g=.055*x*cos(w)*-7.5*2.1; N=normalize(vec3(-d.z,0.,d.x)-d*g*.8+vec3(0.,.12,0.)); k=vec2(x,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${xe} ${Yo} varying vec3 P,N; varying vec2 k; void main(){ vec3 n=normalize(N), v=normalize(P-eye); if(dot(n,v)>0.) n=-n; vec3 a=vec3(.74,.035,.030); a=mix(a,vec3(.86,.80,.70),smoothstep(.05,.035,abs(k.y/(1.-k.x*.86)*.9)-.02)*0.); a*=.9+.2*vn(k*vec2(90.,60.)); float th=max(dot(-n,sunDir),0.); vec3 c=lit(P,a,n,1.,.12,24.,.02)+a*sunC*th*.42; gl_FragColor=vec4(airy(c,P),1.); }`}));h.frustumCulled=!1,n.add(h);let d=new _a(.0085,.011,.62,7),u=new ie(d,xr({uniforms:{...gt,at:dn(Wr()),tc:dn(e.sandc),rub:dn(e.rub),noi:dn(e.noi)},vertexShader:`${xe} attribute vec3 position,normal; uniform vec3 at; varying vec3 P,N; void main(){ P=at+position; N=normal; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${xe} ${Yo} varying vec3 P,N; void main(){ vec3 c=lit(P,vec3(.50,.36,.21)*(.8+.4*vn(vec2(P.y*70.,P.x*200.))),normalize(N),1.,.2,20.,.02); gl_FragColor=vec4(airy(c,P),1.); }`}));return u.frustumCulled=!1,n.add(u),{P:o,pose(p,v){let x=!1,f=p._c??=o.map(()=>({sink:0})),m=f[0];p.parts.slice(0,Vr.length).forEach((M,g)=>{let b=o[g],A=b.u.st.value,T=f[g];T.hp=T.hp===void 0||v===0&&!T.on?M.hp:T.hp+(M.hp-T.hp)*Math.min(1,v*5);let D=M.hp<=0;T.sink=D?Math.min(2,T.sink+v*1.4):0;let F=Math.max(D?0:.03,T.hp);(Math.abs(F-A.x)>.0015||b.u.pos.value.y!==M.base-.015||T.sink!==A.z)&&(x=!0,A.x=F),A.y=M.wet,A.z=T.sink,b.u.pos.value.y=M.base-.015,b.m.visible=b.t.visible=T.sink<1.4,T.on=!0});let _=0,y=0;for(let M=1;M<4;M++){let g=o[Vr.length-1+M],b=f[Vr.length-1+M],A=g.u.st.value,T=p.era>=M?1:0,D=b.up;b.up=D===void 0?T:D+(T>D?Math.min(T-D,v*.55):0);let F=b.up*b.up*(3-2*b.up),U=(1-F)*g.tall+m.sink*1.3;(D!==b.up||A.x!==o[0].u.st.value.x||A.z!==U)&&(x=!0,A.x=o[0].u.st.value.x,A.z=U),A.y=p.parts[0].wet,g.u.pos.value.y=o[0].u.pos.value.y,g.m.visible=g.t.visible=b.up>.01&&m.sink<1.4,M===2&&(_=.4*F),M===3&&(y=F)}x&&(t.old=!0);let S={u:o[0].u,sink:m.sink},E=p.parts[0].base+(1.45+_)*(1-(1-S.u.st.value.x)*.75)-S.sink;h.material.uniforms.at.value.set(vt+0,E+.42,dt+.02),u.material.uniforms.at.value.set(vt,E+.24,dt+.02),h.visible=u.visible=S.sink<1.2&&y<.5},fresh(){t.old=!0}}}function yn(n,t,e,i,{bend:s="",look:r,tex:a,shadow:l=!0,more:o={},wet:c=!1,two:h=!1,head:d="",cut:u="",seen:p=!1,flat:v=!1}){let x=new xn;x.index=e.index;for(let M of["position","nor","ak"])x.setAttribute(M,e.attributes[M]);let f={};for(let[M,g]of[["a",4],["r",4],["c",4]])f[M]=new un(new Float32Array(i*g),g).setUsage(Qn),x.setAttribute(M,f[M]);x.instanceCount=0;let m={...gt,sc:dn(e.userData.s),tc:dn(a.sandc),rub:dn(a.rub),noi:dn(a.noi),...o},_=`${Hf} ${d} attribute vec4 a,r,c; vec3 turn(vec3 v){ return v+2.*cross(r.xyz,cross(r.xyz,v)+r.w*v); } vec3 form(vec3 q,float k,inout vec3 n){ ${s} return turn(q*abs(a.w))+a.xyz; }`,y=[],S=new ie(x,xr({uniforms:m,vertexShader:`${_} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; ${v?"flat varying float Kd;":""} void main(){ ${v?"Kd=ak.y;":""} vec3 n=nor.xyz; Q=position*sc; M=n; P=form(Q,ak.y,n); N=turn(n); C=c; E=vec2(ak.x/255.,ak.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${xe} ${Yo} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; ${v?"flat varying float Kd;":""} void main(){ vec3 n=normalize(N), a=C.rgb, em=vec3(0.); float ao=E.x, gl=.1, ro=30., so=.006; ${h?"if(dot(n,P-eye)>0.) n=-n;":""} ${r} gl_FragColor=vec4(airy(lit(P,a,n,ao,gl,ro,so)+em,P),1.); }`,side:h?qe:ds}));if(S.frustumCulled=!1,S.renderOrder=-1,n.add(S),c){let M=new ie(x,xr({uniforms:m,vertexShader:S.material.vertexShader.replace(/^[^]*?uniform mat4 viewMatrix,projectionMatrix;\n/,""),transparent:!0,depthWrite:!1,depthFunc:Lr,blending:Xe,blendSrc:Ea,blendDst:zn,blendSrcAlpha:vn,blendDstAlpha:we,fragmentShader:`${xe} ${Yo} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec4 B=texture2D(fW,fuv(P.xz)); float e=texture2D(fF,fuv(P.xz)).r+B.x; if(B.x<.012||P.y>e) discard; vec3 r=eye-P; for(int i=1;i<4;i++){ vec3 q=P+r*(float(i)*.045); if(texture2D(fF,fuv(q.xz)).r>q.y+.02) discard; } vec3 n=normalize(N), a=C.rgb, em=vec3(0.); float ao=E.x, gl=.1, ro=30., so=.006; ${r} float t=(e-P.y)*(1.+length(r)/max(r.y,.4)); vec3 c=lit(P,a,n,ao,0.,ro,so)*exp(-vec3(3.2,.7,.4)*t)+em; gl_FragColor=vec4(c,exp(-t*1.5)*.80*(1.-smoothstep(.15,.75,B.w))); }`}));M.frustumCulled=!1,M.renderOrder=2,n.add(M),y[0]=M}if(l){let M=new ie(x,xr({uniforms:m,...t.max,vertexShader:`${_} ${Bf.VS} void main(){ vec3 n=nor.xyz; gl_Position=onto(form(position*sc,ak.y,n)); if(a.w<0.) gl_Position=vec4(2.,2.,2.,1.); ${u} }`,fragmentShader:"precision highp float; precision highp sampler2D; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"}));M.frustumCulled=!1,(t.quick??=new Mi).add(M),y[1]=M}if(p){let M=new ie(x,xr({uniforms:m,transparent:!0,depthWrite:!1,depthFunc:Lr,blending:Xe,blendSrc:Ea,blendDst:zn,blendSrcAlpha:vn,blendDstAlpha:we,vertexShader:`${_} varying vec3 P,N; void main(){ vec3 n=nor.xyz; P=form(position*sc,ak.y,n); N=turn(n); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); /* only what stands well before it counts, not its own legs */ vec4 g=projectionMatrix*viewMatrix*vec4(P+normalize(eye-P)*(.10+.055*abs(a.w)),1.); gl_Position.z=g.z/g.w*gl_Position.w; }`,fragmentShader:`${xe} uniform sampler2D fW; varying vec3 P,N; void main(){ if(texture2D(fW,fuv(P.xz)).x>.12) discard; float r=pow(abs(1.-abs(dot(normalize(N),normalize(P-eye)))),1.6); gl_FragColor=vec4(mix(vec3(2.5,.30,.06),vec3(4.4,1.5,.5),r)*(1.-.55*night),.52+.40*r); }`}));M.frustumCulled=!1,M.renderOrder=12,n.add(M),y[2]=M}let E=0;return{m:S,begin(){E=0},add(M,g,b,A,T,D,F,U,W=0){if(E>=i)return;let X=E++*4;f.a.array.set([M,g,b,A],X),f.r.array.set([T.x,T.y,T.z,T.w],X),f.c.array.set([D,F,U,W],X)},end(){x.instanceCount=E;let M=E>0;if(S.visible=M,y[0]&&(y[0].visible=M),y[1]&&(y[1].visible=M),y[2]&&(y[2].visible=M),M)for(let g in f)f[g].clearUpdateRanges(),f[g].addUpdateRange(0,E*4),f[g].needsUpdate=!0}}}var dm=new _i,Vf=new Dn,W2=new Dn,am=Wr(0,1,0),om=Wr(),Se=(n,t,e,i="YXZ")=>Vf.setFromEuler(dm.set(n,t,e,i)),pm=(n,t,e,i)=>{let s=n.s,r=n.at(t,e),a=(s.b[r+1]-s.b[r-1])/.125,l=(s.b[r+146]-s.b[r-146])/.125;return om.set(-a,1,-l).normalize(),Vf.setFromUnitVectors(am,om),Vf.multiply(W2.setFromAxisAngle(am,i))},Xn=n=>n<=0?0:n>1.6?1:1-Math.exp(-5.2*n)*Math.cos(10.5*n);function mm(n,t,e,i,s,r){let a={...Z2(n,t,e,r),stone0:yn(n,t,i.stone0,16,{tex:e,look:cm}),stone1:yn(n,t,i.stone1,16,{tex:e,look:cm}),fence:yn(n,t,i.fence,24,{tex:e,look:$2,bend:"if(c.x<1.){ float i=clamp(floor(q.y/.118+.18),0.,4.), f=clamp(c.x*5.5-i,0.,1.); q.y+=(1.-f)*(1.-f)*.75; q.x+=(1.-f)*.14*sin(i*2.); q*=step(.001,f); } if(c.w>0.){ float e=c.w; q.y-=e*.30*(q.y+.2); q.z+=e*(q.y+.2)*.9; }"}),pot:yn(n,t,s.tower,24,{tex:e,bend:"q=vec3(q.x*1.02,q.y*.52,q.z*1.02); q.y*=clamp(c.w,.02,1.); float w=vn(q.xz*9.+a.xz*7.); q.y-=(1.-c.w)*.16*w*smoothstep(.0,.3,q.y); q.xz*=1.+(1.-c.w)*.22;",look:"a=grain(P,n); n=bump(P,n,1.9,.35+1.2*(1.-C.w)); n=bump(P+.37,n,6.3,.22); a=mix(pow(a,vec3(1.18))*vec3(.82,.765,.70),a,.45*smoothstep(.4,1.,E.x)); a=mix(a,pow(a,vec3(1.3))*.60,smoothstep(.14,.02,Q.y*.52)*.8); gl=.05;"}),scallop:yn(n,t,i.scallop,40,{tex:e,look:hm,shadow:!1}),snail:yn(n,t,i.snail,50,{tex:e,look:hm,shadow:!1}),star:yn(n,t,i.star,16,{tex:e,look:"a=mix(vec3(.80,.26,.075),vec3(.88,.50,.22),smoothstep(.45,.9,vn(Q.xz*420.)))*(.85+.2*E.x); n=normalize(n+.35*(vec3(vn(Q.xz*600.),.5,vn(Q.zx*600.))-.5)); gl=.25; ro=26.;",shadow:!1}),ice:yn(n,t,r.ice,420,{tex:e,shadow:!1,look:"float f=pow(abs(1.-max(dot(n,-normalize(P-eye)),0.)),2.); n=normalize(n+.25*(texture2D(noi,Q.xy*9.+C.x).rgb-.5)); a=mix(vec3(.38,.66,.82),vec3(.86,.95,1.),f*.7+.3*texture2D(noi,Q.xy*5.+C.x).r); gl=1.; ro=150.; em=vec3(.10,.24,.34)*(skyC*1.4+sunC*.05)+vec3(.05,.30,.62)*night*.6; em+=vec3(.8,.95,1.)*sunC*.10*step(.93,texture2D(rub,Q.xy*3.+C.x*7.+floor(time*3.)*.13).a);"}),crab:yn(n,t,i.crab,40,{tex:e,seen:!0,bend:"if(k>1.5){ float i=k-2., sd=i<3.5?-1.:1., j=mod(i,4.), ph=c.w*9.+j*2.2+(sd>0.?1.57:0.); vec3 h=vec3(sd*.05,.044,.018-.020*j); vec3 d=q-h; float o=smoothstep(0.,.05,abs(d.x)); float sw=sin(ph)*.55*o*step(.001,c.w), li=max(0.,cos(ph))*.022*o*step(.001,c.w); float cs=cos(sw*.5), sn=sin(sw*.5); d.xz=vec2(d.x*cs-d.z*sn,d.x*sn+d.z*cs); q=h+d+vec3(0.,li,0.); }",look:"if(E.y>.5&&E.y<1.5){ a=vec3(.012); gl=1.; ro=160.; } else { float s=vn(Q.xz*160.)*.6+vn(Q.xz*60.)*.4; vec3 k0=C.x<.5?vec3(.70,.10,.028):C.x<1.5?vec3(.10,.17,.30):vec3(.36,.022,.045), k1=C.x<.5?vec3(.86,.30,.09):C.x<1.5?vec3(.34,.44,.58):vec3(.78,.16,.10); a=mix(k0,k1,smoothstep(.35,.8,s)); em=vec3(1.,.8,.6)*C.y*.7; a=mix(a,vec3(.93,.72,.50),smoothstep(.2,-.6,M.y)*.75); if(E.y>1.5) a*=vec3(1.02,1.1,1.1); gl=.55; ro=34.; n=normalize(n+.22*(vec3(vn(Q.xz*300.),.5,vn(Q.zx*300.))-.5)); }"}),shovel:yn(n,t,i.shovel,8,{tex:e,look:um,head:"uniform sampler2D fF;",cut:"hy=min(hy,textureLod(fF,gl_Position.xy*.5+.5,0.).r+.14);"}),gull:yn(n,t,i.gull,8,{tex:e,bend:"float al=max(0.,abs(q.x)-.04), f=sin(c.w)*c.r, h=sin(c.w-1.)*c.r; q.y+=f*.62*al+h*.9*pow(max(0.,al-.22),1.35)+.10*al; q.x*=1.-.12*abs(f); if(k>1.5) n=normalize(n-vec3(sign(q.x)*(f*.6+.1),0.,0.));",look:"a=vec3(.90,.90,.89); if(E.y>.5&&E.y<1.5) a=vec3(.90,.50,.06); else if(E.y>1.5){ a=mix(a,vec3(.50,.54,.59),smoothstep(-.1,.25,M.y)); a=mix(a,vec3(.045),smoothstep(.45,.50,abs(Q.x)+Q.z*.25)); a=mix(a,vec3(.9),smoothstep(.555,.57,abs(Q.x))*step(abs(Q.x),.59)); } a*=.92+.12*vn(Q.xz*vec2(140.,30.)); gl=.03; so=.05;",shadow:!1}),bucket:yn(n,t,i.bucket,48,{tex:e,look:`if(E.y>.5) a=vec3(.86,.85,.82); ${um}`})},l=[],o=S=>{let E=Math.random()<.5?-1:1;l.push({t:S,d:E,z:4.5+4*Math.random(),y:2.3+1.2*Math.random(),v:2.5+.8*Math.random(),b:(Math.random()-.5)*.1,ph:Math.random()*6})},c=5,h=[1,1.24,1.5],d=[[1,.36,.42],[1,.56,.18],[.66,.36,.95]],u=new Set(["palm","grass"]),p=S=>{for(let E in a)u.has(E)||a[E][S]()},v=new Dn,x=X2(n),f=null,m=S=>{let E=5,M=()=>(E=E*16807%2147483647)/2147483647,g=S.s,b=(T,D)=>g.b0[S.at(Math.min(4.4,Math.max(-4.4,T)),Math.min(3.9,D))]+gr(T,D);a.palm.begin(),a.grass.begin();for(let[T,D,F,U]of[[-4.9,6.9,1.05,.4],[-6.1,6.3,.86,2.2],[5.6,7.6,1.12,3.4],[6.7,6.6,.9,5],[2.2,8.6,.95,1.3],[-1.6,9.2,.8,4.1]])a.palm.add(T,b(T,D)-.06,D,F,Se(0,U,0),1,1,1,0);let A=0;for(let T=0;T<900&&A<88;T++){let D=(M()-.5)*15,F=4.6+6.5*M(),U=b(D,F),W=$o(D,F);U<.5||W>.85||M()>.25+(U-.5)*1.6||(a.grass.add(D,U-.02,F,.8+.9*M(),Se(0,M()*6.3,0),M(),M(),M(),0),A++)}a.palm.end(),a.grass.end()},_=(S,E,M,g,b)=>(S[E]=S[E]===void 0||g===0&&S[E]===void 0?M:S[E]+(M-S[E])*Math.min(1,g*b),S[E]),y=(S,E,M,g,b)=>{if(S[E]===void 0)return S[E]=M;let A=M-S[E];return A-=Math.PI*2*Math.round(A/(Math.PI*2)),S[E]+=A*Math.min(1,g*b)};return{f:a,plant:m,bird:o,dome:x,pose(S,E,M,g,b,A=!1){p("begin");let T=S.s,D=S.t,F=w=>(S.n-w)/90,U=(w,V)=>T.b[S.at(w,V)],W=146,X=(w,V)=>{let z=S.at(w,V),H=T.b;return H[z]*.44+.14*(H[z+1]+H[z-1]+H[z+W]+H[z-W])},Z=gt.night.value,j=.22+.78*Math.max(Z,.55*gt.eve.value),J=w=>{let V=w.n2?F(w.n2):9,z=h[Math.max(0,w.lv-2)],H=h[w.lv-1];return z+(H-z)*Xn(V*1.7)};for(let w of S.blocks){let V=F(w.n),z=_(w,"_y",X(w.x,w.z),E,9),H=w.top>.05?Math.min(1,(z-T.b0[S.at(w.x,w.z)])/(w.top*.8)):1,L=w._p=Math.max(w._p??0,1),k=w.id2?Xn(V*1.5+.3):Xn(V*1.5),$=(1-H)*.9;a.block.add(w.x,z-.262-.24*(1-k),w.z,.98*(.7+.3*k),Se(.05*Math.sin(w.id*1.9)+$*Math.sin(w.id),Math.atan2(-w.dz,w.dx),.05*Math.sin(w.id*2.7)+$*Math.cos(w.id)),_(w,"_f",Math.min(1,w.firm),E,3),Math.max(0,w.firm-1),1,Math.max(1,(z-T.b0[S.at(w.x,w.z)]+.1)/.36))}for(let w of S.peb){let V=F(w.n),z=w.x-vt,H=w.z-dt,L=Math.hypot(z,H)||1,k=z/L,$=H/L;for(let Q=0;Q<8;Q++){let ot=w.id*8+Q,xt=yh(ot*.7549),wt=yh(ot*.5698),At=yh(ot*.8191),Vt=Q<7?.065+.205*(Q+xt)/7:-.09-.09*xt,Ft=(wt-.5)*.19,Dt=w.x+k*Vt-$*Ft,Qt=w.z+$*Vt+k*Ft,le=Math.min(1,Math.max(0,(V-Q*.04)/.2));if(le<=0)continue;let pn=sm[(ot*5+w.id)%sm.length];a.peb.add(Dt,X(Dt,Qt)-.002+.45*(1-le*le),Qt,(.72+.62*At)*Math.min(1,.45+w.hp)*(le<1?-1:1),Se(xt*6,wt*6,At*6),pn[0],pn[1],pn[2],ot%13)}}let R=(w,V)=>w<.32?V*(1-(w/.32)**2):w<.52?V*.1*Math.sin((w-.32)/.2*Math.PI):0;for(let w of S.items){let V=F(w.n),z=J(w),H=U(w.x,w.z),L=w.id;if(w.k==="stone")a[L%2?"stone1":"stone0"].add(w.x,w.y+.1*z+R(V,1.1),w.z,(.86+L*37%10*.012)*z*(V<.3?-1:1),Se(L*1.7,L*2.3,L),1,.9+L*13%7*.03,1,L%97);else if(w.k==="tetra")a.tetra.add(w.x,H-.03+R(V,1.3),w.z,z*(V<.3?-.98:.98),Se(.06*Math.sin(L),L*2.1,.05),1,1,1,L%97);else if(w.k==="fence"){let k=w.gone?F(w.gone):0;if(k>2.5)continue;a.fence.add(w.x,w.y+.02-k*.3,w.z,1+.1*(w.lv-1),Se(k*.6,-Math.acos(ei[w.a])*(w.a>8?-1:1),(1-Math.min(1,w.hp))*.1*(L%2?1:-1)),Math.min(1,V/.9),1,1,w.gone?Math.min(1,k):0)}else if(w.k==="tower"){let k=Math.min(1,Math.max(0,(H-w.y)/.49));if(k>.12&&V>.36&&a.pot.add(w.x,w.y-.01,w.z,1,Se(0,L*2.1,0),1,1,1,k),V<1.5){let $=gi[w.p],Q=V<.36?R(V,1.2):V<.72?-.02*Math.sin((V-.36)*17):(V-.72)**2*1.9,ot=V<1.1?1:1-(V-1.1)/.4;a.bucket.add(w.x,w.y+.53+Q,w.z,2.45*ot*(V<.32||V>.8?-1:1),Se(Math.PI+(V>.72?(V-.72)*1.2:0),L,0),$[0],$[1],$[2],0)}}else if(w.k==="coral"){let k=d[L%3],$=(.3+.75*w.full)*z*Xn(V*1.4);a.coral.add(w.x,H-.02,w.z,$,Se(0,L*1.7,0),k[0],k[1],k[2],0),Z>.02&&t.light(w.x,w.z,.22,k[0]*.5*Z,k[1]*.5*Z,k[2]*.5*Z)}else if(w.k==="net"){let k=w.gone?F(w.gone):0,$=Math.min(1,V/.55);k<2.6&&a.net.add(w.x,H,w.z,($s(w.lv)+(w.n2?($s(w.lv-1)-$s(w.lv))*Math.exp(-6*F(w.n2)):0))*(.5+.5*$)*1.06,rm,w.gone?Math.max(0,.35-k*.3):Math.min(1,.35+w.hp),w.gone?k*.25:(1-$)*(1-$),0,L%11)}else if(w.k==="reed"){let k=Math.round(1+4.4*w.full+1.5*w.lv),$=Xn(V*1.4)*(.55+.45*w.full)*(.92+.1*w.lv);for(let Q=0;Q<k;Q++){let ot=Q*2.4+L,xt=Q?.06+.045*Q*(.6+.4*w.full):0,wt=w.x+Math.sin(ot)*xt,At=w.z+Math.cos(ot)*xt;a.reed.add(wt,X(wt,At)-.02,At,$*(1-.05*Q),Se(0,ot*3,0),yh(Q*.618+L*.3),1,1,0)}}else if(w.k==="sponge"){let k=.055+.045*w.lv,$=F(w.drink??-999)<.2?1:0;a.sponge.add(w.x,H-.02,w.z,.92*z*Xn(V*1.4)*(1+.025*$*Math.sin(g*17)),Se(0,L*1.3,.03*$*Math.sin(g*11)),1,1,1,_(w,"_f",w.full/k,E,5))}else if(w.k==="duck"){let k=w.y>H+.03?1:0;a.duck.add(w.x,w.y-.02+.012*k*Math.sin(g*3+L),w.z,(.94+.1*w.lv)*Xn(V*1.3),Se(k*.1*Math.sin(g*2.3+L),Math.PI+.35*Math.sin(L*2.1)+k*.2*Math.sin(g*.8),k*.1*Math.sin(g*2.9+L)),1,1,1,0)}else if(w.k==="penguin"){let k=w.st===1?1:0,$=_(w,"_u",k,E,12);if(a.penguin.add(w.x,H-.005+Math.abs(Math.sin(g*3.1+L))*.012*(1-$),w.z,.98*z*Xn(V*1.3),Se(0,Math.PI+.5*Math.sin(g*.45+L),.055*Math.sin(g*3.1+L)*(1-$)),$,1,1,$*(.6+.4*Math.sin(g*34))+.06+.05*Math.sin(g*1.7)),w.ice){let Q=w.st===2?Math.max(0,Math.min(1,(3.6+1.2*w.lv-w.cd)*5)):0,ot=Math.min(1,w.cd*4),xt=w.ice,wt=Math.max(1,Math.round(xt.length/130));for(let At=0;At<xt.length;At+=wt){let[Vt,Ft]=xt[At],Dt=-4.5+(Vt%146-.5)*.0625,Qt=-8+(Math.floor(Vt/146)-.5)*.0625,le=At*7919%97/97;a.ice.add(Dt+(le-.5)*.05,Ft-.15+.07*le,Qt,(.85+.75*le)*Q*(.4+.6*ot)*(wt>1?1.15:.9),Se((le-.5)*.7,le*40,(At*31%89/89-.5)*.7),le,1,1,1-ot)}t.light(w.x,w.z,.5,.08,.22+.2*Z,.4+.5*Z)}}else if(w.k==="whale"){let k=S.at(w.x,w.z),$=_(w,"_y",T.b[k]+T.h[k],E,5),Q=w.st===1?1:w.st===2?w.cd/2.6:0,ot=_(w,"_u",Q,E,4),xt=(.94+.12*w.lv)*(1+.16*ot);a.whale.add(w.x+.05*Math.sin(g*.5+L),$-.015+.02*Math.sin(g*1.5+L)-.05*(w.st===1?1:0),w.z,xt*Xn(V*1.1),Se(.1*Math.sin(g*1.2+L)+(w.st===1?.22:0),Math.PI+.45*Math.sin(g*.23+L),.06*Math.sin(g*.9)),1,1,1,g+L)}else if(w.k==="turtle"){let k=w.st===1||w.st===2;w._w=(w._w??0)+E*(k?w.st===2?11:7.5:.8),a.turtle.add(w.x,_(w,"_y",X(w.x,w.z),E,9)+(w.st===2?.012*Math.abs(Math.sin(w._w)):0),w.z,.92*z*Xn(V*1.3),lm(S,w.x,w.z,y(w,"_a",Math.atan2(w.c1??0,w.c2??-1),E,4)),1,1,1,w._w)}else if(w.k==="squid"){let k=L*1.3,$=(w.tx??w.x)-w.x,Q=(w.tz??w.z)-w.z,ot=_(w,"_e",w.st===1?1:0,E,9);a.squid.add(w.x,H-.01,w.z,.96*z*Xn(V*1.3),Se(0,k,0),($*Math.cos(k)-Q*Math.sin(k))/z,($*Math.sin(k)+Q*Math.cos(k))/z,ot,0)}else if(w.k==="pit"){let k=w.st===1?1:w.st===2?Math.min(1,w.cd):0;a.pit.add(w.x,H+.004,w.z,(.92+.1*w.lv)*Xn(V*1.5),lm(S,w.x,w.z,L),L*7%10/10,1,1,_(w,"_o",k,E,16))}else if(w.k==="clam"){let k=F(w.n1??-999),$=w.n1?Math.atan2(w.tx-w.x,w.tz-w.z):Math.PI;a.clam.add(w.x,H-.03,w.z,.98*z*Xn(V*1.3)*(1+.1*Math.exp(-k*9)*Math.sin(k*30)),Se(-.1,y(w,"_a",$,E,9),0),1,1,1,.05*Math.sin(g*1.7+L)+(k<.6?-.34*Math.exp(-k*7):0)),Z>.02&&t.light(w.x,w.z,.24,.05*Z,.3*Z,.75*Z)}else if(w.k==="pearl"){let k=Math.exp(-2.2*F(w.n1??-999));a.pearl.add(w.x,H-.02,w.z,.96*z*Xn(V*1.3),Se(-.08,Math.PI+.4*Math.sin(L),0),1,1,1,k),t.light(w.x,w.z,.26,.9*(.12+.6*Z+k),.7*(.12+.6*Z+k),.62*(.12+.6*Z+k))}else if(w.k==="lamp"){let k=j*(.93+.07*Math.sin(g*9+L)*Math.sin(g*5.3+L*2))*Math.min(1,Math.max(0,V*2-.8)),$=L*2.4,Q=z*1;a.lamp.add(w.x,H-.03,w.z,Q*Xn(V*1.4),Se(.03*Math.sin(L),$,.03*Math.cos(L)),1,1,1,k),t.light(w.x-.12*Q*Math.cos($),w.z+.12*Q*Math.sin($),.42*Q,2.9*k,1.42*k,.42*k)}else if(w.k==="gull"){let k=g*.62+L*2.1,$=vt+2.1*Math.cos(k),Q=dt-.2+1.7*Math.sin(k),ot=2.45+.18*Math.sin(g*.9+L),xt=$,wt=ot,At=Q,Vt=2.6;if(w.st===1){let Qe=S.crabs.find(K=>K.id===w.c),Pn=Math.min(1,w.t/1);Qe&&(xt=Qe.x,At=Qe.z,wt=U(Qe.x,Qe.z)+.28+(1-Pn)*1.6,Vt=3+6*Pn)}else if(w.st===2){let Qe=Math.min(1,w.t/1.7);xt=w.tx*(1+.5*Qe),At=w.tz-Qe*6.5,wt=.5+2.4*Qe,Vt=6}w._p??=[$,ot+3,Q];let Ft=w._p,Dt=Ft[0],Qt=Ft[2],le=Math.min(1,E*Vt);if(Ft[0]+=(xt-Ft[0])*le,Ft[1]+=(wt-Ft[1])*le,Ft[2]+=(At-Ft[2])*le,E>0){let Qe=(Ft[0]-Dt)/E,Pn=(Ft[2]-Qt)/E;Qe*Qe+Pn*Pn>.02&&y(w,"_a",Math.atan2(Qe,Pn),E,6)}let pn=w.st?1:Math.sin(g*.7+L)>0?.9:.12;w._w=(w._w??0)+E*(6+6*pn),a.gull.add(Ft[0],Ft[1],Ft[2],1.05,Se(w.st===1?.5:-.05,w._a??0,.25),pn,1,1,w._w)}}if(b){let w=Math.max(U(b.x,b.z),T.b[S.at(b.x,b.z)]+T.h[S.at(b.x,b.z)])+.14+.02*Math.sin(g*5),V=b.x,z=b.z,H=b.k;if(H==="stone")a.stone0.add(V,w+.1,z,.9,Se(1,2,0),1,1,1,1);else if(H==="fence")a.fence.add(V,w,z,1,Se(0,-Math.acos(ei[b.a])*(b.a>8?-1:1),0),1,1,1,0);else if(H==="tower")a.pot.add(V,w-.02,z,1,Se(0,1,0),1,1,1,1);else if(H==="net")a.net.add(V,U(V,z),z,$s(1)*1.06,rm,1,.1,0,1);else if(H==="reed")for(let L=0;L<3;L++)a.reed.add(V+Math.sin(L*2.1)*.07,w-.12,z+Math.cos(L*2.1)*.07,.75,Se(0,L*2,0),L*.3,1,1,0);else H==="squid"?a.squid.add(V,w,z,.96,Se(0,0,0),0,0,0,0):H==="coral"?a.coral.add(V,w,z,.6,Se(0,1,0),1,.4,.42,0):H==="lamp"?a.lamp.add(V,w,z,1,Se(0,1,0),1,1,1,j):a[H]&&a[H].add(V,w,z,.96,Se(0,Math.PI,0),0,1,1,H==="whale"?g:0)}for(let w of S.shells){let V=U(w.x,w.z),z=w.v>2?"star":w.v>1?"snail":"scallop",H=Math.min(1,(D-w.t)*2),L=w.a*6.283,k=w.a*7%1;a[z].add(w.x,V+.012,w.z,(z==="star"?2.3:2.5)*(.92+.18*k)*H*(1+.05*Math.sin(g*3+w.id)),pm(S,w.x,w.z,L),k,w.a*13%1,w.a*29%1,0)}for(let w of S.crabs){let V=S.at(w.x,w.z),z=w.st===1,H=2.9*Xs[w.k].s,L=w.k===2,k=w.x,$=w.z,Q=_(w,"_y",X(k,$)+Math.min(L?.02:.06,T.h[V]),E,10),ot=0,xt=0,wt=1;w.w=(w.w??0)+(z?E*(L?.8:1.1):0),y(w,"_a",Math.atan2(w.d,w.c),E,6);let At=0;w.st===2&&(At=Math.sin(g*(L?13:21))*.1,ot=.2+At*.5);let Vt=w.stuck&&z?T.b0[V]-T.b[V]:0;if(Vt>.25){let Dt=(g*.72+w.id*.37)%1,Qt=Dt<.62?Math.sin(Dt/.62*Math.PI):0;Q+=Qt*(Vt*.85+.12),ot-=.5*Qt,xt+=Math.sin(g*19+w.id)*.16*(1-Qt)}if(w.st===3){let Dt=S.items.find(Qt=>Qt.id===w.by);if(Dt?.k==="pit")Q-=Math.min(.24,w.t*1.4)*.8,wt=1-Math.min(.25,w.t*.5),xt=Math.sin(g*24)*.2;else if(Dt){let Qt=Dt._e??0;k+=(Dt.x-k)*.35*Qt,$+=(Dt.z-$)*.35*Qt,Q+=.3*Qt,xt=Math.sin(g*20)*.3}}else if(w.st===5){let Dt=w.t;ot=Math.min(1,Dt*3.2)*Math.PI,Q+=.9*Dt*(1.1-Dt)*1.4+.1,k+=(w._vx??=(Math.random()-.5)*.9)*Dt,$-=.9*Dt,wt=Dt>.75?1-(Dt-.75)/.35:1}else if(w.st===6){let Dt=S.items.find(Qt=>Qt.id===w.by);Dt?._p&&(k=Dt._p[0],Q=Dt._p[1]-.3,$=Dt._p[2]),ot=.6,xt=Math.sin(g*22)*.35,wt=w.t>1.3?Math.max(0,1-(w.t-1.3)/.4):1}let Ft=Math.max(0,1-F(w.hurt)*6);if(a.crab.add(k,Q+.004,$,H*wt*(1+.12*Ft),Se(ot,-w._a+Math.PI/2*0+At,xt),w.k,Ft,1,z?w.w+.01:w.st===3||w.st===6?g*3:0),w.foe>=0&&w.st<7){let Dt=gi[w.foe]??gi[0],Qt=w.k===2?2.5:1;a.bucket.add(k,Q+(.338*Qt+.012*Math.sin((w.w??0)*9))*wt,$,.66*Qt*wt,Se(ot+Math.PI+.1,-w._a+At,xt+.08),Dt[0],Dt[1],Dt[2],0)}w.k===1&&w.st<7&&a.snail.add(k,Q+.13*wt,$,6.2*wt,Se(ot-.5,-w._a+1.6,xt+.2),.3,.6,.9,0)}for(let w of M){let V=U(w.x,w.z),z=gi[w.id],H=w.k,L=V,k=0,$=0;if(w.t===0){let Q=.5+.5*Math.sin(H*9);L+=.13+.05*Q,k=.95+.42*Q,$=.12}else if(w.t===1){let Q=.5+.5*Math.sin(H*10);L+=-.075+.085*Q,k=.42+.5*Q}else{let Q=Math.abs(Math.sin(H*9.5));L+=.035+.16*Q,k=1.36-.1*Q}w.act||(L=V+.1+.02*Math.sin(g*2+w.id),k=.55,$=.15),_(w,"lift",L,E,26),_(w,"rx",k,E,24),_(w,"rz",$,E,12),v.setFromEuler(dm.set(w.rx,w.turn,w.rz,"YXZ")),a.shovel.add(w.x,w.lift,w.z,w.act?1.55:-1.55,v,z[0],z[1],z[2],0)}for(let w of S.K){if(w.k!=="foe"||D<w.t-3.4||D>w.t+14)continue;let V=gi[w.from]??gi[0],z=w.t-D,H=Math.min(1,(D-w.t+3.4)/.9),L=w.x,k,$,Q=0,ot=H;if(z>0){let At=.4+S.tide,Vt=Math.sqrt(At)+z*.0861;$=-8-(Vt*Vt-At)/.055,k=S.tide+w.H*.95}else{if(w._z??=Math.min(-1.2,-8+1.4*-z),T.h[S.at(L,w._z)]>.035&&w._st===void 0){let Ft=-9,Dt=w._z;for(let Qt=-.15;Qt<.95;Qt+=.0625){let le=S.at(L,w._z+Qt);T.h[le]>.04&&T.b[le]+T.h[le]-Qt*.05>Ft&&(Ft=T.b[le]+T.h[le]-Qt*.05,Dt=w._z+Qt)}Dt>w._z&&(w._z+=Math.min((Dt-w._z)*Math.min(1,E*7),E*2.6))}else-z>3&&E>0&&(w._st??=D);$=w._z;let Vt=S.at(L,$);k=T.b[Vt]+T.h[Vt],w._st!==void 0&&(ot=Math.max(0,1-Math.max(0,D-w._st-2.2)*1.6),Q=.3)}if(ot<=0)continue;let xt=_(w,"_y",k,E,9),wt=-(_(w,"_v",k,E,3)-xt);a.boat.add(L+.05*Math.sin(g*1.1+w.s),xt-.035+.015*Math.sin(g*3+w.s),$,1.45*ot,Se(Q+.1*Math.sin(g*2.2+w.s)-Math.min(.5,Math.max(-.5,wt*2.4)),.35*Math.sin(w.s),.12*Math.sin(g*1.7+w.s)),V[0],V[1],V[2],w.s%7)}let N=S.thief;if(N){let w=Math.max(U(N.x,N.z),T.b[S.at(N.x,N.z)]+T.h[S.at(N.x,N.z)])+.92,V=N.x<0?-1:1,z=N.st===0?Math.min(1,N.t/2.2):N.st===1?1:1-Math.min(1,N.t/2.4),H=1-(1-z)*(1-z),L=N.x+V*3.6*(1-H),k=N.z-6.5*(1-H),$=w+2.6*(1-H)+.06*Math.sin(g*2.3),Q=gi[N.from]??gi[0],ot=N.st===0?Math.atan2(-V*3.6,6.5):N.st===1?Math.PI:Math.atan2(V*3.6,-6.5);y(N,"_a",ot,E,5),N._w=(N._w??0)+E*(N.st===1?15:11),N.at=[L,$,k],a.gull.add(L,$,k,1.3,Se(N.st===1?-.42:-.05,N._a,.05*Math.sin(g*3)),1,1,1,N._w),a.bucket.add(L,$-.4-(N.st===1?.05*Math.abs(Math.sin(g*5.2)):0),k+(N.st===1?-.1:0),.95,Se(.12*Math.sin(g*4),g*.6,.12*Math.cos(g*3.3)),Q[0],Q[1],Q[2],0),(N.st>1&&N.got!==0||N.st===1&&N.t<.3)&&a.scallop.add(L,$-.24,k,2.2,Se(.6,g*2,.4),.3,.4,.2,0)}if(S.mirror>0){let w=Math.min(1,(45-S.mirror)*2.5),V=U(vt,dt-1.35)+.52+.04*Math.sin(g*1.9),z=4.6*Xn(w)*(S.mirror<4?.85+.15*Math.sin(g*12):1);a.scallop.add(vt,V,dt-1.35,z,Se(-1.35,Math.PI+.7*Math.sin(g*.9),0),.05,.9,.95,0),t.light(vt,dt-1.35,.6,.55,.85,1)}if(S.p.filter(w=>w.on).forEach((w,V)=>{let z=V%2?-1:1,H=z*(2.15+.42*(V>>1)+.1*Math.sin(w.id*5)),L=2.35+.25*Math.sin(w.id*3+1),k=S.at(H,L),$=T.h[k],Q=Math.max(T.b[k],T.b[k]+$-.05),ot=gi[w.id],xt=$>.06?1:0;a.bucket.add(H,Q-.012,L,1.25,Se(xt*.13*Math.sin(g*1.9+V),w.id*2.2+xt*.2*Math.sin(g*.7),xt*.13*Math.sin(g*2.3+V*2)),ot[0],ot[1],ot[2],0)}),gt.warm.value>.01){for(let w of S.parts)if(w.r&&w.w&&w.hp>.05){let V=gt.warm.value*(.5+.5*w.hp)*(.94+.06*Math.sin(g*7+w.i*3));t.light(vt+w.x*1.18,dt+w.z*1.18-.12,.42,1.9*V,.85*V,.22*V)}}x.pose(S.dome>0?Math.min(1,(9-S.dome)*2.2):0,S.dome,g,E,S._d??={left:0});let O=gt.gul.value;O[0].w=O[1].w=0;let tt=0;g>c&&E>0&&!A&&(c=g+14+16*Math.random(),o(g),Math.random()<.4&&(o(g+.7),l.at(-1).d=l.at(-2).d,l.at(-1).z=l.at(-2).z+.9));for(let w=l.length;w--;){let V=l[w],z=g-V.t;if(z<0)continue;if(z*V.v>24){l.splice(w,1);continue}let H=z*V.v-12,L=Math.sin(z*.8+V.ph)>-.15?1:.12,k=V.z+V.b*H*H*.25+.4*Math.sin(z*.7),$=(V.b*H*.5+.28*Math.cos(z*.7)/V.v)*V.d;_(V,"a",L,E,3),V.w=(V.w??0)+E*(5+5*V.a),a.gull.add(H*V.d,V.y+.12*Math.sin(z*1.1)-.05*Math.sin(V.w)*V.a,k,1,Se(-.05,Math.PI/2*V.d-Math.atan($)*V.d,Math.atan($)*.8),V.a,1,1,V.w)}for(let w of S.items)if(w.k==="gull"&&w._p&&tt<2){let V=gt.sunDir.value,z=(w._p[1]-.1)/Math.max(.12,V.y);O[tt++].set(w._p[0]-V.x*z,w._p[2]-V.z*z,Math.tan((w._a??0)+1.57)||0,1)}p("end")}}}var q2=new Dn,lm=(n,t,e,i)=>q2.copy(pm(n,t,e,i));function X2(n){let t=new bo(qs,48,28),e={...gt,k:dn(0),pop_:dn(0)},i=new ie(t,new ge({uniforms:e,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Xe,blendSrc:we,blendDst:zn,blendSrcAlpha:vn,blendDstAlpha:we,vertexShader:"uniform float k,time; varying vec3 P,N; void main(){ N=normal; vec3 q=position*(k+.012*sin(position.y*5.+time*4.)*k+.010*sin(position.x*6.-time*3.)); P=q+vec3(0.,.12,1.65); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",fragmentShader:`${xe} varying vec3 P,N; void main(){ vec3 v=normalize(P-eye), n=normalize(N); float c=abs(dot(n,v)), F=pow(abs(1.-c),2.6), th=n.y*1.4+vn(n.xz*2.6+time*.25)*.9+vn(n.xy*5.-time*.2)*.35+time*.05; vec3 film=.5+.5*cos(6.2832*(vec3(0.,.33,.67)+th)); vec3 r=reflect(v,n); vec3 sk=clear(vec3(r.x,abs(r.y),r.z)); vec3 h=normalize(sunDir-v); float sp=pow(max(dot(n,h),0.),260.)*9.+pow(max(dot(-n,h),0.),200.)*3.; vec3 col=(film*.85+.35)*(sk*1.3+sunC*.10+vec3(.05,.10,.16)*night*3.)*(F*1.15+.045)+sunC*min(sp,1.6)*.35*(1.-.80*night); gl_FragColor=vec4(col,F*.35+.02); }`}));return i.frustumCulled=!1,i.renderOrder=16,i.visible=!1,n.add(i),{m:i,pose(s,r,a,l,o){r>0?(o.left=.22,e.k.value=Xn(s*1)*(r<.4?1+.05*Math.sin(a*40):1),i.visible=!0):o.left>0?(o.left-=l,e.k.value=1+(.22-o.left)*.5,i.visible=o.left>.11):i.visible=!1}}}var cm="float s=vn(Q.xy*23.+C.w*3.)*.5+vn(Q.yz*47.)*.3+vn(Q.zx*110.)*.2; a=mix(vec3(.20,.195,.19),vec3(.46,.43,.39),s)*vec3(1.,C.g,C.g*.97); a*=mix(.62,1.,smoothstep(.30,.55,vn(Q.xz*14.+C.w))); a=mix(a,vec3(.62,.60,.56),smoothstep(.72,.80,vn(Q.yx*8.+vec2(Q.z*9.,C.w)))*.5); n=bump(Q,n,3.1,.55); n=bump(Q.yzx,n,9.,.30); float wl=smoothstep(.10,.0,P.y-texture2D(fF,fuv(P.xz)).a); a*=mix(1.,.50,wl); gl=.10+.6*wl; ro=30.;",$2="float g=vn(vec2(Q.x*7.,Q.y*160.+Q.z*90.))*.55+vn(vec2(Q.x*19.,Q.y*420.))*.45; a=mix(vec3(.235,.185,.145),vec3(.58,.50,.41),g)*(.82+.36*vn(vec2(floor(Q.y/.118+.18)*7.3,1.))); if(abs(Q.z-.032)<.03&&abs(M.y)<.5&&Q.z>.0165) a*=vec3(.92,.86,.78); if(E.y>.5){ a=vec3(.62,.50,.33)*(.65+.6*vn(vec2(Q.x*150.+Q.y*260.,Q.z*150.))); } n=bump(Q*vec3(.3,2.,1.),n,3.,.55); float wl=smoothstep(.22,.02,P.y-texture2D(fF,fuv(P.xz)).r); a=mix(a,pow(a,vec3(1.35))*.62,wl); gl=.04+.35*wl; ro=22.;",hm="float r=length(Q.xz+vec2(0.,.040)), b=.5+.5*sin(r*330.+C.r*6.); vec3 t=mix(vec3(.86,.44,.30),vec3(.90,.72,.50),C.g); t=mix(t,vec3(.70,.50,.62),step(.8,C.b)); a=mix(vec3(.93,.88,.80),t,(.30+.45*b)*(.55+.45*C.r)); a*=.80+.25*vn(Q.xz*500.); gl=.5; ro=70.;",um="a*=.92+.16*vn(Q.xy*240.); float sd=smoothstep(.13,.03,Q.y)*smoothstep(.35,.62,vn(Q.xy*70.)*.6+vn(Q.xy*24.)*.4); a=mix(a,vec3(.50,.40,.28),sd*.8); gl=1.-.85*sd; ro=95.;";function Gf(n=26){let t=new We(2,2,n,n).rotateX(-Math.PI/2),e=t.attributes.position.count,i=new hn,s=new Float32Array(e*4),r=new Float32Array(e*2);for(let a=0;a<e;a++)s.set([0,1,0,1],a*4),r.set([255,0],a*2);return i.index=t.index,i.setAttribute("position",t.attributes.position),i.setAttribute("nor",new Be(s,4)),i.setAttribute("ak",new Be(r,2)),i.userData.s=1,i}function Y2(){let n=[-.29,.15,0],t=[.29,.15,0],e=[0,.27,0],i=[-.13,0,0],s=[.13,0,0],r=[];for(let p of[1,-1]){let v=[0,.082,.098*p],x=[0,.03,.03*p];r.push([n,i,v,0,p],[i,s,v,0,p],[s,t,v,0,p],[n,v,x,0,-p],[v,t,x,0,-p],[[-.135,.05,.012*p],[.135,.05,.012*p],e,1,p])}let a=r.length*3,l=new Float32Array(a*3),o=new Float32Array(a*4),c=new Float32Array(a*2),h=Wr(),d=Wr();r.forEach(([p,v,x,f,m],_)=>{h.set(...v).sub(d.set(...p));let y=Wr(...x).sub(d);h.cross(y).normalize(),h.z*m<0&&(h.negate(),[v,x]=[x,v]),[p,v,x].forEach((S,E)=>{l.set(S,(_*3+E)*3),o.set([h.x,h.y,h.z,1],(_*3+E)*4),c.set([255*(S[1]<.06&&f===0?.72:1),f],(_*3+E)*2)})});let u=new hn;return u.setAttribute("position",new Be(l,3)),u.setAttribute("nor",new Be(o,4)),u.setAttribute("ak",new Be(c,2)),u.setIndex(Array.from({length:a},(p,v)=>v)),u.userData.s=1,u}function Z2(n,t,e,i){let s=(c,h,d)=>yn(n,t,i[c],h,{tex:e,...d}),r="vec3 spin(vec3 q,vec3 o,int ax,float w){ q-=o; float s=sin(w), c=cos(w); if(ax==0) q.yz=vec2(c*q.y-s*q.z,s*q.y+c*q.z); else if(ax==1) q.xz=vec2(c*q.x+s*q.z,-s*q.x+c*q.z); else q.xy=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return q+o; }",a=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.yz=vec2(c_*q.y-s_*q.z,s_*q.y+c_*q.z); q+=o_; n.yz=vec2(c_*n.y-s_*n.z,s_*n.y+c_*n.z); }`,l=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.xz=vec2(c_*q.x+s_*q.z,-s_*q.x+c_*q.z); q+=o_; n.xz=vec2(c_*n.x+s_*n.z,-s_*n.x+c_*n.z); }`,o=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.xy=vec2(c_*q.x-s_*q.y,s_*q.x+c_*q.y); q+=o_; n.xy=vec2(c_*n.x-s_*n.y,s_*n.x+c_*n.y); }`;return{block:s("block",110,{bend:"if(q.y<.12){ float kz=mix(1.,.55,clamp((c.w-1.)*1.1,0.,1.)); vec2 f=abs(q.xz), h=vec2(.157,.094); q.xz=sign(q.xz)*(min(f,h)+max(f-h,0.)*kz); q.y=.12-(.12-q.y)*c.w; n=normalize(vec3(n.x/kz,n.y/c.w,n.z/kz)); }",cut:"if(position.y*sc<.12) hy=-9.;",look:"vec3 g0=grain(P,n); a=g0; n=bump(P,n,1.9,.40); n=bump(P+.37,n,6.3,.22); a=mix(pow(a,vec3(1.16))*vec3(.86,.76,.65),a*vec3(1.0,.92,.82),.6*smoothstep(.35,.95,ao)); float sk=smoothstep(.17,.06,Q.y), dr=1.-smoothstep(.22,.66,texture2D(fA,fuv(P.xz)).g); a=mix(a,mix(pow(g0,vec3(1.27))*vec3(.70,.665,.62),g0*vec3(1.10,1.02,.925),dr),sk); ao=mix(ao,1.,sk*.7); float wl=smoothstep(.05,.0,P.y-texture2D(fF,fuv(P.xz)).r-max(0.,texture2D(fW,fuv(P.xz)).x)); a=mix(a,pow(a,vec3(1.3))*.62,wl*.8*(1.-sk*.8)); a*=mix(vec3(1.),mix(vec3(.76,.73,.70),vec3(1.10,1.08,1.05),C.x),1.-sk); gl=.04+.16*C.y*(1.-sk); ro=18.; so=.02;"}),peb:s("peb",1e3,{look:"float s=texture2D(noi,Q.xz*5.+C.w).r; a*=.70+.55*s; a=mix(a,a*1.5+.05,smoothstep(.62,.68,texture2D(noi,Q.xy*3.3+C.w*1.7).g)*.5); float w=smoothstep(.03,.0,texture2D(fW,fuv(P.xz)).x-.004); gl=mix(.75,.12,w); a*=mix(.62,1.,w); ro=60.; so=.03;"}),net:yn(n,t,Gf(),14,{tex:e,shadow:!1,two:!0,head:"uniform sampler2D fF;",bend:"vec2 w=q.xz*abs(a.w)+a.xz; vec4 F0_=textureLod(fF,fuv(w),0.), F1=textureLod(fF,fuv(w+vec2(.06,0.)),0.), F2=textureLod(fF,fuv(w+vec2(0.,.06)),0.); float y=max(F0_.r,F0_.a), dr=c.y*(.75+.25*sin(q.x*5.+q.z*4.+time*9.)); q.y=(y-a.y+dr*.8)/abs(a.w)+.030; n=normalize(vec3(y-max(F1.r,F1.a),.06,y-max(F2.r,F2.a)));",look:"float r=length(Q.xz)+.045*sin(atan(Q.x,Q.z)*5.+C.w*3.); vec2 p=vec2(Q.x+Q.z,Q.x-Q.z)*4.6+C.w*.31, g=abs(fract(p)-.5); float l=min(g.x,g.y), kn=length(g), t=texture2D(noi,Q.xz*1.35+C.w*.37).r+.10*texture2D(noi,Q.xz*6.).g, lf=smoothstep(.66,.69,t), rim=smoothstep(.050,.030,abs(r-.94)), hole=texture2D(noi,Q.xz*.9+C.w*.7).g-(1.-C.x)*.62; if(r>.985||hole<.0||(l>.090&&kn>.17&&lf<.5&&rim<.5)) discard; a=mix(vec3(.22,.225,.09),vec3(.10,.125,.04),smoothstep(.02,.095,l)); vec3 kelp=mix(vec3(.050,.135,.030),vec3(.20,.31,.055),texture2D(noi,Q.xz*5.+.3).g); a=mix(a,kelp,lf); a=mix(a,vec3(.44,.35,.20),rim*(1.-lf)); n=bump(P,n,5.,.35); em=kelp*sunC*.03*lf; gl=mix(.25,.9,lf); ro=34.; so=.03;"}),reed:s("grass",110,{shadow:!1,two:!0,bend:"float w=sin(time*1.6+a.x*1.7+a.z)*.6+sin(time*3.1+a.x*3.)*.3; q.x+=(w*.07+.04)*q.y*q.y*3.;",look:"a=mix(vec3(.075,.17,.035),mix(vec3(.24,.44,.09),vec3(.56,.62,.20),C.x*.6),smoothstep(.3,1.,E.x)); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.30,.44,.08)*sunC*th*.16*E.x; gl=.10;"}),boat:yn(n,t,Y2(),8,{tex:e,two:!0,look:"float w=texture2D(noi,Q.xy*3.+C.w).r; a=mix(vec3(.88,.87,.83),vec3(.95,.95,.93),w); float rim=smoothstep(.030,.012,abs(Q.y-(.082+abs(Q.x)*.235))); if(E.y>.5) a=mix(C.rgb,C.rgb*.72,smoothstep(.02,.0,abs(Q.x)-.002)*.6); else a=mix(a,C.rgb,rim); float wl=smoothstep(.05,.0,Q.y); a*=mix(vec3(1.),vec3(.66,.74,.78),wl); gl=.10; ro=20.; so=.05; em=a*sunC*max(dot(-n,sunDir),0.)*.10;"}),tetra:s("tetra",14,{wet:!0,look:"float s=texture2D(noi,Q.xz*1.4+Q.y+C.w).r; a=mix(vec3(.36,.355,.34),vec3(.56,.545,.51),s); a*=.82+.3*texture2D(noi,Q.xy*5.+C.w).g; float y=P.y-texture2D(fF,fuv(P.xz)).r; a=mix(a,vec3(.10,.15,.055),smoothstep(.16,.02,y+.10*(s-.5))*.75); n=bump(Q,n,2.6,.30); gl=.06+.5*smoothstep(.10,.0,y); ro=26.; so=.05;"}),coral:s("coral",14,{wet:!0,bend:"q.xz+=sin(time*1.3+a.x*3.+q.y*5.)*.010*q.y;",look:"float h=smoothstep(.12,.44,Q.y); a=mix(C.rgb*.62,C.rgb*1.05,smoothstep(.3,1.,ao)); a=mix(a,vec3(1.,.90,.84),h*h*.65); if(E.y>1.5) a=mix(vec3(.36,.50,.12),vec3(.78,.80,.32),smoothstep(.4,.9,ao)); n=bump(Q,n,6.,.35); gl=.30; ro=22.; em=C.rgb*night*(.10+.25*h);"}),sponge:s("sponge",14,{bend:"float f=c.w; q.xz*=1.+f*.30*sin(clamp(q.y/.30,0.,1.)*3.14); q.y*=1.+.12*f;",look:"a=mix(vec3(.95,.70,.20),vec3(.70,.42,.075),C.w*.75)*mix(.42,1.05,smoothstep(.2,.9,ao)); a*=.88+.24*texture2D(noi,Q.xy*6.).r; n=bump(Q,n,7.,.35); gl=.10+.45*C.w; ro=24.;"}),duck:s("duck",10,{look:"a=E.y>1.5?vec3(1.,.30,.03):vec3(1.,.74,.045); so=.045; gl=1.; ro=130.; ao=mix(ao,1.,.3); a*=.97+.06*smoothstep(-.2,.6,n.y); vec3 e_=(Q-vec3(sign(Q.x)*.046,.268,.236))/vec3(.0185,.0215,.030); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.010),eg); em=vec3(.85)*eg*smoothstep(.42,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x);"}),penguin:s("penguin",10,{bend:`if(k>1.5&&k<2.5){ float e=sign(q.x); ${o("vec3(e*.105,.27,0.)","e*(.10+c.w*1.25)")} } if(k<2.5&&c.r>.01){ ${a("vec3(0.,.02,0.)","c.r*.34*smoothstep(.05,.35,q.y)")} }`,look:"if(E.y<.5){ float be=smoothstep(.0,.022,Q.z-.030-.9*max(0.,abs(Q.x)-.052)-.10*smoothstep(.28,.42,Q.y)), ck=smoothstep(.028,.012,length((Q-vec3(sign(Q.x)*.060,.318,.036))*vec3(1.,.7,1.))-.012); a=mix(vec3(.022,.028,.045),vec3(.90,.91,.92),be); a=mix(a,vec3(1.,.66,.10),ck); a=mix(a,vec3(1.,.80,.30),be*smoothstep(.20,.29,Q.y)*smoothstep(.34,.28,Q.y)*.55); gl=.22; ro=22.; float fc=smoothstep(.052,.040,length((Q-vec3(sign(Q.x)*.030,.362,.072))*vec3(1.,.88,.9)))*step(.02,Q.z); a=mix(a,vec3(.93,.93,.92),fc); vec3 e_=(Q-vec3(sign(Q.x)*.034,.366,.082))/vec3(.0140,.0165,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.008),eg); em=vec3(.85)*eg*smoothstep(.45,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else if(E.y<1.5){ vec3 e_=(Q-vec3(sign(Q.x)*.034,.366,.082))/vec3(.0140,.0165,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(vec3(.93),vec3(.008),eg); gl=1.; ro=200.; em=vec3(.85)*eg*smoothstep(.45,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else if(E.y<2.5){ a=mix(vec3(.03,.035,.055),vec3(.85),smoothstep(.2,-.4,M.x*sign(Q.x))); gl=.2; } else { a=vec3(1.,.40,.05); gl=.3; } so=.03;"}),whale:s("whale",5,{wet:!0,bend:`if(q.z<-.12){ float w=sin(c.w*2.4)*.30*smoothstep(-.12,-.55,q.z); ${a("vec3(0.,.02,-.12)","w")} } if(k>2.5){ ${o("vec3(sign(q.x)*.19,-.06,.16)","sign(q.x)*sin(c.w*1.7)*.28")} }`,look:"float be=smoothstep(.02,-.05,Q.y+.03*sin(Q.z*7.)); a=mix(vec3(.075,.165,.27),vec3(.13,.27,.40),texture2D(noi,Q.xz*2.).r); a=mix(a,vec3(.86,.90,.92),be); a*=1.-.35*be*smoothstep(.75,.98,sin(Q.x*105.))*smoothstep(.0,.2,Q.z); a=mix(a,vec3(.70,.80,.86),smoothstep(.62,.70,texture2D(noi,Q.zy*3.7+.3).g)*.35*(1.-be)); vec3 e_=(Q-vec3(sign(Q.x)*.202,.035,.300))/vec3(.030,.024,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); eg*=step(.15,abs(Q.x)); a=mix(a,vec3(.95),smoothstep(1.45,1.32,ey)*step(.15,abs(Q.x))); a=mix(a,vec3(.008),eg); em=vec3(.9)*eg*smoothstep(.45,.30,length(e_.yz-vec2(.35,.25)))*(.25+sunC.x*.10+skyC.x); so=.045; gl=.95; ro=70.;"}),turtle:s("turtle",8,{bend:`if(k>2.5){ float e=sign(q.x), f=q.z>0.?1.:-1.; ${l("vec3(e*.15,.045,.16*f)","e*sin(c.w+(e*f>0.?0.:3.1))*.42")} q.y+=max(0.,sin(c.w+(e*f>0.?1.57:4.7)))*.035*smoothstep(.12,.3,abs(q.x)); }`,look:"if(E.y<.5){ vec2 h=Q.xz*vec2(8.2,7.4)+vec2(.0,.35); h.x+=.5*mod(floor(h.y),2.); vec2 g=fract(h)-.5; float e=max(abs(g.x)*1.05,abs(g.y)); float ed=smoothstep(.40,.48,e); a=mix(mix(vec3(.30,.22,.085),vec3(.50,.40,.15),smoothstep(.42,.0,e)),vec3(.11,.095,.045),ed); a=mix(a,vec3(.62,.58,.34),smoothstep(.055,.035,Q.y)); n=normalize(n+vec3(g.x,0.,g.y)*ed*.5); gl=.45; ro=40.; } else if(E.y<1.5){ a=vec3(.01); gl=1.; ro=160.; } else { a=mix(vec3(.30,.40,.17),vec3(.62,.66,.38),smoothstep(.45,.62,texture2D(noi,Q.xz*6.).r)); gl=.2; }"}),squid:s("squid",8,{wet:!0,bend:"if(k>2.5){ float i=k-3., w=i*.7854+.39, r=length(q.xz); vec2 d=vec2(sin(w),cos(w)); float L=length(c.xy), m=L>.01?pow(max(0.,dot(d,c.xy/L)),10.)*c.z:0., s=clamp((r-.06)/.36,0.,1.); q.y+=sin(time*2.2+i*1.9+r*9.)*.016*s; q.xz+=vec2(d.y,-d.x)*sin(time*1.6+i*2.3+r*7.)*.030*s; vec2 t=c.xy*s; q=mix(q,vec3(t.x+q.x*.10,.05+.26*sin(s*2.6)*L+.02,t.y+q.z*.10),m); } else { q.y+=.010*sin(time*2.+a.x); q.xz*=1.+.03*sin(time*2.+a.x)*smoothstep(.1,.3,q.y); }",look:"if(E.y>.5&&E.y<1.5){ a=vec3(.96,.93,.84); gl=1.; ro=160.; vec3 e_=(Q-vec3(sign(Q.x)*.068,.176,.146))/vec3(.0165,.0190,.022); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.01),eg); em=vec3(.9)*eg*smoothstep(.55,.35,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else { float s=texture2D(noi,Q.xz*3.+Q.y*2.).r; a=mix(vec3(.62,.12,.13),vec3(.92,.34,.22),s); a=mix(a,vec3(1.,.72,.52),smoothstep(.66,.74,texture2D(noi,Q.xy*7.+Q.z*5.).g)*.6); if(E.y>2.5) a=mix(a,vec3(1.,.74,.62),smoothstep(.1,-.6,M.y)*.9); so=.045; gl=.55; ro=36.; }"}),pit:s("pit",14,{bend:"if(k>1.5){ float r=length(q.xz); q.y-=c.w*max(0.,.275-r)*1.15; q.xz*=1.+c.w*.10*(1.-r*3.); }",look:"if(E.y<.5){ a=grain(P,n)*vec3(.95,.86,.76); n=bump(P,n,3.,.4); } else if(E.y<1.5){ a=vec3(.012,.009,.006); ao=.2; } else { float v=abs(fract(atan(Q.x,Q.z)*1.432+.5)-.5); a=mix(vec3(.16,.22,.055),vec3(.38,.44,.14),smoothstep(.0,.3,v)); a=mix(a,vec3(.44,.32,.14),smoothstep(.4,.7,texture2D(noi,Q.xz*4.+C.x).r)*.7); gl=.12; }",two:!0}),clam:s("clam",14,{bend:`if(k>1.5){ ${a("vec3(0.,.115,-.135)","c.w")} }`,look:"if(E.y>.5&&E.y<1.5){ float s=texture2D(noi,Q.xz*7.).r; a=mix(vec3(.05,.12,.55),vec3(.10,.62,.80),smoothstep(.45,.7,s)); a=mix(a,vec3(.75,.35,.95),smoothstep(.10,.16,length(Q.xz))*.6); gl=.8; ro=60.; em=vec3(.08,.42,1.)*(.05+.65*night)*smoothstep(.5,.8,s); } else { float r=length(Q.xz+vec2(0.,.14)); a=mix(vec3(.80,.66,.55),vec3(.95,.90,.84),.5+.5*sin(r*120.)); a=mix(a,vec3(.86,.45,.42),smoothstep(.55,.9,texture2D(noi,Q.xz*3.+.4).g)*.35); a*=mix(.55,1.,ao); gl=.30; ro=36.; }"}),pearl:s("pearl",12,{bend:`if(k>1.5){ ${a("vec3(0.,.085,-.135)","c.w*.16")} }`,look:"if(E.y>.5&&E.y<1.5){ float f=pow(abs(1.-max(dot(n,-normalize(P-eye)),0.)),2.); a=mix(vec3(.95,.90,.88),vec3(.80,.72,.98),f); gl=1.; ro=140.; em=vec3(1.,.82,.70)*(.10+.55*night+.9*C.w*C.w); } else { float in_=smoothstep(.1,-.1,dot(normalize(vec3(Q.x,Q.y-.09,Q.z)),M)); a=mix(vec3(.23,.20,.19)*(.7+.7*texture2D(noi,Q.xz*5.).r),mix(vec3(.86,.80,.84),vec3(.66,.80,.86),texture2D(noi,Q.xz*2.4).g),in_); gl=.2+.6*in_; ro=40.; }"}),lamp:s("lamp",16,{bend:"if(k>.5&&k<2.5) q.x+=sin(time*1.9+a.x*5.)*.10*(q.y-.60);",look:"if(E.y<.5){ a=mix(vec3(.27,.20,.14),vec3(.58,.48,.36),texture2D(noi,vec2(Q.x*6.+Q.z*6.,Q.y*.9)).r); n=bump(Q,n,5.,.4); gl=.05; } else if(E.y<1.5){ float f=pow(max(dot(n,-normalize(P-eye)),0.),1.2); a=vec3(.9,.7,.4); gl=.6; ro=120.; em=vec3(3.6,1.75,.48)*C.w*(.35+.9*f); } else if(E.y<2.5){ a=vec3(.055,.06,.075); gl=.7; ro=50.; } else { a=vec3(.40,.38,.35)*(.7+.6*texture2D(noi,Q.xz*5.).g); }"}),palm:s("palm",8,{shadow:!1,two:!0,bend:"float g=abs(wind), w=sin(time*(1.1+2.2*g)+a.x)*.5+sin(time*(2.3+3.*g)+a.z)*.25; q.x+=w*.035*(1.+2.*g)*q.y*q.y*.3; vec2 wd=vec2(cos(atan(2.*(r.w*r.y+r.x*r.z),1.-2.*(r.y*r.y+r.x*r.x))),sin(atan(2.*(r.w*r.y+r.x*r.z),1.-2.*(r.y*r.y+r.x*r.x)))); /* the wind in the palm's own directions */ q.xz+=wd*wind*(.115+.03*w)*q.y*q.y; q.y-=g*.05*q.y*q.y; if(k>.5&&k<1.5){ float R=length(q.xz-vec2(.34,.08)); q.y+=sin(time*(2.1+5.*g)+q.x*3.+q.z*4.+a.x)*.045*(1.+1.6*g)*R; q.x+=w*.05*R; q.xz+=wd*wind*.30*R; }",look:"if(E.y<.5){ a=mix(vec3(.28,.21,.15),vec3(.50,.40,.30),.5+.5*sin(Q.y*52.)); a*=.8+.4*texture2D(noi,Q.xy*2.).r; } else if(E.y<1.5){ a=mix(vec3(.045,.115,.022),vec3(.20,.31,.060),E.x); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.26,.40,.05)*sunC*th*.16; gl=.18; ro=20.; } else a=vec3(.30,.18,.07);"}),grass:s("grass",90,{shadow:!1,two:!0,bend:"float w=sin(time*1.6+a.x*1.7+a.z)*.6+sin(time*(3.1+6.*abs(wind))+a.x*3.)*(.3+.5*abs(wind)); q.x+=(w*.07+.05+.22*abs(wind))*q.y*q.y*3.;",look:"a=mix(vec3(.10,.15,.035),mix(vec3(.30,.38,.10),vec3(.62,.58,.27),C.x),smoothstep(.3,1.,E.x)); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.36,.40,.09)*sunC*th*.14*E.x; gl=.05;"})}}var K2="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Zo=class{constructor(t,e=6){this.r=t;let i=new hn;i.setAttribute("position",new gn([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new ie(i),this.quad.frustumCulled=!1,this.sc=new Mi,this.sc.add(this.quad),this.cam=new Vs;let s=o=>({value:o}),r=(o,c)=>new ge({uniforms:o,vertexShader:K2,fragmentShader:c,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Bi}),a=Wn;this.rt=new wn(4,4,{type:a,samples:4,depthTexture:new ts(4,4,Ci)}),this.b=Array.from({length:e},()=>new wn(4,4,{type:a,depthBuffer:!1})),this.h=[0,1].map(()=>new wn(4,4,{type:a,depthBuffer:!1})),this.prev=new ze,this.inv=new ze,this.vp=new ze,this.first=!0,this.down=r({t:s(null),px:s(new Kt),k:s(0)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.5+(texture2D(t,u+px*vec2(1.2,1.2)).rgb+texture2D(t,u+px*vec2(-1.2,1.2)).rgb+texture2D(t,u+px*vec2(1.2,-1.2)).rgb+texture2D(t,u-px*1.2).rgb)*.125; if(!(dot(c,vec3(1.))<1e5)) c=vec3(0.); if(k>0.){ c=min(c,vec3(26.)); float m=max(c.r,max(c.g,c.b)); c*=smoothstep(1.8,5.5,m)*.90+.10; } gl_FragColor=vec4(c,1.); }"),this.up=r({t:s(null),px:s(new Kt),k:s(1)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.25+(texture2D(t,u+px*vec2(1.,0.)).rgb+texture2D(t,u-px*vec2(1.,0.)).rgb+texture2D(t,u+px*vec2(0.,1.)).rgb+texture2D(t,u-px*vec2(0.,1.)).rgb)*.125+(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb)*.0625; gl_FragColor=vec4(c*k,1.); }"),this.up.blending=Xe,this.up.blendSrc=this.up.blendDst=we,this.up.transparent=!0;let l="uniform vec2 nf; uniform vec4 fo; float coc(float z){ z=2.*nf.x*nf.y/(nf.y+nf.x-(z*2.-1.)*(nf.y-nf.x)); return z<fo.x?-min(1.,(fo.x-z)/fo.x*fo.z):z>fo.y?min(1.,(z-fo.y)/z*fo.w*.76):0.; }";this.foc={nf:s(new Kt(.1,1e3)),fo:s(new fe(6,12,2,2))},this.half=r({t:s(null),d:s(null),px:s(new Kt),...this.foc},`precision highp float; precision highp sampler2D; uniform sampler2D t,d; uniform vec2 px; varying vec2 u; ${l} void main(){ vec3 c=vec3(0.); float w=0., k=coc(texture2D(d,u).r); for(int i=0;i<4;i++){ vec2 q=u+px*(vec2(float(i&1),float(i>>1))-.5); vec3 a=min(texture2D(t,q).rgb,vec3(40.)); float e=1./(1.+max(a.r,max(a.g,a.b))*.35); c+=a*e; w+=e; } gl_FragColor=vec4(c/w,k); }`),this.disc=r({t:s(null),px:s(new Kt),R:s(9)},"precision highp float; precision highp sampler2D; uniform sampler2D t; uniform vec2 px; uniform float R; varying vec2 u; void main(){ vec4 c=texture2D(t,u); float cr=abs(c.a), W=1., N=c.a<0.?-c.a:0.; vec3 s=c.rgb; float ig=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); for(int i=1;i<TAPS;i++){ float f=sqrt(float(i)/float(TAPS)), a=float(i)*2.399963+ig*.12; vec4 q=texture2D(t,u+px*R*f*vec2(cos(a),sin(a))); float qr=abs(q.a); if(q.a>0.) qr=min(qr,max(cr,q.a*.0+cr)); float w=smoothstep(f-.14,f+.05,max(qr,.0))*(1.+dot(q.rgb,vec3(.22))*.55); s+=q.rgb*w; W+=w; N+=q.a<0.?-q.a*w*.12:0.; } gl_FragColor=vec4(s/W,clamp(max(c.a>0.?c.a:0.,min(1.,N)),0.,1.)); }"),this.disc.defines={TAPS:26},this.even=r({t:s(null),px:s(new Kt),R:s(9)},"uniform sampler2D t; uniform vec2 px; uniform float R; varying vec2 u; void main(){ vec4 c=texture2D(t,u); vec2 q=px*(.45+R*.135*min(1.,c.a*1.25)); vec3 s=c.rgb*.20+(texture2D(t,u+q).rgb+texture2D(t,u-q).rgb+texture2D(t,u+q*vec2(1.,-1.)).rgb+texture2D(t,u+q*vec2(-1.,1.)).rgb)*.125+(texture2D(t,u+q*vec2(1.7,0.)).rgb+texture2D(t,u-q*vec2(1.7,0.)).rgb+texture2D(t,u+q*vec2(0.,1.7)).rgb+texture2D(t,u-q*vec2(0.,1.7)).rgb)*.075; gl_FragColor=vec4(s,c.a); }"),this.last=r({hb:s(null),hk:s(0),t:s(null),d:s(null),b:s(null),re:s(new ze),amt:s(0),seed:s(0),flash:s(new nt),asp:s(1),ex:s(1),sun:s(new nt),eve:s(0),dull:s(0)},`precision highp float; uniform sampler2D t,d,b,hb; uniform mat4 re; uniform float amt,seed,asp,ex,eve,dull,hk; uniform vec3 sun,flash; varying vec2 u;
			vec3 agx(vec3 c){ const mat3 A=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956), I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859), O=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405), B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
				c=I*(A*(c*1.5)); c=clamp((log2(max(c,1e-10))+12.47393)/16.499999,0.,1.); vec3 x=c*c, y=x*x; c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232; c=pow(max(O*c,vec3(0.)),vec3(2.2)); return clamp(B*c,0.,1.); }
			void main(){ vec3 c=texture2D(t,u).rgb; if(!(dot(c,vec3(1.))<1e5)) c=vec3(.1); if(hk>.5){ vec4 hq=texture2D(hb,u); if(hq.a<=1.) c=mix(c,hq.rgb,smoothstep(.03,.30,hq.a)); } float z=texture2D(d,u).r; float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy+seed*7.,vec2(.06711056,.00583715))));
				if(amt>0.){ vec4 q=re*vec4(vec3(u,z)*2.-1.,1.); vec2 v=(u-(q.xy/q.w*.5+.5))*amt; v.x*=asp; float L=length(v), M=.05; v*=min(1.,M/max(L,1e-5)); L=min(L,M); v.x/=asp; if(L>.0016){ vec3 s=c; float w=1.; int n=int(clamp(L*150.,3.,8.)); for(int i=0;i<n;i++){ float f=(float(i)+ig)/float(n)-.5; s+=min(texture2D(t,u+v*f).rgb,vec3(30.)); w+=1.; } c=s/w; } }
				vec2 r=(u-.5)*vec2(min(asp,1.),min(1./asp,1.))*2.; float rr=dot(r,r); c+=texture2D(b,u).rgb*.065; c*=ex; if(sun.z>0.){ vec2 q=(u-sun.xy)*vec2(asp,1.); float a=atan(q.y,q.x), l=length(q); c+=mix(vec3(1.,.90,.74),vec3(1.,.58,.26),eve)*sun.z*(.085/(1.+l*l*22.)+.035*exp(-l*4.)*(.6+.4*sin(a*7.+1.))*(.7+.3*sin(a*13.))); vec2 g=u-.5, h=sun.xy-.5; for(int i=0;i<3;i++){ float f=i==0?-.55:i==1?-.95:.42; vec2 e=(u-(.5+h*f))*vec2(asp,1.); float n=smoothstep(i==1?.085:.045,i==1?.070:.028,length(e)); c+=(i==1?vec3(.10,.15,.20):vec3(.22,.13,.06))*n*sun.z*.055; } }
				c+=flash; float n=max(c.r,max(c.g,c.b)); if(n>1.6) c*=(1.6+(1.-exp(-(n-1.6)/3.4))*3.0)/n; c*=1.-smoothstep(.75,2.8,rr)*.26;
				c=agx(c); c=mix(c*12.92,1.055*pow(max(c,vec3(1e-9)),vec3(1./2.4))-.055,step(.0031308,c)); float l=dot(c,vec3(.2126,.7152,.0722)); c=l+(c-l)*(1.20-.02*eve); c=mix(c,smoothstep(.0,.975,c),.40); float k=smoothstep(.1,.8,l); c*=mix(mix(vec3(.925,.995,1.085),vec3(1.0,.995,1.0),eve),vec3(1.015,1.,.97),k); c=c*.985+mix(vec3(.009,.013,.019),vec3(.020,.014,.023),eve); c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(.92,.96,1.02)*.80,dull);
				float gr=fract(sin(dot(gl_FragCoord.xy+seed*13.7,vec2(12.9898,78.233)))*43758.5453)-.5; c+=gr*.017*(1.-l*.6); gl_FragColor=vec4(c,1.); }`)}size(t,e){if(!(this.rt.width===t&&this.rt.height===e)){this.rt.setSize(t,e),this.b.forEach((i,s)=>i.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1)));for(let i of this.h)i.setSize(Math.max(2,t>>1),Math.max(2,e>>1))}}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}draw(t,e,{blur:i=0,flash:s,sun:r,seed:a=0,ex:l=1,eve:o=0,dull:c=0,focus:h=null,to:d=null}){let u=this.r,p=this.rt;if(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.inv.copy(this.vp).invert(),u.autoClear=!0,u.setRenderTarget(p),u.render(t,e),u.autoClear=!1,h){let[_,y]=this.h,S=this.half.uniforms,E=this.disc.uniforms;this.foc.nf.value.set(e.near,e.far),this.foc.fo.value.set(...h),S.t.value=p.texture,S.d.value=p.depthTexture,S.px.value.set(1/p.width,1/p.height),this.pass(this.half,_),E.t.value=_.texture,E.px.value.set(1/_.width,1/_.height),E.R.value=Math.min(_.width,_.height)*.034,this.pass(this.disc,y),this.even.uniforms.t.value=y.texture,this.even.uniforms.R.value=E.R.value,this.even.uniforms.px.value.set(1/y.width,1/y.height),this.pass(this.even,_)}let v=p.texture,x=p.width,f=p.height;this.b.forEach((_,y)=>{this.down.uniforms.t.value=v,this.down.uniforms.px.value.set(1/x,1/f),this.down.uniforms.k.value=y?0:1,this.pass(this.down,_),v=_.texture,x=_.width,f=_.height});for(let _=this.b.length-1;_>0;_--){let y=this.b[_];this.up.uniforms.t.value=y.texture,this.up.uniforms.px.value.set(1/y.width,1/y.height),this.pass(this.up,this.b[_-1])}let m=this.last.uniforms;this.first&&(this.prev.copy(this.vp),this.first=!1),m.re.value.multiplyMatrices(this.prev,this.inv),this.prev.copy(this.vp),m.hb.value=this.h[0].texture,m.hk.value=h?1:0,m.t.value=p.texture,m.d.value=p.depthTexture,m.b.value=this.b[0].texture,m.amt.value=i,s?m.flash.value.set(...s):m.flash.value.set(0,0,0),m.ex.value=l,m.seed.value=a,m.asp.value=p.width/p.height,m.eve.value=o,m.dull.value=c,r&&m.sun.value.copy(r),this.pass(this.last,d),u.autoClear=!0}};async function xm(n){let t=await createImageBitmap(await(await fetch(n+ys)).blob(),{colorSpaceConversion:"none"}),e=document.createElement("canvas");e.width=2048,e.height=1024;let i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(t,0,0);let s=i.getImageData(0,0,2048,1024).data,r=a=>{let l=new Uint8Array(1048576);for(let c=0;c<512;c++)for(let h=0;h<512;h++)for(let d=0;d<4;d++)l[(c*512+h)*4+d]=s[((a*512+c)*2048+d*512+h)*4];let o=new Ti(l,512,512,Sn);return o.magFilter=Ge,o.minFilter=di,o.generateMipmaps=!0,o.needsUpdate=!0,o};return[r(0),r(1)]}var Ko=0,Wf=1,_h=2,gm=3,ve=Math.random;function vm(n,[t,e],i=2200){let s=new Float32Array(i*3),r=new Float32Array(i*3),a=new Float32Array(i),l=new Float32Array(i),o=new Float32Array(i),c=new Float32Array(i),h=new Uint8Array(i),d=new Float32Array(i),u=0,p=0,v=new We(2,2),x=new xn;x.index=v.index,x.setAttribute("position",v.attributes.position);let f=E=>new un(new Float32Array(i*E),E).setUsage(Qn),m=f(4),_=f(4);x.setAttribute("a",m),x.setAttribute("b",_),x.instanceCount=0;let y=new ie(x,new ge({uniforms:{...gt,pA:{value:t},pB:{value:e}},transparent:!0,depthWrite:!1,toneMapped:!1,side:qe,blending:Xe,blendSrc:we,blendDst:zn,blendSrcAlpha:vn,blendDstAlpha:we,vertexShader:`${xe} ${mr} attribute vec4 a,b; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am; varying float kd,sh; void main(){ u=position.xy; kd=floor(b.w); float sd=fract(b.w); vec4 m=viewMatrix*vec4(a.xyz,1.); float z=-m.z; sh=sunny(a.xyz+vec3(0.,.03,0.),.05); vec3 v=normalize(a.xyz-eye); float ph=dot(v,sunDir);
			if(kd<.5){ vec3 w=mat3(viewMatrix)*vec3(b.y,b.z,0.); vec2 d=w.xy; float l=length(d), R=max(a.w,z*.0011); d=l>.01?d/l:vec2(0.,1.); float st=1.+min(l*.32,2.6); m.xy+=(vec2(-d.y,d.x)*position.x+d*position.y*st)*R; float al=b.x*min(1.,a.w/R); c=vec4(sunC*sh*(.10+hg(ph,.70)*.30)+skyC*1.05,al*.85); }
			else if(kd>1.5&&kd<2.5){ float R=max(a.w,z*.0009); float r=sd*6.28+time*6.*(sd-.5); m.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*R*vec2(1.,.75+.25*sd); c=vec4(vec3(.52,.40,.265)*(.75+.5*sd)*(sunC*sh*.42+skyC*.9),b.x); }
			else { float r=sd*6.2832, cs=cos(r), sn=sin(r); m.xy+=mat2(cs,sn,-sn,cs)*position.xy*a.w; m.z+=a.w*.35; float f=floor(sd*3.999); qv=(position.xy*vec2(.5,-.5)+.5+vec2(mod(f,2.),floor(f/2.)))*.5; vec3 S=mat3(viewMatrix)*sunDir, s=vec3(transpose(mat2(cs,sn,-sn,cs))*S.xy,S.z), w=mat3(viewMatrix)*vec3(0.,1.,0.); w.xy=transpose(mat2(cs,sn,-sn,cs))*w.xy; vec3 p1=max(s,0.), p2=max(-s,0.); l1=vec3(p1.x*p1.x,p1.y*p1.y,p2.z*p2.z*1.15); l2=vec3(p2.x*p2.x,p2.y*p2.y,p1.z*p1.z); am=w; c=vec4(kd<1.5?vec3(.95,.97,1.):vec3(.62,.49,.34),b.x*smoothstep(.1,.8,z)); }
			gl_Position=b.x>.004?projectionMatrix*m:vec4(2.,2.,2.,1.); }`,fragmentShader:`${xe} uniform sampler2D pA,pB; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am; varying float kd,sh; void main(){ if(kd<.5||kd>1.5&&kd<2.5){ float r=length(u), k=c.a*smoothstep(1.,kd<.5?.25:.7,r); if(k<.004) discard; gl_FragColor=vec4(c.rgb*(kd<.5?.75+.5*(1.-r):.8+.3*u.y)*k,k); return; } vec4 A=texture2D(pA,qv); vec3 B=texture2D(pB,qv).rgb; float a=smoothstep((1.-c.a)*.40,1.05,A.a)*c.a; if(a<.003) discard; float s=dot(A.rgb,l1)+dot(B,l2); vec3 up=max(am,0.), dn=max(-am,0.); float sk=dot(A.rgb,up*up)+dot(B,dn*dn); gl_FragColor=vec4(c.rgb*(sunC*sh*(.62*s+.10)+skyC*(.45+.70*sk)+gndC*.15)*a,a); }`}));y.frustumCulled=!1,y.renderOrder=20,n.add(y);let S=(E,M,g,b,A,T,D,F,U,W)=>{let X=u;u=(u+1)%i;let Z=X*3;s[Z]=M,s[Z+1]=g,s[Z+2]=b,r[Z]=A,r[Z+1]=T,r[Z+2]=D,a[X]=l[X]=F,o[X]=U,c[X]=W,h[X]=E,d[X]=ve()};return{mesh:y,add:S,clear(){a.fill(0)},strike(E,M,g,b,A,T){let D=Math.ceil(3+9*T);for(let F=0;F<D;F++){let U=ve()*6.28,W=.25+.5*ve(),X=ve();S(Ko,E+(ve()-.5)*.1,M+.02,g+(ve()-.5)*.1,-b*.18+Math.sin(U)*W*T,(.9+2.3*X*X+.6*ve())*Math.sqrt(T),-A*.18+Math.cos(U)*W*T,.45+.45*ve(),.007+.02*ve()*ve(),.95)}ve()<.42*T&&S(Wf,E,M+.05,g,-b*.1+(ve()-.5)*.35,.55+1.1*T*ve(),-A*.1+(ve()-.5)*.35,.5+.4*ve(),.09+.12*T*ve(),.16+.18*T)},crumbs(E,M,g,b,A,T){for(let D=0;D<b;D++){let F=ve()*6.28,U=T*ve();S(_h,E+Math.sin(F)*.07*ve(),M,g+Math.cos(F)*.07*ve(),Math.sin(F)*U,A*(.4+.8*ve()),Math.cos(F)*U,.5+.4*ve(),.004+.012*ve()*ve(),1)}},dust(E,M,g,b,A,T,D){for(let F=0;F<b;F++){let U=ve()*6.28,W=A*Math.sqrt(ve());S(gm,E+Math.sin(U)*W,M+.05+.25*ve(),g+Math.cos(U)*W,Math.sin(U)*.35,.15+.4*ve(),Math.cos(U)*.35,.8+.8*ve(),T*(.6+.7*ve()),D*(.6+.4*ve()))}},burst(E,M,g,b,A,T){for(let D=0;D<b;D++){let F=ve()*6.28,U=A*Math.sqrt(ve()),W=.3+1.2*ve();S(D%3?_h:Ko,E+Math.sin(F)*U,M+ve()*.4,g+Math.cos(F)*U,Math.sin(F)*W,T*(.3+ve()),Math.cos(F)*W,.6+.7*ve(),D%3?.006+.02*ve()*ve():.004+.009*ve(),1)}},sea(E,M,g){let b=E.s,A=b.hit;p^=1;let T=0;for(let D=14;D<=192;D++)for(let F=1+(D+p&1);F<=144;F+=2){let U=D*146+F,W=A[U];if(W<.1||ve()>W*M*26)continue;let X=-4.5+(F-.5)*.0625,Z=-8+(D-.5)*.0625;if(T++>26)return;this.strike(X,b.e[U],Z,b.u[U],b.v[U],Math.min(1.25,.35+W*.9))}},update(E,M){let g=0,b=E.s,A=m.array,T=_.array;for(let D=0;D<i;D++){if(a[D]<=0||(a[D]-=M,a[D]<=0))continue;let F=D*3,U=h[D];if(U===Ko||U===_h)r[F+1]-=9.2*M*(U===Ko?.72:.9);else{let j=Math.exp(-M*1.6);r[F]*=j,r[F+2]*=j,r[F+1]=r[F+1]*j-(U===Wf?.25:.1)*M}if(s[F]+=r[F]*M,s[F+1]+=r[F+1]*M,s[F+2]+=r[F+2]*M,U===Ko||U===_h){let j=E.at(s[F],s[F+2]);if(r[F+1]<0&&s[F+1]<b.b[j]+b.h[j]){a[D]=0;continue}}let W=a[D]/l[D],X=g++*4,Z=U===Wf||U===gm;A[X]=s[F],A[X+1]=s[F+1],A[X+2]=s[F+2],A[X+3]=Z?o[D]*(1+1.9*(1-W)):o[D],T[X]=c[D]*(Z?Math.min(1,(1-W)*7)*W:Math.min(1,W*4)),T[X+1]=Math.hypot(r[F],r[F+2])*Math.sign(r[F]||1),T[X+2]=r[F+1],T[X+3]=U+d[D]*.999}return x.instanceCount=g,m.needsUpdate=_.needsUpdate=!0,g}}}var Nn=Math.random,ym=()=>{let n=new We(2,2),t=new xn;return t.index=n.index,t.setAttribute("position",n.attributes.position),t},_m={transparent:!0,depthWrite:!1,toneMapped:!1,blending:Xe,blendSrc:we,blendDst:we,blendSrcAlpha:vn,blendDstAlpha:we};function Mm(n,t,e=1500){let s=ym(),r=new Float32Array(600);for(let y=0;y<150;y++)r.set([Nn(),Nn(),Nn(),y/150],y*4);s.setAttribute("a",new un(r,4)),s.instanceCount=150;let a=new ie(s,new ge({uniforms:{...gt},..._m,vertexShader:`${xe} attribute vec4 a; varying vec2 u; varying vec3 k; void main(){ u=position.xy; float w=a.w, t=time*(.05+.07*a.y); bool sea=w>.62; vec3 p; if(sea) p=vec3(-5.5+11.*fract(a.x+t*.12),.03+tide+.05*sin(time*.7+a.z*40.)+.55*a.z*a.z,-6.6+5.2*a.y); else p=vec3(-4.6+9.2*fract(a.x+.05*sin(t*3.+a.y*9.)),.18+1.9*a.z*a.z+.12*sin(time*.6+a.x*30.),-1.8+7.6*fract(a.y+.03*sin(t*4.+a.x*7.)));
			p.x+=.30*sin(time*.31+a.y*50.)+.10*sin(time*.9+a.z*20.); p.z+=.30*cos(time*.27+a.x*50.); float bl=.5+.5*sin(time*(1.1+1.6*a.y)+a.x*60.); bl*=bl; float day=(1.-night)*(.35+.65*eve); vec3 v=normalize(p-eye); float sc=pow(max(dot(v,sunDir),0.),3.); k=sea?vec3(.10,.62,1.)*night*1.7*bl+sunC*.02*day*bl:vec3(1.,.72,.20)*(night+.45*warm)*2.1*bl*step(w,.40)+(sunC*.055*(.35+2.2*sc)+vec3(1.,.75,.45)*eve*.05)*day; float R=(sea?.016:.018)*(.6+.8*a.x)*(1.+1.2*max(night,warm*.7)); vec4 q=viewMatrix*vec4(p,1.); R=max(R,-q.z*.0016); q.xy+=position.xy*R*2.4; gl_Position=dot(k,k)>.0001?projectionMatrix*q:vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; varying vec2 u; varying vec3 k; void main(){ float r=length(u); gl_FragColor=vec4(k*(smoothstep(.38,.0,r)*1.2+.30*pow(max(0.,1.-r),2.5)),1.); }"}));a.frustumCulled=!1,a.renderOrder=22,n.add(a);let l=ym(),o=()=>{let y=new un(new Float32Array(e*4),4).setUsage(Qn);return y.array.fill(-99),y},c=o(),h=o(),d=o();l.setAttribute("a",c),l.setAttribute("b",h),l.setAttribute("c",d),l.instanceCount=e;let u=0,p=!1,v=[],x=[],f=new ie(l,new ge({uniforms:{...gt},..._m,vertexShader:`${xe} attribute vec4 a,b,c; varying vec2 u; varying vec3 k; varying float st; void main(){ u=position.xy; float t=time-a.w, L=abs(b.w), f=t/L; if(f<0.||f>1.){ gl_Position=vec4(2.,2.,2.,1.); return; } bool big=b.w<0.; float dr=big?1.9:3.2, gr=big?.55:.12; vec3 p=a.xyz+b.xyz*(1.-exp(-dr*t))/dr-vec3(0.,gr*t*t*.5,0.); float fl=.55+.45*sin(t*31.+a.x*99.); float e=big?(1.-f)*(1.-f)*mix(1.,fl,smoothstep(.35,.8,f)):sin(min(1.,f*1.02)*3.1416)*mix(.7,1.,fl); k=c.rgb*e; if(big) k+=vec3(1.)*exp(-t*7.)*2.; st=big?0.:1.; vec4 q=viewMatrix*vec4(p,1.); float R=max(c.w*(big?1.:.55+.45*e),-q.z*.0016); vec2 o=position.xy; if(!big){ float w_=a.x*7.+t*1.2, cs=cos(w_), sn=sin(w_); o=mat2(cs,sn,-sn,cs)*o; } else { vec2 ve=(viewMatrix*vec4(b.xyz*exp(-dr*t)-vec3(0.,gr*t,0.),0.)).xy; float l=length(ve); if(l>.02){ ve/=l; l=min(l*2.6,3.6); o=vec2(-ve.y,ve.x)*position.x+ve*(position.y*(1.+l)-l*.85); } } q.xy+=o*R*2.6; gl_Position=projectionMatrix*q; }`,fragmentShader:"precision highp float; varying vec2 u; varying vec3 k; varying float st; void main(){ float r=length(u); vec2 q=abs(u); float s=max(0.,1.-r)*(.012/(q.x*q.y+.012))*st; gl_FragColor=vec4(k*(smoothstep(.34,.0,r)*1.3+.28*pow(max(0.,1.-r),2.5)+s*.8),1.); }"}));f.frustumCulled=!1,f.renderOrder=23,n.add(f);let m=(y,S,E,M,g,b,A,T,D,F,U,W)=>{let X=u*4;u=(u+1)%e,c.array.set([y,S,E,W],X),h.array.set([M,g,b,A],X),d.array.set([T,D,F,U],X),p=!0},_={sparks:f,spark(y,S,E,M,g,b,A=.028,T=.5,D=.9){let F=gt.time.value;for(let U=0;U<M;U++){let W=Nn()*6.283,X=g*Math.sqrt(Nn()),Z=.25+.5*Nn();m(y+Math.sin(W)*X,S+.1*Nn(),E+Math.cos(W)*X,Math.sin(W)*Z,T*(.4+Nn()),Math.cos(W)*Z,D*(.6+.8*Nn()),b[0],b[1],b[2],A*(.6+.8*Nn()),F+.12*Nn())}},glint(y,S,E,M=[2.2,1.8,1],g=.05){m(y,S,E,0,.05,0,.9,M[0],M[1],M[2],g,gt.time.value)},rocket(y,S,E,M=0,g=1){let b=[[3.2,.9,.35],[.5,1.6,3.4],[3.2,.5,1.7],[.6,3,1.2],[3,2.1,.6],[1.9,.9,3.4]],A=b[Nn()*b.length|0];x.push({x:y,y:S,z:E,t:gt.time.value+M,k:g,c:A,d:b[Nn()*b.length|0],up:.9,at:S+2.6*g})},update(y){let S=gt.time.value;for(let E=x.length;E--;){let M=x[E],g=S-M.t;if(g<0)continue;if(g<M.up){let T=g/M.up,D=M.y+(1-(1-T)*(1-T))*2.6*M.k;y>0&&m(M.x+(Nn()-.5)*.03,D,M.z,0,-.4,0,.45,2.2,1.3,.5,.02,S),M.at=D;continue}let b=95,A=Nn()<.5;for(let T=0;T<b;T++){let D=Nn()*2-1,F=Nn()*6.283,U=Math.sqrt(1-D*D),W=(A&&T%3===0?1.1:2.3)*M.k*(.86+.2*Nn()),X=A&&T%3===0?M.d:M.c;m(M.x,M.at,M.z,U*Math.cos(F)*W,D*W,U*Math.sin(F)*W,-(1.5+.8*Nn()),X[0],X[1],X[2],.032*M.k,S)}v.push({x:M.x,z:M.z,y:M.at,c:M.c,t:S}),_.bang?.(M),x.splice(E,1)}for(let E=v.length;E--;){let M=v[E],g=(S-M.t)/1.1;if(g>1){v.splice(E,1);continue}let b=(1-g)*(1-g)*.62;t.light(M.x,M.z,1.9,M.c[0]*b,M.c[1]*b,M.c[2]*b)}p&&(c.needsUpdate=h.needsUpdate=d.needsUpdate=!0,p=!1)},clear(){c.array.fill(-99),x.length=v.length=0,p=!0}};return _}var bm={transparent:!0,depthWrite:!1,toneMapped:!1,blending:Xe,blendSrc:we,blendDst:zn,blendSrcAlpha:vn,blendDstAlpha:we},J2=.262,Q2=.1;function qf(n,t=0){let e=[],i=0,s=Q2;for(let r=0;r+1<n.length;r++){let[a,l]=n[r],[o,c]=n[r+1],h=Math.hypot(o-a,c-l);if(h<1e-5)continue;let d=(o-a)/h,u=(c-l)/h;for(;s<=i+h;){let p=s-i;s>t&&e.push([a+d*p,l+u*p,d,u,s]),s+=J2}i+=h}return e}function wm(n,t,e){if(e>1||!t.length)return t;let i=e?-1:1,s=(c,h)=>i*n.rise(c,h),r=c=>(c=Math.min(1,Math.max(0,(c-.09)/.1)),c*c*(3-2*c));if(t.length<2){let[c,h]=t[0],d=.12,u=c,p=h;for(let v=-3;v<=3;v++)for(let x=-3;x<=3;x++){let f=x*.07,m=v*.07,_=s(c+f,h+m)-Math.hypot(f,m)*.3;_>d&&(d=_,u=c+f,p=h+m)}return[[u,p]]}let a=t.length,l=t.map((c,h)=>{let d=t[Math.max(0,h-1)],u=t[Math.min(a-1,h+1)],p=u[0]-d[0],v=u[1]-d[1],x=Math.hypot(p,v)||1,f=-v/x,m=p/x,_=[],y=-9;for(let M=-6;M<=6;M++){let g=M*.047,b=s(c[0]+f*g,c[1]+m*g)-Math.abs(g)*.3;_.push(b),b>y&&(y=b)}let S=0,E=0;return _.forEach((M,g)=>{let b=Math.max(0,M-y+.06);S+=b*b*(g-6)*.047,E+=b*b}),{nx:f,nz:m,o:S/E*r(y)}}),o=l.map(c=>c.o);for(let c=0;c<2;c++)o=o.map((h,d)=>(o[Math.max(0,d-1)]+2*h+o[Math.min(a-1,d+1)])/4);return t.map(([c,h],d)=>[c+l[d].nx*o[d],h+l[d].nz*o[d]])}var Xf=n=>{let t=0;for(let e=0;e+1<n.length;e++)t+=Math.hypot(n[e+1][0]-n[e][0],n[e+1][1]-n[e][1]);return t};function Sm(n,t,e=480,i=90){let s=new We(2,2),r=new xn;r.index=s.index,r.setAttribute("position",s.attributes.position);let a=m=>new un(new Float32Array(m*4),4).setUsage(Qn),l=a(e),o=a(e),c=a(e);r.setAttribute("a",l),r.setAttribute("b",o),r.setAttribute("c",c),r.instanceCount=0;let h=new ie(r,new ge({uniforms:{...gt},...bm,side:qe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`${xe} ${mr} uniform sampler2D fW; attribute vec4 a,b,c; varying vec2 u; varying vec4 k; varying float w; void main(){ vec2 d=a.zw-a.xy; float L=max(length(d),1e-4); d/=L; w=b.z; float e=position.x*(L*.5+.004)+L*.5; vec2 p=a.xy+d*e+vec2(-d.y,d.x)*position.y*w*1.9; u=vec2(b.x+e,position.y*1.9); k=vec4(c.rgb,b.w); vec4 F=textureLod(fF,fuv(p),0.); float zz=p.y, old=zz<-1.5?-.02+(zz+1.5)*.062:zz<1.4?-.02+(zz+1.5)*.074:.1946+(zz-1.4)*.052, y=max(max(F.r,F.a)+max(textureLod(fW,fuv(p),0.).x,0.),max(old-.02,mix(F.r,textureLod(fC,fuv(p),2.).r,.85)))+.035; /* over a ditch it lies where the beach was, over steep places it does not break off */ gl_Position=projectionMatrix*viewMatrix*vec4(p.x,y,p.y,1.); }`,fragmentShader:"precision highp float; uniform float time; varying vec2 u; varying vec4 k; varying float w; void main(){ float q=fract(u.x*5.2-time*1.1)-.5, r=length(vec2(max(abs(q)/5.2-.055,0.),u.y*w))/w, a=smoothstep(1.,.62,r), h=exp(-r*r*.9)*.34; float s=(a+h*(1.-a))*k.a; gl_FragColor=vec4(k.rgb*(a*3.1+h*1.2)*k.a,s*.95); }".replace("uniform float time;","uniform float time;")}));h.frustumCulled=!1,h.renderOrder=14,n.add(h);let d=new xn;d.index=t.index;for(let m of["position","nor"])d.setAttribute(m,t.attributes[m]);let u=a(i),p=a(i);d.setAttribute("a",u),d.setAttribute("c",p),d.instanceCount=0;let v=new ie(d,new ge({uniforms:{...gt,sc:{value:t.userData.s}},...bm,vertexShader:`${xe} attribute vec4 nor,a,c; uniform float sc; varying vec3 P,N; varying vec4 k; void main(){ float s=sin(a.w), o=cos(a.w); vec3 q=position*sc, n=nor.xyz; if(q.y<.12){ q.xz=sign(q.xz)*min(abs(q.xz),vec2(.137,.094)); q.y=max(q.y,.0); } /* only the block, not the sand that will be heaped against it */ q=vec3(q.x*o+q.z*s,q.y,-q.x*s+q.z*o); N=vec3(n.x*o+n.z*s,n.y,-n.x*s+n.z*o); P=q+a.xyz; k=c; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${xe} varying vec3 P,N; varying vec4 k; void main(){ vec3 v=normalize(P-eye); float f=pow(abs(1.-abs(dot(normalize(N),v))),1.6), y=.5+.5*sin(P.y*46.-time*5.); float a=(.27+.50*f+.12*y*y)*k.a; gl_FragColor=vec4(k.rgb*(1.25+1.1*f+.45*y*y)*a*(1.+.7*(1.-night)),a); }`}));v.frustumCulled=!1,v.renderOrder=13,n.add(v);let x=0,f=0;return{meshes:[h,v],begin(){x=f=0},path(m,_,y=1,S=.02,E=0){let M=0;for(let g=0;g+1<m.length&&x<e;g++){let[b,A]=m[g],[T,D]=m[g+1],F=Math.hypot(T-b,D-A);if(F<1e-4)continue;let U=M;if(M+=F,M<=E)continue;if(U<E){let X=(E-U)/F;b+=(T-b)*X,A+=(D-A)*X,U=E}let W=x++*4;l.array.set([b,A,T,D],W),o.array.set([U,M,S,y],W),c.array.set([_[0],_[1],_[2],0],W)}},block(m,_,y,S,E,M,g){if(f>=i)return;let b=f++*4;u.array.set([m,_,y,Math.atan2(-E,S)],b),p.array.set([M[0],M[1],M[2],g],b)},end(){r.instanceCount=x,d.instanceCount=f,h.visible=x>0,v.visible=f>0,x&&(l.needsUpdate=o.needsUpdate=c.needsUpdate=!0),f&&(u.needsUpdate=p.needsUpdate=!0)}}}function Em(n,t=1150){let e=new We(2,2),i=new xn,s=new Float32Array(t*4);i.index=e.index,i.setAttribute("position",e.attributes.position);for(let l=0;l<t*4;l++)s[l]=Math.random();i.setAttribute("a",new un(s,4)),i.instanceCount=t;let r={...gt,k:{value:0},wd:{value:.00105}},a=new ie(i,new ge({uniforms:r,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Xe,blendSrc:we,blendDst:zn,blendSrcAlpha:vn,blendDstAlpha:we,vertexShader:`${xe} attribute vec4 a; uniform float k,wd; varying vec2 u; varying float al; void main(){ u=position.xy; float v=1.25+.45*a.w, f=fract(a.y+time*v), y=4.8*(1.-f)-.1; vec3 p=vec3(-6.+12.*fract(a.x+floor(a.y+time*v)*.37),y,-6.5+11.*fract(a.z+floor(a.y+time*v)*.61)); p.x-=(.10+wind*.62)*y-wind*1.5; vec4 q=viewMatrix*vec4(p,1.); vec3 up=mat3(viewMatrix)*normalize(vec3(-.10-wind*.62,1.,0.)); float L=.17+.14*a.w, w=max(.0052,-q.z*wd); vec2 d=normalize(up.xy+vec2(0.,1e-4)); q.xyz+=up*position.y*L; q.xy+=vec2(d.y,-d.x)*position.x*w; al=k*step(a.w*.98,k*1.05)*smoothstep(1.2,3.,-q.z)*(.30+.34*a.w); gl_Position=al>.001?projectionMatrix*q:vec4(2.,2.,2.,1.); }`,fragmentShader:`${xe} varying vec2 u; varying float al; void main(){ float a=al*max(0.,1.-u.x*u.x)*smoothstep(1.,.3,abs(u.y)); gl_FragColor=vec4((skyC*1.7+horC*.45+sunC*.04)*a,a*.8); }`}));return a.frustumCulled=!1,a.renderOrder=24,a.visible=!1,n.add(a),{mesh:a,set(l,o=!1){r.k.value=o?l*.85:l,r.wd.value=o?.0021:.00105,a.visible=l>.01}}}var j2=n=>({value:n}),tM=new _i,eM=new Dn,Mh=(n,t,e)=>eM.setFromEuler(tM.set(n,t,e,"YXZ")),nM=n=>n<=0?0:n>1.6?1:1-Math.exp(-5.2*n)*Math.cos(10.5*n),bh=1.5,iM="float e_=c.y; if(e_>.002&&q.y>0.){ float y_=q.y, m_=clamp(e_*(.32+1.25*(vn(q.xz*7.+a.xz*3.)*.65+.18)),0.,.95); q.y=y_*(1.-m_); q.xz*=1.+e_*.16*smoothstep(.22,.0,y_); n=normalize(mix(n,normalize(vec3(q.x*2.,1.,q.z*2.)),smoothstep(.5,.95,e_)*.8)); }",sM=n=>`if(Q.y>C.w) discard; float cut=C.w<3.?smoothstep(C.w-.045,C.w-.006,Q.y):0., s=texture2D(noi,Q.xz*2.3+Q.y*1.7+C.x).r;
	if(Kd<.5){ float er=clamp(C.y*1.5*(.4+1.2*s),0.,1.); n=bump(P,n,1.8,.26+1.4*er); n=bump(P+.37,n,6.3,.20+.3*er); a=grain(P,n); a*=.93+.10*texture2D(noi,vec2((Q.x+Q.z)*.06,P.y*7.2)).g; float dry=smoothstep(.35,.95,E.x)*(.55+.45*smoothstep(0.,.22,Q.y)); a=mix(pow(a,vec3(1.16))*vec3(.87,.765,.65),a*vec3(1.01,.925,.82),dry); float wl=smoothstep(.09,.0,P.y-texture2D(fF,fuv(P.xz)).r-max(0.,texture2D(fW,fuv(P.xz)).x)); a=mix(a,pow(a,vec3(1.3))*.62,wl*.85); gl=.04+.4*wl*step(.01,C.y); so=.012; }
	else if(Kd<1.5){ float w=.5+.5*sin(length(Q.xz)*46.+s*3.); a=mix(vec3(.94,.88,.80),vec3(.90,.60,.48),w*.55*smoothstep(.2,.7,s)); a*=mix(.62,1.,E.x); gl=.5; ro=60.; so=.02; }
	else if(Kd<2.5){ float g=vn(vec2(Q.y*70.+Q.z*50.,Q.x*90.)); a=mix(vec3(.20,.14,.09),vec3(.54,.42,.29),g); gl=.05; so=.02; }
	else if(Kd<3.5){ float f=pow(max(dot(n,-normalize(P-eye)),0.),1.1); a=vec3(.92,.88,.84); gl=1.; ro=140.; em=${n}*C.z*(.35+.95*f); }
	else if(Kd<4.5){ a=mix(vec3(.075,.17,.030),vec3(.30,.44,.09),s*E.x+.1); em=vec3(.26,.40,.06)*sunC*pow(max(dot(normalize(P-eye),sunDir),0.),2.)*.12; gl=.12; }
	else if(Kd<5.5){ a=mix(vec3(.24,.24,.235),vec3(.60,.57,.52),s); n=bump(Q,n,6.,.35); gl=.22; ro=40.; } else { a=vec3(.030,.021,.014); ao=.3; em=vec3(2.6,1.05,.26)*warm*(.55+.12*sin(time*8.+C.x*9.)); }
	em+=vec3(3.2,1.9,.60)*cut;`,rM="if(position.y*sc>c.w) hy=-9.;";function Tm(n,t,e,i,s,r,a){let l={market:"vec3(1.)",forge:"vec3(1.)",school:"vec3(1.)",light:"vec3(3.8,2.1,.70)",camp:"vec3(1.)",shrine:"vec3(1.5,1.15,1.35)",port:"vec3(1.)",wonder:"vec3(.55,2.3,3.1)"},o={};for(let A of Ye)o[A.k]=yn(n,t,i[A.k],A.k==="wonder"?2:13,{tex:e,bend:iM,look:sM(l[A.k]),cut:rM,two:A.k==="port"||A.k==="market"||A.k==="shrine",flat:!0});let c="if(k>1.5){ float i=k-2., sd=i<3.5?-1.:1., j=mod(i,4.), ph=c.w*9.+j*2.2+(sd>0.?1.57:0.); vec3 h=vec3(sd*.05,.044,.018-.020*j); vec3 d=q-h; float o=smoothstep(0.,.05,abs(d.x)); float sw=sin(ph)*.55*o*step(.001,c.w), li=max(0.,cos(ph))*.022*o*step(.001,c.w); float cs=cos(sw*.5), sn=sin(sw*.5); d.xz=vec2(d.x*cs-d.z*sn,d.x*sn+d.z*cs); q=h+d+vec3(0.,li,0.); }";o.men=yn(n,t,s.crab,40,{tex:e,bend:c,look:"if(E.y>.5&&E.y<1.5){ a=vec3(.012); gl=1.; ro=160.; } else { float s=vn(Q.xz*160.)*.6+vn(Q.xz*60.)*.4; a=mix(vec3(.030,.17,.25),vec3(.16,.46,.52),smoothstep(.35,.8,s)); em=vec3(1.,.8,.6)*C.y*.7; a=mix(a,vec3(.93,.80,.62),smoothstep(.2,-.6,M.y)*.75); gl=.55; ro=34.; }"}),o.cap=yn(n,t,s.scallop,60,{tex:e,shadow:!1,look:"float r=length(Q.xz+vec2(0.,.040)), b=.5+.5*sin(r*330.+C.r*6.); a=mix(vec3(.96,.93,.88),mix(vec3(.86,.44,.30),vec3(.92,.76,.60),C.g),b*.45); gl=.5; ro=70.;"});let h=Gf(12),d=new xn;d.index=h.index,d.setAttribute("position",h.attributes.position);let u=A=>new un(new Float32Array(A*4),4).setUsage(Qn),p=64,v=u(p),x=u(p),f=u(p);d.setAttribute("a",v),d.setAttribute("b",x),d.setAttribute("c",f),d.instanceCount=0;let m=new ie(d,new ge({uniforms:{...gt},transparent:!0,depthWrite:!1,toneMapped:!1,side:qe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-5,blending:Xe,blendSrc:we,blendDst:zn,blendSrcAlpha:vn,blendDstAlpha:we,vertexShader:`${xe} uniform sampler2D fF,fW; attribute vec4 a,b,c; varying vec2 p; varying vec4 k,q; varying float w; void main(){ p=position.xz*a.z; vec2 o=p+a.xy; vec4 F=textureLod(fF,fuv(o),0.); float y=max(F.r,F.a)+max(textureLod(fW,fuv(o),0.).x,0.)+.022; k=b; q=c; w=a.w; gl_Position=projectionMatrix*viewMatrix*vec4(o.x,y,o.y,1.); }`,fragmentShader:`${xe} varying vec2 p; varying vec4 k,q; varying float w; float hx(vec2 v){ v=abs(v); return max(v.y,v.x*.8660+v.y*.5); } void main(){ float s=0., f=0., r=length(p); vec3 c=k.rgb; if(w<1.5){ float h=${Wp.toFixed(3)}-hx(p); if(h<0.) discard; float i=floor(mod(atan(p.y,p.x)+6.28319,6.28319)/1.0472), on=mod(floor(q.x/exp2(i)+.01),2.); /* the light flows along the border */ float fl=.72+.28*sin(atan(p.y,p.x)*3.+time*2.2); s=on*(smoothstep(.030,.016,h)+exp(-h*17.)*.42)*fl; if(w>.5){ float ds=smoothstep(-.2,.3,sin(atan(p.y,p.x)*18.+time*2.5)); s=(smoothstep(.034,.020,h)*ds+exp(-h*12.)*.25); vec2 o=abs(p); float pl=min(max(o.x-.105,o.y-.022),max(o.y-.105,o.x-.022)); s=max(s,smoothstep(.006,-.006,pl)*.95); f=.045+.20*q.y; } f+=.030*on*0.; }
			else if(w<2.5){ float e=1.-q.x, R=.30, g=.30+1.0*e*e; float pu=.75+.25*sin(time*14.); s=smoothstep(.042,.014,abs(r-R))*pu*1.25+smoothstep(.036,.010,abs(r-g))*(1.-e*.5)*step(r,.98); f=smoothstep(R,R-.05,r)*(.26+.40*q.x*q.x); }
			else if(w>3.5){ /* the dark place under a whirl */ float an=atan(p.y,p.x)+r*7.-time*7., m=smoothstep(.92,.08,r)*(.55+.45*sin(an*3.)*smoothstep(.0,.3,r)); gl_FragColor=vec4(c*m*k.a,m*k.a*.72); return; }
			else { float an=atan(p.y,p.x), z=.20+.05*sin(an*7.+time*21.)+.03*sin(an*13.-time*33.); s=smoothstep(.030,.004,abs(r-z*(.6+.6*q.x)))*(.6+.4*sin(time*40.))+exp(-r*16.)*q.x; f=smoothstep(.30,.0,r)*.12*q.x; }
			float al=clamp(s+f,0.,1.)*k.a; if(al<.004) discard; gl_FragColor=vec4(c*(s*2.3+f*(.55+.45*sunC.g))*k.a*(1.-.25*night),al*.85); }`}));m.frustumCulled=!1,m.renderOrder=12,n.add(m);let _=0,y=(A,T,D,F,U,W,X,Z,j=0,J=0)=>{if(_>=p)return;let R=_++*4;v.array.set([A,T,D,F],R),x.array.set([U,W,X,Z],R),f.array.set([j,J,0,0],R)},S=new Mo(.3,3.4,20,1,!0).translate(0,-1.7,0).rotateX(-Math.PI/2),E=[0,1,2].map(()=>{let A=new ie(S,new ge({uniforms:{...gt,k:j2(0)},transparent:!0,depthWrite:!1,toneMapped:!1,side:qe,blending:Xe,blendSrc:we,blendDst:we,blendSrcAlpha:vn,blendDstAlpha:we,vertexShader:"varying float l; varying vec3 P,N; void main(){ l=position.z/3.4; vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; N=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`${xe} uniform float k; varying float l; varying vec3 P,N; void main(){ float d=abs(l), f=pow(abs(dot(normalize(N),normalize(P-eye))),1.5); gl_FragColor=vec4(vec3(1.,.74,.34)*k*f*pow(abs(1.-d),1.7)*.62,1.); }`}));return A.frustumCulled=!1,A.renderOrder=17,A.visible=!1,n.add(A),A}),M=[0,1,2,3,4,5].map(A=>{let T=(30+60*A)*Math.PI/180;return[Math.cos(T)*.95,Math.sin(T)*.95]}),g=M.map(([A,T])=>[A,T]);return{f:o,tile:m,put:y,beams:E,plan:null,begin(){_=0},pose(A,T,D,F){for(let R in o)o[R].begin();let U=R=>(A.n-R)/90,W=(R,N,I,O)=>R[N]=R[N]===void 0?I:R[N]+(I-R[N])*Math.min(1,T*O),X=gt.night.value,Z=A.parts.slice(Hn),j=(R,N)=>R*R+N*N<1||Z.some(I=>I.hp>0&&(I.x-R)*(I.x-R)+(I.z-N)*(I.z-N)<.05),J=0;for(let R of Z){if(R.b<0)continue;let N=Ye[R.b],I=U(R.n),O=R.hp<=0,tt=O?U(R.fell||A.n):0;if(O&&tt>1.7)continue;let w=W(R,"_h",Math.max(0,R.hp),5),V=[0,1.18,1.32,1.46],z=V[Math.max(1,R.lv-1)]+(V[R.lv]-V[Math.max(1,R.lv-1)])*(R.n2?nM(U(R.n2)*1.5):1),H=I<bh?.02+(N.H/1.18+.42)*I/bh:9,L=R.base-.02-.35*tt,k=vt+R.x,$=dt+R.z,Q=Math.min(1,(1-w)*.92+tt*.5),ot=Math.PI-.16*R.x,xt=R.plot*.37%1,wt=0;if(N.k==="light"?wt=.35+.65*Math.max(X,.5*gt.eve.value):N.k==="shrine"?wt=.22+.7*X+.05*Math.sin(D*2):N.k==="wonder"&&(wt=.45+.55*X+.12*Math.sin(D*1.7)),o[N.k].add(k,L,$,z,Mh(0,ot,0),xt,Q,wt*w,H),!O){for(let At=0;At<(R.lv-1)*3;At++){let Vt=ot+(At-(R.lv*1.5-2))*.62,Ft=(N.r+.075)*z,Dt=k+Math.sin(Vt)*Ft,Qt=$+Math.cos(Vt)*Ft;o.cap.add(Dt,A.s.b[A.at(Dt,Qt)]+.035,Qt,1.7,Mh(-1,Vt,0),At*.3%1,At*.7%1,0,0)}if(wt>0&&I>1){let At=N.k==="light"?[1.6,.85,.28]:N.k==="shrine"?[.7,.5,.62]:[.25,.8,1.1],Vt=wt*w;t.light(k,$-.18,.55,At[0]*Vt,At[1]*Vt,At[2]*Vt)}else if(gt.warm.value>.02&&I>1){let At=gt.warm.value*w*.6;t.light(k,$-.4,.26,1*At,.45*At,.12*At)}if(N.k==="light"&&J<3){let At=E[J++],Vt=A.D?.some(Dt=>A.t>=Dt.w-5&&A.t<Dt.e)?.55:0,Ft=W(R,"_l",Math.max(X,.45*gt.eve.value,Vt)*w*(I>bh?1:0),2);if(At.visible=Ft>.02,At.position.set(k,L+.857*z*(1-.7*Q),$),At.rotation.set(.1,D*.75+R.plot,0,"YXZ"),At.material.uniforms.k.value=Ft,Ft>.1){let Dt=D*.75+R.plot;for(let Qt of[1.1,2.1])t.light(k+Math.sin(Dt)*Qt,$+Math.cos(Dt)*Qt,.5,.9*Ft,.62*Ft,.26*Ft)}}if(!(F||T<=0))if(I<bh){let At=(H-.05)*1.18;for(let Vt=0;Vt<3;Vt++){let Ft=Math.random()*6.283;r.add(2,k+Math.sin(Ft)*N.r*.8,L+Math.min(N.H,At)+.1,$+Math.cos(Ft)*N.r*.8,Math.sin(Ft)*.3,.1,Math.cos(Ft)*.3,.6,.006+.008*Math.random(),1)}Math.random()<T*22&&a.spark(k,L+Math.min(N.H,At),$,1,N.r*.9,[2.8,1.9,.8],.045,.5,.7)}else N.k==="forge"&&Math.random()<T*2.4&&r.add(3,k-.175*z*Math.cos(ot)+.055*z*Math.sin(ot)*0,L+.64*z*(1-.6*Q),$,.05,.36,.03,2.8,.05+.02*Math.random(),.085)}}for(let R=J;R<3;R++)E[R].visible=!1;for(let R of A.men){let N=R.st===1,I=A.at(R.x,R.z),O=W(R,"_y",A.s.b[I]+Math.min(.05,A.s.h[I]),10),tt=R.n1?Math.max(0,1-U(R.n1)*5):0;R.w=(R.w??0)+(N?T*1.2:0);let w=Math.atan2(R.d,R.c)-(R._a??0);w-=6.28319*Math.round(w/6.28319),R._a=R._a===void 0?Math.atan2(R.d,R.c):R._a+w*Math.min(1,T*7);let V=W(R,"_s",N?0:1,6),z=.18*tt,H=-R._a+Math.PI/2*V,L=R.x+Math.cos(R._a)*.06*tt,k=R.z+Math.sin(R._a)*.06*tt;o.men.add(L,O+.004,k,1.95,Mh(z,H,0),0,tt,1,N?R.w+.01:0),o.cap.add(L,O+.133,k,1.7,Mh(-.42+z,H+Math.PI,0),.2,.9,0,0)}F||this.land(A,T,Z,j);for(let R in o)o[R].end();this.end()},land(A,T,D,F){let U=D.some(N=>N.hp>0),W=this.plan,X=this.vis=(this.vis??0)+((W?.open?1:U?.34:0)-(this.vis??0))*Math.min(1,T*5+(T===0?1:0)),Z=A.era,j=[[1,.92,.7],[1,.76,.3],[1,.5,.34],[1.15,.86,.3]][Z];if(X<.02)return;let J=(N,I)=>M.reduce((O,[tt,w],V)=>O+(F(N+tt,I+w)?0:2**V),0),R=N=>Math.max(0,1-(A.n-N.n)/200);for(let[N,I]of g){let O=J(N,I);O&&y(vt+N,dt+I,.6,0,...j,X,O)}for(let N of D)if(N.hp>0){let I=J(N.x,N.z),O=R(N);I&&y(vt+N.x,dt+N.z,.6,0,...j,Math.min(1,X+.9*O),I)}if(W?.open&&W.kind>=0)for(let N of D){if(!A.site(W.kind,N.plot))continue;let I=W.at===N.plot,O=N.hp>0;y(vt+N.x,dt+N.z,.6,1,...I?W.ok?[.45,1,.5]:[1,.4,.28]:O?[1,.82,.3]:[.86,.95,1],I?1:.62,63,I?1:0)}},end(){d.instanceCount=_,m.visible=_>0,_&&(v.needsUpdate=x.needsUpdate=f.needsUpdate=!0)}}}var Ua=n=>({value:n}),$t=Math.random,aM=new _i,oM=new Dn,$f=(n,t,e)=>oM.setFromEuler(aM.set(n,t,e,"YXZ")),Oa=n=>(n=Me(n,0,1),n*n*(3-2*n)),Ba=5.5,Ha=40,Va=4.9,lM={quake:.25,storm:1,tidal:.45,bolt:.85,twist:.55,fire:.5,flood:.65},cM="float s=vn(Q.xy*23.+C.w*3.)*.5+vn(Q.yz*47.)*.3+vn(Q.zx*110.)*.2; a=mix(vec3(.035,.032,.034),vec3(.13,.115,.11),s); n=bump(Q,n,3.1,.7); n=bump(Q.yzx,n,9.,.35); float cr=smoothstep(.10,.0,abs(texture2D(noi,Q.xy*2.6+C.w).r-.5))+smoothstep(.09,.0,abs(texture2D(noi,Q.zy*3.1+C.w*.7).g-.5)); gl=.35; ro=26.; so=.03; em=(vec3(5.2,1.25,.16)*min(1.,cr)+vec3(1.5,.22,.02))*C.y;";function Am(n,t,e,i,s,r,a,l,o){let c={hot:yn(n,t,i.stone1,40,{tex:e,look:cM}),glass:yn(n,t,s.ice,90,{tex:e,look:"float f=pow(abs(1.-max(dot(n,-normalize(P-eye)),0.)),2.); n=normalize(n+.35*(texture2D(noi,Q.xy*9.+C.x).rgb-.5)); a=mix(vec3(.16,.26,.17),vec3(.70,.86,.66),f*.7+.3*texture2D(noi,Q.xy*5.+C.x).r); gl=1.; ro=170.; em=vec3(.05,.12,.07)*(skyC*1.6+sunC*.06)+vec3(4.6,1.4,.20)*C.y*(.4+texture2D(noi,Q.xy*4.+C.x).g); em+=vec3(1.)*sunC*.12*step(.94,texture2D(rub,Q.xy*3.+C.x*7.+floor(time*3.)*.13).a);"})},h=new We(1,1,44,26).translate(.5,.5,0),d=[0,1].map(J=>{let R=new ie(h,new ge({uniforms:{...gt,noi:Ua(e.noi),at:Ua(new fe),k:Ua(0),lay:Ua(J),lean:Ua(new Kt)},transparent:!0,depthWrite:!1,toneMapped:!1,side:qe,blending:Xe,blendSrc:we,blendDst:zn,blendSrcAlpha:vn,blendDstAlpha:we,vertexShader:`${xe} uniform vec4 at; uniform float k,lay; uniform vec2 lean; varying vec2 t; varying vec3 P,N; void main(){ float a=uv.x*6.28318, y=uv.y, h=y*2.35*(.45+.55*k); float r=(.075+.055*exp(-y*9.)*3.+.46*pow(y,1.55))*(lay<.5?1.:.62)*(.55+.45*k); r*=1.+.10*sin(a*3.+time*9.-y*9.)+.07*sin(a*5.-time*13.+y*14.); vec2 c=vec2(sin(h*2.1+time*2.3),cos(h*1.7+time*1.9))*.10*h+lean*h*h*.16; N=vec3(cos(a),-.35,sin(a)); P=at.xyz+vec3(c.x+cos(a)*r,h,c.y+sin(a)*r); t=vec2(uv.x,y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${xe} uniform sampler2D noi; uniform float k,lay; varying vec2 t; varying vec3 P,N; void main(){ float s=time*(lay<.5?1.35:1.9), a=t.x; vec2 q=vec2(a*2.+s-t.y*1.5,t.y*.55-time*.22); float n=texture2D(noi,q).r*.6+texture2D(noi,q*vec2(2.,2.6)+.3).g*.4, st=texture2D(noi,vec2(a*1.+s*1.2-t.y*2.6,t.y*3.4)).b; float al=smoothstep(.26,.60,n*.72+st*.36)*(.62+.36*smoothstep(1.,.15,t.y))*smoothstep(1.,.66,t.y)*min(1.,k*1.25); float f=abs(dot(normalize(N),normalize(P-eye))); al*=.45+.55*smoothstep(0.,.55,f); if(al<.004) discard; float bd=.5+.5*sin((a*2.+s)*6.28318-t.y*21.); al=min(.97,al*(.72+.46*bd)); float li=.5+.5*dot(normalize(N),vec3(sunDir.x,0.,sunDir.z)); vec3 c=(.62+.55*bd)*mix(vec3(.22,.165,.105),vec3(.66,.53,.37),n*n*1.6)*(sunC*(.10+.26*li)+skyC*.95+gndC*.2); gl_FragColor=vec4(airy(c,P)*al,al); }`}));return R.frustumCulled=!1,R.renderOrder=18+J,R.visible=!1,n.add(R),R}),u=220,p=new We(2,2),v=new xn;v.index=p.index,v.setAttribute("position",p.attributes.position);let x=()=>new un(new Float32Array(u*4),4).setUsage(Qn),f=x(),m=x();v.setAttribute("a",f),v.setAttribute("b",m),v.instanceCount=0;let _=new ie(v,new ge({uniforms:{...gt},transparent:!0,depthWrite:!1,toneMapped:!1,side:qe,blending:Xe,blendSrc:we,blendDst:we,blendSrcAlpha:vn,blendDstAlpha:we,vertexShader:`${xe} attribute vec4 a,b; varying float u,k; void main(){ float t=time-b.w; k=t<0.||t>.55?0.:(exp(-t*13.)*1.4+.75*step(.10,t)*exp(-(t-.10)*9.)*(.6+.4*sin(t*160.))); u=position.y; if(k<.01){ gl_Position=vec4(2.,2.,2.,1.); return; } vec4 p=viewMatrix*vec4(a.xyz,1.), q=viewMatrix*vec4(b.xyz,1.); vec2 d=q.xy-p.xy; d/=max(length(d),1e-4); float w=max(a.w,-p.z*.0045); vec4 r=mix(p,q,position.x*.5+.5); r.xy+=d*position.x*w*.4+vec2(-d.y,d.x)*position.y*w; gl_Position=projectionMatrix*r; }`,fragmentShader:"precision highp float; varying float u,k; void main(){ float r=abs(u); gl_FragColor=vec4((vec3(3.4,3.7,4.4)*smoothstep(.20,.04,r)+vec3(.50,.80,1.9)*exp(-r*r*5.)*smoothstep(1.,.6,r)*.85)*k,1.); }"}));_.frustumCulled=!1,_.renderOrder=25,_.visible=!1,n.add(_);let y=[],S=(J,R,N)=>{let I=0,O=gt.time.value,tt=(L,k,$)=>{I>=u||(f.array.set([...L,$],I*4),m.array.set([...k,O],I*4),I++)},w=7.5,V=24,z=[],H=[J,R,N];for(let L=1;L<=V;L++){let k=L/V,$=[J+($t()-.5)*.34+Math.sin(k*5+O)*.5*k,R+w*k,N+1.4*k+($t()-.5)*.3];tt(H,$,.1-.03*k),L>5&&$t()<.34&&z.push([$,.5+$t()]),H=$}for(let[L,k]of z.slice(0,6)){let $=L,Q=$t()<.5?-1:1,ot=($t()-.5)*1.2;for(let xt=0;xt<6;xt++){let wt=[$[0]+(Q*.16+($t()-.5)*.16)*k,$[1]-.2*k*$t(),$[2]+ot*.1+($t()-.5)*.1];tt($,wt,.05-.006*xt),$=wt}}for(let L=0;L<7;L++){let k=$t()*6.283,$=[J,R+.02,N];for(let Q=0;Q<4;Q++){let ot=[$[0]+Math.cos(k+($t()-.5))*.1,R+.03+.05*$t(),$[2]+Math.sin(k+($t()-.5))*.1];tt($,ot,.026),$=ot}}v.instanceCount=I,f.needsUpdate=m.needsUpdate=!0,_.visible=!0,y.push({x:J,z:N,t:O});{let L=matchMedia("(prefers-reduced-motion: reduce)").matches?.3:1;o[0]=Math.max(o[0],.13*L),o[1]=Math.max(o[1],.155*L),o[2]=Math.max(o[2],.22*L)}},E=72,M=26,g=new Float32Array((E+1)*(M+1)*3),b=new Float32Array((E+1)*(M+1)*3),A=[],T=(J,R)=>.16*Math.sin(J*5+1)+.1*Math.sin(J*11+R*3)+.07*Math.sin(J*23-R*5),D=(J,R)=>.62+7.6*Math.pow(1-R,2.1)+(.5+2.2*(1-R))*T(J,R)*(R>.97?.3:1);for(let J=0;J<=M;J++)for(let R=0;R<=E;R++){let N=R/E*Math.PI*2,I=J/M,O=D(N,I),tt=(J*(E+1)+R)*3;g.set([Math.cos(N)*O,I*Va-.7+(I===1?.12*Math.sin(N*3)+.08*Math.sin(N*7):0),Math.sin(N)*O],tt);let w=.02,V=(D(N,Math.min(1,I+w))-D(N,Math.max(0,I-w)))/(Math.min(1,I+w)-Math.max(0,I-w))/Va,z=(D(N+w,I)-D(N-w,I))/(2*w)/O,H=new nt(Math.cos(N)+Math.sin(N)*z,-V,Math.sin(N)-Math.cos(N)*z).normalize();if(b.set([H.x,H.y,H.z],tt),R<E&&J<M){let L=J*(E+1)+R;A.push(L,L+E+1,L+1,L+1,L+E+1,L+E+2)}}let F=new hn;F.setAttribute("position",new Be(g,3)),F.setAttribute("normal",new Be(b,3)),F.setIndex(A);let U=new ie(F,new ge({uniforms:{...gt,hot:Ua(0)},toneMapped:!1,side:qe,vertexShader:`varying vec3 P,N; varying float h; void main(){ P=position+vec3(${Ba.toFixed(2)},0.,${Ha.toFixed(2)}); N=normal; h=(position.y+.7)/${Va.toFixed(2)}; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${xe} uniform float hot; varying vec3 P,N; varying float h; float fb(vec2 p){ return vn(p)*.55+vn(p*2.3+3.)*.28+vn(p*5.1+7.)*.17; } void main(){ vec3 n=normalize(N); float a=atan(P.z-${Ha.toFixed(2)},P.x-${Ba.toFixed(2)}); float s=fb(vec2(a*6.,h*9.)), r=fb(vec2(a*19.,h*3.)); n=normalize(n+vec3(s-.5,0.,r-.5)*.8); vec3 c=mix(mix(vec3(.10,.15,.05),vec3(.20,.24,.10),s),mix(vec3(.17,.13,.12),vec3(.34,.27,.24),r),smoothstep(.30,.62,h+.25*(s-.5))); c*=sunC*max(dot(n,sunDir),0.)*.9+skyC*(.75+.35*n.y)+gndC*.3; /* fire runs down in its furrows */ float w=abs(fract(a*1.45+.16*sin(h*9.)+.1*s)-.5), fl=smoothstep(.085,.0,w-.05*(1.-h))*smoothstep(1.-1.05*hot,1.06-1.05*hot,h+.02)*step(.01,hot); c+=vec3(5.0,1.05,.12)*fl*(.55+.45*sin(h*40.-time*3.+s*8.))*hot+vec3(4.2,1.0,.14)*smoothstep(.93,1.,h)*hot*(.8+.2*sin(time*7.)); if(!gl_FrontFacing) c=vec3(3.6,.9,.12)*hot+vec3(.05); gl_FragColor=vec4(airy(airy(c,P),P),1.); }`}));U.frustumCulled=!1,U.renderOrder=-3,n.add(U);let W=0,X=0,Z=new Map;return{f:c,strike:S,mountain:U,get hot(){return W},dark(J){let R=J.t,N=0,I=0;for(let O of J.D){if(R<O.w||R>O.e+5||O.k==="twist"&&O.gone&&R>O.e+2)continue;let tt=Oa((R-O.w)/7)*(1-Oa((R-O.e+1)/5));N=Math.max(N,lM[O.k]*tt),O.k==="fire"&&(I=tt)}return[N,I]},shake:J=>La(J,J.t)*1.5+(J.D.some(R=>R.k==="fire"&&J.t>R.t&&J.t<R.e-2)?.35:0),pose(J,R,N,I){for(let L in c)c[L].begin();let O=J.t,tt=L=>(J.n-L)/90,w=(L,k)=>{let $=J.at(L,k);return J.s.b[$]+J.s.h[$]},V=!I&&R>0,z=null,H=0;X=N,I||(gt.wind.value+=(Da(J,O)-gt.wind.value)*Math.min(1,R*2+(R===0?1:0)));for(let L of J.items)if(L.k==="lava"){let k=Math.exp(-tt(L.n)/2.6);c.hot.add(L.x,L.y+.07,L.z,.88,$f(L.id*1.7,L.id*2.3,L.id),1,k,1,L.id%97),k>.05&&t.light(L.x,L.z,.3,2.6*k,.75*k,.12*k)}else if(L.k==="glass"){let k=Math.exp(-tt(L.n)/1.8),$=L.y-.06;for(let Q=0;Q<5;Q++){let ot=Q*2.51+L.id,xt=Q?.055:0;c.glass.add(L.x+Math.sin(ot)*xt,$+(Q?.02:.12),L.z+Math.cos(ot)*xt,Q?.85+.35*((Q*7+L.id)%5)/5:1.7,$f(Q?.42*Math.cos(ot):.04,ot,Q?-.42*Math.sin(ot):.05),(L.id*.37+Q*.21)%1,k,1,0)}k>.05&&t.light(L.x,L.z,.35,1.4*k,1.1*k,1.6*k)}for(let L of J.D){if(L.k==="twist"&&(L.on===2||L.gone&&tt(L.gone)<1.4)&&L.x!==void 0&&(z=L),L.k==="fire"&&O>L.w&&O<L.e+6&&(H=Math.max(H,.35*Oa((O-L.w)/5)*(1-Oa((O-L.e)/6))+.65*Oa((O-L.t+1.5)/2)*(1-Oa((O-L.e+2)/5)))),L.k==="bolt"&&L.at&&V){let k=Z.get(L.i);(k===void 0||k>O||O-k>4)&&Z.set(L.i,k=O);let $=Me((O-k)/2.2,0,1),{x:Q,z:ot}=L.at,xt=w(Q,ot);l.put(Q,ot,.62,3,.55,.8,1.6,.5+.5*$,$),$t()<R*(14+50*$)&&a.spark(Q,xt+.05+.5*$t(),ot,1,.22,[.9,1.6,3.2],.05,.6,.35),t.light(Q,ot,.4,.25*$,.45*$,1.1*$*(.6+.4*Math.sin(N*50)))}if(L.k==="flood"&&L.on===2&&V&&O<L.e-2){for(let k of L.xs)for(let $=0;$<3;$++)if($t()<R*34){let Q=k+($t()-.5)*.8,ot=w(Q,3.86);r.add($t()<.2?1:0,Q,ot+.03,3.9,($t()-.5)*.8,.5+.9*$t(),-.7-.9*$t(),.5,$t()<.2?.1:.01+.012*$t(),.55)}}if(L.k==="quake"&&V&&La(J,O)>.25){for(let k of J.parts)k.hp>0&&$t()<R*4&&r.crumbs(vt+k.x+($t()-.5)*.3,k.base+k.H*(.5+.5*$t()),dt+k.z+($t()-.5)*.3,4,.1,.4);for(let k=0;k<2;k++)if($t()<R*26){let $=($t()-.5)*7,Q=-.6+4*$t();J.s.h[J.at($,Q)]<.01&&r.dust($,w($,Q),Q,1,.1,.13,.22)}}if(L.k==="storm"&&V&&Math.abs(gt.wind.value)>.3){let k=gt.wind.value;for(let $=0;$<3;$++)if($t()<R*30){let Q=-k*4.6*Math.sign(1)+($t()-.5)*3,ot=-3+6.5*$t();r.add($t()<.5?1:2,Q,w(Me(Q,-4.3,4.3),ot)+.1+.9*$t(),ot,k*(5+3*$t()),.5*$t(),$t()-.5,1.1,$t()<.5?.02+.02*$t():.1,.2)}}}for(let L of J.fire){let k=Me((O-L.t)/kp,0,1),$=8.5*4*k*(1-k)*(.8+.4*L.a),Q=w(L.x,L.z),ot=Ba+(L.x-Ba)*k,xt=Ha+(L.z-Ha)*k,wt=Va+(Q-Va)*k+$,At=L.c>1,Vt=1.25+1.5*(1-k);if(c.hot.add(ot,wt,xt,(At?.95:1.1)*Vt,$f(N*5+L.a*9,N*3,L.a*6),1,At?.1:1,1,L.id%97),!I){let Ft=Math.min(1,k*4);l.put(L.x,L.z,1.05,2,...At?[.35,.8,1.2]:L.c?[1.2,.75,.3]:[1.35,.28,.12],Ft,k)}if(k>.6){let Ft=Math.max(.35,(wt-Q)*.8),Dt=2.4*k/(1+Ft*Ft*2.2)*(At?.3:1);t.light(L.x,L.z,Ft,Dt,.3*Dt,.06*Dt)}if(V&&k>.15){for(let Ft=0;Ft<2;Ft++)a.spark(ot+($t()-.5)*.12,wt+($t()-.5)*.1,xt,1,.05,At?[.6,.8,1]:[3.4,1.2,.25],.055*Vt,.1,.55);$t()<R*26&&r.add(3,ot,wt,xt,0,.1,0,.9,.1*Vt,.2)}}{let L=!!z;for(let k of d)k.visible=L;if(L){let k=z,$=Math.max(0,k.hp??1)*(k.gone?Math.max(0,1-tt(k.gone)/1.3):Math.min(1,(O-k.t)/1.2)),Q=.25+.75*$;k._x=k._x===void 0?k.x:k._x+(k.x-k._x)*Math.min(1,R*12),k._z=k._z===void 0?k.z:k._z+(k.z-k._z)*Math.min(1,R*12);let ot=w(k._x,k._z)-.03;for(let xt of d)xt.material.uniforms.at.value.set(k._x,ot,k._z,0),xt.material.uniforms.k.value=k.gone?$:Q,xt.material.uniforms.lean.value.set(-(k.vx??0)*.3,-(k.vz??0)*.3);if(I||l.put(k._x,k._z,.95,4,.05,.035,.02,.75*Q*(k.gone?$:1),0),V&&!k.gone){let xt=J.s.h[J.at(k._x,k._z)]>.03;for(let wt=0;wt<5;wt++)if($t()<R*60){let At=$t()*6.283,Vt=.16+.32*$t(),Ft=2.4+1.6*$t();r.add(xt&&$t()<.6?0:2,k._x+Math.cos(At)*Vt,ot+.05+.3*$t(),k._z+Math.sin(At)*Vt,-Math.sin(At)*Ft,1.6+2.6*$t(),Math.cos(At)*Ft,.8+.5*$t(),.008+.018*$t()*$t(),1)}$t()<R*16&&r.dust(k._x,ot,k._z,1,.35,.16,.34)}}}if(!I&&(W+=(H-W)*Math.min(1,R*2+(R===0?1:0)),U.material.uniforms.hot.value=W,V&&W>.05)){let L=Va-.7;if($t()<R*(3+16*W)&&r.add(3,Ba+($t()-.5)*.8,L+.2,Ha,($t()-.3)*.7,1.7+2.2*W,0,4.2,.85+.7*W,.55),W>.5)for(let k=0;k<4;k++)$t()<R*60&&a.spark(Ba+($t()-.5)*.7,L+.1,Ha-.3,1,.3,[4.2,1.3,.25],.2,7*$t()*W,1.3)}if(!I){for(let L=y.length;L--;){let k=y[L],$=gt.time.value-k.t;if($>.5){y.splice(L,1);continue}let Q=Math.exp(-$*8);t.light(k.x,k.z,1.3,7*Q,8.5*Q,12*Q)}_.visible=y.length>0}for(let L in c)c[L].end()},fresh(){W=0,gt.wind.value=0,Z.clear(),y.length=0,_.visible=!1;for(let J of d)J.visible=!1}}}async function Rm(n,t,e){let i=new lh({canvas:n,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:e});i.toneMapping=Hi,i.info.autoReset=!1,i.outputColorSpace=Dr;let[s,r,a,l,o,c,h,d,u,p]=await Promise.all([xm(t+"puff.webp"),Jp(t+"sea.wasm"+ys),Wo(t+"sandn.webp",!1,4),Wo(t+"sandc.webp",!0,4),Wo(t+"foam.webp"),Wo(t+"rip.webp"),qo(t+"castle.bin",["keep","tower","wall","gate"]),qo(t+"props.bin",["stone0","stone1","scallop","snail","star","crab","shovel","bucket","fence","gull"]),qo(t+"pals.bin",["block","tetra","coral","sponge","duck","penguin","whale","turtle","squid","pit","clam","pearl","lamp","palm","grass","peb","ice"]),qo(t+"city.bin",[...Ye.map(z=>z.k),"age1","age2","age3"])]),v={sandn:a,sandc:l,foam:o,rip:c,rub:jp(),noi:tm()},x=new Mi,f=new Jn(50,1,.15,6e3),m=new Go(i,v),_=fm(x,m,v,h,p),y=mm(x,m,v,d,h,u),S=nm(x,v),E=im(x),M=vm(x,s),g=Mm(x,m),b=Sm(x,u.block),A=Em(x),T=[0,0,0],D=Tm(x,m,v,p,d,M,g),F=Am(x,m,v,d,u,M,g,D,T),U=new Zo(i),W=new ze,X=z=>{W.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse).invert(),E.material.uniforms.inv.value.copy(W)},Z=new nt,j=[],J=0,R=0,N=null,I=new Mi,O=new ie(new We(1,1).translate(.5,.5,0),new ge({uniforms:{t:{value:null},cut:{value:new fe(1,1,0,0)},box:{value:new fe},s:{value:new nt},a:{value:new Kt(1,0)}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"uniform vec4 box,cut; varying vec2 u,p; void main(){ u=uv; p=(uv-.5)*cut.xy+.5+cut.zw; gl_Position=vec4(box.xy+uv*box.zw,0.,1.); }",fragmentShader:"uniform sampler2D t; uniform vec3 s; uniform vec2 a; varying vec2 u,p; void main(){ vec3 c=texture2D(t,p).rgb; float l=dot(c,vec3(.3,.6,.1)); c=mix(clamp((l+(c-l)*1.22-.5)*1.14+.52,0.,1.),vec3(l)*.62,a.y); vec2 q=abs(u-.5)*s.xy-s.xy*.5+s.z; float r=length(max(q,0.))-s.z; gl_FragColor=vec4(c,a.x*smoothstep(.6,-.6,r)); }"}));O.frustumCulled=!1,I.add(O);let tt=z=>{let H=Math.min(1,(z??0)*.7)*.75;if(H<=0)return;let L=k=>{let $=k.x*.3+k.y*.5+k.z*.2;k.x+=($*.86-k.x)*H,k.y+=($*.93-k.y)*H,k.z+=($*1.04-k.z)*H};for(let k of["skyC","horC","zenC"])L(gt[k].value);gt.horC.value.multiplyScalar(1-.38*H),gt.zenC.value.multiplyScalar(1-.1*H),gt.skyC.value.multiplyScalar(1-.1*H),gt.sunC.value.multiplyScalar(1-.8*H),gt.glC.value.multiplyScalar(1-.85*H)},w=z=>{let[H,L]=F.dark(z);if(tt(Math.max(z.rain,H*1.3)),H>0){let k=1-.45*gt.night.value;gt.sunC.value.multiplyScalar(1-.62*H*k);for(let $ of["horC","zenC"])gt[$].value.multiply(V.set(1-.52*H*k,1-.48*H*k,1-.4*H*k));gt.skyC.value.multiply(V.set(1-.36*H*k,1-.32*H*k,1-.24*H*k)),gt.gndC.value.multiplyScalar(1-.45*H*k),gt.glC.value.multiplyScalar(1-.7*H)}L>0&&(gt.horC.value.multiply(V.set(1+.5*L,1-.12*L,1-.34*L)),gt.skyC.value.multiply(V.set(1+.22*L,1-.05*L,1-.16*L)))},V=new nt;return{renderer:i,scene:x,cam:f,sea:r,maps:m,spray:M,castle:_,things:y,ground:S,lens:U,flash:T,glow:g,lines:b,town:D,wild:F,get clock(){return J},size(z,H){U.size(z,H)},get pics(){return j},fresh(z){_.fresh(),y.plant(z),M.clear(),g.clear(),F.fresh(),z._in&&(z._in.row=-1),T.fill(0)},draw(z,H,L={}){J+=H,gt.time.value=J,Of(L.day??0),w(z),A.set(Math.min(1,z.rain*.7)),gt.tide.value=z.tide;let k=f.position;gt.eye.value.copy(k),f.updateMatrixWorld(),_.pose(z,H),y.pose(z,H,L.hands??[],J,L.carry,L.guest),D.begin(),F.pose(z,H,J,L.guest),D.pose(z,H,J,L.guest),H>0&&M.sea(z,H,k),M.update(z,H),g.update(H),m.load(z),m.update(),X(f),Z.copy(gt.sunDir.value).multiplyScalar(3e3).add(k).project(f);let $=gt.sunC.value,Q=Z.z<1&&Math.abs(Z.x)<1.25&&Math.abs(Z.y)<1.25?en($.x/4,0,1):0;R+=(Q-R)*Math.min(1,H*9+(H===0?1:0));for(let ot=0;ot<3;ot++)T[ot]*=Math.exp(-H*7);i.info.reset(),U.draw(x,f,{blur:L.blur??0,flash:T,sun:Z.set(Z.x*.5+.5,Z.y*.5+.5,R),seed:(J*60|0)%97,ex:(L.ex??1)*(.3+.05*gt.eve.value+.17*gt.night.value),eve:gt.eve.value,dull:L.dull??0,focus:L.focus??null})},mini(z,H,L,k,$,Q){N||(N={maps:new Go(i,v,m,2),lens:new Zo(i,3),cam:new Jn(42,4/3,.15,6e3)});let ot=N.maps,xt=N.cam,wt=S.mat.uniforms,At=wt.br.value.w,Vt=wt.gui.value,Ft=[M.mesh,g.sparks,...b.meshes,...$.hide??[]],Dt=Ft.map(le=>le.visible),Qt=j[H]??=new wn(4,4,{depthBuffer:!1});(Qt.width!==L||Qt.height!==k)&&Qt.setSize(L,k),xt.aspect=L/k,xt.fov=Q.fov,xt.position.set(...Q.p),xt.lookAt(...Q.t),xt.updateProjectionMatrix(),xt.updateMatrixWorld(),ot.bind(),Of($.day??0),w(z),A.set(Math.min(1,z.rain*.7),!0),gt.tide.value=z.tide,gt.eye.value.copy(xt.position),wt.br.value.w=wt.gui.value=0,Ft.forEach(le=>{le.visible=!1}),m.nl=0,_.pose(z,$.dt??.1),y.pose(z,$.dt??.1,$.hands??[],J,null,!0),D.begin(),F.pose(z,$.dt??.1,J,!0),D.pose(z,$.dt??.1,J,!0),ot.load(z),ot.old=ot.fresh=!0,ot.update(),X(xt),N.lens.size(L,k),N.lens.first=!0,N.lens.draw(x,xt,{ex:.3+.05*gt.eve.value+.17*gt.night.value,eve:gt.eve.value,dull:$.dull??0,to:Qt}),m.bind(),wt.br.value.w=At,wt.gui.value=Vt,Ft.forEach((le,pn)=>{le.visible=Dt[pn]}),m.old=!0,m.nl=0},cards(z,H,L){if(!z.length)return;let k=i.autoClear;i.autoClear=!1,i.setRenderTarget(null);for(let $ of z){let Q=j[$.i];if(!Q)continue;let ot=O.material.uniforms;ot.t.value=Q.texture;let xt=$.w/$.h*Q.height/Q.width;xt>1?ot.cut.value.set(1,1/xt,0,.06*(1-1/xt)):ot.cut.value.set(xt,1,0,0),ot.box.value.set($.x/H*2-1,1-($.y+$.h)/L*2,$.w/H*2,$.h/L*2),ot.s.value.set($.w,$.h,$.r??10),ot.a.value.set($.a??1,$.grey??0),i.render(I,N.cam)}i.autoClear=k}}}var qr=[];for(let n=0;n<=34;n++){let t=n/34*2-1,e=Math.abs(t),i=t<-.62?-1.8:t>.62?1.8:t/.62*1.8,s=e>.62?dt-1.52+(e-.62)/.38*2.1:dt-1.66+(i/1.8)**4*.14;qr.push({x:vt+i,z:s})}var Ga=qr.map(n=>{let t=n.x-vt,e=n.z-dt,i=1+.64/Math.sqrt(t*t+e*e);return{x:vt+t*i,z:dt+e*i}}),hM=[["pearl",1.35,2.75],["clam",.75,.42],["coral",-.6,-1.5],["turtle",-1.35,.5],["tetra",.7,-.75],["penguin",.05,-.28],["pit",.1,-1],["net",0,-.05],["clam",-.8,.42],["reed",1.05,.12],["sponge",1.3,.35],["gull"],["whale",.3,-3],["coral",.9,-1.6],["pearl",-1.35,2.75],["squid",1.15,-.62],["net",-1.25,.12],["reed",-.72,.02],["duck",-.55,-.45],["lamp",0,.36],["sponge",-1.3,.9],["tetra",-.9,-.8],["pit",-1.3,-.85],["clam",1.45,.95],["stone",1.2,-.45],["lamp",-1.45,-.2],["squid",-1.2,-.62],["turtle",1.35,1.6],["gull"],["fence",-1,-.5],["tower",1.72,-.2],["tower",-1.72,-.2],["clam",-1.45,.95]],Cm=["market","forge","school","camp","shrine","market","light","wonder","school","camp"],uM=[1,2,3,4,0,5,6,8,7],fM={hand:5,wide:5,firm:4,purse:6,root:5,glad:4,again:6,heal:7,brave:6,moon:6,bank:4,calm:4,plan:4,free:5,greed:3,debt:4,gems:2,moat:2,high:2,power:5,thorn:4,pad:4,glass:1,feast:2,gale:2};function dM(n,t,e,i){let s=t.id,r=(l,o)=>({x:Math.round(l*100),z:Math.round(o*100)});if(t.offer&&i()<.5){let l=t.offer.map((o,c)=>[(fM[qn[o].k]??3)*(.5+i()),c]).sort((o,c)=>c[0]-o[0]);return[{k:"p",p:s,i:l[0][1],x:0,z:0}]}let a=t.blind?null:fh(n);if(a?.k==="twist"&&a.on===2&&!a.gone&&(a.x-vt)**2+(a.z-dt)**2<7&&i()<.25+.6*e)return[{k:"h",p:s,i:2,...r(a.x,a.z)}];if(n.fire.length&&!t.blind&&i()<.25+.6*e){let l=n.fire.filter(o=>o.c<2&&(o.x-vt)**2+(o.z-dt)**2<6)[0];if(l)return[{k:"h",p:s,i:3,...r(l.x,l.z)}]}if(n.t>40&&n.hp>.55&&i()<.1+.25*e){let l=n.houses(),o=l.length,c=qp[Cm[Math.min(o,Cm.length-1)]],h=l.filter(d=>d.lv<3);if(o>=4&&h.length&&i()<.4){let d=h[Math.floor(i()*h.length)];if(t.shells>=n.rent(t,d.b,d)+3)return[{k:"b",p:s,i:d.b,a:d.plot,x:0,z:0}]}else if(o<8&&t.shells>=n.rent(t,c)+2){let d=uM.find(u=>n.parts[Hn+u].hp<=0&&n.site(c,u));if(d!==void 0)return[{k:"b",p:s,i:c,a:d,x:0,z:0}]}}return null}function Wa(n,t,e,i){let s=t.ai??={t:0};if(n.t<s.t||n.done)return null;s.t=n.t+(.35+.5*i())*(1.7-e);let r=n.s,a=(y,S)=>({x:Math.round(y*100),z:Math.round(S*100)}),l=y=>{let S=Oe(y.x,y.z);return Math.max(r.b[S],r.b[S+146],r.b[S-146],r.b[S+1],r.b[S-1])-r.b0[S]},o=dM(n,t,e,i);if(o)return o;if(n.blocks.length>13&&t.shells>=13&&i()<.05*e&&n.blocks.filter(y=>y.firm<1.5).length>12)return[{k:"i",p:t.id,i:Gi.sun,x:0,z:0,a:0}];let c=n.crabs.filter(y=>y.st<3&&y.z>-2.4);if(c.length&&i()<.15+.5*e){let y=c[Math.floor(i()*c.length)];return[{k:"h",p:t.id,...a(y.x,y.z)}]}if(n.shells.length&&i()<.2+.4*e){let y=n.shells[Math.floor(i()*n.shells.length)];return[{k:"h",p:t.id,...a(y.x,y.z)}]}if(n.hp<.72&&t.shells>=5&&i()<.5)return[{k:"i",p:t.id,i:Gi.mend,x:0,z:0,a:0}];if(i()<.3+.5*e){let y={};for(let[S,E,M]of hM){let g=Gi[S],b=y[S]=(y[S]??0)+1;if(!(n.items.filter(A=>A.k===S&&!A.gone).length>=b)){if(t.shells<n.cost(t,g))break;if(E===void 0)return[{k:"i",p:t.id,i:g,x:0,z:0,a:0}];for(let A=0;A<5;A++){let T=E+(i()-.5)*.16*A,D=M+(i()-.5)*.16*A;if(n.free(g,T,D))return[{k:"i",p:t.id,i:g,...a(T,D),a:0}]}}}}if(t.shells>15&&i()<.1+.25*e){let y=n.items.filter(S=>Le[S.i].up&&!S.gone&&S.lv<3&&n.cost(t,S.i,S)<=t.shells);if(y.length){let S=y[Math.floor(i()*y.length)];return[{k:"i",p:t.id,i:S.i,...a(S.x,S.z),a:0}]}}if(t.jobs.length>0||t.cur)return null;let h=(y,S)=>S.map((E,M)=>({k:"l",p:t.id,t:y,f:M===0?0:M===S.length-1?2:1,...a(E.x+(i()-.5)*.08*(1.3-e),E.z+(i()-.5)*.08*(1.3-e))})),d=n.W[Math.min(n.W.length-1,n.wave+1)],u=Math.min(ns-.06,.24+(.62+.75*e)*(d?.H??.2)),p=n.p.filter(y=>y.on).length,v=9,x=0;for(let y=0;y+7<qr.length;y++){let S=0;for(let E=0;E<8;E++)S+=l(qr[y+E])/8;S+=Math.abs(y+3.5-17)*.004+(p>1?.1*Math.abs((y+3.5)/34-(t.id+.5)/p):0)+.02*Math.hypot(qr[y+3].x-t.x,qr[y+3].z-t.z),S<v&&(v=S,x=y)}let f=qr.slice(x,x+8);i()<.5&&f.reverse();let m=n.parts.filter(y=>y.hp>0&&y.hp<.7).sort((y,S)=>y.hp/y.w-S.hp/S.w)[0];if(m&&i()<.25){let y=vt+m.x,S=dt+m.z-(m.r??.1)-.02;return h(0,[{x:y-.12,z:S},{x:y+.12,z:S}])}if(v<u)return h(0,f);let _=n.gems.filter(y=>y.dug<.012);if(_.length&&i()<.5*e){let y=_[Math.floor(i()*_.length)];return h(1,[{x:y.x,z:y.z},{x:y.x+.1,z:y.z}])}if(n.wave>1&&i()<.18+.3*e){let y=9,S=0;for(let E=4;E+11<Ga.length;E++){let M=0;for(let g=0;g<8;g++){let b=Oe(Ga[E+g].x,Ga[E+g].z);M+=Math.max(0,r.b0[b]-r.b[b])/8}M+=.02*Math.hypot(Ga[E+3].x-t.x,Ga[E+3].z-t.z),M<y&&(y=M,S=E)}if(y<.3+.35*e)return h(1,Ga.slice(S,S+8))}return h(t.shells>10&&i()<.55&&!n.peb.some(y=>Math.hypot(y.x-f[4].x,y.z-f[4].z)<.35)?3:i()<.5?2:0,f)}var ke=n=>document.querySelector(n),pM=n=>String(n).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),an={get:n=>{try{return localStorage.getItem(n)}catch{return null}},set:(n,t)=>{try{localStorage.setItem(n,t)}catch{}}};function Pm(n){let t={net:null,info:null,at:"off"},e=ke("#how"),i=e.textContent,s=!1,r=null,a=t.opt=y=>y.bots&&typeof y.bots=="object"?y.bots:{b:!!y.bots,m:0},l=y=>t.net?.host&&t.net.setBots({...a(t.info),...y}),o=t.note=y=>{ke("#mpe").textContent=y},c=t.show=y=>{t.at=y,ke("#solo").hidden=y!=="off",ke("#mp").hidden=y==="off",ke("#mpin").hidden=y!=="in",ke("#mprm").hidden=y!=="room",e.textContent=y==="off"?i:n.how,o(""),y==="room"?(d(),h()):(r?.release?.().catch(()=>{}),r=null)};async function h(){try{r??=await navigator.wakeLock?.request("screen"),r?.addEventListener("release",()=>{r=null})}catch{}}document.addEventListener("visibilitychange",()=>{!document.hidden&&t.net&&h()});function d(){let y=t.info;if(!y)return;let S=!!t.net?.host,{b:E,m:M}=a(y);ke("#rcode").textContent=y.code,ke("#seats").innerHTML=Array.from({length:8},(A,T)=>{let D=y.players[T],F=!D&&E&&T<Math.max(y.players.length+3,0);return`<li class="${D?"":"off"}"><i style="background:${D||F?n.color(T):"transparent"}"></i>${D?pM(D.name):F?"\uCEF4\uD4E8\uD130":"\uBE48\uC790\uB9AC"}<em>${T===y.you?"\uB098":D?.away?"\uC790\uB9AC \uBE44\uC6C0":T===0?"\uBC29\uC7A5":""}</em></li>`}).join(""),ke("#botl").hidden=!S,ke("#bots").checked=E,ke("#botw").textContent=M===0?"\uCEF4\uD4E8\uD130 \uC0C1\uB300 3\uBA85 \uBD80\uB974\uAE30":"\uCEF4\uD4E8\uD130 \uB3C4\uC6B0\uBBF8 3\uBA85 \uBD80\uB974\uAE30",document.querySelectorAll("#modes button").forEach((A,T)=>{A.classList.toggle("on",T===M),A.setAttribute("aria-checked",T===M),A.disabled=!S});let g=ke("#mgo"),b=!E&&y.players.filter(A=>!A.away).length<2;g.disabled=!S||b,g.textContent=S?b?"\uCE5C\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911":"\uAC8C\uC784 \uC2DC\uC791":y.busy?"\uACBD\uAE30 \uC911 \xB7 \uB2E4\uC74C \uD310\uC5D0 \uAC19\uC774 \uD574\uC694":"\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uCD9C\uBC1C\uD574\uC694"}let u={...n.on,room(y){t.info=y,d(),n.on.room?.(y)},joined(y){o(""),n.on.joined?.(y)},wait(){o("\uBC29\uC7A5\uC774 \uB2E4\uB978 \uD654\uBA74\uC744 \uBCF4\uACE0 \uC788\uB098 \uBD10\uC694. \uAC8C\uC784 \uD654\uBA74\uC73C\uB85C \uB3CC\uC544\uC624\uBA74 \uBC14\uB85C \uC5F0\uACB0\uB3FC\uC694. \uAE30\uB2E4\uB9AC\uB294 \uC911\u2026")},away(y,S){!n.racing()&&!t.net?.host&&o(S?"\uBC29\uC7A5\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911\u2026":""),n.on.away?.(y,S)},lost(y){t.net=null,n.on.lost(y)||(c("in"),o(y))}};async function p(y,S,E){if(s)return;s=!0;let M=E.textContent;E.textContent=S,o("");let g=ke("#nick").value.trim();an.set("mp-name",g);try{let b=await import(n.net);t.net=await y(b,{name:g}),n.racing()||c("room"),t.net.host&&t.net.setBots({b:!1,m:+(an.get("cs-mode")??0)||0})}catch(b){o(b.message||"\uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uD574\uC8FC\uC138\uC694.")}s=!1,E.textContent=M}let v=y=>(String(y??"").match(/\d+/)??[""])[0],x=y=>{let S=n.others.find(E=>E.digits===y.length);return S?(an.set("mp-name",ke("#nick").value.trim()||(an.get("mp-name")??"")),location.href=`${S.page}?room=${y}&in=1`,!0):!1};ke("#nick").value=an.get("mp-name")??"",ke("#mpo").onclick=()=>{t.net||c("in")},ke("#mpx").onclick=()=>c("off"),ke("#mk").onclick=()=>p((y,S)=>y.host(n.game,S,u),"\uBC29\uC744 \uB9CC\uB4DC\uB294 \uC911\u2026",ke("#mk")),ke("#jn").onclick=()=>{let y=v(ke("#code").value);if(y.length!==n.game.digits){x(y)||o(`\uBC29 \uBC88\uD638 ${n.game.digits}\uC790\uB9AC\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694.`);return}p((S,E)=>S.join(n.game,y,E,u),"\uC5F0\uACB0 \uC911\u2026",ke("#jn"))},ke("#code").onkeydown=y=>{y.key==="Enter"&&ke("#jn").click()};let f=t.quit=()=>{t.net?.close(),t.net=null,t.info=null,c("in"),ke("#mk").hidden=!1};ke("#lv").onclick=f,ke("#mgo").onclick=()=>{t.net?.host&&n.start(t.net,t.info)},ke("#bots").onchange=y=>l({b:y.target.checked}),document.querySelectorAll("#modes button").forEach((y,S)=>{y.onclick=()=>{an.set("cs-mode",S),l({m:S})}}),ke("#inv").onclick=async()=>{let y=`${location.origin}${location.pathname}?room=${t.info.code}`,S={title:n.title,text:`\uAC19\uC774 \uD574\uC694! \uBC29 \uBC88\uD638 ${t.info.code}`,url:y};try{navigator.share?await navigator.share(S):(await navigator.clipboard.writeText(`${S.text}
${y}`),o("\uCD08\uB300 \uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694. \uCE5C\uAD6C\uC5D0\uAC8C \uBD99\uC5EC\uB123\uC5B4 \uBCF4\uB0B4\uC138\uC694."))}catch(E){E.name!=="AbortError"&&o(`\uB9C1\uD06C: ${y}`)}};let m=new URLSearchParams(location.search),_=v(m.get("room"));return c("off"),_&&!x(_)&&(c("in"),ke("#code").value=_,ke("#mk").hidden=!0,m.has("in")&&setTimeout(()=>ke("#jn").click(),0)),addEventListener("pagehide",()=>t.net?.close()),t}var mM="./net.js?v=2",gM=33,xM=270,Yf=["\uAF2C\uB9C8\uAC8C","\uAC08\uB9E4\uAE30","\uB3CC\uACE0\uB798","\uC18C\uB77C","\uBD88\uAC00\uC0AC\uB9AC","\uD3AD\uADC4","\uAC70\uBD81\uC774"],Dm=["l","h","i","c","gone","g","p","b"],Im=n=>n.p|Dm.indexOf(n.k)<<3|(n.t??0)<<6|(n.f??0)<<8|(n.i??0)<<10|((n.a??0)&15)<<15,Lm=(n,t,e,i)=>({n,k:Dm[t>>3&7],p:t&7,t:t>>6&3,f:t>>8&3,i:t>>10&31,a:t>>15&15,x:e,z:i});function zm(n){let t={on:!1,vs:null,me:-1,names:[],id:0,at:0,off:0,bots:new Set,stat:{orders:0,got:0,gaps:0,whole:0,wait:0,lag:0}},e=Pa(Math.random()*1e9|0),i=[],s=0,r=0,a=0,l=0,o=0,c=[],h=new Map,d=0,u=6,p=0,v=0,x=0,f=t.room=Pm({net:mM,game:{id:"plankssd-r1-",digits:2,v:7},others:[{digits:5,page:"./plinko-3d.html"},{digits:4,page:"./downhill.html"},{digits:6,page:"./rally.html"},{digits:3,page:"./worm.html"}],title:"\uBAA8\uB798\uC131 \uC9C0\uD0A4\uAE30",color:n.color,racing:()=>t.on,start:(b,A)=>M(b,A),how:"\uCE5C\uAD6C\uB4E4\uACFC \uC11C\uB85C \uD30C\uB3C4\uB97C \uBCF4\uB0B4\uBA70 \uACA8\uB8E8\uAC70\uB098, \uC131 \uD558\uB098\uB97C \uD568\uAED8 \uC9C0\uCF1C\uC694.",modes:2,on:{start:E,joined(b){t.on&&n.say(`${b} \uB4E4\uC5B4\uC654\uC5B4\uC694`)},places(b,A,T){if(!(!t.on||A!==t.id)){if(t.vs)return t.vs.places(b,T);f.net?.host?document.hidden&&t.pump():f.net&&b.length>=2&&S(b[0],b[1],b,2)}},word(b,A,T){if(!t.on||A!==t.id||!b||typeof b!="object")return;if(t.vs)return t.vs.word(b,T);let D=n.game();if(f.net){if(b.k==="e"){if(f.net.host){if(b.p!==T)return;f.net.word(t.id,b,T)}return n.emoji(b)}f.net.host?b.k==="o"?(y(T,b.s,b.d),document.hidden&&t.pump()):b.k==="sum"&&(t.stat.heard=(t.stat.heard??0)+1)&&h.has(b.n)&&h.get(b.n)!==b.v&&(t.stat.whole++,f.net.word(t.id,{k:"whole",to:T,s:D.save(),i:i.length-D.q.length})):b.k==="r"&&Array.isArray(b.d)?S(b.a,b.u,b.d,0):b.k==="whole"&&b.to===t.me&&(t.stat.whole++,D.load(b.s),D.q.length=0,l=b.i,h.clear())}},keep:6e4,patience:()=>t.on&&!t.vs?25e3:6e4,away(b,A){if(!t.on||t.over())return;let T=f.net?.host;if(T||n.wait(A),t.vs)return t.vs.away(b,A);if(!T)return;let D=t.names[b];A?(t.bots.add(b),n.say(`${D} \uC7A0\uAE50 \uB098\uAC14\uC5B4\uC694
\uCEF4\uD4E8\uD130\uAC00 \uB3C4\uC640\uC694`)):(t.bots.delete(b),n.say(`${D} \uB3CC\uC544\uC654\uC5B4\uC694`))},left(b,A){if(t.on){if(t.vs)return t.vs.left(A);t.bots.add(A),n.say(`${b} \uB098\uAC14\uC5B4\uC694
\uCEF4\uD4E8\uD130\uAC00 \uC774\uC5B4\uC11C \uB3C4\uC640\uC694`)}},lobby(){g()},lost(b){if(n.wait(!1),!t.on)return!1;if(t.vs){let T=t.vs.over;return t.vs.lost(),T||n.say(`\uC5F0\uACB0\uC774 \uB04A\uACA8\uC11C
\uC5EC\uAE30\uC11C \uB05D\uB0AC\uC5B4\uC694`,2.4),!0}let A=n.game();A.upTo=1/0;for(let T of A.p)T.on&&T.id!==t.me&&t.bots.add(T.id);return n.say(t.over()?b:`\uC5F0\uACB0\uC774 \uB04A\uACA8 \uB0A8\uC740 \uC2DC\uAC04\uC740
\uCEF4\uD4E8\uD130\uC640 \uD568\uAED8 \uC9C0\uCF1C\uC694`),!0}}});Object.defineProperty(t,"net",{get:()=>f.net});let m=()=>!f.net||f.net.host,_=b=>{let A=n.game();b.n=A.n,A.q.push(b),i.push([b.n,Im(b),b.x??0,b.z??0]),t.stat.orders++},y=(b,A,T)=>{if(!(!(A>(c[b]??-1))||!Array.isArray(T)||T.length>135)){c[b]=A;for(let D=0;D+2<T.length;D+=3){if(!Number.isFinite(T[D]+T[D+1]+T[D+2]))return;let F=Lm(0,T[D],Math.round(T[D+1]),Math.round(T[D+2]));if(F.p!==b||!F.k||F.k==="gone")return;_(F)}}},S=(b,A,T,D)=>{let F=n.game(),U=(T.length-D)/4;if(t.stat.got++,b>l){t.stat.gaps++;return}for(let X=l-b;X<U;X++){let Z=D+X*4;F.q.push(Lm(T[Z],T[Z+1],T[Z+2],T[Z+3])),l++}A>F.upTo&&(F.upTo=A);let W=A-d;Math.abs(W)>60?d=A:d+=W*.1,u=Math.max(u*.996,Math.min(60,d-A))};t.order=b=>{let A=[].concat(b);if(!t.on||!f.net){let T=n.game();for(let D of A)T.act(D)}else f.net.host?A.forEach(_):f.net.word(t.id,{k:"o",s:++o,d:A.flatMap(T=>[Im(T),T.x??0,T.z??0])})},t.time=b=>(f.net&&(t.off=f.net.host?0:f.net.off),((b??performance.now())+t.off-t.at)/1e3),t.emoji=b=>{let A={k:"e",p:t.me,i:b};f.net&&t.on&&f.net.word(t.id,A),n.emoji(A)};function E(b){if(n.wait(!1),t.on=!0,t.vs=null,t.me=b.me,t.names=b.names.map(String),t.id=b.id,t.at=b.at,t.level=b.level,i=[],s=l=o=0,c=[],h=new Map,d=0,u=6,v=0,p=performance.now(),t.bots=new Set(b.names.map((A,T)=>T).filter(A=>A>=b.humans)),f.show("room"),b.vs){t.vs=n.duel({id:b.id,seed:b.seed,level:b.level,me:b.me,names:t.names,humans:b.humans,net:f.net,time:t.time});return}n.enter({seed:b.seed,humans:b.humans,bots:b.names.length-b.humans,me:b.me,level:b.level}),m()||(n.game().upTo=0)}function M(b=f.net,A=f.info){let T=A.players,{b:D,m:F}=f.opt(A),U=D?Math.max(T.length,Math.min(8,T.length+3)):T.length,W={},X=Array.from({length:U},(j,J)=>{let R=T[J]?.name;return R?(W[R]=(W[R]??0)+1,W[R]>1?R.slice(0,5)+W[R]:R):Yf[(J-1)%7]}),Z={id:1+Math.floor(Math.random()*1e6),seed:Math.floor(Math.random()*1e9),names:X,humans:T.length,vs:F===0?1:0,level:n.level(),at:b.now()+3600};b.start(Z),E({...Z,me:0})}t.steps=b=>{let A=n.game(),T=Math.min(1.5,Math.max(0,(b-p)/1e3));p=b;let D=t.time(b);if(m()){if(f.net===null&&t.on){d+=T*es;let X=Math.min(24,Math.floor(d-A.n));return d-A.n>24&&(d=A.n+24),Math.max(0,X)}if(D<0)return d=0,0;d+=T*es;let W=Math.floor(d-A.n);return W>90?(d=A.n+90,90):Math.max(0,W)}if(A.upTo<=0)return 0;d+=T*es;let F=Math.min(A.upTo,Math.floor(d-u-2)),U=Math.max(0,F-A.n);return t.stat.wait=A.upTo-A.n,t.stat.lag=d-A.n,Math.min(U,30+(U>200?60:0))},t.stepped=()=>{let b=n.game();if(b.n%xM)return;let A=b.sum();h.set(b.n,A),h.size>8&&h.delete(h.keys().next().value),f.net&&!f.net.host&&b.n>v&&(v=b.n,f.net.word(t.id,{k:"sum",n:b.n,v:A}))},t.help=()=>{if(!t.on||!m())return;let b=n.game();if(!b.done)for(let A of t.bots){let T=b.p[A];if(!T?.on)continue;let D=Wa(b,T,.45,e);if(D)for(let F of D)f.net?_(F):b.act(F)}},t.pump=()=>{let b=performance.now(),A=f.net,T=n.game();if(!(!t.on||!A)&&(document.hidden&&n.run?.(),!!A.host)){if(b-a>=gM-4){a=b;let D=i.length;for(;D>0&&i[D-1][0]>T.n-42&&i.length-D<120;)D--;let F=new Float32Array(2+(i.length-D)*4);F[0]=D,F[1]=T.n;for(let U=D,W=2;U<i.length;U++)for(let X of i[U])F[W++]=X;A.cast(t.id,()=>F)}b-r>220&&(r=b,A.word(t.id,{k:"r",a:s,u:T.n,d:i.slice(s).flat()}),s=i.length)}},t.over=()=>t.vs?t.vs.over:n.game().done;function g(){n.wait(!1),t.on=!1,t.vs=null,t.me=-1,n.exit(),f.show(f.net?"room":"in")}return t.back=()=>{let b=f.net?.host;if(!t.over()&&f.net&&performance.now()-x>2500){x=performance.now(),n.say(b?`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74
\uBAA8\uB450 \uBC29\uC73C\uB85C \uB3CC\uC544\uAC00\uC694`:`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74
\uBC29\uC5D0\uC11C \uB098\uAC00\uC694`,2.4);return}b?(f.net.lobby(),g()):t.over()&&f.net?g():(g(),f.quit())},t.home=()=>{f.net?.host&&f.net.lobby(),g()},t.again=()=>{f.net?.host?M():f.net||g()},t.words=b=>{let A=f.net?.host;return f.net?A?["\uBC29\uC73C\uB85C",b?"\uB2E4\uC74C \uB2E8\uACC4":"\uB2E4\uC2DC \uD558\uAE30",!0]:["\uBC29\uC73C\uB85C","\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uACC4\uC18D",!1]:["\uCC98\uC74C\uC73C\uB85C","\uCE5C\uAD6C \uBC29 \uCC3E\uAE30",!0]},t}var wi={back:{n:"\uD295\uAE34 \uD30C\uB3C4",i:33},spit:{n:"\uACE0\uB798 \uD30C\uB3C4",i:11},rage:{n:"\uBCF5\uC218\uC758 \uD30C\uB3C4",i:33},surf:{n:"\uD070 \uD30C\uB3C4",i:33},trio:{n:"\uC5F0\uC18D \uD30C\uB3C4",i:34},gang:{n:"\uAC8C \uB5BC",i:35},king:{n:"\uB300\uC655\uAC8C",i:23},rain:{n:"\uC18C\uB098\uAE30",i:36},ink:{n:"\uBA39\uBB3C",i:37},thief:{n:"\uAC08\uB9E4\uAE30 \uB3C4\uB451",i:38},fairy:{n:"\uC694\uC815 \uD30C\uB3C4",i:33},loot:{n:"\uD6D4\uCE5C \uC870\uAC1C",i:22},gift:{n:"\uC751\uC6D0 \uC870\uAC1C",i:22}},qa=new Set(["back","spit","rage","surf","trio","fairy"]),Sh=5,Zf=n=>.195+.145*Math.min(1.3,Math.max(0,n-20)/225),wh=class{constructor(t,e){this.id=t.id,this.out=e,this.g=new is({sea:t.sea,seed:t.seed,me:t.id,humans:8,level:t.level,vs:!0}),this.combo=0,this.best=0,this.basket=0,this.falls=0,this.last=-1,this.lastT=-99,this.dead=!1,this.sent=this.got=this.held=0,this.no=0,this.spat=-99}get p(){return this.g.p[this.id]}send(t,e=-1,i=0){let s=this.g.t,r=Zf(s),a={k:"a",f:this.id,t:e,w:t,v:i,n:1,id:this.id*1e3+this.no++%1e3};return t==="surf"?a.v=r*1.16:t==="trio"?(a.v=r*.74,a.n=3):t==="rage"?a.v=r*1.1:t==="fairy"?a.v=r*.62:t==="gang"?a.v||=4:t==="king"?a.v=14:t==="gift"&&(a.v=3),this.post(a),a}post(t){qa.has(t.w)&&!t.back&&(t.v*=1+.18*(this.p.has.power??0)),this.sent++,this.out(t)}read(t){let e=[];for(let i of t)switch(i.k){case"kept":{let s=++this.combo;this.best=Math.max(this.best,s),this.held++;let r={k:"a",f:this.id,t:-1,w:"back",v:Math.max(.175,i.w.H*(.86+.09*Math.min(4,s-1))),n:s>3?3:s>1?2:1,id:this.id*1e3+this.no++%1e3};r.n>1&&(r.v*=r.n>2?.88:.94),(i.w.k==="twin"||i.w.k==="three")&&(r.v*=1.1),this.post(r),e.push({k:"back",c:s,a:r});break}case"leak":this.combo=0;break;case"beaten":if(this.g.done||i.p<0)break;i.c.k===2?i.c.foe<0&&e.push({k:"king",a:this.send("king")}):i.c.foe<0&&++this.basket>=Sh&&(this.basket=0,e.push({k:"gang",a:this.send("gang",-1,3)}));break;case"spout":this.g.t-this.spat>18&&(this.spat=this.g.t,e.push({k:"spit",a:this.send("spit",-1,Zf(this.g.t)*(.48+.1*i.it.lv))}));break;case"part":!this.g.done&&i.i>0&&this.falls++<3&&e.push({k:"rage",a:this.send("rage",this.last)});break;case"send":e.push({k:"sent",a:this.send(i.w)});break;case"mirror":{let s={...i.a.raw,f:this.id,t:i.a.from,back:1};this.post(s),e.push({k:"mirror",a:s});break}case"stolen":i.v>0&&this.out({k:"a",f:this.id,t:i.from,w:"loot",v:i.v,n:1,id:this.id*1e3+this.no++%1e3,back:1});break;case"over":!i.won&&!this.dead&&(this.dead=!0,this.out({k:"o",p:this.id,s:Math.round(this.g.t*10)/10}));break}return e}hit(t){let e=t.w,i=qa.has(e)?"wave":e==="gang"?"crabs":e==="loot"||e==="gift"?"shells":e,s=this.p.has,r=this.g.foe({w:i,v:i==="wave"?t.v*(1-.15*(s.pad??0)):t.v,n:t.n,from:t.f,back:t.back,raw:t});return r>=0&&i==="wave"&&s.thorn&&!t.back&&!this.g.done&&this.post({k:"a",f:this.id,t:t.f,w:"back",v:t.v*.45,n:1,id:this.id*1e3+this.no++%1e3,back:1}),r>=0&&i!=="shells"&&(this.got++,this.last=t.f,this.lastT=this.g.t),r}};var Ys=(n,t,e)=>n<t?t:n>e?e:n,Js=Math.round,Qf=class{constructor(){this.low=0,this.range=4294967295,this.cache=0,this.size=1,this.o=[]}shift(){if(this.low<4278190080||this.low>4294967295){let t=this.low>4294967295?1:0,e=this.cache;do this.o.push(e+t&255),e=255;while(--this.size);this.cache=Math.floor(this.low/16777216)&255}this.size++,this.low=this.low%16777216*256}bit(t,e,i){let s=t[e],r=Math.floor(this.range/2048)*s;for(i?(this.low+=r,this.range-=r,t[e]=s-(s>>5)):(this.range=r,t[e]=s+(2048-s>>5));this.range<16777216;)this.range*=256,this.shift();return i}raw(t,e){for(let i=e-1;i>=0;i--)for(this.range=Math.floor(this.range/2),t>>i&1&&(this.low+=this.range);this.range<16777216;)this.range*=256,this.shift();return t}end(){for(let t=0;t<5;t++)this.shift();return this.o}},jf=class{constructor(t,e){this.b=t,this.i=e+1,this.range=4294967295,this.code=0;for(let i=0;i<4;i++)this.code=this.code*256+(t[this.i++]??0)}more(){for(;this.range<16777216;)this.range*=256,this.code=this.code*256+(this.b[this.i++]??0)}bit(t,e){let i=t[e],s=Math.floor(this.range/2048)*i,r=0;return this.code<s?(this.range=s,t[e]=i+(2048-i>>5)):(this.code-=s,this.range-=s,t[e]=i-(i>>5),r=1),this.more(),r}raw(t,e){let i=0;for(let s=0;s<e;s++){this.range=Math.floor(this.range/2);let r=this.code>=this.range?1:0;r&&(this.code-=this.range),i=i*2+r,this.more()}return i}},Kf=(n,t,e,i,s)=>{let r=Math.abs(s);if(!n.bit(t,e+i,r?1:0))return;n.bit(t,e+3,s<0?1:0);let a=1;for(;a<12;){let l=r>a?1:0;if(n.bit(t,e+3+a,l),!l)return;a++}n.raw(Math.min(255,r-12),8)},Jf=(n,t,e,i)=>{if(!n.bit(t,e+i))return 0;let s=n.bit(t,e+3),r=1;for(;r<12&&n.bit(t,e+3+r);)r++;return r===12&&(r+=n.raw(0,8)),s?-r:r},Ks=72,Jo=68,td=57,Wi=36,Xa=48,As=72,ed=96,km=.008,Fm=.006,ss=-999,Qs=new Int16Array(Ks*Jo),Zs=new Int16Array(Wi*Xa),Xr=new Uint8Array(Wi*Xa),Ts=new Uint8Array(As*ed);function Nm(n,t){let e=new Uint16Array(120).fill(1024),i=0,s=0;for(let r=0,a=0;r<Jo;r++)for(let l=0;l<Ks;l++,a++){let o=l?Qs[a-1]:0,c=r?Qs[a-Ks]:0,h=o+c>>1,d=o===0&&c===0?0:Math.abs(o-c)<3?1:2;t?Kf(n,e,d*16,0,Qs[a]-h):Qs[a]=h+Jf(n,e,d*16,0)}for(let r=0,a=0;r<ed;r++)for(let l=0;l<As;l++,a++){let o=50+(l?Ts[a-1]:1)+2*(r?Ts[a-As]:1)+4*(r&&l<As-1?Ts[a-As+1]:1)+8*(r&&l?Ts[a-As-1]:1);Ts[a]=t?n.bit(e,o,Ts[a]):n.bit(e,o)}for(let r=0,a=0;r<Xa;r++)for(let l=0;l<Wi;l++,a++){let o=0;for(let f=0;f<4;f++)o|=Ts[(r*2+(f>>1))*As+l*2+(f&1)];if(!o){t||(Zs[a]=ss,Xr[a]=0);continue}let c=l?Zs[a-1]:ss,h=r?Zs[a-Wi]:ss,d=l&&r?Zs[a-Wi-1]:ss,u=c>ss&&h>ss?d>ss&&Math.abs(c-d)<6?c+h-d:c+h>>1:c>ss?c:h>ss?h:0;t?Kf(n,e,68,0,Zs[a]-u):Zs[a]=u+Jf(n,e,68,0);let p=l?Xr[a-1]:0,v=r?Xr[a-Wi]:0,x=p+v>>1;t?Kf(n,e,88,p+v===0?0:p===v?1:2,Xr[a]-x):Xr[a]=x+Jf(n,e,88,p+v===0?0:p===v?1:2)}}var bs=n=>Ys(Js((n- -4.5)/9*1023),0,1023),ws=n=>Ys(Js((n+5)/9*1023),0,1023),Ss=n=>-4.5+n/1023*9,Es=n=>n/1023*9-5,Um=Math.PI*2;function Om(n,t={}){let e=n.s,i=e.b,s=e.b0,r=e.h,a=e.f,l=new Qf,o=(g,b)=>l.raw(Ys(Js(g),0,2**b-1),b),c=n.me,h=n.p[c];o(c,3),o(n.done?n.won?2:1:0,2),o(n.n>>16,8),o(n.n&65535,16),o((n.tide+.4)*1e4,14),o(n.dome*28,8),o(n.ebb*14,8),o(n.rain*15,8),o(n.mirror*5,8),o(h.shells,6),o((t.aim??-1)+1,4),o(t.combo??0,4);for(let g=0;g<Hn;g++){let b=n.parts[g];o(b.hp*255,8),o((b.wet+.5)*200,8)}o(n.era,2);for(let g=Hn;g<n.parts.length;g++){let b=n.parts[g],A=b.hp>0;o(A?1:0,1),A&&(o(b.b,3),o(b.lv,2),o(Math.max(1,b.hp*15),4))}let d=n.men.slice(0,15);o(d.length,4);for(let g of d)o(g.id&63,6),o(bs(g.x),10),o(ws(g.z),10),o(g.st,2);let u=n.D.find(g=>g.k==="twist"&&g.on===2&&!g.gone);o(u?1:0,1),u&&(o(bs(u.x),10),o(ws(u.z),10),o(u.hp*15,4));let p=n.fire.slice(0,15);o(p.length,4);for(let g of p)o(g.id&63,6),o(bs(g.x),10),o(ws(g.z),10),o((n.t-g.t)*9,5);o(bs(h.x),10),o(ws(h.z),10),o(h.t,2),o(h.act?1:0,1);let v=n.thief;o(v?1:0,1),v&&(o(bs(v.x),10),o(ws(v.z),10),o(v.st,2),o(v.t*20,7),o(v.from,3));let x=n.K.filter(g=>g.k==="foe"&&g.t>n.t-8).slice(-7);o(x.length,3);for(let g of x)o(g.t*20,14),o(g.H*120,6),o((g.x+1)*15,5),o(g.from,3);let f=n.blocks;o(f.length,7);for(let g of f)o(g.id&2047,11),o(bs(g.x),10),o(ws(g.z),10),o((Math.atan2(g.dz,g.dx)/Um+1)%1*64%64,6),o(g.firm*1.5,2),o(g.top*100,7);let m=n.items.filter(g=>!g.gone);o(m.length,6);for(let g of m)o(g.id&2047,11),o(g.i,5),o(bs(g.x),10),o(ws(g.z),10),o(g.lv,2),o(g.a,4),o(g.k==="sponge"?g.full/(.055+.045*g.lv)*7:g.full*7,3),o(g.st,2),o(g.hp*3.5,3);let _=n.peb;o(_.length,8);for(let g of _)o(g.id&63,6),o(bs(g.x)>>1,9),o(ws(g.z)>>1,9),o(g.hp*3,2);let y=n.crabs.slice(0,31);o(y.length,5);for(let g of y)o(g.id&2047,11),o(g.k,2),o(bs(g.x),10),o(ws(g.z),10),o(g.st,3),o(g.foe+1,4),o(g.hp/g.max*7,3);let S=n.shells.slice(-15);o(S.length,4);for(let g of S)o(g.id&63,6),o(bs(g.x)>>2,8),o(ws(g.z)>>2,8),o(g.v>2?2:g.v-1,2);for(let g=0,b=0;g<Jo;g++)for(let A=0;A<Ks;A++){let T=(td+g*2)*146+1+A*2;Qs[b++]=Js((i[T]-s[T]+i[T+1]-s[T+1]+i[T+146]-s[T+146]+i[T+146+1]-s[T+146+1])/4/km)}for(let g=0,b=0;g<ed;g++)for(let A=0;A<As;A++){let T=(1+g*2)*146+1+A*2;Ts[b++]=(r[T]>.004)+(r[T+1]>.004)+(r[T+146]>.004)+(r[T+146+1]>.004)>1?1:0}for(let g=0,b=0;g<Xa;g++)for(let A=0;A<Wi;A++,b++){let T=0,D=0,F=0,U=(1+g*4)*146+1+A*4;for(let W=0;W<4;W++)for(let X=0;X<4;X++){let Z=U+W*146+X;r[Z]>.002&&(T+=i[Z]+r[Z],D++),F+=a[Z]}if(Zs[b]=D?Js(T/D/Fm):ss,Xr[b]=Math.min(9,Js(F/16*7)),!D){let W=0;for(let X=0;X<4;X++)W|=Ts[(g*2+(X>>1))*As+A*2+(X&1)];W&&(Zs[b]=0)}}Nm(l,!0);let E=l.end(),M=new Uint8Array(Math.ceil((E.length+1)/4)*4);return M[0]=c,M.set(E,1),M}var Eh=class{constructor(t,e,i,s){let r=this.g=new is({sea:t,seed:e,level:i,me:s,humans:8,vs:!0}),a=r.s.b.length;r.quiet=!0,this.id=s,this.h0=new Float32Array(a),this.h1=Float32Array.from(r.s.h),this.b0=Float32Array.from(r.s.b),this.b1=Float32Array.from(r.s.b),this.f0=new Float32Array(a),this.f1=new Float32Array(a),this.t0=this.t1=0,this.at0=this.at1=-1,this.heard=-99,this.aim=-1,this.combo=0,this.run=0,this.hand={id:s,x:0,z:0,t:0,act:!1,k:0,turn:Math.PI+.35},this.tx=0,this.tz=0,r.items=[],r.gems=[],r.spawn=[],this.news=!1}take(t,e){let i=new jf(t,1),s=this.g,r=v=>i.raw(0,v),a=r(3),l=r(2),o=r(8)*65536+r(16);if(a!==this.id||o<this.t1*90-200&&o)return!1;s.done=l>0,s.won=l===2,s.tide=r(14)/1e4-.4,s.dome=r(8)/28,s.ebb=r(8)/14,s.rain=r(8)/15,s.mirror=r(8)/5;let c=s.p[a];c.shells=r(6),this.aim=r(4)-1,this.combo=r(4);let h=0;for(let v=0;v<Hn;v++){let x=s.parts[v],f=r(8)/255;x.hurt=f<x.hp-.002?1:0,x.hp=f,x.wet=r(8)/200-.5,h+=x.w*x.hp}s.hp=h,s.era=r(2);for(let v=Hn;v<s.parts.length;v++){let x=s.parts[v];if(!r(1)){x.hp>0&&(x.fell=o),x.hp=0;continue}let f=r(3),m=r(2),_=r(4)/15;if(!(x.hp>0)||x.b!==f){let y=0,S=0;xs(vt+x.x,dt+x.z,Ye[f].r+.05,E=>{y+=s.s.b0[E],S++}),x.base=y/S+.035,x.n=this.heard<0?-900:o,x.n2=0}else x.lv!==m&&(x.n2=o);x.b=f,x.lv=m,x.hp=_,x.r=Ye[f].r,x.H=Ye[f].H*(1+.1*(m-1))}{let v=new Map(s.men.map(_=>[_.id,_]));s.men=Array.from({length:r(4)},()=>{let _=r(6),y=Ss(r(10)),S=Es(r(10)),E=r(2),M=v.get(_)??{id:_,x:y,z:S,c:0,d:-1,t:0,cd:0},g=y-M.x,b=S-M.z,A=Math.hypot(g,b);return A>.03&&(M.c=g/A,M.d=b/A),Object.assign(M,{x1:y,z1:S,st:E})});let x=r(1),f=s.D.find(_=>_.k==="twist");if(x){let _=Ss(r(10)),y=Es(r(10)),S=r(4)/15;f&&(f.on=2,f.x===void 0&&(f.x=_,f.z=y),f.x1=_,f.z1=y,f.hp=S,f.gone=0)}else f&&f.on===2&&(f.on=3,f.gone=o);let m=new Map(s.fire.map(_=>[_.id,_]));s.fire=Array.from({length:r(4)},()=>{let _=r(6),y=Ss(r(10)),S=Es(r(10)),E=r(5)/9;return m.get(_)??{id:_,x:y,z:S,t:o*On-E,c:0,p:1,a:_*.618%1}})}if(this.tx=Ss(r(10)),this.tz=Es(r(10)),this.hand.t=r(2),this.hand.act=!!r(1),r(1)){let v=Ss(r(10)),x=Es(r(10)),f=r(2),m=r(7)/20,_=r(3);s.thief=Object.assign(s.thief??{},{x:v,z:x,st:f,t:m,from:_})}else s.thief=null;let d=[];for(let v=r(3);v>0;v--){let x=r(14)/20,f=r(6)/120,m=r(5)/15-1;d.push({t:x,H:f,x:m,w:.92,a:0,s:7,k:"foe",from:r(3)})}(d.length!==this.foes||d.at(-1)?.t!==this.foeT)&&(this.foes=d.length,this.foeT=d.at(-1)?.t,s.K=s.K.filter(v=>v.k!=="foe").concat(d),s.ver++);let u=(v,x)=>{let f=new Map;for(let m of v)f.set(m[x],m);return f},p=u(s.blocks,"id");if(s.blocks=Array.from({length:r(7)},()=>{let v=r(11),x=Ss(r(10)),f=Es(r(10)),m=r(6)/64*Um,_=r(2)/1.5,y=r(7)/100,S=p.get(v)??{id:v,n:this.heard<0?-900:o,p:a,low:0};return Object.assign(S,{x,z:f,dx:Math.cos(m),dz:Math.sin(m),firm:_,top:y})}),p=u(s.items,"id"),s.items=Array.from({length:r(6)},()=>{let v=r(11),x=r(5),f=Ss(r(10)),m=Es(r(10)),_=r(2)||1,y=r(4),S=r(3)/7,E=r(2),M=r(3)/3.5,g=Le[x]??Le[0],b=p.get(v)??{id:v,n:this.heard<0?-900:o,p:a,lv:_,y:s.s.b[Oe(f,m)],cells:[],cd:1,t:0};return b.lv!==_&&(b.n2=o),b.st!==E&&(b.n1=o,b.t=0,b.cd=g.k==="whale"?E===2?2.6:1.9:g.k==="penguin"?E===2?3.6+1.2*_:.45:1,b.fresh=!0),Object.assign(b,{i:x,k:g.k,x:f,z:m,lv:_,a:y,full:g.k==="sponge"?S*(.055+.045*_):S,st:E,hp:M})}),p=u(s.peb,"id"),s.peb=Array.from({length:r(8)},()=>{let v=r(6),x=Ss(r(9)*2),f=Es(r(9)*2),m=Math.max(.2,r(2)/3),_=p.get(v);return _&&Math.abs(_.x-x)+Math.abs(_.z-f)<.05?Object.assign(_,{hp:m}):{id:v,x,z:f,hp:m,n:this.heard<0?-900:o,p:a}}),p=u(s.crabs,"id"),s.crabs=Array.from({length:r(5)},()=>{let v=r(11),x=Math.min(2,r(2)),f=Ss(r(10)),m=Es(r(10)),_=r(3),y=r(4)-1,S=r(3)/7,E=p.get(v)??{id:v,x:f,z:m,c:0,d:1,hurt:-999,by:0,max:1};_!==E.st&&(E.t=0),S<E.hp-.05&&(E.hurt=o);let M=f-E.x,g=m-E.z,b=Math.hypot(M,g);return b>.03&&(E.c=M/b,E.d=g/b),Object.assign(E,{k:x,x1:f,z1:m,st:_,foe:y,hp:S})}),p=u(s.shells,"id"),s.shells=Array.from({length:r(4)},()=>{let v=r(6),x=Ss(r(8)*4),f=Es(r(8)*4),m=[1,2,4][r(2)]??1;return p.get(v)??{id:v,x,z:f,v:m,a:v*.618%1,t:o*On}}),Nm(i,!1),this.fill(),this.t0=this.t1,this.t1=o*On,this.at0=this.at1,this.at1=e,this.heard<0){this.t0=this.t1-.2,this.at0=e-.2,this.h0.set(this.h1),this.b0.set(this.b1),this.f0.set(this.f1),this.hand.x=this.tx,this.hand.z=this.tz;for(let v of s.crabs)v.x=v.x1,v.z=v.z1}return this.heard=e,this.news=!0,!0}fill(){let t=this.g.s,e=t.b0,i=this.b1,s=this.h1,r=this.f1;this.h0.set(t.h),this.b0.set(t.b),this.f0.set(t.f),i.set(e);for(let a=td;a<=192;a++){let l=Ys((a-td-.5)/2,0,Jo-1),o=Math.min(Jo-2,Math.floor(l)),c=l-o;for(let h=1;h<=144;h++){let d=Ys((h-1.5)/2,0,Ks-1),u=Math.min(Ks-2,Math.floor(d)),p=d-u,v=o*Ks+u,x=(Qs[v]*(1-p)+Qs[v+1]*p)*(1-c)+(Qs[v+Ks]*(1-p)+Qs[v+Ks+1]*p)*c;i[a*146+h]=e[a*146+h]+x*km}}for(let a=1;a<=192;a++){let l=Ys((a-2.5)/4,0,Xa-1),o=Math.min(Xa-2,Math.floor(l)),c=l-o,h=a-1>>1;for(let d=1;d<=144;d++){let u=a*146+d,p=Ts[h*As+(d-1>>1)],v=Ys((d-2.5)/4,0,Wi-1),x=Math.min(Wi-2,Math.floor(v)),f=v-x,m=o*Wi+x,_=[(1-f)*(1-c),f*(1-c),(1-f)*c,f*c],y=[m,m+1,m+Wi,m+Wi+1],S=0,E=0,M=0;for(let g=0;g<4;g++){let b=Zs[y[g]];b>ss&&(S+=b*_[g],E+=_[g]),M+=Xr[y[g]]*_[g]}r[u]=M/7,s[u]=p&&E>.01?Math.max(.005,S/E*Fm-i[u]):0}}}pose(t,e,i){if(this.heard<0)return;let s=this.g,r=s.s,a=r.b.length,l=Ys(this.at1-this.at0,.05,1.2),o=Ys((t-this.at1)/l,0,1),c=r.h,h=r.b,d=r.m,u=r.f;s.n=Js((this.t1+Math.min(1.5,t-this.at1)*Bn)*90);let p=e*Bn;if(i&&e>0){let y=r.x;if(this.news){this.news=!1;for(let S=0;S<a;S++){let E=this.h1[S];c[S]=E===0?this.run>0&&c[S]>.004?c[S]*.35:0:c[S]+(E-c[S])*(this.run>0?.55:1),u[S]+=(this.f1[S]-u[S])*.6}}this.run<=0&&(r.u.fill(0),r.v.fill(0)),this.run=.5;for(let S=0;S<a;S++)h[S]+=(this.b1[S]-h[S])*Math.min(1,e*5);y.setTide(s.tide),s.sea(s.t);for(let S=Math.min(6,Js(e*es+(this.rest??0)));S-- >0;)y.water(On);this.rest=e*es-Js(e*es),y.froth(e)}else{this.run=0,this.news=!1;for(let y=0;y<a;y++)c[y]=this.h0[y]+(this.h1[y]-this.h0[y])*o,h[y]=this.b0[y]+(this.b1[y]-this.b0[y])*o,u[y]=this.f0[y]+(this.f1[y]-this.f0[y])*o;r.u.fill(0),r.v.fill(0)}let v=1-Math.exp(-e*6),x=1-Math.exp(-e*.05),f=r.b0;for(let y=0;y<a;y++)c[y]>.003?d[y]+=(1-d[y])*v:d[y]+=(.55-d[y])*(d[y]>.55?v*.05:0),h[y]-f[y]>.02&&(r.k[y]=.72);if(s.rain>0)for(let y=0;y<a;y++)d[y]+=(.9-d[y])*Math.min(1,e*.5)*(d[y]<.9);let m=Math.min(1,e*8),_=this.hand;_.x+=(this.tx-_.x)*m,_.z+=(this.tz-_.z)*m,_.k+=_.act?e:0,s.p[this.id].x=_.x,s.p[this.id].z=_.z;for(let y of s.men)y.x+=(y.x1-y.x)*m,y.z+=(y.z1-y.z)*m,y.t+=p;for(let y of s.D)y.on===2&&y.x1!==void 0&&(y.x+=(y.x1-y.x)*m,y.z+=(y.z1-y.z)*m);s.fire=s.fire.filter(y=>s.t<y.t+3.25);for(let y of s.crabs)y.x+=(y.x1-y.x)*m,y.z+=(y.z1-y.z)*m,y.t+=p;s.thief&&(s.thief.t+=p),s.dome>0&&(s.dome=Math.max(0,s.dome-p)),s.rain>0&&(s.rain=Math.max(0,s.rain-p));for(let y of s.items){y.t+=p,y.cd=Math.max(0,y.cd-p);let S=Oe(y.x,y.z);if(y.k==="duck"){let E=h[S];for(let M of[3,-3,438,-438])c[S+M]>.02&&(E=Math.max(E,h[S+M]+c[S+M]-.05));y.y+=(E-y.y)*m}else y.k!=="fence"&&y.k!=="stone"&&y.k!=="tower"?y.y=h[S]:y.fresh!==!1&&y.y0===void 0&&(y.y0=1,y.y=y.k==="tower"?h[S]-.48:f[S]+Math.max(0,h[S]-f[S])*.9);if(y.k==="penguin")if(y.st===2&&!y.ice){let E=.62+.14*y.lv;y.ice=[];for(let M=-E;M<E;M+=.0625)for(let g=-E;g<E;g+=.0625){let b=Oe(y.x+g,y.z+M);g*g+M*M<E*E&&g*g+M*M>.03&&c[b]>.015&&y.ice.push([b,h[b]+c[b]+.05+.02*y.lv,c[b]])}}else y.st!==2&&(y.ice=null);y.fresh=!1}}};var vM=[.34,.34,.34,.34,.42,.55,.7,.85,1],yM=8;function Bm(n){let{me:t,names:e,humans:i,net:s,on:r}=n,a=e.length,l=!s||s.host,o=vM[a],c=e.map((I,O)=>({id:O,name:I,bot:O>=i,alive:!0,left:!1,away:!1,place:0,hp:1,secs:0,sent:0,got:0,ghost:null,aim:-1,foes:0})),h=()=>performance.now()/1e3,d=null,u=0,p=performance.now(),v=0,x=-1,f=-1,m=0,_=!1,y=0,S=0,E=0,M=new wh({sea:n.sea,seed:n.seed,id:t,level:n.level},I=>X(I)),g={seat:M,F:c,me:t,host:l,net:!!s,get over(){return _},get alive(){return c.filter(I=>I.alive).length},get lock(){return x},get aim(){return f},get fairy(){return y},stat:{snaps:0,bytes:0,late:0}},b=M.g.end+.6,A=I=>I>=0&&I!==t&&c[I]?.alive&&!c[I].away,T=()=>{if(A(x))return x;if(A(M.last)&&M.g.t-M.lastT<25)return M.last;let I=-1,O=-1;for(let tt of c)if(A(tt.id)){let w=tt.hp+(tt.id===f?.04:0)+(tt.id-t+a)%a*-.001;w>O&&(O=w,I=tt.id)}return I};g.target=I=>(x=x===I?-1:A(I)?I:x,f=T(),x);let D=[],F=c.map(()=>[]),U=I=>{let O=h();return F[I]=F[I].filter(tt=>O-tt<10),F[I].length},W=I=>{let O=c.filter(w=>w.alive&&!w.away&&w.id!==I);if(!O.length)return-1;let tt=Math.random();return tt<.28&&c[D[I]]?.alive&&!c[D[I]].away&&U(D[I])<2?D[I]:tt<.5?O.map(w=>[w.hp+.08*Math.random()-.15*U(w.id),w.id]).sort((w,V)=>V[0]-w[0])[0][1]:O.map(w=>[Math.random()/(1+1.5*U(w.id)),w.id]).sort((w,V)=>V[0]-w[0])[0][1]};function X(I){_&&I.k!=="e"||I.k==="a"&&!(I.t>=0&&c[I.t].alive&&!c[I.t].away)&&(I.back||(I.t=I.f===t?T():W(I.f),I.t<0))||(l?Z(I,-1):(s.word(n.id,I),I.k!=="o"&&j(I)))}function Z(I,O){if(I.k==="o"){if(!c[I.p]?.alive||_)return;I={...I,place:g.alive},O=-1}s&&s.word(n.id,I,O),j(I)}function j(I){if(I.k==="a"){let O=c[I.f],tt=c[I.t];if(!O||!tt||!wi[I.w])return;if(I.w!=="loot"&&I.w!=="gift"&&(O.sent++,tt.got++,D[I.t]=I.f,F[I.t].push(h())),r("fly",I),I.t===t){if(M.dead)return;let w=M.hit(I);w>=0&&I.w!=="loot"&&I.w!=="gift"&&(r("warn",{m:I,s:w/Bn}),X({k:"h",f:t,t:I.f,id:I.id,w:I.w,s:Math.round(w/Bn*10)/10}))}else d&&tt.bot&&(d.postMessage({k:"a",m:I}),Math.random()<.13&&setTimeout(()=>{!_&&tt.alive&&X({k:"e",p:tt.id,i:[1,2,3,4][Math.floor(Math.random()*4)]})},900+1500*Math.random()))}else if(I.k==="h")I.t===t&&r("eta",I);else if(I.k==="e")r("emoji",I);else if(I.k==="w"){let O=c[I.p];O&&O.id!==t&&O.away!==!!I.v&&(O.away=!!I.v,f=T(),O.alive&&r("away",O))}else if(I.k==="o"){let O=c[I.p];if(!O||!O.alive)return;O.alive=!1,O.place=I.place,O.secs=I.s,O.hp=0,O.left=!!I.left,I.p===t&&(y=0),f=T(),r("out",O),l&&g.alive<=1&&(S=h()+(a>2?.8:1.2))}else I.k==="end"&&(I.S?.forEach?.(([O,tt],w)=>{c[w]&&(c[w].sent=O,c[w].got=tt)}),R(I.L))}function J(){c[t].alive&&(c[t].hp=M.g.hp);let O={k:"end",L:c.filter(tt=>tt.alive).sort((tt,w)=>w.hp-tt.hp).map((tt,w)=>[tt.id,w+1,Math.round(tt.hp*100)]),S:c.map(tt=>[tt.sent,tt.got])};s&&s.word(n.id,O),R(O.L)}function R(I){if(_)return;for(let[tt,w,V]of I){let z=c[tt];z&&(z.place=w,z.hp=V/100,z.secs=Math.round(M.g.t))}_=!0;let O=c.find(tt=>tt.place===1)??c[t];g.winner=O.id,M.dead||M.g.stop(O.id===t),d?.postMessage({k:"win",p:O.id}),r("end",O)}g.word=(I,O)=>{if(!(!I||typeof I!="object")){if(!l)return j(I);(I.k==="a"?I.f!==O||!c[O].alive&&I.w!=="fairy"&&I.w!=="gift":I.k==="h"?I.f!==O:(I.p??-1)!==O)||I.k==="a"&&(!wi[I.w]||!(I.v<60))||I.k==="a"&&!c[I.t]?.alive||Z(I,O)}},g.places=(I,O)=>{if(!I.length)return;let tt=new Uint8Array(I.buffer,I.byteOffset,I.byteLength),w=tt[0];l&&w!==O||(l&&s&&s.cast(n.id,V=>V===w?null:I),N(tt))};let N=I=>{let O=c[I[0]];!O||O.id===t||!O.ghost||(g.stat.snaps++,g.stat.bytes+=I.length,O.ghost.take(I,h())&&(O.alive&&!_&&(O.hp=O.ghost.g.hp),O.aim=O.ghost.aim))};if(g.left=I=>{l&&c[I]?.alive&&!_&&Z({k:"o",p:I,s:Math.round(M.g.t),left:1},-1)},g.away=(I,O)=>{let tt={k:"w",p:I,v:O?1:0};l?Z(tt,-1):j(tt)},g.lost=()=>{if(_)return;g.cut=!0;let I=c.filter(O=>O.alive).sort((O,tt)=>tt.hp-O.hp||(tt.id===t)-(O.id===t));R(I.map((O,tt)=>[O.id,tt+1,Math.round(O.hp*100)]))},g.emoji=I=>X({k:"e",p:t,i:I}),g.magic=(I,O)=>y<1||_||!A(O)?!1:(y=0,M.send(I,O),!0),g.hold=I=>{if(s||!!E==!!I)return;let O=performance.now();I?E=O:(n.shift?.(O-E),p=O,E=0),d?.postMessage({k:"hold",v:I?1:0})},g.steps=I=>{let O=M.g,tt=Math.min(1.5,Math.max(0,(I-p)/1e3)),w=n.time(I);if(p=I,M.dead&&!_&&(y=Math.min(1,y+tt/yM)),w<0)return u=0,0;let V=w*es-u;Math.abs(V)>45&&Math.abs(V)<260&&(u+=V*Math.min(1,tt)),u+=tt*es;let z=Math.floor(u-O.n);return z>90?(u=O.n+90,90):Math.max(0,z)},g.read=I=>{let O=M.read(I);for(let tt of I)tt.k==="over"&&tt.won&&l&&!_&&(S=h());return O},g.pump=()=>{if(E)return;let I=h();if(!_&&c[t].alive&&(c[t].hp=M.g.hp),I>m){m=I+.4,f=T();for(let V of c)V.foes=0;for(let V of c)V.alive&&A(V.aim)&&c[V.aim].foes++}l&&!S&&!_&&n.time()*Bn>b&&(S=I),S&&I>=S&&!_&&J();let O=c.findIndex(V=>V.id!==t&&!V.ghost);if(O>=0&&I>(g.made??0)&&(g.made=I+.12,c[O].ghost=new Eh(n.sea,n.seed,n.level,O)),!s||I<v||M.g.n===0||(v=Math.max(I,v+o),M.dead&&M.g.t>M.g.fell+9))return;let tt=Om(M.g,{aim:f,combo:M.combo}),w=new Float32Array(tt.buffer);l?s.cast(n.id,()=>w):s.places(n.id,w)},g.stop=()=>{_=!0,d?.postMessage({k:"stop"}),d?.terminate(),d=null},l&&i<a){d=new Worker(new URL("./castle/bots.js?v=8",location.href)),d.onmessage=({data:O})=>{if(O.k==="s"){if(N(O.b),s){let tt=new Float32Array(O.b.buffer);s.cast(n.id,()=>tt)}}else O.k==="m"&&(O.m.k==="a"||O.m.k==="h"||O.m.k==="o")&&X(O.m)},d.onerror=O=>{console.warn("bots",O.message)};let I=n.skills??[.34,.44,.28,.48,.38,.42,.32];d.postMessage({k:"start",sea:new URL(`./castle/sea.wasm${ys}`,location.href).href,seats:c.filter(O=>O.bot).map((O,tt)=>({id:O.id,skill:Math.min(.9,I[tt%7]+.07*(n.level-1))})),seed:n.seed,dice:Math.random()*1e9|0,level:n.level,gap:o,in:-n.time()})}return f=T(),g}var Rs=n=>document.querySelector(n),_M=(n,t,e)=>n<t?t:n>e?e:n,nd=n=>n*n*(3-2*n),vr=(n,t)=>{n.textContent!==t&&(n.textContent=t)},ii=Math.random,id=5,MM=new Set(["surf","trio","gang","king","rain","ink","thief"]),Th=["\u{1F44F}","\u{1F606}","\u{1F631}","\u{1F62D}","\u{1F624}","\u2764\uFE0F"],bM='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.500"/><path d="M12 1.500v6M12 16.500v6M1.500 12h6M16.500 12h6"/></svg>',xi=(n,t,e)=>{let i=n.charCodeAt(n.length-1)-44032,s=i>=0&&i<11172?i%28:/[013678lmnr]$/i.test(n)?1:0;return n+(s&&!(t==="\uC73C\uB85C"&&s===8)?t:e)};function Hm(n){let t=Rs("#foes"),e=Rs("#warn"),i=Rs("#fly"),s=Rs("#ink"),r=s.getContext("2d"),a={on:!1,get peek(){return m}},l=null,o=[],c=1,h=1,d=!0,u=136,p=90,v=160,x=240,f=160,m=null,_=0,y=0,S=[],E=0,M=2,g=0,b=[],A=0,T=0;a.open=R=>{l=R,a.on=!0,o=[],S=[],m=null,b=[],E=0,t.textContent=e.textContent=i.textContent="",r.clearRect(0,0,s.width,s.height),s.style.opacity=0;let N=R.F.length;for(let I=1;I<N;I++){let O=R.F[(R.me+I)%N],tt=document.createElement("button");tt.className="foe",tt.style.setProperty("--c",n.css[O.id]),tt.innerHTML=`<span class="tt"></span><em class="aim">${bM}</em><span class="nm"></span><b></b><i><u></u></i><strong></strong><div class="bl">${n.icon(37).repeat(3)}</div>`,vr(tt.children[2],O.name),tt.setAttribute("aria-label",`${O.name} \uB178\uB9AC\uAE30`),tt.onclick=()=>W(O),t.append(tt),o.push({f:O,e:tt,g:0,x:0,y:0,w:1,h:1,due:.2*I,last:0,hp:1,flash:0,shown:-1,face:0})}a.size()},a.close=()=>{a.on=!1,l=null,o=[],S=[],m=null,t.textContent=e.textContent=i.textContent="",s.style.opacity=0,E=0,Rs("#duo").hidden=!0},a.size=()=>{({W:c,H:h}=n.page()),s.width=Math.ceil(c/M),s.height=Math.ceil(h/M),D()};function D(){let R=o.length;if(!R)return;d=c<h;let N=Math.max(0,Rs("#back").getBoundingClientRect().top-12),I,O;if(d){let tt=N+(c<375?88:96),w=c-66-11,V=R>4?2:1,z=Math.ceil(R/V);I=Math.floor(Math.min([0,96,90,84,72][z],(w-8*(z-1))/z)),O=Math.round(I*(V>1?.52:.64)),o.forEach((H,L)=>{let k=Math.floor(L/z),$=Math.min(z,R-k*z);H.X=c-11-I-($-1-L%z)*(I+8),H.Y=tt+k*(O+9),H.w0=I,H.h0=O}),v=tt+V*(O+9)+2,u=Math.min(136,w*.45)}else{let tt=c-212,w=tt-232,V=R>4?2:1,z=Math.ceil(R/V);I=Math.floor(Math.min(h<460?84:112,w/z-8)),O=Math.round(I*(V>1?.52:.64)),v=N+106,u=Math.min(h<460?130:190,w*.6),o.forEach((H,L)=>{let k=Math.floor(L/z),$=Math.min(z,R-k*z);H.X=tt-($-L%z)*(I+8),H.Y=N+11+k*(O+9),H.w0=I,H.h0=O})}p=Math.round(u*.66),x=Math.max(64,Math.round(u*Math.min(devicePixelRatio,2)*.9/8)*8),f=Math.round(x*.66/8)*8,e.style.top=v+"px"}let F=R=>o.find(N=>N.f.id===R),U=R=>{let N=F(R);return N?[N.x+N.w/2,N.y+N.h/2]:n.castle()};function W(R){if(!l)return;if(n.sound.start(),l.seat.dead||l.over){(R.alive||l.over)&&(n.sound.tap(),n.watch(R.id));return}if(!R.alive)return;n.sound.tap(),n.buzz(10);let N=l.target(R.id);m={i:R.id,t:2.6,w:""},n.say(N===R.id?`\uC774\uC81C ${R.name}\uB9CC \uB178\uB824\uC694
\uB2E4\uC2DC \uB204\uB974\uBA74 \uC790\uB3D9\uC73C\uB85C \uACE8\uB77C\uC694`:"\uC0C1\uB300\uB97C \uC790\uB3D9\uC73C\uB85C \uACE8\uB77C\uC694",1.5),an.set("cs-aim",1)}a.fly=R=>{if(document.hidden)return;let N=R.f===l.me,I=R.t===l.me,O=N||I,tt=N?[n.castle()[0],d?h*.31:h*.24]:U(R.f),w=I?[c-34,v+16]:U(R.t),V=document.createElement("div");V.className="fl",V.innerHTML=n.icon(wi[R.w].i);let z=O?42:24;V.style.width=z+"px",i.append(V);let H=w[0]-tt[0],L=w[1]-tt[1],k=-Math.min(110,40+Math.hypot(H,L)*.22),$=[];for(let ot=0;ot<=8;ot++){let xt=ot/8;$.push({transform:`translate(${(tt[0]+H*xt-z/2).toFixed(1)}px,${(tt[1]+L*xt+k*4*xt*(1-xt)-z/2).toFixed(1)}px) rotate(${((N?1:-1)*40*(xt-.5)).toFixed(0)}deg) scale(${(.6+.6*Math.sin(xt*Math.PI)+(I?.3*xt:0)).toFixed(2)})`,opacity:xt<.1?.2:xt>.95?.3:O?1:.6})}let Q=V.animate($,{duration:O?760:900,easing:"cubic-bezier(.4,.05,.55,1)"});Q.onfinish=()=>{V.remove();let ot=F(R.t);ot&&(ot.flash=1)},setTimeout(()=>V.remove(),1400)},a.warn=({m:R,s:N})=>{let I=R.w,O=document.createElement("div"),tt=I==="rain"?9/Bn:I==="ink"?id:I==="thief"?7.5/Bn:I==="gang"||I==="king"?3.5/Bn:N;O.className="wc",O.style.setProperty("--c",n.css[R.f]),O.innerHTML=`${n.icon(wi[I].i)}<span><b></b><small></small></span><u></u>`,vr(O.querySelector("b"),l.F[R.f].name),(I==="thief"||I==="ink")&&O.classList.add("no"),vr(O.querySelector("small"),I==="thief"?"\uB3C4\uB451 \uAC08\uB9E4\uAE30!":R.back&&I!=="loot"?`\uB418\uB3CC\uC544\uC628 ${wi[I].n}`:wi[I].n+(R.n>1&&I!=="trio"?` ${R.n}\uAC1C`:""));let w=performance.now();for(w>y?y=w+2600:O.classList.add("sm"),e.prepend(O),S.unshift({e:O,t:tt,w:I,m:R,n:"",wide:1.5});S.length>3;)S.pop().e.remove();I==="ink"&&J()},a.eta=R=>{if(!(R.w==="loot"||R.w==="gift")){if(R.w==="ink"){let N=F(R.f);N&&(N.ink=id+.3)}MM.has(R.w)&&(R.w==="gang"||R.w==="king"?b.push({i:R.f,t:R.s+1,d:2.6,w:R.w}):R.w==="rain"?b.push({i:R.f,t:.4,d:2,w:R.w}):R.w==="thief"?b.push({i:R.f,t:1.4,d:2.6,w:R.w}):R.w==="ink"?b.push({i:R.f,t:.3,d:1.5,w:R.w}):b.push({i:R.f,t:Math.max(0,R.s-.4),d:2.8,w:R.w}))}},a.emoji=R=>{let N=F(R.p),[I,O]=N?[N.x+N.w*.36,N.y+N.h*.42]:n.face(R.p);X(I,O,Th[R.i]??Th[0],!!N)};let X=a.face=(R,N,I,O)=>{let tt=document.createElement("div");tt.className="fc",tt.textContent=I,tt.style.left=R+"px",tt.style.top=N+"px",O||(tt.style.fontSize="34px"),i.append(tt),setTimeout(()=>tt.remove(),2100)};a.calm=()=>{E=Math.min(E,.7),b=[],m=null;for(let R of S)R.t=0},a.lost=R=>{let N=F(R.id);N&&(N.flash=1,m={i:R.id,t:3.4,w:"\uBB34\uB108\uC84C\uC5B4\uC694"}),b=b.filter(I=>I.i!==R.id)};let Z=(R,N,I)=>{r.beginPath(),r.arc(R,N,I,0,6.3),r.fill()},j=(R,N,I)=>{Z(R,N,I*.8);let O=9+(ii()*3|0),tt=ii()*6;for(let w=0;w<O;w++){let V=tt+w/O*6.283+.3*ii(),z=I*(.2+.17*ii()),H=I*(.7+.2*ii());if(Z(R+Math.cos(V)*H,N+Math.sin(V)*H,z),w%2)continue;let L=I*(1.15+.55*ii()),k=I*(.05+.04*ii()),$=Math.cos(V),Q=Math.sin(V);r.beginPath(),r.moveTo(R+$*H-Q*z*.8,N+Q*H+$*z*.8),r.quadraticCurveTo(R+$*I*1.05,N+Q*I*1.05,R+$*L-Q*k*.6,N+Q*L+$*k*.6),r.lineTo(R+$*L+Q*k*.6,N+Q*L-$*k*.6),r.quadraticCurveTo(R+$*I*1.05,N+Q*I*1.05,R+$*H+Q*z*.8,N+Q*H-$*z*.8),r.fill(),Z(R+$*L,N+Q*L,k*1.7)}for(let w=0;w<8;w++){let V=ii()*6.283,z=I*(1.2+.7*ii());Z(R+Math.cos(V)*z,N+Math.sin(V)*z,I*(.03+.07*ii()))}for(let w=0;w<3;w++){let V=R+(w-1+.5*(ii()-.5))*I*.5,z=I*(.9+.8*ii()),H=I*(.045+.03*ii());r.beginPath(),r.moveTo(V-H*3.2,N+I*.55),r.quadraticCurveTo(V-H,N+I*.85,V-H,N+z),r.lineTo(V+H,N+z),r.quadraticCurveTo(V+H,N+I*.85,V+H*3.2,N+I*.55),r.fill(),Z(V,N+z,H*1.6)}};function J(){E=id+.4;let R=d?h-250:h-30,N=90;r.setTransform(1,0,0,1,0,0),r.globalCompositeOperation="source-over",r.clearRect(0,0,s.width,s.height),r.scale(1/M,1/M),r.fillStyle="#17102e";let I=[[.24,.34],[.74,.42],[.42,.72],[.8,.84]],O=Math.min(c,R-N);for(let[tt,w]of I){let V=c*(tt+(ii()-.5)*.1),z=N+(R-N)*(w+(ii()-.5)*.1),H=O*(.09+.026*ii());j(V,z,H),r.save(),r.globalCompositeOperation="source-atop";let L=r.createRadialGradient(V-H*.3,z-H*.35,H*.05,V,z,H*1.1);L.addColorStop(0,"rgba(150,130,255,.55)"),L.addColorStop(.22,"rgba(80,62,170,.30)"),L.addColorStop(.7,"rgba(20,14,46,0)"),r.fillStyle=L,r.fillRect(V-H*1.5,z-H*1.5,H*3,H*3),r.fillStyle="rgba(255,255,255,.78)",r.beginPath(),r.ellipse(V-H*.36,z-H*.4,H*.17,H*.08,-.7,0,6.3),r.fill(),r.restore(),r.fillStyle="#17102e"}s.classList.remove("go"),s.offsetWidth,s.classList.add("go"),s.style.opacity=.86}return a.wipe=(R,N,I=R,O=N)=>{E<=0||(r.save(),r.globalCompositeOperation="destination-out",r.lineCap="round",r.lineWidth=58,r.beginPath(),r.moveTo(I,O),r.lineTo(R,N+.1),r.stroke(),r.restore())},Object.defineProperty(a,"inked",{get:()=>E>0}),a.frame=R=>{if(!a.on)return[];let N=l.seat,I=N.g,O=N.dead,tt=[];E>0&&(E-=R,E<1.6&&(s.style.opacity=Math.max(0,E/1.6*.86).toFixed(2)));for(let z=b.length;z--;){let H=b[z];H.t-=R,H.t<=0&&(b.splice(z,1),l.F[H.i].alive&&!O&&_<=0&&(m={i:H.i,t:H.d,w:`${wi[H.w].n} \uB3C4\uCC29!`,hp:l.F[H.i].hp}))}if(_-=R,m&&(m.t-=R)<=0){let z=l.F[m.i],H=Math.round(((m.hp??z.hp)-z.hp)*100),L=F(m.i);if(H>0&&L&&z.alive){let k=document.createElement("b");k.className="pop dmg",k.textContent=`\u2212${H}%`,k.style.left=L.x+L.w-40+"px",k.style.top=L.y+L.h/2+"px",i.append(k),setTimeout(()=>k.remove(),1e3)}m=null,_=2.5}let w=o.reduce((z,H)=>H.g>(z?.g??.02)?H:z,null);for(let z of o){let H=z.f,L=m?.i===H.id&&!O?1:0;z.g+=(L-z.g)*Math.min(1,R*9),Math.abs(L-z.g)<.004&&(z.g=L);let k=nd(z.g),$=z.w0+(u-z.w0)*k,Q=z.h0+(p-z.h0)*k;z.w=$,z.h=Q,z.x=_M(z.X+(z.w0-$)/2,d?63:226,(d?c-11:c-212)-$),z.y=z.Y+(o[0].Y-z.Y)*k,z.flash=Math.max(0,z.flash-R*2.2);let ot=z.e.style;H.alive&&H.hp<(z.seen??1)-.012?(z.flash=Math.max(z.flash,.8),z.seen=H.hp):H.hp>(z.seen??1)&&(z.seen=H.hp),z.hp+=(H.hp-z.hp)*Math.min(1,R*5);let wt=`${z.x.toFixed(1)},${z.y.toFixed(1)},${$.toFixed(1)}`;wt!==z.key&&(z.key=wt,ot.transform=`translate(${z.x.toFixed(1)}px,${z.y.toFixed(1)}px)`,ot.width=$.toFixed(1)+"px",ot.height=Q.toFixed(1)+"px",ot.zIndex=z===w?3:1);let At=w&&z!==w&&z.x<w.x+w.w&&z.x+z.w>w.x&&z.y<w.y+w.h+6&&z.y+z.h>w.y?1-nd(w.g):1;At!==z.cov&&(z.cov=At,ot.opacity=At.toFixed(2));let Vt="foe"+(!H.alive||H.away?" out":"")+(H.alive&&!l.over&&!O&&l.aim===H.id?l.lock===H.id?" lock":" next":"")+(H.alive&&!O&&H.aim===l.me?" at":"")+(z.flash>.02?" hit":"")+(k>.5?" big":"")+($<100?$<82?" tiny mini":" tiny":"")+((z.ink=Math.max(0,(z.ink??0)-R))>0&&z.ink<7&&H.alive?" inky":"")+(O&&n.watched()===H.id?" see":"");Vt!==z.cn&&(z.e.className=z.cn=Vt);let Ft=Math.round(z.hp*100);Ft!==z.v&&(z.v=Ft,vr(z.e.children[3],H.alive?z.w0<100?String(Ft):Ft+"%":""),z.e.children[4].firstChild.style.transform=`scaleX(${z.hp.toFixed(3)})`,z.e.children[4].className=Ft<40?"bad":Ft<65?"mid":""),vr(z.e.children[0],k>.5&&m?.w?m.w:""),vr(z.e.children[5],H.alive?H.away?"\uC790\uB9AC \uBE44\uC6C0":"":H.left?"\uB098\uAC14\uC5B4\uC694":`${H.place}\uB4F1`),tt.push({i:H.id,x:z.x,y:z.y,w:$,h:Q,r:10+4*k,a:H.ghost?.heard>=0&&z.shot?At:0,grey:H.alive&&!H.away||l.over&&H.place===1?0:.85})}tt.sort((z,H)=>z.w-H.w);for(let z=S.length;z--;){let H=S[z];if(H.t-=R,H.wide>0&&(H.wide-=R)<=0&&H.e.classList.add("sm"),H.w==="thief"&&!(I.thief&&I.thief.st<2)&&H.t<7.5/Bn-1&&(H.t=0),H.t<=-.3||O){H.e.remove(),S.splice(z,1);continue}let L=String(Math.max(0,Math.ceil(H.t)));L!==H.n&&(H.n=L,vr(H.e.lastChild,L),H.e.classList.toggle("soon",H.t<3.2))}let V=Rs("#duo");if(V.hidden=O||l.over,!V.hidden){vr(Rs("#cmb"),N.combo>0?`\uC5F0\uC18D \uBC29\uC5B4 ${N.combo}`:""),Rs("#cmb").hidden=N.combo<1;let z=N.basket;z!==a.bk&&(a.bk=z,Rs("#bsk").innerHTML=n.icon(23)+Array.from({length:Sh},(H,L)=>`<i class="${L<z?"on":""}"></i>`).join(""))}return T-=R,tt},a.shoot=(R,N,I)=>{if(!a.on)return;let O=null,tt=0;for(let L of o){let k=L.f,$=k.ghost;if(!$||$.heard<0||l.seat.dead&&n.watched()===k.id||!k.alive&&R-(L.end??=R)>9&&L.shot)continue;let Q=L.g>.3?I?.2:.1:(I?.36:.2)*Math.max(1,o.length),ot=(R-L.last)/Q;ot>1&&ot>tt&&(tt=ot,O=L)}if(!O)return;let w=O.f.ghost,V=Math.min(.5,R-O.last),z=O.g>.3;O.last=R,w.pose(R,V,z);let H=1-.5*nd(O.g);n.S.mini(w.g,O.f.id,x,f,{day:n.day(),dt:V,hands:O.f.alive?[w.hand]:[],hide:n.hide},{p:[0,3.05+.5*(1-H),-6.2-1.2*(1-H)],t:[0,.44,.5-.4*(1-H)],fov:33+5*(1-H)}),O.shot=!0,g++},a.tell=(R,N=1.7)=>{let I=performance.now();if(I>=A)A=I+N*800,n.say(R,N,!0);else{let O=A-I;if(O>2600)return;A+=N*800,setTimeout(()=>a.on&&n.say(R,N,!0),O)}},a}function Vm(n,t,e,i){let s=n.t;if(n.done||s<(t.next??=34+20*i()))return null;t.next=s+(5+9*i())*(1.6-e);let r=t.p,a=r.id,l=h=>r.shells>=Le[Gi[h]].c?[{k:"i",p:a,i:Gi[h],x:0,z:0,a:0}]:null;if(n.thief&&n.thief.st<2&&i()<.3+.5*e)return[{k:"h",p:a,i:1,x:0,z:0}];if(n.hp<.5&&i()<.55)return null;if(n.mirror<=0&&s-t.lastT<12&&i()<.18*e)return l("mirror");let o=i(),c=o<.3?"surf":o<.48?"trio":o<.66?"gang":o<.8?"rain":o<.9?"thief":"ink";return l(c)}function Gm(n,t,e){let i=document.createElement("canvas"),s=512,r=64;i.width=s,i.height=r*8;let a=i.getContext("2d");a.textAlign="center",a.textBaseline="middle";let l=new vo(i),o=new We(1,1),c=new xn;l.anisotropy=4,c.index=o.index,c.setAttribute("position",o.attributes.position),c.setAttribute("uv",o.attributes.uv);let h=new un(new Float32Array(32),4),d=new un(new Float32Array(32),4);for(let v=0;v<8;v++){let x=new Pe(t[v]);d.setXYZW(v,x.r,x.g,x.b,2)}c.setAttribute("p",h),c.setAttribute("c",d),c.instanceCount=8;let u=v=>{a.clearRect(0,0,s,r*8),a.fillStyle="#fff",a.font='800 37px system-ui,"Noto Sans KR",Arial,sans-serif';for(let x=0;x<8;x++){let f=String(v[x]??"");a.fillText(f,s/2,x*r+33),d.setW(x,Math.min(7.6,Math.max(1.7,a.measureText(f).width/r+.7)))}d.needsUpdate=l.needsUpdate=!0};u(e);let p=new ie(c,new ge({uniforms:{map:{value:l},k:{value:.03}},transparent:!0,depthWrite:!1,toneMapped:!1,blendSrcAlpha:vn,blendDstAlpha:zn,blending:Xe,vertexShader:"attribute vec4 p,c; uniform float k; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ w=c.w; q=(uv-.5)*vec2(w,1.); u=vec2(.5+q.x/8.,1.-(float(gl_InstanceID)+.5-q.y)/8.); col=c.rgb; float h=step(5.,p.w); a=p.w-h*10.; vec4 m=viewMatrix*vec4(p.xyz,1.); m.xy+=position.xy*vec2(w,1.)*max(.34,-m.z*k)*(1.+.25*h); gl_Position=a>.01?projectionMatrix*m:vec4(2.,2.,2.,1.); }",fragmentShader:"uniform sampler2D map; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ vec2 d=abs(q)-vec2(w*.5-.44,0.); float r=length(max(d,0.))-.36, f=smoothstep(.03,0.,r), b=smoothstep(.03,0.,abs(r+.02)-.022), t=texture2D(map,u).a; gl_FragColor=vec4(mix(col*.45,vec3(.9),max(b*.8,t)),f*a*.90); }"}));return p.frustumCulled=!1,p.renderOrder=30,n.add(p),{mesh:p,names:u,set(v,x,f,m,_,y){h.setXYZW(v,x,f,m,_>.01&&y?_+10:_)},end(v){h.needsUpdate=!0,p.material.uniforms.k.value=v}}}function Wm(){let n=null,t,e={},i=!0,s=0,r=0,a=0,l=(x,f)=>{let m=n.createBuffer(1,n.sampleRate*x,n.sampleRate);return f(m.getChannelData(0)),m},o=(x,f,m,_,y=0)=>{let S=n.createBufferSource();S.buffer=x,S.loop=!0;let E=n.createBiquadFilter();E.type=f,E.frequency.value=m,E.Q.value=_;let M=n.createGain(),g=n.createStereoPanner?.();return M.gain.value=0,S.connect(E).connect(M),g?(g.pan.value=y,M.connect(g).connect(t)):M.connect(t),S.start(0,Math.random()*2),{l:E,g:M,p:g}},c=(x,f,m=.08)=>x.setTargetAtTime(f,n.currentTime,m),h=Math.random;function d(){if(n){n.state!=="running"&&n.resume();return}let x=window.AudioContext||window.webkitAudioContext;if(!x)return;try{n=new x}catch{return}t=n.createGain(),t.gain.value=i?.8:0;let f=n.createDynamicsCompressor();f.threshold.value=-15,f.ratio.value=4;let m=n.createBiquadFilter();m.type="highpass",m.frequency.value=45,t.connect(m).connect(f).connect(n.destination),e.white=l(3,_=>{for(let y=0;y<_.length;y++)_[y]=h()*2-1}),e.pink=l(5,_=>{let y=0,S=0,E=0,M=0;for(let b=0;b<_.length;b++){let A=h()*2-1;y=.997*y+A*.03,S=.963*S+A*.093,E=.57*E+A*.3,_[b]=y+S+E+A*.12,M+=_[b]*_[b]}M=.28/Math.sqrt(M/_.length);let g=5e3;for(let b=0;b<_.length;b++)_[b]*=M;for(let b=0;b<g;b++)_[b]=_[b]*b/g+_[_.length-g+b]*(1-b/g)}),e.brown=l(4,_=>{let y=0;for(let M=0;M<_.length;M++)y=(y+(h()*2-1)*.06)*.996,_[M]=y;let S=0;for(let M of _)S+=M*M;S=.25/Math.sqrt(S/_.length);for(let M=0;M<_.length;M++)_[M]*=S;let E=4e3;for(let M=0;M<E;M++)_[M]=_[M]*M/E+_[_.length-E+M]*(1-M/E)}),e.retreat=o(e.pink,"bandpass",1750,.65,-.55),e.skim=o(e.white,"bandpass",2600,.45,.58),e.far=o(e.pink,"lowpass",520,.3),e.wash=o(e.pink,"bandpass",900,.4,.2),e.hiss=o(e.white,"bandpass",4200,.5,-.2),e.deep=o(e.brown,"lowpass",140,.6),e.dig=o(e.white,"bandpass",1500,.8),e.rain=o(e.white,"bandpass",3e3,.35),e.drum=o(e.pink,"lowpass",900,.4),e.wind=o(e.pink,"bandpass",520,1.1),e.howl=o(e.pink,"bandpass",1150,7),e.quake=o(e.brown,"lowpass",95,.7)}let u=(x,{t:f=0,len:m=.4,f0:_=800,f1:y=300,q:S=1,g:E=.5,pan:M=0,type:g="bandpass",att:b=.02})=>{if(!n)return;let A=n.currentTime+f,T=n.createBufferSource(),D=n.createBiquadFilter(),F=n.createGain(),U=n.createStereoPanner?.();T.buffer=x,D.type=g,D.Q.value=S,D.frequency.setValueAtTime(_,A),D.frequency.exponentialRampToValueAtTime(y,A+m),F.gain.setValueAtTime(1e-4,A),F.gain.exponentialRampToValueAtTime(Math.max(2e-4,E),A+b),F.gain.exponentialRampToValueAtTime(1e-4,A+m),T.connect(D).connect(F),U?(U.pan.value=M,F.connect(U).connect(t)):F.connect(t),T.start(A,h()*1.4,m+.05)},p=(x,{t:f=0,len:m=.3,g:_=.2,f1:y=x,type:S="sine",att:E=.005})=>{if(!n)return;x=Math.min(x,17e3),y=Math.min(y,17e3);let M=n.currentTime+f,g=n.createOscillator(),b=n.createGain();g.type=S,g.frequency.setValueAtTime(x,M),g.frequency.exponentialRampToValueAtTime(y,M+m),b.gain.setValueAtTime(1e-4,M),b.gain.exponentialRampToValueAtTime(Math.max(2e-4,_),M+E),b.gain.exponentialRampToValueAtTime(1e-4,M+m),g.connect(b).connect(t),g.start(M),g.stop(M+m+.05)},v=(x,f=0,m=.2,_=.5)=>{p(x,{t:f,len:_,g:m,type:"sine",att:.003}),p(x*3.93,{t:f,len:_*.28,g:m*.28,att:.002}),p(x*9.2,{t:f,len:_*.1,g:m*.08,att:.001})};return{start:d,get on(){return i},toggle(){return i=!i,n&&c(t.gain,i?.8:0,.05),i},quiet(){if(n)for(let x of["far","wash","hiss","deep","dig","rain","drum","wind","howl","quake","retreat","skim"])c(e[x].g.gain,0,.4)},storm(x,f,m){if(!n||!e.blows&&x<=0&&m<=0)return;e.blows=x>0||m>0;let _=n.currentTime,y=.72+.28*Math.sin(_*1.7)*Math.sin(_*.63+1);c(e.wind.g.gain,1.25*x*y,.25),c(e.wind.l.frequency,380+420*x*y,.3),c(e.howl.g.gain,.85*x*x*y,.3),c(e.howl.l.frequency,760+520*y+160*Math.sin(_*.9),.4),e.wind.p&&(c(e.wind.p.pan,f*.6,.3),c(e.howl.p.pan,f*.8,.3)),c(e.quake.g.gain,2.6*m,.06),c(e.quake.l.frequency,70+70*m,.1)},horn(){for(let x of[0,.95])for(let[f,m]of[[174,.3],[349,.15],[523,.09],[698,.045]])p(f*.94,{t:x,len:.16,g:m*.6,f1:f,type:"triangle",att:.07}),p(f,{t:x+.1,len:.86,g:m,f1:f*1.012,type:"triangle",att:.08});u(e.pink,{len:1.8,f0:420,f1:520,q:1.4,g:.3,att:.2})},thunder(x,f=1){u(e.white,{len:.16,f0:5200,f1:1100,q:.5,g:1.6*f,att:.001,pan:x});for(let m=0;m<6;m++)u(e.white,{t:.03+.05*m*h(),len:.07,f0:3e3+2e3*h(),f1:900,q:.8,g:.8*f,att:.001,pan:x});u(e.brown,{t:.02,len:2.6,f0:420,f1:42,q:.5,g:4.2*f,type:"lowpass",att:.01,pan:x}),u(e.brown,{t:.7,len:2.2,f0:160,f1:40,q:.5,g:2*f,type:"lowpass",att:.3,pan:-x})},jolt(x=1){u(e.brown,{len:1.4,f0:170,f1:34,q:.6,g:4*x,type:"lowpass",att:.02});for(let f=0;f<12;f++)u(e.white,{t:.05+1*h(),len:.06+.08*h(),f0:500+1300*h(),f1:260,q:1.2,g:.32*x,pan:h()*1.6-.8,att:.004})},boom(x,f=1){u(e.brown,{len:1.1,f0:380,f1:40,q:.5,g:4*f,type:"lowpass",att:.003,pan:x}),u(e.white,{len:.22,f0:1700,f1:300,q:.6,g:.9*f,att:.002,pan:x});for(let m=0;m<9;m++)u(e.white,{t:.08+.5*h(),len:.05,f0:900+1300*h(),f1:400,q:1.2,g:.26*f,att:.003,pan:x})},fizz(x,f){u(e.white,{len:f?1.1:.5,f0:6200,f1:2400,q:.8,g:.42,att:.02,pan:x}),u(e.pink,{len:.18,f0:700,f1:260,q:1,g:.9,att:.006,pan:x}),f&&(v(784,.05,.16,.4),v(1175,.12,.14,.5))},gust(x){u(e.pink,{len:.42,f0:420,f1:1500,q:1.1,g:1.7,att:.1,pan:x}),v(494,0,.1,.14)},spit(x){u(e.brown,{len:.9,f0:230,f1:60,q:.6,g:1.5,type:"lowpass",att:.02,pan:x}),u(e.white,{t:.1,len:2.6,f0:380,f1:1500,q:1,g:.14,att:1.6,pan:x})},level(){[523,659,784,1047,1319].forEach((x,f)=>{v(x,f*.065,.24,.9),p(x,{t:f*.065,len:.7,g:.055,type:"triangle",att:.02})}),u(e.white,{t:.1,len:.9,f0:2600,f1:7e3,q:.8,g:.12,att:.3})},cards(){for(let x=0;x<3;x++)u(e.white,{t:x*.09,len:.07,f0:2400,f1:5200,q:1.2,g:.3,att:.01}),v(330+80*x,.03+x*.09,.12,.1)},choice(x){[[659,784,988],[659,831,988,1319,1661],[440,523,622,880]][x].forEach((m,_)=>{v(m,_*.08,.26,1),p(m*2,{t:_*.08,len:.8,g:.05,att:.01})}),u(e.brown,{len:.2,f0:320,f1:90,q:.7,g:1.8,type:"lowpass",att:.004})},build(){for(let x=0;x<6;x++){let f=x*.3;u(e.brown,{t:f,len:.15,f0:400,f1:110,q:.7,g:1.9,type:"lowpass",att:.004}),u(e.white,{t:f+.05,len:.12,f0:1500,f1:700,q:.8,g:.24,att:.02}),v([392,440,494,587,659,784][x],f,.15,.3)}[784,988,1175].forEach((x,f)=>v(x,1.95+f*.08,.24,.9))},era(){[[262,330,392],[294,370,440],[330,415,494],[392,494,587,784]].forEach((x,f)=>x.forEach(m=>{p(m,{t:f*.26,len:f>2?2.2:.42,g:.11,type:"triangle",att:.02}),p(m*2,{t:f*.26,len:f>2?1.6:.3,g:.035,type:"sawtooth",att:.02}),v(m*2,f*.26,.12,.8)})),u(e.brown,{t:.78,len:.8,f0:200,f1:50,q:.6,g:2.6,type:"lowpass",att:.006})},earn(x){v(1175,0,.1,.35),v(1568,.06,.08,.4)},passed(){[523,659,784,1047,784,1047].forEach((x,f)=>{v(x,f*.1,.26,.9),p(x/2,{t:f*.1,len:.4,g:.05,type:"triangle"})})},sea(x,f,m,_){if(!n)return;let y=.8+.2*Math.sin(n.currentTime*.53)+.12*Math.sin(n.currentTime*1.3);c(e.far.g.gain,.3*y+.46*x,.15),c(e.far.l.frequency,900+900*x,.15),c(e.wash.g.gain,.085*y+.72*x+.5*f,.12),c(e.wash.l.frequency,780+900*f+300*x,.12),c(e.hiss.g.gain,.012+.14*f+.07*m+.04*x,.15),c(e.hiss.l.frequency,3400+2600*m,.2),c(e.deep.g.gain,.06+.8*x,.1);let S=Math.sin(n.currentTime*.79);c(e.retreat.g.gain,(.31+.07*S)*m+.045*f,.34),c(e.retreat.l.frequency,1080+830*m+160*S,.26),c(e.skim.g.gain,(.095-.025*S)*f+.056*m,.19),e.wash.p&&(c(e.wash.p.pan,_*.6,.2),c(e.retreat.p.pan,-.48+.28*_+.13*S,.28),c(e.skim.p.pan,.52+.26*_-.12*S,.19))},rain(x){!n||x<=0&&!e.wet||(e.wet=x>0,c(e.rain.g.gain,.15*x,.3),c(e.drum.g.gain,.42*x,.3))},work(x,f,m){if(n){if(a+=m,!f){c(e.dig.g.gain,0,.05);return}if(x>1)c(e.dig.g.gain,0,.03),a>.33&&(a=0,u(e.brown,{len:.12,f0:420,f1:120,q:.8,g:1.5,type:"lowpass",att:.003}),u(e.white,{len:.07,f0:1500,f1:700,q:.8,g:.75,att:.002}));else{let _=x?.62:.7,y=Math.max(0,Math.sin(n.currentTime%_/_*Math.PI));c(e.dig.g.gain,(x?.62:.42)*y*y*(.8+.4*h()),.02),c(e.dig.l.frequency,(x?1150:2300)+900*y,.03)}}},shell(x){let f=performance.now();s=f-r<1200?Math.min(7,s+1):0,r=f;let m=[659,740,831,988,1109,1319,1480,1661][s];v(m,0,.26,.6),v(m*1.5,.07,.2,.7),x>1&&v(m*2,.14,.16,.8)},block(x=0,f=0,m=1){let _=[392,440,494,587,659,784,880,988],y=_[Math.min(7,x%14<8?x%14:14-x%14)];u(e.brown,{len:.12,f0:380,f1:110,q:.8,g:1.5*m,type:"lowpass",att:.003,pan:f}),u(e.white,{len:.05,f0:1900,f1:900,q:.9,g:.4*m,att:.002,pan:f}),v(y,.01,.17*m,.3)},crumble(x){for(let f=0;f<5;f++)u(e.white,{t:f*.05*h(),len:.09,f0:900+900*h(),f1:350,q:1,g:.22,pan:x,att:.004})},stud(x){for(let f=0;f<3;f++){let m=f*.045+.02*h();v(1050+900*h(),m,.11,.06),u(e.white,{t:m,len:.03,f0:3200,f1:1500,q:1.6,g:.36,att:.001,pan:x})}u(e.brown,{t:.05,len:.08,f0:420,f1:150,q:.8,g:.9,type:"lowpass",att:.003,pan:x})},sun(){[523,659,784,988,1175,1568].forEach((x,f)=>{p(x,{t:f*.1,len:1.3-f*.12,g:.09,att:.1}),v(x*2,.05+f*.1,.07,.9)}),u(e.white,{len:1.5,f0:1800,f1:5200,q:.7,g:.16,att:.7})},hit(x){u(e.brown,{len:.09,f0:700,f1:180,q:.9,g:2.4,type:"lowpass",att:.002,pan:x}),u(e.white,{len:.035,f0:3200,f1:1600,q:2,g:.5,att:.001,pan:x}),v(523,0,.13,.12)},gem(x){[659,831,988,1319,1661].slice(0,x>5?5:4).forEach((f,m)=>{v(f,m*.075,.24,.9),p(f*2,{t:m*.075,len:.6,g:.05})})},place(x){let f=(m=1.4)=>u(e.brown,{len:.16,f0:300,f1:90,q:.7,g:m,type:"lowpass",att:.004});if(x==="stone"||x==="tetra")u(e.white,{len:.28,f0:500,f1:1400,q:.8,g:.14,att:.2}),u(e.brown,{t:.29,len:.42,f0:220,f1:50,q:.7,g:3,type:"lowpass",att:.003}),u(e.white,{t:.29,len:.16,f0:900,f1:300,q:.7,g:.45,att:.003});else if(x==="fence")[196,185,208,174,196].forEach((m,_)=>{v(m,.1+_*.15,.42,.22),u(e.white,{t:.1+_*.15,len:.05,f0:1500,f1:600,q:1,g:.3,att:.002})});else if(x==="tower"){u(e.white,{len:.3,f0:700,f1:1900,q:.8,g:.24,att:.1});for(let m of[.34,.5,.66])u(e.brown,{t:m,len:.14,f0:420,f1:110,q:.7,g:2.2,type:"lowpass",att:.003});u(e.white,{t:.78,len:.5,f0:1300,f1:2800,q:.7,g:.2,att:.16}),v(784,1,.18,.5)}else if(x==="coral")[523,622,784,932].forEach((m,_)=>p(m,{t:_*.06,len:.16,g:.16,f1:m*1.35,att:.01}));else if(x==="sponge")u(e.pink,{len:.3,f0:380,f1:900,q:1.6,g:2.3,att:.06}),u(e.pink,{t:.22,len:.2,f0:800,f1:340,q:1.6,g:1.9,att:.03});else if(x==="duck")p(720,{len:.12,g:.2,f1:1150,type:"triangle"}),p(1150,{t:.13,len:.16,g:.16,f1:640,type:"triangle"}),f();else if(x==="penguin"){for(let[m,_]of[[0,520],[.16,590]])p(_,{t:m,len:.13,g:.1,f1:_*.82,type:"sawtooth",att:.012}),p(_*1.5,{t:m,len:.11,g:.05,f1:_*1.2,type:"square",att:.012});f()}else if(x==="whale")p(210,{len:1.1,g:.3,f1:330,att:.18}),p(422,{t:.05,len:.9,g:.07,f1:655,att:.2}),p(330,{t:1,len:.9,g:.24,f1:180,att:.12}),u(e.white,{len:.5,f0:900,f1:400,q:.6,g:.4,att:.02});else if(x==="turtle")v(294,0,.3,.3),v(262,.14,.3,.35),f();else if(x==="squid")[300,380,330].forEach((m,_)=>p(m,{t:_*.09,len:.12,g:.2,f1:m*1.6,att:.02}));else if(x==="pit"){for(let m=0;m<6;m++)u(e.white,{t:m*.05,len:.07,f0:2200+900*h(),f1:900,q:1.2,g:.28,att:.004});f(1.8)}else if(x==="net")u(e.pink,{len:.34,f0:900,f1:300,q:.9,g:1.5,att:.1}),u(e.brown,{t:.3,len:.2,f0:380,f1:120,q:.7,g:2,type:"lowpass",att:.006});else if(x==="reed"){for(let m=0;m<7;m++)u(e.white,{t:m*.05,len:.09,f0:3200+1500*h(),f1:1800,q:1.4,g:.26,att:.012});v(659,.08,.16,.4),f(1)}else x==="lamp"?(v(1047,.05,.16,.9),v(1568,.16,.13,1.1),f(1)):(v(622,0,.24,.3),v(932,.08,.2,.6),f(1))},grow(x){(x>2?[523,659,784,1047,1319]:[523,659,784,1047]).forEach((m,_)=>{v(m,_*.07,.24,.7),p(m,{t:_*.07,len:.35,g:.06,type:"triangle"})}),u(e.white,{len:.5,f0:700,f1:3e3,q:1,g:.16,att:.2})},heal(){[523,659,784,1047].forEach((x,f)=>v(x,f*.07,.24,.8)),u(e.white,{len:.7,f0:900,f1:3e3,q:.9,g:.22,att:.2})},dome(){[440,554,659,880,1109].forEach((x,f)=>p(x,{t:f*.05,len:1.5-f*.1,g:.1,f1:x*1.02,att:.12})),p(180,{len:.7,g:.24,f1:520,att:.05})},burst(){u(e.white,{len:.1,f0:3400,f1:1600,q:.8,g:.6,att:.001}),p(1300,{len:.12,g:.12,f1:420});for(let x=0;x<6;x++)v(1200+900*h(),.06+.4*h(),.06,.3)},ebb(){u(e.pink,{len:3.2,f0:1500,f1:260,q:.6,g:1,att:.5}),[880,784,659,587,494].forEach((x,f)=>p(x,{t:.1+f*.16,len:.9,g:.08,att:.03}))},trap(x){for(let f=0;f<5;f++)u(e.white,{t:f*.03,len:.06,f0:2400,f1:900,q:1.2,g:.32,att:.003,pan:x});p(520,{len:.3,g:.16,f1:130,type:"triangle"}),u(e.brown,{t:.26,len:.16,f0:260,f1:80,q:.7,g:1.9,type:"lowpass",att:.003,pan:x})},squirt(x){u(e.white,{len:.24,f0:1500,f1:3800,q:1.4,g:.95,att:.02,pan:x}),u(e.white,{t:.26,len:.14,f0:2600,f1:900,q:.8,g:.75,att:.004,pan:x}),p(420,{len:.1,g:.1,f1:900})},grab(x){p(240,{len:.16,g:.24,f1:560,att:.02}),u(e.pink,{len:.16,f0:500,f1:1100,q:2,g:.7,att:.02,pan:x})},throw_(x){u(e.white,{len:.34,f0:600,f1:2400,q:1.2,g:.66,att:.12,pan:x}),p(560,{len:.3,g:.14,f1:1200,type:"triangle"}),u(e.white,{t:.55,len:.3,f0:1500,f1:500,q:.6,g:.4,att:.01,pan:x})},pearl(){v(1319,0,.13,.7),v(1976,.07,.1,.8)},breath(x){u(e.white,{len:.55,f0:2600,f1:5200,q:.8,g:.66,att:.2,pan:x})},ice(x){for(let f=0;f<9;f++)v(1568+1400*h(),f*.035,.09,.5);u(e.white,{len:.22,f0:5200,f1:2600,q:1.5,g:.34,att:.003,pan:x})},crack(x){for(let f=0;f<7;f++)u(e.white,{t:.25*h(),len:.04,f0:3600+1500*h(),f1:2e3,q:2.5,g:.42,att:.001,pan:x});v(1245,.05,.1,.3),u(e.white,{t:.2,len:.35,f0:1500,f1:600,q:.6,g:.35,att:.02,pan:x})},gulp(x){p(130,{len:.9,g:.38,f1:320,att:.1}),u(e.pink,{len:1.6,f0:300,f1:900,q:.9,g:1.1,att:.4,pan:x})},spout(x){u(e.white,{len:1.9,f0:1400,f1:3e3,q:.6,g:.62,att:.08,pan:x}),p(260,{len:.8,g:.2,f1:420,att:.08})},bang(x,f=1){u(e.brown,{t:.05,len:.9,f0:260,f1:45,q:.6,g:2.4*f,type:"lowpass",att:.004,pan:x});for(let m=0;m<14;m++)u(e.white,{t:.3+.9*h(),len:.03,f0:3e3+2500*h(),f1:2e3,q:2,g:.16,att:.001,pan:x})},send(x){if(x==="rain"){u(e.white,{len:.7,f0:1200,f1:4200,q:.8,g:.34,att:.25}),[784,659,523].forEach((f,m)=>v(f,m*.07,.16,.4));return}if(x==="ink"){u(e.pink,{len:.22,f0:300,f1:900,q:1.4,g:2.1,att:.03}),p(300,{len:.22,g:.26,f1:760,type:"triangle"}),[523,440].forEach((f,m)=>v(f,.1+m*.07,.16,.4));return}u(e.white,{len:.55,f0:500,f1:2600,q:.8,g:.66,att:.22}),u(e.brown,{len:.5,f0:120,f1:320,q:.6,g:1.5,type:"lowpass",att:.2}),[392,523,784].forEach((f,m)=>v(f,.06+m*.07,.2,.5))},warn(x){if([[659,494],[587,440],[523,392],[698,523]][x].forEach((f,m)=>{p(f,{t:m*.15,len:.24,g:.3,type:"triangle",att:.01}),p(f,{t:.34+m*.15,len:.24,g:.26,type:"triangle",att:.01})}),x===1)for(let f=0;f<26;f++)u(e.white,{t:.3+2.4*h(),len:.05,f0:2600+2200*h(),f1:1500,q:1.4,g:.2,att:.002,pan:h()*1.6-.8});x===2&&(u(e.pink,{t:.1,len:.28,f0:900,f1:180,q:.9,g:2.6,att:.004}),p(420,{t:.1,len:.25,g:.2,f1:120})),x===0&&u(e.brown,{len:1.6,f0:60,f1:170,q:.6,g:1.7,type:"lowpass",att:.9})},shield(){[784,988,1319,1568].forEach((x,f)=>{p(x,{t:f*.06,len:1,g:.08,att:.02}),v(x,f*.06,.12,.8)})},mirror(){u(e.white,{len:.14,f0:5200,f1:3e3,q:1.2,g:.6,att:.001}),[1568,2093,2637].forEach((x,f)=>p(x,{t:f*.03,len:1.2,g:.09,att:.003})),u(e.white,{t:.1,len:.6,f0:700,f1:3200,q:.8,g:.6,att:.2})},took(){v(523,0,.26,.16),v(415,.05,.26,.2)},pop(){p(620,{len:.13,g:.24,f1:1100,att:.004})},team(){[659,831,988].forEach((x,f)=>v(x,f*.05,.18,.5))},kept(){[784,988,1175].forEach((x,f)=>v(x,f*.08,.26,.7))},no(){v(233,0,.3,.2),v(208,.09,.3,.2)},tap(){v(880,0,.12,.12)},crab(x=0){for(let f=0;f<7;f++)u(e.white,{t:f*.055+.02*h(),len:.03,f0:2600+800*h(),f1:1700,q:3,g:.5,pan:x,att:.002})},shoo(x){if(x){u(e.brown,{len:.7,f0:300,f1:50,q:.6,g:3,type:"lowpass",att:.004}),[523,784,1047,1319].forEach((f,m)=>v(f,.12+m*.08,.26,.9));return}for(let f=0;f<9;f++)u(e.white,{t:f*.032,len:.025,f0:3e3,f1:1800,q:3,g:.42,att:.002});v(784,.05,.22),v(1175,.13,.22)},wave(x){x?([147,147,196].forEach((f,m)=>{p(f,{t:m*.34,len:.9,g:.34,type:"triangle",att:.03}),p(f*2.01,{t:m*.34,len:.6,g:.1,type:"sawtooth",att:.03})}),u(e.brown,{len:2.4,f0:60,f1:190,q:.6,g:2.4,type:"lowpass",att:1.2})):(v(392,0,.26,.9),v(523,.16,.26,1))},splash(x,f=0){if(n&&x>.25&&n.currentTime>=(e.nextDrops||0)){e.nextDrops=n.currentTime+.14;for(let m=0;m<5;m++){let _=750+h()*1900;u(e.pink,{t:.06+h()*.36,len:.055+h()*.11,f0:_,f1:_*1.65,q:3,g:.34*x,pan:Math.max(-1,Math.min(1,f+.5*h()-.25)),att:.005})}}u(e.white,{len:.35+.4*x,f0:1800,f1:600,q:.5,g:.66*x,pan:f,att:.02}),u(e.brown,{len:.4,f0:240,f1:60,q:.6,g:1.7*x,type:"lowpass",att:.01,pan:f})},fall(x){u(e.brown,{len:1.5,f0:260,f1:38,q:.5,g:3.2*x,type:"lowpass",att:.02});for(let f=0;f<22;f++)u(e.white,{t:.02+1.1*h()*h(),len:.05+.1*h(),f0:600+1900*h(),f1:300,q:1.2,g:.42*x,pan:h()*1.4-.7,att:.004})},snap(){for(let x of[0,.05,.13])u(e.white,{t:x,len:.06,f0:2200,f1:700,q:1.6,g:.9,att:.001}),v(150+60*h(),x,.4,.14)},gull(x=1,f=0){if(!n)return;let m=n.currentTime,_=2+(h()*3|0),y=1150+250*h();for(let S=0;S<_;S++){let E=m+S*(.3+.05*h()),M=n.createOscillator(),g=n.createOscillator(),b=n.createGain(),A=n.createBiquadFilter(),T=n.createGain(),D=n.createStereoPanner?.(),F=.2+.07*h(),U=y*(1-.03*S);M.type="sawtooth",M.frequency.setValueAtTime(U*.78,E),M.frequency.exponentialRampToValueAtTime(U*1.12,E+.05),M.frequency.exponentialRampToValueAtTime(U*.7,E+F),g.frequency.value=62,b.gain.value=60,g.connect(b).connect(M.frequency),A.type="bandpass",A.frequency.value=U*2.1,A.Q.value=1.7,T.gain.setValueAtTime(1e-4,E),T.gain.exponentialRampToValueAtTime(.23*x,E+.03),T.gain.exponentialRampToValueAtTime(1e-4,E+F+.03),M.connect(A).connect(T),D?(D.pan.value=f,T.connect(D).connect(t)):T.connect(t),M.start(E),g.start(E),M.stop(E+F+.08),g.stop(E+F+.08)}},beep(x){v(x?1047:523,0,.34,x?.9:.25)},tick(){v(988,0,.18,.1)},win(){[392,523,659,784,659,784,1047].forEach((x,f)=>{v(x,f*.13,.34,1.1),p(x/2,{t:f*.13,len:.5,g:.07,type:"triangle"})}),[523,659,784].forEach(x=>p(x,{t:.95,len:2.4,g:.07,type:"triangle",att:.1}))},lose(){[392,370,330,247].forEach((x,f)=>v(x,f*.26,.34,1)),p(98,{t:.8,len:1.8,g:.2,type:"triangle",att:.1})}}}var qm="cs-box",Xm={E:"\uC624\uB958",G:"\uD654\uBA74 \uAEBC\uC9D0",L:"\uBA48\uCDA4",N:"\uC5F0\uACB0 \uB04A\uAE40"};function $m(n){let t=[],e=0,i=()=>an.set(qm,JSON.stringify(t));return{note(s,r=""){if(++e>200)return;let a=Math.round(n());t.length&&t.at(-1)[0]===s&&t.at(-1)[1]===String(r)||(t.push([s,String(r).slice(0,90),a]),t.length>14&&t.splice(1,1),i())},fresh(){t=[],e=0,i()},last(){let s;try{s=JSON.parse(an.get(qm)??"[]")}catch{s=[]}if(!Array.isArray(s))return"";let r=s.filter(a=>Xm[a[0]]);return r.length?`\uC9C0\uB09C \uD310 ${[...new Set(r.map(a=>Xm[a[0]]))].join(", ")} \uAE30\uB85D: ${s.slice(-4).map(a=>`${a[0]}${a[1]?" "+a[1]:""} @${a[2]}`).join(" / ")}`:""}}}var qi=n=>document.querySelector(n),Qo=(n,t)=>{n.textContent!==t&&(n.textContent=t)};function Ym(n){let t=qi("#star"),e=qi("#xpr"),i=qi("#lvn_"),s=qi("#due"),r=qi("#lvup"),a=qi("#trio"),l=qi("#redo"),o=qi("#later"),c=qi("#mine"),h=()=>{let S=n.game();return S.p[S.me]},d=null,u=0,p=0,v=0,x=1,f={view:"",auto:!0,get frozen(){return f.view!==""&&n.solo()},reset(){f.close(),d=null,u=p=0,v=0,x=1,t.classList.remove("due")},close(){f.view="",r.hidden=c.hidden=!0,d=null,document.body.classList.remove("pick")},open(S){f.view=S,r.hidden=S!=="offer",c.hidden=S!=="mine",document.body.classList.toggle("pick",S!==""),S==="offer"&&_(),S==="mine"&&y()},up(){p=.55},frame(S,E){let M=h();if(!M||!E){f.view&&f.close();return}let g=Math.min(1,M.xp/dh(M.lv));if(M.lv!==x&&(x=M.lv,v=0),v+=(g-v)*Math.min(1,S*7),e.style.strokeDasharray=`${(v*100).toFixed(1)} 100`,Qo(i,String(M.lv)),t.classList.toggle("due",!!M.offer),s.hidden=!(M.due>1),Qo(s,String(M.due)),p>0&&(p-=S),f.view==="offer"){if(M.offer?M.offer!==d?(u=0,_()):u&&performance.now()-u>2500&&(u=0,m(!1)):f.close(),f.view){let b=zf(M);Qo(l.lastChild,String(b)),l.disabled=M.shells<b||!!u}}else f.view===""&&M.offer&&f.auto&&n.solo()&&p<=0&&n.calm()&&(f.open("offer"),n.sound.cards())}},m=S=>[...a.children].forEach(E=>{E.disabled=S});function _(){let S=h(),E=S.offer;d=E,E&&(Qo(qi("#lut"),`\uB808\uBCA8 ${S.lv-S.due+1}!`),Qo(qi("#lus"),S.fine?"\uADC0\uD55C \uD2B9\uC131\uC744 \uD558\uB098 \uACE0\uB974\uC138\uC694":"\uD2B9\uC131\uC744 \uD558\uB098 \uACE0\uB974\uC138\uC694"),o.hidden=n.solo(),a.innerHTML=E.map((M,g)=>{let b=qn[M],A=S.has[b.k]??0;return`<button class="card r${b.r}" style="--k:${Bo[b.r][1]};animation-delay:${g*70}ms" aria-label="${b.n}. ${b.w}. ${b.bad??""}"><i class="tag">${Bo[b.r][0]}</i>${n.icon(b.ic)}<b>${b.n}${b.m>1&&A?" "+"\u2605".repeat(A+1):""}</b><span>${b.w}</span>${b.bad?`<em>\uB300\uC2E0 ${b.bad}</em>`:""}</button>`}).join(""),[...a.children].forEach((M,g)=>{M.onclick=()=>{u||(u=performance.now(),m(!0),M.classList.add("took"),n.sound.choice(qn[E[g]].r),n.buzz([12,30,24]),setTimeout(()=>{n.order({k:"p",p:n.game().me,i:g,x:0,z:0})},260))}}))}function y(){let S=h(),E=new Map;for(let M of S.took)E.set(M,(E.get(M)??0)+1);c.innerHTML=`<div class="st"><b>\uB808\uBCA8 ${S.lv}</b><span>${E.size?"\uB0B4\uAC00 \uACE0\uB978 \uD2B9\uC131":"\uD30C\uB3C4\uB97C \uB9C9\uACE0 \uAC8C\uB97C \uCAD3\uC73C\uBA74 \uB808\uBCA8\uC774 \uC62C\uB77C\uC694"}</span></div><div class="got">${[...E].map(([M,g])=>`<div style="--k:${Bo[qn[M].r][1]}">${n.icon(qn[M].ic)}<b>${qn[M].n}${g>1?" \xD7"+g:""}</b><small>${qn[M].w}</small></div>`).join("")}</div><button id="shut">\uACC4\uC18D\uD558\uAE30</button>`,qi("#shut").onclick=()=>{n.sound.tap(),f.close()}}return t.onclick=()=>{if(n.sound.start(),f.view){(f.view==="mine"||!n.solo())&&(n.sound.tap(),f.close());return}h()?.offer?(f.open("offer"),n.sound.cards()):(f.open("mine"),n.sound.tap())},l.onclick=()=>{u||!h()?.offer||(u=performance.now(),m(!0),n.sound.cards(),n.order({k:"p",p:n.game().me,i:3,x:0,z:0}))},o.onclick=()=>{n.sound.tap(),f.close()},f}var sd=(n,t)=>{let e=new Map;for(let i of n.took)e.set(i,(e.get(i)??0)+1);return[...e].map(([i,s])=>`<i class="gt" style="--k:${Bo[qn[i].r][1]}" title="${qn[i].n}">${t(qn[i].ic)}${s>1?`<u>${s}</u>`:""}</i>`).join("")};var pt=n=>document.querySelector(n),Fi=/[?&]test/.test(location.search),wM=Fi||location.hostname==="localhost",zs=(n=0,t=0,e=0)=>new nt(n,t,e),Ot=Math.random,nn=await Rm(pt("#c"),"./castle/",Fi),{cam:_n,renderer:Nh,lens:Uh,maps:Ps,spray:Jt,ground:SM,glow:be,lines:Ah}=nn,lt=Wm(),cl=Math.min(devicePixelRatio,2),bn=1,Vn=1,ki=cl,Ja=4;function to(n){n&&Uh.rt.setSize(4,4),bn=innerWidth,Vn=innerHeight,Nh.setPixelRatio(ki),Nh.setSize(bn,Vn,!1),nn.size(Math.round(bn*ki),Math.round(Vn*ki)),_n.aspect=bn/Vn,_n.updateProjectionMatrix(),ft.first=!0}var Jh=["\uB098",...Yf],Di=Jh,et=null,oe="lobby",il=0,hd=0,oi=1,js=Math.max(1,+(an.get("cs-best")??1)||1),Oh=Gm(nn.scene,Gr,Di),tr=n=>n===et.me,Ke=()=>et.p[et.me],ue=(n,t)=>{n.textContent!==t&&(n.textContent=t)},de=n=>{Fi||navigator.vibrate?.(n)},Ds=pt("#c"),Mn=new Map,G={tab:0,tool:0,item:-1,house:-1,plot:-1,build:!1,id:null,x:vt,z:0,L:null,ghost:!1,sent:null,seen:!1},rd=new So,Zm=new Kt,Qh=zs(),ad=zs(),Xi=null,Mr=1,St=null,Je=-1,jh=()=>{let n=Je>=0?St?.F[Je]?.ghost:null;return n&&n.heard>=0?n:null},Is=()=>jh()?.g??et;function mg(n,t,e=Qh,i=!1){Zm.set(n/bn*2-1,1-t/Vn*2),rd.setFromCamera(Zm,_n);let s=rd.ray.origin,r=rd.ray.direction,a=et.s;if(r.y>-.03)return null;let l=i?et.parts.filter(x=>x.hp>0&&x.hp<.995):[],o=(x,f)=>{let m=et.at(x,f),_=a.b0[m]<.02?Math.max(a.b[m],0):a.b[m];if(e.part=null,l.length&&Math.abs(x-vt)<1.3&&Math.abs(f-dt)<1.3)for(let y of l)ni(y,x-vt,f-dt)<.03&&y.base+y.H*(.3+.7*y.hp)>_&&(_=y.base+y.H*(.3+.7*y.hp),e.part=y);return _},c=Math.max(0,((i?1.9:1.4)-s.y)/r.y),h=c,d=(-1.05-s.y)/r.y,u=Math.max(.05,(d-c)/260);for(;h<d&&s.y+r.y*h>o(s.x+r.x*h,s.z+r.z*h);)c=h,h+=u;for(let x=0;x<6;x++){let f=(c+h)/2;s.y+r.y*f>o(s.x+r.x*f,s.z+r.z*f)?c=f:h=f}let p=s.x+r.x*h,v=s.z+r.z*h;return e.set(p,o(p,v),v)}var EM=58,Bh=(n,t)=>mg(n.clientX,n.clientY-(t&&n.pointerType==="touch"?EM:0),Qh,G.mend),zi=(n,t,e)=>(ad.set(n,t,e).project(_n),[(ad.x*.5+.5)*bn,(.5-ad.y*.5)*Vn]),Km=(n,t,e,i,s=.08)=>{let r=i*i,a=null;for(let l of n){let[o,c]=zi(l.x,et.s.b[et.at(l.x,l.z)]+s+(l.stuck?Math.max(0,-et.rise(l.x,l.z))*.5:0),l.z),h=l.k===2?.35:1,d=((o-t)**2+(c-e)**2)*h;d<r&&(r=d,a=l)}return a},li=n=>{if(!St)return pe.order(n);if(!et.done)for(let t of[].concat(n))et.act(t)},ci=n=>Math.round(n*100),Hh=n=>{G.x=en(n.x,-4.5+.25,-4.5+8.75),G.z=en(n.z,G.item>=0&&Le[G.item].sea?-4.55:-4.2,3.7)},dl=()=>G.item>=0?Le[G.item]:null,tu=()=>G.item>=0&&Le[G.item].up?et.over(G.item,G.x,G.z):null,rl=()=>G.item>=0?et.cost(Ke(),G.item,tu()):0,Vh=()=>{let n=dl();return!!n&&!n.free&&Ke().shells>=rl()&&(!!tu()||et.free(G.item,G.x,G.z))},Gh=(n,t)=>{let e=74,i=-1;for(let s of et.parts.slice(Hn)){let r=s.hp>0?s.base+.12:et.s.b[et.at(vt+s.x,dt+s.z)]+.04,[a,l]=zi(vt+s.x,r,dt+s.z),o=Math.hypot(a-n,(l-t)*1.25);o<e&&(e=o,i=s.plot)}return i},eu=n=>{let t=n>=0?et.parts[Hn+n]:null;if(!t||G.house<0)return null;let e=t.hp>0,i=et.rent(Ke(),G.house,e?t:null);return{q:t,up:e,c:i,site:et.site(G.house,n),ok:et.site(G.house,n)&&Ke().shells>=i}},gg=()=>{let n=Math.atan2(G.z-dt,G.x-vt)+Math.PI/2;return(Math.round(n/(Math.PI/8))%16+16)%16},Yr=new Map,jo=n=>{n.lies=!0,Yr.set(n.id,n),Mn.delete(n.id),G.id===n.id&&(G.L=null,G.ghost=G.wait=G.build=!1,G.id=null)},xg=()=>{vg(!1);let[n,t]=[...Mn.values()];Xi={d:Math.hypot(n.x-t.x,n.y-t.y),x:(n.x+t.x)/2,y:(n.y+t.y)/2,far:Mr,vx:ft.x,vz:ft.z}};Ds.addEventListener("pointerdown",n=>{if(lt.start(),oe!=="play"||ft.end||Je>=0||Ls.frozen)return;pt("#faces").hidden=!0;let t=performance.now(),e={id:n.pointerId,type:n.pointerType,x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t,far:0};try{Ds.setPointerCapture(n.pointerId)}catch{}if(n.isPrimary)for(let l of[...Mn.values(),...Yr.values()])l.type===e.type&&(jo(l),Yr.delete(l.id));if(e.type==="pen")for(let l of[...Mn.values()])jo(l);else if([...Mn.values()].some(l=>l.type==="pen")){jo(e);return}if(G.id!==null&&Mn.has(G.id)&&Math.min(n.clientX,bn-n.clientX)<18&&(G.way>.25||G.ghost)){jo(e);return}for(let l of[...Mn.values()])t-l.t>450&&l.far<12&&jo(l);if(Mn.size||(Xi=null),Mn.set(n.pointerId,e),Ze.wipe(n.clientX,n.clientY),Mn.size===2){xg();return}if(Mn.size>2||G.id!==null)return;G.id=n.pointerId,G.x0=n.clientX,G.y0=n.clientY,G.wait=!1;let i=n.pointerType==="touch"?40:28,s=et.thief;if(s&&s.st<2){let[l,o]=zi(...s.at??[s.x,ai(s.x,s.z)+.92,s.z]);if(Math.hypot(l-n.clientX,o+8-n.clientY)<i+26){li({k:"h",p:et.me,i:1,x:0,z:0}),G.wait=!0,de([10,30,20]);return}}if(TM(n.clientX,n.clientY,i)){G.wait=!0;return}let r=Km(et.crabs.filter(l=>l.st<4),n.clientX,n.clientY,i),a=r?null:Km(et.shells,n.clientX,n.clientY,i*.8,.03);if(r||a){let l=r??a;li({k:"h",p:et.me,x:ci(l.x),z:ci(l.z)}),G.wait=!0,de(8);return}ud(n)});function TM(n,t,e){let i=et.D.find(a=>a.k==="twist"&&a.on===2&&!a.gone);if(i){let a=ai(i.x,i.z),[l,o]=zi(i._x??i.x,a,i._z??i.z),[,c]=zi(i._x??i.x,a+1.9,i._z??i.z);if(Math.abs(l-n)<46+(o-t)*.12&&t<o+26&&t>c-10)return li({k:"h",p:et.me,i:2,x:ci(i.x),z:ci(i.z)}),de(10),!0}let s=(e+16)**2,r=null;for(let a of et.fire){if(a.c>1)continue;let[l,o]=zi(a.x,ai(a.x,a.z),a.z),c=(l-n)**2+((o-t)*1.3)**2;c<s&&(s=c,r=a)}return r?(li({k:"h",p:et.me,i:3,x:ci(r.x),z:ci(r.z)}),de(10),!0):!1}function ud(n){if(G.tab===6){if(G.house<0)return;G.plot=Gh(n.clientX,n.clientY),G.build=!0,G.plot>=0&&de(6);return}if(G.item>=0){if(dl().free)return;let e=Bh(n,!0);if(!e)return;Hh(e),G.ghost=!0;return}G.mend=G.tool===0&&!!mg(n.clientX,n.clientY,Qh,!0)?.part;let t=Bh(n);t&&(Hh(t),G.L=[[G.x,G.z]],G.way=0,de(6))}var Md=(n,t=G.tool)=>t>1||G.mend?n:wm(et,n,t);Ds.addEventListener("pointermove",n=>{let t=Yr.get(n.pointerId);if(t){if(Math.hypot(n.clientX-t.x0,n.clientY-t.y0)<(Math.min(t.x0,bn-t.x0)<44?90:20)||[...Mn.values()].some(s=>s.type==="pen"))return;Yr.delete(t.id),t.far=99,t.x=n.clientX,t.y=n.clientY,Mn.set(t.id,t),Mn.size===2?xg():Mn.size===1&&G.id===null&&(G.id=t.id,G.wait=!1,ud({clientX:t.x0,clientY:t.y0,pointerType:n.pointerType}));return}let e=Mn.get(n.pointerId);if(!e){if(n.pointerType==="mouse"&&oe==="play"&&!ft.end){if(G.mouse=!0,G.tab===6){G.plot=Gh(n.clientX,n.clientY);return}let s=Bh(n);s&&Hh(s)}return}if(Ze.wipe(n.clientX,n.clientY,e.x,e.y),e.x=n.clientX,e.y=n.clientY,e.far=Math.max(e.far,Math.hypot(e.x-e.x0,e.y-e.y0)),Xi&&Mn.size>=2){let[s,r]=[...Mn.values()],a=Math.hypot(s.x-r.x,s.y-r.y),l=2*Math.tan(ft.fov*Math.PI/360)*ft.d/Vn,o=ft.mode===2?1:-1;Mr=en(Xi.far*Xi.d/Math.max(40,a),.36,1.25),ft.x=en(Xi.vx-o*((s.x+r.x)/2-Xi.x)*l,-3.2,3.2),ft.z=en(Xi.vz-o*((s.y+r.y)/2-Xi.y)*l*1.3,-3.2,3.2);return}if(n.pointerId!==G.id)return;if(G.wait){if(Math.hypot(n.clientX-G.x0,n.clientY-G.y0)<20)return;G.wait=!1,ud({clientX:G.x0,clientY:G.y0,pointerType:n.pointerType})}if(G.build){let s=Gh(n.clientX,n.clientY);s!==G.plot&&(G.plot=s,s>=0&&de(5));return}let i=Bh(n,G.item>=0);if(i&&(Hh(i),G.L)){let s=G.L.at(-1),r=Math.hypot(G.x-s[0],G.z-s[1]);r>.05&&G.way<5&&(G.L.push([G.x,G.z]),G.way+=r)}});function Wh(n){let t=n;for(let l=0;l<2&&t.length>3;l++)t=t.map((o,c)=>c&&c<t.length-1?[(t[c-1][0]+2*o[0]+t[c+1][0])/4,(t[c-1][1]+2*o[1]+t[c+1][1])/4]:o);let e=Xf(t),i=Math.round(en(e/.14,1,38)),s=[t[0]],r=0,a=0;for(let l=1;l<=i;l++){let o=e*l/i;for(;r+2<t.length&&a+Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1])<o;)a+=Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1]),r++;let c=Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1])||1,h=en((o-a)/c,0,1);s.push([t[r][0]+(t[r+1][0]-t[r][0])*h,t[r][1]+(t[r+1][1]-t[r][1])*h])}return s}function vg(n){try{G.build?AM(n):RM(n)}finally{G.L=null,G.ghost=G.mend=G.build=!1,G.plot=-1,G.id=null}}function AM(n){let t=eu(G.plot);if(!n||!t)return;if(t.ok){li({k:"b",p:et.me,i:G.house,a:G.plot,x:0,z:0}),G.put=(G.put??0)+1,de([14,30,20]),lt.tap();return}lt.no(),de([12,40,12]);let e=Ye[G.house];t.site?Bt(`\uC870\uAC1C\uAC00 ${t.c-Ke().shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2):t.up?Bt(t.q.b===G.house?"\uB354\uB294 \uD0A4\uC6B8 \uC218 \uC5C6\uC5B4\uC694":`${xi(Ye[t.q.b].n,"\uC774","\uAC00")} \uC774\uBBF8 \uC788\uC5B4\uC694`,1.2):e.late>et.era?Bt(`${ka[e.late]}\uC774 \uB418\uBA74 \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694`,1.4):e.max?Bt(`${xi(e.n,"\uC740","\uB294")} \uD558\uB098\uB9CC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694`,1.3):Bt(e.sea?"\uBC14\uB2E4 \uCABD \uB545\uC5D0 \uC9C0\uC5B4 \uC8FC\uC138\uC694":"\uC5EC\uAE30\uC5D0\uB294 \uC9C0\uC744 \uC218 \uC5C6\uC5B4\uC694",1.3)}function RM(n){let t=G.L;G.L=null;let e=t&&n&&G.tool===3?Hr(t.length>1?Wh(t):t)-Ke().shells:0;if(e>0)lt.no(),de([12,40,12]),Bt(`\uC870\uAC1C\uAC00 ${e}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);else if(t&&n){let i=Xf(t),s=Md(i<.12?[t[0]]:Wh(t)),r=G.tool,a=s.map(([l,o],c)=>({k:"l",p:et.me,t:r,f:c===0?0:c===s.length-1?2:1,x:ci(l),z:ci(o)}));s.length===1&&a.push({...a[0],f:2}),li(a),G.sent={P:s,t:r,at:performance.now(),n:Ke().jobs.length},G.seen=!0,lt.tap(),de(12),md=0}if(G.ghost&&n){let i=dl(),s=rl(),r=Ke();Vh()?(li({k:"i",p:et.me,i:G.item,x:ci(G.x),z:ci(G.z),a:i.k==="fence"?gg():0}),G.put=(G.put??0)+1,r.shells-(pe.on&&!pe.net?.host?s:0)<et.cost(r,G.item)&&setTimeout(()=>{G.item>=0&&oe==="play"&&Ke().shells<et.cost(Ke(),G.item)&&Qa(0)},700)):(lt.no(),de([12,40,12]),r.shells<s?Bt(`\uC870\uAC1C\uAC00 ${s-r.shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2):i.sea?Bt("\uBC14\uB2E4 \uC704\uC5D0 \uB193\uC544 \uC8FC\uC138\uC694",1.2):Bt("\uC5EC\uAE30\uB294 \uC790\uB9AC\uAC00 \uC5C6\uC5B4\uC694",1.1))}G.ghost=!1,G.id=null}var yg=n=>{if(!(Yr.delete(n.pointerId)||!Mn.delete(n.pointerId))){if(Xi){Mn.size||(Xi=null);return}n.pointerId===G.id&&(G.wait?(G.wait=!1,G.id=null):vg(n.type==="pointerup"))}};Ds.addEventListener("pointerup",yg);Ds.addEventListener("pointercancel",yg);Ds.addEventListener("contextmenu",n=>n.preventDefault());Ds.addEventListener("wheel",n=>{oe==="play"&&(n.preventDefault(),Mr=en(Mr*Math.exp(n.deltaY*.0012),.36,1.25))},{passive:!1});var qh=!1,od=0,_g=()=>{if(!(qh||Fi))try{history.pushState({cs:1},""),qh=!0}catch{}};addEventListener("popstate",()=>{if(!qh)return;if(qh=!1,oe!=="play"){history.back();return}_g();let n=performance.now();n-od<2600?(od=0,pe.on?pe.home():Jr()):(od=n,br(),Bt(`\uD55C \uBC88 \uB354 \uB4A4\uB85C \uAC00\uBA74
\uAC8C\uC784\uC5D0\uC11C \uB098\uAC00\uC694`,2.2,!0))});var br=()=>{Mn.clear(),Yr.clear(),Xi=null,G.ghost=G.mend=G.build=!1,G.plot=-1,G.L=null,G.wait=!1,G.id=null};addEventListener("blur",br);var fd=["\uBAA8\uB798","\uBB3C\uB9C9\uC774","\uB3D9\uBB3C","\uB3C4\uAD6C","\uB9C8\uBC95","\uACF5\uACA9","\uB3C4\uC2DC"],Mg=[0,1,2,3,4,6,5],zh=[["\uC313\uAE30","\uBCBD \uC704\uC5D0 \uB610 \uADF8\uC73C\uBA74 1m\uAE4C\uC9C0 \uB192\uC544\uC838\uC694","\uAE4E\uC778 \uC131\uBCBD\uC5D0 \uADF8\uC73C\uBA74 \uB2E4\uC2DC \uACE0\uCCD0\uC694"],["\uD30C\uAE30","\uAC19\uC740 \uACF3\uC744 \uB610 \uD30C\uBA74 90cm\uAE4C\uC9C0 \uAE4A\uC5B4\uC838\uC694","\uAE4A\uC740 \uB3C4\uB791\uC5D4 \uAC8C\uAC00 \uBE60\uC838\uC694"],["\uB2E4\uC9C0\uAE30","\uBCBD\uC744 \uB450\uB4DC\uB824\uC11C \uC544\uC8FC \uB2E8\uB2E8\uD558\uAC8C \uB9CC\uB4E4\uC5B4\uC694","\uADF8\uB0E5 \uB46C\uB3C4 \uBCBD\uC740 30\uCD08\uCBE4 \uC9C0\uB098\uBA74 \uAD73\uC5B4\uC694"],["\uC870\uC57D\uB3CC","\uBCBD\uC5D0 \uBD99\uC774\uBA74 \uD30C\uB3C4\uB97C \uB300\uC2E0 \uB9DE\uC544 \uC918\uC694","\uBCBD\uC744 \uB530\uB77C \uADF8\uC5B4\uC694 \xB7 50cm\uC5D0 \uC870\uAC1C 1\uAC1C",29]],CM={net:30,reed:31,sun:32,surf:33,trio:34,gang:35,rain:36,ink:37,thief:38,mirror:39},er=n=>`<i class="ic" style="--x:${(n%8*100/7).toFixed(2)}%;--y:${((n>>3)*100/7).toFixed(2)}%"></i>`,dd=pt("#info"),Rh=pt("#ops"),hl=[];pt("#tabs").innerHTML=Mg.map(n=>`<button class="tab${n===5?" atk":""}" data-t="${n}" aria-label="${fd[n]}">${er(n===6?57:n>4?40:24+n)}<span>${fd[n]}</span></button>`).join("");pt("#purse").insertAdjacentHTML("afterbegin",er(22));var bg=[...document.querySelectorAll(".tab")].sort((n,t)=>n.dataset.t-t.dataset.t);document.querySelectorAll("[data-ic]").forEach(n=>{n.outerHTML=er(+n.dataset.ic)});function Qa(n,t){G.tab=n;let e=Le.map((i,s)=>({...i,i:s,ic:CM[i.k]??s+3})).filter(i=>i.tab===n);n===6&&e.push(...Ye.map((i,s)=>({...i,i:s,ic:42+s,house:!0}))),n||e.unshift(...zh.map(([i,,,s],r)=>({n:i,i:r,sand:!0,ic:s??r,c:s?1:0}))),Rh.innerHTML=e.map(i=>`<button class="op" aria-label="${i.n}${i.c?`, \uC870\uAC1C ${i.c}\uAC1C`:""}">${er(i.ic)}${i.c?`<u>${i.c}</u>`:`<em>${i.n}</em>`}</button>`).join(""),hl=[...Rh.children].map((i,s)=>{let r=e[s];return i.onclick=()=>oe==="play"&&(r.sand?pd(r.i):r.house?PM(r.i):wg(r.i)),{e:i,q:r}}),Rh.style.setProperty("--n",e.length),Rh.classList.toggle("many",e.length>7),bg.forEach((i,s)=>i.classList.toggle("on",s===n)),t||(lt.start(),lt.tap()),G.house=-1,n===0?pd(G.tool,!0):(G.item=-1,n===6&&(G.house=Math.max(0,e.findIndex(i=>et?.p[et.me]&&!(i.late>et.era)&&Ke().shells>=et.rent(Ke(),i.i)))),pl())}function PM(n){lt.start(),lt.tap(),G.house=n,G.item=-1,pl()}bg.forEach((n,t)=>{n.onclick=()=>oe==="play"&&Qa(t)});function pd(n,t){t||(lt.start(),lt.tap()),G.tool=n,G.item=G.house=-1,pl()}var Jm=0;function wg(n){lt.start();let t=Le[n],e=Ke(),i=et.cost(e,n);if(t.free&&G.item===n){if(e.shells<i){lt.no(),Bt(`\uC870\uAC1C\uAC00 ${i-e.shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);return}if(t.k==="mend"&&!et.parts.some(s=>s.hp>0&&s.hp<1)){Bt("\uC131\uC774 \uC544\uC9C1 \uBA40\uCA61\uD574\uC694",1.2),lt.no();return}if(t.k==="gull"&&et.items.filter(s=>s.i===n).length>2){Bt("\uAC08\uB9E4\uAE30\uB294 \uC138 \uB9C8\uB9AC\uAE4C\uC9C0\uC608\uC694",1.2),lt.no();return}if(t.k==="sun"&&!et.blocks.length){Bt("\uBA3C\uC800 \uBCBD\uC744 \uC313\uC544 \uC8FC\uC138\uC694",1.2),lt.no();return}if(t.k==="mirror"&&et.mirror>0){Bt("\uAC70\uC6B8\uC774 \uC774\uBBF8 \uC11C \uC788\uC5B4\uC694",1.2),lt.no();return}if(t.k==="ebb"&&et.ebb>0||t.k==="bubble"&&et.dome>0){Bt("\uC544\uC9C1 \uD798\uC774 \uB0A8\uC544 \uC788\uC5B4\uC694",1.2),lt.no();return}li({k:"i",p:et.me,i:n,x:0,z:0,a:0}),G.put=(G.put??0)+1,de(18);return}lt.tap(),G.item=n,pl()}function pl(){let n=-1;hl.forEach(({e:r,q:a},l)=>{let o=a.sand?G.item<0&&G.tab===0&&G.tool===a.i:a.house?G.house===a.i:G.item===a.i;r.classList.toggle("on",o),r.setAttribute("aria-pressed",o),o&&(n=l)});let t=hl[n]?.q,[e,i,s]=dd.children;t?t.sand?(ue(e,zh[t.i][0]),ue(i,zh[t.i][1]),ue(s,zh[t.i][2])):t.house?(ue(e,t.n),ue(i,t.late>et.era?`${ka[t.late]}\uC774 \uB418\uBA74 \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694`:t.w),ue(s,t.sea?"\uBC14\uB2E4 \uCABD \uBE5B\uB098\uB294 \uB545\uC744 \uB20C\uB7EC \uC9C0\uC5B4\uC694":"\uBE5B\uB098\uB294 \uB545\uC744 \uB20C\uB7EC \uC9C0\uC5B4\uC694 \xB7 \uC774\uC6C3\uB9C8\uB2E4 25% \uC138\uC838\uC694")):(ue(e,t.n),ue(i,t.w),ue(s,t.tab===5&&t.k!=="mirror"?Sg():t.free?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uBC14\uB85C \uC368\uC694":t.sea?"\uBC14\uB2E4 \uC704\uC5D0 \uB193\uC544\uC694 \xB7 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uCEE4\uC838\uC694":t.up?"\uC6D0\uD558\uB294 \uACF3\uC744 \uB20C\uB7EC \uB193\uC544\uC694 \xB7 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uCEE4\uC838\uC694":"\uC6D0\uD558\uB294 \uACF3\uC744 \uB20C\uB7EC \uB193\uC544\uC694")):(ue(e,fd[G.tab]),ue(i,"\uBB34\uC5C7\uC744 \uB193\uC744\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694"),ue(s,"")),Jm=0}var Sg=()=>{let n=St?.F[St.aim];return n?`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 ${n.name}\uC5D0\uAC8C \uBCF4\uB0B4\uC694`:""};addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||oe!=="play"||n.repeat)return;let t=n.code;if(/^(Digit|Numpad)[1-9]$/.test(t))hl[+t.at(-1)-1]?.e.click();else if(t==="Tab"){n.preventDefault();let e=Mg.filter(i=>St||i!==5);Qa(e[(e.indexOf(G.tab)+(n.shiftKey?e.length-1:1))%e.length])}else t==="KeyV"?Td(ft.mode+1):t==="KeyZ"||t==="Backspace"?Eg():t==="Escape"&&(G.L||G.ghost?br():Qa(0))});var Eg=()=>{!Ke().jobs.length&&!G.sent||(li({k:"c",p:et.me,x:0,z:0}),G.sent=null,lt.tap())};pt("#undo").onclick=Eg;pt("#play").addEventListener("pointerup",n=>{if(n.pointerType!=="touch")return;let t=n.target.closest?.("button");if(!t||t.disabled)return;let e=t.getBoundingClientRect();n.clientX<e.left-8||n.clientX>e.right+8||n.clientY<e.top-8||n.clientY>e.bottom+8||(t.up=performance.now(),t.click())});document.addEventListener("click",n=>{let t=n.target.closest?.("button");t?.up&&n.isTrusted&&(performance.now()-t.up<700&&(n.stopImmediatePropagation(),n.preventDefault()),t.up=0)},!0);var ft={mode:0,first:!0,x:0,z:0,d:10,fov:58,shake:0,end:0,ease:0,up:0,to:0,wall:0,town:0},Cn=zs(),Rn=zs(),bd=zs(),wd=zs(),Sd=zs(),Ed=zs(),Tg=matchMedia("(prefers-reduced-motion: reduce)").matches?.15:1,Ch=n=>Math.sin(n*13.1)*.5+Math.sin(n*23.7+1)*.3+Math.sin(n*41.3+2)*.2,IM=["\uAE30\uBCF8 \uC2DC\uC810","\uC704\uC5D0\uC11C \uBCF4\uAE30","\uC12C\uC5D0\uC11C \uBCF4\uAE30"],si={x:0,y:0},Ag=zs(),tl=[6,14,2,1.4],Xh=null,eo=()=>{ft.ease=1,bd.copy(Sd),wd.copy(Ed)},Rg=()=>{Mr=1,ft.x=0,ft.z=0},LM=(n,t,e)=>Qh.set(n,t,e).sub(Cn).dot(Ag),DM=n=>{let t=0,e=0,i=0;for(let s of n.blocks)s.z<dt-.6&&Math.abs(s.x-vt)<1.7&&(t+=vs(.36,.9,n.rise(s.x,s.z)),e++);for(let s=-1.4;s<1.5;s+=.28){let r=0;for(let a=-1.7;a<.7;a+=.0625)r=Math.max(r,-n.rise(vt+s,a));i+=vs(.34,.8,r)/11}return Math.max(t/Math.max(e,9),Math.min(1,i*1.5))};function Td(n,t){t||(eo(),Bt(IM[(n+3)%3],1)),ft.mode=(n+3)%3,Rg()}var zM=(n,t,e,i)=>{tl[0]=Math.max(.4,n),tl[1]=t,tl[2]=e,tl[3]=i,Xh=tl};function Ad(n){if(Fi&&window.EYE){let a=window.EYE;_n.position.set(...a.p),_n.lookAt(...a.t),_n.fov=a.f??60,Xh=a.fo??null,_n.view?.enabled&&_n.clearViewOffset(),_n.updateProjectionMatrix(),_n.updateMatrixWorld();return}let t=bn<Vn,e,i=0;if(si.x=si.y=0,oe==="play"&&(G.id===null||ft.first)&&(((ft.wall-=n)<0||ft.first)&&(ft.wall=.4,ft.to=DM(Is())),ft.up+=(ft.to-ft.up)*(ft.first?1:1-Math.exp(-n/2.4))),oe==="play"&&(ft.town+=((G.tab===6&&Je<0?1:.2*(Is().era??0))-ft.town)*(ft.first?1:1-Math.exp(-n*3.2))),oe==="lobby"){let a=hd,l=Math.floor(a/13)%3,o=a%13/13;if(l!==ft.shot&&(ft.shot=l,ft.first=!0),l===0){let c=-.5+.34*o;Cn.set(Math.sin(c)*6.4,2+.5*o,dt-Math.cos(c)*6.6),Rn.set(0,.55,dt-.5),e=t?60:44,i=[1.9,1.5]}else if(l===1){let c=.16-.3*o;Cn.set(Math.sin(c)*10.4,4.9-.4*o,dt-Math.cos(c)*11.6),Rn.set(0,.8,dt-.6),e=t?58:40,i=[3,2.2]}else{let c=.62-.3*o;Cn.set(Math.sin(c)*4.3,1.05+.2*o,dt-Math.cos(c)*4.4),Rn.set(.05,.42,dt-.9),e=t?58:42,i=[1.2,1.5]}t?si.y=.21:si.x=-.22}else if(ft.end>0){ft.end+=n;let a=ft.end;if(St?St.over:et.won){let l=-.42+a*.02,o=6.9-.7*vs(0,20,a);Cn.set(Math.sin(l)*o,1.75+.01*a,dt-Math.cos(l)*o),Rn.set(0,1.12,dt),e=t?60:46,i=[2.4,3.4,2.4,.12]}else{let l=-.3+a*.018;Cn.set(Math.sin(l)*8.4,4.4+.05*a,dt-Math.cos(l)*8.4),Rn.set(0,.35,dt-.4),e=t?58:44,i=[2.6,2.4]}t?si.y=.17:si.x=.16}else if(ft.mode===2){let a=1.2*(.45+.55*Mr);Cn.set(ft.x*.9+1.2*a,1.35+1.55*a,dt+4.3*a+ft.z*.4),Rn.set(ft.x,.25,dt-2+ft.z*.5),e=t?66:50,i=[2.6,5],t?si.y=.09:si.x=.1}else if(ft.mode===1){let a=78*Math.PI/180,l=ft.z-.15;ft.d=(t?11.4:9.6)*Mr,e=t?60:46,Cn.set(ft.x,ft.d*Math.sin(a),l-ft.d*Math.cos(a)),Rn.set(ft.x,.05,l),t?si.y=.085:si.x=.1}else{let a=ft.z,l=Mr,o=(t?.4266:.4176)+Math.max(.215*ft.up,.19*ft.town,.7*(.215*ft.up+.19*ft.town)),c=(t?10.27:8.75)*l;e=t?58:42,Rn.set(ft.x,.62-.35*(1-Math.min(1,l)),(t?.3:.2)+a),Cn.set(ft.x*.96,Rn.y+Math.sin(o)*c,Rn.z-Math.cos(o)*c),i=[2.75*Math.max(.55,l),2.3],t?si.y=.075:si.x=.115}if(ft.d=Cn.distanceTo(Rn),oe!=="lobby"){let a=Is(),l=a.at(Cn.x,Cn.z);Cn.y=Math.max(Cn.y,a.s.b[l]+a.s.h[l]+.4)}if(ft.first&&(ft.ease=0),ft.ease>0){ft.ease=Math.max(0,ft.ease-n/(ft.end?2.6:.9));let a=ft.ease*ft.ease*(3-2*ft.ease);Cn.lerp(bd,a),Rn.lerp(wd,a)}if(Sd.copy(Cn),Ed.copy(Rn),Ag.copy(Rn).sub(Cn).normalize(),i){let a=LM(Rn.x,Rn.y,Rn.z);zM(a-i[0],a+i[1],i[2]??2.9,i[3]??1.35)}else Xh=null;ft.shake=Math.max(0,ft.shake-n*1.8);let s=ft.shake*ft.shake*Tg*.045,r=hd*1.3;Cn.x+=Ch(r)*s,Cn.y+=Ch(r+9)*s,Rn.x+=Ch(r+31)*s*1.3,Rn.y+=Ch(r+47)*s*1.3,_n.position.copy(Cn),_n.lookAt(Rn),ft.fov+=(e-ft.fov)*(ft.first?1:1-Math.exp(-n*4)),_n.fov=ft.fov,si.x||si.y?_n.setViewOffset(bn,Vn,bn*si.x,Vn*si.y,bn,Vn):_n.view?.enabled&&_n.clearViewOffset(),_n.updateProjectionMatrix(),_n.updateMatrixWorld(),ft.first&&(Uh.first=!0),ft.first=!1}var Cg=[[1,.9,.62],[.6,.88,1],[.76,1,.7],[1,.72,.52]],kM=[.62,1,.62],FM=[1,.34,.24],Cs=Array.from({length:Nf},(n,t)=>({id:t,x:0,z:0,t:0,act:!1,k:0,turn:0}));function Pg(n){let t=jh();if(t)return[t.hand];let e=[],i=oe==="play",s=et.s;for(let r of et.p){if(!r.on||i&&ft.end>2)continue;let a=Cs[r.id];if(a.x+=(r.x-a.x)*Math.min(1,n*18||1),a.z+=(r.z-a.z)*Math.min(1,n*18||1),a.t=r.t,a.act=r.act,a.k+=r.act?n:0,r.team&&n>0&&Ot()<n*7&&be.spark(a.x,s.b[et.at(a.x,a.z)]+.25,a.z,2,.12,[1.4,2.8,1.6],.045,.9,.7),a.turn=Math.PI+.35+r.id%4*.12,e.push(a),!r.act||n<=0)continue;let l=et.at(a.x,a.z),o=s.b[l]+s.h[l];(a.t<2||a.t===3)&&Ot()<n*(a.t?20:30)&&Jt.crumbs(a.x,o+(a.t?.06:.24),a.z,a.t?4:5,a.t?1.3:.2,a.t?.7:.25),a.t<2&&s.h[l]<.02&&s.m[l]<.3&&Ot()<n*5&&Jt.dust(a.x,o,a.z,1,.1,.1,.22),a.t>1&&Math.abs(Math.sin(a.k*9.5))<.1&&Ot()<.6&&Jt.crumbs(a.x,o+.03,a.z,4,.7,.6)}return e}function NM(){let n=et.s,t=oe==="play",e=(i,s,r,a,l)=>{let o=gi[r],c=[o[0]*.55+.45,o[1]*.55+.45,o[2]*.55+.45],h=tr(r)||l,d=h?Cg[s]:c,u=l?1:h?.72:.42;if(s===0)for(let[p,v,x,f]of qf(i,a)){if(et.parts.some(S=>S.hp>0&&ni(S,p-vt,v-dt)<.12))continue;let m=et.at(p,v),_=Math.max(0,n.b[m]-n.b0[m]),y=Math.min(.29,Math.max(.03,ns+.02-_));Ah.block(p,n.b[m]+Math.max(y-.27,_>.15?y-.262:-.02),v,x,f,d,u)}Ah.path(i,d,u,l?.021:.015,a)};if(Ah.begin(),t&&!ft.end&&Je<0){for(let i of et.p)i.on&&i.jobs.forEach((s,r)=>{s.L.length>1&&e(s.L,s.t,i.id,r?0:s.w??0,!1)});G.sent&&(performance.now()-G.sent.at>900||Ke().jobs.length>G.sent.n||Ke().act&&G.sent.n===0?G.sent=null:G.sent.P.length>1&&e(G.sent.P,G.sent.t,et.me,0,!1)),G.L&&G.L.length>1&&e(Md(Wh([...G.L,[G.x,G.z]])),G.tool,et.me,0,!0)}Ah.end()}var Qm=0;function UM(n){let t=Is(),e=t.s;if(!(n<=0)){if(t.rain>0){for(let i=0;i<7;i++)if(Ot()<Math.min(1,t.rain)*n*55){let s=(Ot()-.5)*7.5,r=-3.2+6.6*Ot(),a=t.at(s,r);for(let l=0;l<3;l++)Jt.add(0,s,Math.max(e.b[a],t.s.o[a])+e.h[a]+.02,r,(Ot()-.5)*.7,.5+.7*Ot(),(Ot()-.5)*.7,.28,.006+.006*Ot(),.8)}}if(t.mirror>0&&Ot()<n*9&&be.glint(vt+(Ot()-.5)*.7,ai(vt,dt-1.35)+.4+.5*Ot(),dt-1.45,[1.2,2.2,2.9],.06),al>0){al-=n;let i=1-al/1.7,s=Math.sin(Math.min(1,i)*Math.PI)*5.5;if(s>0)for(let r of[-1.2,0,1.2])Ps.light(-3.2+6.4*i+r,.2,1.4,1.5*s,1.1*s,.55*s)}for(let i of t.items)if(!i.gone){if(i.k==="whale"&&i.st===2){let s=e.b[et.at(i.x,i.z)]+e.h[et.at(i.x,i.z)]+.2*(.94+.12*i.lv),r=.7+.25*i.lv;for(let a=0;a<5;a++)Ot()<n*48&&Jt.add(0,i.x+(Ot()-.5)*.04,s,i.z-.1,(Ot()-.5)*.9*r,(3+.8*Ot())*r,(Ot()-.5)*.9*r,.9+.3*Ot(),.01+.015*Ot(),.95);Ot()<n*16&&Jt.add(1,i.x,s+.75*r,i.z-.1,(Ot()-.5)*.4,.4,(Ot()-.5)*.4,.7,.1,.2)}else if(i.k==="whale"&&i.st===1&&Ot()<n*26)Jt.add(0,i.x+(Ot()-.5)*.7,e.b[et.at(i.x,i.z)]+e.h[et.at(i.x,i.z)]+.03,i.z+.2+(Ot()-.5)*.5,0,.6+.6*Ot(),-.6,.4,.008,.9);else if(i.k==="penguin"&&i.st===1){for(let s=0;s<3;s++)if(Ot()<n*50){let r=Ot()*6.28;Jt.add(1,i.x+Math.sin(r)*.1,e.b[et.at(i.x,i.z)]+.36,i.z+Math.cos(r)*.1,Math.sin(r)*1.7,-.15,Math.cos(r)*1.7,.45,.07,.3)}}else if(i.k==="penguin"&&i.st===2&&Ot()<n*5){let s=i.ice?.[Ot()*i.ice.length|0];s&&be.glint(-4.5+(s[0]%146-.5)*.0625,s[1]+.04,-8+(Math.floor(s[0]/146)-.5)*.0625,[1.2,2,2.6],.045)}}if((Qm-=n)<0){Qm=.28;for(let i of t.gems)i.deep?Ot()<.5&&be.glint(i.x+(Ot()-.5)*.2,e.b[et.at(i.x,i.z)]+.03+.4*Ot()*Ot(),i.z+(Ot()-.5)*.2,[.9,2.3,2.9],.06):Ot()<.16&&e.h[et.at(i.x,i.z)]<.02&&be.glint(i.x+(Ot()-.5)*.12,e.b[et.at(i.x,i.z)]+.03,i.z+(Ot()-.5)*.12,i.v>9?[2.6,1.3,2.4]:[2.8,2.2,1],.055)}(St?St.over:et.won)&&ft.end>.5&&ft.end<24&&Ot()<n*1.5&&be.rocket((Ot()-.5)*6.5,.6,3.2+3.5*Ot(),0,.85+.4*Ot())}}function ja(n){let t=et.W[9].hit,e=Math.max(0,et.t),i=St?St.over:et.won,s=Math.min(1,kh/t),r=Is(),a=jh();if($h=i?s+(1.235-s)*vs(0,13,e-kh):oe==="lobby"?en(.4+.62*e/80,0,1.05):en(e/t,0,1),i||(kh=e),Ad(n),a&&a.pose(performance.now()/1e3,n,!0),St&&performance.now()>jm)try{Ze.shoot(performance.now()/1e3,n,ki<cl*.8)}catch(v){jm=performance.now()+4e3,Ka(v,"small")}let l=oe==="play",o=Pg(n),c=SM.mat.uniforms,h=dl(),d=h?tu():null,u=G.mouse&&G.id===null&&!G.wait,p=l&&!ft.end&&Je<0&&!window.EYE&&G.tab!==6&&!h?.free&&(G.L||G.ghost||u);c.br.value.set(d?d.x:G.x,d?d.z:G.z,h?h.k==="fence"?.52:h.k==="whale"?.5:h.k==="net"?$s(d?d.lv+1:1):h.r+.06:.17,p?1:0),c.brc.value.set(...h?Vh()?kM:FM:Cg[G.tool]),c.gui.value+=((l&&vi===0&&!Rd&&!ft.end?1:0)-c.gui.value)*Math.min(1,n*3),nn.carry=G.ghost&&h&&!d?{k:h.k,x:G.x,z:G.z,a:gg()}:null;for(let v of et.p){let x=Cs[v.id],f=et.at(x.x,x.z),m=et.s.b[f],_=!v.on||!l||tr(v.id)||ft.end>0||Je>=0;Oh.set(v.id,x.x,m+.86,x.z,_?0:1,pe.on&&v.human&&!pe.bots.has(v.id))}Oh.end(bn<Vn?.03:.022),NM(),UM(n);{let v=G.plot>=0?eu(G.plot):null;nn.town.plan={open:l&&!ft.end&&Je<0&&G.tab===6,kind:G.house,at:G.plot,ok:!!v?.ok},n>0&&l&&!ft.end&&(ft.shake=Math.max(ft.shake,nn.wild.shake(r)))}nn.draw(r,n,{guest:r!==et,day:$h,hands:o,carry:nn.carry,focus:Xh,blur:n>0&&ft.ease>0?.7*Tg:0,dull:l&&Je<0&&et.done&&!et.won?vs(0,3,e-et.fell)*.38:0}),Zr.length&&nn.cards(Zr,bn,Vn)}var $h=0,kh=0,Zr=[],jm=0,Kr=0,Yh=0,Ig=0,ul=0,md=0,al=0,tg=0,Zh=!1,OM=(n,t,e)=>{let i=performance.now();if(!e&&i<ul)return;ul=e?i+t*750:0;let s=pt("#news"),[r,a]=String(n).split(`
`);s.innerHTML="<b></b><i></i>",s.firstChild.textContent=r,s.lastChild.textContent=a??"",s.classList.add("on"),document.body.classList.add("told"),clearTimeout(tg),tg=setTimeout(Lg,t*1e3+250)},Lg=()=>{pt("#news").classList.remove("on"),document.body.classList.remove("told")},Bt=(n,t=1.6,e=!1)=>oe==="play"&&!ft.end?OM(n,t,e):gd(n,t,e),gd=(n,t=1.6,e=!1)=>{let i=performance.now();if(!e&&i<ul)return;ul=e?i+t*750:0;let s=pt("#say");s.innerHTML="";for(let[r,a]of String(n).split(`
`).entries()){let l=document.createElement(r?"small":"b");l.textContent=a,s.append(l)}s.style.animationDuration=t+"s",s.classList.remove("on"),s.offsetWidth,s.classList.add("on")},on=n=>{let t=pt("#hint"),e=Zh&&oe==="play";e&&(n="\uC5F0\uACB0\uC744 \uB2E4\uC2DC \uC787\uB294 \uC911\uC774\uC5D0\uC694\u2026"),n&&ue(t,n),t.classList.toggle("off",!n),t.classList.toggle("wait",e)},BM=["\uAC00\uC6B4\uB370 \uD070 \uD0D1","\uC624\uB978\uCABD \uC55E \uD0D1","\uC67C\uCABD \uC55E \uD0D1","\uC624\uB978\uCABD \uB4A4 \uD0D1","\uC67C\uCABD \uB4A4 \uD0D1","\uC131\uBB38","\uC624\uB978\uCABD \uC131\uBCBD","\uC67C\uCABD \uC131\uBCBD","\uB4A4\uCABD \uC131\uBCBD"],ol=n=>en((_n.position.x-n)/5*(ft.mode===2?-1:1),-.8,.8),HM=n=>{let t=n.charCodeAt(n.length-1)-44032;return n+(t>=0&&t<11172&&t%28?"\uC774":"\uAC00")},ai=(n,t)=>{let e=Is();return e.s.b[e.at(n,t)]},eg=ai,ri=[2.8,2,.8],el=[.9,1.9,2.8],ng=[.4,1.5,2.6],Ph=[2.6,1.2,1.9];function Dg(){let n=oe==="play";if(Je>=0){et.events.length=0;return}for(let t of et.events){let e=n&&t.p===et.me,i=t.it,s=t.x??i?.x,r=t.z??i?.z,a=s!==void 0?ai(s,r):0,l=s!==void 0?ol(s):0;switch(t.k){case"wave":if(n){let o=t.w.k==="king";if(lt.wave(o),St&&!o){t.i===10&&Ze.tell(`\uC5F0\uC7A5\uC804\uC774\uC5D0\uC694!
\uBC14\uB2E4\uAC00 \uC810\uC810 \uB192\uC544\uC838\uC694`,2);break}o?gd("\uC655\uD30C\uB3C4\uAC00 \uC640\uC694!",1.9,!0):Bt(`${t.i+1}\uBC88\uC9F8 \uD30C\uB3C4
${Uf[t.w.k]}`,1.7,!0),o&&de([60,60,60,60,140])}break;case"omen":if(n){lt.horn(),de([40,60,40,60,90]);let o=Pi[t.d.k].n;Bt(`${xi(o,"\uC774","\uAC00")} \uC624\uACE0 \uC788\uC5B4\uC694!
${kg(t.d)}`,2.6,!0)}break;case"doom":n&&(t.d.k==="flood"?(lt.wave(!0),Bt("\uB4A4\uCABD\uC5D0\uC11C \uD759\uD0D5\uBB3C\uC774 \uBC00\uB824\uC640\uC694!",1.8,!0)):t.d.k==="tidal"?(lt.wave(!0),Bt("\uBC14\uB2F7\uBB3C\uC774 \uB192\uC774 \uC19F\uC544\uC694!",1.8,!0)):t.d.k==="fire"?(lt.jolt(.8),Bt("\uBE68\uAC04 \uC6D0\uC744 \uB450 \uBC88 \uB204\uB974\uBA74 \uC2DD\uC5B4\uC694",2.4,!0)):t.d.k==="twist"&&Bt("\uD68C\uC624\uB9AC\uB97C \uD1A1\uD1A1 \uB20C\uB7EC \uBC00\uC5B4\uB0B4\uC694",2.4,!0));break;case"jolt":n&&(lt.jolt(1.1-.15*t.i),ft.shake=Math.max(ft.shake,2),de([90,40,120,40,60]));for(let o of et.parts)o.hp>0&&Jt.dust(vt+o.x,o.base+.05,dt+o.z,o.w?4:2,(o.r??.4)+.1,.18,.34);break;case"aim":n&&lt.send("rain");break;case"bolt":nn.wild.strike(s,a+(t.rod?1.15:t.dome?1.4:0),r),Jt.burst(s,a+.05,r,70,.14,2.6),Jt.dust(s,a,r,9,.2,.2,.5),be.spark(s,a+.1,r,26,.12,[2.6,2.4,3.4],.06,1.4,.8),n&&(lt.thunder(l),ft.shake=Math.max(ft.shake,1.25),de([20,20,90]),t.rod?Bt(`\uB4F1\uB300\uAC00 \uBCBC\uB77D\uC744 \uB300\uC2E0 \uB9DE\uC558\uC5B4\uC694!
\uC870\uAC1C +1`,1.6):t.dome?Bt("\uBE44\uB217\uBC29\uC6B8\uC774 \uBCBC\uB77D\uC744 \uD295\uACA8 \uB0C8\uC5B4\uC694!",1.5):t.hit&&Bt(`\uBCBC\uB77D\uC774 \uB5A8\uC5B4\uC84C\uC5B4\uC694!
\uBA3C \uACF3\uC5D0 \uB192\uC740 \uD0D1\uC744 \uC138\uC6B0\uBA74 \uB300\uC2E0 \uB9DE\uC544\uC694`,2));break;case"push":Jt.dust(s,a,r,4,.3,.14,.3),n&&(lt.gust(l),e&&Ii(s,a+.9,r,"\uBC00\uAE30!","team"));break;case"calmed":Jt.dust(s,a,r,16,.5,.26,.4),n&&(lt.gust(l),Bt(t.won?`\uD68C\uC624\uB9AC\uB97C \uBB3C\uB9AC\uCCE4\uC5B4\uC694!
\uC870\uAC1C\uAC00 \uB5A8\uC5B4\uC84C\uC5B4\uC694`:"\uD68C\uC624\uB9AC\uAC00 \uC9C0\uB098\uAC14\uC5B4\uC694",1.6,!0));break;case"spit":n&&(lt.spit(ol(3)),ft.shake=Math.max(ft.shake,.5));break;case"cool":for(let o=0;o<16;o++){let c=Ot()*6.28;Jt.add(0,s+Math.sin(c)*.25,a+.1,r+Math.cos(c)*.25,Math.sin(c)*.3,1.6+1.6*Ot(),Math.cos(c)*.3,.7,.01,.95)}Jt.add(1,s,a+.2,r,0,.8,0,1,.18,.4),n&&(lt.fizz(l,t.c>1),e&&Ii(s,a+.4,r,t.c>1?"\uC2DD\uC5C8\uC5B4\uC694!":"\uD55C \uBC88 \uB354!","team"));break;case"bang":if(t.dome){be.spark(s,a+1,r,30,.3,el,.06,1,.8),n&&lt.burst();break}Jt.burst(s,a+.05,r,t.cool?24:90,.2,t.cool?1:2.8),Jt.dust(s,a,r,t.cool?5:14,.3,.24,.5),t.cool?(Jt.add(1,s,a+.2,r,0,.7,0,1.4,.26,.5),n&&(lt.fizz(l,!1),lt.place("stone"))):(be.spark(s,a+.1,r,46,.16,[4,1.4,.3],.075,2,1),nn.flash[0]=Math.min(.12,nn.flash[0]+.07),nn.flash[1]=Math.min(.05,nn.flash[1]+.025),n&&(lt.boom(l),ft.shake=Math.max(ft.shake,1.35),de([30,20,70])));break;case"passed":for(let o of et.parts)o.hp>0&&o.r&&be.spark(vt+o.x,o.base+o.H,dt+o.z,8,.2,[1.4,2.6,3],.05,.9,1.1);n&&(lt.passed(),Bt(`${xi(Pi[t.d.k].n,"\uC744","\uB97C")} \uC774\uACA8 \uB0C8\uC5B4\uC694!
\uC870\uAC1C +2 \xB7 \uB2E4\uC74C\uC740 \uADC0\uD55C \uD2B9\uC131`,2.2,!0),de([15,40,15,40,40]));break;case"level":if(n&&e){Ls.up(),lt.level(),de([12,30,12,30,40]);let o=Cs[et.me];be.spark(vt,ai(vt,dt-1.2)+.9,dt-1,46,.7,ri,.07,1.5,1.4),(!Ls.auto||!(St?!St.net:!pe.on))&&Bt(`\uB808\uBCA8 ${t.lv}!
\uBCC4\uC744 \uB20C\uB7EC \uD2B9\uC131\uC744 \uACE8\uB77C\uC694`,1.8)}else n&&be.spark(Cs[t.p].x,ai(Cs[t.p].x,Cs[t.p].z)+.3,Cs[t.p].z,14,.15,ri,.05,1,.9);break;case"trait":{let o=qn[t.i];n&&e?(Bt(`${o.n}
${o.w}`,1.7),o.k==="moon"&&lt.ebb(),(o.k==="debt"||o.k==="purse")&&lt.gem(8),be.spark(vt,ai(vt,dt-1.2)+.7,dt-1,40,.8,o.r?o.r>1?Ph:ri:el,.06,1.3,1.2)):n&&pe.on&&Bt(`${Di[t.p]}: ${o.n}`,1.2);break}case"house":{let o=Ye[t.q.b],c=vt+t.q.x,h=dt+t.q.z;if(Jt.dust(c,t.q.base,h,12,o.r+.1,.2,.4),n)if(lt.build(),e){Ii(c,t.q.base+.9,h,o.n,"up");let d=et.near(t.q.plot);d&&setTimeout(()=>Ii(c,t.q.base+.7,h,`\uC774\uC6C3 +${d*25}%`,"team"),1100)}else pe.on&&Bt(`${xi(Di[t.p],"\uC774","\uAC00")} ${xi(o.n,"\uC744","\uB97C")} \uC9C0\uC5C8\uC5B4\uC694`,1.4);break}case"raise":{let o=Ye[t.q.b],c=vt+t.q.x,h=dt+t.q.z;be.spark(c,t.q.base+.3,h,34,.3,ri,.06,1.2,1.2),Jt.dust(c,t.q.base,h,8,o.r+.1,.18,.3),n&&(lt.grow(t.q.lv),e&&(Bt(`${o.n} ${"\u2605".repeat(t.q.lv)}
\uB354 \uD06C\uACE0 \uC138\uC84C\uC5B4\uC694`,1.4),de([12,25,12,25,30])));break}case"era":{let o=et;for(let c=0;c<26;c++)setTimeout(()=>{if(et!==o)return;let h=Ot()*6.28,d=.5+.9*Ot();be.spark(vt+Math.sin(h)*d,.4+1.6*Ot(),dt+Math.cos(h)*d,6,.2,c%3?ri:Ph,.06,1,1.4)},70*c);for(let c of et.parts)c.w&&Jt.dust(vt+c.x,c.base,dt+c.z,5,(c.r??.3)+.1,.2,.34);n&&(lt.era(),al=1.7,gd(`${ka[t.e]}!`,2,!0),setTimeout(()=>{et===o&&oe==="play"&&Bt(`\uC131\uC774 \uB354 \uD06C\uACE0 \uD2BC\uD2BC\uD574\uC84C\uC5B4\uC694
\uC870\uAC1C +3`,1.8,!0)},1500),de([30,50,30,50,120]));break}case"ruin":Jt.dust(s,a+.1,r,14,.3,.22,.45),Jt.burst(s,a+.1,r,50,.25,1.4),n&&(lt.fall(.6),ft.shake=Math.max(ft.shake,.9),Bt(`${xi(Ye[t.q.b].n,"\uC774","\uAC00")} \uBB34\uB108\uC84C\uC5B4\uC694`,1.5));break;case"earn":{let o=vt+t.q.x,c=dt+t.q.z;be.spark(o,t.q.base+t.q.H,c,5,.08,ri,.04,.7,.9),e&&(lt.earn(ol(o)),Ii(o,t.q.base+t.q.H+.15,c,"+"+t.v,"sh"));break}case"rent":e&&(lt.shell(2),Bt(`\uC870\uAC1C \uC774\uC790
\uC870\uAC1C +${t.v}`,1.3));break;case"rise":Jt.crumbs(s,a,r,14,.7,.7),be.spark(s,a+.1,r,12,.12,[1.4,2.6,1.5],.05,.8,.9),n&&lt.block(3,l,.7);break;case"stab":be.spark(s,a+.12,r,5,.06,[1,2.4,2.6],.04,.5,.4),n&&lt.hit(l);break;case"brave":for(let o of et.parts)o.hp>0&&o.w&&be.spark(vt+o.x,o.base+o.H*.4,dt+o.z,22,o.r??.3,[3,1.6,.9],.07,1.6,1.4);n&&(lt.era(),Bt(`\uB9C8\uC9C0\uB9C9 \uC6A9\uAE30!
\uC131\uC774 \uB418\uC0B4\uC544\uB098\uACE0 \uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694`,2.4,!0),de([60,60,60,60,160]));break;case"part":Jt.dust(s,a+.2,r,22,.35,.26,.5),Jt.burst(s,a+.2,r,90,.3,2),n&&(lt.fall(1),ft.shake=1.5,de([70,40,90]),(!St||t.i===0)&&Bt(`${HM(BM[t.i])} \uBB34\uB108\uC84C\uC5B4\uC694!`,2,!0));break;case"kept":n&&(lt.kept(),St||Bt(`\uC644\uBCBD\uD558\uAC8C \uB9C9\uC558\uC5B4\uC694!
\uC870\uAC1C +${2+2*(Ke().has.glad??0)}`,1.7,!0),de([15,40,15]));for(let o of et.parts)o.r&&be.spark(vt+o.x,o.base+o.H,dt+o.z,7,.2,ri,.05,.7);break;case"block":md++,Jt.crumbs(s,a+.06,r,10,.7,.7),Jt.dust(s,a,r,1,.1,.1,.2),n&&lt.block(e?md:0,l,e?1:.35);break;case"stud":n&&lt.stud(l);break;case"shed":for(let o=0;o<3;o++)Jt.crumbs(s,a+.05,r,4,.9,.7);break;case"torn":Jt.burst(s,a+.05,r,26,.5,.9),n&&(lt.snap(),Bt("\uD574\uCD08 \uADF8\uBB3C\uC774 \uB04A\uC5B4\uC84C\uC5B4\uC694",1.3));break;case"poor":e&&(lt.no(),Bt("\uC870\uAC1C\uAC00 \uBAA8\uC790\uB77C\uC694",1.2));break;case"firm":be.spark(s,a+.1,r,t.hard?5:2,.1,ri,.034,.35,.8);break;case"sun":{let o=[...et.blocks].sort((h,d)=>h.x-d.x),c=et;o.forEach((h,d)=>setTimeout(()=>{et===c&&be.spark(h.x,ai(h.x,h.z)+.1,h.z,7,.1,d%3?ri:[3,2.6,1.6],.055,.8,1.1)},26*d)),al=1.7,n&&(lt.sun(),Bt(`\uBCBD\uC774 \uB2E8\uB2E8\uD574\uC84C\uC5B4\uC694!
\uB530\uB73B\uD55C \uD587\uC0B4 \uB355\uBD84\uC774\uC5D0\uC694`,1.8,!0));break}case"ready":e&&t.t<2&&t.h>.12&&(t.t?Yh=Math.max(Yh,t.h):Kr=Math.max(Kr,t.h),Ii(s,a+(t.t?.12:.3),r,`${Math.round(Math.min(t.h,t.t?Ff:ns)*20)*5} cm`,"up"));break;case"stuck":n&&(lt.trap(l),Ig++||Bt(`\uAC8C\uAC00 \uAE4A\uC740 \uB3C4\uB791\uC5D0 \uBE60\uC84C\uC5B4\uC694!
\uBB3C\uC774 \uCC28\uAE30 \uC804\uC5D0 \uB20C\uB7EC \uCAD3\uC544\uC694`,2)),Jt.crumbs(s,a+.05,r,8,.8,.8);break;case"crumble":Jt.crumbs(s,a+.12,r,18,.8,.8),n&&lt.crumble(l);break;case"gift":e&&(pt("#purse").classList.remove("hop"),pt("#purse").offsetWidth,pt("#purse").classList.add("hop"));break;case"shell":e&&(lt.shell(t.v),de(10),Ii(s,a+.2,r,"+"+t.v,"sh")),Jt.crumbs(s,a+.02,r,7,.9,.5),be.spark(s,a+.05,r,5,.05,ri,.03);break;case"gem":be.spark(s,a+.08,r,26,.1,t.v>9?Ph:ri,.055,1.1,1.1),Jt.crumbs(s,a+.03,r,22,1.3,.8),e&&(lt.gem(t.v),de([15,30,25]),Ii(s,a+.3,r,"+"+t.v,"sh big"),Bt(t.more?`\uC870\uAC1C +${t.v}!
\uB354 \uAE4A\uC740 \uACF3\uC774 \uB610 \uBC18\uC9DD\uC5EC\uC694`:`\uBAA8\uB798 \uC18D \uBCF4\uBB3C!
\uC870\uAC1C +${t.v}`,t.more?2:1.4));break;case"tap":Jt.crumbs(s,a+.06,r,9,1,.8),be.spark(s,a+.1,r,4,.05,[2.6,1.8,1],.035,.4,.4),n&&lt.hit(l);break;case"beaten":be.spark(s,a+.12,r,t.c.k===2?50:10,t.c.k===2?.4:.08,ri,t.c.k===2?.08:.04,.9),n&&(lt.shoo(t.c.k===2),t.c.k===2&&((!St||t.c.foe>=0)&&Bt(St?`\uB300\uC655\uAC8C\uB97C \uBB3C\uB9AC\uCCE4\uC5B4\uC694!
\uC870\uAC1C +8`:`\uB300\uC655\uAC8C\uB97C \uBB3C\uB9AC\uCCE4\uC5B4\uC694!
\uBAA8\uB450\uC5D0\uAC8C \uC870\uAC1C +8`,2,!0),ft.shake=.8),(e||t.c.k===2)&&t.v&&Ii(s,a+.3,r,"+"+t.v,"sh"));break;case"crab":n&&(lt.crab(l),t.c.k===2&&(Bt(St&&t.c.foe>=0?`${St.F[t.c.foe].name}\uC758 \uB300\uC655\uAC8C!
\uC5EC\uB7EC \uBC88 \uB20C\uB7EC \uBB3C\uB9AC\uCCD0\uC694`:`\uB300\uC655\uAC8C\uAC00 \uC62C\uB77C\uC640\uC694!
\uC5EC\uB7EC \uBC88 \uB20C\uB7EC \uBB3C\uB9AC\uCCD0\uC694`,2.4,!0),de([90,60,90]),ft.shake=1)),Jt.burst(s,a+.1,r,t.c.k===2?60:12,.15*(t.c.k+1),1.4);break;case"place":{let o=i.k;o==="stone"||o==="tetra"?setTimeout(()=>{Jt.burst(s,a,r,34,.22,1.2),Jt.dust(s,a,r,6,.25,.18,.35),n&&(ft.shake=Math.max(ft.shake,.45))},300):o==="tower"?setTimeout(()=>{Jt.dust(s,a+.1,r,8,.28,.18,.34),Jt.crumbs(s,a+.4,r,24,.6,.8)},700):(Jt.crumbs(s,a+.08,r,20,.9,1),be.spark(s,a+.15,r,12,.15,ri,.042,.7)),n&&(lt.place(o),e&&(i.c&&Ii(s,a+.5,r,"\u2212"+i.c,"pay"),de(20)));break}case"grow":be.spark(s,a+.2,r,30,.22,ri,.055,1.1,1.2),Jt.dust(s,a,r,5,.25,.15,.25),n&&(lt.grow(i.lv),e&&(Bt(`${Le[i.i].n} ${"\u2605".repeat(i.lv)}
\uB354 \uD06C\uACE0 \uC138\uC84C\uC5B4\uC694`,1.4),de([12,25,12,25,30])));break;case"heal":for(let o of et.parts)o.hp>0&&(be.spark(vt+o.x,o.base+o.H*.35,dt+o.z,12,o.r??.3,[1.1,2.7,1.3],.05,1.2,1.1),Jt.dust(vt+o.x,o.base+o.H*.5,dt+o.z,3,.3,.2,.25));n&&(lt.heal(),Bt("\uC131\uC774 \uB2E4\uC2DC \uD2BC\uD2BC\uD574\uC84C\uC5B4\uC694",1.4));break;case"dome":for(let o=0;o<40;o++){let c=Ot()*6.28,h=Ot();be.spark(vt+Math.sin(c)*1.5*Math.sqrt(1-h*h),.2+1.5*h,dt+Math.cos(c)*1.5*Math.sqrt(1-h*h),1,.02,o%2?Ph:el,.05,.4,1.3)}n&&(lt.dome(),Bt(`\uBE44\uB217\uBC29\uC6B8\uC774 \uC131\uC744 \uAC10\uC2F8\uC694
13\uCD08 \uB3D9\uC548 \uC548\uC804\uD574\uC694`,1.8,!0));break;case"burst":for(let o=0;o<46;o++){let c=Ot()*6.28,h=Ot(),d=Math.sqrt(1-h*h);Jt.add(0,vt+Math.sin(c)*1.5*d,.25+1.45*h,dt+Math.cos(c)*1.5*d,Math.sin(c)*d*.7,.3,Math.cos(c)*d*.7,.7,.012,.8)}n&&lt.burst();break;case"ebb":for(let o=0;o<30;o++)be.spark((Ot()-.5)*7,.08,-3.4+1.6*Ot(),1,.1,ng,.07,.6,1.5);n&&(lt.ebb(),Bt(`\uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694
25\uCD08 \uB3D9\uC548 \uC595\uC544\uC838\uC694`,1.8,!0));break;case"trap":Jt.burst(s,a,r,18,.2,1.1),n&&lt.trap(l);break;case"squirt":{let o=Math.hypot(t.x-i.x,t.z-i.z),c=ai(i.x,i.z)+.2,h=.22+o*.1;for(let d=0;d<26;d++){let u=.9+.18*Ot();Jt.add(0,i.x,c,i.z,(t.x-i.x)/h*u+(Ot()-.5)*.25,3.3*h+(a+.05-c)/h+.2*Ot(),(t.z-i.z)/h*u+(Ot()-.5)*.25,.7,.008+.012*Ot(),.95)}setTimeout(()=>{Jt.burst(t.x,a+.05,t.z,14,.06,.9)},h*1e3),n&&lt.squirt(l);break}case"swoop":Jt.crumbs(s,a+.05,r,20,1.2,.9),n&&lt.gull(.8,l);break;case"grab":n&&lt.grab(l);break;case"throw":Jt.burst(s,a+.1,r,16,.1,1.2),n&&lt.throw_(l);break;case"pearl":be.spark(s,a+.14,r,7,.04,[2.4,2,2.2],.045,.9,1),e&&(lt.pearl(l),Ii(s,a+.35,r,"+"+i.lv,"sh"));break;case"breath":n&&lt.breath(l);break;case"ice":be.spark(s,a+.2,r,34,.6,el,.055,.6,1.2),n&&lt.ice(l);break;case"thaw":for(let o=0;o<24;o++){let c=Ot()*6.28,h=.6*Math.sqrt(Ot());Jt.add(0,s+Math.sin(c)*h,a+.2,r+Math.cos(c)*h,(Ot()-.5)*.7,.5+.7*Ot(),(Ot()-.5)*.7,.6,.012,.9)}n&&lt.crack(l);break;case"gulp":n&&lt.gulp(l);break;case"spout":be.spark(s,a+.5,r,10,.1,ng,.05,1.8,1),n&&lt.spout(l);break;case"snap":Jt.burst(s,i.y+.3,r,30,.4,1.4),n&&(lt.snap(),Bt("\uB098\uBB34\uD310\uC774 \uBD80\uB7EC\uC84C\uC5B4\uC694",1.3));break;case"over":n&&!(St&&t.won)&&Og();break;case"shield":n&&(lt.shield(),Bt(`\uAC70\uC6B8\uC870\uAC1C\uAC00 \uC9C0\uCF1C \uC918\uC694
\uB2E4\uC74C \uACF5\uACA9\uC744 \uB3CC\uB824\uBCF4\uB0B4\uC694`,1.7,!0)),be.spark(vt,eg(vt,dt-1.35)+.5,dt-1.4,26,.3,el,.06,.9,1.1);break;case"mirror":n&&(lt.mirror(),ft.shake=Math.max(ft.shake,.5),de([20,40,60])),be.spark(vt,eg(vt,dt-1.35)+.55,dt-1.5,60,.35,[1.6,2.6,3],.075,1.2,1.1);break;case"sits":n&&lt.gull(1,l);break;case"took":if(n){lt.took(),pt("#purse").classList.remove("hop"),pt("#purse").offsetWidth,pt("#purse").classList.add("hop");let o=pt("#purse").getBoundingClientRect();zg(o.left+33,o.top-6,"\u22121","pay")}break;case"chased":n&&(lt.gull(1,l),lt.hit(l),Bt(t.v?`\uB3C4\uB451\uC744 \uCAD3\uC558\uC5B4\uC694!
\uC870\uAC1C ${t.v}\uAC1C\uB97C \uB418\uCC3E\uC558\uC5B4\uC694`:"\uB3C4\uB451\uC744 \uCAD3\uC558\uC5B4\uC694!",1.5)),Jt.crumbs(s,a+1.1,r,14,.8,.8),be.spark(s,a+1.1,r,14,.2,ri,.05,.6);break;case"stolen":n&&t.v&&Bt(`${St?.F[t.from]?.name??""}\uC5D0\uAC8C
\uC870\uAC1C ${t.v}\uAC1C\uB97C \uBE7C\uC557\uACBC\uC5B4\uC694`,1.6);break;case"dry":n&&Bt(`\uBE44\uAC00 \uADF8\uCCE4\uC5B4\uC694
\uBCBD\uC740 \uB2E4\uC2DC \uAD73\uC5B4\uC694`,1.4);break;case"gave":if(n){let o=t.to===et.me,c=Cs[t.to];be.spark(c.x,ai(c.x,c.z)+.3,c.z,14,.12,ri,.05,.9),Ii(c.x,ai(c.x,c.z)+.5,c.z,"+"+t.v,"sh"),o?(lt.shell(2),de([10,30,10]),Bt(`${xi(Di[t.p],"\uC774","\uAC00")} \uC870\uAC1C\uB97C \uC92C\uC5B4\uC694
\uC870\uAC1C +${t.v}`,1.5,!0)):e&&(lt.shell(1),Bt(`${Di[t.to]}\uC5D0\uAC8C \uC870\uAC1C ${t.v}\uAC1C\uB97C \uC92C\uC5B4\uC694`,1.3))}break;case"team":be.spark(s,a+.25,r,18,.2,[1.4,2.8,1.6],.05,1,.9),n&&(e||et.p.some(o=>tr(o.id)&&o.team))&&(lt.team(),Ii(s,a+.5,r,"\uD798 \uD569\uCE58\uAE30!","team"));break}}et.events.length=0}be.bang=n=>{oe==="play"&&lt.bang(ol(n.x),n.k)};var Ii=(n,t,e,i,s="")=>{let[r,a]=zi(n,t,e);zg(r,a,i,s)},zg=(n,t,e,i="")=>{let s=document.createElement("b");s.className="pop "+i,s.textContent=e,s.style.left=n+"px",s.style.top=t+"px",pt("#pops").append(s),setTimeout(()=>s.remove(),1e3)},Kh=Pa(77);function ig(){if(oe==="lobby"){for(let n of et.p)if(n.on){let t=Wa(et,n,.8,Kh);if(t)for(let e of t)et.act(e)}}return et.step()}function nu(n,t){if(Ls.frozen){St&&St.hold(!0);return}if(St){St.hold(!1);let i=St.steps(t);for(let s=0;s<i&&et.step();s++);nb(St.read(et.events));return}if(pe.on){pe.help();let i=pe.steps(t);for(let s=0;s<i&&ig();s++)pe.stepped();return}il+=n*Bn;let e=0;for(;il>=On&&e++<14;)il-=On,ig();e>=14&&(il=0)}var re={pc:pt("#pc"),bar:pt("#hpb"),nx:pt("#nx"),nk:pt("#nk"),nh:pt("#nh"),ns:pt("#ns"),dir:pt("#dir"),sh:pt("#shn"),list:pt("#ranks"),ring:pt("#pay"),sun:pt("#sun"),dial:pt("#dial"),next:pt("#next"),undo:pt("#undo"),len:pt("#len"),king:pt("#king")},VM=Array.from({length:21},()=>{let n=document.createElement("i");return n.className="hp",n.style.display="none",n.innerHTML="<u></u>",pt("#hps").append(n),n}),_r=document.createElement("i");_r.className="hp kb";_r.style.display="none";_r.innerHTML="<u></u>";pt("#hps").append(_r);var sg=0,rg=0,sl=99,$r=1,vi=0,En=0,Rd=!1,Ih=0,ld=0,xd=0;pt("#dots").innerHTML=Array.from({length:10},(n,t)=>{let e=(-90+36*t)*Math.PI/180;return`<circle cx="${(44+35.5*Math.cos(e)).toFixed(1)}" cy="${(44+35.5*Math.sin(e)).toFixed(1)}" r="3.6"/>`}).join("");var GM=[...pt("#dots").children],cd=[];function WM(){let n=et.order,t=et.people>1;if(re.list.hidden=!t,!!t){for(;cd.length<n.length;){let e=document.createElement("li");e.innerHTML="<i></i><span></span><b></b>",e.onclick=()=>qM(e.who),re.list.append(e),cd.push(e)}cd.forEach((e,i)=>{let s=n[i];e.hidden=!s,s&&(e.who=s.id,e.className=tr(s.id)?"me":"",e.firstChild.style.background=Gr[s.id],ue(e.children[1],Di[s.id]),ue(e.children[2],String(Math.round(s.score))))})}}function qM(n){if(!(n===void 0||tr(n)||!pe.on||et.done)){if(lt.start(),Ke().shells<Br){lt.no(),Bt(`\uC870\uAC1C\uAC00 ${Br-Ke().shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);return}et.p[n]?.on&&(li({k:"g",p:et.me,i:n,x:0,z:0}),de(14),an.set("cs-gift",1))}}var XM={left:"M20 20 6 6M6 15V6h9",right:"M4 20 18 6M9 6h9v9",cross:"M3 19l7-7M4 12h6v6M21 19l-7-7M20 12h-6v6",twin:"M12 21V9M6 14l6-6 6 6M7 6l5-4 5 4",three:"M6 15l6-5 6 5M6 9.500l6-5 6 5M6 20.500l6-5 6 5",king:"M12 22V4M4 12l8-9 8 9"},ag="M12 21V5M5 12l7-7 7 7";function $M(n){let t=et,e=Ke(),i=t.t,s=t.W;if($r+=(t.hp-$r)*Math.min(1,n*6),(sg-=n)<0){sg=.1;let l=Math.round($r*100);ue(re.pc,String(l)),re.bar.style.transform=`scaleX(${$r.toFixed(3)})`,re.pc.parentNode.className="st"+($r<.4?" bad":$r<.62?" mid":"");let o=s.findIndex(d=>d.hit>i);GM.forEach((d,u)=>d.setAttribute("class",o<0||u<o?"did":u===o?"now":"")),WM();{let d=o<0||o>9?9:o,u=d?s[d-1].hit:0;re.sun.style.transform=`rotate(${((d-1+en((i-u)/(s[d].hit-u),0,1))*36).toFixed(1)}deg)`}YM(i);let c=fh(t),h=re.next.classList.contains("doom");if(!!c!==h&&(re.next.classList.toggle("doom",!!c),pt("#dic").hidden=!c),re.dial.classList.toggle("night",i>s[9].hit*.86),St&&(ue(pt("#lvn"),`${St.alive}\uBA85 \uB0A8\uC74C`),G.item>=0&&Le[G.item].tab===5&&Le[G.item].k!=="mirror"&&ue(dd.children[2],Sg())),c){let d=i>=c.t,u=Math.max(0,Math.ceil(((d?c.e:c.t)-i)/Bn));ue(re.nx,d?"\uC7AC\uD574!":"\uC7AC\uD574 \uC608\uBCF4"),ue(re.nk,Pi[c.k].n),ue(re.nh,kg(c)),ue(re.ns,String(u)),re.dic!==c.k&&(re.dic=c.k,pt("#dic").style.cssText=/style="([^"]*)"/.exec(er(50+Object.keys(Pi).indexOf(c.k)))[1]),re.next.classList.toggle("soon",!d&&u<=5),re.next.classList.remove("king")}else if(o<0)ue(re.nx,"\uB9C8\uC9C0\uB9C9 \uD30C\uB3C4\uC608\uC694"),ue(re.nk,"\uB05D\uAE4C\uC9C0 \uBC84\uD168\uC694"),ue(re.nh,""),ue(re.ns,""),re.dir.setAttribute("d",ag);else{let d=s[o],u=Math.max(0,Math.ceil((d.hit-i)/Bn));ue(re.nx,o>9?"\uC5F0\uC7A5\uC804":`${o+1}\uBC88\uC9F8 \uD30C\uB3C4`),ue(re.nk,Uf[d.k]),ue(re.nh,Kp[d.k]),ue(re.ns,String(u)),re.dir.setAttribute("d",XM[d.k]??ag),re.next.classList.toggle("soon",u<=5),re.next.classList.toggle("king",d.k==="king")}ue(re.sh,String(e.shells)),hl.forEach(({e:d,q:u})=>{if(!u.c)return;let p=u.sand?u.c:u.house?t.rent(e,u.i):t.cost(e,u.i);ue(d.lastChild,p?String(p):"\uACF5\uC9DC"),d.classList.toggle("fine",p<u.c),d.classList.toggle("no",e.shells<p),u.house&&d.classList.toggle("lock",u.late>t.era||!!u.max&&t.houses().filter(v=>v.b===u.i).length>=u.max)}),re.undo.hidden=!e.jobs.length,dd.classList.toggle("poor",G.item>=0?e.shells<t.cost(e,G.item):G.house>=0&&!(Ye[G.house].late>t.era)&&e.shells<t.rent(e,G.house)),G.house>=0&&Ye[G.house].late&&pl(),KM(.1)}re.ring.style.strokeDasharray=`${(en(e.pay/mh,0,1)*100).toFixed(1)} 100`;let r=t.parts.filter(l=>l.hp>0&&l.hp<.9&&l.hurt>0).sort((l,o)=>l.hp-o.hp).slice(0,5);t.parts.forEach((l,o)=>{let c=VM[o],h=r.includes(l);if(l.show=Math.max(0,Math.min(1.6,(l.show??0)+(h?n*8:-n))),l.show<=0){c.style.display="none";return}let[d,u]=zi(vt+l.x,l.base+l.H*(.35+.65*l.hp)+.12,dt+l.z);c.style.display="",c.style.opacity=Math.min(1,l.show),c.style.transform=`translate(${d.toFixed(1)}px,${u.toFixed(1)}px)`,c.firstChild.style.transform=`scaleX(${l.hp.toFixed(2)})`,c.className="hp"+(l.hp<.4?" bad":"")});let a=t.crabs.find(l=>l.k===2&&l.st<5);if(a){let[l,o]=zi(a.x,ai(a.x,a.z)+.62,a.z);_r.style.display="",_r.style.transform=`translate(${l.toFixed(1)}px,${o.toFixed(1)}px)`,_r.firstChild.style.transform=`scaleX(${en(a.hp/a.max,0,1).toFixed(3)})`}else _r.style.display="none";if(G.L&&G.way>.08||G.ghost){let[l,o]=zi(G.x,ai(G.x,G.z)+.1,G.z),c=G.ghost?tu():null;re.len.hidden=!1,re.len.style.transform=`translate(${en(l,84,bn-84).toFixed(0)}px,${Math.max(110,o-(G.ghost?74:58)).toFixed(0)}px) translate(-50%,-50%)`,re.len.classList.remove("site");let h=G.L&&G.tool<2&&!G.mend?ZM():null,d=h?.[0]??(G.L?`${G.way.toFixed(1)} m`:c?`${Le[G.item].n} ${"\u2605".repeat(c.lv+1)}`:Le[G.item].n),u=h?.[1]??(G.L?G.tool===3?e.shells<Hr(G.L)?`\uC870\uAC1C ${Hr(G.L)-e.shells}\uAC1C \uBD80\uC871`:`\uC190\uC744 \uB5BC\uBA74 \uBD99\uC5EC\uC694 \xB7 \uC870\uAC1C ${Hr(G.L)}`:[G.mend?"\uC190\uC744 \uB5BC\uBA74 \uACE0\uCCD0\uC694":"\uC190\uC744 \uB5BC\uBA74 \uC313\uC544\uC694","\uC190\uC744 \uB5BC\uBA74 \uD30C\uC694","\uC190\uC744 \uB5BC\uBA74 \uB2E4\uC838\uC694"][G.tool]:e.shells<rl()?`\uC870\uAC1C ${rl()-e.shells}\uAC1C \uBD80\uC871`:Vh()?c?`\uC190\uC744 \uB5BC\uBA74 \uD0A4\uC6CC\uC694 \xB7 \uC870\uAC1C ${rl()}`:"\uC190\uC744 \uB5BC\uBA74 \uB193\uC544\uC694":Le[G.item].sea?"\uBC14\uB2E4 \uC704\uB85C \uC62E\uACA8\uC694":"\uB2E4\uB978 \uC790\uB9AC\uB85C \uC62E\uACA8\uC694");ue(re.len.firstChild,d),ue(re.len.lastChild,u),re.len.classList.toggle("no",G.ghost?!Vh():G.tool===3&&e.shells<Hr(G.L))}else if(G.plot>=0&&G.tab===6&&G.house>=0){let l=eu(G.plot),o=Ye[G.house],c=l.q,h=t.near(G.plot),[d,u]=zi(vt+c.x,(l.up?c.base+c.H:t.s.b[t.at(vt+c.x,dt+c.z)])+.1,dt+c.z);re.len.hidden=!1,re.len.style.transform=`translate(${en(d,u<340&&bn<Vn?134:92,bn-92).toFixed(0)}px,${Math.max(112,u-46).toFixed(0)}px) translate(-50%,-50%)`,ue(re.len.firstChild,l.up&&l.site?`${o.n} ${"\u2605".repeat(c.lv+1)}`:l.up?Ye[c.b].n:o.n),ue(re.len.lastChild,l.site?e.shells<l.c?`\uC870\uAC1C ${l.c-e.shells}\uAC1C \uBD80\uC871`:`${l.up?"\uD0A4\uC6CC\uC694":"\uC9C0\uC5B4\uC694"} \xB7 \uC870\uAC1C ${l.c}${h?` \xB7 \uC774\uC6C3 +${h*25}%`:""}`:l.up?c.b===G.house?"\uB2E4 \uCEF8\uC5B4\uC694":"\uC774\uBBF8 \uC9C0\uC740 \uB545\uC774\uC5D0\uC694":o.late>t.era?`${ka[o.late]}\uBD80\uD130 \uC9C0\uC5B4\uC694`:o.sea?"\uBC14\uB2E4 \uCABD \uB545\uC5D0\uB9CC \uC9C0\uC5B4\uC694":"\uD558\uB098\uB9CC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694"),re.len.classList.toggle("no",!l.ok)}else re.len.hidden=!0;if(i<0||(pe.on||St)&&t.n===0){let l=Math.ceil(-(St?St.time():pe.on?pe.time():i));l!==sl&&l>0&&l<4&&(sl=l,pt("#cd").hidden=!1,ue(pt("#cd"),String(l)),lt.beep(!1))}else sl<99&&(sl=99,pt("#cd").hidden=!0,lt.beep(!0))}var kg=n=>n.k==="storm"?`${n.a>0?"\uC624\uB978\uCABD":"\uC67C\uCABD"} \uBCBD\uC744 \uB2E4\uC838\uC694`:Pi[n.k].w,og=0;function YM(n){let t=et,e=t.W;(og!==t.D.length||!pt("#marks").children.length!=!t.D.length)&&(og=t.D.length,pt("#marks").innerHTML=t.D.map(i=>{let s=e.findIndex(a=>a.hit>i.t);s<0&&(s=10);let r=(-90+36*(s-.5))*Math.PI/180;return`<path d="M-4.4 3.200 0-4.600 4.400 3.200Z" transform="translate(${(44+35.5*Math.cos(r)).toFixed(1)} ${(44+35.5*Math.sin(r)).toFixed(1)})"/>`}).join("")),[...pt("#marks").children].forEach((i,s)=>{let r=t.D[s];i.setAttribute("class",n>r.e?"did":n>r.w?"now":"")})}var ZM=()=>{let n=G.tool,t=Md(G.L.length>1?Wh([...G.L,[G.x,G.z]]):G.L),e=et.along(t,n);if(e<.17)return null;let i=n?t.reduce((a,[l,o])=>a+et.depth(l,o),0)/t.length:ns,s=Math.min(i,e+(n?.4:.28)),r=a=>Math.round(a*20)*5;return e>i-.07?[n?"\uAC00\uC7A5 \uAE4A\uC5B4\uC694":"\uAC00\uC7A5 \uB192\uC544\uC694",`${r(Math.min(e,i))} cm`]:[`${n?"\uAE4A\uC774":"\uB192\uC774"} ${r(s)} cm`,n?"\uC190\uC744 \uB5BC\uBA74 \uB354 \uAE4A\uAC8C \uD30C\uC694":"\uC190\uC744 \uB5BC\uBA74 \uB354 \uB192\uC5EC\uC694"]},lg=+(an.get("cs-town")??0),cg=0,Fg=(n,t)=>lg||!t||G.id!==null||et.t<34?"":(cg+=n,et.houses().length||cg>22?(lg=1,an.set("cs-town",1),""):G.tab===6?"\uBE5B\uB098\uB294 \uB545\uC744 \uB204\uB974\uBA74 \uBAA8\uB798 \uAC74\uBB3C\uC774 \uC9C0\uC5B4\uC838\uC694":"\u2018\uB3C4\uC2DC\u2019\uC5D0\uC11C \uC131 \uC606\uC5D0 \uBAA8\uB798 \uAC74\uBB3C\uC744 \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694"),$a=+(an.get("cs-high")??0),Lh=0,Ng=(n,t)=>{if($a>1||!t||G.id!==null)return"";let e=et,i=$a?Yh>.5:Kr>.45;return!$a&&!i&&!e.blocks.some(s=>tr(s.p)||e.vs)?"":(Lh+=n,i||Lh>11?($a++,Lh=0,an.set("cs-high",$a),""):Lh<1.5?"":$a?"\u2018\uD30C\uAE30\u2019\uB85C \uAC19\uC740 \uACF3\uC744 \uB610 \uD30C\uBA74 \uB354 \uAE4A\uC5B4\uC838\uC694":"\uBCBD \uC704\uC5D0 \uB610 \uADF8\uC73C\uBA74 \uB354 \uB192\uC544\uC838\uC694")};function KM(n){if(St)return ab(n);let t=et,e=Ke(),i=t.wave<0||t.t>t.W[t.wave].hit+1.5;if(En+=n,t.crabs.some(a=>a.st===2)&&e.crabs<3){on("\uAC8C\uB97C \uD1A1\uD1A1 \uB20C\uB7EC \uCAD3\uC544\uB0B4\uC138\uC694!");return}if(pe.on&&!an.get("cs-gift")&&t.t>37&&t.t<58){on(t.t<47?"\uCE5C\uAD6C\uC640 \uBD99\uC5B4\uC11C \uC313\uC73C\uBA74 \uB354 \uBE68\uB77C\uC694":"\uC21C\uC704\uC5D0\uC11C \uC774\uB984\uC744 \uB204\uB974\uBA74 \uC870\uAC1C\uB97C \uC120\uBB3C\uD574\uC694");return}if(Rd){on(Ng(n,i&&t.t>4)||Fg(n,i));return}let r=()=>{vi++,En=0,xd=G.put??0};if(vi===0)on(G.L?"\uC190\uC744 \uB5BC\uBA74 \uBCBD\uC774 \uC313\uC5EC\uC694":"\uC810\uC120\uC744 \uB530\uB77C \uC190\uAC00\uB77D\uC73C\uB85C \uADF8\uC5B4 \uBCF4\uC138\uC694"),(e.built>.05||e.jobs.length||En>24)&&r();else if(vi===1&&En<6)on(e.jobs.length||Kr>.45?"":En>1?"\uBCBD \uC704\uC5D0 \uB610 \uADF8\uC73C\uBA74 \uB354 \uB192\uC544\uC838\uC694":"");else if(vi===1)on(En>6.4?G.tab===0?"\uC870\uAC1C\uB85C \u2018\uBB3C\uB9C9\uC774\u2019\uC5D0\uC11C \uD558\uB098 \uACE8\uB77C \uBCF4\uC138\uC694":G.item<0?"\uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uAC78 \uD558\uB098 \uB204\uB974\uC138\uC694":dl().free?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uC368\uC694":"\uB193\uACE0 \uC2F6\uC740 \uACF3\uC744 \uB204\uB974\uC138\uC694":""),((G.put??0)>xd||En>32)&&r();else if(vi===2)on(i&&En>1.5?t.shells.length&&En>6?"\uB5A0\uBC00\uB824 \uC628 \uC870\uAC1C\uB294 \uB20C\uB7EC\uC11C \uC8FC\uC6B0\uC138\uC694":"\uC870\uAC1C\uB294 \uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC800\uC808\uB85C \uBAA8\uC5EC\uC694":""),En>11&&r();else if(vi===3)on(i&&En>2?"\uBC18\uC9DD\uC774\uB294 \uBAA8\uB798\uB97C \u2018\uD30C\uAE30\u2019\uB85C \uD30C\uBA74 \uC870\uAC1C\uAC00 \uB098\uC640\uC694":""),En>12&&r();else if(vi===4)on(i&&En>3?G.tab===6?"\uBE5B\uB098\uB294 \uB545\uC744 \uB204\uB974\uBA74 \uBAA8\uB798 \uAC74\uBB3C\uC774 \uC9C0\uC5B4\uC838\uC694":"\u2018\uB3C4\uC2DC\u2019\uC5D0\uC11C \uC131 \uC606\uC5D0 \uBAA8\uB798 \uAC74\uBB3C\uC744 \uC9C0\uC5B4 \uBCF4\uC138\uC694":""),(t.houses().length||En>26)&&r();else if(vi===5)on(i&&En>5?t.houses().length?"\uAC74\uBB3C\uC744 \uC774\uC6C3\uD558\uAC8C \uC9C0\uC73C\uBA74 \uB354 \uC138\uC838\uC694":"\uAC19\uC740 \uAC78 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uB354 \uD06C\uACE0 \uC138\uC838\uC694":""),En>13&&r();else if(vi===6){let a=t.parts.some(l=>l.hp>0&&l.hp<.8);on(a?"\uAE4E\uC778 \uC131\uBCBD\uC5D0 \uC120\uC744 \uADF8\uC73C\uBA74 \uB2E4\uC2DC \uACE0\uCCD0\uC838\uC694":""),a?En>7&&(r(),an.set("cs-ok2",1)):En=0}else on("")}function JM(n){let t=Is(),e=t.s,i=oe==="play";if((rg-=n)>0)return;rg=.07;let s=0,r=0,a=0,l=0,o=0;for(let h=60;h<176;h+=5)for(let d=4;d<142;d+=6){let u=h*146+d,p=e.h[u];if(p<.004)continue;let v=.5*(e.v[u]+e.v[u-146]),x=Math.min(p,.2)*Math.abs(v);v>.25?(r+=x,l-=x*(d-72)/72,o+=x):v<-.2&&(a+=x),s+=e.hit[u]}r=en(r/9,0,1),a=en(a/9,0,1);let c=0;for(let h of t.K){let d=(t.t-h.t-3.6)/(h.w+.7);c=Math.max(c,h.H/.32*Math.exp(-d*d))}if(Ih+=(en(c,0,1)-Ih)*.3,oe==="play"){lt.sea(Ih*.85,r,a,o>0?l/o:0),lt.rain(Math.min(1,t.rain));let h=Da(t,t.t),d=t.D.find(p=>p.k==="twist"&&p.on===2&&!p.gone),u=t.D.some(p=>p.k==="fire"&&t.t>p.t-1&&t.t<p.e-1);lt.storm(Math.max(Math.abs(h)*.9,d?.45+.3*(d.hp??1):0),d?ol(d.x):h,Math.min(1,La(t,t.t)+(u?.22:0)))}if(ld-=.07,i&&s>.9&&ld<0){ld=.5+.4*Ot();let h=en(s/7,.15,1);lt.splash(h,o>0?l/o:0),ft.shake=Math.max(ft.shake,.3+.62*h*(.5+Ih))}}function Cd(n){lt.start(),Qr.fresh(),zd(!0),_g(),!yd&&!yr&&ki<cl&&_d(Math.min(cl,ki*1.25),Ja),Je=-1,Zr=[],et=St?St.seat.g:new is({sea:nn.sea,...n}),oe="play",document.body.className="play"+(St?" vs":pe.on?" team":""),pt("#faces").hidden=!0,Rd=!Fi&&!!an.get("cs-ok2"),Ls.reset(),Ug(),QM(),to(),ft.first=!1}var QM=()=>{ft.first=!0,Ad(0);let n=Sd.clone(),t=Ed.clone();bd.set(n.x+1.8,n.y*.55,n.z+3.4),wd.set(t.x,t.y+.2,t.z+.8),ft.ease=1};function Ug(){Kr=Yh=Ig=0,nn.fresh(et),Oh.names(Di),il=0,ft.first=!0,ft.end=ft.shake=0,Rg(),G.tool=0,G.ghost=!1,G.L=G.sent=null,G.house=G.plot=-1,G.build=!1,ft.town=0,G.put=xd=0,G.x=.4,G.z=.1,Qa(0,!0),sl=99,vi=En=0,$r=et.hp,pt("#cd").hidden=!0,pt("#end").hidden=!0,pt("#say").classList.remove("on"),ul=0,Lg(),pt("#pops").textContent="";for(let n of Cs){n.lift=void 0;let t=et.p[n.id];n.x=t.x,n.z=t.z}pt("#lvn").textContent=St?`${St.alive}\uBA85 \uB0A8\uC74C`:`${et.level}\uB2E8\uACC4`,kh=0,br()}function Pd(){Di=Jh,Cd({seed:Fi?window.SEED??5:Ot()*1e9|0,me:0,humans:1,level:oi})}function Jr(){St?.stop(),St=null,Je=-1,Zr=[],Ze.close(),Di=Jh,et=new is({sea:nn.sea,seed:Fi?3:Ot()*1e9|0,me:-1,humans:3,level:1}),et.D=[],et.lay(),jM(et),et.n=Math.round(16.8/On),oe="lobby",document.body.className="lobby",Ug(),lt.quiet(),ft.shot=-1,Dd(),!pe?.on&&!pe?.net&&zd(!1);let n=Qr.last();pt("#diary").hidden=!n,ue(pt("#diary"),n)}function jM(n){let t=n.s.x,e=(r,a)=>[(r- -4.5)*16+.5,(a+8)*16+.5],i=[];for(let r=0;r<=64;r++){let a=r/64*2-1,l=Math.abs(a);i.push([l>.62?Math.sign(a)*(1.72+.1*Math.sin((l-.62)*6)):a/.62*1.72,l>.62?dt-1.66+(l-.62)/.38*1.6:dt-1.86+(a/.62)**4*.2])}for(let r=0;r<3;r++)for(let[a,l]of i){let[o,c]=e(a,l);t.pile(o,c,3.3,.0062,.4),r===2&&t.pat(o,c,3.6,.35)}for(let[r,a,l,o]of qf(i)){let c=n.at(r,a);n.blocks.push({id:n.no++,x:r,z:a,dx:l,dz:o,n:-900,p:0,firm:1,low:0,top:n.s.b[c]-n.s.b0[c]})}n.n=5400;let s=n.p[0];for(let[r,a,l]of[["penguin",.18,-.02],["lamp",-1.36,-.02],["lamp",1.3,.02],["squid",-.75,.1],["pearl",.98,.22],["duck",.98,-.95],["tetra",-.52,-.92],["tetra",.3,-1.02],["coral",-1.45,-1.25],["coral",1.72,-1.15],["turtle",-2.05,.9],["whale",-.6,-2.9],["clam",1.62,.95],["net",.62,-.32],["reed",-1.02,-.22]])s.shells=60,n.act({k:"i",p:0,i:Gi[r],x:ci(a),z:ci(l),a:0});for(let[r,a]of[[3,4],[2,3],[0,1],[1,2],[5,6],[4,5]])s.shells=60,n.act({k:"b",p:0,i:r,a,x:0,z:0});for(let r of n.houses())r.n=-900;for(let r of n.items)r.n=-900,(r.k==="coral"||r.k==="reed")&&(r.full=.95);i.forEach(([r,a],l)=>{l>4&&l<20&&l%2===0&&n.peb.push({id:n.no++,x:r,z:a,hp:1,n:-900,p:0})});for(let r of n.blocks)r.firm=1;n.held=!0,n.slow();for(let r of n.p)r.on&&(r.shells=9,r.offer=null,r.due=0);n.events.length=0}function Og(){if(St)return sb();let n=et;br(),eo(),ft.end=.001,on(""),re.len.hidden=!0,document.body.classList.add("over"),n.won?(lt.win(),Bt("\uC131\uC744 \uC9C0\uCF1C \uB0C8\uC5B4\uC694!",2.4,!0),de([40,60,40,60,120]),n.level+1>js&&n.level<=30&&(js=n.level+1,an.set("cs-best",js)),oi=Math.min(js,n.level+1)):(lt.lose(),lt.fall(1),ft.shake=1.4,Bt("\uD30C\uB3C4\uAC00 \uC131\uC744 \uC0BC\uCF30\uC5B4\uC694",2.6,!0),de([140,60,200]),oi=n.level),setTimeout(()=>{et!==n||oe!=="play"||(pt("#end").hidden=!1,Id())},3200)}function Id(){if(St)return ob();let n=et,t=Ke(),e=n.order,i=n.people>1,s=c=>`\uBCBD ${(c.built*13).toFixed(1)} m`;pt("#et").textContent=n.won?"\uC131\uC744 \uC9C0\uCF1C \uB0C8\uC5B4\uC694!":`${n.wave+1}\uBC88\uC9F8 \uD30C\uB3C4\uC5D0 \uBB34\uB108\uC84C\uC5B4\uC694`,pt("#stars").hidden=!n.won,[...pt("#stars").children].forEach((c,h)=>c.classList.toggle("on",h<n.stars)),pt("#es").textContent=n.won?`${n.level}\uB2E8\uACC4 \xB7 \uC131 ${Math.round(n.hp*100)}% \uB0A8\uC74C`:`${n.level}\uB2E8\uACC4 \xB7 \uC655\uD30C\uB3C4\uAE4C\uC9C0 ${10-n.wave-1||"\uD55C \uAC78\uC74C"}${10-n.wave-1?"\uBC88 \uB0A8\uC558\uC5B4\uC694":" \uB0A8\uC558\uC5B4\uC694"}`,pt("#list").hidden=!i,pt("#facts").hidden=i,pt("#facts").innerHTML=[["\uB808\uBCA8",String(t.lv)],[ka[n.era],`\uAC74\uBB3C ${n.houses().length}\uCC44`],Kr>.12?["\uAC00\uC7A5 \uB192\uC740 \uBCBD",`${Math.round(Kr*20)*5} cm`]:["\uBAA8\uC740 \uC870\uAC1C",`${t.found}\uAC1C`]].map(([c,h])=>`<li><b>${h}</b>${c}</li>`).join(""),pt("#gots").innerHTML=sd(t,er),i&&pt("#list").replaceChildren(...e.map((c,h)=>{let d=document.createElement("li");tr(c.id)&&(d.className="me");let u=document.createElement("b"),p=document.createElement("i"),v=document.createElement("span"),x=document.createElement("small"),f=document.createElement("u");return u.textContent=h+1,p.style.background=Gr[c.id],v.textContent=Di[c.id]+(tr(c.id)&&pe.on?" (\uB098)":""),x.textContent=s(c),f.textContent=Math.round(c.score)+"\uC810",d.append(u,p,v,x,f),d}));let[r,a,l]=pe.on?pe.words(n.won):["\uAC8C\uC784 \uACE0\uB974\uAE30",n.won?"\uB2E4\uC74C \uB2E8\uACC4":"\uB2E4\uC2DC \uD558\uAE30",!0],o=pt("#again");ue(pt("#home"),r),ue(o,a),o.disabled=!l}function Bg(n){return St?.stop(),Di=n.names,oi=n.level,Je=-1,St=Bm({sea:nn.sea,...n,on:(t,e)=>ib[t]?.(e)}),St.time=n.time,Cd({}),Ze.open(St),Ze.size(),eb=Hg=0,ll=!1,St}function Ld(){lt.start();let n=performance.now()+3600;Bg({id:0,seed:Fi?window.SEED??5:Ot()*1e9|0,level:oi,me:0,names:Jh.slice(0,Fi?window.FOES??4:4),humans:1,net:null,time:t=>((t??performance.now())-n)/1e3,shift:t=>{n+=t}})}var Li=n=>St.F[n]?.name??"",tb={back:n=>n.a.n>1?`\uC5F0\uC18D \uBC29\uC5B4 ${n.c}\uBC88!
\uD30C\uB3C4 ${n.a.n}\uAC1C\uAC00 ${Li(n.a.t)}\uC5D0\uAC8C`:n.c>1?`\uC5F0\uC18D \uBC29\uC5B4 ${n.c}\uBC88!
\uC13C \uD30C\uB3C4\uAC00 ${Li(n.a.t)}\uC5D0\uAC8C`:`\uC644\uBCBD \uBC29\uC5B4!
\uD30C\uB3C4\uAC00 ${Li(n.a.t)}\uC5D0\uAC8C \uD295\uACA8 \uAC00\uC694`,gang:n=>`\uAC8C 5\uB9C8\uB9AC!
\uAC8C \uB5BC\uB97C ${Li(n.a.t)}\uC5D0\uAC8C \uB358\uC838\uC694`,king:n=>`\uB300\uC655\uAC8C\uB97C \uC774\uACBC\uC5B4\uC694!
${Li(n.a.t)}\uC5D0\uAC8C \uBCF4\uB0B4\uC694`,spit:n=>`\uACE0\uB798\uAC00 \uBFDC\uC740 \uD30C\uB3C4\uAC00
${Li(n.a.t)}\uC5D0\uAC8C \uAC00\uC694`,rage:n=>`\uBCF5\uC218\uC758 \uD30C\uB3C4\uAC00
${Li(n.a.t)}\uC5D0\uAC8C \uAC00\uC694`,sent:n=>`${Li(n.a.t)}\uC5D0\uAC8C
${wi[n.a.w].n}!`,mirror:n=>`\uAC70\uC6B8\uC774 \uD295\uACA8 \uB0C8\uC5B4\uC694!
${wi[n.a.w].n}, ${Li(n.a.t)}\uC5D0\uAC8C`},ll=!1,eb=0,Hg=0;function nb(n){if(!(oe!=="play"||!St))for(let t of n)t.a.t<0||t.a.t===et.me||(t.k==="sent"&&(ll=!0),Ze.tell(tb[t.k](t),t.k==="sent"?1.1:1.8),t.k==="back"&&t.c>2&&de([15,30,15,30,50]))}var ib={fly(n){Ze.fly(n);let t=n.f===et.me,e=n.t===et.me;t&&n.w!=="loot"&&lt.send(n.w),e&&n.w==="loot"?setTimeout(()=>{lt.shell(3),Bt(`\uAC08\uB9E4\uAE30\uAC00 \uD6D4\uCCD0 \uC654\uC5B4\uC694!
\uC870\uAC1C +${n.v}`,1.5,!0)},700):e&&n.w==="gift"&&setTimeout(()=>{lt.shell(3),Bt(`${xi(Li(n.f),"\uC774","\uAC00")} \uC751\uC6D0 \uC870\uAC1C\uB97C \uC92C\uC5B4\uC694
\uC870\uAC1C +${n.v}`,1.6,!0)},700)},warn(n){let t=n.m.w;oe!=="play"||et.done||(Ze.warn(n),lt.warn(qa.has(t)?0:t==="rain"?1:t==="ink"?2:3),de(t==="ink"?[40,30,40]:[30,40,30]),t==="ink"?Ze.tell(`${Li(n.m.f)}\uC758 \uBA39\uBB3C!
\uBB38\uC9C0\uB974\uBA74 \uC9C0\uC6CC\uC838\uC694`,1.6):t==="rain"?Ze.tell(`${Li(n.m.f)}\uC758 \uC18C\uB098\uAE30!
\uBCBD\uC774 \uBB3C\uB7EC\uC838\uC694`,1.5):t==="thief"?Ze.tell(`${Li(n.m.f)}\uC758 \uB3C4\uB451 \uAC08\uB9E4\uAE30!
\uB204\uB974\uBA74 \uCAD3\uC544\uC694`,1.7):n.m.back&&Ze.tell(`\uAC70\uC6B8\uC5D0 \uD295\uACA8
${xi(wi[t].n,"\uC774","\uAC00")} \uB418\uB3CC\uC544\uC640\uC694`,1.5))},eta(n){Ze.eta(n)},emoji(n){oe==="play"&&(Ze.emoji(n),lt.pop())},away(n){oe==="play"&&!St.over&&!Zh&&Ze.tell(n.away?`${xi(n.name,"\uC774","\uAC00")} \uC7A0\uAE50 \uB098\uAC14\uC5B4\uC694`:`${xi(n.name,"\uC774","\uAC00")} \uB3CC\uC544\uC654\uC5B4\uC694`,1.4)},out(n){n.id===et.me||oe!=="play"||(Ze.lost(n),lt.fall(.5),St.over||Ze.tell(n.left?`${xi(n.name,"\uC774","\uAC00")} \uB098\uAC14\uC5B4\uC694
${St.alive}\uBA85 \uB0A8\uC558\uC5B4\uC694`:`${n.name}\uC758 \uC131\uC774 \uBB34\uB108\uC84C\uC5B4\uC694!
${St.alive}\uBA85 \uB0A8\uC74C`,1.8),Je===n.id&&setTimeout(()=>{St&&Je===n.id&&!St.over&&Vg()},3200))},end(n){if(oe!=="play")return;let t=St,e=n.id===et.me,i=()=>{St!==t||oe!=="play"||(br(),Ze.calm(),on(""),re.len.hidden=!0,document.body.classList.remove("elf"),pt("#fairy").hidden=!0,document.body.classList.add("over"),Je=e?-1:n.id,jh()||(Je=-1),nn.fresh(Is()),eo(),ft.end=.001,t.cut?lt.lose():e?(lt.win(),Bt("\uC6B0\uC2B9\uD588\uC5B4\uC694!",2.6,!0),de([40,60,40,60,120])):(lt.lose(),Bt(`${xi(n.name,"\uC774","\uAC00")} \uC774\uACBC\uC5B4\uC694!`,2.6,!0)),setTimeout(()=>{St!==t||oe!=="play"||(pt("#end").hidden=!1,Id())},3e3))};e||t.F.length>2&&et.t>et.fell+3?i():setTimeout(i,1900)}};function sb(){let n=St;br(),Ze.calm(),eo(),ft.end=.001,on(""),re.len.hidden=!0,document.body.classList.add("over"),lt.lose(),lt.fall(1),ft.shake=1.4,de([140,60,200]),Bt("\uB0B4 \uC131\uC774 \uBB34\uB108\uC84C\uC5B4\uC694",2.4,!0),n.F.length>2&&setTimeout(()=>{St!==n||oe!=="play"||n.over||(ft.end=0,document.body.classList.remove("over"),document.body.classList.add("elf"),pt("#fairy").hidden=!1,Vg(),Ze.tell(`\uD30C\uB3C4 \uC694\uC815\uC774 \uB410\uC5B4\uC694!
\uB2E4\uB978 \uC131\uC744 \uAD6C\uACBD\uD574\uC694`,2.2))},3600)}var Vg=()=>{let n=-1,t=-1;for(let e of St.F)e.alive&&e.hp>t&&e.ghost?.heard>=0&&(t=e.hp,n=e.id);n>=0&&(Je=n,nn.fresh(Is()),eo())};function rb(n){if(pt("#fairy").hidden)return;let e=St.F[Je],i=St.fairy,s=i>=1&&e?.alive;pt("#fb").firstChild.style.transform=`scaleX(${i.toFixed(3)})`,ue(pt("#fyt"),e?`${e.name}\uC758 \uC131`:"\uD30C\uB3C4 \uC694\uC815"),ue(pt("#fys"),i<1?"\uC694\uC815\uC758 \uD798\uC744 \uBAA8\uC73C\uB294 \uC911\uC774\uC5D0\uC694":"\uBC29\uD574\uD560\uAE4C\uC694, \uB3C4\uC640\uC904\uAE4C\uC694?"),pt("#fw").disabled=pt("#fg").disabled=!s}pt("#fw").onclick=()=>{St?.magic("fairy",Je)&&(lt.send("fairy"),de(18))};pt("#fg").onclick=()=>{St?.magic("gift",Je)&&(lt.shell(2),de(18))};function ab(n){let t=et,e=Ke(),i=t.t;if(En+=n,vi===0&&(e.built>.05||e.jobs.length||i>20)&&(vi=1),t.thief&&t.thief.st<2)return on("\uAC08\uB9E4\uAE30\uB97C \uB20C\uB7EC\uC11C \uCAD3\uC73C\uC138\uC694!");if(t.crabs.some(s=>s.st===2)&&e.crabs<3)return on("\uAC8C\uB97C \uD1A1\uD1A1 \uB20C\uB7EC \uCAD3\uC544\uB0B4\uC138\uC694!");if(an.get("cs-vs")){let s=!t.K.some(r=>i>r.t+2&&i<r.t+9);return on(Ng(n,i>4&&s)||Fg(n,s))}i<14?on(e.built>.05||e.jobs.length?"":"\uC810\uC120\uC744 \uB530\uB77C \uADF8\uC5B4\uC11C \uBCBD\uC744 \uC313\uC73C\uC138\uC694"):i<21?on("\uD30C\uB3C4\uB97C \uC644\uBCBD\uD558\uAC8C \uB9C9\uC73C\uBA74 \uC0C1\uB300\uC5D0\uAC8C \uD295\uACA8 \uAC00\uC694"):i>33&&!ll&&i<95?on(G.tab===5?G.item<0?"\uBCF4\uB0BC \uACF5\uACA9\uC744 \uACE0\uB974\uC138\uC694":"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uBCF4\uB0B4\uC694":e.shells>6?"\u2018\uACF5\uACA9\u2019\uC744 \uB20C\uB7EC \uC0C1\uB300\uB97C \uACF5\uACA9\uD574 \uBCF4\uC138\uC694":""):i>40&&ll&&!an.get("cs-aim")&&(Hg+=n)<9?on("\uC0C1\uB300 \uC131\uC744 \uB204\uB974\uBA74 \uADF8 \uC0AC\uB78C\uB9CC \uB178\uB824\uC694"):(on(""),i>60&&ll&&an.set("cs-vs",1))}function ob(){let n=St,t=[...n.F].sort((o,c)=>(o.place||99)-(c.place||99)),e=n.F[n.me],i=o=>o>=60?`${Math.floor(o/60)}\uBD84 ${o%60|0}\uCD08`:`${o|0}\uCD08`;pt("#et").textContent=n.cut?"\uC5EC\uAE30\uC11C \uB05D\uB0AC\uC5B4\uC694":e.place===1?"\uC6B0\uC2B9\uD588\uC5B4\uC694!":`${e.place}\uB4F1\uC774\uC5D0\uC694`,pt("#stars").hidden=!0,pt("#es").textContent=n.cut?"\uBC29\uC7A5\uACFC \uC5F0\uACB0\uC774 \uB04A\uACBC\uC5B4\uC694. \uC9C0\uAE08\uAE4C\uC9C0\uC758 \uC21C\uC704\uC608\uC694.":`\uB0B4 \uACF5\uACA9 ${e.sent}\uBC88 \xB7 \uBC1B\uC740 \uACF5\uACA9 ${e.got}\uBC88 \xB7 \uAC00\uC7A5 \uAE34 \uC5F0\uC18D \uBC29\uC5B4 ${n.seat.best}\uBC88`,pt("#facts").hidden=!0,pt("#list").hidden=!1,pt("#gots").innerHTML=sd(Ke(),er),pt("#list").replaceChildren(...t.map(o=>{let c=document.createElement("li");o.id===n.me&&(c.className="me");let h=document.createElement("b"),d=document.createElement("i"),u=document.createElement("span"),p=document.createElement("small"),v=document.createElement("u");return h.textContent=o.place===1?"\u{1F451}":o.place||"-",d.style.background=Gr[o.id],u.textContent=o.name+(o.id===n.me&&pe.on?" (\uB098)":""),p.textContent=`\uACF5\uACA9 ${o.sent}\uBC88`,v.textContent=o.left?"\uB098\uAC10":o.place===1||o.alive?`\uC131 ${Math.round(o.hp*100)}%`:i(o.secs/Bn),c.append(h,d,u,p,v),c}));let[s,r,a]=pe.on?pe.words(!1):["\uAC8C\uC784 \uACE0\uB974\uAE30","\uD55C \uD310 \uB354",!0],l=pt("#again");ue(pt("#home"),s),ue(l,r),l.disabled=!a}pt("#faces").innerHTML=Th.map((n,t)=>`<button aria-label="\uD45C\uC815 ${t+1}">${n}</button>`).join("");var hg=0;[...pt("#faces").children].forEach((n,t)=>{n.onclick=()=>{let e=performance.now();e<hg||(hg=e+900,pt("#faces").hidden=!0,St?St.emoji(t):pe.emoji(t))}});pt("#smile").onclick=()=>{lt.start(),lt.tap(),pt("#faces").hidden=!pt("#faces").hidden};var Dd=()=>{oi=en(oi,1,js),pt("#lvt").textContent=`${oi}\uB2E8\uACC4`,pt("#lvd").disabled=oi<=1,pt("#lvu").disabled=oi>=js,pt("#lvl").hidden=js<2};pt("#lvd").onclick=()=>{oi--,Dd(),lt.start(),lt.tap()};pt("#lvu").onclick=()=>{oi++,Dd(),lt.start(),lt.tap()};pt("#go").onclick=Pd;pt("#again").onclick=()=>pe.on?pe.again():St?Ld():Pd();pt("#vs").onclick=Ld;pt("#back").onclick=()=>pe.on?pe.back():Jr();pt("#home").onclick=()=>pe.on?pe.home():Jr();pt("#eye").onclick=()=>{lt.start(),lt.tap(),Td(ft.mode+1)};pt("#snd").onclick=()=>{lt.start();let n=lt.toggle();pt("#snd").classList.toggle("mute",!n),pt("#snd").setAttribute("aria-label",n?"\uC18C\uB9AC \uB044\uAE30":"\uC18C\uB9AC \uCF1C\uAE30")};pt("#photo").onclick=async()=>{ja(0);let n=await new Promise(i=>Ds.toBlob(i,"image/jpeg",.93));if(!n)return;let t=new File([n],"\uB0B4 \uBAA8\uB798\uC131.jpg",{type:"image/jpeg"});try{if(navigator.canShare?.({files:[t]})){await navigator.share({files:[t],title:"\uBAA8\uB798\uC131 \uC9C0\uD0A4\uAE30"});return}}catch(i){if(i.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(n),e.download="\uB0B4 \uBAA8\uB798\uC131.jpg",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),9e3)};var pe=zm({game:()=>et,say:(n,t=2)=>Bt(n,t,!0),color:n=>Gr[n],level:()=>oi,exit:Jr,run:()=>{nu(0,performance.now())},enter(n){St?.stop(),St=null,Ze.close(),Di=pe.names,oi=n.level,Cd(n)},duel:n=>Bg(n),emoji:n=>Ze.emoji(n),wait(n){Zh!==n&&(Zh=n,on(""))}}),Za=0,ug=0,fg=6,vd=0,dg=[0,0],Qr=$m(()=>oe==="play"?et.t:-1),nl=null,zd=async n=>{try{if(n)nl??=await navigator.wakeLock?.request("screen"),nl?.addEventListener("release",()=>{nl=null});else{let t=nl;nl=null,await t?.release()}}catch{}};document.addEventListener("visibilitychange",()=>{document.hidden?(vd=performance.now(),lt.quiet(),br()):(oe==="play"&&(Qr.note("H",((performance.now()-vd)/1e3).toFixed(0)+"s"),zd(!0)),Za=performance.now())});setInterval(()=>{if(document.hidden&&(pe.on||St))try{nu(0,performance.now()),et.events=et.events.filter(n=>n.k==="over"||n.k==="part"),Dg(),St?St.pump():pe.pump()}catch(n){Ka(n,"hidden")}},250);function Ka(n,t){Qr.note("E",`${t} ${n?.message??n} ${String(n?.stack??"").match(/game\.js[^:]*:(\d+:\d+)/)?.[1]??""}`),console.warn(t,n),et&&(et.events.length=0)}var fl=0;Ds.addEventListener("webglcontextlost",n=>{n.preventDefault(),fl=performance.now(),Qr.note("G"),pt("#dark").hidden=!1,pt("#anew").hidden=!0,setTimeout(()=>{fl&&(pt("#anew").hidden=!1)},7e3)});Ds.addEventListener("webglcontextrestored",()=>{Qr.note("g",((performance.now()-fl)/1e3).toFixed(1)+"s"),setTimeout(()=>{fl=0,pt("#dark").hidden=!0;try{to(!0),Gg(),Ps.old=!0}catch(n){Ka(n,"again")}},60)});pt("#anew").onclick=()=>location.reload();var Fh=(n,t)=>{if(hd+=n,nu(n,t),Dg(),St&&(St.pump(),Zr=Ze.frame(Ls.frozen?0:n),ft.end>0&&(Zr=[]),rb(n)),Ls.frame(n,oe==="play"&&!ft.end&&Je<0&&et.t>0),oe==="play")if(JM(n),ft.end)lt.work(0,!1,n),!pt("#end").hidden&&pe.on&&(ug-=n)<0&&(ug=.6,Id());else{$M(n);let e=Ke();lt.work(e.t,e.act&&!Ls.frozen,n),(fg-=n)<0&&(fg=14+18*Ot(),lt.gull(.4+.4*Ot(),Ot()*1.6-.8))}else(et.done&&et.t>(et.won?et.end+6:et.fell+5)||oe==="lobby"&&et.t>190)&&Jr()},lb=10.5;function kd(n){if(requestAnimationFrame(kd),n>Za&&n-Za<lb)return;let t=(n-Za)/1e3;Za=n;let e=t>0&&t<.5?Math.min(t,.05):.016,i=performance.now();oe==="play"&&t>1.2&&i-vd>t*1e3+1500&&Qr.note("L",`${t.toFixed(1)}s ${dg.join("+")} q${ki.toFixed(1)}`);try{Fh(e,n)}catch(r){Ka(r,"flow")}let s=performance.now();if(!fl)try{ja(e)}catch(r){Ka(r,"draw")}if(!St)try{pe.pump()}catch(r){Ka(r,"pump")}dg=[Math.round(s-i),Math.round(performance.now()-s)],cb(t)}var Ya=0,Dh=.016,yr=null,yd=!1,_d=(n,t)=>{ki=n,t!==Ja&&Ps.setFine(Ja=t),to(),Ya=0};function cb(n){if(!(yd||n>1)){if(Dh+=(n-Dh)*.05,yr){if(++yr.n<60)return;Dh>yr.pace*.94&&(_d(yr.pr,yr.fine),yd=!0),yr=null,Ya=0;return}if(Ya=n>.0225?Ya+1:Math.max(0,Ya-.6),Ya>45&&ki>.7){yr={pr:ki,fine:Ja,pace:Dh,n:0};let t=Math.max(.7,ki*.78);_d(t,Math.min(Ja,t<.95?2:t<cl*.8?3:4))}}}function Gg(){let n=[];for(let t of[nn.scene,Ps.quick,Ps.tops])t?.traverse(e=>{let i=e.geometry;if(!i)return;let s=e.visible,r=e.frustumCulled,a=i.isInstancedBufferGeometry?i.instanceCount:-1;n.push(()=>{e.visible=s,e.frustumCulled=r,a>=0&&(i.instanceCount=a)}),e.visible=!0,e.frustumCulled=!1,a===0&&(i.instanceCount=1)});Ps.old=!0,Ps.update(),Uh.draw(nn.scene,_n,{sun:zs(),focus:[1,9,1,1]}),n.forEach(t=>t()),Ps.old=!0,Uh.first=!0}var Ls=Ym({icon:er,game:()=>et,order:n=>li(n),sound:lt,buzz:de,say:Bt,solo:()=>oe==="play"&&(St?!St.net:!pe.on),calm:()=>G.id===null&&!G.L&&Mn.size===0});Ls.auto=!Fi;var Ze=Hm({S:nn,css:Gr,icon:er,say:Bt,sound:lt,buzz:de,castle:()=>[bn/2+bn*(bn<Vn?0:-.1),Vn*.46],face:n=>{if(St||ft.end){let e=pt("#smile").getBoundingClientRect();return[e.left+76,e.top+21]}let t=Cs[n];return zi(t.x,ai(t.x,t.z)+1.15,t.z)},day:()=>$h,page:()=>({W:bn,H:Vn}),hide:[Oh.mesh],watch:n=>{Je!==n&&(Je=n===et.me?-1:n,nn.fresh(Is()),eo())},watched:()=>Je});Jr();to();var pg=0;addEventListener("resize",()=>{clearTimeout(pg),pg=setTimeout(()=>{innerWidth===bn&&innerHeight===Vn||(to(),Ze.size())},160)});!Fi&&Nh.extensions.has("KHR_parallel_shader_compile")&&await Promise.race([Promise.all([nn.scene,Ps.quick,Ps.tops].map(n=>Nh.compileAsync(n,_n))),new Promise(n=>setTimeout(n,12e3))]).catch(()=>{});ja(0);Gg();ja(0);pt("#load").classList.add("off");var hb=(n=.7)=>{let t=Ke();if(oe!=="play"||!t?.on||ft.end)return;let e=Wa(et,t,n,Kh)??(St?Vm(et,St.seat,n,Kh):null);e&&li(e)};wM&&(window.T={auto:hb,alone:Ld,arena:Ze,pick:Ls,land:eu,plotAt:Gh,get duel(){return St},get watch(){return Je},set watch(n){Je=n},get cards(){return Zr},get day(){return $h},S:nn,U:gt,MP:pe,Game:is,SHOP:Le,KIND_OF:Gi,hand:G,view:ft,look:Td,sound:lt,tab:Qa,tool:pd,take:wg,order:li,HUES:gi,say:Bt,tip:on,get game(){return et},get page(){return oe},get names(){return Di},get fine(){return Ja},get pr(){return ki},set pr(n){ki=n,to()},get level(){return oi},set level(n){oi=n,js=Math.max(js,n)},get lesson(){return vi},set lesson(n){vi=n,En=0},start:Pd,lobby:Jr,step:nu,flow:Fh,draw:ja,finish:Og,buy(n,t=0,e=0,i=0){Ke().shells=60,li({k:"i",p:et.me,i:Gi[n],x:ci(t),z:ci(e),a:i})},line(n,t){li(t.map(([e,i],s)=>({k:"l",p:et.me,t:n,f:s===0?0:s===t.length-1?2:1,x:ci(e),z:ci(i)})))},spot:zi,run(n,t=1/60,e=0){for(let i=0;i<n;i+=t){if(e&&oe==="play"){for(let s of et.p)if(s.on&&(!pe.on||tr(s.id))){let r=Wa(et,s,e,Kh);r&&li(r)}}Fh(t,performance.now()),Ad(t),Pg(t),Jt.sea(et,t),Jt.update(et,t)}},shot(n=1/60){Fh(n,performance.now()),ja(n)},frame:kd});Fi||requestAnimationFrame(n=>{Za=n,requestAnimationFrame(kd)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
