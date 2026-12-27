var Qu=0,kc=1,ju=2;var sa=1,tf=2,gr=3,Ii=0,Tn=1,rn=2,jn=0,xr=1,Hc=2,Vc=3,Gc=4,an=5;var Fs=100,ef=101,nf=102,sf=103,Ho=104,Vn=200,Fe=201,rf=202,af=203,ra=204,ti=205,of=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,fo=0,po=1,mo=2,ar=3,go=4,xo=5,or=6,vo=7,Wc=0,gf=1,xf=2,ei=0,qc=1,Xc=2,Yc=3,$c=4,Zc=5,Jc=6,Kc=7;var Qc=300,Yi=301,fs=302,aa=303,oa=304,Ti=1e3,Dn=1001,_o=1002,Ne=1003,Vo=1004;var jc=1005;var Se=1006,vf=1007;var An=1008;var Gn=1009,th=1010,eh=1011,vr=1012,Go=1013,Wn=1014,ni=1015,cn=1016,Wo=1017,qo=1018,Us=1020,nh=35902,ih=35899,sh=1021,rh=1022,He=1023,Ai=1026,Li=1027,ah=1028,Xo=1029,Rn=1030,Yo=1031;var $o=1033,la=33776,ca=33777,ha=33778,ua=33779,Zo=35840,Jo=35841,Ko=35842,Qo=35843,jo=36196,tl=37492,el=37496,nl=37488,il=37489,fa=37490,sl=37491,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,vl=37821,_l=36492,yl=36494,Ml=36495,bl=36283,Sl=36284,da=36285,wl=36286;var Hr=2300,yo=2301,ho=2302,Dc=2303,Nc=2400,Fc=2401,Uc=2402;var _f=3200;var oh=0,yf=1,$i="",Sn="srgb",Is="srgb-linear",Vr="linear",ge="srgb";var uo=7680;var Mf=519,bf=512,Sf=513,wf=514,lh=515,Ef=516,Tf=517,ch=518,hh=519,Af=35044,ii=35048;var pa="300 es",Qn=2e3,Gr=2001;function Up(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Op={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Op.Float16Array=Float16Array);function zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){let i=Wr("canvas");return i.style.display="block",i}var Tu={},lr=null;function uh(...i){let t="THREE."+i.shift();lr?lr("log",t,...i):console.log(t,...i)}function Cf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Cf(i);let t="THREE."+i.shift();if(lr)lr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=Cf(i);let t="THREE."+i.shift();if(lr)lr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ei(...i){let t=i.join(" ");t in Tu||(Tu[t]=!0,Vt(...i))}function Pf(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}var If={[fo]:fo,[mo]:or,[go]:go,[ar]:xo,[po]:po,[or]:mo,[vo]:vo,[xo]:ar},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hc=Math.PI/180,Mo=180/Math.PI;function ma(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Bp(i,t){return(i%t+t)%t}function uc(i,t,e){return(1-e)*i+e*t}function El(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Hp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,l){let o=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=a[r+0],m=a[r+1],v=a[r+2],x=a[r+3];if(d!==x||o!==u||c!==m||h!==v){let f=o*u+c*m+h*v+d*x;f<0&&(u=-u,m=-m,v=-v,x=-x,f=-f);let p=1-l;if(f<.9995){let _=Math.acos(f),w=Math.sin(_);p=Math.sin(p*_)/w,l=Math.sin(l*_)/w,o=o*p+u*l,c=c*p+m*l,h=h*p+v*l,d=d*p+x*l}else{o=o*p+u*l,c=c*p+m*l,h=h*p+v*l,d=d*p+x*l;let _=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=_,c*=_,h*=_,d*=_}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,a,r){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],d=a[r],u=a[r+1],m=a[r+2],v=a[r+3];return t[e]=l*v+h*d+o*m-c*u,t[e+1]=o*v+h*u+c*d-l*m,t[e+2]=c*v+h*m+l*u-o*d,t[e+3]=h*v-l*d-o*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,a=t._z,r=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),d=l(a/2),u=o(n/2),m=o(s/2),v=o(a/2);switch(r){case"XYZ":this._x=u*h*d+c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d-u*m*v;break;case"YXZ":this._x=u*h*d+c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d+u*m*v;break;case"ZXY":this._x=u*h*d-c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d-u*m*v;break;case"ZYX":this._x=u*h*d-c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d+u*m*v;break;case"YZX":this._x=u*h*d+c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d-u*m*v;break;case"XZY":this._x=u*h*d-c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d+u*m*v;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],l=e[5],o=e[9],c=e[2],h=e[6],d=e[10],u=n+l+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-o)*m,this._y=(a-c)*m,this._z=(r-s)*m}else if(n>l&&n>d){let m=2*Math.sqrt(1+n-l-d);this._w=(h-o)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(a+c)/m}else if(l>d){let m=2*Math.sqrt(1+l-n-d);this._w=(a-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(o+h)/m}else{let m=2*Math.sqrt(1+d-n-l);this._w=(r-s)/m,this._x=(a+c)/m,this._y=(o+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+r*l+s*c-a*o,this._y=s*h+r*o+a*l-n*c,this._z=a*h+r*c+n*o-s*l,this._w=r*h-n*l-s*o-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,a=-a,r=-r,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+a*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+a*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,l=t.z,o=t.w,c=2*(r*s-l*n),h=2*(l*e-a*s),d=2*(a*n-r*e);return this.x=e+o*c+r*d-l*h,this.y=n+o*h+l*c-a*d,this.z=s+o*d+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,a=t.z,r=e.x,l=e.y,o=e.z;return this.x=s*o-a*l,this.y=a*r-n*o,this.z=n*l-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fc.copy(this).projectOnVector(t),this.sub(fc)}reflect(t){return this.sub(fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new G,Au=new En,qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,a,r,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,l,o,c)}set(t,e,n,s,a,r,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=a,h[5]=o,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,a=this.elements,r=n[0],l=n[3],o=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],v=n[8],x=s[0],f=s[3],p=s[6],_=s[1],w=s[4],b=s[7],S=s[2],M=s[5],g=s[8];return a[0]=r*x+l*_+o*S,a[3]=r*f+l*w+o*M,a[6]=r*p+l*b+o*g,a[1]=c*x+h*_+d*S,a[4]=c*f+h*w+d*M,a[7]=c*p+h*b+d*g,a[2]=u*x+m*_+v*S,a[5]=u*f+m*w+v*M,a[8]=u*p+m*b+v*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*r*h-e*l*c-n*a*h+n*l*o+s*a*c-s*r*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=h*r-l*c,u=l*o-h*a,m=c*a-r*o,v=e*d+n*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(l*n-s*r)*x,t[3]=u*x,t[4]=(h*e-s*o)*x,t[5]=(s*a-l*e)*x,t[6]=m*x,t[7]=(n*o-c*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,l){let o=Math.cos(a),c=Math.sin(a);return this.set(n*o,n*c,-n*(o*r+c*l)+r+t,-s*c,s*o,-s*(-c*r+o*l)+l+e,0,0,1),this}scale(t,e){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(t,e)),this}rotate(t){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-t)),this}translate(t,e){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dc=new qt,Ru=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let i={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ge&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ge&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Is]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var ae=Vp();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xs===void 0&&(Xs=Wr("canvas")),Xs.width=t.width,Xs.height=t.height;let s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=qi(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gp=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ma(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,l=s.length;r<l;r++)s[r].isDataTexture?a.push(pc(s[r].image)):a.push(pc(s[r]))}else a=pc(s);n.url=a}return e||(t.images[this.uuid]=n),n}};function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Wp=0,mc=new G,ln=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Dn,s=Dn,a=Se,r=An,l=He,o=Gn,c=i.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ma(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Qc;ln.DEFAULT_ANISOTROPY=1;var ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a,o=t.elements,c=o[0],h=o[4],d=o[8],u=o[1],m=o[5],v=o[9],x=o[2],f=o[6],p=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(v-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(v+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(m+1)/2,S=(p+1)/2,M=(h+u)/4,g=(d+x)/4,y=(v+f)/4;return w>b&&w>S?w<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(w),s=M/n,a=g/n):b>S?b<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(b),n=M/s,a=y/s):S<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(S),n=g/a,s=y/a),this.set(n,s,a,e),this}let _=Math.sqrt((f-v)*(f-v)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-v)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Se,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let s=n.count;for(let a=0;a<s;a++)this.textures[a]=new ln({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Se,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){let l=this.textures[a],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends So{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qr=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wo=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,a,r,l,o,c,h,d,u,m,v,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,l,o,c,h,d,u,m,v,x,f)}set(t,e,n,s,a,r,l,o,c,h,d,u,m,v,x,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=l,p[13]=o,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=m,p[7]=v,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),a=1/Ys.setFromMatrixColumn(t,1).length(),r=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let u=r*h,m=r*d,v=l*h,x=l*d;e[0]=o*h,e[4]=-o*d,e[8]=c,e[1]=m+v*c,e[5]=u-x*c,e[9]=-l*o,e[2]=x-u*c,e[6]=v+m*c,e[10]=r*o}else if(t.order==="YXZ"){let u=o*h,m=o*d,v=c*h,x=c*d;e[0]=u+x*l,e[4]=v*l-m,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-l,e[2]=m*l-v,e[6]=x+u*l,e[10]=r*o}else if(t.order==="ZXY"){let u=o*h,m=o*d,v=c*h,x=c*d;e[0]=u-x*l,e[4]=-r*d,e[8]=v+m*l,e[1]=m+v*l,e[5]=r*h,e[9]=x-u*l,e[2]=-r*c,e[6]=l,e[10]=r*o}else if(t.order==="ZYX"){let u=r*h,m=r*d,v=l*h,x=l*d;e[0]=o*h,e[4]=v*c-m,e[8]=u*c+x,e[1]=o*d,e[5]=x*c+u,e[9]=m*c-v,e[2]=-c,e[6]=l*o,e[10]=r*o}else if(t.order==="YZX"){let u=r*o,m=r*c,v=l*o,x=l*c;e[0]=o*h,e[4]=x-u*d,e[8]=v*d+m,e[1]=d,e[5]=r*h,e[9]=-l*h,e[2]=-c*h,e[6]=m*d+v,e[10]=u-x*d}else if(t.order==="XZY"){let u=r*o,m=r*c,v=l*o,x=l*c;e[0]=o*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=r*h,e[9]=m*d-v,e[2]=v*d-m,e[6]=l*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,Xp)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),ss.crossVectors(n,On),ss.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ss.crossVectors(n,On)),ss.normalize(),Ba.crossVectors(On,ss),s[0]=ss.x,s[4]=Ba.x,s[8]=On.x,s[1]=ss.y,s[5]=Ba.y,s[9]=On.y,s[2]=ss.z,s[6]=Ba.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,a=this.elements,r=n[0],l=n[4],o=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],v=n[2],x=n[6],f=n[10],p=n[14],_=n[3],w=n[7],b=n[11],S=n[15],M=s[0],g=s[4],y=s[8],C=s[12],R=s[1],P=s[5],L=s[9],D=s[13],F=s[2],U=s[6],q=s[10],k=s[14],st=s[3],$=s[7],rt=s[11],bt=s[15];return a[0]=r*M+l*R+o*F+c*st,a[4]=r*g+l*P+o*U+c*$,a[8]=r*y+l*L+o*q+c*rt,a[12]=r*C+l*D+o*k+c*bt,a[1]=h*M+d*R+u*F+m*st,a[5]=h*g+d*P+u*U+m*$,a[9]=h*y+d*L+u*q+m*rt,a[13]=h*C+d*D+u*k+m*bt,a[2]=v*M+x*R+f*F+p*st,a[6]=v*g+x*P+f*U+p*$,a[10]=v*y+x*L+f*q+p*rt,a[14]=v*C+x*D+f*k+p*bt,a[3]=_*M+w*R+b*F+S*st,a[7]=_*g+w*P+b*U+S*$,a[11]=_*y+w*L+b*q+S*rt,a[15]=_*C+w*D+b*k+S*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],l=t[5],o=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],v=t[3],x=t[7],f=t[11],p=t[15],_=o*m-c*u,w=l*m-c*d,b=l*u-o*d,S=r*m-c*h,M=r*u-o*h,g=r*d-l*h;return e*(x*_-f*w+p*b)-n*(v*_-f*S+p*M)+s*(v*w-x*S+p*g)-a*(v*b-x*M+f*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(r*h-l*c)-n*(a*h-l*o)+s*(a*c-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],v=t[12],x=t[13],f=t[14],p=t[15],_=e*l-n*r,w=e*o-s*r,b=e*c-a*r,S=n*o-s*l,M=n*c-a*l,g=s*c-a*o,y=h*x-d*v,C=h*f-u*v,R=h*p-m*v,P=d*f-u*x,L=d*p-m*x,D=u*p-m*f,F=_*D-w*L+b*P+S*R-M*C+g*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/F;return t[0]=(l*D-o*L+c*P)*U,t[1]=(s*L-n*D-a*P)*U,t[2]=(x*g-f*M+p*S)*U,t[3]=(u*M-d*g-m*S)*U,t[4]=(o*R-r*D-c*C)*U,t[5]=(e*D-s*R+a*C)*U,t[6]=(f*b-v*g-p*w)*U,t[7]=(h*g-u*b+m*w)*U,t[8]=(r*L-l*R+c*y)*U,t[9]=(n*R-e*L-a*y)*U,t[10]=(v*M-x*b+p*_)*U,t[11]=(d*b-h*M-m*_)*U,t[12]=(l*C-r*P-o*y)*U,t[13]=(e*P-n*C+s*y)*U,t[14]=(x*w-v*S-f*_)*U,t[15]=(h*S-d*w+u*_)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,l=t.y,o=t.z,c=a*r,h=a*l;return this.set(c*r+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*r,0,c*o-s*l,h*o+s*r,a*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,a=e._x,r=e._y,l=e._z,o=e._w,c=a+a,h=r+r,d=l+l,u=a*c,m=a*h,v=a*d,x=r*h,f=r*d,p=l*d,_=o*c,w=o*h,b=o*d,S=n.x,M=n.y,g=n.z;return s[0]=(1-(x+p))*S,s[1]=(m+b)*S,s[2]=(v-w)*S,s[3]=0,s[4]=(m-b)*M,s[5]=(1-(u+p))*M,s[6]=(f+_)*M,s[7]=0,s[8]=(v+w)*g,s[9]=(f-_)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=Ys.set(s[0],s[1],s[2]).length(),l=Ys.set(s[4],s[5],s[6]).length(),o=Ys.set(s[8],s[9],s[10]).length();a<0&&(r=-r),ui.copy(this);let c=1/r,h=1/l,d=1/o;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=d,ui.elements[9]*=d,ui.elements[10]*=d,e.setFromRotationMatrix(ui),n.x=r,n.y=l,n.z=o,this}makePerspective(t,e,n,s,a,r,l=Qn,o=!1){let c=this.elements,h=2*a/(e-t),d=2*a/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),v,x;if(o)v=a/(r-a),x=r*a/(r-a);else if(l===Qn)v=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(l===Gr)v=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,l=Qn,o=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),v,x;if(o)v=1/(r-a),x=r/(r-a);else if(l===Qn)v=-2/(r-a),x=-(r+a)/(r-a);else if(l===Gr)v=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ys=new G,ui=new fe,qp=new G(0,0,0),Xp=new G(1,1,1),ss=new G,Ba=new G,On=new G,Pu=new fe,Iu=new En,Ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,a=s[0],r=s[4],l=s[8],o=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-ie(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yp=0,Lu=new G,$s=new En,Bi=new fe,ka=new G,Or=new G,$p=new G,Zp=new En,Du=new G(1,0,0),Nu=new G(0,1,0),Fu=new G(0,0,1),Uu={type:"added"},Jp={type:"removed"},Zs={type:"childadded",child:null},gc={type:"childremoved",child:null},xc=!0,vc=!0,Pi=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Ci,n=new En,s=new G(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new qt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=xc,this.matrixWorldAutoUpdate=vc,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Du,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Fu,t)}translateOnAxis(t,e){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Du,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ka.copy(t):ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Or,ka,this.up):Bi.lookAt(ka,Or,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Bi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let a=this.children;for(let r=0,l=a.length;r<l;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];a(t.shapes,d)}else a(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(t.materials,this.material[o]));s.material=l}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(a(t.animations,o))}}if(e){let l=r(t.geometries),o=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),m=r(t.animations),v=r(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc=t}};Pi.DEFAULT_UP=new G(0,1,0);var Ps=class extends Pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),p=this._getHandJoint(c,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,v=.005;c.inputState.pinching&&u>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ps;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Es={h:0,s:0,l:0};function _c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Bp(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=_c(r,a,t+1/3),this.g=_c(r,a,t),this.b=_c(r,a,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function n(a){a!==void 0&&parseFloat(a)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],l=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=Lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return ae.workingToColorSpace(gn.copy(this),t),Math.round(ie(gn.r*255,0,255))*65536+Math.round(ie(gn.g*255,0,255))*256+Math.round(ie(gn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,a=gn.b,r=Math.max(n,s,a),l=Math.min(n,s,a),o,c,h=(l+r)/2;if(l===r)o=0,c=0;else{let d=r-l;switch(c=h<=.5?d/(r+l):d/(2-r-l),r){case n:o=(s-a)/d+(s<a?6:0);break;case s:o=(a-n)/d+2;break;case a:o=(n-s)/d+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Sn){ae.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Es),fi.s===0&&(fi.h=Es.h),Es.s===0&&(Es.h=fi.h);let n=uc(fi.h,Es.h,e),s=uc(fi.s,Es.s,e),a=uc(fi.l,Es.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new le;le.NAMES=Lf;var Bn=class extends Pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new G,ki=new G,yc=new G,Hi=new G,Js=new G,Ks=new G,Ou=new G,Mc=new G,bc=new G,Sc=new G,wc=new ee,Ec=new ee,Tc=new ee,Xr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){di.subVectors(s,e),ki.subVectors(n,e),yc.subVectors(t,e);let r=di.dot(di),l=di.dot(ki),o=di.dot(yc),c=ki.dot(ki),h=ki.dot(yc),d=r*c-l*l;if(d===0)return a.set(0,0,0),null;let u=1/d,m=(c*o-l*h)*u,v=(r*h-l*o)*u;return a.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,a,r,l,o){return this.getBarycoord(t,e,n,s,Hi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,Hi.x),o.addScaledVector(r,Hi.y),o.addScaledVector(l,Hi.z),o)}static getInterpolatedAttribute(t,e,n,s,a,r){return wc.setScalar(0),Ec.setScalar(0),Tc.setScalar(0),wc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(wc,a.x),r.addScaledVector(Ec,a.y),r.addScaledVector(Tc,a.z),r}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),ki.subVectors(t,e),di.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),di.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,a=this.c,r,l;Js.subVectors(s,n),Ks.subVectors(a,n),Mc.subVectors(t,n);let o=Js.dot(Mc),c=Ks.dot(Mc);if(o<=0&&c<=0)return e.copy(n);bc.subVectors(t,s);let h=Js.dot(bc),d=Ks.dot(bc);if(h>=0&&d<=h)return e.copy(s);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return r=o/(o-h),e.copy(n).addScaledVector(Js,r);Sc.subVectors(t,a);let m=Js.dot(Sc),v=Ks.dot(Sc);if(v>=0&&m<=v)return e.copy(a);let x=m*c-o*v;if(x<=0&&c>=0&&v<=0)return l=c/(c-v),e.copy(n).addScaledVector(Ks,l);let f=h*v-m*d;if(f<=0&&d-h>=0&&m-v>=0)return Ou.subVectors(a,s),l=(d-h)/(d-h+(m-v)),e.copy(s).addScaledVector(Ou,l);let p=1/(f+x+u);return r=x*p,l=u*p,e.copy(n).addScaledVector(Js,r).addScaledVector(Ks,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ls=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,l=a.count;r<l;r++)t.isMesh===!0?t.getVertexPosition(r,pi):pi.fromBufferAttribute(a,r),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zr),Va.subVectors(this.max,zr),Qs.subVectors(t.a,zr),js.subVectors(t.b,zr),tr.subVectors(t.c,zr),!Ac(Qp,Qs,js,tr,Va)))return!1;rs.subVectors(js,Qs),as.subVectors(tr,js),Ts.subVectors(Qs,tr);let e=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Ts.z,Ts.y,rs.z,0,-rs.x,as.z,0,-as.x,Ts.z,0,-Ts.x,-rs.y,rs.x,0,-as.y,as.x,0,-Ts.y,Ts.x,0];return Ac(e,Qs,js,tr,Va)?(Ga.crossVectors(rs,as),e=[Ga.x,Ga.y,Ga.z],Ac(e,Qs,js,tr,Va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new G,new G,new G,new G,new G,new G,new G,new G],pi=new G,Ha=new ls,Qs=new G,js=new G,tr=new G,rs=new G,as=new G,Ts=new G,zr=new G,Va=new G,Ga=new G,As=new G,Qp=[1,0,0,0,1,0,0,0,1];function Ac(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){As.fromArray(i,a);let l=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),o=t.dot(As),c=e.dot(As),h=n.dot(As);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var We=new G,Wa=new zt,jp=0,Ze=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Af,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=t!==void 0?fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hp(t,this.array)}};var Yr=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $r=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Be=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},t0=new ls,Br=new G,Rc=new G,fr=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):t0.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(Rc)),this.expandByPoint(Br.copy(t.center).sub(Rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},e0=0,Kn=new fe,Cc=new Pi,er=new G,zn=new ls,kr=new ls,Si=new G,qa=new G,Xa=new G,Ke=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Up(t)?$r:Yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new qt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return Cc.lookAt(t),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let a=e[n];zn.setFromBufferAttribute(a),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,zn.min),Xa.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){let l=e[a];kr.setFromBufferAttribute(l),this.morphTargetsRelative?(qa.addVectors(zn.min,kr.min),Xa.addVectors(zn.max,kr.max),zn.expandByPoint(qa),zn.expandByPoint(Xa)):(zn.expandByPoint(kr.min),zn.expandByPoint(kr.max))}zn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Si.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Si));if(e)for(let a=0,r=e.length;a<r;a++){let l=e[a],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Si.fromBufferAttribute(l,c),o&&(er.fromBufferAttribute(t,c),Si.add(er)),s=Math.max(s,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,a=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let l=[],o=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new G,o[C]=new G;let h=new G,d=new G,u=new G,m=new zt,v=new zt,x=new zt,f=new G,p=new G;function _(C,R,P){c[C]=c[R]=c[P]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),m.fromBufferAttribute(a,C),v.fromBufferAttribute(a,R),x.fromBufferAttribute(a,P),d.sub(h),u.sub(h),v.sub(m),x.sub(m);let L=1/(v.x*x.y-x.x*v.y);isFinite(L)&&(f.copy(d).multiplyScalar(x.y).addScaledVector(u,-v.y).multiplyScalar(L),p.copy(u).multiplyScalar(v.x).addScaledVector(d,-x.x).multiplyScalar(L),l[C].add(f),l[R].add(f),l[P].add(f),o[C].add(p),o[R].add(p),o[P].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,R=w.length;C<R;++C){let P=w[C],L=P.start,D=P.count;for(let F=L,U=Math.min(t.count,L+D);F<U;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new G,S=new G,M=new G,g=new G;function y(C){M.fromBufferAttribute(s,C),g.copy(M);let R=l[C];b.copy(R),b.sub(M.multiplyScalar(M.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),S.crossVectors(g,R);let L=S.dot(o[C])<0?-1:1;r.setXYZW(C,b.x,b.y,b.z,L)}for(let C=0,R=n.count;C<R;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new G,a=new G,r=new G,l=new G,o=new G,c=new G,h=new G,d=new G;if(t)for(let u=0,m=t.count;u<m;u+=3){let v=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,f),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),l.fromBufferAttribute(n,v),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),l.add(h),o.add(h),c.add(h),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Si.fromBufferAttribute(t,e),Si.normalize(),t.setXYZ(e,Si.x,Si.y,Si.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),m=0,v=0;for(let x=0,f=o.length;x<f;x++){l.isInterleavedBufferAttribute?m=o[x]*l.data.stride+l.offset:m=o[x]*h;for(let p=0;p<h;p++)u[v++]=c[m++]}return new Ze(u,h,d)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let a=this.morphAttributes;for(let l in a){let o=[],c=a[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,n);o.push(m)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let l=0,o=r.length;l<o;l++){let c=r[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},a=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[o]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pc=new G,n0=new G,i0=new qt,mi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pc.subVectors(n,e).cross(n0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pc),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||i0.getNormalMatrix(t),s=this.coplanarPoint(Pc).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},s0=0,Ls=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=xr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ra,this.blendDst=ti,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let l in a){let o=a[l];delete o.metadata,r.push(o)}return r}if(e){let a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new G,Ic=new G,Ya=new G,$a=new G,Zr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ic.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),$a.copy(this.origin).sub(Ic);let a=t.distanceTo(e)*.5,r=-this.direction.dot(Ya),l=$a.dot(this.direction),o=-$a.dot(Ya),c=$a.lengthSq(),h=Math.abs(1-r*r),d,u,m,v;if(h>0)if(d=r*o-l,u=r*l-o,v=a*h,d>=0)if(u>=-v)if(u<=v){let x=1/h;d*=x,u*=x,m=d*(d+r*u+2*l)+u*(r*d+u+2*o)+c}else u=a,d=Math.max(0,-(r*u+l)),m=-d*d+u*(u+2*o)+c;else u=-a,d=Math.max(0,-(r*u+l)),m=-d*d+u*(u+2*o)+c;else u<=-v?(d=Math.max(0,-(-r*a+l)),u=d>0?-a:Math.min(Math.max(-a,-o),a),m=-d*d+u*(u+2*o)+c):u<=v?(d=0,u=Math.min(Math.max(-a,-o),a),m=u*(u+2*o)+c):(d=Math.max(0,-(r*a+l)),u=d>0?a:Math.min(Math.max(-a,-o),a),m=-d*d+u*(u+2*o)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+l)),m=-d*d+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ic).addScaledVector(Ya,u),m}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),l=n-r,o=n+r;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),d>=0?(l=(t.min.z-u.z)*d,o=(t.max.z-u.z)*d):(l=(t.max.z-u.z)*d,o=(t.min.z-u.z)*d),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,a){let r=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=t.x-r.x,u=t.y-r.y,m=t.z-r.z,v=e.x-r.x,x=e.y-r.y,f=e.z-r.z,p=n.x-r.x,_=n.y-r.y,w=n.z-r.z,b=Math.abs(o),S=Math.abs(c),M=Math.abs(h),g,y,C,R,P,L,D,F,U,q,k,st;if(b>=S&&b>=M?(C=o,L=d,U=v,st=p,o>=0?(g=c,y=h,R=u,P=m,D=x,F=f,q=_,k=w):(g=h,y=c,R=m,P=u,D=f,F=x,q=w,k=_)):S>=M?(C=c,L=u,U=x,st=_,c>=0?(g=h,y=o,R=m,P=d,D=f,F=v,q=w,k=p):(g=o,y=h,R=d,P=m,D=v,F=f,q=p,k=w)):(C=h,L=m,U=f,st=w,h>=0?(g=o,y=c,R=d,P=u,D=v,F=x,q=p,k=_):(g=c,y=o,R=u,P=d,D=x,F=v,q=_,k=p)),C===0)return null;let $=g/C,rt=y/C,bt=1/C,A=R-$*L,K=P-rt*L,B=D-$*U,nt=F-rt*U,tt=q-$*st,Z=k-rt*st,et=tt*nt-Z*B,_t=A*Z-K*tt,$t=B*K-nt*A;if(s){if(et<0||_t<0||$t<0)return null}else if((et<0||_t<0||$t<0)&&(et>0||_t>0||$t>0))return null;let Et=et+_t+$t;if(Et===0)return null;let Yt=bt*(et*L+_t*U+$t*st);return(Et>0?Yt<0:Yt>0)?null:this.at(Yt/Et,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Eo=class extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zu=new fe,Rs=new Zr,Za=new fr,Bu=new G,Ja=new G,Ka=new G,Qa=new G,ku=new G,Hu=new G,Vu=new G,ja=new zt,to=new zt,eo=new zt,Lc=new ee,no=new ee,Gu=new G,io=new G,se=class extends Pi{constructor(t=new Ke,e=new Eo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let l=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(a,e);let o=this.morphTargetInfluences;if(r&&o){no.setScalar(0);for(let c=0,h=r.length;c<h;c++){let d=o[c];d!==0&&(Lc.fromBufferAttribute(r[c],e),l?no.addScaledVector(Lc,d):no.addScaledVector(Lc.sub(n),d))}n.add(no)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(a),Rs.copy(t.ray).recast(t.near),!(Za.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Za,Bu)===null||Rs.origin.distanceToSquared(Bu)>(t.far-t.near)**2))&&(zu.copy(a).invert(),Rs.copy(t.ray).applyMatrix4(zu),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let s,a=this.geometry,r=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,m=a.drawRange;if(l!==null)if(Array.isArray(r))for(let v=0,x=u.length;v<x;v++){let f=u[v],p=r[f.materialIndex],_=Math.max(f.start,m.start),w=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let b=_,S=w;b<S;b+=3){let M=l.getX(b),g=l.getX(b+1),y=l.getX(b+2);s=so(this,p,t,n,c,h,d,M,g,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=v,p=x;f<p;f+=3){let _=l.getX(f),w=l.getX(f+1),b=l.getX(f+2);s=so(this,r,t,n,c,h,d,_,w,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(r))for(let v=0,x=u.length;v<x;v++){let f=u[v],p=r[f.materialIndex],_=Math.max(f.start,m.start),w=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let b=_,S=w;b<S;b+=3){let M=b,g=b+1,y=b+2;s=so(this,p,t,n,c,h,d,M,g,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let f=v,p=x;f<p;f+=3){let _=f,w=f+1,b=f+2;s=so(this,r,t,n,c,h,d,_,w,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function r0(i,t,e,n,s,a,r,l){let o;if(t.side===Tn?o=n.intersectTriangle(r,a,s,!0,l):o=n.intersectTriangle(s,a,r,t.side===Ii,l),o===null)return null;io.copy(l),io.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(io);return c<e.near||c>e.far?null:{distance:c,point:io.clone(),object:i}}function so(i,t,e,n,s,a,r,l,o,c){i.getVertexAttribute("position",l,Ja),i.getVertexAttribute("position",o,Ka),i.getVertexAttribute("position",c,Qa);let h=r0(i,t,e,n,Ja,Ka,Qa,Gu);if(h){let d=new G;Xr.getBarycoord(Gu,Ja,Ka,Qa,d),s&&(i.getVertexAttribute("uv",l,ja),i.getVertexAttribute("uv",o,to),i.getVertexAttribute("uv",c,eo),h.uv=new zt().addScaledVector(ja,d.x).addScaledVector(to,d.y).addScaledVector(eo,d.z)),a&&(i.getVertexAttribute("uv1",l,ja),i.getVertexAttribute("uv1",o,to),i.getVertexAttribute("uv1",c,eo),h.uv1=new zt().addScaledVector(ja,d.x).addScaledVector(to,d.y).addScaledVector(eo,d.z)),r&&(i.getVertexAttribute("normal",l,ku),i.getVertexAttribute("normal",o,Hu),i.getVertexAttribute("normal",c,Vu),h.normal=new G().addScaledVector(ku,d.x).addScaledVector(Hu,d.y).addScaledVector(Vu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new G,materialIndex:0};Xr.getNormal(Ja,Ka,Qa,u.normal),h.face=u,h.barycoord=d}return h}var kn=class extends ln{constructor(t=null,e=1,n=1,s,a,r,l,o,c=Ne,h=Ne,d,u){super(null,r,l,o,c,h,s,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Cs=new fr,a0=new zt(.5,.5),ro=new G,Ds=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,a=new mi,r=new mi){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(a),l[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,a=t.elements,r=a[0],l=a[1],o=a[2],c=a[3],h=a[4],d=a[5],u=a[6],m=a[7],v=a[8],x=a[9],f=a[10],p=a[11],_=a[12],w=a[13],b=a[14],S=a[15];if(s[0].setComponents(c-r,m-h,p-v,S-_).normalize(),s[1].setComponents(c+r,m+h,p+v,S+_).normalize(),s[2].setComponents(c+l,m+d,p+x,S+w).normalize(),s[3].setComponents(c-l,m-d,p-x,S-w).normalize(),n)s[4].setComponents(o,u,f,b).normalize(),s[5].setComponents(c-o,m-u,p-f,S-b).normalize();else if(s[4].setComponents(c-o,m-u,p-f,S-b).normalize(),e===Qn)s[5].setComponents(c+o,m+u,p+f,S+b).normalize();else if(e===Gr)s[5].setComponents(o,u,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=a0.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wu=new fe,To=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let a=e[s];Wu.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ds),n[s].setFromProjectionMatrix(Wu,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jr=class extends ln{constructor(t=[],e=Yi,n,s,a,r,l,o,c,h){super(t,e,n,s,a,r,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kr=class extends ln{constructor(t,e,n,s,a,r,l,o,c){super(t,e,n,s,a,r,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends ln{constructor(t,e,n=Wn,s,a,r,l=Ne,o=Ne,c,h=Ai,d=1){if(h!==Ai&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,a,r,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends gi{constructor(t,e=Wn,n=Yi,s,a,r=Ne,l=Ne,o,c=Ai){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,a,r,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},dr=class i extends Ke{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let l=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let o=[],c=[],h=[],d=[],u=0,m=0;v("z","y","x",-1,-1,n,e,t,r,a,0),v("z","y","x",1,-1,n,e,-t,r,a,1),v("x","z","y",1,1,t,n,e,s,r,2),v("x","z","y",1,-1,t,n,-e,s,r,3),v("x","y","z",1,-1,t,e,n,s,a,4),v("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(o),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(d,2));function v(x,f,p,_,w,b,S,M,g,y,C){let R=b/g,P=S/y,L=b/2,D=S/2,F=M/2,U=g+1,q=y+1,k=0,st=0,$=new G;for(let rt=0;rt<q;rt++){let bt=rt*P-D;for(let A=0;A<U;A++){let K=A*R-L;$[x]=K*_,$[f]=bt*w,$[p]=F,c.push($.x,$.y,$.z),$[x]=0,$[f]=0,$[p]=M>0?1:-1,h.push($.x,$.y,$.z),d.push(A/g),d.push(1-rt/y),k+=1}}for(let rt=0;rt<y;rt++)for(let bt=0;bt<g;bt++){let A=u+bt+U*rt,K=u+bt+U*(rt+1),B=u+(bt+1)+U*(rt+1),nt=u+(bt+1)+U*rt;o.push(A,K,nt),o.push(K,B,nt),st+=6}l.addGroup(m,st,C),m+=st,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ta=class i extends Ke{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),a=Math.floor(a);let h=[],d=[],u=[],m=[],v=0,x=[],f=n/2,p=0;_(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Be(d,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(m,2));function _(){let b=new G,S=new G,M=0,g=(e-t)/n;for(let y=0;y<=a;y++){let C=[],R=y/a,P=R*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,F=D*o+l,U=Math.sin(F),q=Math.cos(F);S.x=P*U,S.y=-R*n+f,S.z=P*q,d.push(S.x,S.y,S.z),b.set(U,g,q).normalize(),u.push(b.x,b.y,b.z),m.push(D,1-R),C.push(v++)}x.push(C)}for(let y=0;y<s;y++)for(let C=0;C<a;C++){let R=x[C][y],P=x[C+1][y],L=x[C+1][y+1],D=x[C][y+1];(t>0||C!==0)&&(h.push(R,P,D),M+=3),(e>0||C!==a-1)&&(h.push(P,L,D),M+=3)}c.addGroup(p,M,0),p+=M}function w(b){let S=v,M=new zt,g=new G,y=0,C=b===!0?t:e,R=b===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,f*R,0),u.push(0,R,0),m.push(.5,.5),v++;let P=v;for(let L=0;L<=s;L++){let F=L/s*o+l,U=Math.cos(F),q=Math.sin(F);g.x=C*q,g.y=f*R,g.z=C*U,d.push(g.x,g.y,g.z),u.push(0,R,0),M.x=U*.5+.5,M.y=q*.5*R+.5,m.push(M.x,M.y),v++}for(let L=0;L<s;L++){let D=S+L,F=P+L;b===!0?h.push(F,F+1,D):h.push(F+1,F,D),y+=3}c.addGroup(p,y,b===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Qe=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let a=t/2,r=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,d=t/l,u=e/o,m=[],v=[],x=[],f=[];for(let p=0;p<h;p++){let _=p*u-r;for(let w=0;w<c;w++){let b=w*d-a;v.push(b,-_,0),x.push(0,0,1),f.push(w/l),f.push(1-p/o)}}for(let p=0;p<o;p++)for(let _=0;_<l;_++){let w=_+c*p,b=_+c*(p+1),S=_+1+c*(p+1),M=_+1+c*p;m.push(w,b,M),m.push(b,S,M)}this.setIndex(m),this.setAttribute("position",new Be(v,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ea=class i extends Ke{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+l,Math.PI),c=0,h=[],d=new G,u=new G,m=[],v=[],x=[],f=[];for(let p=0;p<=n;p++){let _=[],w=p/n,b=r+w*l,S=t*Math.cos(b),M=Math.sqrt(t*t-S*S),g=0;p===0&&r===0?g=.5/e:p===n&&o===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){let C=y/e,R=s+C*a;d.x=-M*Math.cos(R),d.y=S,d.z=M*Math.sin(R),v.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),f.push(C+g,1-w),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let w=h[p][_+1],b=h[p][_],S=h[p+1][_],M=h[p+1][_+1];(p!==0||r>0)&&m.push(w,b,M),(p!==n-1||o<Math.PI)&&m.push(b,S,M)}this.setIndex(m),this.setAttribute("position",new Be(v,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(qu(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(qu(s[0])){let a=[];for(let r=0,l=s.length;r<l;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Df={clone:Os,merge:vn},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=o0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pr=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ao=class extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ro=class extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],a=e[n-1];n:{t:{let r;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<a)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(a=s,s=e[++n],t<s)break t}r=e.length;break e}if(!(t>=a)){let l=e[1];t<l&&(n=2,a=l);for(let o=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=a,a=e[--n-1],t>=a)break t}r=n,n=0;break e}break n}for(;n<r;){let l=n+r>>>1;t<e[l]?r=l:n=l+1}if(s=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)e[r]=n[a+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Co=class extends cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(t,e,n){let s=this.parameterPositions,a=t-2,r=t+1,l=s[a],o=s[r];if(l===void 0)switch(this.getSettings_().endingStart){case Fc:a=t,l=2*e-n;break;case Uc:a=s.length-2,l=e+s[a]-s[a+1];break;default:a=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Fc:r=t,o=2*n-e;break;case Uc:r=1,o=n+s[1]-s[0];break;default:r=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),x=v*v,f=x*v,p=-u*f+2*u*x-u*v,_=(1+u)*f+(-1.5-2*u)*x+(-.5+u)*v+1,w=(-1-m)*f+(1.5+m)*x+.5*v,b=m*f-m*x;for(let S=0;S!==l;++S)a[S]=p*r[h+S]+_*r[c+S]+w*r[o+S]+b*r[d+S];return a}},Po=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==l;++u)a[u]=r[c+u]*d+r[o+u]*h;return a}},Io=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Lo=class extends cs{interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(n-e)/(s-e),x=1-v;for(let f=0;f!==l;++f)a[f]=r[c+f]*x+r[o+f]*v;return a}let u=l*2,m=t-1;for(let v=0;v!==l;++v){let x=r[c+v],f=r[o+v],p=m*u+v*2,_=d[p],w=d[p+1],b=t*u+v*2,S=h[b],M=h[b+1],g=u0(n,e,_,S,s);a[v]=Nf(g,x,w,M,f)}return a}};function Nf(i,t,e,n,s){let a=1-i;return a*a*a*t+3*a*a*i*e+3*a*i*i*n+i*i*i*s}function h0(i,t,e,n,s){let a=1-i;return 3*a*a*(e-t)+6*a*i*(n-e)+3*i*i*(s-n)}function u0(i,t,e,n,s){let a=(i-t)/(s-t);for(let r=0;r<8;r++){let l=Nf(a,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=h0(a,t,e,n,s);if(Math.abs(o)<1e-10)break;a=Math.max(0,Math.min(1,a-l/o))}return a}var Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ao(t.settings)&&(n.settings={inTangents:nr(t.settings.inTangents,Array),outTangents:nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case yo:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case Dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ao(this.settings)&&(Xu(this.settings.inTangents,t),Xu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ao(this.settings)&&(Yu(this.settings.inTangents,t),Yu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<t;)++a;for(;r!==-1&&n[r]>e;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let l=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*l,r*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,a=n.length;a===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let l=0;l!==a;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Ot("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(r!==null&&r>o){Ot("KeyframeTrack: Out of order keys.",this,l,o,r),t=!1;break}r=o}if(s!==void 0&&zp(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,a=t.length-1,r=1;for(let l=1;l<a;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let d=l*n,u=d-n,m=d+n;for(let v=0;v!==n;++v){let x=e[d+v];if(x!==e[u+v]||x!==e[m+v]){o=!0;break}}}if(o){if(l!==r){t[r]=t[l];let d=l*n,u=r*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++r}}if(a>0){t[r]=t[a];for(let l=a*n,o=r*n,c=0;c!==n;++c)e[o+c]=e[l+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=yo;var hs=class extends Hn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Hr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="color";var No=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};No.prototype.ValueTypeName="number";var Fo=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)En.slerpFlat(a,0,r,c-l,r,c,o);return a}},na=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Hn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Hr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="vector";var Oo=class{constructor(t,e,n){let s=this,a=!1,r=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,l),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,l),r===l&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],v=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new Oo,zo=class{constructor(t){this.manager=t!==void 0?t:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,a){n.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=new G,lo=new En,wi=new G,Xi=class extends Pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oo,lo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(oo,lo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new G,$u=new zt,Zu=new zt,wn=class extends Xi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,$u,Zu),e.subVectors(Zu,$u)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/o,e-=r.offsetY*n/c,s*=r.width/o,n*=r.height/c}let l=this.filmOffset;l!==0&&(a+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bo=class extends Xi{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-t,r=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var xn=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ir=-90,sr=1,mr=class extends Pi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(ir,sr,t,e);s.layers=this.layers,this.add(s);let a=new wn(ir,sr,t,e);a.layers=this.layers,this.add(a);let r=new wn(ir,sr,t,e);r.layers=this.layers,this.add(r);let l=new wn(ir,sr,t,e);l.layers=this.layers,this.add(l);let o=new wn(ir,sr,t,e);o.layers=this.layers,this.add(o);let c=new wn(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,l,o]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,l,o,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ko=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ph="\\[\\]\\.:\\/",f0=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",d0="[^"+ph.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",mh),m0=/(WCOD+)?/.source.replace("WCOD",d0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),v0=new RegExp("^"+p0+m0+g0+x0+"$"),_0=["material","materials","bones","map"],co=["__proto__","constructor","prototype"],Oc=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(f0,"")}static parseTrackName(t){let e=v0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);_0.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let r=0;r<a.length;r++){let l=a[r];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(co.includes(n)||co.includes(e.objectIndex)||co.includes(s)||co.includes(a)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(r[a]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Oc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n1=new Float32Array(1);var Ju=new fe,ia=class{constructor(t,e,n=0,s=1/0){this.ray=new Zr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ju.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ju),this}intersectObject(t,e=!0,n=[]){return zc(t,this,n,e),n.sort(Ku),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)zc(t[s],this,n,e);return n.sort(Ku),n}};function Ku(i,t){return i.distance-t.distance}function zc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let a=i.children;for(let r=0,l=a.length;r<l;r++)zc(a[r],t,e,!0)}}var Bc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=s,this}};var Wi=y0();function y0(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let a=new Uint32Array(2048),r=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[o]=c|h}for(let o=1024;o<2048;++o)a[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)r[o]=o<<23;r[31]=1199570944,r[32]=2147483648;for(let o=33;o<63;++o)r[o]=2147483648+(o-32<<23);r[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:a,exponentTable:r,offsetTable:l}}function M0(i){Math.abs(i)>65504&&Vt("DataUtils.toHalfFloat(): Value out of range."),i=ie(i,-65504,65504),Wi.floatView[0]=i;let t=Wi.uint32View[0],e=t>>23&511;return Wi.baseTable[e]+((t&8388607)>>Wi.shiftTable[e])}function b0(i){let t=i>>10;return Wi.uint32View[0]=Wi.mantissaTable[Wi.offsetTable[t]+(i&1023)]+Wi.exponentTable[t],Wi.floatView[0]}var Ns=class{static toHalfFloat(t){return M0(t)}static fromHalfFloat(t){return b0(t)}};function gh(i,t,e,n){let s=S0(n);switch(e){case sh:return i*t;case ah:return i*t/s.components*s.byteLength;case Xo:return i*t/s.components*s.byteLength;case Rn:return i*t*2/s.components*s.byteLength;case Yo:return i*t*2/s.components*s.byteLength;case rh:return i*t*3/s.components*s.byteLength;case He:return i*t*4/s.components*s.byteLength;case $o:return i*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case Qo:return Math.max(i,16)*Math.max(t,8)/4;case Zo:case Ko:return Math.max(i,8)*Math.max(t,8)/2;case jo:case tl:case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case el:case fa:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _l:case yl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bl:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S0(i){switch(i){case Gn:case th:return{byteLength:1,components:1};case vr:case eh:case cn:return{byteLength:2,components:1};case Wo:case qo:return{byteLength:2,components:4};case Wn:case Go:case ni:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function id(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function E0(i){let t=new WeakMap;function e(o,c){let h=o.array,d=o.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,d),o.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let v=1;v<u.length;v++){let x=u[m],f=u[v];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++m,u[m]=f)}u.length=m+1;for(let v=0,x=u.length;v<x;v++){let f=u[v];i.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:a,remove:r,update:l}}var T0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,R0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N0=`#ifdef USE_BATCHING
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
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B0=`#ifdef USE_IRIDESCENCE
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
#endif`,k0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,J0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xm=`#ifdef USE_ANISOTROPY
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Sm=`uniform sampler2D dfgLUT;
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
}`,wm=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fm=`#if defined( USE_POINTS_UV )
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
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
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
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform float backgroundBlurriness;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`#define DISTANCE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Qg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:T0,alphahash_pars_fragment:A0,alphamap_fragment:R0,alphamap_pars_fragment:C0,alphatest_fragment:P0,alphatest_pars_fragment:I0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:N0,batching_vertex:F0,begin_vertex:U0,beginnormal_vertex:O0,bsdfs:z0,iridescence_fragment:B0,bumpmap_pars_fragment:k0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:W0,color_fragment:q0,color_pars_fragment:X0,color_pars_vertex:Y0,color_vertex:$0,common:Z0,defaultnormal_vertex:J0,displacementmap_pars_vertex:K0,displacementmap_vertex:Q0,emissivemap_fragment:j0,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:am,envmap_physical_pars_fragment:xm,envmap_vertex:om,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:fm,lightmap_pars_fragment:dm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:vm,lights_toon_pars_fragment:_m,lights_phong_fragment:ym,lights_phong_pars_fragment:Mm,lights_physical_fragment:bm,lights_physical_pars_fragment:Sm,lights_fragment_begin:wm,lights_fragment_maps:Em,lights_fragment_end:Tm,lightprobes_pars_fragment:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Im,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Nm,map_particle_pars_fragment:Fm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Om,morphinstance_vertex:zm,morphcolor_vertex:Bm,morphnormal_vertex:km,morphtarget_pars_vertex:Hm,morphtarget_vertex:Vm,normal_fragment_begin:Gm,normal_fragment_maps:Wm,normal_pars_fragment:qm,normal_pars_vertex:Xm,normal_vertex:Ym,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Qm,opaque_fragment:jm,packing:tg,premultiplied_alpha_fragment:eg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:og,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:fg,skinning_vertex:dg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:vg,transmission_fragment:_g,transmission_pars_fragment:yg,uv_pars_fragment:Mg,uv_pars_vertex:bg,uv_vertex:Sg,worldpos_vertex:wg,background_vert:Eg,background_frag:Tg,backgroundCube_vert:Ag,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Pg,depth_vert:Ig,depth_frag:Lg,distance_vert:Dg,distance_frag:Ng,equirect_vert:Fg,equirect_frag:Ug,linedashed_vert:Og,linedashed_frag:zg,meshbasic_vert:Bg,meshbasic_frag:kg,meshlambert_vert:Hg,meshlambert_frag:Vg,meshmatcap_vert:Gg,meshmatcap_frag:Wg,meshnormal_vert:qg,meshnormal_frag:Xg,meshphong_vert:Yg,meshphong_frag:$g,meshphysical_vert:Zg,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:Qg,points_vert:jg,points_frag:tx,shadow_vert:ex,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},va=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dr(5,5,5),a=new xe({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:jn});a.uniforms.tEquirect.value=e;let r=new se(s,a),l=e.minFilter;return e.minFilter===An&&(e.minFilter=Se),new mr(1,10,this).update(t,r),e.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}},Rl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new se(new dr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yi||t.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cl(i,t,e){return new va(i,{minFilter:An,generateMipmaps:t,type:cn,colorSpace:Is,depthBuffer:e})}function yr(i,t,e){return new xe({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Tn,blending:jn,depthTest:!1,depthWrite:!1})}function Uf(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Of(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rx=256,zf=256,ax=512,_h=class{constructor(t){this._cubeMapGenerator=new Rl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(El(6/a),16),rx),l=Math.min(2*r,zf),o=2/l,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Cl(r,!1,!1),n.texture.minFilter=Se);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ox());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=r>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yi||t.mapping===fs?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(El(s),zf),ax);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cl(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ox(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Ni={basic:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:vn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:vn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new le(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:vn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:vn([St.points,St.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:vn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:vn([St.common,St.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:vn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:vn([St.sprite,St.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:vn([St.common,St.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:vn([St.lights,St.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ni.physical={uniforms:vn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Tl={r:0,b:0,g:0},lx=new fe,sd=new qt;sd.set(-1,0,0,0,1,0,0,0,1);function cx(i,t,e,n,s,a){let r=new le(0),l=s===!0?0:1,o,c,h=null,d=0,u=null,m=new WeakMap,v=null;function x(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let g=M.mapping;(g===Yi||g===fs||g===aa||g===oa)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(S):M=t.get(M)}return M}function f(S){let M=S.background,g=m.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(S,g));let y=S.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==y){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;v===null&&(v=new _h(i)),g.renderTarget=v.fromTexture(M,y,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function p(S){let M=!1,g=x(S);g===null?w(r,l):g&&g.isColor&&(w(g,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,M){let g=x(M);g&&g.isCubeTexture?(c===void 0&&(c=new se(new dr(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Os(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sd),c.material.toneMapped=ae.getTransfer(g.colorSpace)!==ge,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new se(new Qe(2,2),new xe({name:"BackgroundMaterial",uniforms:Os(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=ae.getTransfer(g.colorSpace)!==ge,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null))}function w(S,M){S.getRGB(Tl,dh(i)),e.buffers.color.setClear(Tl.r,Tl.g,Tl.b,M,a)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return r},setClearColor:function(S,M=1){r.set(S),l=M,w(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,w(r,l)},render:p,addToRenderList:_,dispose:b}}function hx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),a=s,r=!1;function l(P,L,D,F,U){let q=!1,k=d(P,F,D,L);a!==k&&(a=k,c(a.object)),q=m(P,F,D,U),q&&v(P,F,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,b(P,L,D,F),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function o(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,L,D,F){let U=F.wireframe===!0,q=n[L.id];q===void 0&&(q={},n[L.id]=q);let k=P.isInstancedMesh===!0?P.id:0,st=q[k];st===void 0&&(st={},q[k]=st);let $=st[D.id];$===void 0&&($={},st[D.id]=$);let rt=$[U];return rt===void 0&&(rt=u(o()),$[U]=rt),rt}function u(P){let L=[],D=[],F=[];for(let U=0;U<e;U++)L[U]=0,D[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:F,object:P,attributes:{},index:null}}function m(P,L,D,F){let U=a.attributes,q=L.attributes,k=0,st=D.getAttributes();for(let $ in st)if(st[$].location>=0){let bt=U[$],A=q[$];if(A===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(A=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(A=P.instanceColor)),bt===void 0||bt.attribute!==A||A&&bt.data!==A.data)return!0;k++}return a.attributesNum!==k||a.index!==F}function v(P,L,D,F){let U={},q=L.attributes,k=0,st=D.getAttributes();for(let $ in st)if(st[$].location>=0){let bt=q[$];bt===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(bt=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(bt=P.instanceColor));let A={};A.attribute=bt,bt&&bt.data&&(A.data=bt.data),U[$]=A,k++}a.attributes=U,a.attributesNum=k,a.index=F}function x(){let P=a.newAttributes;for(let L=0,D=P.length;L<D;L++)P[L]=0}function f(P){p(P,0)}function p(P,L){let D=a.newAttributes,F=a.enabledAttributes,U=a.attributeDivisors;D[P]=1,F[P]===0&&(i.enableVertexAttribArray(P),F[P]=1),U[P]!==L&&(i.vertexAttribDivisor(P,L),U[P]=L)}function _(){let P=a.newAttributes,L=a.enabledAttributes;for(let D=0,F=L.length;D<F;D++)L[D]!==P[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function w(P,L,D,F,U,q,k){k===!0?i.vertexAttribIPointer(P,L,D,U,q):i.vertexAttribPointer(P,L,D,F,U,q)}function b(P,L,D,F){x();let U=F.attributes,q=D.getAttributes(),k=L.defaultAttributeValues;for(let st in q){let $=q[st];if($.location>=0){let rt=U[st];if(rt===void 0&&(st==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),st==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor)),rt!==void 0){let bt=rt.normalized,A=rt.itemSize,K=t.get(rt);if(K===void 0)continue;let B=K.buffer,nt=K.type,tt=K.bytesPerElement,Z=nt===i.INT||nt===i.UNSIGNED_INT||rt.gpuType===Go;if(rt.isInterleavedBufferAttribute){let et=rt.data,_t=et.isInterleavedBuffer===!0?et.stride:et.itemSize,$t=rt.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let Et=0;Et<$.locationSize;Et++)p($.location+Et,et.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Et=0;Et<$.locationSize;Et++)f($.location+Et);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Et=0;Et<$.locationSize;Et++)w($.location+Et,A/$.locationSize,nt,bt,_t*tt,($t+A/$.locationSize*Et)*tt,Z)}else{if(rt.isInstancedBufferAttribute){for(let et=0;et<$.locationSize;et++)p($.location+et,rt.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let et=0;et<$.locationSize;et++)f($.location+et);i.bindBuffer(i.ARRAY_BUFFER,B);for(let et=0;et<$.locationSize;et++)w($.location+et,A/$.locationSize,nt,bt,A*tt,A/$.locationSize*et*tt,Z)}}else if(k!==void 0){let bt=k[st];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv($.location,bt);break;case 3:i.vertexAttrib3fv($.location,bt);break;case 4:i.vertexAttrib4fv($.location,bt);break;default:i.vertexAttrib1fv($.location,bt)}}}}_()}function S(){C();for(let P in n){let L=n[P];for(let D in L){let F=L[D];for(let U in F){let q=F[U];for(let k in q)h(q[k].object),delete q[k];delete F[U]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let D in L){let F=L[D];for(let U in F){let q=F[U];for(let k in q)h(q[k].object),delete q[k];delete F[U]}}delete n[P.id]}function g(P){for(let L in n){let D=n[L];for(let F in D){let U=D[F];if(U[P.id]===void 0)continue;let q=U[P.id];for(let k in q)h(q[k].object),delete q[k];delete U[P.id]}}}function y(P){for(let L in n){let D=n[L],F=P.isInstancedMesh===!0?P.id:0,U=D[F];if(U!==void 0){for(let q in U){let k=U[q];for(let st in k)h(k[st].object),delete k[st];delete U[q]}delete D[F],Object.keys(D).length===0&&delete n[L]}}}function C(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function ux(i,t,e){let n;function s(o){n=o}function a(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function r(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=l}function fx(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==He&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let y=g===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Gn&&g!==ni&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:S,samples:M}}function dx(i){let t=this,e=null,n=0,s=!1,a=!1,r=new mi,l=new qt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let v=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||v===null||v.length===0||a&&!f)a?h(null):c();else{let _=a?0:n,w=_*4,b=p.clippingState||null;o.value=b,b=h(v,u,w,m);for(let S=0;S!==w;++S)b[S]=e[S];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,v){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=o.value,v!==!0||f===null){let p=m+x*4,_=u.matrixWorldInverse;l.getNormalMatrix(_),(f===null||f.length<p)&&(f=new Float32Array(p));for(let w=0,b=m;w!==x;++w,b+=4)r.copy(d[w]).applyMatrix4(_,l),r.normal.toArray(f,b),f[b+3]=r.constant}o.value=f,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var Bf=256,px=3,mx=20,rd=256,ad=16,gx=3,xx=new G,vx=new le,Pl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){let{size:r=256,position:l=xx}=a,o=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,u=o.autoClearColor,m=o.autoClearDepth,v=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(vx));let f=new mr(n,s,h);return f.position.copy(l),f.update(o,t),o.autoClear=d,o.autoClearColor=u,o.autoClearDepth=m,o.autoClearStencil=v,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bf,El(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===fs?this._setSize(t.image.length===0?Bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cl(t,!1,!1),n=Math.log2(t)-px;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=yx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/ad);for(let r=0;r<=n;r++){let l=i.lodToRoughness(r,n);if(r>n-gx)a.roughness.value=l,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(rd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mx());let n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}};function _x(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rd}u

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
	`)}function yx(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ad}},`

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
	`)}function Mx(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mx}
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
	`)}function bx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?r(u):a(u)}function a(u){if(u&&u.isTexture){let m=u.mapping;if(m===aa||m===oa)if(t.has(u)){let v=t.get(u).texture;return l(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let x=new va(v.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,v=m===aa||m===oa,x=m===Yi||m===fs;if(v||x){let f=e.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Pl(i)),f=v?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let _=u.image;return v&&_&&_.height>0||x&&_&&o(_)?(n===null&&(n=new Pl(i)),f=v?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function l(u,m){return m===aa?u.mapping=Yi:m===oa&&(u.mapping=fs),u}function o(u){let m=0,v=6;for(let x=0;x<v;x++)u[x]!==void 0&&m++;return m===v}function c(u){let m=u.target;m.removeEventListener("dispose",c);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Sx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ei("WebGLRenderer: "+n+" extension not supported."),s}}}function wx(i,t,e,n){let s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function l(v){o(v.target)}function o(v){v.index!==null&&t.remove(v.index);for(let f in v.attributes)t.remove(v.attributes[f]);v.removeEventListener("dispose",l),delete s[v.id],r.unregister(v);let x=a.get(v);x&&(t.remove(x),a.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function h(v){let x=v.attributes;for(let f in x)t.update(x[f],i.ARRAY_BUFFER)}function d(v){let x=v.index,f=v.attributes.position,p=0;if(f===void 0)return;let _=x!==null?x.count:f.count-1,w=f.count>=65535?$r:Yr,b=new w(Math.ceil(_/3)*6,1),S=b.array;if(x!==null){let g=x.array;p=x.version;for(let y=0,C=0;y<_;y+=3){let R=g[y+0],P=g[y+1],L=g[y+2];S[C++]=R,S[C++]=P,S[C++]=P,S[C++]=L,S[C++]=L,S[C++]=R}}else{p=f.version;for(let g=0,y=0;g<_;g+=3){let C=g+0,R=g+1,P=g+2;S[y++]=C,S[y++]=R,S[y++]=R,S[y++]=P,S[y++]=P,S[y++]=C}}b.version=p;let M=a.get(v);M&&t.remove(M),a.set(v,b)}function u(v){let x=a.get(v);if(x){let f=v.index;f!==null&&x.version<f.version&&d(v)}else d(v);return a.get(v)}function m(){for(let v in s){let x=s[v].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Ex(i,t,e){let n;function s(d){n=d}let a,r;function l(d){a=d.type,r=d.bytesPerElement}function o(d,u){i.drawElements(n,u,a,d*r),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,a,d*r,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,d,0,m);let x=0;for(let f=0;f<m;f++)x+=u[f];e.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Tx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,l){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=l*(a/3);break;case i.LINES:e.lines+=l*(a/2);break;case i.LINE_STRIP:e.lines+=l*(a-1);break;case i.LINE_LOOP:e.lines+=l*a;break;case i.POINTS:e.points+=l*a;break;default:Ot("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ax(i,t,e){let n=new WeakMap,s=new ee;function a(r,l,o){let c=r.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==d){let C=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let m=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],w=0;m===!0&&(w=1),v===!0&&(w=2),x===!0&&(w=3);let b=l.attributes.position.count*w,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*S*4*d),g=new qr(M,b,S,d);g.type=ni,g.needsUpdate=!0;let y=w*4;for(let R=0;R<d;R++){let P=f[R],L=p[R],D=_[R],F=b*S*4*R;for(let U=0;U<P.count;U++){let q=U*y;m===!0&&(s.fromBufferAttribute(P,U),M[F+q+0]=s.x,M[F+q+1]=s.y,M[F+q+2]=s.z,M[F+q+3]=0),v===!0&&(s.fromBufferAttribute(L,U),M[F+q+4]=s.x,M[F+q+5]=s.y,M[F+q+6]=s.z,M[F+q+7]=0),x===!0&&(s.fromBufferAttribute(D,U),M[F+q+8]=s.x,M[F+q+9]=s.y,M[F+q+10]=s.z,M[F+q+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new zt(b,S)},n.set(l,u),l.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let v=l.morphTargetsRelative?1:1-m;o.getUniforms().setValue(i,"morphTargetBaseInfluence",v),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Rx(i,t,e,n,s){let a=new WeakMap;function r(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),a.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;a.get(m)!==h&&(m.update(),a.set(m,h))}return u}function l(){a=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:l}}var Cx={[qc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[$c]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[Kc]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function Px(i,t,e,n,s,a){let r=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Ke;h.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Be([0,2,0,0,2,0],2));let d=new pr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,d),m=new Bo(-1,1,1,-1,0,1),v=null,x=null,f=!1,p,_=null,w=[],b=!1,S=performance.now();this.setSize=function(M,g){r.setSize(M,g),l!==null&&l.setSize(M,g),o!==null&&o.setSize(M,g);for(let y=0;y<w.length;y++){let C=w[y];C.setSize&&C.setSize(M,g)}},this.setEffects=function(M){w=M,b=w.length>0&&w[0].isRenderPass===!0;let g=r.width,y=r.height;w.length>0&&l===null&&(l=new Je(g,y,{type:cn,depthBuffer:!1,stencilBuffer:!1}),o=new Je(g,y,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&w.some(R=>R.needsDepthTexture===!0);C!==(r.depthTexture!==null)&&(C===!0&&c===null&&(c=new gi(g,y),a===!0&&(c.format=Li,c.type=Us)),r.dispose(),r.depthTexture=C?c:null,r.resolveDepthBuffer=C,r.storeMultisampledDepthBuffer=C);for(let R=0;R<w.length;R++){let P=w[R];P.setSize&&P.setSize(g,y),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,g){if(f||M.toneMapping===ei&&w.length===0)return!1;if(_=g,g!==null){let y=g.width,C=g.height;(r.width!==y||r.height!==C)&&this.setSize(y,C)}return b===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=ei,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=p,f=!0;let g=performance.now(),y=(g-S)/1e3;S=g;let C=r,R=l;for(let P=0;P<w.length;P++){let L=w[P];L.enabled!==!1&&(L.render(M,R,C,y),L.needsSwap!==!1&&(C=R,R=R===l?o:l))}if(v!==M.outputColorSpace||x!==M.toneMapping){v=M.outputColorSpace,x=M.toneMapping,d.defines={},ae.getTransfer(v)===ge&&(d.defines.SRGB_TRANSFER="");let P=Cx[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(u,m),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var od=new ln,ld=new gi(1,1),cd=new Qr(1),hd=new qr,ud=new wo,fd=new Jr,kf=[],Hf=[],Vf=new Float32Array(16),Gf=new Float32Array(9),Wf=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,a=kf[s];if(a===void 0&&(a=new Float32Array(s),kf[s]=a),t!==0){n.toArray(a,0);for(let r=1,l=0;r!==t;++r)l+=e,i[r].toArray(a,l)}return a}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ll(i,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Wf.set(n),i.uniformMatrix2fv(this.addr,!1,Wf),tn(e,n)}}function Ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Gf.set(n),i.uniformMatrix3fv(this.addr,!1,Gf),tn(e,n)}}function Ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Vf.set(n),i.uniformMatrix4fv(this.addr,!1,Vf),tn(e,n)}}function zx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function Vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function Dl(i){return i.version===0&&(i.compareFunction=hh,i.needsUpdate=!0),i}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Dl(ld):a=od,e.setTexture2D(t||a,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ud,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Dl(cd):a=fd,e.setTextureCube(t||a,s)}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hd,s)}function Jx(i){switch(i){case 5126:return Ix;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Fx;case 35675:return Ux;case 35676:return Ox;case 5124:case 35670:return zx;case 35667:case 35671:return Bx;case 35668:case 35672:return kx;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return Gx;case 36295:return Wx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Zx}}function Kx(i,t){i.uniform1fv(this.addr,t)}function Qx(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function jx(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function tv(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function ev(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nv(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iv(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sv(i,t){i.uniform1iv(this.addr,t)}function rv(i,t){i.uniform2iv(this.addr,t)}function av(i,t){i.uniform3iv(this.addr,t)}function ov(i,t){i.uniform4iv(this.addr,t)}function lv(i,t){i.uniform1uiv(this.addr,t)}function cv(i,t){i.uniform2uiv(this.addr,t)}function hv(i,t){i.uniform3uiv(this.addr,t)}function uv(i,t){i.uniform4uiv(this.addr,t)}function fv(i,t,e){let n=this.cache,s=t.length,a=Ll(e,s);je(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Dl(ld):r=od;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||r,a[l])}function dv(i,t,e){let n=this.cache,s=t.length,a=Ll(e,s);je(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||ud,a[r])}function pv(i,t,e){let n=this.cache,s=t.length,a=Ll(e,s);je(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dl(cd):r=fd;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||r,a[l])}function mv(i,t,e){let n=this.cache,s=t.length,a=Ll(e,s);je(n,a)||(i.uniform1iv(this.addr,a),tn(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||hd,a[r])}function gv(i){switch(i){case 5126:return Kx;case 35664:return Qx;case 35665:return jx;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}var yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jx(e.type)}},Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gv(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let l=s[a];l.setValue(t,e[l.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function qf(i,t){i.seq.push(t),i.map[t.id]=t}function xv(i,t,e){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let a=xh.exec(n),r=xh.lastIndex,l=a[1],o=a[2]==="]",c=a[3];if(o&&(l=l|0),c===void 0||c==="["&&r+2===s){qf(e,c===void 0?new yh(l,i,t):new Mh(l,i,t));break}else{let d=e.map[l];d===void 0&&(d=new bh(l),qf(e,d)),e=d}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let l=t.getActiveUniform(e,r),o=t.getUniformLocation(e,l.name);xv(l,o,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){let a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){let l=e[a],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in e&&n.push(r)}return n}};function Xf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vv=37297,_v=0;function yv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){let l=r+1;n.push(`${l===t?">":" "} ${l}: ${e[r]}`)}return n.join(`
`)}var Yf=new qt;function Mv(i){ae._getMatrix(Yf,ae.workingColorSpace,i);let t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $f(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let l=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+yv(i.getShaderSource(t),l)}else return a}function bv(i,t){let e=Mv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sv={[qc]:"Linear",[Xc]:"Reinhard",[Yc]:"Cineon",[$c]:"ACESFilmic",[Jc]:"AgX",[Kc]:"Neutral",[Zc]:"Custom"};function wv(i,t){let e=Sv[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Al=new G;function Ev(){ae.getLuminanceCoefficients(Al);let i=Al.x.toFixed(4),t=Al.y.toFixed(4),e=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function Av(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(t,s),r=a.name,l=1;a.type===i.FLOAT_MAT2&&(l=2),a.type===i.FLOAT_MAT3&&(l=3),a.type===i.FLOAT_MAT4&&(l=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:l}}return e}function xa(i){return i!==""}function Zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(Cv,Pv)}function Pv(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sh(e)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(i){return i.replace(Iv,Lv)}function Lv(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Qf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Dv={[sa]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function Nv(i){return Dv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fv={[fs]:"ENVMAP_MODE_REFRACTION"};function Uv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ov={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[gf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[i.combine]||"ENVMAP_BLENDING_NONE"}function Bv(i,t,e,n){let s=i.getContext(),a=e.defines,r=e.vertexShader,l=e.fragmentShader,o=Nv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Uv(e),d=zv(e),u=Tv(e),m=Av(a),v=s.createProgram(),x,f,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xa).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xa).join(`
`),f.length>0&&(f+=`
`)):(x=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),f=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ei?wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,bv("linearToOutputTexel",e.outputColorSpace),Ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),r=Sh(r),r=Zf(r,e),r=Jf(r,e),l=Sh(l),l=Zf(l,e),l=Jf(l,e),r=Kf(r),l=Kf(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===pa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=p+x+r,w=p+f+l,b=Xf(s,s.VERTEX_SHADER,_),S=Xf(s,s.FRAGMENT_SHADER,w);s.attachShader(v,b),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v)||"",L=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(S)||"",F=P.trim(),U=L.trim(),q=D.trim(),k=!0,st=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,S);else{let $=$f(s,b,"vertex"),rt=$f(s,S,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+$+`
`+rt)}else F!==""?Vt("WebGLProgram: Program Info Log:",F):(U===""||q==="")&&(st=!1);st&&(R.diagnostics={runnable:k,programLog:F,vertexShader:{log:U,prefix:x},fragmentShader:{log:q,prefix:f}})}s.deleteShader(b),s.deleteShader(S),g=new _r(s,v),y=Rv(s,v)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(v,vv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_v++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=S,this}var kv=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Eh(t),e.set(t,n)),n}},Eh=class{constructor(t){this.id=kv++,this.code=t,this.usedTimes=0}};function Hv(i){return i===Rn||i===fa||i===da}function Vv(i,t,e,n,s,a){let r=new hr,l=new wh,o=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return o.add(g),g===0?"uv":`uv${g}`}function v(g,y,C,R,P,L){let D=R.fog,F=P.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||U,q),st=u[g.type],$=n.precision;g.precision!==null&&($=n.getMaxPrecision(g.precision),$!==g.precision&&Vt("WebGLProgram.getParameters:",g.precision,"not supported, using",$,"instead."));let rt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,bt=rt!==void 0?rt.length:0,A=0;F.morphAttributes.position!==void 0&&(A=1),F.morphAttributes.normal!==void 0&&(A=2),F.morphAttributes.color!==void 0&&(A=3);let K,B,nt,tt;if(st){let Mt=Ni[st];K=Mt.vertexShader,B=Mt.fragmentShader}else{K=g.vertexShader,B=g.fragmentShader;let Mt=l.getVertexShaderStage(g),Kt=l.getFragmentShaderStage(g);l.update(g,Mt,Kt),nt=Mt.id,tt=Kt.id}let Z=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),_t=P.isInstancedMesh===!0,$t=P.isBatchedMesh===!0,Et=!!g.map,Yt=!!g.matcap,jt=!!k,Wt=jt&&k.isPMREMTexture===!0,Ut=!!g.aoMap,ce=!!g.lightMap,fn=!!g.bumpMap&&g.wireframe===!1,oe=!!g.normalMap,In=!!g.displacementMap,de=!!g.emissiveMap,Ve=!!g.metalnessMap,Ln=!!g.roughnessMap,Zn=g.anisotropy>0,z=g.clearcoat>0,Jn=g.diffuseRoughness>0,Ie=g.dispersion>0,Le=g.retroreflectivity>0,pt=g.iridescence>0,Ye=g.sheen>0,kt=g.transmission>0,Xt=Zn&&!!g.anisotropyMap,I=z&&!!g.clearcoatMap,E=z&&!!g.clearcoatNormalMap,H=z&&!!g.clearcoatRoughnessMap,at=Jn&&!!g.diffuseRoughnessMap,it=pt&&!!g.iridescenceMap,ft=pt&&!!g.iridescenceThicknessMap,mt=Ye&&!!g.sheenColorMap,Q=Ye&&!!g.sheenRoughnessMap,j=!!g.specularMap,dt=!!g.specularColorMap,Ct=!!g.specularIntensityMap,N=kt&&!!g.transmissionMap,J=kt&&!!g.thicknessMap,ot=!!g.gradientMap,ht=!!g.alphaMap,vt=g.alphaTest>0,yt=!!g.alphaHash,Ht=!!g.extensions,lt=ei;g.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Zt=Wt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Dt={shaderID:st,shaderType:g.type,shaderName:g.name,vertexShader:K,fragmentShader:B,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:tt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:$,batching:$t,batchingColor:$t&&P._colorsTexture!==null,instancing:_t,instancingColor:_t&&P.instanceColor!==null,instancingMorph:_t&&P.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Et,matcap:Yt,envMap:jt,envMapMode:jt&&k.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Zt.length-1:null,envMapSize:Wt?Zt[0].width:null,aoMap:Ut,lightMap:ce,bumpMap:fn,normalMap:oe,displacementMap:In,emissiveMap:de,normalMapObjectSpace:oe&&g.normalMapType===yf,normalMapTangentSpace:oe&&g.normalMapType===oh,packedNormalMap:oe&&g.normalMapType===oh&&Hv(g.normalMap.format),metalnessMap:Ve,roughnessMap:Ln,anisotropy:Zn,anisotropyMap:Xt,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Jn,diffuseRoughnessMap:at,dispersion:Ie,retroreflection:Le,iridescence:pt,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:Ye,sheenColorMap:mt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:dt,specularIntensityMap:Ct,transmission:kt,transmissionMap:N,thicknessMap:J,gradientMap:ot,opaque:g.transparent===!1&&g.blending===xr&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:vt,alphaHash:yt,combine:g.combine,mapUv:Et&&m(g.map.channel),aoMapUv:Ut&&m(g.aoMap.channel),lightMapUv:ce&&m(g.lightMap.channel),bumpMapUv:fn&&m(g.bumpMap.channel),normalMapUv:oe&&m(g.normalMap.channel),displacementMapUv:In&&m(g.displacementMap.channel),emissiveMapUv:de&&m(g.emissiveMap.channel),metalnessMapUv:Ve&&m(g.metalnessMap.channel),roughnessMapUv:Ln&&m(g.roughnessMap.channel),anisotropyMapUv:Xt&&m(g.anisotropyMap.channel),clearcoatMapUv:I&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:it&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(g.sheenRoughnessMap.channel),specularMapUv:j&&m(g.specularMap.channel),specularColorMapUv:dt&&m(g.specularColorMap.channel),specularIntensityMapUv:Ct&&m(g.specularIntensityMap.channel),transmissionMapUv:N&&m(g.transmissionMap.channel),thicknessMapUv:J&&m(g.thicknessMap.channel),alphaMapUv:ht&&m(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(oe||Zn),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Et||ht),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&oe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:et,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:A,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Et&&g.map.isVideoTexture===!0&&ae.getTransfer(g.map.colorSpace)===ge,decodeVideoTextureEmissive:de&&g.emissiveMap.isVideoTexture===!0&&ae.getTransfer(g.emissiveMap.colorSpace)===ge,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===rn,flipSided:g.side===Tn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ht&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&g.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Dt.vertexUv1s=o.has(1),Dt.vertexUv2s=o.has(2),Dt.vertexUv3s=o.has(3),o.clear(),Dt}function x(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)y.push(C),y.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(f(y,g),p(y,g)),y.push(g.customProgramCacheKey),y.join()}function f(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function p(g,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function _(g){let y=u[g.type],C;if(y){let R=Ni[y];C=Df.clone(R.uniforms)}else C=g.uniforms;return C}function w(g,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new Bv(i,y,g,s),c.push(C),h.set(y,C)),C}function b(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){l.remove(g)}function M(){l.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:M}}function Gv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let l=i.get(r);return l===void 0&&(l={},i.set(r,l)),l}function n(r){i.delete(r)}function s(r,l,o){i.get(r)[l]=o}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Wv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){let i=[],t=0,e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function l(u,m,v,x,f,p){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:m,material:v,materialVariant:r(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:p},i[t]=_):(_.id=u.id,_.object=u,_.geometry=m,_.material=v,_.materialVariant=r(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=f,_.group=p),t++,_}function o(u,m,v,x,f,p,_){_.reversedDepth===!0&&(f=-f);let w=l(u,m,v,x,f,p);v.transmission>0?n.push(w):v.transparent===!0?s.push(w):e.push(w)}function c(u,m,v,x,f,p){let _=l(u,m,v,x,f,p);v.transmission>0?n.unshift(_):v.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,m){e.length>1&&e.sort(u||Wv),n.length>1&&n.sort(m||jf),s.length>1&&s.sort(m||jf)}function d(){for(let u=t,m=i.length;u<m;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:d,sort:h}}function qv(){let i=new WeakMap;function t(n,s){let a=i.get(n),r;return a===void 0?(r=new td,i.set(n,[r])):s>=a.length?(r=new td,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new le};break;case"SpotLight":e={position:new G,direction:new G,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $v=0;function Zv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jv(i){let t=new Xv,e=Yv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,a=new fe,r=new fe;function l(c){let h=0,d=0,u=0,m=0,v=0,x=0,f=0,p=0,_=0,w=0,b=0,S=0,M=0,g=0,y=0,C=0;c.sort(Zv);for(let P=0,L=c.length;P<L;P++){let D=c[P],F=D.color,U=D.intensity,q=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Rn?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*U,d+=F.g*U,u+=F.b*U;else if(D.isSunLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,rt=e.get(D);rt.shadowIntensity=$.intensity,rt.shadowBias=$.bias,rt.shadowNormalBias=$.normalBias,rt.shadowRadius=$.radius,rt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[v]=rt,n.sunShadowMap[v]=k;let bt=$.getViewportCount();for(let A=0;A<bt;A++)n.sunShadowMatrix[x+A]=$.getMatrix(A),n.sunShadowCascade[x+A]=$._cascadeData[A];x+=bt,v++}n.sun[m]=st,m++}else if(D.isDirectionalLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,rt=e.get(D);rt.shadowIntensity=$.intensity,rt.shadowBias=$.bias,rt.shadowNormalBias=$.normalBias,rt.shadowRadius=$.radius,rt.shadowMapSize=$.mapSize,n.directionalShadow[f]=rt,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=D.shadow.matrix,S++}n.directional[f]=st,f++}else if(D.isSpotLight){let st=t.get(D);st.position.setFromMatrixPosition(D.matrixWorld),st.color.copy(F).multiplyScalar(U),st.distance=q,st.coneCos=Math.cos(D.angle),st.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),st.decay=D.decay,n.spot[_]=st;let $=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,$.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[_]=$.matrix,D.castShadow){let rt=e.get(D);rt.shadowIntensity=$.intensity,rt.shadowBias=$.bias,rt.shadowNormalBias=$.normalBias,rt.shadowRadius=$.radius,rt.shadowMapSize=$.mapSize,n.spotShadow[_]=rt,n.spotShadowMap[_]=k,g++}_++}else if(D.isRectAreaLight){let st=t.get(D);st.color.copy(F).multiplyScalar(U),st.halfWidth.set(D.width*.5,0,0),st.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=st,w++}else if(D.isPointLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),st.distance=D.distance,st.decay=D.decay,D.castShadow){let $=D.shadow,rt=e.get(D);rt.shadowIntensity=$.intensity,rt.shadowBias=$.bias,rt.shadowNormalBias=$.normalBias,rt.shadowRadius=$.radius,rt.shadowMapSize=$.mapSize,rt.shadowCameraNear=$.camera.near,rt.shadowCameraFar=$.camera.far,n.pointShadow[p]=rt,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=D.shadow.matrix,M++}n.point[p]=st,p++}else if(D.isHemisphereLight){let st=t.get(D);st.skyColor.copy(D.color).multiplyScalar(U),st.groundColor.copy(D.groundColor).multiplyScalar(U),n.hemi[b]=st,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==m||R.directionalLength!==f||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==v||R.numDirectionalShadows!==S||R.numPointShadows!==M||R.numSpotShadows!==g||R.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=f,n.spot.length=_,n.rectArea.length=w,n.point.length=p,n.hemi.length=b,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,R.sunLength=m,R.directionalLength=f,R.pointLength=p,R.spotLength=_,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=v,R.numDirectionalShadows=S,R.numPointShadows=M,R.numSpotShadows=g,R.numSpotMaps=y,n.version=$v++)}function o(c,h){let d=0,u=0,m=0,v=0,x=0,f=0,p=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let b=c[_];if(b.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(b.isSpotLight){let S=n.spot[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),v++}else if(b.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),r.identity(),a.copy(b.matrixWorld),a.premultiply(p),r.extractRotation(a),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(b.isPointLight){let S=n.point[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){let S=n.hemi[f];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),f++}}}return{setup:l,setupView:o,state:n}}function ed(i){let t=new Jv(i),e=[],n=[],s=[];function a(d){h.camera=d,e.length=0,n.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){n.push(d)}function o(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:l}}function Kv(i){let t=new WeakMap;function e(s,a=0){let r=t.get(s),l;return r===void 0?(l=new ed(i),t.set(s,[l])):a>=r.length?(l=new ed(i),r.push(l)):l=r[a],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jv=`uniform sampler2D shadow_pass;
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
}`,t_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],e_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],nd=new fe,ga=new G,vh=new G;function n_(i,t,e){let n=new Ds,s=new zt,a=new zt,r=new ee,l=new Ao,o=new Ro,c={},h=e.maxTextureSize,d={[Ii]:Tn,[Tn]:Ii,[rn]:rn},u=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Qv,fragmentShader:jv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new Ke;v.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(v,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let p=this.type;this.render=function(M,g,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===tf&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(jn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==this.type;D&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(U=>U.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,U=M.length;F<U;F++){let q=M[F],k=q.shadow;if(k===void 0){Vt("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let st=k.getFrameExtents();s.multiply(st),a.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/st.x),s.x=a.x*st.x,k.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/st.y),s.y=a.y*st.y,k.mapSize.y=a.y));let $=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=$,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===gr){if(q.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Je(s.x,s.y,{format:Rn,type:cn,minFilter:Se,magFilter:Se,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new gi(s.x,s.y,ni),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=Ai,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ne,k.map.depthTexture.magFilter=Ne}else q.isPointLight?(k.map=new va(s.x),k.map.depthTexture=new Qr(s.x,Wn)):(k.map=new Je(s.x,s.y),k.map.depthTexture=new gi(s.x,s.y,Wn)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=Ai,this.type===sa?(k.map.depthTexture.compareFunction=$?ch:lh,k.map.depthTexture.minFilter=Se,k.map.depthTexture.magFilter=Se):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ne,k.map.depthTexture.magFilter=Ne);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let rt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,y);let bt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let A=0;A<rt;A++){let K=k.getCamera(A);if(q.isPointLight){let B=k.camera,nt=k.matrix,tt=q.distance||B.far;tt!==B.far&&(B.far=tt,B.updateProjectionMatrix()),ga.setFromMatrixPosition(q.matrixWorld),B.position.copy(ga),vh.copy(B.position),vh.add(t_[A]),B.up.copy(e_[A]),B.lookAt(vh),B.updateMatrixWorld(),nt.makeTranslation(-ga.x,-ga.y,-ga.z),nd.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),k._frustum.setFromProjectionMatrix(nd,B.coordinateSystem,B.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,A),i.clear();else{A===0&&(i.setRenderTarget(k.map),i.clear());let B=k.getViewport(A);r.set(a.x*B.x,a.y*B.y,a.x*B.z,a.y*B.w),L.viewport(r)}n=k.getFrustum(A),b(g,y,K,q,bt,this.type)}k.isPointLightShadow!==!0&&this.type===gr&&_(k,y),k.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(C,R,P)};function _(M,g){let y=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Je(s.x,s.y,{format:Rn,type:cn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,y,u,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,y,m,x,null)}function w(M,g,y,C){let R=null,P=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=y.isPointLight===!0?o:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let L=R.uuid,D=g.uuid,F=c[L];F===void 0&&(F={},c[L]=F);let U=F[D];U===void 0&&(U=R.clone(),F[D]=U,g.addEventListener("dispose",S)),R=U}if(R.visible=g.visible,R.wireframe=g.wireframe,C===gr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=y}return R}function b(M,g,y,C,R,P){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===gr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let F=t.update(M),U=M.material;if(Array.isArray(U)){let q=F.groups;for(let k=0,st=q.length;k<st;k++){let $=q[k],rt=U[$.materialIndex];if(rt&&rt.visible){let bt=w(M,rt,C,P);M.onBeforeShadow(i,M,g,y,F,bt,$),i.renderBufferDirect(y,null,F,bt,M,$),M.onAfterShadow(i,M,g,y,F,bt,$)}}}else if(U.visible){let q=w(M,U,C,P);M.onBeforeShadow(i,M,g,y,F,q,null),i.renderBufferDirect(y,null,F,q,M,null),M.onAfterShadow(i,M,g,y,F,q,null)}}let D=M.children;for(let F=0,U=D.length;F<U;F++)b(D[F],g,y,C,R,P)}function S(M){M.target.removeEventListener("dispose",S);for(let y in c){let C=c[y],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function i_(i,t){function e(){let N=!1,J=new ee,ot=null,ht=new ee(0,0,0,0);return{setMask:function(vt){ot!==vt&&!N&&(i.colorMask(vt,vt,vt,vt),ot=vt)},setLocked:function(vt){N=vt},setClear:function(vt,yt,Ht,lt,Zt){Zt===!0&&(vt*=lt,yt*=lt,Ht*=lt),J.set(vt,yt,Ht,lt),ht.equals(J)===!1&&(i.clearColor(vt,yt,Ht,lt),ht.copy(J))},reset:function(){N=!1,ot=null,ht.set(-1,0,0,0)}}}function n(){let N=!1,J=!1,ot=null,ht=null,vt=null;return{setReversed:function(yt){if(J!==yt){let Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),J=yt;let lt=vt;vt=null,this.setClear(lt)}},getReversed:function(){return J},setTest:function(yt){yt?et(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(yt){ot!==yt&&!N&&(i.depthMask(yt),ot=yt)},setFunc:function(yt){if(J&&(yt=If[yt]),ht!==yt){switch(yt){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case or:i.depthFunc(i.GREATER);break;case vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=yt}},setLocked:function(yt){N=yt},setClear:function(yt){vt!==yt&&(vt=yt,J&&(yt=1-yt),i.clearDepth(yt))},reset:function(){N=!1,ot=null,ht=null,vt=null,J=!1}}}function s(){let N=!1,J=null,ot=null,ht=null,vt=null,yt=null,Ht=null,lt=null,Zt=null;return{setTest:function(Dt){N||(Dt?et(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Dt){J!==Dt&&!N&&(i.stencilMask(Dt),J=Dt)},setFunc:function(Dt,Mt,Kt){(ot!==Dt||ht!==Mt||vt!==Kt)&&(i.stencilFunc(Dt,Mt,Kt),ot=Dt,ht=Mt,vt=Kt)},setOp:function(Dt,Mt,Kt){(yt!==Dt||Ht!==Mt||lt!==Kt)&&(i.stencilOp(Dt,Mt,Kt),yt=Dt,Ht=Mt,lt=Kt)},setLocked:function(Dt){N=Dt},setClear:function(Dt){Zt!==Dt&&(i.clearStencil(Dt),Zt=Dt)},reset:function(){N=!1,J=null,ot=null,ht=null,vt=null,yt=null,Ht=null,lt=null,Zt=null}}}let a=new e,r=new n,l=new s,o={},c=new WeakMap,h={},d={},u={},m=new WeakMap,v=[],x=null,f=!1,p=null,_=null,w=null,b=null,S=null,M=null,g=null,y=new le(0,0,0),C=0,R=!1,P=null,L=null,D=null,F=null,U=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,st=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec($)[1]),k=st>=1):$.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=st>=2);let rt=null,bt={},A=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),B=new ee().fromArray(A),nt=new ee().fromArray(K);function tt(N,J,ot,ht){let vt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(N,yt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<ot;Ht++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(J+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return yt}let Z={};Z[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),l.setClear(0),et(i.DEPTH_TEST),r.setFunc(ar),oe(!1),In(kc),et(i.CULL_FACE),ce(jn);function et(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function _t(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function $t(N,J){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[N]===J?!1:(i.bindFramebuffer(N,J),u[N]=J,!0)}function Et(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function Yt(N,J){let ot=v,ht=!1;if(N){ot=m.get(J),ot===void 0&&(ot=[],m.set(J,ot));let vt=N.textures;if(ot.length!==vt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ht=vt.length;yt<Ht;yt++)ot[yt]=i.COLOR_ATTACHMENT0+yt;ot.length=vt.length,ht=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,ht=!0);ht&&i.drawBuffers(ot)}function jt(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Wt={[Fs]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};Wt[sf]=i.MIN,Wt[Ho]=i.MAX;let Ut={[Vn]:i.ZERO,[Fe]:i.ONE,[rf]:i.SRC_COLOR,[ra]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[of]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[ti]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(N,J,ot,ht,vt,yt,Ht,lt,Zt,Dt){if(N===jn){f===!0&&(_t(i.BLEND),f=!1);return}if(f===!1&&(et(i.BLEND),f=!0),N!==an){if(N!==p||Dt!==R){if((_!==Fs||S!==Fs)&&(i.blendEquation(i.FUNC_ADD),_=Fs,S=Fs),Dt)switch(N){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hc:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",N);break}else switch(N){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",N);break}w=null,b=null,M=null,g=null,y.set(0,0,0),C=0,p=N,R=Dt}return}vt=vt||J,yt=yt||ot,Ht=Ht||ht,(J!==_||vt!==S)&&(i.blendEquationSeparate(Wt[J],Wt[vt]),_=J,S=vt),(ot!==w||ht!==b||yt!==M||Ht!==g)&&(i.blendFuncSeparate(Ut[ot],Ut[ht],Ut[yt],Ut[Ht]),w=ot,b=ht,M=yt,g=Ht),(lt.equals(y)===!1||Zt!==C)&&(i.blendColor(lt.r,lt.g,lt.b,Zt),y.copy(lt),C=Zt),p=N,R=!1}function fn(N,J){N.side===rn?_t(i.CULL_FACE):et(i.CULL_FACE);let ot=N.side===Tn;J&&(ot=!ot),oe(ot),N.blending===xr&&N.transparent===!1?ce(jn):ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let ht=N.stencilWrite;l.setTest(ht),ht&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ve(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function In(N){N!==Qu?(et(i.CULL_FACE),N!==L&&(N===kc?i.cullFace(i.BACK):N===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),L=N}function de(N){N!==D&&(k&&i.lineWidth(N),D=N)}function Ve(N,J,ot){N?(et(i.POLYGON_OFFSET_FILL),(F!==J||U!==ot)&&(F=J,U=ot,r.getReversed()&&(J=-J,ot=-ot),i.polygonOffset(J,ot))):_t(i.POLYGON_OFFSET_FILL)}function Ln(N){N?et(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function Zn(N){N===void 0&&(N=i.TEXTURE0+q-1),rt!==N&&(i.activeTexture(N),rt=N)}function z(N,J,ot){ot===void 0&&(rt===null?ot=i.TEXTURE0+q-1:ot=rt);let ht=bt[ot];ht===void 0&&(ht={type:void 0,texture:void 0},bt[ot]=ht),(ht.type!==N||ht.texture!==J)&&(rt!==ot&&(i.activeTexture(ot),rt=ot),i.bindTexture(N,J||Z[N]),ht.type=N,ht.texture=J)}function Jn(){let N=bt[rt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ie(){try{i.compressedTexImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function pt(){try{i.texSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Ye(){try{i.texSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function at(){try{i.texImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function it(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function ft(N,J){d[N]!==J&&(i.pixelStorei(N,J),d[N]=J)}function mt(N){B.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),B.copy(N))}function Q(N){nt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),nt.copy(N))}function j(N,J){let ot=c.get(J);ot===void 0&&(ot=new WeakMap,c.set(J,ot));let ht=ot.get(N);ht===void 0&&(ht=i.getUniformBlockIndex(J,N.name),i.uniformBlockBinding(J,ht,ht),ot.set(N,ht))}function dt(N,J,ot){let vt=c.get(J).get(N);o[vt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,ot),o[vt]=ot)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},rt=null,bt={},u={},o={},m=new WeakMap,v=[],x=null,f=!1,p=null,_=null,w=null,b=null,S=null,M=null,g=null,y=new le(0,0,0),C=0,R=!1,P=null,L=null,D=null,F=null,U=null,B.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),l.reset()}return{buffers:{color:a,depth:r,stencil:l},enable:et,disable:_t,bindFramebuffer:$t,getBoundFramebuffer:Et,drawBuffers:Yt,useProgram:jt,setBlending:ce,setMaterial:fn,setFlipSided:oe,setCullFace:In,setLineWidth:de,setPolygonOffset:Ve,setScissorTest:Ln,activeTexture:Zn,bindTexture:z,unbindTexture:Jn,compressedTexImage2D:Ie,compressedTexImage3D:Le,texImage2D:H,texImage3D:at,pixelStorei:ft,getParameter:it,updateUBOMapping:j,uniformBlockBinding:dt,texStorage2D:I,texStorage3D:E,texSubImage2D:pt,texSubImage3D:Ye,compressedTexSubImage2D:kt,compressedTexSubImage3D:Xt,scissor:mt,viewport:Q,reset:Ct}}function s_(i,t,e,n,s,a,r){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,d=new Set,u,m=new WeakMap,v=new Set,x=new FinalizationRegistry(I=>v.delete(I)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return f?new OffscreenCanvas(I,E):Wr("canvas")}function _(I,E,H){let at=1,it=Xt(I);if((it.width>H||it.height>H)&&(at=H/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ft=Math.floor(at*it.width),mt=Math.floor(at*it.height);u===void 0&&(u=p(ft,mt));let Q=E?p(ft,mt):u;return Q.width=ft,Q.height=mt,Q.getContext("2d").drawImage(I,0,0,ft,mt),Vt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ft+"x"+mt+")."),Q}else return"data"in I&&Vt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function w(I){return I.type===ni&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,E,H,at,it,ft=!1){if(I!==null){if(i[I]!==void 0)return i[I];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let mt;at&&(mt=t.get("EXT_texture_norm16"),mt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8),H===i.UNSIGNED_SHORT&&mt&&(Q=mt.R16_EXT),H===i.SHORT&&mt&&(Q=mt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),E===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8),H===i.UNSIGNED_SHORT&&mt&&(Q=mt.RG16_EXT),H===i.SHORT&&mt&&(Q=mt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(H===i.UNSIGNED_SHORT&&mt&&(Q=mt.RGB16_EXT),H===i.SHORT&&mt&&(Q=mt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let j=ft?Vr:ae.getTransfer(it);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=j===ge?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&mt&&(Q=mt.RGBA16_EXT),H===i.SHORT&&mt&&(Q=mt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(I,E){let H;return I?E===null||E===Wn||E===Us?H=i.DEPTH24_STENCIL8:E===ni?H=i.DEPTH32F_STENCIL8:E===vr&&(H=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wn||E===Us?H=i.DEPTH_COMPONENT24:E===ni?H=i.DEPTH_COMPONENT32F:E===vr&&(H=i.DEPTH_COMPONENT16),H}function y(I,E){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ne&&I.minFilter!==Se?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function C(I){let E=new WeakRef(I);n.get(I).__ref=E,v.add(E),x.register(I,E,E)}function R(I){let E=n.get(I).__ref;E!==void 0&&(v.delete(E),x.unregister(E))}function P(I){D(I.target)}function L(I){F(I.target)}function D(I){I.removeEventListener("dispose",P),R(I),q(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function F(I){I.removeEventListener("dispose",L),R(I),st(I)}function U(){for(let I of v){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):D(E))}v.clear(),d.clear()}function q(I){let E=n.get(I);if(E.__webglInit===void 0)return;let H=I.source,at=m.get(H);if(at){let it=at[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(I),Object.keys(at).length===0&&m.delete(H)}n.remove(I)}function k(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let H=I.source,at=m.get(H);delete at[E.__cacheKey],r.memory.textures--}function st(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=I.depthTexture;if(H&&H.renderTarget===I&&D(H),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let ft=0;ft<E.__webglFramebuffer[it].length;ft++)i.deleteFramebuffer(E.__webglFramebuffer[it][ft]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let at=I.textures;for(let it=0,ft=at.length;it<ft;it++){let mt=n.get(at[it]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),r.memory.textures--),n.remove(at[it])}n.remove(I)}let $=0;function rt(){$=0}function bt(){return $}function A(I){$=I}function K(){let I=$;return I>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,I}function B(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function nt(I,E){let H=n.get(I);if(I.isVideoTexture&&Ye(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let at=I.image;if(at===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(H,I,E);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function tt(I,E){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){ce(H,I,E);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function Z(I,E){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){ce(H,I,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function et(I,E){let H=n.get(I);if(I.version>0&&H.__version!==I.version){fn(H,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}let _t={[Ti]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},$t={[Ne]:i.NEAREST,[Vo]:i.NEAREST_MIPMAP_NEAREST,[jc]:i.NEAREST_MIPMAP_LINEAR,[Se]:i.LINEAR,[vf]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},Et={[bf]:i.NEVER,[hh]:i.ALWAYS,[Sf]:i.LESS,[lh]:i.LEQUAL,[wf]:i.EQUAL,[ch]:i.GEQUAL,[Ef]:i.GREATER,[Tf]:i.NOTEQUAL};function Yt(I,E){let H=E.magFilter,at=E.minFilter;if(E.type===ni&&E.format!==Ai&&E.format!==Li&&t.has("OES_texture_float_linear")===!1&&((H!==Ne||at!==Ne&&at!==Vo)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ne,at=at!==Ne&&at!==Se&&E.mipmaps.length>0?Vo:Ne),i.texParameteri(I,i.TEXTURE_WRAP_S,_t[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,_t[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,_t[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,$t[H]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,$t[at]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Et[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ne||E.minFilter!==jc&&E.minFilter!==An||E.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function jt(I,E){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",P),C(E));let at=E.source,it=m.get(at);it===void 0&&(it={},m.set(at,it));let ft=B(E);if(ft!==I.__cacheKey){it[ft]===void 0&&(it[ft]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),it[ft].usedTimes++;let mt=it[I.__cacheKey];mt!==void 0&&(it[I.__cacheKey].usedTimes--,mt.usedTimes===0&&k(E)),I.__cacheKey=ft,I.__webglTexture=it[ft].texture}return H}function Wt(I,E,H){return Math.floor(Math.floor(I/H)/E)}function Ut(I,E,H,at){let ft=I.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,at,E.data);else{ft.sort((Ct,N)=>Ct.start-N.start);let mt=0;for(let Ct=1;Ct<ft.length;Ct++){let N=ft[mt],J=ft[Ct],ot=N.start+N.count,ht=Wt(J.start,E.width,4),vt=Wt(N.start,E.width,4);J.start<=ot+1&&ht===vt&&Wt(J.start+J.count-1,E.width,4)===ht?N.count=Math.max(N.count,J.start+J.count-N.start):(++mt,ft[mt]=J)}ft.length=mt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ct=0,N=ft.length;Ct<N;Ct++){let J=ft[Ct],ot=Math.floor(J.start/4),ht=Math.ceil(J.count/4),vt=ot%E.width,yt=Math.floor(ot/E.width),Ht=ht,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,vt,yt,Ht,lt,H,at,E.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function ce(I,E,H){let at=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=i.TEXTURE_3D);let it=jt(I,E),ft=E.source;e.bindTexture(at,I.__webglTexture,i.TEXTURE0+H);let mt=n.get(ft);if(ft.version!==mt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let lt=ae.getPrimaries(ae.workingColorSpace),Zt=E.colorSpace===$i?null:ae.getPrimaries(E.colorSpace),Dt=E.colorSpace===$i||lt===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let j=_(E.image,!1,s.maxTextureSize);j=kt(E,j);let dt=a.convert(E.format,E.colorSpace),Ct=a.convert(E.type),N=M(E.internalFormat,dt,Ct,E.normalized,E.colorSpace,E.isVideoTexture);Yt(at,E);let J,ot=E.mipmaps,ht=E.isVideoTexture!==!0,vt=mt.__version===void 0||it===!0,yt=ft.dataReady,Ht=y(E,j);if(E.isDepthTexture)N=g(E.format===Li,E.type),vt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,N,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,dt,Ct,null));else if(E.isDataTexture)if(ot.length>0){ht&&vt&&e.texStorage2D(i.TEXTURE_2D,Ht,N,ot[0].width,ot[0].height);for(let lt=0,Zt=ot.length;lt<Zt;lt++)J=ot[lt],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,dt,Ct,J.data):e.texImage2D(i.TEXTURE_2D,lt,N,J.width,J.height,0,dt,Ct,J.data);E.generateMipmaps=!1}else ht?(vt&&e.texStorage2D(i.TEXTURE_2D,Ht,N,j.width,j.height),yt&&Ut(E,j,dt,Ct)):e.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,dt,Ct,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ht&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,N,ot[0].width,ot[0].height,j.depth);for(let lt=0,Zt=ot.length;lt<Zt;lt++)if(J=ot[lt],E.format!==He)if(dt!==null)if(ht){if(yt)if(E.layerUpdates.size>0){let Dt=gh(J.width,J.height,E.format,E.type);for(let Mt of E.layerUpdates){let Kt=J.data.subarray(Mt*Dt/J.data.BYTES_PER_ELEMENT,(Mt+1)*Dt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Mt,J.width,J.height,1,dt,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,j.depth,dt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,N,J.width,J.height,j.depth,0,J.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,j.depth,dt,Ct,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,N,J.width,J.height,j.depth,0,dt,Ct,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ht&&vt&&e.texStorage2D(i.TEXTURE_2D,Ht,N,ot[0].width,ot[0].height);for(let lt=0,Zt=ot.length;lt<Zt;lt++)J=ot[lt],E.format!==He?dt!==null?ht?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,dt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,N,J.width,J.height,0,J.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?yt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,dt,Ct,J.data):e.texImage2D(i.TEXTURE_2D,lt,N,J.width,J.height,0,dt,Ct,J.data)}else if(E.isDataArrayTexture)if(ht){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,N,j.width,j.height,j.depth),yt)if(E.layerUpdates.size>0){let lt=gh(j.width,j.height,E.format,E.type);for(let Zt of E.layerUpdates){let Dt=j.data.subarray(Zt*lt/j.data.BYTES_PER_ELEMENT,(Zt+1)*lt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,j.width,j.height,1,dt,Ct,Dt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,Ct,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,dt,Ct,j.data);else if(E.isData3DTexture)ht?(vt&&e.texStorage3D(i.TEXTURE_3D,Ht,N,j.width,j.height,j.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,Ct,j.data)):e.texImage3D(i.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,dt,Ct,j.data);else if(E.isFramebufferTexture){if(vt)if(ht)e.texStorage2D(i.TEXTURE_2D,Ht,N,j.width,j.height);else{let lt=j.width,Zt=j.height;for(let Dt=0;Dt<Ht;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,N,lt,Zt,0,dt,Ct,null),lt>>=1,Zt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==lt){lt.appendChild(j),d.add(E),lt.onpaint=Kt=>{let Ge=Kt.changedElements;for(let ci of d)Ge.includes(ci.image)&&(ci.needsUpdate=!0)},lt.requestPaint();return}let Zt;try{Zt=lt.getElementImageDefaultSize(j)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;lt.requestPaint();return}let Dt=Math.ceil(Zt.width),Mt=Math.ceil(Zt.height);if(Dt===0||Mt===0)return;(vt||I.__width!==Dt||I.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Dt,I.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Dt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ht&&vt){let lt=Xt(ot[0]);e.texStorage2D(i.TEXTURE_2D,Ht,N,lt.width,lt.height)}for(let lt=0,Zt=ot.length;lt<Zt;lt++)J=ot[lt],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,dt,Ct,J):e.texImage2D(i.TEXTURE_2D,lt,N,dt,Ct,J);E.generateMipmaps=!1}else if(ht){if(vt){let lt=Xt(j);e.texStorage2D(i.TEXTURE_2D,Ht,N,lt.width,lt.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Ct,j)}else e.texImage2D(i.TEXTURE_2D,0,N,dt,Ct,j);w(E)&&E.mipmapsAutoUpdate===!0&&b(at),mt.__version=ft.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function fn(I,E,H){if(E.image.length!==6)return;let at=jt(I,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let ft=n.get(it);if(it.version!==ft.__version||at===!0){e.activeTexture(i.TEXTURE0+H);let mt=ae.getPrimaries(ae.workingColorSpace),Q=E.colorSpace===$i?null:ae.getPrimaries(E.colorSpace),j=E.colorSpace===$i||mt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let dt=E.isCompressedTexture||E.image[0].isCompressedTexture,Ct=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Mt=0;Mt<6;Mt++)!dt&&!Ct?N[Mt]=_(E.image[Mt],!0,s.maxCubemapSize):N[Mt]=Ct?E.image[Mt].image:E.image[Mt],N[Mt]=kt(E,N[Mt]);let J=N[0],ot=a.convert(E.format,E.colorSpace),ht=a.convert(E.type),vt=M(E.internalFormat,ot,ht,E.normalized,E.colorSpace),yt=E.isVideoTexture!==!0,Ht=ft.__version===void 0||at===!0,lt=it.dataReady,Zt=y(E,J);Yt(i.TEXTURE_CUBE_MAP,E);let Dt;if(E.isDepthTexture){if(vt=g(E.format===Li,E.type),Ht)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,J.width,J.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,J.width,J.height,0,ot,ht,null)}else if(dt){yt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,vt,J.width,J.height);for(let Mt=0;Mt<6;Mt++){Dt=N[Mt].mipmaps;for(let Kt=0;Kt<Dt.length;Kt++){let Ge=Dt[Kt];E.format!==He?ot!==null?yt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,0,0,Ge.width,Ge.height,ot,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,vt,Ge.width,Ge.height,0,Ge.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,0,0,Ge.width,Ge.height,ot,ht,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,vt,Ge.width,Ge.height,0,ot,ht,Ge.data)}}}else{if(Dt=E.mipmaps,yt&&Ht){Dt.length>0&&Zt++;let Mt=Xt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,vt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Ct){yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,N[Mt].width,N[Mt].height,ot,ht,N[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,N[Mt].width,N[Mt].height,0,ot,ht,N[Mt].data);for(let Kt=0;Kt<Dt.length;Kt++){let ci=Dt[Kt].image[Mt].image;yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,0,0,ci.width,ci.height,ot,ht,ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,vt,ci.width,ci.height,0,ot,ht,ci.data)}}else{yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ot,ht,N[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,ot,ht,N[Mt]);for(let Kt=0;Kt<Dt.length;Kt++){let Ge=Dt[Kt];yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,0,0,ot,ht,Ge.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,vt,ot,ht,Ge.image[Mt])}}}w(E)&&E.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ft.__version=it.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function oe(I,E,H,at,it,ft){let mt=a.convert(H.format,H.colorSpace),Q=a.convert(H.type),j=M(H.internalFormat,mt,Q,H.normalized,H.colorSpace),dt=n.get(E),Ct=n.get(H);if(Ct.__renderTarget=E,!dt.__hasExternalTextures){let N=Math.max(1,E.width>>ft),J=Math.max(1,E.height>>ft);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ft,j,N,J,E.depth,0,mt,Q,null):e.texImage2D(it,ft,j,N,J,0,mt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),pt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,it,Ct.__webglTexture,0,Le(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,it,Ct.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(I,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let at=E.depthTexture,it=at&&at.isDepthTexture?at.type:null,ft=g(E.stencilBuffer,it),mt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(E),ft,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(E),ft,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ft,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,I)}else{let at=E.textures;for(let it=0;it<at.length;it++){let ft=at[it],mt=a.convert(ft.format,ft.colorSpace),Q=a.convert(ft.type),j=M(ft.internalFormat,mt,Q,ft.normalized,ft.colorSpace);pt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(E),j,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(E),j,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,j,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(I,E,H){let at=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(E.depthTexture);it.__renderTarget=E;let ft=at?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||ft.width!==E.width||ft.height!==E.height)&&(ft.width=E.width,ft.height=E.height,E.depthTexture.needsUpdate=!0),at?et(E.depthTexture,0):nt(E.depthTexture,0);let mt=it.__webglTexture,Q=Le(E),j=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,dt=E.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ai)pt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,j,mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,dt,j,mt,0);else if(E.depthTexture.format===Li)pt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,j,mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,dt,j,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(I){let E=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let at=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),at){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=at}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let at=0;at<6;at++)de(E.__webglFramebuffer[at],I,at);else I.texture.mipmaps.length>0?de(E.__webglFramebuffer[0],I,0):de(E.__webglFramebuffer,I,0);else if(H){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]===void 0)E.__webglDepthbuffer[at]=i.createRenderbuffer(),In(E.__webglDepthbuffer[at],I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),In(E.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ln(I,E,H){let at=n.get(I);E!==void 0&&oe(at.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ve(I)}function Zn(I){let E=I.texture,H=n.get(I),at=n.get(E);I.addEventListener("dispose",L),C(I);let it=I.textures,ft=I.isWebGLCubeRenderTarget===!0,mt=it.length>1;if(mt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=E.version,r.memory.textures++),ft){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let j=0;j<E.mipmaps.length;j++)H.__webglFramebuffer[Q][j]=i.createFramebuffer()}else H.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)H.__webglFramebuffer[Q]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(mt)for(let Q=0,j=it.length;Q<j;Q++){let dt=n.get(it[Q]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&pt(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let j=it[Q];H.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let dt=a.convert(j.format,j.colorSpace),Ct=a.convert(j.type),N=M(j.internalFormat,dt,Ct,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),J=Le(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),In(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)oe(H.__webglFramebuffer[Q][j],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else oe(H.__webglFramebuffer[Q],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(E)?b(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let Q=0,j=it.length;Q<j;Q++){let dt=it[Q],Ct=n.get(dt),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Ct.__webglTexture),Yt(N,dt),oe(H.__webglFramebuffer,I,dt,i.COLOR_ATTACHMENT0+Q,N,0),w(dt)&&b(N)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,at.__webglTexture),Yt(Q,E),E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)oe(H.__webglFramebuffer[j],I,E,i.COLOR_ATTACHMENT0,Q,j);else oe(H.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,Q,0);w(E)?b(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Ve(I)}function z(I){let E=I.textures;for(let H=0,at=E.length;H<at;H++){let it=E[H];if(w(it)&&it.mipmapsAutoUpdate===!0){let ft=S(I),mt=n.get(it).__webglTexture;e.bindTexture(ft,mt),b(ft),e.unbindTexture()}}}let Jn=[];function Ie(I){if(I.samples>0){if(pt(I)===!1){let E=I.textures,H=I.width,at=I.height,it=i.COLOR_BUFFER_BIT,ft=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(I),Q=E.length>1;if(Q)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Ct=n.get(E[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,H,at,0,0,H,at,it,i.NEAREST),o===!0&&(Jn.length=0,Jn.push(i.COLOR_ATTACHMENT0+dt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Jn.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Ct=n.get(E[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&o){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Le(I){return Math.min(s.maxSamples,I.samples)}function pt(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ye(I){let E=r.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function kt(I,E){let H=I.colorSpace,at=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Is&&H!==$i&&(ae.getTransfer(H)===ge?(at!==He||it!==Gn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",H)),E}function Xt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=rt,this.getTextureUnits=bt,this.setTextureUnits=A,this.setTexture2D=nt,this.setTexture2DArray=tt,this.setTexture3D=Z,this.setTextureCube=et,this.rebindTextures=Ln,this.setupRenderTarget=Zn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=pt,this.dispose=U}function r_(i,t){function e(n,s=$i){let a,r=ae.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===He)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===ah)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===Rn)return i.RG;if(n===Yo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(r===ge)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===la)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===la)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===Jo||n===Ko||n===Qo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Zo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ko)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===tl||n===el||n===nl||n===il||n===fa||n===sl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===jo||n===tl)return r===ge?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===el)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===nl)return a.COMPRESSED_R11_EAC;if(n===il)return a.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return a.COMPRESSED_RG11_EAC;if(n===sl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===rl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===yl||n===Ml)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===_l)return r===ge?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===Sl||n===da||n===wl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===bl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xe({vertexShader:a_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Ri{constructor(t,e){super();let n=this,s=null,a=1,r=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,m=null,v=null,x=typeof XRWebGLBinding<"u",f=new Th,p={},_=e.getContextAttributes(),w=null,b=null,S=[],M=[],g=new zt,y=null,C=null,R=new wn;R.viewport=new ee;let P=new wn;P.viewport=new ee;let L=[R,P],D=new ko,F=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let nt=S[B];return nt===void 0&&(nt=new ur,S[B]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(B){let nt=S[B];return nt===void 0&&(nt=new ur,S[B]=nt),nt.getGripSpace()},this.getHand=function(B){let nt=S[B];return nt===void 0&&(nt=new ur,S[B]=nt),nt.getHandSpace()};function q(B){let nt=M.indexOf(B.inputSource);if(nt===-1)return;let tt=S[nt];tt!==void 0&&(tt.update(B.inputSource,B.frame,c||r),tt.dispatchEvent({type:B.type,data:B.inputSource}))}function k(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",st);for(let B=0;B<S.length;B++){let nt=M[B];nt!==null&&(M[B]=null,S[B].disconnect(nt))}F=null,U=null,f.reset();for(let B in p)delete p[B];if(t.setRenderTarget(w),m=null,u=null,d=null,s=null,b=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),C!==null){let B=C.camera;B.fov=C.fov,B.zoom=C.zoom,B.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){a=B,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){l=B,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",k),s.addEventListener("inputsourceschange",st),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,Z=null,et=null;_.depth&&(et=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=_.stencil?Li:Ai,Z=_.stencil?Us:Wn);let _t={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(_t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Je(u.textureWidth,u.textureHeight,{format:He,type:Gn,depthTexture:new gi(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Je(m.framebufferWidth,m.framebufferHeight,{format:He,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await s.requestReferenceSpace(l),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function st(B){for(let nt=0;nt<B.removed.length;nt++){let tt=B.removed[nt],Z=M.indexOf(tt);Z>=0&&(M[Z]=null,S[Z].disconnect(tt))}for(let nt=0;nt<B.added.length;nt++){let tt=B.added[nt],Z=M.indexOf(tt);if(Z===-1){for(let _t=0;_t<S.length;_t++)if(_t>=M.length){M.push(tt),Z=_t;break}else if(M[_t]===null){M[_t]=tt,Z=_t;break}if(Z===-1)break}let et=S[Z];et&&et.connect(tt)}}function $(B,nt){nt===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(nt.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let nt=B.near,tt=B.far;f.texture!==null&&(f.depthNear>0&&(nt=f.depthNear),f.depthFar>0&&(tt=f.depthFar)),D.near=P.near=R.near=nt,D.far=P.far=R.far=tt,(F!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,U=D.far),D.layers.mask=B.layers.mask|6,R.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let Z=B.parent,et=D.cameras;$(D,Z);for(let _t=0;_t<et.length;_t++)$(et[_t],Z);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&B.isPerspectiveCamera&&(C={camera:B,fov:B.fov,zoom:B.zoom}),rt(B,D,Z)};function rt(B,nt,tt){tt===null?B.matrix.copy(nt.matrixWorld):(B.matrix.copy(tt.matrixWorld),B.matrix.invert(),B.matrix.multiply(nt.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(nt.projectionMatrix),B.projectionMatrixInverse.copy(nt.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Mo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return o},this.setFoveation=function(B){o=B,u!==null&&(u.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(B){return p[B]};let bt=null;function A(B,nt){if(h=nt.getViewerPose(c||r),v=nt,h!==null){let tt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Z=!1;tt.length!==D.cameras.length&&(D.cameras.length=0,Z=!0);for(let Et=0;Et<tt.length;Et++){let Yt=tt[Et],jt=null;if(m!==null)jt=m.getViewport(Yt);else{let Ut=d.getViewSubImage(u,Yt);jt=Ut.viewport,Et===0&&(t.setRenderTargetTextures(b,Ut.colorTexture,Ut.depthStencilTexture),t.setRenderTarget(b))}let Wt=L[Et];Wt===void 0&&(Wt=new wn,Wt.layers.enable(Et),Wt.viewport=new ee,L[Et]=Wt),Wt.matrix.fromArray(Yt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Yt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(jt.x,jt.y,jt.width,jt.height),Et===0&&(D.matrix.copy(Wt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Z===!0&&D.cameras.push(Wt)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Et=d.getDepthInformation(tt[0]);Et&&Et.isValid&&Et.texture&&f.init(Et,s.renderState)}if(et&&et.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Et=0;Et<tt.length;Et++){let Yt=tt[Et].camera;if(Yt){let jt=p[Yt];jt||(jt=new jr,p[Yt]=jt);let Wt=d.getCameraImage(Yt);jt.sourceTexture=Wt}}}}for(let tt=0;tt<S.length;tt++){let Z=M[tt],et=S[tt];Z!==null&&et!==void 0&&et.update(Z,nt,c||r)}bt&&bt(B,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),v=null}let K=new id;K.setAnimationLoop(A),this.setAnimationLoop=function(B){bt=B},this.dispose=function(){}}},l_=new fe,dd=new qt;dd.set(-1,0,0,0,1,0,0,0,1);function c_(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,dh(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,_,w,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(f,p):p.isMeshLambertMaterial?(a(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(f,p),d(f,p)):p.isMeshPhongMaterial?(a(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(f,p),u(f,p),p.isMeshPhysicalMaterial&&m(f,p,b)):p.isMeshMatcapMaterial?(a(f,p),v(f,p)):p.isMeshDepthMaterial?a(f,p):p.isMeshDistanceMaterial?(a(f,p),x(f,p)):p.isMeshNormalMaterial?a(f,p):p.isLineBasicMaterial?(r(f,p),p.isLineDashedMaterial&&l(f,p)):p.isPointsMaterial?o(f,p,_,w):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Tn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Tn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let _=t.get(p),w=_.envMap,b=_.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(dd),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function r(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function l(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function o(f,p,_,w){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*_,f.scale.value=w*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,_){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){let _=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h_(i,t,e,n){let s={},a={};function r(_,w){let b=w.program;n.uniformBlockBinding(_,b,s[_.id])}function l(_,w){let b=s[_.id];b===void 0&&(v(_),b=o(_),s[_.id]=b,_.addEventListener("dispose",f));let S=w.program;n.updateUBOMapping(_,S);let M=t.render.frame;a[_.id]!==M&&(c(_),a[_.id]=M)}function o(_){let w=i.createBuffer(),b=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],b=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,g=b.length;M<g;M++){let y=b[M];if(Array.isArray(y))for(let C=0,R=y.length;C<R;C++)h(y[C],M,C,S);else h(y,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,b,S){if(u(_,w,b,S)===!0){let M=_.__offset,g=_.value;if(Array.isArray(g)){let y=0;for(let C=0;C<g.length;C++){let R=g[C],P=x(R,!0);d(R,_.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function d(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function u(_,w,b,S){let M=_.value,g=w+"_"+b;if(Array.isArray(M)){S[g]===void 0&&(S[g]=[]);let y=S[g],C=!1;for(let R=0;R<M.length;R++)m(M[R],y,R)===!0&&(C=!0);return C}return m(M,S,g)}function m(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{let S=w[b];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function v(_){let w=_.uniforms,b=0,S=16;for(let g=0,y=w.length;g<y;g++){let C=Array.isArray(w[g])?w[g]:[w[g]];for(let R=0,P=C.length;R<P;R++){let L=C[R],D=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(w[g])||Array.isArray(L.value),U=b;for(let k=0,st=D.length;k<st;k++){let $=D[k],rt=x($,F),bt=b%S,A=bt%rt.boundary,K=bt+A;b+=A,K!==0&&S-K<rt.storage&&(b+=S-K),k===0&&(U=b),b+=rt.storage}let q=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new q((b-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let M=b%S;return M>0&&(b+=S-M),_.__size=b,_.__cache={},this}function x(_,w){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(_){let w=_.target;w.removeEventListener("dispose",f),i.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},a={}}return{bind:r,update:l,dispose:p}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function f_(){return Di===null&&(Di=new kn(u_,16,16,Rn,cn),Di.name="DFG_LUT",Di.minFilter=Se,Di.magFilter=Se,Di.wrapS=Dn,Di.wrapT=Dn,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Il=class{constructor(t={}){let{canvas:e=Rf(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Gn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=r;let x=m,f=new Set([$o,Yo,Xo]),p=new Set([Gn,Wn,vr,Us,Wo,qo]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,g=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,L=null,D=null,F=null,U=null;this._outputColorSpace=Sn;let q=0,k=0,st=null,$=-1,rt=null,bt=new ee,A=new ee,K=null,B=new le(0),nt=0,tt=e.width,Z=e.height,et=1,_t=null,$t=null,Et=new ee(0,0,tt,Z),Yt=new ee(0,0,tt,Z),jt=!1,Wt=new Ds,Ut=new To,ce=!1,fn=!1,oe=new fe,In=new G,de=new ee,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ln=!1;function Zn(){return st===null?et:1}let z=n;function Jn(T,O){return e.getContext(T,O)}let Ie,Le,pt,Ye,kt,Xt,I,E,H,at,it,ft,mt,Q,j,dt,Ct,N,J,ot,ht,vt,yt;try{let T={alpha:!0,depth:s,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),z===null){let O="webgl2";if(z=Jn(O,T),z===null)throw Jn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(T){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ot("WebGLRenderer: "+T.message),T}function Ht(){Ie=new Sx(z),Ie.init(),ht=new r_(z,Ie),Le=new fx(z,Ie,t,ht),pt=new i_(z,Ie),Le.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),D=z.createFramebuffer(),F=z.createFramebuffer(),U=z.createFramebuffer(),Ye=new Tx(z),kt=new Gv,Xt=new s_(z,Ie,pt,kt,Le,ht,Ye),I=new bx(R),E=new E0(z),vt=new hx(z,E),H=new wx(z,E,Ye,vt),at=new Rx(z,H,E,vt,Ye),N=new Ax(z,Le,Xt),j=new dx(kt),it=new Vv(R,I,Ie,Le,vt,j),ft=new c_(R,kt),mt=new qv,Q=new Kv(Ie),Ct=new cx(R,I,pt,at,v,o),dt=new n_(R,at,Le),yt=new h_(z,Ye,Le,pt),J=new ux(z,Ie,Ye),ot=new Ex(z,Ie,Ye),Ye.programs=it.programs,R.capabilities=Le,R.extensions=Ie,R.properties=kt,R.renderLists=mt,R.shadowMap=dt,R.state=pt,R.info=Ye}x!==Gn&&(C=new Px(x,e.width,e.height,l,s,a));let lt=new Ah(R,z);this.xr=lt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Ie.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ie.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(T){T===void 0||T===et||(et=T,this.setSize(tt,Z,!1))},this.getSize=function(T){return T.set(tt,Z)},this.setSize=function(T,O,X=!0){if(lt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=T,Z=O,e.width=Math.floor(T*et),e.height=Math.floor(O*et),X===!0&&(e.style.width=T+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(tt*et,Z*et).floor()},this.setDrawingBufferSize=function(T,O,X){tt=T,Z=O,et=X,e.width=Math.floor(T*X),e.height=Math.floor(O*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===Gn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(bt)},this.getViewport=function(T){return T.copy(Et)},this.setViewport=function(T,O,X,V){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,O,X,V),pt.viewport(bt.copy(Et).multiplyScalar(Zn()).round())},this.getScissor=function(T){return T.copy(Yt)},this.setScissor=function(T,O,X,V){T.isVector4?Yt.set(T.x,T.y,T.z,T.w):Yt.set(T,O,X,V),pt.scissor(A.copy(Yt).multiplyScalar(Zn()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(T){pt.setScissorTest(jt=T)},this.setOpaqueSort=function(T){_t=T},this.setTransparentSort=function(T){$t=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,X=!0){let V=0;if(T){let W=!1;if(st!==null){let gt=st.texture.format;W=f.has(gt)}if(W){let gt=st.texture.type,Pt=p.has(gt),xt=Ct.getClearColor(),wt=Ct.getClearAlpha(),Ft=xt.r,Gt=xt.g,re=xt.b;Pt?(_[0]=Ft,_[1]=Gt,_[2]=re,_[3]=wt,z.clearBufferuiv(z.COLOR,0,_)):(w[0]=Ft,w[1]=Gt,w[2]=re,w[3]=wt,z.clearBufferiv(z.COLOR,0,w))}else V|=z.COLOR_BUFFER_BIT}O&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),C!==null&&C.dispose(),Ct.dispose(),mt.dispose(),Q.dispose(),Xt.dispose(),kt.dispose(),I.dispose(),at.dispose(),H.dispose(),vt.dispose(),yt.dispose(),it.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",gu),lt.removeEventListener("sessionend",xu),bs.stop()};function Zt(T){T.preventDefault(),uh("WebGLRenderer: Context Lost."),P=!0}function Dt(){uh("WebGLRenderer: Context Restored."),P=!1;let T=Ye.autoReset,O=dt.enabled,X=dt.autoUpdate,V=dt.needsUpdate,W=dt.type;Ht(),Ye.autoReset=T,dt.enabled=O,dt.autoUpdate=X,dt.needsUpdate=V,dt.type=W}function Mt(T){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Kt(T){let O=T.target;O.removeEventListener("dispose",Kt),Ge(O)}function Ge(T){ci(T),kt.remove(T)}function ci(T){let O=kt.get(T).programs;O!==void 0&&(O.forEach(function(X){it.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&it.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,X,V,W,gt){O===null&&(O=Ve);let Pt=W.isMesh&&W.matrixWorld.determinantAffine()<0,xt=Dp(T,O,X,V,W);pt.setMaterial(V,Pt);let wt=X.index,Ft=1;if(V.wireframe===!0){if(wt=H.getWireframeAttribute(X),wt===void 0)return;Ft=2}let Gt=X.drawRange,re=X.attributes.position,Lt=Gt.start*Ft,te=(Gt.start+Gt.count)*Ft;gt!==null&&(Lt=Math.max(Lt,gt.start*Ft),te=Math.min(te,(gt.start+gt.count)*Ft)),wt!==null?(Lt=Math.max(Lt,0),te=Math.min(te,wt.count)):re!=null&&(Lt=Math.max(Lt,0),te=Math.min(te,re.count));let ze=te-Lt;if(ze<0||ze===1/0)return;vt.setup(W,V,xt,X,wt);let Ee,be=J;if(wt!==null&&(Ee=E.get(wt),be=ot,be.setIndex(Ee)),W.isMesh)V.wireframe===!0?(pt.setLineWidth(V.wireframeLinewidth*Zn()),be.setMode(z.LINES)):be.setMode(z.TRIANGLES);else if(W.isLine){let dn=V.linewidth;dn===void 0&&(dn=1),pt.setLineWidth(dn*Zn()),W.isLineSegments?be.setMode(z.LINES):W.isLineLoop?be.setMode(z.LINE_LOOP):be.setMode(z.LINE_STRIP)}else W.isPoints?be.setMode(z.POINTS):W.isSprite&&be.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))be.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let dn=W._multiDrawStarts,It=W._multiDrawCounts,bn=W._multiDrawCount,pe=wt?E.get(wt).bytesPerElement:1,Ss=kt.get(V).currentProgram.getUniforms();for(let pn=0;pn<bn;pn++)Ss.setValue(z,"_gl_DrawID",pn),be.render(dn[pn]/pe,It[pn])}else if(W.isInstancedMesh)be.renderInstances(Lt,ze,W.count);else if(X.isInstancedBufferGeometry){let dn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,It=Math.min(X.instanceCount,dn);be.renderInstances(Lt,ze,It)}else be.render(Lt,ze)};function mu(T,O,X,V){L!==null&&T.isNodeMaterial&&L.setObject(V,T),ce===!0&&j.setState(T,X,!1),T.transparent===!0&&T.side===rn&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,Ur(T,O,V),T.side=Ii,T.needsUpdate=!0,Ur(T,O,V),T.side=rn):Ur(T,O,V)}this.compile=function(T,O,X=null){X===null&&(X=T),L!==null&&L.renderStart(T,O,X),M=Q.get(X),M.init(O),y.push(M),X.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),T!==X&&T.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),fn=this.localClippingEnabled,ce=j.init(this.clippingPlanes,fn),ce===!0&&j.setGlobalState(this.clippingPlanes,O),L!==null&&dt.render(M.state.shadowsArray,X,O);let V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let gt=W.material;if(gt)if(Array.isArray(gt))for(let Pt=0;Pt<gt.length;Pt++){let xt=gt[Pt];mu(xt,X,O,W),V.add(xt)}else mu(gt,X,O,W),V.add(gt)}),M=y.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(T,O,X=null){let V=this.compile(T,O,X);return new Promise(W=>{function gt(){if(V.forEach(function(Pt){let wt=kt.get(Pt).currentProgram;(wt===void 0||wt.isReady())&&V.delete(Pt)}),V.size===0){W(T);return}setTimeout(gt,10)}Ie.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let lc=null;function Ip(T){lc&&lc(T)}function gu(){bs.stop()}function xu(){bs.start()}let bs=new id;bs.setAnimationLoop(Ip),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(T){lc=T,lt.setAnimationLoop(T),T===null?bs.stop():bs.start()},lt.addEventListener("sessionstart",gu),lt.addEventListener("sessionend",xu),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(T,O);let X=lt.enabled===!0&&lt.isPresenting===!0,V=C!==null&&(st===null||X)&&C.begin(R,st);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(O),O=lt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,st),M=Q.get(T,y.length),M.init(O),M.state.textureUnits=Xt.getTextureUnits(),y.push(M),oe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ut.setFromArrayCamera(O):Wt.setFromProjectionMatrix(oe,Qn,O.reversedDepth),fn=this.localClippingEnabled,ce=j.init(this.clippingPlanes,fn),S=mt.get(T,g.length),S.init(),g.push(S),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Pt=R.xr.getDepthSensingMesh();Pt!==null&&cc(Pt,O,-1/0,R.sortObjects)}cc(T,O,0,R.sortObjects),S.finish(),L!==null&&L.updateLights(M.state.lightsArray),R.sortObjects===!0&&S.sort(_t,$t),Ln=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ln&&Ct.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),ce===!0&&j.beginShadows();let W=M.state.shadowsArray;if(dt.render(W,T,O),ce===!0&&j.endShadows(),(V&&C.hasRenderPass())===!1){let Pt=S.opaque,xt=S.transmissive;if(M.setupLights(),O.isArrayCamera){let wt=O.cameras;if(xt.length>0)for(let Ft=0,Gt=wt.length;Ft<Gt;Ft++){let re=wt[Ft];_u(Pt,xt,T,re)}Ln&&Ct.render(T);for(let Ft=0,Gt=wt.length;Ft<Gt;Ft++){let re=wt[Ft];vu(S,T,re,re.viewport)}}else xt.length>0&&_u(Pt,xt,T,O),Ln&&Ct.render(T),vu(S,T,O)}st!==null&&k===0&&(Xt.updateMultisampleRenderTarget(st),Xt.updateRenderTargetMipmap(st)),V&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),vt.resetDefaultState(),$=-1,rt=null,y.pop(),y.length>0?(M=y[y.length-1],Xt.setTextureUnits(M.state.textureUnits),ce===!0&&j.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,L!==null&&L.renderEnd()};function cc(T,O,X,V){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Pt=O.isArrayCamera?Ut:Wt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){V&&de.setFromMatrixPosition(T.matrixWorld).applyMatrix4(oe);let xt=at.update(T),wt=T.material;wt.visible&&S.push(T,xt,wt,X,de.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Pt=O.isArrayCamera?Ut:Wt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){let xt=at.update(T),wt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),de.copy(T.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),de.copy(xt.boundingSphere.center)),de.applyMatrix4(T.matrixWorld).applyMatrix4(oe)),Array.isArray(wt)){let Ft=xt.groups;for(let Gt=0,re=Ft.length;Gt<re;Gt++){let Lt=Ft[Gt],te=wt[Lt.materialIndex];te&&te.visible&&S.push(T,xt,te,X,de.z,Lt,O)}}else wt.visible&&S.push(T,xt,wt,X,de.z,null,O)}}}let gt=T.children;for(let Pt=0,xt=gt.length;Pt<xt;Pt++)cc(gt[Pt],O,X,V)}function vu(T,O,X,V){let{opaque:W,transmissive:gt,transparent:Pt}=T;M.setupLightsView(X),ce===!0&&j.setGlobalState(R.clippingPlanes,X),V&&pt.viewport(bt.copy(V)),W.length>0&&Oa(W,O,X),gt.length>0&&Oa(gt,O,X),Pt.length>0&&Oa(Pt,O,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function _u(T,O,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Lt=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Je(1,1,{generateMipmaps:!0,type:Lt?cn:Gn,minFilter:An,samples:Math.max(4,Le.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let gt=M.state.transmissionRenderTarget[V.id],Pt=V.viewport||bt;gt.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);let xt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(B),nt=R.getClearAlpha(),nt<1&&R.setClearColor(16777215,.5),R.clear(),Ln&&Ct.render(X);let Gt=R.toneMapping;R.toneMapping=ei;let re=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),ce===!0&&j.setGlobalState(R.clippingPlanes,V),Oa(T,X,V),Xt.updateMultisampleRenderTarget(gt),Xt.updateRenderTargetMipmap(gt),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let te=0,ze=O.length;te<ze;te++){let Ee=O[te],{object:be,geometry:dn,material:It,group:bn}=Ee;if(It.side===rn&&be.layers.test(V.layers)){let pe=It.side;It.side=Tn,It.needsUpdate=!0,yu(be,X,V,dn,It,bn),It.side=pe,It.needsUpdate=!0,Lt=!0}}Lt===!0&&(Xt.updateMultisampleRenderTarget(gt),Xt.updateRenderTargetMipmap(gt))}R.setRenderTarget(xt,wt,Ft),R.setClearColor(B,nt),re!==void 0&&(V.viewport=re),R.toneMapping=Gt}function Oa(T,O,X){let V=O.isScene===!0?O.overrideMaterial:null;for(let W=0,gt=T.length;W<gt;W++){let Pt=T[W],{object:xt,geometry:wt,group:Ft}=Pt,Gt=Pt.material;Gt.allowOverride===!0&&V!==null&&(Gt=V),xt.layers.test(X.layers)&&yu(xt,O,X,wt,Gt,Ft)}}function yu(T,O,X,V,W,gt){L!==null&&W.isNodeMaterial&&L.setObject(T,W),T.onBeforeRender(R,O,X,V,W,gt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,O,X,V,T,gt),W.transparent===!0&&W.side===rn&&W.forceSinglePass===!1?(W.side=Tn,W.needsUpdate=!0,R.renderBufferDirect(X,O,V,W,T,gt),W.side=Ii,W.needsUpdate=!0,R.renderBufferDirect(X,O,V,W,T,gt),W.side=rn):R.renderBufferDirect(X,O,V,W,T,gt),T.onAfterRender(R,O,X,V,W,gt)}function Mu(T){let O=0;for(let X of T)X.texture!==null&&O++;return O}function Ur(T,O,X){O.isScene!==!0&&(O=Ve);let V=kt.get(T),W=M.state.lights,gt=M.state.shadowsArray,Pt=W.state.version,xt=it.getParameters(T,W.state,gt,O,X,M.state.lightProbeGridArray),wt=it.getProgramCacheKey(xt),Ft=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let Gt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=I.get(T.envMap||V.environment,Gt),V.envMapRotation=V.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",Kt),Ft=new Map,V.programs=Ft,V.programVariants=new Map);let re=Ft.get(wt);if(re!==void 0){if(V.currentProgram===re&&V.lightsStateVersion===Pt)return Su(T,xt),re}else xt.uniforms=it.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,X,xt),T.onBeforeCompile(xt,R),re=it.acquireProgram(xt,wt),Ft.set(wt,re),V.uniforms=xt.uniforms;let Lt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=j.uniform),Su(T,xt),V.needsLights=Fp(T),V.lightsStateVersion=Pt,V.needsLights&&(Lt.ambientLightColor.value=W.state.ambient,Lt.sunLights.value=W.state.sun,Lt.sunLightShadows.value=W.state.sunShadow,Lt.directionalLights.value=W.state.directional,Lt.directionalLightShadows.value=W.state.directionalShadow,Lt.spotLights.value=W.state.spot,Lt.spotLightShadows.value=W.state.spotShadow,Lt.rectAreaLights.value=W.state.rectArea,Lt.ltc_1.value=W.state.rectAreaLTC1,Lt.ltc_2.value=W.state.rectAreaLTC2,Lt.pointLights.value=W.state.point,Lt.pointLightShadows.value=W.state.pointShadow,Lt.hemisphereLights.value=W.state.hemi,Lt.sunShadowMatrix.value=W.state.sunShadowMatrix,Lt.sunShadowCascade.value=W.state.sunShadowCascade,Lt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Lt.spotLightMatrix.value=W.state.spotLightMatrix,Lt.spotLightMap.value=W.state.spotLightMap,Lt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Mu(M.state.lightProbeGridArray),V.currentProgram=re,V.uniformsList=null,re}function Lp(T,O,X,V,W){let gt=kt.get(T),Pt=gt.currentProgram.id+","+V+","+W,xt=gt.programVariants.get(Pt);return xt===void 0?(xt=Ur(T,O,X),gt.programVariants.set(Pt,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=V,gt.toneMapping=W),xt}function bu(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=_r.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Su(T,O){let X=kt.get(T);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Dp(T,O,X,V,W){O.isScene!==!0&&(O=Ve),Xt.resetTextureUnits();let gt=O.fog,Pt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,xt=st===null?R.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ae.workingColorSpace,wt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ft=I.get(V.envMap||Pt,wt),Gt=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,re=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!X.morphAttributes.position,te=!!X.morphAttributes.normal,ze=!!X.morphAttributes.color,Ee=ei;V.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ee=R.toneMapping);let be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dn=be!==void 0?be.length:0,It=kt.get(V),bn=M.state.lights;if(ce===!0&&(fn===!0||T!==rt)){let Ae=T===rt&&V.id===$;j.setState(V,T,Ae)}let pe=!1,Ss=!1;V.version===It.__version?It.needsLights&&It.lightsStateVersion!==bn.state.version||W.isBatchedMesh&&It.batching===!1||!W.isBatchedMesh&&It.batching===!0||W.isBatchedMesh&&It.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&It.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&It.instancing===!1||!W.isInstancedMesh&&It.instancing===!0||W.isSkinnedMesh&&It.skinning===!1||!W.isSkinnedMesh&&It.skinning===!0||W.isInstancedMesh&&It.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&It.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&It.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&It.instancingMorph===!1&&W.morphTexture!==null||It.envMap!==Ft||V.fog===!0&&It.fog!==gt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==j.numPlanes||It.numIntersection!==j.numIntersection)||It.vertexAlphas!==Gt||It.vertexTangents!==re||It.morphTargets!==Lt||It.morphNormals!==te||It.morphColors!==ze||It.morphTargetsCount!==dn||It.numLightProbeGrids!==Mu(M.state.lightProbeGridArray)?pe=!0:(It.outputColorSpace!==xt||It.toneMapping!==Ee)&&(Ss=!0):(pe=!0,It.__version=V.version);let pn=It.currentProgram;(pe===!0||Ss===!0)&&(pn=Ss===!0?Lp(V,O,W,xt,Ee):Ur(V,O,W),L&&V.isNodeMaterial&&L.onUpdateProgram(V,pn,It));let za=!1,is=!1,ws=!1,he=pn.getUniforms(),nn=It.uniforms;if(pt.useProgram(pn.program)&&(za=!0,is=!0,ws=!0),V.id!==$&&($=V.id,is=!0),za||rt!==T){pt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),he.setValue(z,"projectionMatrix",T.projectionMatrix),he.setValue(z,"viewMatrix",T.matrixWorldInverse);let $e=he.map.cameraPosition;$e!==void 0&&$e.setValue(z,In.setFromMatrixPosition(T.matrixWorld)),Le.logarithmicDepthBuffer&&he.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&he.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),rt!==T&&(rt=T,is=!0,ws=!0)}if(It.needsLights&&(bn.state.sunShadowMap.length>0&&he.setValue(z,"sunShadowMap",bn.state.sunShadowMap,Xt),bn.state.directionalShadowMap.length>0&&he.setValue(z,"directionalShadowMap",bn.state.directionalShadowMap,Xt),bn.state.spotShadowMap.length>0&&he.setValue(z,"spotShadowMap",bn.state.spotShadowMap,Xt),bn.state.pointShadowMap.length>0&&he.setValue(z,"pointShadowMap",bn.state.pointShadowMap,Xt)),W.isSkinnedMesh){he.setOptional(z,W,"bindMatrix"),he.setOptional(z,W,"bindMatrixInverse");let Ae=W.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),he.setValue(z,"boneTexture",Ae.boneTexture,Xt))}W.isBatchedMesh&&(he.setOptional(z,W,"batchingTexture"),he.setValue(z,"batchingTexture",W._matricesTexture,Xt),he.setOptional(z,W,"batchingIdTexture"),he.setValue(z,"batchingIdTexture",W._indirectTexture,Xt),he.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&he.setValue(z,"batchingColorTexture",W._colorsTexture,Xt));let hi=X.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&N.update(W,X,pn),(is||It.receiveShadow!==W.receiveShadow)&&(It.receiveShadow=W.receiveShadow,he.setValue(z,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(nn.envMapIntensity.value=O.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=f_()),is){if(he.setValue(z,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&Np(nn,ws),gt&&V.fog===!0&&ft.refreshFogUniforms(nn,gt),ft.refreshMaterialUniforms(nn,V,et,Z,M.state.transmissionRenderTarget[T.id]),It.needsLights&&It.numLightProbeGrids>0){let Ae=b,$e=0;for(let bi of M.state.lightProbeGridArray)bi.texture!==null&&(Ae.textures[$e]=bi.texture,Ae.min[$e]=bi.boundingBox.min,Ae.max[$e]=bi.boundingBox.max,Ae.resolution[$e]=bi.resolution,Ae.intensity[$e]=bi.intensity,$e++);for(let bi in Ae)Ae[bi].length=$e;nn.probesSH.value=Ae.textures,nn.probesMin.value=Ae.min,nn.probesMax.value=Ae.max,nn.probesResolution.value=Ae.resolution,nn.probesIntensity.value=Ae.intensity}_r.upload(z,bu(It),nn,Xt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(_r.upload(z,bu(It),nn,Xt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&he.setValue(z,"center",W.center),he.setValue(z,"modelViewMatrix",W.modelViewMatrix),he.setValue(z,"normalMatrix",W.normalMatrix),he.setValue(z,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Ae=V.uniformsGroups;for(let $e=0,bi=Ae.length;$e<bi;$e++){let Eu=Ae[$e];yt.update(Eu,pn),yt.bind(Eu,pn)}}return pn}function Np(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Fp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(T,O,X){let V=kt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),kt.get(T.texture).__webglTexture=O,kt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let X=kt.get(T);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,X=0){st=T,q=O,k=X;let V=null,W=!1,gt=!1;if(T){let xt=kt.get(T);if(xt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(z.FRAMEBUFFER,xt.__webglFramebuffer),bt.copy(T.viewport),A.copy(T.scissor),K=T.scissorTest,pt.viewport(bt),pt.scissor(A),pt.setScissorTest(K),$=-1;return}else if(xt.__webglFramebuffer===void 0)Xt.setupRenderTarget(T);else if(xt.__hasExternalTextures)Xt.rebindTextures(T,kt.get(T.texture).__webglTexture,kt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(xt.__boundDepthTexture!==Gt){if(Gt!==null&&kt.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(T)}}let wt=T.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(gt=!0);let Ft=kt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?V=Ft[O][X]:V=Ft[O],W=!0):T.samples>0&&Xt.useMultisampledRTT(T)===!1?V=kt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ft)?V=Ft[X]:V=Ft,bt.copy(T.viewport),A.copy(T.scissor),K=T.scissorTest}else bt.copy(Et).multiplyScalar(et).round(),A.copy(Yt).multiplyScalar(et).round(),K=jt;if(X!==0&&(V=D),pt.bindFramebuffer(z.FRAMEBUFFER,V)&&pt.drawBuffers(T,V),pt.viewport(bt),pt.scissor(A),pt.setScissorTest(K),W){let xt=kt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt.__webglTexture,X)}else if(gt){let xt=O;for(let wt=0;wt<T.textures.length;wt++){let Ft=kt.get(T.textures[wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+wt,Ft.__webglTexture,X,xt)}}else if(T!==null&&X!==0){let xt=kt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xt.__webglTexture,X)}$=-1};function wu(T){let O=kt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Le.textureFormatReadable(T.format),O.__typeReadable=Le.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,X,V,W,gt,Pt,xt=0){if(!(T&&T.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(wt=wt[Pt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ft=pt.getBoundFramebuffer(z.READ_FRAMEBUFFER);pt.bindFramebuffer(z.READ_FRAMEBUFFER,wt);try{let Gt=T.textures[xt],re=Gt.format,Lt=Gt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let te=wu(Gt);if(te.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-V&&X>=0&&X<=T.height-W&&z.readPixels(O,X,V,W,ht.convert(re),ht.convert(Lt),gt)}finally{pt.bindFramebuffer(z.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(T,O,X,V,W,gt,Pt,xt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(wt=wt[Pt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(O>=0&&O<=T.width-V&&X>=0&&X<=T.height-W){let Ft=pt.getBoundFramebuffer(z.READ_FRAMEBUFFER);pt.bindFramebuffer(z.READ_FRAMEBUFFER,wt);let Gt=T.textures[xt],re=Gt.format,Lt=Gt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let te=wu(Gt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ze),z.bufferData(z.PIXEL_PACK_BUFFER,gt.byteLength,z.STREAM_READ),z.readPixels(O,X,V,W,ht.convert(re),ht.convert(Lt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(z.READ_FRAMEBUFFER,Ft);let Ee=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Pf(z,Ee,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ze),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,gt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ze),z.deleteSync(Ee),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,X=0){let V=Math.pow(2,-X),W=Math.floor(T.image.width*V),gt=Math.floor(T.image.height*V),Pt=O!==null?O.x:0,xt=O!==null?O.y:0;Xt.setTexture2D(T,0),pt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,Pt,xt,W,gt),pt.unbindTexture()},this.copyTextureToTexture=function(T,O,X=null,V=null,W=0,gt=0){let Pt,xt,wt,Ft,Gt,re,Lt,te,ze,Ee=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(X!==null)Pt=X.max.x-X.min.x,xt=X.max.y-X.min.y,wt=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,Gt=X.min.y,re=X.isBox3?X.min.z:0;else{let he=Math.pow(2,-W);Pt=Math.floor(T.width*he),xt=Math.floor(T.height*he),T.isDataArrayTexture?wt=Ee.depth:T.isData3DTexture?wt=Math.floor(Ee.depth*he):wt=1,Ft=0,Gt=0,re=0}V!==null?(Lt=V.x,te=V.y,ze=V.z):(Lt=0,te=0,ze=0);let be=ht.convert(O.format),dn=ht.convert(O.type),It;O.isData3DTexture?(Xt.setTexture3D(O,0),It=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xt.setTexture2DArray(O,0),It=z.TEXTURE_2D_ARRAY):(Xt.setTexture2D(O,0),It=z.TEXTURE_2D),pt.activeTexture(z.TEXTURE0),pt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),pt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let bn=pt.getParameter(z.UNPACK_ROW_LENGTH),pe=pt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ss=pt.getParameter(z.UNPACK_SKIP_PIXELS),pn=pt.getParameter(z.UNPACK_SKIP_ROWS),za=pt.getParameter(z.UNPACK_SKIP_IMAGES);pt.pixelStorei(z.UNPACK_ROW_LENGTH,Ee.width),pt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee.height),pt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ft),pt.pixelStorei(z.UNPACK_SKIP_ROWS,Gt),pt.pixelStorei(z.UNPACK_SKIP_IMAGES,re);let is=T.isDataArrayTexture||T.isData3DTexture,ws=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let he=kt.get(T),nn=kt.get(O),hi=kt.get(he.__renderTarget),Ae=kt.get(nn.__renderTarget);pt.bindFramebuffer(z.READ_FRAMEBUFFER,hi.__webglFramebuffer),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let $e=0;$e<wt;$e++)is&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(T).__webglTexture,W,re+$e),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(O).__webglTexture,gt,ze+$e)),z.blitFramebuffer(Ft,Gt,Ft+Pt,Gt+xt,Lt,te,Lt+Pt,te+xt,z.DEPTH_BUFFER_BIT,z.NEAREST);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||kt.has(T)){let he=kt.get(T),nn=kt.get(O);pt.bindFramebuffer(z.READ_FRAMEBUFFER,F),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let hi=0;hi<wt;hi++)is?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,he.__webglTexture,W,re+hi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,he.__webglTexture,W),ws?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,gt,ze+hi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,gt),W!==0?z.blitFramebuffer(Ft,Gt,Ft+Pt,Gt+xt,Lt,te,Lt+Pt,te+xt,z.COLOR_BUFFER_BIT,z.NEAREST):ws?z.copyTexSubImage3D(It,gt,Lt,te,ze+hi,Ft,Gt,Pt,xt):z.copyTexSubImage2D(It,gt,Lt,te,Ft,Gt,Pt,xt);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ws?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(It,gt,Lt,te,ze,Pt,xt,wt,be,dn,Ee.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(It,gt,Lt,te,ze,Ee.width,Ee.height,wt,be,Ee.data):z.texSubImage3D(It,gt,Lt,te,ze,Pt,xt,wt,be,dn,Ee):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,gt,Lt,te,Pt,xt,be,dn,Ee.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,gt,Lt,te,Ee.width,Ee.height,be,Ee.data):z.texSubImage2D(z.TEXTURE_2D,gt,Lt,te,Pt,xt,be,dn,Ee);pt.pixelStorei(z.UNPACK_ROW_LENGTH,bn),pt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),pt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ss),pt.pixelStorei(z.UNPACK_SKIP_ROWS,pn),pt.pixelStorei(z.UNPACK_SKIP_IMAGES,za),gt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(It),pt.unbindTexture()},this.initRenderTarget=function(T){kt.get(T).__webglFramebuffer===void 0&&Xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),pt.unbindTexture()},this.resetState=function(){q=0,k=0,st=null,pt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Ki=.011111111111111112,Ch=8,ne=0,Nt=1.65;var d_=.25,Ol=5,De=[{k:"stone",tab:1,c:3,n:"\uB3CC",w:"\uBB3C\uC0B4\uC744 \uB9C9\uACE0 \uBCBD\uC744 \uC9C0\uCF1C\uC694",r:.24,up:1},{k:"tetra",tab:1,c:5,n:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC",w:"\uD30C\uB3C4\uB97C \uBD80\uC234\uC11C \uD798\uC744 \uBE7C\uC694",r:.28,up:1},{k:"fence",tab:1,c:4,n:"\uB098\uBB34\uD310",w:"\uD070 \uD30C\uB3C4\uB97C \uB9C9\uC544\uC694. \uC624\uB798 \uB9DE\uC73C\uBA74 \uBD80\uB7EC\uC838\uC694",r:.1,up:1},{k:"tower",tab:1,c:3,n:"\uBAA8\uB798\uD0D1",w:"\uC591\uB3D9\uC774\uB85C \uCC0D\uC740 \uB2E8\uB2E8\uD55C \uD0D1\uC774\uC5D0\uC694",r:.26},{k:"coral",tab:1,c:4,n:"\uC0B0\uD638",w:"\uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC790\uB77C\uC11C \uD30C\uB3C4\uB97C \uC57D\uD558\uAC8C \uD574\uC694",r:.3,up:1},{k:"sponge",tab:1,c:4,n:"\uC2A4\uD380\uC9C0",w:"\uACE0\uC778 \uBB3C\uC744 \uCB49\uCB49 \uBE68\uC544\uB4E4\uC5EC\uC694",r:.26,up:1},{k:"duck",tab:1,c:6,n:"\uC624\uB9AC \uD29C\uBE0C",w:"\uBB3C\uC774 \uCC28\uBA74 \uAC19\uC774 \uB5A0\uC62C\uB77C \uB9C9\uC544\uC694",r:.2,up:1},{k:"penguin",tab:2,c:9,n:"\uD3AD\uADC4",w:"\uBC00\uB824\uC628 \uBB3C\uC744 \uC5BC\uB824 \uC5BC\uC74C\uBCBD\uC744 \uB9CC\uB4E4\uC5B4\uC694",r:.24,up:1},{k:"whale",tab:2,c:12,n:"\uC544\uAE30 \uACE0\uB798",w:"\uBC14\uB2E4\uC5D0 \uB450\uBA74 \uD30C\uB3C4\uB97C \uC0BC\uCF30\uB2E4 \uBFDC\uC5B4\uC694",r:.55,up:1,sea:!0},{k:"turtle",tab:2,c:8,n:"\uAC70\uBD81\uC774",w:"\uB3CC\uC544\uB2E4\uB2C8\uBA70 \uB0AE\uC544\uC9C4 \uBCBD\uC744 \uACE0\uCCD0\uC694",r:.3,up:1},{k:"squid",tab:2,c:9,n:"\uBB38\uC5B4",w:"\uB2E4\uB9AC\uB85C \uAC8C\uB97C \uBD99\uC7A1\uC544 \uB358\uC838\uC694",r:.34,up:1},{k:"gull",tab:2,c:8,n:"\uAC08\uB9E4\uAE30",w:"\uD558\uB298\uC5D0\uC11C \uAC8C\uB97C \uB09A\uC544\uCC44\uC694",r:0,free:!0},{k:"pit",tab:3,c:3,n:"\uAD6C\uB369\uC774",w:"\uB9DB\uC788\uB294 \uB0C4\uC0C8\uB85C \uAC8C\uB97C \uBD88\uB7EC \uC3D9 \uBE60\uB728\uB824\uC694",r:.26,up:1},{k:"clam",tab:3,c:6,n:"\uBB3C\uCD1D\uC870\uAC1C",w:"\uB2E4\uAC00\uC624\uB294 \uAC8C\uC5D0\uAC8C \uBB3C\uC744 \uC3F4\uC694",r:.24,up:1},{k:"lamp",tab:3,c:3,n:"\uB4F1\uBD88",w:"\uBC24\uC744 \uBC1D\uD788\uACE0 \uAC8C\uB97C \uB290\uB9AC\uAC8C \uD574\uC694",r:.16,up:1},{k:"pearl",tab:3,c:6,n:"\uC9C4\uC8FC\uC870\uAC1C",w:"6\uCD08\uB9C8\uB2E4 \uC870\uAC1C\uB97C \uB9CC\uB4E4\uC5B4\uC694",r:.24,up:1},{k:"mend",tab:4,c:5,n:"\uC131 \uACE0\uCE58\uAE30",w:"\uC131 \uC804\uCCB4\uB97C \uC870\uAE08\uC529 \uACE0\uCCD0\uC694",r:0,free:!0},{k:"bubble",tab:4,c:8,n:"\uBE44\uB217\uBC29\uC6B8",w:"9\uCD08 \uB3D9\uC548 \uC131\uC744 \uBB3C\uC5D0\uC11C \uC9C0\uCF1C\uC694",r:0,free:!0},{k:"ebb",tab:4,c:10,n:"\uC370\uBB3C",w:"18\uCD08 \uB3D9\uC548 \uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694",r:0,free:!0}],_a=i=>Math.ceil(De[i.i].c*(.7+.4*i.lv)),pd={small:"\uBCBD\uC744 \uC774\uC5B4 \uB450\uBA74 \uCDA9\uBD84\uD574\uC694",plain:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC\uC640 \uC0B0\uD638\uAC00 \uC88B\uC544\uC694",twin:"\uD3AD\uADC4\uC774 \uC88B\uC544\uC694",left:"\uC624\uB978\uCABD\uC744 \uB192\uAC8C \uC313\uC544\uC694",right:"\uC67C\uCABD\uC744 \uB192\uAC8C \uC313\uC544\uC694",swell:"\uC2A4\uD380\uC9C0\uC640 \uACE0\uB798\uAC00 \uC88B\uC544\uC694",three:"\uD3AD\uADC4\uACFC \uC624\uB9AC \uD29C\uBE0C\uAC00 \uC88B\uC544\uC694",cross:"\uC591\uC606\uC744 \uB192\uAC8C \uC313\uC544\uC694",king:"\uACE0\uB798\uC640 \uBE44\uB217\uBC29\uC6B8\uC774 \uC88B\uC544\uC694"},ks=Object.fromEntries(De.map((i,t)=>[i.k,t])),hn=(i,t,e)=>i<t?t:i>e?e:i,xi=i=>(i- -4.5)/.0625+.5,vi=i=>(i- -8)/.0625+.5,qn=(i,t)=>hn(Math.floor(vi(t)+.5),1,192)*146+hn(Math.floor(xi(i)+.5),1,144),ya=i=>{let t=()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};return t.at=e=>e===void 0?i:i=e,t},Nl=(i,t,e)=>{let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Zi=i=>i*i*(3-2*i),Ul=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),a=Zi(i-n),r=Zi(t-s);return(Nl(n,s,e)*(1-a)+Nl(n+1,s,e)*a)*(1-r)+(Nl(n,s+1,e)*(1-a)+Nl(n+1,s+1,e)*a)*r},p_=(i,t,e)=>{let n=t<-1.5?-.02+(t+1.5)*.062:t<1.4?-.02+(t+1.5)*.074:t<2.6?.1946+(t-1.4)*.052:.257+(t-2.6)*.125,s=hn((t+3)/3,0,1);return n+=(Ul(i*.42+9,t*.2,e)-.5)*.05*s+(Ul(i*1.1,t*.8,e+1)-.5)*.022*s+(Ul(i*.5,t*.5,e+3)-.5)*.05*(1-s),n},Ph=[{k:"keep",x:0,z:.02,r:.4,H:1.45,w:.3,hard:1.9},{k:"tower",x:-.82,z:-.7,r:.25,H:.98,w:.11,hard:1.1},{k:"tower",x:.82,z:-.7,r:.25,H:.98,w:.11,hard:1.1},{k:"tower",x:-.82,z:.72,r:.25,H:.98,w:.1,hard:1.1},{k:"tower",x:.82,z:.72,r:.25,H:.98,w:.1,hard:1.1},{k:"gate",x:0,z:-.72,x1:-.6,x2:.6,t:.22,H:.64,w:.08,hard:.95},{k:"wall",x:-.82,z:.01,z1:-.48,z2:.5,t:.2,H:.56,w:.06,hard:.85},{k:"wall",x:.82,z:.01,z1:-.48,z2:.5,t:.2,H:.56,w:.06,hard:.85},{k:"wall",x:0,z:.7,x1:-.6,x2:.6,t:.2,H:.56,w:.08,hard:.85}],Ji=(i,t,e)=>{if(i.r)return Math.sqrt((t-i.x)*(t-i.x)+(e-i.z)*(e-i.z))-i.r;let n=i.x1!==void 0?Math.max(i.x1-t,t-i.x2):Math.abs(t-i.x)-i.t/2,s=i.z1!==void 0?Math.max(i.z1-e,e-i.z2):Math.abs(e-i.z)-i.t/2,a=Math.max(n,0),r=Math.max(s,0);return a||r?Math.sqrt(a*a+r*r):Math.max(n,s)},Rh=i=>(i=1+i*i,1/(i*i)),Ih={small:"\uC794\uC794\uD55C \uD30C\uB3C4",plain:"\uBCF4\uD1B5 \uD30C\uB3C4",twin:"\uC5F0\uB2EC\uC544 \uB450 \uBC88",left:"\uC624\uB978\uCABD\uC5D0\uC11C",right:"\uC67C\uCABD\uC5D0\uC11C",swell:"\uAE38\uACE0 \uD070 \uB108\uC6B8",three:"\uC5F0\uB2EC\uC544 \uC138 \uBC88",cross:"\uC591\uCABD\uC5D0\uC11C",king:"\uC655\uD30C\uB3C4"};async function md(i){let t=typeof i=="string"?await(await fetch(i)).arrayBuffer():i,e=await WebAssembly.compile(t);return()=>{let n=new WebAssembly.Instance(e).exports,s=n.memory.buffer,a=r=>new Float32Array(s,n.field(r),28324);return{x:n,b0:a(0),b:a(1),o:a(2),h:a(3),u:a(4),v:a(5),s:a(6),m:a(7),k:a(8),r:a(9),f:a(10),hit:a(11),sp:a(12),Z:a(13),e:a(14),P:a(15),Q:a(16),dr:a(17),in:new Float32Array(s,n.shore(),146),half:new Uint16Array(s,n.halves(),27648*8)}}}var Fl=["b0","b","o","h","u","v","s","m","k","r","f","hit","sp","P","Q","dr"],m_=["grown","n","tide","wave","items","shells","crabs","blocks","gems","no","hp","done","won","fell","high","end","spawn","ebb","dome"],zs=[{hp:2,v:.46,dig:.005,pay:1,s:1},{hp:5,v:.3,dig:.007,pay:2,s:1.12},{hp:26,v:.25,dig:.02,pay:8,s:2.7}],g_=[.52,.55,1],br=1.56,Sr=class{constructor({sea:t,seed:e=1,humans:n=1,bots:s=0,me:a=0,level:r=1}){let l=this.s=t(),o=this.r=ya(e);this.rs=o.at,Object.assign(this,{seed:e,humans:n,me:a,level:r,n:0,upTo:1/0,events:[],q:[],done:!1,won:!1,quiet:!1,tide:-.04,wave:-1,items:[],shells:[],crabs:[],blocks:[],gems:[],spawn:[],ebb:0,dome:0,no:0,hp:1,people:n+s});let c=e%9973;for(let h=0;h<194;h++)for(let d=0;d<146;d++){let u=-4.5+(d-.5)*.0625,m=-8+(h-.5)*.0625,v=h*146+d,x=p_(u,m,c),f=Math.sqrt((u-ne)*(u-ne)+(m-Nt)*(m-Nt)*1.1),p=Zi(hn((1.75-f)/.55,0,1));x+=.1*p,l.b0[v]=l.b[v]=x,l.o[v]=-9,l.h[v]=Math.max(0,this.tide-x);let _=Zi(hn((x-.02)/.16,0,1));l.k[v]=.86-.24*_,l.m[v]=1-.9*Zi(hn((x+.02)/.17,0,1)),l.r[v]=.08+.8*_}this.parts=Ph.map((h,d)=>({...h,i:d,hp:1,base:0,ring:[],in:[],wet:-9,hurt:0}));for(let h of this.parts){let d=[];for(let m=1;m<=192;m++)for(let v=1;v<=144;v++){let x=-4.5+(v-.5)*.0625-ne,f=-8+(m-.5)*.0625-Nt;if(Math.abs(x)>1.4||Math.abs(f)>1.4)continue;let p=Ji(h,x,f);p<.02?h.in.push(m*146+v):p<.085&&d.push(m*146+v)}let u=0;for(let m of h.in)u+=l.b[m];h.base=u/h.in.length,h.ring=d}for(let h of this.parts)h.ring=h.ring.filter(d=>!this.parts.some(u=>u!==h&&u.in.includes(d)));this.stand(),this.p=Array.from({length:Ch},(h,d)=>({id:d,on:d<n+s,human:d<n,x:ne+(d%4-1.5)*.9,z:Nt-1.9-.5*(d>>2),t:0,act:!1,jobs:[],cur:null,shells:7,pay:0,found:0,score:0,built:0,crabs:0,busy:0,tapped:-99,ai:null})),this.plan(),this.lay();for(let h=0;h<6;h++)this.gem()}say(t){this.quiet||this.events.push(t)}get t(){return this.n*Ki}at(t,e){return qn(t,e)}plan(){let t=this.r,e=["small","plain","twin",t()<.5?"left":"right","swell","plain",t()<.5?"left":"right","three","cross","king"],n=[.14,.175,.16,.205,.19,.24,.245,.2,.24,.32],s=(1+.05*(this.people-1))*(.92+.08*this.level),a=[1,2,2,3,4,4,5,6,6,5],r=1+.3*(this.people-1),l=16;this.W=e.map((o,c)=>{let h={k:o,H:n[c]*s,t:l,w:o==="swell"?1.7:o==="king"?1.45:.8+.04*c,a:o==="left"?1:o==="right"?-1:0,s:t()*1e3|0,crabs:Math.round(a[c]*r*(.85+.15*this.level))};return h.hit=l+5.2,l+=(o==="three"?21:o==="twin"||o==="swell"?19.5:18)-.2*c,h}),this.end=this.W.at(-1).hit+15,this.high=.085+.01*(this.people-1)+.018*(this.level-1),this.W.forEach((o,c)=>{for(let h=0;h<o.crabs;h++)this.spawn.push({t:o.hit+1.8+9.5*(h+t())/o.crabs,k:c>=4&&t()<.18+.03*c?1:0,a:o.a,r:t()})}),this.spawn.push({t:this.W.at(-1).t-11,k:2,a:0,r:.5}),this.spawn.sort((o,c)=>o.t-c.t)}lay(){let t=this.W;this.K=t.flatMap(e=>{let n=[];return e.k==="twin"?n.push([e.t,1],[e.t+3.1,1.08]):e.k==="three"?n.push([e.t,.95],[e.t+2.9,1],[e.t+5.8,1.12]):n.push([e.t,1]),n.map(([s,a])=>({t:s,H:e.H*a,w:e.w,a:e.a,s:e.s,k:e.k}))})}sea(t){let e=this.s,n=e.in,s=t+3;for(let a=0;a<146;a++){let r=-4.5+(a-.5)*.0625,l=s*.27+r*.03,o=s*.41+.3-r*.045,c=h=>(h-=Math.floor(h),h=h<.5?h*2:2-h*2,Zi(h)*2-1);n[a]=c(l)*.017+c(o)*.01}for(let a of this.K)if(!(t<a.t-7||t>a.t+9))for(let r=0;r<146;r++){let l=-4.5+(r-.5)*.0625,o=Ul(l*.45+50,a.s*.37,a.s),c=.8+.4*o,h;a.k==="cross"?h=.8*(Rh((t-a.t-(l+4.5)*.24)/a.w)+Rh((t-a.t-(4.5-l)*.24)/a.w)):h=Rh((t-a.t-(a.a*l+0)*.27-(o-.5)*.35)/a.w)*(a.a?1.1-.055*a.a*l:1),n[r]+=a.H*c*h}if(this.ebb>0){let a=1-.45*Zi(hn(Math.min(this.ebb,18-this.ebb)/2.5,0,1));for(let r=0;r<146;r++)n[r]*=a}}stand(){let t=this.s.o;for(let e of this.parts)if(e.hp>0){let n=e.base+e.H*(.3+.7*e.hp);for(let s of e.in)t[s]=Math.max(t[s],n)}}step(){if(this.n>=this.upTo)return!1;for(;this.q.length&&this.q[0].n<=this.n;)this.act(this.q.shift());let t=this.s,e=this.n++,n=this.t;if(this.done&&!this.won&&n>this.fell+14)return!0;if(e%3===0){let s=hn(n/this.W.at(-1).t,0,1),a=this.won?hn((n-this.end)/12,0,1):0;this.ebb>0&&(this.ebb=Math.max(0,this.ebb-3*Ki)),this.tide=-.04+(this.high+.04)*s-a*.2-.13*Zi(hn(Math.min(this.ebb,18-this.ebb)/3.5,0,1)),t.x.setTide(this.tide),this.sea(n)}if(t.x.water(Ki),e%3===0){let s=3*Ki;t.x.sand(s);for(let a of this.p)a.on&&this.work(a,s);for(e%9===0&&this.harm(9*Ki),this.life(s,n),this.crawl(s,n),this.guard(s,n),this.stem(s,n);this.wave+1<this.W.length&&n>this.W[this.wave+1].t-1.2;)this.wave++,this.say({k:"wave",i:this.wave,w:this.W[this.wave]});if(!this.done&&n>this.end){this.done=this.won=!0;for(let a of this.crabs)a.st<3&&this.beat(a,99,null);this.say({k:"over",won:!0})}}return!0}act(t){let e=this.p[t.p];if(!e||t.k!=="gone"&&!Number.isFinite(t.x+t.z))return;let n=hn(t.x/100,-4.5+.2,-4.5+8.8),s=hn(t.z/100,-5,3.9);if(t.k==="l"){if(t.f===0)e.cur={t:t.t,L:[[n,s]],s:0,i:0,on:!1,id:this.no++};else if(e.cur){let a=e.cur.L.at(-1);(n-a[0])*(n-a[0])+(s-a[1])*(s-a[1])>9e-4&&e.cur.L.length<40&&e.cur.L.push([n,s]),t.f===2&&(e.jobs.length>3&&(e.jobs.length=3),e.jobs.push(e.cur),e.cur=null)}}else t.k==="h"?this.tap(e,n,s):t.k==="i"?this.place(e,t.i,n,s,t.a|0):t.k==="c"?(e.jobs.length=0,e.cur=null):t.k==="gone"&&(e.on=!1,e.act=!1)}tap(t,e,n){let s=.36,a=null;for(let r of this.crabs){if(r.st>3)continue;let l=(r.x-e)*(r.x-e)+(r.z-n)*(r.z-n),o=r.k===2?l*.4:l;o<s&&(s=o,a=r)}if(a){if(this.n-t.tapped<14)return;t.tapped=this.n,this.beat(a,1,t),this.say({k:"tap",x:a.x,z:a.z,c:a,p:t.id});return}for(let r=this.shells.length;r--;){let l=this.shells[r];(l.x-e)*(l.x-e)+(l.z-n)*(l.z-n)<.16&&this.pick(t,r)}}pick(t,e){let n=this.shells.splice(e,1)[0];this.pay(t,n.v),t.score+=6*n.v,this.say({k:"shell",p:t.id,x:n.x,z:n.z,v:n.v})}pay(t,e){t.shells=Math.min(60,t.shells+e),t.found+=e}beat(t,e,n){if(!(t.st>3)&&(t.hp-=e,t.hurt=this.n,!(t.hp>0))){if(t.st=5,t.t=0,n){let s=zs[t.k].pay;if(t.k===2)for(let a of this.p)a.on&&this.pay(a,s);else this.pay(n,s);n.crabs++,n.score+=20*s}this.say({k:"beaten",x:t.x,z:t.z,c:t,p:n?n.id:-1,v:n?zs[t.k].pay:0})}}work(t,e){let n=this.s.x;(t.pay+=e)>=Ol&&!this.done&&(t.pay-=Ol,this.pay(t,1),this.say({k:"gift",p:t.id})),t.busy=0;let s=t.jobs[0];if(!s||this.done&&!this.won){t.act=!1;return}if(!s.on){let[r,l]=s.L[0],o=r-t.x,c=l-t.z,h=Math.sqrt(o*o+c*c),d=(2.6+3*h)*e;if(t.t=s.t,h>d){t.x+=o/h*d,t.z+=c/h*d,t.act=!1;return}t.x=r,t.z=l,s.on=!0,s.w=0,this.say({k:"start",p:t.id,t:s.t})}if(t.act=!0,t.busy=1,s.L.length===1){s.s+=e;let r=Math.sqrt(t.x*t.x+(t.z-Nt)*(t.z-Nt))+1e-6;this.dab(t,s,e,-(t.z-Nt)/r,t.x/r,s.s<.05),s.s>.85&&this.next(t);return}let a=g_[s.t]*e;for(;a>0;){let r=s.L[s.i],l=s.L[s.i+1];if(!l){this.next(t);return}let o=l[0]-t.x,c=l[1]-t.z,h=Math.sqrt(o*o+c*c),d=l[0]-r[0],u=l[1]-r[1],m=Math.sqrt(d*d+u*u)+1e-9;s.dx=d/m,s.dz=u/m,h<=a?(t.x=l[0],t.z=l[1],s.i++,a-=h,s.w+=h):(t.x+=o/h*a,t.z+=c/h*a,s.w+=a,a=0)}this.dab(t,s,e,s.dx,s.dz,!1)}next(t){let e=t.jobs.shift();t.act=!1,this.say({k:"ready",p:t.id,t:e.t})}dab(t,e,n,s,a,r){let l=this.s.x,o=xi(t.x),c=vi(t.z),h=t.x-ne,d=t.z-Nt;for(let u=this.shells.length;u--;){let m=this.shells[u];(m.x-t.x)*(m.x-t.x)+(m.z-t.z)*(m.z-t.z)<.12&&this.pick(t,u)}if(e.t===0){let u=this.parts.filter(f=>f.hp>0&&f.hp<1&&Ji(f,h,d)<.13).sort((f,p)=>f.hp-p.hp)[0];if(u){let f=.03*n;u.hp=Math.min(1,u.hp+f*2.4/u.hard),t.score+=f*1400,t.built+=f;return}if(this.parts.some(f=>f.hp>0&&Ji(f,h,d)<.05))return;let m=-a,v=s;m*h+v*d<0&&(m=-m,v=-v),l.dig(o+m*7.4,c+v*7.4,3,.017*n,.24);let x=l.pile(o,c,3.3,.034*n,.5);l.pat(o-s*3,c-a*3,3.2,n*1.5),t.built+=x,t.score+=x*1e3,(r||e.w>=(e.nb??.1))&&(e.nb=(e.nb??.1)+.262,this.block(t,t.x,t.z,s,a))}else if(e.t===1){let u=l.dig(o,c,3.4,.052*n,.34);t.score+=u*250;for(let m=this.gems.length;m--;){let v=this.gems[m];(v.x-t.x)*(v.x-t.x)+(v.z-t.z)*(v.z-t.z)<.14&&(v.dug+=u,v.dug>.012&&(this.gems.splice(m,1),this.pay(t,v.v),t.score+=15*v.v,this.say({k:"gem",p:t.id,x:v.x,z:v.z,v:v.v}),this.regem=this.n+1440))}}else{let u=l.pat(o,c,3.7,n*3.4);t.score+=u*.22;for(let m of this.blocks)(m.x-t.x)*(m.x-t.x)+(m.z-t.z)*(m.z-t.z)<.06&&(m.firm=Math.min(1,m.firm+n*3))}}block(t,e,n,s,a){if(!this.parts.some(r=>r.hp>0&&Ji(r,e-ne,n-Nt)<.12)){for(let r of this.blocks)if((r.x-e)*(r.x-e)+(r.z-n)*(r.z-n)<.034){r.n=this.n,r.low=0,r.id2=this.no++;return}this.blocks.length>109||(this.blocks.push({id:this.no++,x:e,z:n,dx:s,dz:a,n:this.n,p:t.id,firm:0,low:0,top:0}),this.say({k:"block",p:t.id,x:e,z:n}))}}gem(){let t=this.r;for(let e=0;e<20;e++){let n=-3.6+t()*7.2,s=-1.4+t()*4.4;if(this.parts.some(r=>Ji(r,n-ne,s-Nt)<.45)||this.gems.some(r=>(r.x-n)*(r.x-n)+(r.z-s)*(r.z-s)<.6))continue;let a=t();this.gems.push({id:this.no++,x:n,z:s,v:a<.6?4:a<.9?6:10,dug:0});return}}place(t,e,n,s,a){let r=De[e];if(!r||this.done)return;let l=this.s,o=l.b[qn(n,s)],c=r.up&&this.over(e,n,s);if(c){let d=_a(c);if(d>t.shells)return;if(t.shells-=d,t.score+=12*d,c.lv++,c.n2=this.n,r.k==="stone")for(let u of c.cells)u[1]*=1.28;else if(r.k==="fence"){c.hp=Math.min(1,c.hp)+.9;for(let u of c.cells)u[1]*=1.12}this.slow(),this.redo(),this.say({k:"grow",it:c,p:t.id});return}if(r.c>t.shells)return;if(r.k==="bubble"){if(this.dome>0)return;this.dome=9,t.shells-=r.c,t.score+=90;for(let d=1;d<=192;d++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-ne,v=-8+(d-.5)*.0625-Nt;m*m+v*v<br*br&&(l.h[d*146+u]=0)}this.redo(),this.say({k:"dome",p:t.id});return}if(r.k==="ebb"){if(this.ebb>0)return;this.ebb=18,t.shells-=r.c,t.score+=100,this.say({k:"ebb",p:t.id});return}if(r.k==="mend"){let d=0;for(let u of this.parts)u.hp>0&&u.hp<1&&(u.hp=Math.min(1,u.hp+.22),d++);if(!d)return;t.shells-=r.c,t.score+=60,this.say({k:"heal",p:t.id}),this.redo();return}if(r.k==="gull"&&this.items.filter(d=>d.i===e).length>=3||this.items.length>59||!r.free&&!this.free(e,n,s))return;t.shells-=r.c,t.score+=12*r.c;let h={id:this.no++,i:e,k:r.k,x:n,z:s,a:(a%16+16)%16,y:o,p:t.id,hp:1,n:this.n,cells:[],cd:1.2,st:0,t:0,lv:1,full:0};if(r.k==="tower"){for(let d=1;d<=192;d++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-n,v=-8+(d-.5)*.0625-s,x=Math.sqrt(m*m+v*v);if(x>.3)continue;let f=d*146+u,p=Zi(hn((.265-x)/.09,0,1));p<=0||(l.b[f]=Math.max(l.b[f],o+.5*p),l.k[f]=Math.max(l.k[f],p),l.m[f]=.5,l.r[f]=.12)}t.built+=.07}else if(r.k==="stone")for(let d=1;d<=192;d++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-n,v=-8+(d-.5)*.0625-s,x=(m*m+v*v)/.0484;x<1&&h.cells.push([d*146+u,.36*Math.sqrt(1-x*x)])}else if(r.k==="fence"){let d=Bs[h.a],u=Bs[(h.a+12)%16],m=.52;for(let v=-m;v<=m;v+=.02)for(let x of[-.022,.022]){let f=qn(n+d*v-u*x,s+u*v+d*x);h.cells.some(p=>p[0]===f)||h.cells.push([f,.46])}}else if(r.k==="tetra")for(let[d,u]of[[0,0],[.15,.04],[-.11,.12],[-.05,-.15]])for(let m=1;m<=192;m++)for(let v=1;v<=144;v++){let x=-4.5+(v-.5)*.0625-n-d,f=-8+(m-.5)*.0625-s-u;(x*x+f*f)/.0064<1&&!h.cells.some(_=>_[0]===m*146+v)&&h.cells.push([m*146+v,d||u?.2:.34])}else if(r.k==="duck")for(let d=1;d<=192;d++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-n,v=-8+(d-.5)*.0625-s;m*m+v*v<.066&&h.cells.push([d*146+u,.22])}else r.k==="gull"?(h.x=ne,h.z=Nt,h.cd=2):r.k==="pearl"&&(h.cd=6);this.items.push(h),(r.k==="tetra"||r.k==="coral")&&this.slow(),this.redo(),this.say({k:"place",it:h,p:t.id})}free(t,e,n){let s=De[t];return(s.sea?n>-4.6&&n<-1.9:n>-4.4&&n<3.7)&&!this.parts.some(a=>a.hp>0&&Ji(a,e-ne,n-Nt)<s.r)&&!this.items.some(a=>{if(a.gone||De[a.i].free)return!1;let r=a.k==="fence"||s.k==="fence"?.12:.55*(De[a.i].r+s.r);return(a.x-e)*(a.x-e)+(a.z-n)*(a.z-n)<r*r})}over(t,e,n){let s=Math.max(.22,De[t].r*.9);return this.items.find(a=>a.i===t&&!a.gone&&a.lv<3&&(a.x-e)*(a.x-e)+(a.z-n)*(a.z-n)<s*s)}redo(){let t=this.s.o;t.fill(-9),this.stand();for(let e of this.items)if(!e.gone){for(let[n,s]of e.cells)t[n]=Math.max(t[n],e.y+s);if(e.ice)for(let[n,s]of e.ice)t[n]=Math.max(t[n],s)}if(this.dome>0){let e=this.s.b;for(let n=60;n<=192;n++)for(let s=1;s<=144;s++){let a=-4.5+(s-.5)*.0625-ne,r=-8+(n-.5)*.0625-Nt,l=Math.sqrt(a*a+r*r);if(l>br-.07&&l<br+.07){let o=n*146+s;t[o]=Math.max(t[o],e[o]+1.2)}}}}slow(){let t=this.s.dr;t.fill(0);for(let e of this.items){if(e.gone||e.k!=="coral"&&e.k!=="tetra")continue;let n=e.k==="coral"?.3+.34*e.full+.12*(e.lv-1):.5+.1*(e.lv-1),s=e.k==="coral"?(.1+.55*e.full)*(.7+.3*e.lv):.42*(.7+.3*e.lv);for(let a=Math.max(1,Math.floor(vi(e.z-n)));a<=Math.min(192,Math.floor(vi(e.z+n))+1);a++)for(let r=Math.max(1,Math.floor(xi(e.x-n)));r<=Math.min(144,Math.floor(xi(e.x+n))+1);r++){let l=-4.5+(r-.5)*.0625-e.x,o=-8+(a-.5)*.0625-e.z,c=1-(l*l+o*o)/(n*n);c>0&&(t[a*146+r]=Math.min(1.4,t[a*146+r]+s*Math.min(1,c*2)))}}}stem(t,e){let n=this.s,s=n.h,a=n.o,r=n.b,l=!1;this.dome>0&&(this.dome=Math.max(0,this.dome-t),this.dome===0&&(l=!0,this.say({k:"burst"}))),this.grown=(this.grown??0)+t;let o=this.grown>1;o&&(this.grown=0);let c=!1;for(let h of this.items){if(h.gone)continue;let d=h.lv,u=qn(h.x,h.z);if(h.k==="coral")h.full<1&&(h.full=Math.min(1,h.full+t/38*(.8+.2*d)),c=!0);else if(h.k==="sponge"){let m=.055+.045*d;if(s[u]>.006||s[u+3]>.006||s[u-3]>.006||s[u+438]>.006||s[u-438]>.006){if(h.full<m){let v=n.x.suck(xi(h.x),vi(h.z),11+2.5*d,(.022+.014*d)*t,.35);h.full+=v,h.drink=v>2e-5?this.n:h.drink??-99}}else h.full=Math.max(0,h.full-t*m/7)}else if(h.k==="duck"){let m=-9;for(let[x]of h.cells){let f=Math.max(s[x+146]>.02?r[x+146]+s[x+146]:-9,s[x-146]>.02?r[x-146]+s[x-146]:-9,s[x+1]>.02?r[x+1]+s[x+1]:-9,s[x-1]>.02?r[x-1]+s[x-1]:-9);f>m&&(m=f)}let v=Math.max(r[u],m>-9?m-.05:-9);h.y+=(v-h.y)*Math.min(1,t*(v>h.y?9:3));for(let x of h.cells)x[1]=.2+.05*d,a[x[0]]=Math.max(r[x[0]],h.y+x[1])}else if(h.k==="penguin"){if(h.st===0)if(h.cd<=0){let m=.62+.14*d,v=0;h.cd=.1;for(let x=0;x<12;x++){let f=qn(h.x+Bs[x*4%16]*m*(.5+.04*x),h.z+Bs[(x*4+12)%16]*m*(.5+.04*x));s[f]>.05&&v++}v>2&&(h.st=1,h.cd=.45,h.n1=this.n,this.say({k:"breath",it:h}))}else h.cd-=t;else if(h.st===1){if(h.cd-=t,h.cd<=0){let m=.62+.14*d;h.ice=[];for(let v=Math.floor(vi(h.z-m));v<=vi(h.z+m)+1;v++)for(let x=Math.floor(xi(h.x-m));x<=xi(h.x+m)+1;x++){if(x<1||v<12||x>144||v>192)continue;let f=-4.5+(x-.5)*.0625-h.x,p=-8+(v-.5)*.0625-h.z,_=f*f+p*p,w=v*146+x;_>m*m||_<.03||s[w]<.02||a[w]>r[w]||(h.ice.push([w,r[w]+s[w]+.05+.02*d,s[w]]),s[w]=0)}h.st=2,h.cd=3.6+1.2*d,l=!0,this.say({k:"ice",it:h})}}else if(h.cd-=t,h.cd<=0){for(let[m,,v]of h.ice)s[m]=Math.min(s[m]+v*.8,.8),n.m[m]=1;this.say({k:"thaw",it:h,ice:h.ice.length}),h.ice=null,h.st=0,h.cd=6.5-d,l=!0}}else if(h.k==="whale"){h.cd-=t;let m=r[u]+s[u];h.st===0?h.cd<=0&&m>this.tide+.055&&(h.st=1,h.cd=1.9+.3*d,h.got=0,this.say({k:"gulp",it:h})):h.st===1?(h.got+=n.x.suck(xi(h.x),vi(h.z)+3,15+3*d,(.16+.09*d)*t,.2),h.cd<=0&&(h.st=2,h.cd=2.6,h.n1=this.n,this.say({k:"spout",it:h}))):h.cd<=0&&(h.st=0,h.cd=3.2)}}c&&o&&this.slow(),l&&this.redo()}harm(t){let e=this.s,n=0,s=!1,a=!1;for(let r of this.parts){if(r.hp>0){let l=0,o=-9;for(let c of r.ring){let h=e.h[c];h>.012&&(l+=Math.min(h,.26)*(.12+2.7*Math.min(e.sp[c],1)),o=Math.max(o,e.e[c]))}if(l=l/r.ring.length,o>r.wet&&(r.wet=Math.min(o+.05,r.base+r.H)),l>0&&!(this.done&&this.won)&&(r.hp-=l*t*.88/r.hard,r.hurt=1),r.pinch&&(r.hp-=r.pinch/r.hard,r.pinch=0,r.hurt=1),r.hurt===1&&(s=!0),r.hp<=0){r.hp=0;let c=r.H*.16;for(let h of r.in)e.b[h]=Math.max(e.b[h],r.base+c),e.k[h]=.2,e.m[h]=.8,e.r[h]=1;this.say({k:"part",i:r.i,x:ne+r.x,z:Nt+r.z}),r.k==="keep"&&(a=!0)}}r.hurt=Math.max(0,r.hurt-t),n+=r.w*r.hp}this.hp=n,(a||n<d_)&&!this.done&&(this.done=!0,this.fell=this.t,this.say({k:"over",won:!1}));for(let r of this.items)if(r.k==="fence"&&!r.gone){let l=0;for(let[o]of r.cells){let c=Math.max(e.h[o+146],e.h[o-146],e.h[o+1],e.h[o-1]),h=Math.max(e.sp[o+146],e.sp[o-146],e.sp[o+1],e.sp[o-1]);l+=c*(.25+h)}r.hp-=l/r.cells.length*t*.42,r.hp<=0&&(r.gone=this.n,s=!0,this.say({k:"snap",it:r}))}s&&this.redo();for(let r=this.blocks.length;r--;){let l=this.blocks[r],o=qn(l.x,l.z),c=Math.max(e.b[o],e.b[o+1],e.b[o-1],e.b[o+146],e.b[o-146])-e.b0[o];l.top=Math.max(l.top*(this.n-l.n<60?1:.9995),c),this.n-l.n>70&&c<Math.max(.1,l.top*.5)&&(this.blocks.splice(r,1),this.say({k:"crumble",x:l.x,z:l.z}))}this.regem&&this.n>this.regem&&(this.regem=0,this.gems.length<6&&this.gem()),this.items=this.items.filter(r=>!r.gone||this.n-r.gone<270)}life(t,e){let n=this.s,s=this.r;for(let a=0;a<this.W.length;a++){let r=this.W[a];if(r.h0===void 0&&e>r.t-1&&(r.h0=this.hp),!r.left&&e>r.hit+3.6){if(r.left=!0,this.hp>r.h0-.003&&!this.done){for(let o of this.p)o.on&&(this.pay(o,2),o.score+=40);this.say({k:"kept",i:a})}let l=3+Math.round(this.people*1.2)+(a>4?1:0);for(let o=0;o<l;o++)for(let c=0;c<9;c++){let h=-3.3+s()*6.6,d=-1.9+s()*2.5,u=qn(h,d);if(n.h[u]>.05||n.b[u]-n.b0[u]>.12||Math.abs(h)<1.2&&d>.7)continue;let m=s();this.shells.push({id:this.no++,x:h,z:d,v:m<.72?1:m<.93?2:4,a:s(),t:e});break}}}for(let a=this.shells.length;a--;){let r=this.shells[a];e-r.t>1.5&&n.h[qn(r.x,r.z)]>.05&&(this.shells.splice(a,1),this.say({k:"lost",x:r.x,z:r.z}))}}crawl(t,e){let n=this.s,s=this.r;for(;this.spawn.length&&this.spawn[0].t<e;){let a=this.spawn.shift();if(this.done)continue;let r=zs[a.k],l=a.a?-a.a*(1.2+2.6*a.r):(a.r-.5)*6.4;this.crabs.push({id:this.no++,k:a.k,x:l,z:-3.1,tx:l,tz:0,st:0,t:0,dug:0,c:0,d:1,hp:a.k===2?r.hp*(.75+.25*this.people)*(.9+.1*this.level):r.hp,max:0,hurt:-999,by:0});let o=this.crabs.at(-1);o.max=o.hp,this.say({k:"crab",c:o})}for(let a=this.crabs.length;a--;){let r=this.crabs[a],l=zs[r.k],o=qn(r.x,r.z),c=n.h[o];if(r.t+=t,r.st>3){r.t>(r.st===6?1.7:1.1)&&this.crabs.splice(a,1);continue}if(r.st===3){r.by||(r.st=0);continue}if(c>.1&&r.k!==2&&(r.x=hn(r.x+.45*t*.5*(n.u[o]+n.u[o-1]),-4.5+.3,-4.5+8.7),r.z=hn(r.z+.45*t*.5*(n.v[o]+n.v[o-146]),-4.6,3.4),r.st===2&&(r.st=0)),r.st===0){let x=1e9,f=ne,p=Nt-.95;for(let _ of this.blocks){let w=(_.x-r.x)*(_.x-r.x)+(_.z-r.z)*(_.z-r.z)*.7+s()*.5;w<x&&(x=w,f=_.x,p=_.z)}if(x>9||s()<.22){let _=1e9;for(let w of this.parts){if(w.hp<=0)continue;let b=w.x1!==void 0?hn(r.x-ne,w.x1,w.x2):w.x,S=w.z1!==void 0?hn(r.z-Nt,w.z1,w.z2):w.z,M=(b+ne-r.x)*(b+ne-r.x)+(S+Nt-r.z)*(S+Nt-r.z);M<_&&(_=M,f=ne+b,p=Nt+S)}}if(r.k!==2){for(let _ of this.items)if(_.k==="pit"&&_.st===0&&(_.x-r.x)*(_.x-r.x)+(_.z-r.z)*(_.z-r.z)<11&&s()<.34+.08*_.lv){f=_.x,p=_.z;break}}r.tx=f,r.tz=p,r.st=1,r.t=0}let h=r.tx-r.x,d=r.tz-r.z,u=Math.sqrt(h*h+d*d)+1e-9,m=l.v*t*(c>.05?.6:1);for(let x of this.items)x.k==="lamp"&&(x.x-r.x)*(x.x-r.x)+(x.z-r.z)*(x.z-r.z)<1.1+.4*x.lv&&(m*=.45);this.done&&(m=0);let v=this.parts.find(x=>x.hp>0&&Ji(x,r.x+h/u*.1*l.s-ne,r.z+d/u*.1*l.s-Nt)<.03);if(r.st===1)v?(r.st=2,r.at=v.i,r.t=0):u<.05?(r.st=2,r.at=-1,r.t=0):(r.x+=h/u*Math.min(u,m),r.z+=d/u*Math.min(u,m),r.c=h/u,r.d=d/u,r.t>14&&(r.st=0));else if(r.st===2)if(r.at>=0){let x=this.parts[r.at];if(x.hp<=0){r.st=0;continue}x.pinch=(x.pinch??0)+l.dig*t*1.5,r.t>9&&(r.st=0)}else{let x=n.x.dig(xi(r.x),vi(r.z),2.6*(r.k===2?1.6:1),l.dig*t,.1);r.dug+=x,(r.t>6||x<=0)&&(r.st=0,r.dug=0)}}}guard(t,e){if(this.done)return;let n=this.s,s=this.crabs,a=(r,l,o)=>{let c=l*l,h=null;for(let d of s){if(d.st>2||o&&!o(d))continue;let u=(d.x-r.x)*(d.x-r.x)+(d.z-r.z)*(d.z-r.z);u<c&&(c=u,h=d)}return h};for(let r of this.items){if(r.gone)continue;r.cd-=t;let l=this.p[r.p];if(r.k==="pit")if(r.st===0&&r.cd<=0){let o=a(r,.22+.05*r.lv);o&&(o.k===2?(this.beat(o,4+3*r.lv,l),r.st=2,r.cd=14):(r.st=1,r.c=o.id,r.cd=1.6,o.st=3,o.by=r.id,o.x=r.x,o.z=r.z),this.say({k:"trap",it:r}))}else if(r.st===1&&r.cd<=0){let o=s.find(c=>c.id===r.c);o&&(o.by=0,o.st=1,this.beat(o,99,l)),r.st=2,r.cd=8.5-2*r.lv}else r.st===2&&r.cd<=0&&(r.st=0,r.cd=0);else if(r.k==="clam"){if(r.cd<=0){let o=a(r,1.95+.25*r.lv);if(o&&n.h[qn(r.x,r.z)]<.14){r.cd=1.55-.3*r.lv,r.n1=this.n,r.tx=o.x,r.tz=o.z;let c=Math.sqrt((o.x-r.x)*(o.x-r.x)+(o.z-r.z)*(o.z-r.z))+1e-6,h=o.k===2?.02:.13;o.x+=(o.x-r.x)/c*h,o.z+=(o.z-r.z)/c*h,this.beat(o,1,l),this.say({k:"squirt",it:r,x:o.x,z:o.z})}else r.cd=.15}}else if(r.k==="gull")if(r.t+=t,r.st===0&&r.cd<=0){let o=a({x:ne,z:Nt-.6},3.6);o?(r.st=1,r.t=0,r.c=o.id,r.cd=1):r.cd=.4}else if(r.st===1&&r.cd<=0){let o=s.find(c=>c.id===r.c&&c.st<4);r.st=2,r.t=0,r.cd=1.7,o?(r.tx=o.x,r.tz=o.z,o.k===2?(this.beat(o,4,l),r.c=-1):(o.by=0,o.st=1,this.beat(o,99,l),o.st=6,o.t=0,o.by=r.id),this.say({k:"swoop",it:r,x:r.tx,z:r.tz})):(r.c=-1,r.tx=r.x,r.tz=r.z)}else r.st===2&&r.cd<=0&&(r.st=0,r.cd=4.6,r.t=0);else if(r.k==="squid"){if(r.st===0&&r.cd<=0){let o=a(r,.95+.12*r.lv);o?(r.st=1,r.c=o.id,r.cd=1.5-.25*r.lv,r.t=0,r.tx=o.x,r.tz=o.z,o.k!==2&&(o.st=3,o.by=r.id),this.say({k:"grab",it:r})):r.cd=.2}else if(r.st===1){r.t+=t;let o=s.find(c=>c.id===r.c);o&&o.k===2&&(this.beat(o,(2+1.3*r.lv)*t,l),r.tx=o.x,r.tz=o.z),(r.cd<=0||!o||o.st>3)&&(o&&o.k!==2&&o.st===3&&(o.by=0,o.st=1,this.beat(o,99,l),this.say({k:"throw",it:r,x:o.x,z:o.z})),r.st=0,r.cd=1.9-.4*r.lv)}}else if(r.k==="turtle"){if(r.st===0){let o=.3,c=null;for(let h of this.blocks){let d=qn(h.x,h.z),u=Math.max(n.b[d],n.b[d+1],n.b[d-1])-n.b0[d],m=Math.sqrt((h.x-r.x)*(h.x-r.x)+(h.z-r.z)*(h.z-r.z)),v=u+.03*m;v<o&&(o=v,c=h)}c&&r.cd<=0?(r.st=1,r.tx=c.x,r.tz=c.z,r.t=0):r.cd<=-2&&(r.cd=0)}if(r.st===1){let o=r.tx-r.x,c=r.tz-r.z,h=Math.sqrt(o*o+c*c);if(r.t+=t,r.c1=o/(h+1e-9),r.c2=c/(h+1e-9),h>.27){let d=(.34+.09*r.lv)*t;r.x+=r.c1*d,r.z+=r.c2*d,r.t>12&&(r.st=0,r.cd=.5)}else r.st=2,r.t=0}else if(r.st===2){r.t+=t;let o=n.x.pile(xi(r.tx),vi(r.tz),3.3,(.011+.007*r.lv)*t,.46);n.x.pat(xi(r.tx),vi(r.tz),3.3,t*1.6),l.built+=o;for(let c of this.blocks)(c.x-r.tx)*(c.x-r.tx)+(c.z-r.tz)*(c.z-r.tz)<.03&&(c.top=Math.min(c.top,.3));r.t>1.7&&(r.st=0,r.cd=.3)}}else r.k==="pearl"&&r.cd<=0&&(r.cd=6,r.n1=this.n,this.pay(l,r.lv),this.say({k:"pearl",it:r,p:r.p}))}}get stars(){return this.won?this.hp>=.8?3:this.hp>=.5?2:1:0}save(){let t=this.s,e=new Float32Array(Fl.length*t.b.length),n={};Fl.forEach((s,a)=>e.set(t[s],a*t.b.length));for(let s of m_)n[s]=this[s];return{a:e.buffer,j:JSON.stringify({...n,regem:this.regem,r:this.rs(),p:this.p.map(({ai:s,...a})=>a),parts:this.parts.map(({hp:s,wet:a,hurt:r,pinch:l=0})=>({hp:s,wet:a,hurt:r,pinch:l})),W:this.W,K:this.K},(s,a)=>s[0]==="_"?void 0:a)}}load({a:t,j:e}){let n=this.s,s=new Float32Array(t),a=JSON.parse(e),r=n.b.length;if(s.length!==Fl.length*r)return;Fl.forEach((d,u)=>n[d].set(s.subarray(u*r,(u+1)*r)));let{p:l,parts:o,r:c,...h}=a;Object.assign(this,h),this.rs(c),l.forEach((d,u)=>Object.assign(this.p[u],d)),o.forEach((d,u)=>Object.assign(this.parts[u],d)),this.q=this.q.filter(d=>d.n>=this.n),n.x.setTide(this.tide),this.redo()}sum(){let t=this.s.x.sum()>>>0,e=n=>{t=Math.imul(t^Math.floor(n*4096),16777619)>>>0};for(let n of this.p)e(n.x),e(n.z),e(n.shells),e(n.jobs.length);for(let n of this.parts)e(n.hp);e(this.items.length),e(this.shells.length),e(this.blocks.length);for(let n of this.crabs)e(n.x+n.z+n.hp);for(let n of this.items)e(n.x+n.st);return t}get order(){return this.p.filter(t=>t.on||t.score>0).sort((t,e)=>e.score-t.score||t.id-e.id)}},Bs=[1,.9238795325112867,.7071067811865476,.3826834323650898,0,-.3826834323650898,-.7071067811865476,-.9238795325112867,-1,-.9238795325112867,-.7071067811865476,-.3826834323650898,0,.3826834323650898,.7071067811865476,.9238795325112867];var ds=(i=0,t=0,e=0)=>new G(i,t,e),Ce=i=>({value:i}),Ma=(i,t,e)=>i+(t-i)*e,Pe=(i,t,e)=>i<t?t:i>e?e:i,Qi=(i,t,e)=>{let n=Pe((e-i)/(t-i),0,1);return n*n*(3-2*n)};var ps=globalThis.location?.search.includes("test")?"":"?v=2",Vs=[[.9,.055,.035],[.02,.2,.78],[.96,.52,.015],[.035,.46,.1],[.8,.07,.36],[.015,.5,.58],[.34,.09,.62],[.95,.23,.02]],ba=["#ff5a4d","#5aa2ff","#ffcf3a","#5fd97a","#ff7ac0","#3fd9e6","#b58aff","#ff9a4a"],At={eye:Ce(ds()),sunDir:Ce(ds(0,1,0)),sunC:Ce(ds()),skyC:Ce(ds()),gndC:Ce(ds()),horC:Ce(ds()),zenC:Ce(ds()),glC:Ce(ds()),time:Ce(0),tide:Ce(0),eve:Ce(0),star:Ce(0),warm:Ce(0),night:Ce(0),litK:Ce(0),fL:Ce(null),fG:Ce(null),fA:Ce(null),fB:Ce(null),fF:Ce(null),fW:Ce(null),fS:Ce(null),fI:Ce(null),inT:Ce(new ee),gul:Ce([new ee,new ee])},Me=`precision highp float; precision highp sampler2D;
uniform vec3 eye,sunDir,sunC,skyC,gndC,horC,zenC,glC; uniform float time,tide,eve,star,warm,night;
const vec2 F0=vec2(${(-4.5).toFixed(1)},${(-8).toFixed(1)}), FS=vec2(${(144*.0625).toFixed(1)},${(192*.0625).toFixed(1)});
vec2 fuv(vec2 p){ return clamp((p-F0)/FS,.0035,.9965); }
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y); }
float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(k*sqrt(k)); }
/* clear sky; what the air sends from far away is its lowest part */
vec3 clear(vec3 d){ float y=max(d.y,0.), c=dot(d,sunDir), k=1.-exp(-y*4.6); vec3 a=mix(horC,zenC,k)+glC*(hg(c,.55)*.20+hg(c,.86)*.035)*(1.-.55*k); return a; }
vec3 airy(vec3 c,vec3 p){ vec3 r=p-eye; float L=length(r), T=exp(-L*.0011-max(0.,L-60.)*.0010); return c*T+clear(normalize(vec3(r.x,max(r.y,.0),r.z)))*(1.-T); }
vec3 agr(vec3 c){ return c; }`,zl=[[0,40,52,[4.1,3.62,2.95],[.44,.52,.66],[.38,.31,.23],[.74,.82,.92],[.15,.3,.6],[.34,.3,.22]],[.34,32,66,[4.45,3.66,2.66],[.44,.48,.6],[.38,.29,.21],[.88,.84,.82],[.15,.28,.54],[.56,.45,.3]],[.57,21,88,[4.95,3.55,2.1],[.43,.42,.52],[.36,.26,.18],[1.02,.84,.68],[.165,.235,.44],[.84,.58,.32]],[.7,11.5,112,[5.4,3.1,1.36],[.42,.36,.45],[.31,.2,.14],[1.08,.7,.48],[.175,.19,.36],[1.08,.58,.24]],[.79,5.6,131,[5,2.25,.74],[.37,.28,.4],[.25,.145,.11],[.98,.48,.34],[.145,.14,.31],[1.15,.45,.16]],[.835,2.6,140,[1.9,.62,.18],[.27,.225,.37],[.14,.09,.09],[.66,.31,.3],[.085,.092,.24],[.78,.27,.11]],[.865,1.6,145,[0,0,0],[.175,.18,.33],[.075,.065,.08],[.34,.2,.265],[.038,.05,.15],[.36,.14,.09]],[.93,38,-46,[.5,.7,1.16],[.13,.165,.31],[.045,.05,.075],[.135,.15,.265],[.016,.026,.08],[.09,.1,.15]],[1.1,44,-54,[.62,.84,1.36],[.125,.165,.315],[.04,.048,.075],[.095,.13,.25],[.011,.02,.066],[.07,.1,.17]],[3,50,-60,[.64,.88,1.42],[.125,.165,.315],[.04,.048,.075],[.085,.125,.245],[.01,.019,.064],[.07,.1,.17]]],wr=(i,t,e,n)=>i.value.set(Ma(t[0],e[0],n),Ma(t[1],e[1],n),Ma(t[2],e[2],n));function gd(i){let t=0;for(;t<zl.length-2&&zl[t+1][0]<=i;)t++;let e=zl[t],n=zl[t+1],s=Pe((i-e[0])/(n[0]-e[0]),0,1),a=i>=.865,r=(a&&e[1]<10?n[1]-5*(1-s):Ma(e[1],n[1],s))*Math.PI/180,l=(a&&e[1]<10?n[2]:Ma(e[2],n[2],s))*Math.PI/180;At.sunDir.value.set(Math.sin(l)*Math.cos(r),Math.sin(r),-Math.cos(l)*Math.cos(r)),wr(At.sunC,e[3],n[3],s),wr(At.skyC,e[4],n[4],s),wr(At.gndC,e[5],n[5],s),wr(At.horC,e[6],n[6],s),wr(At.zenC,e[7],n[7],s),wr(At.glC,e[8],n[8],s),At.eve.value=Qi(.4,.78,i)*(1-.6*Qi(.84,.93,i)),At.night.value=At.star.value=Qi(.835,.93,i),At.warm.value=Qi(.74,.87,i)}var x_="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Fi=i=>({value:i}),xd=cn,Sa=64,gs=256,Er={W:Sa,H:gs,dt:1/14},ms=(i,t,e={})=>{let{mips:n=!1,...s}=e;return new Je(i,t,{type:xd,format:He,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:n,minFilter:n?An:Se,magFilter:Se,wrapS:Dn,wrapT:Dn,...s})},Bl=class{constructor(t,e){this.r=t;let n=new Ke;n.setAttribute("position",new Be([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new se(n),this.quad.frustumCulled=!1,this.sc=new Bn,this.sc.add(this.quad),this.cam=new Xi;let s=(o,c,h={})=>new xe({uniforms:o,vertexShader:x_,fragmentShader:"precision highp float; precision highp sampler2D; varying vec2 u;"+c,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:jn,...h}),a=(o,c)=>{let h=new kn(new Uint16Array(o*c*4),o,c,He,xd);return h.minFilter=h.magFilter=Se,h.wrapS=h.wrapT=Dn,h.needsUpdate=!0,h};this.A=a(144,192),this.B=a(144,192),this.I=a(Sa,gs),this.I.wrapT=Ti,this.row=-1,this.line=new Float32Array(146);let r=576,l=768;this.F=ms(r,l,{count:2});for(let o of this.F.textures)o.minFilter=o.magFilter=Se;this.H=[ms(r,l,{format:Rn}),ms(r,l,{format:Rn}),ms(r,l,{format:Rn})],this.T=ms(r,l,{format:Rn}),this.C=ms(144,192,{format:Rn,mips:!0}),this.soft=s({...At,tn:Fi(e.sandn),rub:Fi(e.rub),px:Fi(new zt)},`${Me} uniform sampler2D fA,fB,tn,rub; layout(location=1) out highp vec4 o2; float ht(vec2 p){ return texture2D(tn,p/3.).b*.0630-.0393; }
			void main(){ vec2 q=u*vec2(${144}.,${192}.)-.5, i=floor(q), f=q-i; vec4 a=vec4(1.-f.x,2.-f.x,1.+f.x,f.x), X=vec4(a.x*a.x*a.x,(4.-6.*f.x*f.x+3.*f.x*f.x*f.x),(4.-6.*(1.-f.x)*(1.-f.x)+3.*(1.-f.x)*(1.-f.x)*(1.-f.x)),f.x*f.x*f.x)/6., Y=vec4((1.-f.y)*(1.-f.y)*(1.-f.y),(4.-6.*f.y*f.y+3.*f.y*f.y*f.y),(4.-6.*(1.-f.y)*(1.-f.y)+3.*(1.-f.y)*(1.-f.y)*(1.-f.y)),f.y*f.y*f.y)/6.;
			vec4 dX=vec4(-.5*(1.-f.x)*(1.-f.x),-2.*f.x+1.5*f.x*f.x,2.*(1.-f.x)-1.5*(1.-f.x)*(1.-f.x),.5*f.x*f.x), dY=vec4(-.5*(1.-f.y)*(1.-f.y),-2.*f.y+1.5*f.y*f.y,2.*(1.-f.y)-1.5*(1.-f.y)*(1.-f.y),.5*f.y*f.y);
			vec3 b=vec3(0.), e=vec3(0.), w=vec3(0.); float fo=0., r=0., k=0., m=0.; for(int y=0;y<4;y++) for(int x=0;x<4;x++){ ivec2 p=clamp(ivec2(i)+ivec2(x-1,y-1),ivec2(0),ivec2(${143},${191})); vec4 s=texelFetch(fA,p,0), t=texelFetch(fB,p,0); float W=X[x]*Y[y]; vec3 g=vec3(W,dX[x]*Y[y],X[x]*dY[y]); b+=s.r*g; float wt=smoothstep(.0008,.004,t.r); e+=(s.r+t.r)*wt*g; w+=wt*g; fo+=t.a*W; r+=s.a*W; k+=max(s.b,0.)*W; m+=s.g*W; }
			vec2 P=F0+u*FS; float fr=1.-smoothstep(.22,.56,k), am=r*(1.-.85*smoothstep(.62,.95,m)), dn=ht(P)*am*(1.-fr*.75)+(texture2D(rub,P*.62).b-.42)*.050*am*fr+(texture2D(rub,P.yx*1.9).b-.42)*.014*am;
			gl_FragColor=vec4(b.x,b.yz/${.0625},b.x+dn); float E=w.x>.004?e.x/w.x:-9.; vec2 s=w.x>.004?(e.yz-E*w.yz)/w.x/${.0625}:vec2(0.); float d=w.x>.004?E-b.x-smoothstep(.35,.0,w.x)*.05:-1.; o2=vec4(d,s,fo); }`.replace(`precision highp float; precision highp sampler2D;
`,`
`),{glslVersion:null}),this.copy=s({t:Fi(this.F.textures[0])},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).a,0.,0.,1.); }"),this.none=s({},"void main(){ gl_FragColor=vec4(-9.,0.,0.,1.); }"),this.tone=s({t:Fi(null)},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).r,0.,0.,1.); }"),this.jump=s({t:Fi(null),d:Fi(new zt),k:Fi(0),l:Fi(0)},"uniform sampler2D t; uniform vec2 d; uniform float k,l; void main(){ vec2 m=texture2D(t,u).xy; for(int j=1;j<4;j++){ float f=float(j); vec2 q=u+d*f; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) break; vec2 a=texture2D(t,q).xy; a.x-=k*f; a.y+=l*f; if(a.x>m.x) m=a; } gl_FragColor=vec4(m,0.,1.); }"),this.L=ms(144,192,{mips:!0}),this.emit=s({...At},`${Me} uniform sampler2D fW,fB; void main(){ vec4 B=texture2D(fW,u), V=texture2D(fB,u); float f=clamp(B.w,0.,1.2), s=min(length(V.yz),1.6); gl_FragColor=vec4(vec3(.03,.46,1.)*night*f*(.22+.85*s)*smoothstep(-.02,.01,B.x),1.); }`);{let o=new Qe(2,2),c=this.sg=new xn;c.index=o.index,c.setAttribute("position",o.attributes.position),this.sa=new sn(new Float32Array(256),4).setUsage(ii),this.sc4=new sn(new Float32Array(256),4).setUsage(ii),c.setAttribute("a",this.sa),c.setAttribute("c",this.sc4),c.instanceCount=0;let h=new se(c,new xe({uniforms:{},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:rn,blending:an,blendSrc:Fe,blendDst:Fe,vertexShader:`${Me} attribute vec4 a,c; varying vec2 q; varying vec4 k; void main(){ float R=a.z*5.; q=position.xy*R; k=vec4(c.rgb,a.z); gl_Position=vec4((a.xy+q-F0)/FS*2.-1.,0.,1.); }`,fragmentShader:"precision highp float; varying vec2 q; varying vec4 k; void main(){ float h=k.a, d=dot(q,q)+h*h; gl_FragColor=vec4(k.rgb*h*h*h/(d*sqrt(d))*max(0.,1.-dot(q,q)/(h*h*25.)),1.); }"}));h.frustumCulled=!1,this.ss=new Bn,this.ss.add(h)}this.nl=0,At.fL.value=this.L.texture,this.tops=new Bn,this.still=ms(r,l,{format:Rn}),this.old=!0,this.tick=0,this.fresh=!0,At.fA.value=this.A,At.fB.value=this.B,At.fF.value=this.F.textures[0],At.fW.value=this.F.textures[1],At.fS.value=this.H[0].texture,At.fI.value=this.I,At.fC=Fi(this.C.texture),this.max={blending:an,blendEquation:Ho,blendSrc:Fe,blendDst:Fe,depthTest:!1,depthWrite:!1,toneMapped:!1,side:rn}}light(t,e,n,s,a,r){if(this.nl>63)return;let l=this.nl++;this.sa.setXYZW(l,t,e,n,0),this.sc4.setXYZW(l,s,a,r,1)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}load(t){let e=t.s;e.x.pack();let n=27648*4;this.A.image.data.set(e.half.subarray(0,n)),this.B.image.data.set(e.half.subarray(n,2*n)),this.A.needsUpdate=this.B.needsUpdate=!0,this.coming(t)}coming(t){let e=t.t,n=Math.floor((e+gs*Er.dt*.92)/Er.dt);if((this.game!==t||this.row<0)&&(this.game=t,this.row=Math.floor(e/Er.dt)-8),this.row>=n){At.inT.value.set(e,1/(gs*Er.dt),0,0);return}let s=this.line,a=t.s.in,r=this.I.image.data;s.set(a);let l=0;for(;this.row<n&&l++<300;){this.row++,t.sea(this.row*Er.dt);let o=(this.row%gs+gs)%gs;for(let c=0;c<Sa;c++){let h=a[1+Math.round(c/(Sa-1)*143)];r[(o*Sa+c)*4]=Ns.toHalfFloat(h)}}a.set(s),this.I.needsUpdate=!0,At.inT.value.set(e,1/(gs*Er.dt),0,0)}update(){let t=this.r,e=t.autoClear;t.autoClear=!1,this.pass(this.soft,this.F),this.old&&(this.old=!1,this.pass(this.none,this.still),t.render(this.tops,this.cam));let[n,s,a]=this.H;this.pass(this.copy,n),this.tone.uniforms.t.value=this.still.texture,Object.assign(this.tone,this.max),this.pass(this.tone,n),this.tone.blending=jn,this.quick?.children.length&&(t.setRenderTarget(n),t.render(this.quick,this.cam)),this.tone.uniforms.t.value=n.texture,this.pass(this.tone,this.C);let r=this.nl>0||At.night.value>0;if(At.litK.value=r?1:0,r&&(this.L.texture.generateMipmaps=!this.nl,this.pass(this.emit,this.L)),this.nl&&(this.sg.instanceCount=this.nl,this.sa.needsUpdate=this.sc4.needsUpdate=!0,this.L.texture.generateMipmaps=!0,t.setRenderTarget(this.L),t.render(this.ss,this.cam)),this.nl=0,this.tick++&1&&!this.fresh){t.setRenderTarget(null),t.autoClear=e;return}this.fresh=!1;let l=At.sunDir.value,o=Math.hypot(l.x,l.z),c=l.y/o,h=this.jump.uniforms,d=144*.0625/n.width*1.15,u=n,m=s,v=d;for(let x=0;x<5;x++)h.t.value=u.texture,h.d.value.set(l.x/o*v/(144*.0625),l.z/o*v/(192*.0625)),h.k.value=c*v,h.l.value=v,this.pass(this.jump,m),u=m,m=m===s?a:s,v*=x===0?3.4:3.6;At.fS.value=u.texture,t.setRenderTarget(null),t.autoClear=e}setFine(t){let e=144*t,n=192*t;if(this.F.width!==e){for(let s of[this.F,...this.H,this.still])s.setSize(e,n);this.old=!0}}},Nh={VS:"varying float hy; vec4 onto(vec3 p){ hy=p.y; return vec4((p.xz-F0)/FS*2.-1.,0.,1.); }",FS:"precision highp float; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"},xs="uniform sampler2D fS,fC,fF,fL; uniform float litK; vec3 lamps(vec2 p){ if(litK<.5) return vec3(0.); vec2 q=(p-F0)/FS, o=max(abs(q-.5)-.5,0.)*FS; return (texture2D(fL,q).rgb+textureLod(fL,q,2.3).rgb*.75+textureLod(fL,q,4.).rgb*.5)*exp(-dot(o,o)*.42-length(o)*.25); } float sunny(vec3 p,float soft){ vec2 d=sunDir.xz/max(length(sunDir.xz),.01), a=(p.xz-F0-FS)/min(d,-.001)*-1., b=(F0-p.xz)/max(d,.001); float t=max(max(max(a.x*step(d.x,0.),a.y*step(d.y,0.)),max(b.x*step(0.,d.x),b.y*step(0.,d.y))),0.); vec2 q=(p.xz+d*(t+.02*step(.0001,t))-F0)/FS; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return 1.; vec2 s=texture2D(fS,q).xy; s.x-=t*sunDir.y/max(length(sunDir.xz),.01); s.y+=t; return 1.-smoothstep(.004,.018+.055*s.y*1.+soft,s.x-p.y); }";var wa=async(i,t=!1,e=2)=>{let n=await createImageBitmap(await(await fetch(i+ps)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new ln(n);return s.flipY=!1,s.wrapS=s.wrapT=Ti,s.minFilter=An,s.generateMipmaps=!0,s.anisotropy=e,t&&(s.colorSpace=Sn),s.needsUpdate=!0,s};function vd(i=512){let t=11,e=()=>(t=t*16807%2147483647)/2147483647,n=new Float32Array(i*i);for(let c=10,h=1;c<200;c*=2,h*=.56){let d=new Float32Array(c*c);for(let x=0;x<c*c;x++){let f=e();d[x]=f*f*(.4+f)}let u=new Float32Array(i),m=new Int32Array(i),v=new Int32Array(i);for(let x=0;x<i;x++){let f=x*c/i,p=Math.floor(f),_=f-p;m[x]=p,v[x]=(p+1)%c,u[x]=_*_*(3-2*_)}for(let x=0,f=0;x<i;x++){let p=m[x]*c,_=v[x]*c,w=u[x];for(let b=0;b<i;b++,f++){let S=u[b],M=m[b],g=v[b];n[f]+=h*((d[p+M]*(1-S)+d[p+g]*S)*(1-w)+(d[_+M]*(1-S)+d[_+g]*S)*w)}}}let s=new Uint8Array(i*i*4),a=i-1,r=(c,h)=>n[(h&a)*i+(c&a)],l=c=>Math.max(0,Math.min(255,c));for(let c=0,h=0;c<i;c++)for(let d=0;d<i;d++)s[h++]=l(127.5+(r(d+1,c)-r(d-1,c))*300),s[h++]=l(127.5+(r(d,c+1)-r(d,c-1))*300),s[h++]=l(r(d,c)*118),s[h++]=255*e();let o=new kn(s,i,i,He);return o.wrapS=o.wrapT=Ti,o.magFilter=Se,o.minFilter=An,o.generateMipmaps=!0,o.anisotropy=2,o.needsUpdate=!0,o}function _d(i=256){let t=23,e=()=>(t=t*16807%2147483647)/2147483647,n=new Uint8Array(i*i*4),s=new Float32Array(i*i);for(let r=0;r<4;r++){s.fill(0);for(let l=8,o=.62;l<100;l*=2,o*=.45){let c=new Float32Array(l*l);for(let h=0;h<l*l;h++)c[h]=e();for(let h=0,d=0;h<i;h++){let u=h*l/i,m=Math.floor(u),v=u-m,x=v*v*(3-2*v),f=m*l,p=(m+1)%l*l;for(let _=0;_<i;_++,d++){let w=_*l/i,b=Math.floor(w),S=(b+1)%l,M=w-b,g=M*M*(3-2*M);s[d]+=o*((c[f+b]*(1-g)+c[f+S]*g)*(1-x)+(c[p+b]*(1-g)+c[p+S]*g)*x)}}}for(let l=0;l<i*i;l++)n[l*4+r]=Math.max(0,Math.min(255,(s[l]/1.08-.5)*1.35*255+127.5))}let a=new kn(n,i,i,He);return a.wrapS=a.wrapT=Ti,a.magFilter=Se,a.minFilter=An,a.generateMipmaps=!0,a.anisotropy=1,a.needsUpdate=!0,a}async function kl(i,t){let e=await(await fetch(i+ps)).blob(),n=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),s=new DataView(n),a=s.getUint32(0,!0),r={},l=4,o=[];for(let h=0;h<a;h++)o.push([s.getUint32(l,!0),s.getUint32(l+4,!0),s.getFloat32(l+8,!0)]),l+=12;let c=()=>{l+=(4-l%4)%4};return o.forEach(([h,d,u],m)=>{let v=new Ke,x=new Int16Array(n,l,h*3);l+=h*6,c();let f=new Int8Array(n,l,h*4);l+=h*4;let p=new Uint8Array(n,l,h);l+=h,c();let _=new Uint16Array(n,l,d*3);l+=d*6,c();let w=new Int8Array(h*4),b=new Uint8Array(h*4),S=new Uint8Array(f.buffer,f.byteOffset,h*4);for(let M=0;M<h;M++)w[M*4]=f[M*4],w[M*4+1]=f[M*4+1],w[M*4+2]=f[M*4+2],b[M*4]=S[M*4+3],b[M*4+1]=p[M];v.setAttribute("position",new Ze(x,3,!0)),v.setAttribute("nor",new Ze(w,4,!0)),v.setAttribute("ak",new Ze(b,4,!1)),v.setIndex(new Ze(_,1)),v.userData.s=u,r[t[m]]=v}),r}var Hl=i=>{let t=r=>r-Math.floor(r),e=t(i[0]*.1031),n=t(i[1]*.1031),s=e,a=e*(n+33.33)+n*(s+33.33)+s*(e+33.33);return e+=a,n+=a,s+=a,t((e+n)*s)},Vl=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=l=>l*l*(3-2*l),a=s(i-e),r=s(t-n);return(Hl([e,n])*(1-a)+Hl([e+1,n])*a)*(1-r)+(Hl([e,n+1])*(1-a)+Hl([e+1,n+1])*a)*r},Ea=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Ta=(i,t)=>{let e=Math.hypot(Math.max(0,Math.abs(i)-4.5)/5.4,Math.max(0,t-4)/6.4);return e+(Vl(i*.33+5,t*.33+5)-.5)*.34*Ea(0,.35,e)},vs=(i,t)=>{let e=Ta(i,t),n=Math.max(0,t-4);return Ea(0,.42,n/6.4)*(.16+.62*Vl(i*.42+3,t*.42+3)+.12*Vl(i*1.3,t*1.3))*(1-Ea(.45,.92,e))+(Vl(i*.7,t*.7)-.5)*.1*Ea(0,.3,e)-2.3*Ea(.46,1.3,e)};var Ui=i=>({value:i}),yd=`uniform sampler2D fI; uniform vec4 inT; const float AL=.055;
float dep(float s){ return .36+tide+.04+AL*min(s,90.); }
/* what the wave looks like s metres before the field: height, slope towards the land */
vec2 swell(float x,float s,float lag){ float D0=dep(0.), dp=dep(s), T=(2./(AL*3.132))*(sqrt(dp)-sqrt(D0)), u=(x+4.5)/9.; float a=smoothstep(16.6,12.,T); vec2 q=vec2(clamp(u,.01,.99),(inT.x+T-lag)*inT.y); float h=texture2D(fI,q).r, g=texture2D(fI,q+vec2(0.,.12*inT.y)).r, k=pow(D0/dp,.25)*a; return vec2(h,-(g-h)/.12/(3.132*sqrt(dp)))*k; }
/* how the ground goes on outside: low dunes, then down into the sea; r: 0 at the field, 1 where the water begins */
uniform sampler2D fG; vec4 island(vec2 p){ return textureLod(fG,(p-vec2(-16.,-8.))/vec2(32.,28.),0.); }
/* how much of the field's own water still counts here */
float own(vec2 p){ return 1.-smoothstep(0.,1.,max(max(0.,abs(p.x)-4.5)/mix(5.,.8,smoothstep(-1.8,.8,p.y)),max(0.,p.y-4.)/.8)); }`;function v_(){let e=new Uint16Array(229376),n=Ns.toHalfFloat,s=.06;for(let r=0,l=0;r<224;r++)for(let o=0;o<256;o++){let c=-16+(o+.5)/256*32,h=-8+(r+.5)/224*28,d=vs(c,h);e[l++]=n(d),e[l++]=n((vs(c+s,h)-vs(c-s,h))/(2*s)),e[l++]=n((vs(c,h+s)-vs(c,h-s))/(2*s)),e[l++]=n(Ta(c,h))}let a=new kn(e,256,224,He,cn);return a.magFilter=a.minFilter=Se,a.needsUpdate=!0,a}function Md(i,t){At.fG.value=v_();let e=[],n=[],s=[60,40,28,21,17,14.5];for(let u=13;u>4.6;u-=.42)s.push(u);for(let u of s)e.push(-u);for(let u=0;u<=144;u++)e.push(-4.5+u*.0625);for(let u of s.reverse())e.push(u);for(let u of[4e3,1800,800,420,240,150,105,84,70,60,52,46,41,37,33.6,30.6])n.push(-u);for(let u=28;u>14;u-=.75)n.push(-u);for(let u=14;u>8.05;u-=.3)n.push(-u);for(let u=0;u<=192;u++)n.push(-8+u*.0625);for(let u=4.28;u<14.5;u+=.34)n.push(u);for(let u of[15.5,17,19,22,26,32,40,52,70,95,140,220,400,800,1800,4e3])n.push(u);let a=e.length,r=n.length,l=new Float32Array(a*r*3),o=new Uint32Array((a-1)*(r-1)*6);for(let u=0,m=0;u<r;u++)for(let v=0;v<a;v++)l[m++]=Math.abs(n[u])>60?e[v]*(1+(Math.abs(n[u])-60)/40):e[v],l[m++]=n[u],l[m++]=0;for(let u=0,m=0;u<r-1;u++)for(let v=0;v<a-1;v++){let x=u*a+v,f=x+1,p=x+a,_=p+1;v+u&1?(o[m++]=x,o[m++]=p,o[m++]=f,o[m++]=f,o[m++]=p,o[m++]=_):(o[m++]=x,o[m++]=p,o[m++]=_,o[m++]=x,o[m++]=_,o[m++]=f)}let c=new Ke;c.setAttribute("position",new Ze(l,3)),c.setIndex(new Ze(o,1));let h=new xe({uniforms:{...At,tn:Ui(t.sandn),tc:Ui(t.sandc),rub:Ui(t.rub),lace:Ui(t.foam),rip:Ui(t.rip),noi:Ui(t.noi),gui:Ui(0),br:Ui(new ee(0,0,.22,0)),brc:Ui(new G(1,1,1))},defines:{FINE:1},vertexShader:`${Me} uniform sampler2D fF,fW; ${yd} varying vec3 P; varying float sf; void main(){ vec2 p=position.xy, q=fuv(p); vec4 A=textureLod(fF,q,0.), B=textureLod(fW,q,0.); float s=-8.-p.y, w=smoothstep(-.006,.006,B.x), y; y=mix(A.a,A.r+B.x+B.w*.020*(vn(p*17.+time*3.)-.2),w); float o=own(p); if(o<1.&&s<0.){ float g=A.a+island(p).r, e=tide+.012*sin(p.x*1.1+time*.8)+.010*sin(p.y*.9-time*.6); y=mix(max(g,e),y,o); } sf=y; if(s>0.){ float e=tide+swell(p.x,s,0.).x+(vn(p*.35+vec2(0.,time*.5))-.5)*.05*smoothstep(0.,6.,s); y=mix(e,y,smoothstep(1.1,0.,s)); } P=vec3(p.x,y,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Me} ${xs} ${yd} uniform sampler2D fW,fA,fB,tn,tc,rub,lace,rip,noi; uniform float gui; uniform vec4 br,gul[2]; uniform vec3 brc; float wing(vec2 p,vec4 g){ if(g.w<=0.) return 0.; vec2 q=p-g.xy, d=normalize(vec2(1.,g.z)); q=vec2(dot(q,d),dot(q,vec2(-d.y,d.x))); float w=smoothstep(.72,.30,abs(q.y))*smoothstep(.13,.03,abs(q.x+abs(q.y)*.12)-.02), b=smoothstep(.30,.10,abs(q.x))*smoothstep(.10,.03,abs(q.y)); return max(w,b); } varying vec3 P; varying float sf;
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
			float dry=1.-smoothstep(.22,.66,m), fresh=1.-smoothstep(.22,.56,fk), am=rg*(1.-.85*smoothstep(.62,.95,m)), film=smoothstep(.80,.985,m);
			vec4 N1=vec4(.5), N2=N1, Q=N1, Q2=N1, M1=N1, M2=N1; float gr=.5; vec2 g2=vec2(0.); vec3 a1=vec3(0.), a2=a1; if(!deep){ N1=texture2D(tn,p/3.); a1=texture2D(tc,p/3.).rgb; M1=texture2D(noi,p*.13); a2=a1; if(near>.5){ N2=texture2D(tn,p.yx/1.13+.31); a2=texture2D(tc,p.yx/1.13+.31).rgb; Q=texture2D(rub,p*.62); Q2=texture2D(rub,p.yx*1.9); if(L<16.){ gr=texture2D(rub,p*7.3).a; g2=vec2(gr,texture2D(rub,p.yx*6.1).a)-.5; } } } vec2 dt=(N1.xy-.5)*3.2*(1.-fresh*.75)*am+(Q.xy-.5)*2.6*am*fresh+(Q2.xy-.5)*(1.1*am+.12)+(N2.yx-.5)*(.25*am+.16*(1.-film)); dt+=g2*(.34*(1.-film)+.03)*smoothstep(16.,3.,L);
			vec3 n=normalize(vec3(-g.x-dt.x*.92,1.,-g.y-dt.y*.92)), ng=normalize(vec3(-g.x,1.,-g.y)); float H=A.a+G_.r, h3=textureLod(fC,us,2.2).r, cav=out1>0.?1.:clamp(1.-max(0.,h3-H-.01)*2.6,.25,1.)*clamp(1.+(H-A.r)*7.,.70,1.12);
			vec3 alb=mix(a1,a2,.35+.4*M1.r); alb*=.94+.15*(M1.g-.5)+.10*(M1.b-.5); alb=mix(alb*vec3(1.10,1.02,.925),pow(alb,vec3(1.27))*vec3(.70,.665,.62),1.-dry); alb*=mix(1.,.80,film); alb=mix(alb,alb*.90,fresh*dry); if(ow<1.){ float gs=smoothstep(.62,.86,H-tide+(M1.g-.5)*.5)*smoothstep(1.05,.75,rr)*(1.-ow); alb=mix(alb,mix(vec3(.085,.135,.030),vec3(.20,.22,.062),M1.b)*(.65+.7*Q.b),gs*.9); }
			float sh=sunny(vec3(p.x,H,p.y),px)*(1.-.62*max(wing(p,gul[0]),wing(p,gul[1]))), nl=dot(n,sunDir), lt=sh*smoothstep(-.03,.12,dot(ng,sunDir)); float df=max(nl,0.)*(.90+.25*pow(1.-max(dot(n,-v),0.),3.)); vec3 hv=normalize(sunDir-v); vec3 su=sunC*lt, am2=(skyC*(.60+.40*n.y)+gndC*.30)*cav;
			vec3 T1=vec3(1.), ca=vec3(1.); if(under>.004){ float ps=under*(1./max(-refract(v,vec3(0.,1.,0.),.752).y,.3)+1.25); T1=exp(-vec3(4.4,1.02,.50)*ps*mix(1.,.70,smoothstep(-4.,-.6,P.z))); vec2 cu=p*.92+wn*.05; float c1=texture2D(lace,cu+vec2(time*.035,time*.021)).b, c2=texture2D(lace,cu.yx*1.17-vec2(time*.027,-time*.033)).b; float cs=min(c1,c2); cs=cs*cs*5.2+.40; ca=vec3(mix(1.,cs,smoothstep(.015,.12,under)*mix(.22,1.,smoothstep(.50,.10,under))*smoothstep(.15,.75,texture2D(noi,p*.047+vec2(time*.004,0.)).g+.12)*(1.-smoothstep(.5,1.1,fo)))); }
			vec3 lm=lamps(P.xz); vec3 c=alb*(su*df*ca+am2+lm*(.55+.45*n.y)); float gl=smoothstep(.972,1.,fract(gr*7.3+dot(v,vec3(23.,41.,31.))))*smoothstep(14.,2.,L)*dry; c+=su*gl*pow(max(dot(n,hv),0.),6.)*.9*step(under,.001);
			// what the water holds: its own colour, sand carried along
			vec3 lw=sunC*.20*sh*(.4+sunDir.y)+skyC*.95+lm*.55; lw=mix(lw,vec3(dot(lw,vec3(.33)))*vec3(.94,1.,1.05),.55); if(under>0.){ float tu=1.-exp(-tb*95.-under*.25*smoothstep(2.,-4.,s)); vec3 bc=mix(vec3(.012,.235,.275),vec3(.008,.105,.235),smoothstep(.25,1.1,under+max(0.,s)*.06))*lw*1.55; c=c*T1*smoothstep(1.6,-1.4,s)*smoothstep(1.55,1.2,rr)+bc*(1.-T1); c=mix(c,vec3(.46,.37,.25)*lw*1.15,tu*.85); c=mix(c,vec3(.44,.56,.54)*lw*1.25,(1.-exp(-max(fo,0.)*1.1))*smoothstep(.0,.10,under)*.60); }
			// a film of water or the water's face: what it mirrors
			float gw=max(wc,film*(1.-.75*am)*.92); if(gw>.01){ vec3 nf=wc>.5?nw:normalize(vec3(-g.x-dt.x*.16,1.,-g.y-dt.y*.16)); nf=normalize(mix(nf,vec3(0.,1.,0.),smoothstep(8.,120.,L)*.55)); vec3 rf=reflect(v,nf); rf.y=abs(rf.y)+.012; rf=normalize(rf); float co=max(dot(nf,-v),0.), F=.02+.98*pow(1.-co,5.); F*=1.-smoothstep(.3,1.1,fo)*.7; vec3 rc=sky(rf); float oc=0.; if(P.z>-2.6&&abs(P.x)<3.5&&out1<0.&&F*gw>.03){ float y0=max(sf,H)+.02; for(int i=1;i<5;i++){ float t=.10*float(i*i)*.85+.05; vec3 q=vec3(P.x,y0,P.z)+rf*t; oc=max(oc,smoothstep(-.02,.06,textureLod(fC,fuv(q.xz),.5+float(i)*.3).r-q.y)); } } rc=mix(rc,vec3(.42,.33,.23)*(sunC*.10+skyC*.8),oc); float ro=wc>.5?mix(420.,110.,smoothstep(4.,60.,L)):70., sg=pow(max(dot(nf,hv),0.),ro)*(ro+8.)*.040; c=c*(1.-F*gw)+rc*F*gw+sunC*sh*sg*F*gw*(wc>.5?8.:2.2*smoothstep(1.1,.3,length(g)))*(1.-oc); shin=F*gw; }
			// foam
			float ff=fo+.34*smoothstep(.030,.004,d)*smoothstep(-.001,.004,d)*smoothstep(.10,.5,sp)*step(s,0.); if(ff>.015){ vec2 fv=vel*min(1.,1.25/max(sp,.01)); float r1=fract(time*.70), r2=fract(r1+.5), rw=abs(r1*2.-1.); vec2 o=fv*(r1-.5)*1.35, o2=fv*(r2-.5)*1.35; const mat2 R=mat2(.891,-.454,.454,.891); vec2 wq=M3.rg*.17+(s>2.?texture2D(noi,P.xz*.043).rg*1.9:vec2(0.)); vec3 l1=texture2D(lace,R*(P.xz-o+wq)*1.02).rgb, l2=texture2D(lace,R*(P.xz-o2+wq)*1.02+.43).rgb, l3=texture2D(lace,R*(P.zx-o.yx+wq)*2.1).rgb, l4=texture2D(lace,R*(P.zx-o2.yx+wq)*2.1+.2).rgb; float f1=ff*mix(.70,1.28,M3.b*.65+M3.a*.35); float fa=f1*.85, k=mix(max(cover(l1.r,f1)*(.50+.50*cover(l3.r,f1*1.7)),cover(l3.r,fa)*.62),max(cover(l2.r,f1)*(.50+.50*cover(l4.r,f1*1.7)),cover(l4.r,fa)*.62),rw); float bu=mix(l3.g,l4.g,rw), lu=mix(l1.r,l2.r,rw), th=smoothstep(.2,1.1,ff); vec2 fg=ws*.8+((texture2D(rub,(P.xz-o)*1.3).xy-.5)*1.15*th+(texture2D(rip,(P.xz-o2)*1.4).xy-.5)*.75)*mix(1.,.6,eve); vec3 fn=normalize(vec3(-fg.x,1.,-fg.y)); float fs=sunny(vec3(P.x,max(P.y,H)+.012,P.z),px), fl=max(dot(fn,sunDir),0.)*.80+.20*max(sunDir.y,.12); vec3 fc=vec3(.86,.875,.87)*(sunC*fs*fl*(.80+.25*bu)+(skyC*(.72+.35*fn.y)+gndC*.25)*(.80+.25*bu)*mix(1.,cav,.5)+lm*.75)*(1.-.42*night); fc+=vec3(.05,.56,1.)*night*(.14+.95*min(sp,1.5))*(.35+.65*bu)*.95*step(-.02,d); k*=mix(.80,1.,th); k*=mix(.80+.20*bu,1.,th); if(d<.001) k*=.72*smoothstep(1.5,.6,length(g)); c=mix(c,fc,clamp(k,0.,.97)); }
			if(gui>.01){ vec2 q=abs(P.xz-vec2(0.,1.36))-vec2(1.55,1.22); float b=length(max(q,0.))+min(max(q.x,q.y),0.)-.25, w=.022+L*.0012, al=abs(P.x)*1.05-P.z; c=mix(c,vec3(1.,.97,.88)*(.9+sunC.g*.5),gui*step(P.z,2.0)*smoothstep(w,w*.5,abs(b))*smoothstep(-.25,.05,sin(al*13.+time*3.5))*.92); }
			if(br.w>0.){ float q=length(P.xz-br.xy)-br.z, w=.010+L*.0012, a=atan(P.z-br.y,P.x-br.x); c=mix(c,brc*(.8+sunC.g*.45),br.w*(smoothstep(w,w*.35,abs(q))*(.55+.45*step(.0,sin(a*12.+time*2.)))*.85+smoothstep(0.,-br.z,q)*.0+smoothstep(.0,-.02,q)*.07)); }
			gl_FragColor=vec4(airy(c,P),1.); }`}),d=new se(c,h);return d.frustumCulled=!1,i.add(d),{me:d,mat:h}}function bd(i){let t=new se(new Qe(2,2),new xe({uniforms:{...At,inv:Ui(new fe)},depthWrite:!1,toneMapped:!1,vertexShader:"uniform mat4 inv; varying vec3 d; void main(){ vec4 a=inv*vec4(position.xy,1.,1.); d=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`${Me} varying vec3 d; float fb(vec2 p){ float a=0., k=.5; for(int i=0;i<5;i++){ a+=k*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; k*=.5; } return a; }
		void main(){ vec3 v=normalize(d); float y=v.y; vec3 c=clear(vec3(v.x,max(y,0.),v.z)); vec2 q=v.xz/(max(y,0.)+.13); float w=fb(q*vec2(.5,.9)+vec2(time*.004,0.)), a=fb(q*vec2(.8,1.9)+w*1.4+vec2(time*.006,2.)); float cl=smoothstep(.46,.80,a)*smoothstep(.0,.10,y); float s=max(dot(v,sunDir),0.); vec3 lit=sunC*(.21+.22*pow(s,6.)+.16*pow(s,40.))+skyC*.80+horC*.32; float dk=smoothstep(.5,.95,a); c=mix(c,lit*(1.-.38*dk),cl*.80); float cu=smoothstep(.50,.62,fb(vec2(atan(v.x,-v.z)*7.,y*26.)+vec2(time*.004,0.))-.9*abs(y-.055)*7.)*step(0.,y); c=mix(c,(sunC*(.24+.35*pow(s,5.))+skyC*.85+horC*.35)*.98,cu*.80);
			if(y<.17){ float an=atan(v.x,v.z); vec3 hz=clear(normalize(vec3(v.x,.03,v.z))), li=sunC*.055+skyC*.62; float n1=fb(vec2(an*2.1+1.7,4.2)), n2=fb(vec2(an*11.+3.,1.)), h1=.105*smoothstep(.40,.86,n1)*(.72+.5*n2)+.004; c=mix(c,mix(hz,vec3(.62,.50,.52)*li,.40+.22*smoothstep(0.,h1,y)*(1.-n2*.7)),smoothstep(h1+.0016,h1-.0016,y)*step(.42,n1)); float n3=fb(vec2(an*3.7+9.3,7.7)), h2=.052*smoothstep(.50,.80,n3)*(.6+.8*fb(vec2(an*21.,5.))); vec3 gc=mix(vec3(.60,.46,.40),vec3(.20,.27,.15),smoothstep(.35,.7,fb(vec2(an*34.,y*160.))+y*9.-.1)); c=mix(c,mix(hz,gc*li*1.15,.62),smoothstep(h2+.0012,h2-.0012,y)*step(.52,n3)); }
			float dd=dot(v,sunDir); float mo=night*step(.001,sunC.b); c+=sunC*(smoothstep(.99955,.99985,dd)*mix(30.,7.,mo)*(1.-mo*.35*vn(v.xy*260.))+pow(max(dd,0.),1400.)*mix(2.2,.8,mo)+pow(max(dd,0.),120.)*mix(.10,.05,mo))*smoothstep(-.004,.006,y);
			if(star>0.){ vec3 g=v*150., i=floor(g), p=fract(g)-.5; float t=h12(i.xy+i.z*17.3); vec3 of=vec3(h12(i.yz+t),h12(i.zx+t*3.),h12(i.xy+t*5.))-.5; c+=star*vec3(.85,.92,1.1)*smoothstep(.20,.0,length(p-of*.6))*smoothstep(.968,1.,t)*(1.+3.*fract(t*91.))*smoothstep(.04,.35,y)*(.8+.2*sin(time*3.+t*90.))*(1.-cl); }
			gl_FragColor=vec4(c,1.); }`}));return t.frustumCulled=!1,t.renderOrder=5,i.add(t),t}var Ue=i=>({value:i}),Gl=(i=0,t=0,e=0)=>new G(i,t,e),Aa=`${xs} uniform sampler2D fW,fA,tc,rub,noi; const float skip=.075; vec3 skyr(vec3 r){ vec3 c=clear(vec3(r.x,abs(r.y)*.9+.02,r.z)); return mix(vec3(.40,.31,.22)*(sunC*.12+skyC*.8),c,smoothstep(-.12,.10,r.y)); }
vec3 lit(vec3 P,vec3 a,vec3 n,float ao,float gl,float ro,float so){ vec3 v=normalize(P-eye); vec4 A=texture2D(fF,fuv(P.xz)); float nl=dot(n,sunDir); vec3 sd=sunDir/max(length(sunDir.xz),.02); float sh=sunny(P+n*(.006+so)+sd*skip,so); float lo=clamp((P.y-A.a)*3.2+.32,.3,1.); vec3 c=a*(lamps(P.xz)*exp(-max(0.,P.y-A.a)*1.0)*(.55+.30*n.y)*ao*1.4+sunC*sh*max(nl,0.)+(skyC*(.58+.42*n.y)+gndC*(.60-.50*n.y)*(1.-.35*sh*0.))*ao*lo); if(gl>.001){ vec3 h=normalize(sunDir-v); float F=.04+.96*pow(1.-max(dot(n,-v),0.),5.); c=c*(1.-F*gl)+skyr(reflect(v,n))*F*gl*ao+sunC*sh*step(0.,nl)*pow(max(dot(n,h),0.),ro)*(ro+8.)*.040*(.04+.96*pow(1.-max(dot(h,-v),0.),5.))*gl*6.; } return c; }
/* sand on all sides of a thing */
int side(vec3 n){ vec3 a=abs(n); return a.y>max(a.x,a.z)*1.15?1:a.x>a.z?0:2; } vec2 flat2(vec3 p,int s){ return s==1?p.xz:s==0?p.zy:p.xy; }
vec3 grain(vec3 p,vec3 n){ return texture2D(tc,flat2(p,side(n))/2.1).rgb; }
vec3 bump(vec3 p,vec3 n,float s,float k){ int i=side(n); vec2 a=(texture2D(rub,flat2(p,i)*s).xy-.5)*k; return normalize(n-(i==1?vec3(a.x,0.,a.y):i==0?vec3(0.,a.y,a.x):vec3(a.x,a.y,0.))); }`,Fh=`${Me} attribute vec3 position; attribute vec4 nor,ak; uniform float sc;`,Gs=i=>new pr({glslVersion:pa,toneMapped:!1,...i,vertexShader:`#define attribute in
#define varying out
#define texture2D texture
#define textureLod textureLod
uniform mat4 viewMatrix,projectionMatrix;
`+i.vertexShader,fragmentShader:`#define varying in
#define texture2D texture
`+i.fragmentShader.replace("precision highp float; precision highp sampler2D;","precision highp float; precision highp sampler2D; layout(location=0) out highp vec4 oCol;").replaceAll("gl_FragColor","oCol")});function Cd(i,t,e,n){let s={keep:[6,.26,.44,.12,.075,.4],tower:[5,.3,.42,.1,.058,.25],wall:[0,0,0,0,0,0],gate:[0,0,0,0,0,0]},a="uniform vec4 pos,st,sz; vec3 shape(vec3 q,inout vec3 nn,out float e0){ float e=1.-st.x, c=e<.002?0.:vn(q.xz*4.3+st.w)*.62+vn(q.xz*12.+st.w)*.38; e0=e; if(e<.002){ q.y-=st.z; return q; } float k=clamp(e*(.30+1.30*c)-.02*0.,0.,.94), y=max(q.y,0.); q.y=q.y<0.?q.y:y*(1.-k); float mo=smoothstep(.42,.93,e), rr=sz.z>0.?length(q.xz)/sz.z:abs(q.z)/.16; q.y=mix(q.y,min(y,sz.y*(sz.z>0.?.20:.26)*max(0.,1.15-rr*rr*.8)*(.75+.5*c)),q.y<0.?0.:mo); nn=normalize(mix(nn,normalize(vec3(q.x*2.2,.9,q.z*2.2)),mo*.8)); y=max(q.y,0.); float lo=smoothstep(.30,.0,y/sz.y); q.xz+=nn.xz*(e*.11*lo-.055*e*smoothstep(.1,.5,y/sz.y)*(.3+1.4*vn(vec2(atan(q.z,q.x)*3.+st.w,y*9.)))); q.y-=st.z; return q; } vec3 world(vec3 q){ float c=cos(pos.w), s=sin(pos.w); return vec3(q.x*c+q.z*s,q.y,-q.x*s+q.z*c)+pos.xyz; }",r=Ph.map((d,u)=>{let m=n[d.k],v=d.k==="wall"&&d.z1!==void 0?d.x<0?-Math.PI/2:Math.PI/2:d.k==="gate"?Math.PI:d.k==="wall"?0:d.k==="tower"?u*1.3:.35,x=d.z1!==void 0?(d.z2-d.z1)/1.2:1,f={...At,sc:Ue(m.userData.s),pos:Ue(new ee(ne+d.x,0,Nt+d.z,v)),st:Ue(new ee(1,-9,0,u*3.7)),sz:Ue(new ee(x,d.H,d.r??0,0)),win:Ue(new ee(...s[d.k].slice(0,4))),wi2:Ue(new zt(...s[d.k].slice(4))),tc:Ue(e.sandc),rub:Ue(e.rub),noi:Ue(e.noi)},p=new se(m,Gs({uniforms:f,vertexShader:`${Fh} ${a} varying vec3 Q,P,N; varying vec2 E; void main(){ float e; vec3 a=position*sc; a.x*=sz.x; Q=a; vec3 nn=nor.xyz; vec3 q=shape(a,nn,e); float c=cos(pos.w), s=sin(pos.w); N=vec3(nn.x*c+nn.z*s,nn.y,-nn.x*s+nn.z*c); P=world(q); E=vec2(ak.x/255.,e); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Me} ${Aa} uniform vec4 pos,st,sz,win; uniform vec2 wi2; varying vec3 Q,P,N; varying vec2 E; void main(){ vec3 n=normalize(N); float e=E.y; vec4 M=texture2D(noi,vec2(P.x+P.z*.83,P.y)*.52+st.w*.13); float nz=M.r, er=clamp(e*1.5*(.4+1.2*nz),0.,1.); n=bump(P,n,1.7,.30+1.5*er); n=bump(P+.37,n,6.3,.22+.35*er); vec3 a=grain(P,n); a*=.93+.10*texture2D(noi,vec2((Q.x+Q.z)*.06,P.y*7.2)).g+.12*(M.b-.5); float dry=smoothstep(.35,.95,E.x)*(.55+.45*smoothstep(0.,.5,Q.y/sz.y)); a=mix(pow(a,vec3(1.16))*vec3(.87,.765,.65),a*vec3(1.01,.925,.82),dry);
				float wl=st.y+.055*(M.a-.35), wt=smoothstep(wl+.025,wl-.02,P.y); wt=max(wt,smoothstep(.10,.0,Q.y)*.55); a=mix(a,pow(a,vec3(1.30))*vec3(.62,.58,.545),wt); float ao=E.x*mix(1.,.75,er); vec3 c=lit(P,a,n,ao,wt*.55*smoothstep(-9.,-1.,st.y),38.,.006);
				if(warm>0.&&win.x>0.){ float s=6.28319/win.x, an=atan(Q.z,Q.x)+win.y, r=length(Q.xz); an=mod(an+s*.5,s)-s*.5; float x=r*sin(an), y=Q.y-win.z; float d=y>0.?length(vec2(x,y))-wi2.x*.5:max(abs(x)-wi2.x*.5,-y-win.w); float fl=.86+.14*sin(time*7.+st.w*3.+floor((an+3.)/s))*sin(time*11.3+st.w); c+=vec3(3.4,1.45,.36)*warm*st.x*fl*(smoothstep(.004,-.006,d)*2.2+.10*exp(-max(d,0.)*22.))*step(r,wi2.y); }
				gl_FragColor=vec4(airy(c,P),1.); }`}));p.frustumCulled=!1,p.renderOrder=-2,i.add(p);let _=new se(m,Gs({uniforms:f,...t.max,vertexShader:`${Fh} ${a} ${Nh.VS} void main(){ float e; vec3 nn=nor.xyz, a=position*sc; a.x*=sz.x; gl_Position=onto(world(shape(a,nn,e))); }`,fragmentShader:"precision highp float; precision highp sampler2D; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"}));return _.frustumCulled=!1,t.tops.add(_),{m:p,t:_,u:f,sink:0}}),l=new Qe(1,1,14,5);l.translate(.5,0,0);let o=new se(l,Gs({uniforms:{...At,at:Ue(Gl()),tc:Ue(e.sandc),rub:Ue(e.rub),noi:Ue(e.noi)},side:rn,vertexShader:`${Me} attribute vec3 position; uniform vec3 at; varying vec3 P,N; varying vec2 k; void main(){ float x=position.x, w=time*5.2-x*7.5; vec3 q=vec3(x*.46,position.y*.24*(1.-x*.86)-.05*x*x,.055*x*sin(w)+.02*x*sin(w*1.7+1.)); vec3 d=normalize(vec3(.86,0.,.42)); P=at+d*q.x+vec3(0.,q.y,0.)+vec3(-d.z,0.,d.x)*q.z; float g=.055*x*cos(w)*-7.5*2.1; N=normalize(vec3(-d.z,0.,d.x)-d*g*.8+vec3(0.,.12,0.)); k=vec2(x,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Me} ${Aa} varying vec3 P,N; varying vec2 k; void main(){ vec3 n=normalize(N), v=normalize(P-eye); if(dot(n,v)>0.) n=-n; vec3 a=vec3(.74,.035,.030); a=mix(a,vec3(.86,.80,.70),smoothstep(.05,.035,abs(k.y/(1.-k.x*.86)*.9)-.02)*0.); a*=.9+.2*vn(k*vec2(90.,60.)); float th=max(dot(-n,sunDir),0.); vec3 c=lit(P,a,n,1.,.12,24.,.02)+a*sunC*th*.42; gl_FragColor=vec4(airy(c,P),1.); }`}));o.frustumCulled=!1,i.add(o);let c=new ta(.0085,.011,.62,7),h=new se(c,Gs({uniforms:{...At,at:Ue(Gl()),tc:Ue(e.sandc),rub:Ue(e.rub),noi:Ue(e.noi)},vertexShader:`${Me} attribute vec3 position,normal; uniform vec3 at; varying vec3 P,N; void main(){ P=at+position; N=normal; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Me} ${Aa} varying vec3 P,N; void main(){ vec3 c=lit(P,vec3(.50,.36,.21)*(.8+.4*vn(vec2(P.y*70.,P.x*200.))),normalize(N),1.,.2,20.,.02); gl_FragColor=vec4(airy(c,P),1.); }`}));return h.frustumCulled=!1,i.add(h),{P:r,pose(d,u){let m=!1;d.parts.forEach((f,p)=>{let _=r[p],w=_.u.st.value;_.hp=_.hp===void 0||u===0&&!_.on?f.hp:_.hp+(f.hp-_.hp)*Math.min(1,u*5);let b=f.hp<=0;_.sink=b?Math.min(2,_.sink+u*1.4):0;let S=Math.max(b?0:.03,_.hp);(Math.abs(S-w.x)>.0015||_.u.pos.value.y!==f.base-.015||_.sink!==w.z)&&(m=!0,w.x=S),w.y=f.wet,w.z=_.sink,_.u.pos.value.y=f.base-.015,_.m.visible=_.t.visible=_.sink<1.4,_.on=!0}),m&&(t.old=!0);let v=r[0],x=d.parts[0].base+1.45*(1-(1-v.u.st.value.x)*.75)-v.sink;o.material.uniforms.at.value.set(ne+0,x+.42,Nt+.02),h.material.uniforms.at.value.set(ne,x+.24,Nt+.02),o.visible=h.visible=v.sink<1.2},fresh(){for(let d of r)d.hp=void 0,d.on=!1,d.sink=0;t.old=!0}}}function Xn(i,t,e,n,{bend:s="",look:a,tex:r,shadow:l=!0,more:o={},wet:c=!1,two:h=!1}){let d=new xn;d.index=e.index;for(let _ of["position","nor","ak"])d.setAttribute(_,e.attributes[_]);let u={};for(let[_,w]of[["a",4],["r",4],["c",4]])u[_]=new sn(new Float32Array(n*w),w).setUsage(ii),d.setAttribute(_,u[_]);d.instanceCount=0;let m={...At,sc:Ue(e.userData.s),tc:Ue(r.sandc),rub:Ue(r.rub),noi:Ue(r.noi),...o},v=`${Fh} attribute vec4 a,r,c; vec3 turn(vec3 v){ return v+2.*cross(r.xyz,cross(r.xyz,v)+r.w*v); } vec3 form(vec3 q,float k,inout vec3 n){ ${s} return turn(q*abs(a.w))+a.xyz; }`,x=[],f=new se(d,Gs({uniforms:m,vertexShader:`${v} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec3 n=nor.xyz; Q=position*sc; M=n; P=form(Q,ak.y,n); N=turn(n); C=c; E=vec2(ak.x/255.,ak.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Me} ${Aa} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec3 n=normalize(N), a=C.rgb, em=vec3(0.); float ao=E.x, gl=.1, ro=30., so=.006; ${h?"if(dot(n,P-eye)>0.) n=-n;":""} ${a} gl_FragColor=vec4(airy(lit(P,a,n,ao,gl,ro,so)+em,P),1.); }`,side:h?rn:Ii}));if(f.frustumCulled=!1,f.renderOrder=-1,i.add(f),c){let _=new se(d,Gs({uniforms:m,vertexShader:f.material.vertexShader.replace(/^[^]*?uniform mat4 viewMatrix,projectionMatrix;\n/,""),transparent:!0,depthWrite:!1,depthFunc:or,blending:an,blendSrc:ra,blendDst:ti,blendSrcAlpha:Vn,blendDstAlpha:Fe,fragmentShader:`${Me} ${Aa} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec4 B=texture2D(fW,fuv(P.xz)); float e=texture2D(fF,fuv(P.xz)).r+B.x; if(B.x<.012||P.y>e) discard; vec3 r=eye-P; for(int i=1;i<4;i++){ vec3 q=P+r*(float(i)*.045); if(texture2D(fF,fuv(q.xz)).r>q.y+.02) discard; } vec3 n=normalize(N), a=C.rgb, em=vec3(0.); float ao=E.x, gl=.1, ro=30., so=.006; ${a} float t=(e-P.y)*(1.+length(r)/max(r.y,.4)); vec3 c=lit(P,a,n,ao,0.,ro,so)*exp(-vec3(3.2,.7,.4)*t)+em; gl_FragColor=vec4(c,exp(-t*1.5)*.80*(1.-smoothstep(.15,.75,B.w))); }`}));_.frustumCulled=!1,_.renderOrder=2,i.add(_),x[0]=_}if(l){let _=new se(d,Gs({uniforms:m,...t.max,vertexShader:`${v} ${Nh.VS} void main(){ vec3 n=nor.xyz; gl_Position=onto(form(position*sc,ak.y,n)); if(a.w<0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; precision highp sampler2D; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"}));_.frustumCulled=!1,(t.quick??=new Bn).add(_),x[1]=_}let p=0;return{m:f,begin(){p=0},add(_,w,b,S,M,g,y,C,R=0){if(p>=n)return;let P=p++*4;u.a.array.set([_,w,b,S],P),u.r.array.set([M.x,M.y,M.z,M.w],P),u.c.array.set([g,y,C,R],P)},end(){d.instanceCount=p;let _=p>0;if(f.visible=_,x[0]&&(x[0].visible=_),x[1]&&(x[1].visible=_),_)for(let w in u)u[w].clearUpdateRanges(),u[w].addUpdateRange(0,p*4),u[w].needsUpdate=!0}}}var Pd=new Ci,Uh=new En,__=new En,Sd=Gl(0,1,0),wd=Gl(),ve=(i,t,e,n="YXZ")=>Uh.setFromEuler(Pd.set(i,t,e,n)),Id=(i,t,e,n)=>{let s=i.s,a=i.at(t,e),r=(s.b[a+1]-s.b[a-1])/.125,l=(s.b[a+146]-s.b[a-146])/.125;return wd.set(-r,1,-l).normalize(),Uh.setFromUnitVectors(Sd,wd),Uh.multiply(__.setFromAxisAngle(Sd,n))},Cn=i=>i<=0?0:i>1.6?1:1-Math.exp(-5.2*i)*Math.cos(10.5*i);function Ld(i,t,e,n,s,a){let r={...S_(i,t,e,a),stone0:Xn(i,t,n.stone0,16,{tex:e,look:Td}),stone1:Xn(i,t,n.stone1,16,{tex:e,look:Td}),fence:Xn(i,t,n.fence,24,{tex:e,look:b_,bend:"if(c.x<1.){ float i=clamp(floor(q.y/.118+.18),0.,4.), f=clamp(c.x*5.5-i,0.,1.); q.y+=(1.-f)*(1.-f)*.75; q.x+=(1.-f)*.14*sin(i*2.); q*=step(.001,f); } if(c.w>0.){ float e=c.w; q.y-=e*.30*(q.y+.2); q.z+=e*(q.y+.2)*.9; }"}),pot:Xn(i,t,s.tower,24,{tex:e,bend:"q=vec3(q.x*1.02,q.y*.52,q.z*1.02); q.y*=clamp(c.w,.02,1.); float w=vn(q.xz*9.+a.xz*7.); q.y-=(1.-c.w)*.16*w*smoothstep(.0,.3,q.y); q.xz*=1.+(1.-c.w)*.22;",look:"a=grain(P,n); n=bump(P,n,1.9,.35+1.2*(1.-C.w)); n=bump(P+.37,n,6.3,.22); a=mix(pow(a,vec3(1.18))*vec3(.82,.765,.70),a,.45*smoothstep(.4,1.,E.x)); a=mix(a,pow(a,vec3(1.3))*.60,smoothstep(.14,.02,Q.y*.52)*.8); gl=.05;"}),scallop:Xn(i,t,n.scallop,40,{tex:e,look:Ad,shadow:!1}),snail:Xn(i,t,n.snail,50,{tex:e,look:Ad,shadow:!1}),star:Xn(i,t,n.star,16,{tex:e,look:"a=mix(vec3(.80,.26,.075),vec3(.88,.50,.22),smoothstep(.45,.9,vn(Q.xz*420.)))*(.85+.2*E.x); n=normalize(n+.35*(vec3(vn(Q.xz*600.),.5,vn(Q.zx*600.))-.5)); gl=.25; ro=26.;",shadow:!1}),ice:Xn(i,t,a.ice,420,{tex:e,shadow:!1,look:"float f=pow(1.-max(dot(n,-normalize(P-eye)),0.),2.); n=normalize(n+.25*(texture2D(noi,Q.xy*9.+C.x).rgb-.5)); a=mix(vec3(.38,.66,.82),vec3(.86,.95,1.),f*.7+.3*texture2D(noi,Q.xy*5.+C.x).r); gl=1.; ro=150.; em=vec3(.10,.24,.34)*(skyC*1.4+sunC*.05)+vec3(.05,.30,.62)*night*.6; em+=vec3(.8,.95,1.)*sunC*.10*step(.93,texture2D(rub,Q.xy*3.+C.x*7.+floor(time*3.)*.13).a);"}),crab:Xn(i,t,n.crab,40,{tex:e,bend:"if(k>1.5){ float i=k-2., sd=i<3.5?-1.:1., j=mod(i,4.), ph=c.w*9.+j*2.2+(sd>0.?1.57:0.); vec3 h=vec3(sd*.05,.044,.018-.020*j); vec3 d=q-h; float o=smoothstep(0.,.05,abs(d.x)); float sw=sin(ph)*.55*o*step(.001,c.w), li=max(0.,cos(ph))*.022*o*step(.001,c.w); float cs=cos(sw*.5), sn=sin(sw*.5); d.xz=vec2(d.x*cs-d.z*sn,d.x*sn+d.z*cs); q=h+d+vec3(0.,li,0.); }",look:"if(E.y>.5&&E.y<1.5){ a=vec3(.012); gl=1.; ro=160.; } else { float s=vn(Q.xz*160.)*.6+vn(Q.xz*60.)*.4; vec3 k0=C.x<.5?vec3(.70,.10,.028):C.x<1.5?vec3(.10,.17,.30):vec3(.36,.022,.045), k1=C.x<.5?vec3(.86,.30,.09):C.x<1.5?vec3(.34,.44,.58):vec3(.78,.16,.10); a=mix(k0,k1,smoothstep(.35,.8,s)); em=vec3(1.,.8,.6)*C.y*.7; a=mix(a,vec3(.93,.72,.50),smoothstep(.2,-.6,M.y)*.75); if(E.y>1.5) a*=vec3(1.02,1.1,1.1); gl=.55; ro=34.; n=normalize(n+.22*(vec3(vn(Q.xz*300.),.5,vn(Q.zx*300.))-.5)); }"}),shovel:Xn(i,t,n.shovel,8,{tex:e,look:Rd}),gull:Xn(i,t,n.gull,8,{tex:e,bend:"float al=max(0.,abs(q.x)-.04), f=sin(c.w)*c.r, h=sin(c.w-1.)*c.r; q.y+=f*.62*al+h*.9*pow(max(0.,al-.22),1.35)+.10*al; q.x*=1.-.12*abs(f); if(k>1.5) n=normalize(n-vec3(sign(q.x)*(f*.6+.1),0.,0.));",look:"a=vec3(.90,.90,.89); if(E.y>.5&&E.y<1.5) a=vec3(.90,.50,.06); else if(E.y>1.5){ a=mix(a,vec3(.50,.54,.59),smoothstep(-.1,.25,M.y)); a=mix(a,vec3(.045),smoothstep(.45,.50,abs(Q.x)+Q.z*.25)); a=mix(a,vec3(.9),smoothstep(.555,.57,abs(Q.x))*step(abs(Q.x),.59)); } a*=.92+.12*vn(Q.xz*vec2(140.,30.)); gl=.03; so=.05;",shadow:!1}),bucket:Xn(i,t,n.bucket,20,{tex:e,look:`if(E.y>.5) a=vec3(.86,.85,.82); ${Rd}`})},l=[],o=b=>{let S=Math.random()<.5?-1:1;l.push({t:b,d:S,z:4.5+4*Math.random(),y:2.3+1.2*Math.random(),v:2.5+.8*Math.random(),b:(Math.random()-.5)*.1,ph:Math.random()*6})},c=5,h=[1,1.24,1.5],d=[[1,.36,.42],[1,.56,.18],[.66,.36,.95]],u=new Set(["palm","grass"]),m=b=>{for(let S in r)u.has(S)||r[S][b]()},v=new En,x=M_(i),f=null,p=b=>{let S=5,M=()=>(S=S*16807%2147483647)/2147483647,g=b.s,y=(R,P)=>g.b0[b.at(Math.min(4.4,Math.max(-4.4,R)),Math.min(3.9,P))]+vs(R,P);r.palm.begin(),r.grass.begin();for(let[R,P,L,D]of[[-4.9,6.9,1.05,.4],[-6.1,6.3,.86,2.2],[5.6,7.6,1.12,3.4],[6.7,6.6,.9,5],[2.2,8.6,.95,1.3],[-1.6,9.2,.8,4.1]])r.palm.add(R,y(R,P)-.06,P,L,ve(0,D,0),1,1,1,0);let C=0;for(let R=0;R<900&&C<88;R++){let P=(M()-.5)*15,L=4.6+6.5*M(),D=y(P,L),F=Ta(P,L);D<.5||F>.85||M()>.25+(D-.5)*1.6||(r.grass.add(P,D-.02,L,.8+.9*M(),ve(0,M()*6.3,0),M(),M(),M(),0),C++)}r.palm.end(),r.grass.end()},_=(b,S,M,g,y)=>(b[S]=b[S]===void 0||g===0&&b[S]===void 0?M:b[S]+(M-b[S])*Math.min(1,g*y),b[S]),w=(b,S,M,g,y)=>{if(b[S]===void 0)return b[S]=M;let C=M-b[S];return C-=Math.PI*2*Math.round(C/(Math.PI*2)),b[S]+=C*Math.min(1,g*y)};return{f:r,plant:p,bird:o,dome:x,pose(b,S,M,g,y){m("begin");let C=b.s,R=b.t,P=A=>(b.n-A)/90,L=(A,K)=>C.b[b.at(A,K)],D=146,F=(A,K)=>{let B=b.at(A,K),nt=C.b;return nt[B]*.44+.14*(nt[B+1]+nt[B-1]+nt[B+D]+nt[B-D])},U=At.night.value,q=.22+.78*Math.max(U,.55*At.eve.value),k=A=>{let K=A.n2?P(A.n2):9,B=h[Math.max(0,A.lv-2)],nt=h[A.lv-1];return B+(nt-B)*Cn(K*1.7)};for(let A of b.blocks){let K=P(A.n),B=_(A,"_y",F(A.x,A.z),S,9),nt=A.top>.05?Math.min(1,(B-C.b0[b.at(A.x,A.z)])/(A.top*.8)):1,tt=A._p=Math.max(A._p??0,1),Z=A.id2?Cn(K*1.5+.3):Cn(K*1.5),et=(1-nt)*.9;r.block.add(A.x,B-.262-.24*(1-Z),A.z,.98*(.7+.3*Z),ve(.05*Math.sin(A.id*1.9)+et*Math.sin(A.id),Math.atan2(-A.dz,A.dx),.05*Math.sin(A.id*2.7)+et*Math.cos(A.id)),1,1,1,0)}let st=(A,K)=>A<.32?K*(1-(A/.32)**2):A<.52?K*.1*Math.sin((A-.32)/.2*Math.PI):0;for(let A of b.items){let K=P(A.n),B=k(A),nt=L(A.x,A.z),tt=A.id;if(A.k==="stone")r[tt%2?"stone1":"stone0"].add(A.x,A.y+.1*B+st(K,1.1),A.z,(.86+tt*37%10*.012)*B*(K<.3?-1:1),ve(tt*1.7,tt*2.3,tt),1,.9+tt*13%7*.03,1,tt%97);else if(A.k==="tetra")r.tetra.add(A.x,nt-.03+st(K,1.3),A.z,B*(K<.3?-.98:.98),ve(.06*Math.sin(tt),tt*2.1,.05),1,1,1,tt%97);else if(A.k==="fence"){let Z=A.gone?P(A.gone):0;if(Z>2.5)continue;r.fence.add(A.x,A.y+.02-Z*.3,A.z,1+.1*(A.lv-1),ve(Z*.6,-Math.acos(Bs[A.a])*(A.a>8?-1:1),(1-Math.min(1,A.hp))*.1*(tt%2?1:-1)),Math.min(1,K/.9),1,1,A.gone?Math.min(1,Z):0)}else if(A.k==="tower"){let Z=Math.min(1,Math.max(0,(nt-A.y)/.49));if(Z>.12&&K>.36&&r.pot.add(A.x,A.y-.01,A.z,1,ve(0,tt*2.1,0),1,1,1,Z),K<1.5){let et=Vs[A.p],_t=K<.36?st(K,1.2):K<.72?-.02*Math.sin((K-.36)*17):(K-.72)**2*1.9,$t=K<1.1?1:1-(K-1.1)/.4;r.bucket.add(A.x,A.y+.53+_t,A.z,2.45*$t*(K<.32||K>.8?-1:1),ve(Math.PI+(K>.72?(K-.72)*1.2:0),tt,0),et[0],et[1],et[2],0)}}else if(A.k==="coral"){let Z=d[tt%3],et=(.3+.75*A.full)*B*Cn(K*1.4);r.coral.add(A.x,nt-.02,A.z,et,ve(0,tt*1.7,0),Z[0],Z[1],Z[2],0),U>.02&&t.light(A.x,A.z,.22,Z[0]*.5*U,Z[1]*.5*U,Z[2]*.5*U)}else if(A.k==="sponge"){let Z=.055+.045*A.lv,et=P(A.drink??-999)<.2?1:0;r.sponge.add(A.x,nt-.02,A.z,.92*B*Cn(K*1.4)*(1+.025*et*Math.sin(g*17)),ve(0,tt*1.3,.03*et*Math.sin(g*11)),1,1,1,_(A,"_f",A.full/Z,S,5))}else if(A.k==="duck"){let Z=A.y>nt+.03?1:0;r.duck.add(A.x,A.y-.02+.012*Z*Math.sin(g*3+tt),A.z,(.94+.1*A.lv)*Cn(K*1.3),ve(Z*.1*Math.sin(g*2.3+tt),Math.PI+.35*Math.sin(tt*2.1)+Z*.2*Math.sin(g*.8),Z*.1*Math.sin(g*2.9+tt)),1,1,1,0)}else if(A.k==="penguin"){let Z=A.st===1?1:0,et=_(A,"_u",Z,S,12);if(r.penguin.add(A.x,nt-.005+Math.abs(Math.sin(g*3.1+tt))*.012*(1-et),A.z,.98*B*Cn(K*1.3),ve(0,Math.PI+.5*Math.sin(g*.45+tt),.055*Math.sin(g*3.1+tt)*(1-et)),et,1,1,et*(.6+.4*Math.sin(g*34))+.06+.05*Math.sin(g*1.7)),A.ice){let _t=A.st===2?Math.max(0,Math.min(1,(3.6+1.2*A.lv-A.cd)*5)):0,$t=Math.min(1,A.cd*4),Et=A.ice,Yt=Math.max(1,Math.round(Et.length/130));for(let jt=0;jt<Et.length;jt+=Yt){let[Wt,Ut]=Et[jt],ce=-4.5+(Wt%146-.5)*.0625,fn=-8+(Math.floor(Wt/146)-.5)*.0625,oe=jt*7919%97/97;r.ice.add(ce+(oe-.5)*.05,Ut-.15+.07*oe,fn,(.85+.75*oe)*_t*(.4+.6*$t)*(Yt>1?1.15:.9),ve((oe-.5)*.7,oe*40,(jt*31%89/89-.5)*.7),oe,1,1,1-$t)}t.light(A.x,A.z,.5,.08,.22+.2*U,.4+.5*U)}}else if(A.k==="whale"){let Z=b.at(A.x,A.z),et=_(A,"_y",C.b[Z]+C.h[Z],S,5),_t=A.st===1?1:A.st===2?A.cd/2.6:0,$t=_(A,"_u",_t,S,4),Et=(.94+.12*A.lv)*(1+.16*$t);r.whale.add(A.x+.05*Math.sin(g*.5+tt),et-.015+.02*Math.sin(g*1.5+tt)-.05*(A.st===1?1:0),A.z,Et*Cn(K*1.1),ve(.1*Math.sin(g*1.2+tt)+(A.st===1?.22:0),Math.PI+.45*Math.sin(g*.23+tt),.06*Math.sin(g*.9)),1,1,1,g+tt)}else if(A.k==="turtle"){let Z=A.st===1||A.st===2;A._w=(A._w??0)+S*(Z?A.st===2?11:7.5:.8),r.turtle.add(A.x,_(A,"_y",F(A.x,A.z),S,9)+(A.st===2?.012*Math.abs(Math.sin(A._w)):0),A.z,.92*B*Cn(K*1.3),Ed(b,A.x,A.z,w(A,"_a",Math.atan2(A.c1??0,A.c2??-1),S,4)),1,1,1,A._w)}else if(A.k==="squid"){let Z=tt*1.3,et=(A.tx??A.x)-A.x,_t=(A.tz??A.z)-A.z,$t=_(A,"_e",A.st===1?1:0,S,9);r.squid.add(A.x,nt-.01,A.z,.96*B*Cn(K*1.3),ve(0,Z,0),(et*Math.cos(Z)-_t*Math.sin(Z))/B,(et*Math.sin(Z)+_t*Math.cos(Z))/B,$t,0)}else if(A.k==="pit"){let Z=A.st===1?1:A.st===2?Math.min(1,A.cd):0;r.pit.add(A.x,nt+.004,A.z,(.92+.1*A.lv)*Cn(K*1.5),Ed(b,A.x,A.z,tt),tt*7%10/10,1,1,_(A,"_o",Z,S,16))}else if(A.k==="clam"){let Z=P(A.n1??-999),et=A.n1?Math.atan2(A.tx-A.x,A.tz-A.z):Math.PI;r.clam.add(A.x,nt-.03,A.z,.98*B*Cn(K*1.3)*(1+.1*Math.exp(-Z*9)*Math.sin(Z*30)),ve(-.1,w(A,"_a",et,S,9),0),1,1,1,.05*Math.sin(g*1.7+tt)+(Z<.6?-.34*Math.exp(-Z*7):0)),U>.02&&t.light(A.x,A.z,.24,.05*U,.3*U,.75*U)}else if(A.k==="pearl"){let Z=Math.exp(-2.2*P(A.n1??-999));r.pearl.add(A.x,nt-.02,A.z,.96*B*Cn(K*1.3),ve(-.08,Math.PI+.4*Math.sin(tt),0),1,1,1,Z),t.light(A.x,A.z,.26,.9*(.12+.6*U+Z),.7*(.12+.6*U+Z),.62*(.12+.6*U+Z))}else if(A.k==="lamp"){let Z=q*(.93+.07*Math.sin(g*9+tt)*Math.sin(g*5.3+tt*2))*Math.min(1,Math.max(0,K*2-.8)),et=tt*2.4,_t=B*1;r.lamp.add(A.x,nt-.03,A.z,_t*Cn(K*1.4),ve(.03*Math.sin(tt),et,.03*Math.cos(tt)),1,1,1,Z),t.light(A.x-.12*_t*Math.cos(et),A.z+.12*_t*Math.sin(et),.42*_t,2.9*Z,1.42*Z,.42*Z)}else if(A.k==="gull"){let Z=g*.62+tt*2.1,et=ne+2.1*Math.cos(Z),_t=Nt-.2+1.7*Math.sin(Z),$t=2.45+.18*Math.sin(g*.9+tt),Et=et,Yt=$t,jt=_t,Wt=2.6;if(A.st===1){let de=b.crabs.find(Ln=>Ln.id===A.c),Ve=Math.min(1,A.t/1);de&&(Et=de.x,jt=de.z,Yt=L(de.x,de.z)+.28+(1-Ve)*1.6,Wt=3+6*Ve)}else if(A.st===2){let de=Math.min(1,A.t/1.7);Et=A.tx*(1+.5*de),jt=A.tz-de*6.5,Yt=.5+2.4*de,Wt=6}A._p??=[et,$t+3,_t];let Ut=A._p,ce=Ut[0],fn=Ut[2],oe=Math.min(1,S*Wt);if(Ut[0]+=(Et-Ut[0])*oe,Ut[1]+=(Yt-Ut[1])*oe,Ut[2]+=(jt-Ut[2])*oe,S>0){let de=(Ut[0]-ce)/S,Ve=(Ut[2]-fn)/S;de*de+Ve*Ve>.02&&w(A,"_a",Math.atan2(de,Ve),S,6)}let In=A.st?1:Math.sin(g*.7+tt)>0?.9:.12;A._w=(A._w??0)+S*(6+6*In),r.gull.add(Ut[0],Ut[1],Ut[2],1.05,ve(A.st===1?.5:-.05,A._a??0,.25),In,1,1,A._w)}}if(y){let A=Math.max(L(y.x,y.z),C.b[b.at(y.x,y.z)]+C.h[b.at(y.x,y.z)])+.14+.02*Math.sin(g*5),K=y.x,B=y.z,nt=y.k;nt==="stone"?r.stone0.add(K,A+.1,B,.9,ve(1,2,0),1,1,1,1):nt==="fence"?r.fence.add(K,A,B,1,ve(0,-Math.acos(Bs[y.a])*(y.a>8?-1:1),0),1,1,1,0):nt==="tower"?r.pot.add(K,A-.02,B,1,ve(0,1,0),1,1,1,1):nt==="squid"?r.squid.add(K,A,B,.96,ve(0,0,0),0,0,0,0):nt==="coral"?r.coral.add(K,A,B,.6,ve(0,1,0),1,.4,.42,0):nt==="lamp"?r.lamp.add(K,A,B,1,ve(0,1,0),1,1,1,q):r[nt]&&r[nt].add(K,A,B,.96,ve(0,Math.PI,0),0,1,1,nt==="whale"?g:0)}for(let A of b.shells){let K=L(A.x,A.z),B=A.v>2?"star":A.v>1?"snail":"scallop",nt=Math.min(1,(R-A.t)*2),tt=A.a*6.283,Z=A.a*7%1;r[B].add(A.x,K+.012,A.z,(B==="star"?2.3:2.5)*(.92+.18*Z)*nt*(1+.05*Math.sin(g*3+A.id)),Id(b,A.x,A.z,tt),Z,A.a*13%1,A.a*29%1,0)}for(let A of b.crabs){let K=b.at(A.x,A.z),B=A.st===1,nt=2.9*zs[A.k].s,tt=A.k===2,Z=A.x,et=A.z,_t=_(A,"_y",F(Z,et)+Math.min(tt?.02:.06,C.h[K]),S,10),$t=0,Et=0,Yt=1;A.w=(A.w??0)+(B?S*(tt?.8:1.1):0),w(A,"_a",Math.atan2(A.d,A.c),S,6);let jt=0;if(A.st===2&&(jt=Math.sin(g*(tt?13:21))*.1,$t=.2+jt*.5),A.st===3){let Ut=b.items.find(ce=>ce.id===A.by);if(Ut?.k==="pit")_t-=Math.min(.24,A.t*1.4)*.8,Yt=1-Math.min(.25,A.t*.5),Et=Math.sin(g*24)*.2;else if(Ut){let ce=Ut._e??0;Z+=(Ut.x-Z)*.35*ce,et+=(Ut.z-et)*.35*ce,_t+=.3*ce,Et=Math.sin(g*20)*.3}}else if(A.st===5){let Ut=A.t;$t=Math.min(1,Ut*3.2)*Math.PI,_t+=.9*Ut*(1.1-Ut)*1.4+.1,Z+=(A._vx??=(Math.random()-.5)*.9)*Ut,et-=.9*Ut,Yt=Ut>.75?1-(Ut-.75)/.35:1}else if(A.st===6){let Ut=b.items.find(ce=>ce.id===A.by);Ut?._p&&(Z=Ut._p[0],_t=Ut._p[1]-.3,et=Ut._p[2]),$t=.6,Et=Math.sin(g*22)*.35,Yt=A.t>1.3?Math.max(0,1-(A.t-1.3)/.4):1}let Wt=Math.max(0,1-P(A.hurt)*6);r.crab.add(Z,_t+.004,et,nt*Yt*(1+.12*Wt),ve($t,-A._a+Math.PI/2*0+jt,Et),A.k,Wt,1,B?A.w+.01:A.st===3||A.st===6?g*3:0),A.k===1&&A.st<7&&r.snail.add(Z,_t+.13*Yt,et,6.2*Yt,ve($t-.5,-A._a+1.6,Et+.2),.3,.6,.9,0)}for(let A of M){let K=L(A.x,A.z),B=Vs[A.id],nt=A.k,tt=K,Z=0,et=0;if(A.t===0){let _t=.5+.5*Math.sin(nt*9);tt+=.13+.05*_t,Z=.95+.42*_t,et=.12}else if(A.t===1){let _t=.5+.5*Math.sin(nt*10);tt+=-.075+.085*_t,Z=.42+.5*_t}else{let _t=Math.abs(Math.sin(nt*9.5));tt+=.035+.16*_t,Z=1.36-.1*_t}A.act||(tt=K+.1+.02*Math.sin(g*2+A.id),Z=.55,et=.15),_(A,"lift",tt,S,26),_(A,"rx",Z,S,24),_(A,"rz",et,S,12),v.setFromEuler(Pd.set(A.rx,A.turn,A.rz,"YXZ")),r.shovel.add(A.x,A.lift,A.z,A.act?1.55:-1.55,v,B[0],B[1],B[2],0)}if(b.p.filter(A=>A.on).forEach((A,K)=>{let B=K%2?-1:1,nt=B*(2.15+.42*(K>>1)+.1*Math.sin(A.id*5)),tt=2.35+.25*Math.sin(A.id*3+1),Z=b.at(nt,tt),et=C.h[Z],_t=Math.max(C.b[Z],C.b[Z]+et-.05),$t=Vs[A.id],Et=et>.06?1:0;r.bucket.add(nt,_t-.012,tt,1.25,ve(Et*.13*Math.sin(g*1.9+K),A.id*2.2+Et*.2*Math.sin(g*.7),Et*.13*Math.sin(g*2.3+K*2)),$t[0],$t[1],$t[2],0)}),At.warm.value>.01){for(let A of b.parts)if(A.r&&A.hp>.05){let K=At.warm.value*(.5+.5*A.hp)*(.94+.06*Math.sin(g*7+A.i*3));t.light(ne+A.x*1.18,Nt+A.z*1.18-.12,.42,1.9*K,.85*K,.22*K)}}x.pose(b.dome>0?Math.min(1,(9-b.dome)*2.2):0,b.dome,g,S);let rt=At.gul.value;rt[0].w=rt[1].w=0;let bt=0;g>c&&S>0&&(c=g+14+16*Math.random(),o(g),Math.random()<.4&&(o(g+.7),l.at(-1).d=l.at(-2).d,l.at(-1).z=l.at(-2).z+.9));for(let A=l.length;A--;){let K=l[A],B=g-K.t;if(B<0)continue;if(B*K.v>24){l.splice(A,1);continue}let nt=B*K.v-12,tt=Math.sin(B*.8+K.ph)>-.15?1:.12,Z=K.z+K.b*nt*nt*.25+.4*Math.sin(B*.7),et=(K.b*nt*.5+.28*Math.cos(B*.7)/K.v)*K.d;_(K,"a",tt,S,3),K.w=(K.w??0)+S*(5+5*K.a),r.gull.add(nt*K.d,K.y+.12*Math.sin(B*1.1)-.05*Math.sin(K.w)*K.a,Z,1,ve(-.05,Math.PI/2*K.d-Math.atan(et)*K.d,Math.atan(et)*.8),K.a,1,1,K.w)}for(let A of b.items)if(A.k==="gull"&&A._p&&bt<2){let K=At.sunDir.value,B=(A._p[1]-.1)/Math.max(.12,K.y);rt[bt++].set(A._p[0]-K.x*B,A._p[2]-K.z*B,Math.tan((A._a??0)+1.57)||0,1)}m("end")}}}var y_=new En,Ed=(i,t,e,n)=>y_.copy(Id(i,t,e,n));function M_(i){let t=new ea(br,48,28),e={...At,k:Ue(0),pop_:Ue(0)},n=new se(t,new xe({uniforms:e,transparent:!0,depthWrite:!1,toneMapped:!1,blending:an,blendSrc:Fe,blendDst:ti,blendSrcAlpha:Vn,blendDstAlpha:Fe,vertexShader:"uniform float k,time; varying vec3 P,N; void main(){ N=normal; vec3 q=position*(k+.012*sin(position.y*5.+time*4.)*k+.010*sin(position.x*6.-time*3.)); P=q+vec3(0.,.12,1.65); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",fragmentShader:`${Me} varying vec3 P,N; void main(){ vec3 v=normalize(P-eye), n=normalize(N); float c=abs(dot(n,v)), F=pow(1.-c,2.6), th=n.y*1.4+vn(n.xz*2.6+time*.25)*.9+vn(n.xy*5.-time*.2)*.35+time*.05; vec3 film=.5+.5*cos(6.2832*(vec3(0.,.33,.67)+th)); vec3 r=reflect(v,n); vec3 sk=clear(vec3(r.x,abs(r.y),r.z)); vec3 h=normalize(sunDir-v); float sp=pow(max(dot(n,h),0.),260.)*9.+pow(max(dot(-n,h),0.),200.)*3.; vec3 col=(film*.85+.35)*(sk*1.3+sunC*.10+vec3(.05,.10,.16)*night*3.)*(F*1.15+.045)+sunC*min(sp,1.6)*.35*(1.-.80*night); gl_FragColor=vec4(col,F*.35+.02); }`}));n.frustumCulled=!1,n.renderOrder=16,n.visible=!1,i.add(n);let s=0;return{m:n,pose(a,r,l,o){r>0?(s=.22,e.k.value=Cn(a*1)*(r<.4?1+.05*Math.sin(l*40):1),n.visible=!0):s>0?(s-=o,e.k.value=1+(.22-s)*.5,n.visible=s>.11):n.visible=!1}}}var Td="float s=vn(Q.xy*23.+C.w*3.)*.5+vn(Q.yz*47.)*.3+vn(Q.zx*110.)*.2; a=mix(vec3(.20,.195,.19),vec3(.46,.43,.39),s)*vec3(1.,C.g,C.g*.97); a*=mix(.62,1.,smoothstep(.30,.55,vn(Q.xz*14.+C.w))); a=mix(a,vec3(.62,.60,.56),smoothstep(.72,.80,vn(Q.yx*8.+vec2(Q.z*9.,C.w)))*.5); n=bump(Q,n,3.1,.55); n=bump(Q.yzx,n,9.,.30); float wl=smoothstep(.10,.0,P.y-texture2D(fF,fuv(P.xz)).a); a*=mix(1.,.50,wl); gl=.10+.6*wl; ro=30.;",b_="float g=vn(vec2(Q.x*7.,Q.y*160.+Q.z*90.))*.55+vn(vec2(Q.x*19.,Q.y*420.))*.45; a=mix(vec3(.235,.185,.145),vec3(.58,.50,.41),g)*(.82+.36*vn(vec2(floor(Q.y/.118+.18)*7.3,1.))); if(abs(Q.z-.032)<.03&&abs(M.y)<.5&&Q.z>.0165) a*=vec3(.92,.86,.78); if(E.y>.5){ a=vec3(.62,.50,.33)*(.65+.6*vn(vec2(Q.x*150.+Q.y*260.,Q.z*150.))); } n=bump(Q*vec3(.3,2.,1.),n,3.,.55); float wl=smoothstep(.22,.02,P.y-texture2D(fF,fuv(P.xz)).r); a=mix(a,pow(a,vec3(1.35))*.62,wl); gl=.04+.35*wl; ro=22.;",Ad="float r=length(Q.xz+vec2(0.,.040)), b=.5+.5*sin(r*330.+C.r*6.); vec3 t=mix(vec3(.86,.44,.30),vec3(.90,.72,.50),C.g); t=mix(t,vec3(.70,.50,.62),step(.8,C.b)); a=mix(vec3(.93,.88,.80),t,(.30+.45*b)*(.55+.45*C.r)); a*=.80+.25*vn(Q.xz*500.); gl=.5; ro=70.;",Rd="a*=.92+.16*vn(Q.xy*240.); float sd=smoothstep(.13,.03,Q.y)*smoothstep(.35,.62,vn(Q.xy*70.)*.6+vn(Q.xy*24.)*.4); a=mix(a,vec3(.50,.40,.28),sd*.8); gl=1.-.85*sd; ro=95.;";function S_(i,t,e,n){let s=(c,h,d)=>Xn(i,t,n[c],h,{tex:e,...d}),a="vec3 spin(vec3 q,vec3 o,int ax,float w){ q-=o; float s=sin(w), c=cos(w); if(ax==0) q.yz=vec2(c*q.y-s*q.z,s*q.y+c*q.z); else if(ax==1) q.xz=vec2(c*q.x+s*q.z,-s*q.x+c*q.z); else q.xy=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return q+o; }",r=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.yz=vec2(c_*q.y-s_*q.z,s_*q.y+c_*q.z); q+=o_; n.yz=vec2(c_*n.y-s_*n.z,s_*n.y+c_*n.z); }`,l=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.xz=vec2(c_*q.x+s_*q.z,-s_*q.x+c_*q.z); q+=o_; n.xz=vec2(c_*n.x+s_*n.z,-s_*n.x+c_*n.z); }`,o=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.xy=vec2(c_*q.x-s_*q.y,s_*q.x+c_*q.y); q+=o_; n.xy=vec2(c_*n.x-s_*n.y,s_*n.x+c_*n.y); }`;return{block:s("block",110,{look:"vec3 g0=grain(P,n); a=g0; n=bump(P,n,1.9,.40); n=bump(P+.37,n,6.3,.22); a=mix(pow(a,vec3(1.16))*vec3(.86,.76,.65),a*vec3(1.0,.92,.82),.6*smoothstep(.35,.95,ao)); float sk=smoothstep(.17,.06,Q.y), dr=1.-smoothstep(.22,.66,texture2D(fA,fuv(P.xz)).g); a=mix(a,mix(pow(g0,vec3(1.27))*vec3(.70,.665,.62),g0*vec3(1.10,1.02,.925),dr),sk); ao=mix(ao,1.,sk*.7); float wl=smoothstep(.05,.0,P.y-texture2D(fF,fuv(P.xz)).r-max(0.,texture2D(fW,fuv(P.xz)).x)); a=mix(a,pow(a,vec3(1.3))*.62,wl*.8*(1.-sk*.8)); gl=.04; so=.02;"}),tetra:s("tetra",14,{wet:!0,look:"float s=texture2D(noi,Q.xz*1.4+Q.y+C.w).r; a=mix(vec3(.36,.355,.34),vec3(.56,.545,.51),s); a*=.82+.3*texture2D(noi,Q.xy*5.+C.w).g; float y=P.y-texture2D(fF,fuv(P.xz)).r; a=mix(a,vec3(.10,.15,.055),smoothstep(.16,.02,y+.10*(s-.5))*.75); n=bump(Q,n,2.6,.30); gl=.06+.5*smoothstep(.10,.0,y); ro=26.; so=.05;"}),coral:s("coral",14,{wet:!0,bend:"q.xz+=sin(time*1.3+a.x*3.+q.y*5.)*.010*q.y;",look:"float h=smoothstep(.12,.44,Q.y); a=mix(C.rgb*.62,C.rgb*1.05,smoothstep(.3,1.,ao)); a=mix(a,vec3(1.,.90,.84),h*h*.65); if(E.y>1.5) a=mix(vec3(.36,.50,.12),vec3(.78,.80,.32),smoothstep(.4,.9,ao)); n=bump(Q,n,6.,.35); gl=.30; ro=22.; em=C.rgb*night*(.10+.25*h);"}),sponge:s("sponge",14,{bend:"float f=c.w; q.xz*=1.+f*.30*sin(clamp(q.y/.30,0.,1.)*3.14); q.y*=1.+.12*f;",look:"a=mix(vec3(.95,.70,.20),vec3(.70,.42,.075),C.w*.75)*mix(.42,1.05,smoothstep(.2,.9,ao)); a*=.88+.24*texture2D(noi,Q.xy*6.).r; n=bump(Q,n,7.,.35); gl=.10+.45*C.w; ro=24.;"}),duck:s("duck",10,{look:"a=E.y>1.5?vec3(1.,.30,.03):vec3(1.,.74,.045); so=.045; gl=1.; ro=130.; ao=mix(ao,1.,.3); a*=.97+.06*smoothstep(-.2,.6,n.y); vec3 e_=(Q-vec3(sign(Q.x)*.046,.268,.236))/vec3(.0185,.0215,.030); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.010),eg); em=vec3(.85)*eg*smoothstep(.42,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x);"}),penguin:s("penguin",10,{bend:`if(k>1.5&&k<2.5){ float e=sign(q.x); ${o("vec3(e*.105,.27,0.)","e*(.10+c.w*1.25)")} } if(k<2.5&&c.r>.01){ ${r("vec3(0.,.02,0.)","c.r*.34*smoothstep(.05,.35,q.y)")} }`,look:"if(E.y<.5){ float be=smoothstep(.0,.022,Q.z-.030-.9*max(0.,abs(Q.x)-.052)-.10*smoothstep(.28,.42,Q.y)), ck=smoothstep(.028,.012,length((Q-vec3(sign(Q.x)*.060,.318,.036))*vec3(1.,.7,1.))-.012); a=mix(vec3(.022,.028,.045),vec3(.90,.91,.92),be); a=mix(a,vec3(1.,.66,.10),ck); a=mix(a,vec3(1.,.80,.30),be*smoothstep(.20,.29,Q.y)*smoothstep(.34,.28,Q.y)*.55); gl=.22; ro=22.; float fc=smoothstep(.052,.040,length((Q-vec3(sign(Q.x)*.030,.362,.072))*vec3(1.,.88,.9)))*step(.02,Q.z); a=mix(a,vec3(.93,.93,.92),fc); vec3 e_=(Q-vec3(sign(Q.x)*.034,.366,.082))/vec3(.0140,.0165,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.008),eg); em=vec3(.85)*eg*smoothstep(.45,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else if(E.y<1.5){ vec3 e_=(Q-vec3(sign(Q.x)*.034,.366,.082))/vec3(.0140,.0165,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(vec3(.93),vec3(.008),eg); gl=1.; ro=200.; em=vec3(.85)*eg*smoothstep(.45,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else if(E.y<2.5){ a=mix(vec3(.03,.035,.055),vec3(.85),smoothstep(.2,-.4,M.x*sign(Q.x))); gl=.2; } else { a=vec3(1.,.40,.05); gl=.3; } so=.03;"}),whale:s("whale",5,{wet:!0,bend:`if(q.z<-.12){ float w=sin(c.w*2.4)*.30*smoothstep(-.12,-.55,q.z); ${r("vec3(0.,.02,-.12)","w")} } if(k>2.5){ ${o("vec3(sign(q.x)*.19,-.06,.16)","sign(q.x)*sin(c.w*1.7)*.28")} }`,look:"float be=smoothstep(.02,-.05,Q.y+.03*sin(Q.z*7.)); a=mix(vec3(.075,.165,.27),vec3(.13,.27,.40),texture2D(noi,Q.xz*2.).r); a=mix(a,vec3(.86,.90,.92),be); a*=1.-.35*be*smoothstep(.75,.98,sin(Q.x*105.))*smoothstep(.0,.2,Q.z); a=mix(a,vec3(.70,.80,.86),smoothstep(.62,.70,texture2D(noi,Q.zy*3.7+.3).g)*.35*(1.-be)); vec3 e_=(Q-vec3(sign(Q.x)*.202,.035,.300))/vec3(.030,.024,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); eg*=step(.15,abs(Q.x)); a=mix(a,vec3(.95),smoothstep(1.45,1.32,ey)*step(.15,abs(Q.x))); a=mix(a,vec3(.008),eg); em=vec3(.9)*eg*smoothstep(.45,.30,length(e_.yz-vec2(.35,.25)))*(.25+sunC.x*.10+skyC.x); so=.045; gl=.95; ro=70.;"}),turtle:s("turtle",8,{bend:`if(k>2.5){ float e=sign(q.x), f=q.z>0.?1.:-1.; ${l("vec3(e*.15,.045,.16*f)","e*sin(c.w+(e*f>0.?0.:3.1))*.42")} q.y+=max(0.,sin(c.w+(e*f>0.?1.57:4.7)))*.035*smoothstep(.12,.3,abs(q.x)); }`,look:"if(E.y<.5){ vec2 h=Q.xz*vec2(8.2,7.4)+vec2(.0,.35); h.x+=.5*mod(floor(h.y),2.); vec2 g=fract(h)-.5; float e=max(abs(g.x)*1.05,abs(g.y)); float ed=smoothstep(.40,.48,e); a=mix(mix(vec3(.30,.22,.085),vec3(.50,.40,.15),smoothstep(.42,.0,e)),vec3(.11,.095,.045),ed); a=mix(a,vec3(.62,.58,.34),smoothstep(.055,.035,Q.y)); n=normalize(n+vec3(g.x,0.,g.y)*ed*.5); gl=.45; ro=40.; } else if(E.y<1.5){ a=vec3(.01); gl=1.; ro=160.; } else { a=mix(vec3(.30,.40,.17),vec3(.62,.66,.38),smoothstep(.45,.62,texture2D(noi,Q.xz*6.).r)); gl=.2; }"}),squid:s("squid",8,{wet:!0,bend:"if(k>2.5){ float i=k-3., w=i*.7854+.39, r=length(q.xz); vec2 d=vec2(sin(w),cos(w)); float L=length(c.xy), m=L>.01?pow(max(0.,dot(d,c.xy/L)),10.)*c.z:0., s=clamp((r-.06)/.36,0.,1.); q.y+=sin(time*2.2+i*1.9+r*9.)*.016*s; q.xz+=vec2(d.y,-d.x)*sin(time*1.6+i*2.3+r*7.)*.030*s; vec2 t=c.xy*s; q=mix(q,vec3(t.x+q.x*.10,.05+.26*sin(s*2.6)*L+.02,t.y+q.z*.10),m); } else { q.y+=.010*sin(time*2.+a.x); q.xz*=1.+.03*sin(time*2.+a.x)*smoothstep(.1,.3,q.y); }",look:"if(E.y>.5&&E.y<1.5){ a=vec3(.96,.93,.84); gl=1.; ro=160.; vec3 e_=(Q-vec3(sign(Q.x)*.068,.176,.146))/vec3(.0165,.0190,.022); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.01),eg); em=vec3(.9)*eg*smoothstep(.55,.35,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else { float s=texture2D(noi,Q.xz*3.+Q.y*2.).r; a=mix(vec3(.62,.12,.13),vec3(.92,.34,.22),s); a=mix(a,vec3(1.,.72,.52),smoothstep(.66,.74,texture2D(noi,Q.xy*7.+Q.z*5.).g)*.6); if(E.y>2.5) a=mix(a,vec3(1.,.74,.62),smoothstep(.1,-.6,M.y)*.9); so=.045; gl=.55; ro=36.; }"}),pit:s("pit",14,{bend:"if(k>1.5){ float r=length(q.xz); q.y-=c.w*max(0.,.275-r)*1.15; q.xz*=1.+c.w*.10*(1.-r*3.); }",look:"if(E.y<.5){ a=grain(P,n)*vec3(.95,.86,.76); n=bump(P,n,3.,.4); } else if(E.y<1.5){ a=vec3(.012,.009,.006); ao=.2; } else { float v=abs(fract(atan(Q.x,Q.z)*1.432+.5)-.5); a=mix(vec3(.16,.22,.055),vec3(.38,.44,.14),smoothstep(.0,.3,v)); a=mix(a,vec3(.44,.32,.14),smoothstep(.4,.7,texture2D(noi,Q.xz*4.+C.x).r)*.7); gl=.12; }",two:!0}),clam:s("clam",14,{bend:`if(k>1.5){ ${r("vec3(0.,.115,-.135)","c.w")} }`,look:"if(E.y>.5&&E.y<1.5){ float s=texture2D(noi,Q.xz*7.).r; a=mix(vec3(.05,.12,.55),vec3(.10,.62,.80),smoothstep(.45,.7,s)); a=mix(a,vec3(.75,.35,.95),smoothstep(.10,.16,length(Q.xz))*.6); gl=.8; ro=60.; em=vec3(.08,.42,1.)*(.05+.65*night)*smoothstep(.5,.8,s); } else { float r=length(Q.xz+vec2(0.,.14)); a=mix(vec3(.80,.66,.55),vec3(.95,.90,.84),.5+.5*sin(r*120.)); a=mix(a,vec3(.86,.45,.42),smoothstep(.55,.9,texture2D(noi,Q.xz*3.+.4).g)*.35); a*=mix(.55,1.,ao); gl=.30; ro=36.; }"}),pearl:s("pearl",12,{bend:`if(k>1.5){ ${r("vec3(0.,.085,-.135)","c.w*.16")} }`,look:"if(E.y>.5&&E.y<1.5){ float f=pow(1.-max(dot(n,-normalize(P-eye)),0.),2.); a=mix(vec3(.95,.90,.88),vec3(.80,.72,.98),f); gl=1.; ro=140.; em=vec3(1.,.82,.70)*(.10+.55*night+.9*C.w*C.w); } else { float in_=smoothstep(.1,-.1,dot(normalize(vec3(Q.x,Q.y-.09,Q.z)),M)); a=mix(vec3(.23,.20,.19)*(.7+.7*texture2D(noi,Q.xz*5.).r),mix(vec3(.86,.80,.84),vec3(.66,.80,.86),texture2D(noi,Q.xz*2.4).g),in_); gl=.2+.6*in_; ro=40.; }"}),lamp:s("lamp",16,{bend:"if(k>.5&&k<2.5) q.x+=sin(time*1.9+a.x*5.)*.10*(q.y-.60);",look:"if(E.y<.5){ a=mix(vec3(.27,.20,.14),vec3(.58,.48,.36),texture2D(noi,vec2(Q.x*6.+Q.z*6.,Q.y*.9)).r); n=bump(Q,n,5.,.4); gl=.05; } else if(E.y<1.5){ float f=pow(max(dot(n,-normalize(P-eye)),0.),1.2); a=vec3(.9,.7,.4); gl=.6; ro=120.; em=vec3(3.6,1.75,.48)*C.w*(.35+.9*f); } else if(E.y<2.5){ a=vec3(.055,.06,.075); gl=.7; ro=50.; } else { a=vec3(.40,.38,.35)*(.7+.6*texture2D(noi,Q.xz*5.).g); }"}),palm:s("palm",8,{shadow:!1,two:!0,bend:"float w=sin(time*1.1+a.x)*.5+sin(time*2.3+a.z)*.25; q.x+=w*.035*q.y*q.y*.3; if(k>.5&&k<1.5){ float r=length(q.xz-vec2(.34,.08)); q.y+=sin(time*2.1+q.x*3.+q.z*4.+a.x)*.045*r; q.x+=w*.05*r; }",look:"if(E.y<.5){ a=mix(vec3(.28,.21,.15),vec3(.50,.40,.30),.5+.5*sin(Q.y*52.)); a*=.8+.4*texture2D(noi,Q.xy*2.).r; } else if(E.y<1.5){ a=mix(vec3(.045,.115,.022),vec3(.20,.31,.060),E.x); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.26,.40,.05)*sunC*th*.16; gl=.18; ro=20.; } else a=vec3(.30,.18,.07);"}),grass:s("grass",90,{shadow:!1,two:!0,bend:"float w=sin(time*1.6+a.x*1.7+a.z)*.6+sin(time*3.1+a.x*3.)*.3; q.x+=(w*.07+.05)*q.y*q.y*3.;",look:"a=mix(vec3(.10,.15,.035),mix(vec3(.30,.38,.10),vec3(.62,.58,.27),C.x),smoothstep(.3,1.,E.x)); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.36,.40,.09)*sunC*th*.14*E.x; gl=.05;"})}}var w_="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Wl=class{constructor(t){this.r=t;let e=new Ke;e.setAttribute("position",new Be([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new se(e),this.quad.frustumCulled=!1,this.sc=new Bn,this.sc.add(this.quad),this.cam=new Xi;let n=l=>({value:l}),s=(l,o)=>new xe({uniforms:l,vertexShader:w_,fragmentShader:o,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:jn}),a=cn;this.rt=new Je(4,4,{type:a,samples:4,depthTexture:new gi(4,4,Wn)}),this.b=Array.from({length:6},()=>new Je(4,4,{type:a,depthBuffer:!1})),this.h=[0,1].map(()=>new Je(4,4,{type:a,depthBuffer:!1})),this.prev=new fe,this.inv=new fe,this.vp=new fe,this.first=!0,this.down=s({t:n(null),px:n(new zt),k:n(0)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.5+(texture2D(t,u+px*vec2(1.2,1.2)).rgb+texture2D(t,u+px*vec2(-1.2,1.2)).rgb+texture2D(t,u+px*vec2(1.2,-1.2)).rgb+texture2D(t,u-px*1.2).rgb)*.125; if(!(dot(c,vec3(1.))<1e5)) c=vec3(0.); if(k>0.){ c=min(c,vec3(26.)); float m=max(c.r,max(c.g,c.b)); c*=smoothstep(1.8,5.5,m)*.90+.10; } gl_FragColor=vec4(c,1.); }"),this.up=s({t:n(null),px:n(new zt),k:n(1)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.25+(texture2D(t,u+px*vec2(1.,0.)).rgb+texture2D(t,u-px*vec2(1.,0.)).rgb+texture2D(t,u+px*vec2(0.,1.)).rgb+texture2D(t,u-px*vec2(0.,1.)).rgb)*.125+(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb)*.0625; gl_FragColor=vec4(c*k,1.); }"),this.up.blending=an,this.up.blendSrc=this.up.blendDst=Fe,this.up.transparent=!0;let r="uniform vec2 nf; uniform vec4 fo; float coc(float z){ z=2.*nf.x*nf.y/(nf.y+nf.x-(z*2.-1.)*(nf.y-nf.x)); return z<fo.x?-min(1.,(fo.x-z)/fo.x*fo.z):z>fo.y?min(1.,(z-fo.y)/z*fo.w):0.; }";this.foc={nf:n(new zt(.1,1e3)),fo:n(new ee(6,12,2,2))},this.half=s({t:n(null),d:n(null),px:n(new zt),...this.foc},`precision highp float; precision highp sampler2D; uniform sampler2D t,d; uniform vec2 px; varying vec2 u; ${r} void main(){ vec3 c=vec3(0.); float w=0., k=coc(texture2D(d,u).r); for(int i=0;i<4;i++){ vec2 q=u+px*(vec2(float(i&1),float(i>>1))-.5); vec3 a=min(texture2D(t,q).rgb,vec3(40.)); float e=1./(1.+max(a.r,max(a.g,a.b))*.35); c+=a*e; w+=e; } gl_FragColor=vec4(c/w,k); }`),this.disc=s({t:n(null),px:n(new zt),R:n(9)},"precision highp float; precision highp sampler2D; uniform sampler2D t; uniform vec2 px; uniform float R; varying vec2 u; void main(){ vec4 c=texture2D(t,u); float cr=abs(c.a), W=1., N=c.a<0.?-c.a:0.; vec3 s=c.rgb; float ig=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); for(int i=1;i<TAPS;i++){ float f=sqrt(float(i)/float(TAPS)), a=float(i)*2.399963+ig*.12; vec4 q=texture2D(t,u+px*R*f*vec2(cos(a),sin(a))); float qr=abs(q.a); if(q.a>0.) qr=min(qr,max(cr,q.a*.0+cr)); float w=smoothstep(f-.14,f+.05,max(qr,.0))*(1.+dot(q.rgb,vec3(.22))*.55); s+=q.rgb*w; W+=w; N+=q.a<0.?-q.a*w*.12:0.; } gl_FragColor=vec4(s/W,clamp(max(c.a>0.?c.a:0.,min(1.,N)),0.,1.)); }"),this.disc.defines={TAPS:26},this.even=s({t:n(null),px:n(new zt),R:n(9)},"uniform sampler2D t; uniform vec2 px; uniform float R; varying vec2 u; void main(){ vec4 c=texture2D(t,u); vec2 q=px*(.45+R*.135*min(1.,c.a*1.25)); vec3 s=c.rgb*.20+(texture2D(t,u+q).rgb+texture2D(t,u-q).rgb+texture2D(t,u+q*vec2(1.,-1.)).rgb+texture2D(t,u+q*vec2(-1.,1.)).rgb)*.125+(texture2D(t,u+q*vec2(1.7,0.)).rgb+texture2D(t,u-q*vec2(1.7,0.)).rgb+texture2D(t,u+q*vec2(0.,1.7)).rgb+texture2D(t,u-q*vec2(0.,1.7)).rgb)*.075; gl_FragColor=vec4(s,c.a); }"),this.last=s({hb:n(null),hk:n(0),t:n(null),d:n(null),b:n(null),re:n(new fe),amt:n(0),seed:n(0),flash:n(new G),asp:n(1),ex:n(1),sun:n(new G),eve:n(0),dull:n(0)},`precision highp float; uniform sampler2D t,d,b,hb; uniform mat4 re; uniform float amt,seed,asp,ex,eve,dull,hk; uniform vec3 sun,flash; varying vec2 u;
			vec3 agx(vec3 c){ const mat3 A=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956), I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859), O=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405), B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
				c=I*(A*(c*1.5)); c=clamp((log2(max(c,1e-10))+12.47393)/16.499999,0.,1.); vec3 x=c*c, y=x*x; c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232; c=pow(max(O*c,vec3(0.)),vec3(2.2)); return clamp(B*c,0.,1.); }
			void main(){ vec3 c=texture2D(t,u).rgb; if(!(dot(c,vec3(1.))<1e5)) c=vec3(.1); if(hk>.5){ vec4 hq=texture2D(hb,u); if(hq.a<=1.) c=mix(c,hq.rgb,smoothstep(.03,.30,hq.a)); } float z=texture2D(d,u).r; float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy+seed*7.,vec2(.06711056,.00583715))));
				if(amt>0.){ vec4 q=re*vec4(vec3(u,z)*2.-1.,1.); vec2 v=(u-(q.xy/q.w*.5+.5))*amt; v.x*=asp; float L=length(v), M=.05; v*=min(1.,M/max(L,1e-5)); L=min(L,M); v.x/=asp; if(L>.0016){ vec3 s=c; float w=1.; int n=int(clamp(L*150.,3.,8.)); for(int i=0;i<n;i++){ float f=(float(i)+ig)/float(n)-.5; s+=min(texture2D(t,u+v*f).rgb,vec3(30.)); w+=1.; } c=s/w; } }
				vec2 r=(u-.5)*vec2(min(asp,1.),min(1./asp,1.))*2.; float rr=dot(r,r); c+=texture2D(b,u).rgb*.105; c*=ex; if(sun.z>0.){ vec2 q=(u-sun.xy)*vec2(asp,1.); float a=atan(q.y,q.x), l=length(q); c+=mix(vec3(1.,.90,.74),vec3(1.,.58,.26),eve)*sun.z*(.085/(1.+l*l*22.)+.035*exp(-l*4.)*(.6+.4*sin(a*7.+1.))*(.7+.3*sin(a*13.))); vec2 g=u-.5, h=sun.xy-.5; for(int i=0;i<3;i++){ float f=i==0?-.55:i==1?-.95:.42; vec2 e=(u-(.5+h*f))*vec2(asp,1.); float n=smoothstep(i==1?.085:.045,i==1?.070:.028,length(e)); c+=(i==1?vec3(.10,.15,.20):vec3(.22,.13,.06))*n*sun.z*.055; } }
				c+=flash; float n=max(c.r,max(c.g,c.b)); if(n>1.6) c*=(1.6+(1.-exp(-(n-1.6)/3.4))*3.0)/n; c*=1.-smoothstep(.75,2.8,rr)*.26;
				c=agx(c); c=mix(c*12.92,1.055*pow(max(c,vec3(1e-9)),vec3(1./2.4))-.055,step(.0031308,c)); float l=dot(c,vec3(.2126,.7152,.0722)); c=l+(c-l)*(1.20-.02*eve); c=mix(c,smoothstep(.0,.975,c),.40); float k=smoothstep(.1,.8,l); c*=mix(mix(vec3(.985,1.,1.02),vec3(1.0,.995,1.0),eve),vec3(1.015,1.,.97),k); c=c*.965+mix(vec3(.026,.028,.034),vec3(.036,.024,.032),eve); c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(.92,.96,1.02)*.80,dull);
				float gr=fract(sin(dot(gl_FragCoord.xy+seed*13.7,vec2(12.9898,78.233)))*43758.5453)-.5; c+=gr*.017*(1.-l*.6); gl_FragColor=vec4(c,1.); }`)}size(t,e){this.rt.setSize(t,e),this.b.forEach((n,s)=>n.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1)));for(let n of this.h)n.setSize(Math.max(2,t>>1),Math.max(2,e>>1))}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}draw(t,e,{blur:n=0,flash:s,sun:a,seed:r=0,ex:l=1,eve:o=0,dull:c=0,focus:h=null}){let d=this.r,u=this.rt;if(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.inv.copy(this.vp).invert(),d.autoClear=!0,d.setRenderTarget(u),d.render(t,e),d.autoClear=!1,h){let[p,_]=this.h,w=this.half.uniforms,b=this.disc.uniforms;this.foc.nf.value.set(e.near,e.far),this.foc.fo.value.set(...h),w.t.value=u.texture,w.d.value=u.depthTexture,w.px.value.set(1/u.width,1/u.height),this.pass(this.half,p),b.t.value=p.texture,b.px.value.set(1/p.width,1/p.height),b.R.value=Math.min(p.width,p.height)*.034,this.pass(this.disc,_),this.even.uniforms.t.value=_.texture,this.even.uniforms.R.value=b.R.value,this.even.uniforms.px.value.set(1/_.width,1/_.height),this.pass(this.even,p)}let m=u.texture,v=u.width,x=u.height;this.b.forEach((p,_)=>{this.down.uniforms.t.value=m,this.down.uniforms.px.value.set(1/v,1/x),this.down.uniforms.k.value=_?0:1,this.pass(this.down,p),m=p.texture,v=p.width,x=p.height});for(let p=5;p>0;p--){let _=this.b[p];this.up.uniforms.t.value=_.texture,this.up.uniforms.px.value.set(1/_.width,1/_.height),this.pass(this.up,this.b[p-1])}let f=this.last.uniforms;this.first&&(this.prev.copy(this.vp),this.first=!1),f.re.value.multiplyMatrices(this.prev,this.inv),this.prev.copy(this.vp),f.hb.value=this.h[0].texture,f.hk.value=h?1:0,f.t.value=u.texture,f.d.value=u.depthTexture,f.b.value=this.b[0].texture,f.amt.value=n,s?f.flash.value.set(...s):f.flash.value.set(0,0,0),f.ex.value=l,f.seed.value=r,f.asp.value=u.width/u.height,f.eve.value=o,f.dull.value=c,a&&f.sun.value.copy(a),this.pass(this.last,null),d.autoClear=!0}};async function Nd(i){let t=await createImageBitmap(await(await fetch(i+ps)).blob(),{colorSpaceConversion:"none"}),e=document.createElement("canvas");e.width=2048,e.height=1024;let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(t,0,0);let s=n.getImageData(0,0,2048,1024).data,a=r=>{let l=new Uint8Array(1048576);for(let c=0;c<512;c++)for(let h=0;h<512;h++)for(let d=0;d<4;d++)l[(c*512+h)*4+d]=s[((r*512+c)*2048+d*512+h)*4];let o=new kn(l,512,512,He);return o.magFilter=Se,o.minFilter=An,o.generateMipmaps=!0,o.needsUpdate=!0,o};return[a(0),a(1)]}var Ra=0,Oh=1,ql=2,Dd=3,Jt=Math.random;function Fd(i,[t,e],n=1500){let s=new Float32Array(n*3),a=new Float32Array(n*3),r=new Float32Array(n),l=new Float32Array(n),o=new Float32Array(n),c=new Float32Array(n),h=new Uint8Array(n),d=new Float32Array(n),u=0,m=0,v=new Qe(2,2),x=new xn;x.index=v.index,x.setAttribute("position",v.attributes.position);let f=S=>new sn(new Float32Array(n*S),S).setUsage(ii),p=f(4),_=f(4);x.setAttribute("a",p),x.setAttribute("b",_),x.instanceCount=0;let w=new se(x,new xe({uniforms:{...At,pA:{value:t},pB:{value:e}},transparent:!0,depthWrite:!1,toneMapped:!1,blending:an,blendSrc:Fe,blendDst:ti,blendSrcAlpha:Vn,blendDstAlpha:Fe,vertexShader:`${Me} ${xs} attribute vec4 a,b; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am; varying float kd,sh; void main(){ u=position.xy; kd=floor(b.w); float sd=fract(b.w); vec4 m=viewMatrix*vec4(a.xyz,1.); float z=-m.z; sh=sunny(a.xyz+vec3(0.,.03,0.),.05); vec3 v=normalize(a.xyz-eye); float ph=dot(v,sunDir);
			if(kd<.5){ vec3 w=mat3(viewMatrix)*vec3(b.y,b.z,0.); vec2 d=w.xy; float l=length(d), R=max(a.w,z*.0011); d=l>.01?d/l:vec2(0.,1.); float st=1.+min(l*.32,2.6); m.xy+=(vec2(-d.y,d.x)*position.x+d*position.y*st)*R; float al=b.x*min(1.,a.w/R); c=vec4(sunC*sh*(.10+hg(ph,.70)*.30)+skyC*1.05,al*.85); }
			else if(kd>1.5&&kd<2.5){ float R=max(a.w,z*.0009); float r=sd*6.28+time*6.*(sd-.5); m.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*R*vec2(1.,.75+.25*sd); c=vec4(vec3(.52,.40,.265)*(.75+.5*sd)*(sunC*sh*.42+skyC*.9),b.x); }
			else { float r=sd*6.2832, cs=cos(r), sn=sin(r); m.xy+=mat2(cs,sn,-sn,cs)*position.xy*a.w; m.z+=a.w*.35; float f=floor(sd*3.999); qv=(position.xy*vec2(.5,-.5)+.5+vec2(mod(f,2.),floor(f/2.)))*.5; vec3 S=mat3(viewMatrix)*sunDir, s=vec3(transpose(mat2(cs,sn,-sn,cs))*S.xy,S.z), w=mat3(viewMatrix)*vec3(0.,1.,0.); w.xy=transpose(mat2(cs,sn,-sn,cs))*w.xy; vec3 p1=max(s,0.), p2=max(-s,0.); l1=vec3(p1.x*p1.x,p1.y*p1.y,p2.z*p2.z*1.15); l2=vec3(p2.x*p2.x,p2.y*p2.y,p1.z*p1.z); am=w; c=vec4(kd<1.5?vec3(.95,.97,1.):vec3(.62,.49,.34),b.x*smoothstep(.1,.8,z)); }
			gl_Position=b.x>.004?projectionMatrix*m:vec4(2.,2.,2.,1.); }`,fragmentShader:`${Me} uniform sampler2D pA,pB; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am; varying float kd,sh; void main(){ if(kd<.5||kd>1.5&&kd<2.5){ float r=length(u), k=c.a*smoothstep(1.,kd<.5?.25:.7,r); if(k<.004) discard; gl_FragColor=vec4(c.rgb*(kd<.5?.75+.5*(1.-r):.8+.3*u.y)*k,k); return; } vec4 A=texture2D(pA,qv); vec3 B=texture2D(pB,qv).rgb; float a=smoothstep((1.-c.a)*.40,1.05,A.a)*c.a; if(a<.003) discard; float s=dot(A.rgb,l1)+dot(B,l2); vec3 up=max(am,0.), dn=max(-am,0.); float sk=dot(A.rgb,up*up)+dot(B,dn*dn); gl_FragColor=vec4(c.rgb*(sunC*sh*(.62*s+.10)+skyC*(.45+.70*sk)+gndC*.15)*a,a); }`}));w.frustumCulled=!1,w.renderOrder=20,i.add(w);let b=(S,M,g,y,C,R,P,L,D,F)=>{let U=u;u=(u+1)%n;let q=U*3;s[q]=M,s[q+1]=g,s[q+2]=y,a[q]=C,a[q+1]=R,a[q+2]=P,r[U]=l[U]=L,o[U]=D,c[U]=F,h[U]=S,d[U]=Jt()};return{add:b,clear(){r.fill(0)},strike(S,M,g,y,C,R){let P=Math.ceil(3+8*R);for(let L=0;L<P;L++){let D=Jt()*6.28,F=.25+.5*Jt();b(Ra,S+(Jt()-.5)*.1,M+.02,g+(Jt()-.5)*.1,-y*.18+Math.sin(D)*F*R,(.8+1.9*Jt())*Math.sqrt(R),-C*.18+Math.cos(D)*F*R,.35+.45*Jt(),.005+.017*Jt()*Jt()*Jt(),.95)}Jt()<.16*R&&b(Oh,S,M+.03,g,-y*.1+(Jt()-.5)*.3,.35+.65*R*Jt(),-C*.1+(Jt()-.5)*.3,.45+.35*Jt(),.07+.08*R*Jt(),.1+.1*R)},crumbs(S,M,g,y,C,R){for(let P=0;P<y;P++){let L=Jt()*6.28,D=R*Jt();b(ql,S+Math.sin(L)*.07*Jt(),M,g+Math.cos(L)*.07*Jt(),Math.sin(L)*D,C*(.4+.8*Jt()),Math.cos(L)*D,.5+.4*Jt(),.004+.012*Jt()*Jt(),1)}},dust(S,M,g,y,C,R,P){for(let L=0;L<y;L++){let D=Jt()*6.28,F=C*Math.sqrt(Jt());b(Dd,S+Math.sin(D)*F,M+.05+.25*Jt(),g+Math.cos(D)*F,Math.sin(D)*.35,.15+.4*Jt(),Math.cos(D)*.35,.8+.8*Jt(),R*(.6+.7*Jt()),P*(.6+.4*Jt()))}},burst(S,M,g,y,C,R){for(let P=0;P<y;P++){let L=Jt()*6.28,D=C*Math.sqrt(Jt()),F=.3+1.2*Jt();b(P%3?ql:Ra,S+Math.sin(L)*D,M+Jt()*.4,g+Math.cos(L)*D,Math.sin(L)*F,R*(.3+Jt()),Math.cos(L)*F,.6+.7*Jt(),P%3?.006+.02*Jt()*Jt():.004+.009*Jt(),1)}},sea(S,M,g){let y=S.s,C=y.hit;m^=1;let R=0;for(let P=14;P<=192;P++)for(let L=1+(P+m&1);L<=144;L+=2){let D=P*146+L,F=C[D];if(F<.1||Jt()>F*M*26)continue;let U=-4.5+(L-.5)*.0625,q=-8+(P-.5)*.0625;if(R++>26)return;this.strike(U,y.e[D],q,y.u[D],y.v[D],Math.min(1.25,.35+F*.9))}},update(S,M){let g=0,y=S.s,C=p.array,R=_.array;for(let P=0;P<n;P++){if(r[P]<=0||(r[P]-=M,r[P]<=0))continue;let L=P*3,D=h[P];if(D===Ra||D===ql)a[L+1]-=9.2*M*(D===Ra?.72:.9);else{let k=Math.exp(-M*1.6);a[L]*=k,a[L+2]*=k,a[L+1]=a[L+1]*k-(D===Oh?.25:.1)*M}if(s[L]+=a[L]*M,s[L+1]+=a[L+1]*M,s[L+2]+=a[L+2]*M,D===Ra||D===ql){let k=S.at(s[L],s[L+2]);if(a[L+1]<0&&s[L+1]<y.b[k]+y.h[k]){r[P]=0;continue}}let F=r[P]/l[P],U=g++*4,q=D===Oh||D===Dd;C[U]=s[L],C[U+1]=s[L+1],C[U+2]=s[L+2],C[U+3]=q?o[P]*(1+1.9*(1-F)):o[P],R[U]=c[P]*(q?Math.min(1,(1-F)*7)*F:Math.min(1,F*4)),R[U+1]=Math.hypot(a[L],a[L+2])*Math.sign(a[L]||1),R[U+2]=a[L+1],R[U+3]=D+d[P]*.999}return x.instanceCount=g,p.needsUpdate=_.needsUpdate=!0,g}}}var en=Math.random,Ud=()=>{let i=new Qe(2,2),t=new xn;return t.index=i.index,t.setAttribute("position",i.attributes.position),t},Od={transparent:!0,depthWrite:!1,toneMapped:!1,blending:an,blendSrc:Fe,blendDst:Fe,blendSrcAlpha:Vn,blendDstAlpha:Fe};function zd(i,t,e=1500){let s=Ud(),a=new Float32Array(600);for(let w=0;w<150;w++)a.set([en(),en(),en(),w/150],w*4);s.setAttribute("a",new sn(a,4)),s.instanceCount=150;let r=new se(s,new xe({uniforms:{...At},...Od,vertexShader:`${Me} attribute vec4 a; varying vec2 u; varying vec3 k; void main(){ u=position.xy; float w=a.w, t=time*(.05+.07*a.y); bool sea=w>.62; vec3 p; if(sea) p=vec3(-5.5+11.*fract(a.x+t*.12),.03+tide+.05*sin(time*.7+a.z*40.)+.55*a.z*a.z,-6.6+5.2*a.y); else p=vec3(-4.6+9.2*fract(a.x+.05*sin(t*3.+a.y*9.)),.18+1.9*a.z*a.z+.12*sin(time*.6+a.x*30.),-1.8+7.6*fract(a.y+.03*sin(t*4.+a.x*7.)));
			p.x+=.30*sin(time*.31+a.y*50.)+.10*sin(time*.9+a.z*20.); p.z+=.30*cos(time*.27+a.x*50.); float bl=.5+.5*sin(time*(1.1+1.6*a.y)+a.x*60.); bl*=bl; float day=(1.-night)*(.35+.65*eve); vec3 v=normalize(p-eye); float sc=pow(max(dot(v,sunDir),0.),3.); k=sea?vec3(.10,.62,1.)*night*1.7*bl+sunC*.02*day*bl:vec3(1.,.72,.20)*(night+.45*warm)*2.1*bl*step(w,.40)+(sunC*.055*(.35+2.2*sc)+vec3(1.,.75,.45)*eve*.05)*day; float R=(sea?.016:.018)*(.6+.8*a.x)*(1.+1.2*max(night,warm*.7)); vec4 q=viewMatrix*vec4(p,1.); R=max(R,-q.z*.0016); q.xy+=position.xy*R*2.4; gl_Position=dot(k,k)>.0001?projectionMatrix*q:vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; varying vec2 u; varying vec3 k; void main(){ float r=length(u); gl_FragColor=vec4(k*(smoothstep(.38,.0,r)*1.2+.30*pow(max(0.,1.-r),2.5)),1.); }"}));r.frustumCulled=!1,r.renderOrder=22,i.add(r);let l=Ud(),o=()=>{let w=new sn(new Float32Array(e*4),4).setUsage(ii);return w.array.fill(-99),w},c=o(),h=o(),d=o();l.setAttribute("a",c),l.setAttribute("b",h),l.setAttribute("c",d),l.instanceCount=e;let u=0,m=!1,v=[],x=[],f=new se(l,new xe({uniforms:{...At},...Od,vertexShader:`${Me} attribute vec4 a,b,c; varying vec2 u; varying vec3 k; varying float st; void main(){ u=position.xy; float t=time-a.w, L=abs(b.w), f=t/L; if(f<0.||f>1.){ gl_Position=vec4(2.,2.,2.,1.); return; } bool big=b.w<0.; float dr=big?1.9:3.2, gr=big?.55:.12; vec3 p=a.xyz+b.xyz*(1.-exp(-dr*t))/dr-vec3(0.,gr*t*t*.5,0.); float fl=.55+.45*sin(t*31.+a.x*99.); float e=big?(1.-f)*(1.-f)*mix(1.,fl,smoothstep(.35,.8,f)):sin(min(1.,f*1.02)*3.1416)*mix(.7,1.,fl); k=c.rgb*e; if(big) k+=vec3(1.)*exp(-t*7.)*2.; st=big?0.:1.; vec4 q=viewMatrix*vec4(p,1.); float R=max(c.w*(big?1.:.55+.45*e),-q.z*.0016); vec2 o=position.xy; if(!big){ float w_=a.x*7.+t*1.2, cs=cos(w_), sn=sin(w_); o=mat2(cs,sn,-sn,cs)*o; } else { vec2 ve=(viewMatrix*vec4(b.xyz*exp(-dr*t)-vec3(0.,gr*t,0.),0.)).xy; float l=length(ve); if(l>.02){ ve/=l; l=min(l*2.6,3.6); o=vec2(-ve.y,ve.x)*position.x+ve*(position.y*(1.+l)-l*.85); } } q.xy+=o*R*2.6; gl_Position=projectionMatrix*q; }`,fragmentShader:"precision highp float; varying vec2 u; varying vec3 k; varying float st; void main(){ float r=length(u); vec2 q=abs(u); float s=max(0.,1.-r)*(.012/(q.x*q.y+.012))*st; gl_FragColor=vec4(k*(smoothstep(.34,.0,r)*1.3+.28*pow(max(0.,1.-r),2.5)+s*.8),1.); }"}));f.frustumCulled=!1,f.renderOrder=23,i.add(f);let p=(w,b,S,M,g,y,C,R,P,L,D,F)=>{let U=u*4;u=(u+1)%e,c.array.set([w,b,S,F],U),h.array.set([M,g,y,C],U),d.array.set([R,P,L,D],U),m=!0},_={spark(w,b,S,M,g,y,C=.028,R=.5,P=.9){let L=At.time.value;for(let D=0;D<M;D++){let F=en()*6.283,U=g*Math.sqrt(en()),q=.25+.5*en();p(w+Math.sin(F)*U,b+.1*en(),S+Math.cos(F)*U,Math.sin(F)*q,R*(.4+en()),Math.cos(F)*q,P*(.6+.8*en()),y[0],y[1],y[2],C*(.6+.8*en()),L+.12*en())}},glint(w,b,S,M=[2.2,1.8,1],g=.05){p(w,b,S,0,.05,0,.9,M[0],M[1],M[2],g,At.time.value)},rocket(w,b,S,M=0,g=1){let y=[[3.2,.9,.35],[.5,1.6,3.4],[3.2,.5,1.7],[.6,3,1.2],[3,2.1,.6],[1.9,.9,3.4]],C=y[en()*y.length|0];x.push({x:w,y:b,z:S,t:At.time.value+M,k:g,c:C,d:y[en()*y.length|0],up:.9,at:b+2.6*g})},update(w){let b=At.time.value;for(let S=x.length;S--;){let M=x[S],g=b-M.t;if(g<0)continue;if(g<M.up){let R=g/M.up,P=M.y+(1-(1-R)*(1-R))*2.6*M.k;w>0&&p(M.x+(en()-.5)*.03,P,M.z,0,-.4,0,.45,2.2,1.3,.5,.02,b),M.at=P;continue}let y=95,C=en()<.5;for(let R=0;R<y;R++){let P=en()*2-1,L=en()*6.283,D=Math.sqrt(1-P*P),F=(C&&R%3===0?1.1:2.3)*M.k*(.86+.2*en()),U=C&&R%3===0?M.d:M.c;p(M.x,M.at,M.z,D*Math.cos(L)*F,P*F,D*Math.sin(L)*F,-(1.5+.8*en()),U[0],U[1],U[2],.032*M.k,b)}v.push({x:M.x,z:M.z,y:M.at,c:M.c,t:b}),_.bang?.(M),x.splice(S,1)}for(let S=v.length;S--;){let M=v[S],g=(b-M.t)/1.1;if(g>1){v.splice(S,1);continue}let y=(1-g)*(1-g)*.62;t.light(M.x,M.z,1.9,M.c[0]*y,M.c[1]*y,M.c[2]*y)}m&&(c.needsUpdate=h.needsUpdate=d.needsUpdate=!0,m=!1)},clear(){c.array.fill(-99),x.length=v.length=0,m=!0}};return _}var Bd={transparent:!0,depthWrite:!1,toneMapped:!1,blending:an,blendSrc:Fe,blendDst:ti,blendSrcAlpha:Vn,blendDstAlpha:Fe},E_=.262,T_=.1;function zh(i,t=0){let e=[],n=0,s=T_;for(let a=0;a+1<i.length;a++){let[r,l]=i[a],[o,c]=i[a+1],h=Math.hypot(o-r,c-l);if(h<1e-5)continue;let d=(o-r)/h,u=(c-l)/h;for(;s<=n+h;){let m=s-n;s>t&&e.push([r+d*m,l+u*m,d,u,s]),s+=E_}n+=h}return e}var Bh=i=>{let t=0;for(let e=0;e+1<i.length;e++)t+=Math.hypot(i[e+1][0]-i[e][0],i[e+1][1]-i[e][1]);return t};function kd(i,t,e=480,n=90){let s=new Qe(2,2),a=new xn;a.index=s.index,a.setAttribute("position",s.attributes.position);let r=p=>new sn(new Float32Array(p*4),4).setUsage(ii),l=r(e),o=r(e),c=r(e);a.setAttribute("a",l),a.setAttribute("b",o),a.setAttribute("c",c),a.instanceCount=0;let h=new se(a,new xe({uniforms:{...At},...Bd,side:rn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`${Me} ${xs} uniform sampler2D fW; attribute vec4 a,b,c; varying vec2 u; varying vec4 k; varying float w; void main(){ vec2 d=a.zw-a.xy; float L=max(length(d),1e-4); d/=L; w=b.z; float e=position.x*(L*.5+.004)+L*.5; vec2 p=a.xy+d*e+vec2(-d.y,d.x)*position.y*w*1.9; u=vec2(b.x+e,position.y*1.9); k=vec4(c.rgb,b.w); vec4 F=textureLod(fF,fuv(p),0.); float y=max(F.r,F.a)+max(textureLod(fW,fuv(p),0.).x,0.)+.035; gl_Position=projectionMatrix*viewMatrix*vec4(p.x,y,p.y,1.); }`,fragmentShader:"precision highp float; uniform float time; varying vec2 u; varying vec4 k; varying float w; void main(){ float q=fract(u.x*5.2-time*1.1)-.5, r=length(vec2(max(abs(q)/5.2-.055,0.),u.y*w))/w, a=smoothstep(1.,.62,r), h=exp(-r*r*.9)*.34; float s=(a+h*(1.-a))*k.a; gl_FragColor=vec4(k.rgb*(a*3.1+h*1.2)*k.a,s*.95); }".replace("uniform float time;","uniform float time;")}));h.frustumCulled=!1,h.renderOrder=14,i.add(h);let d=new xn;d.index=t.index;for(let p of["position","nor"])d.setAttribute(p,t.attributes[p]);let u=r(n),m=r(n);d.setAttribute("a",u),d.setAttribute("c",m),d.instanceCount=0;let v=new se(d,new xe({uniforms:{...At,sc:{value:t.userData.s}},...Bd,vertexShader:`${Me} attribute vec4 nor,a,c; uniform float sc; varying vec3 P,N; varying vec4 k; void main(){ float s=sin(a.w), o=cos(a.w); vec3 q=position*sc, n=nor.xyz; q=vec3(q.x*o+q.z*s,q.y,-q.x*s+q.z*o); N=vec3(n.x*o+n.z*s,n.y,-n.x*s+n.z*o); P=q+a.xyz; k=c; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Me} varying vec3 P,N; varying vec4 k; void main(){ vec3 v=normalize(P-eye); float f=pow(1.-abs(dot(normalize(N),v)),1.6), y=.5+.5*sin(P.y*46.-time*5.); float a=(.27+.50*f+.12*y*y)*k.a; gl_FragColor=vec4(k.rgb*(1.25+1.1*f+.45*y*y)*a*(1.+.7*(1.-night)),a); }`}));v.frustumCulled=!1,v.renderOrder=13,i.add(v);let x=0,f=0;return{begin(){x=f=0},path(p,_,w=1,b=.02,S=0){let M=0;for(let g=0;g+1<p.length&&x<e;g++){let[y,C]=p[g],[R,P]=p[g+1],L=Math.hypot(R-y,P-C);if(L<1e-4)continue;let D=M;if(M+=L,M<=S)continue;if(D<S){let U=(S-D)/L;y+=(R-y)*U,C+=(P-C)*U,D=S}let F=x++*4;l.array.set([y,C,R,P],F),o.array.set([D,M,b,w],F),c.array.set([_[0],_[1],_[2],0],F)}},block(p,_,w,b,S,M,g){if(f>=n)return;let y=f++*4;u.array.set([p,_,w,Math.atan2(-S,b)],y),m.array.set([M[0],M[1],M[2],g],y)},end(){a.instanceCount=x,d.instanceCount=f,h.visible=x>0,v.visible=f>0,x&&(l.needsUpdate=o.needsUpdate=c.needsUpdate=!0),f&&(u.needsUpdate=m.needsUpdate=!0)}}}async function Hd(i,t,e){let n=new Il({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:e});n.toneMapping=ei,n.info.autoReset=!1,n.outputColorSpace=Is;let[s,a,r,l,o,c,h,d,u]=await Promise.all([Nd(t+"puff.webp"),md(t+"sea.wasm"+ps),wa(t+"sandn.webp",!1,4),wa(t+"sandc.webp",!0,4),wa(t+"foam.webp"),wa(t+"rip.webp"),kl(t+"castle.bin",["keep","tower","wall","gate"]),kl(t+"props.bin",["stone0","stone1","scallop","snail","star","crab","shovel","bucket","fence","gull"]),kl(t+"pals.bin",["block","tetra","coral","sponge","duck","penguin","whale","turtle","squid","pit","clam","pearl","lamp","palm","grass","ice"])]),m={sandn:r,sandc:l,foam:o,rip:c,rub:vd(),noi:_d()},v=new Bn,x=new wn(50,1,.15,6e3),f=new Bl(n,m),p=Cd(v,f,m,h),_=Ld(v,f,m,d,h,u),w=Md(v,m),b=bd(v),S=Fd(v,s),M=zd(v,f),g=kd(v,u.block),y=new Wl(n),C=new fe,R=new G,P=[0,0,0],L=0,D=0;return{renderer:n,scene:v,cam:x,sea:a,maps:f,spray:S,castle:p,things:_,ground:w,lens:y,flash:P,glow:M,lines:g,get clock(){return L},size(F,U){y.size(F,U)},fresh(F){p.fresh(),_.plant(F),S.clear(),M.clear(),f.row=-1,P.fill(0)},draw(F,U,q={}){L+=U,At.time.value=L,gd(q.day??0),At.tide.value=F.tide;let k=x.position;At.eye.value.copy(k),x.updateMatrixWorld(),p.pose(F,U),_.pose(F,U,q.hands??[],L,q.carry),U>0&&S.sea(F,U,k),S.update(F,U),M.update(U),f.load(F),f.update(),C.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).invert(),b.material.uniforms.inv.value.copy(C),R.copy(At.sunDir.value).multiplyScalar(3e3).add(k).project(x);let st=At.sunC.value,$=R.z<1&&Math.abs(R.x)<1.25&&Math.abs(R.y)<1.25?Pe(st.x/4,0,1):0;D+=($-D)*Math.min(1,U*9+(U===0?1:0));for(let rt=0;rt<3;rt++)P[rt]*=Math.exp(-U*7);n.info.reset(),y.draw(v,x,{blur:q.blur??0,flash:P,sun:R.set(R.x*.5+.5,R.y*.5+.5,D),seed:(L*60|0)%97,ex:(q.ex??1)*(.3+.05*At.eve.value+.17*At.night.value),eve:At.eve.value,dull:q.dull??0,focus:q.focus??null})}}}var Tr=[];for(let i=0;i<=34;i++){let t=i/34*2-1,e=Math.abs(t),n=t<-.62?-1.8:t>.62?1.8:t/.62*1.8,s=e>.62?Nt-1.52+(e-.62)/.38*2.1:Nt-1.66+(n/1.8)**4*.14;Tr.push({x:ne+n,z:s})}var A_=[["pearl",1.35,2.75],["clam",.75,.42],["coral",-.6,-1.5],["turtle",-1.35,.5],["tetra",.7,-.75],["penguin",.05,-.28],["pit",.1,-1],["clam",-.8,.42],["sponge",1.3,.35],["gull"],["whale",.3,-3],["coral",.9,-1.6],["pearl",-1.35,2.75],["squid",1.15,-.62],["duck",-.55,-.45],["lamp",0,.36],["sponge",-1.3,.9],["tetra",-.9,-.8],["pit",-1.3,-.85],["clam",1.45,.95],["stone",1.2,-.45],["lamp",-1.45,-.2],["squid",-1.2,-.62],["turtle",1.35,1.6],["gull"],["fence",-1,-.5],["tower",1.72,-.2],["tower",-1.72,-.2],["clam",-1.45,.95]];function Ar(i,t,e,n){let s=t.ai??={t:0};if(i.t<s.t||i.done)return null;s.t=i.t+(.35+.5*n())*(1.7-e);let a=i.s,r=(_,w)=>({x:Math.round(_*100),z:Math.round(w*100)}),l=_=>{let w=qn(_.x,_.z);return Math.max(a.b[w],a.b[w+146],a.b[w-146],a.b[w+1],a.b[w-1])-a.b0[w]},o=i.crabs.filter(_=>_.st<3&&_.z>-2.4);if(o.length&&n()<.15+.5*e){let _=o[Math.floor(n()*o.length)];return[{k:"h",p:t.id,...r(_.x,_.z)}]}if(i.shells.length&&n()<.2+.4*e){let _=i.shells[Math.floor(n()*i.shells.length)];return[{k:"h",p:t.id,...r(_.x,_.z)}]}if(i.hp<.72&&t.shells>=5&&n()<.5)return[{k:"i",p:t.id,i:ks.mend,x:0,z:0,a:0}];if(n()<.3+.5*e){let _={};for(let[w,b,S]of A_){let M=ks[w],g=_[w]=(_[w]??0)+1;if(!(i.items.filter(y=>y.k===w&&!y.gone).length>=g)){if(t.shells<De[M].c)break;if(b===void 0)return[{k:"i",p:t.id,i:M,x:0,z:0,a:0}];for(let y=0;y<5;y++){let C=b+(n()-.5)*.16*y,R=S+(n()-.5)*.16*y;if(i.free(M,C,R))return[{k:"i",p:t.id,i:M,...r(C,R),a:0}]}}}}if(t.shells>15&&n()<.1+.25*e){let _=i.items.filter(w=>De[w.i].up&&!w.gone&&w.lv<3&&_a(w)<=t.shells);if(_.length){let w=_[Math.floor(n()*_.length)];return[{k:"i",p:t.id,i:w.i,...r(w.x,w.z),a:0}]}}if(t.jobs.length>0||t.cur)return null;let c=(_,w)=>w.map((b,S)=>({k:"l",p:t.id,t:_,f:S===0?0:S===w.length-1?2:1,...r(b.x+(n()-.5)*.08*(1.3-e),b.z+(n()-.5)*.08*(1.3-e))})),h=i.W[Math.min(i.W.length-1,i.wave+1)],d=.22+.62*(h?.H??.2),u=i.p.filter(_=>_.on).length,m=9,v=0;for(let _=0;_+7<Tr.length;_++){let w=0;for(let b=0;b<8;b++)w+=l(Tr[_+b])/8;w+=Math.abs(_+3.5-17)*.004+(u>1?.1*Math.abs((_+3.5)/34-(t.id+.5)/u):0)+.02*Math.hypot(Tr[_+3].x-t.x,Tr[_+3].z-t.z),w<m&&(m=w,v=_)}let x=Tr.slice(v,v+8);n()<.5&&x.reverse();let f=i.parts.filter(_=>_.hp>0&&_.hp<.7).sort((_,w)=>_.hp/_.w-w.hp/w.w)[0];if(f&&n()<.25){let _=ne+f.x,w=Nt+f.z-(f.r??.1)-.02;return c(0,[{x:_-.12,z:w},{x:_+.12,z:w}])}if(m<d)return c(0,x);let p=i.gems.filter(_=>_.dug<.012);if(p.length&&n()<.5*e){let _=p[Math.floor(n()*p.length)];return c(1,[{x:_.x,z:_.z},{x:_.x+.1,z:_.z}])}return c(n()<.5?2:0,x)}var me=i=>document.querySelector(i),R_=i=>String(i).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),ji={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem(i,t)}catch{}}};function Vd(i){let t={net:null,info:null,at:"off"},e=me("#how"),n=e.textContent,s=!1,a=null,r=t.note=p=>{me("#mpe").textContent=p},l=t.show=p=>{t.at=p,me("#solo").hidden=p!=="off",me("#mp").hidden=p==="off",me("#mpin").hidden=p!=="in",me("#mprm").hidden=p!=="room",e.textContent=p==="off"?n:i.how,r(""),p==="room"?(c(),o()):(a?.release?.().catch(()=>{}),a=null)};async function o(){try{a??=await navigator.wakeLock?.request("screen"),a?.addEventListener("release",()=>{a=null})}catch{}}document.addEventListener("visibilitychange",()=>{!document.hidden&&t.net&&o()});function c(){let p=t.info;if(!p)return;let _=!!t.net?.host;me("#rcode").textContent=p.code,me("#seats").innerHTML=Array.from({length:8},(S,M)=>{let g=p.players[M],y=!g&&p.bots&&M<Math.max(p.players.length+3,0);return`<li class="${g?"":"off"}"><i style="background:${g||y?i.color(M):"transparent"}"></i>${g?R_(g.name):y?"\uCEF4\uD4E8\uD130":"\uBE48\uC790\uB9AC"}<em>${M===p.you?"\uB098":M===0?"\uBC29\uC7A5":""}</em></li>`}).join(""),me("#botl").hidden=!_,me("#bots").checked=p.bots;let w=me("#mgo"),b=!p.bots&&p.players.length<2;w.disabled=!_||b,w.textContent=_?b?"\uCE5C\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911":"\uAC8C\uC784 \uC2DC\uC791":p.busy?"\uACBD\uAE30 \uC911 \xB7 \uB2E4\uC74C \uD310\uC5D0 \uAC19\uC774 \uD574\uC694":"\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uCD9C\uBC1C\uD574\uC694"}let h={...i.on,room(p){t.info=p,c(),i.on.room?.(p)},joined(p){r(""),i.on.joined?.(p)},lost(p){t.net=null,i.on.lost(p)||(l("in"),r(p))}};async function d(p,_,w){if(s)return;s=!0;let b=w.textContent;w.textContent=_,r("");let S=me("#nick").value.trim();ji.set("mp-name",S);try{let M=await import(i.net);t.net=await p(M,{name:S}),i.racing()||l("room"),t.net.host&&t.net.setBots(!1)}catch(M){r(M.message||"\uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uD574\uC8FC\uC138\uC694.")}s=!1,w.textContent=b}let u=p=>(String(p??"").match(/\d+/)??[""])[0],m=p=>{let _=i.others.find(w=>w.digits===p.length);return _?(ji.set("mp-name",me("#nick").value.trim()||(ji.get("mp-name")??"")),location.href=`${_.page}?room=${p}&in=1`,!0):!1};me("#nick").value=ji.get("mp-name")??"",me("#mpo").onclick=()=>{t.net||l("in")},me("#mpx").onclick=()=>l("off"),me("#mk").onclick=()=>d((p,_)=>p.host(i.game,_,h),"\uBC29\uC744 \uB9CC\uB4DC\uB294 \uC911\u2026",me("#mk")),me("#jn").onclick=()=>{let p=u(me("#code").value);if(p.length!==i.game.digits){m(p)||r(`\uBC29 \uBC88\uD638 ${i.game.digits}\uC790\uB9AC\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694.`);return}d((_,w)=>_.join(i.game,p,w,h),"\uC5F0\uACB0 \uC911\u2026",me("#jn"))},me("#code").onkeydown=p=>{p.key==="Enter"&&me("#jn").click()};let v=t.quit=()=>{t.net?.close(),t.net=null,t.info=null,l("in"),me("#mk").hidden=!1};me("#lv").onclick=v,me("#mgo").onclick=()=>{t.net?.host&&i.start(t.net,t.info)},me("#bots").onchange=p=>t.net?.host&&t.net.setBots(p.target.checked),me("#inv").onclick=async()=>{let p=`${location.origin}${location.pathname}?room=${t.info.code}`,_={title:i.title,text:`\uAC19\uC774 \uD574\uC694! \uBC29 \uBC88\uD638 ${t.info.code}`,url:p};try{navigator.share?await navigator.share(_):(await navigator.clipboard.writeText(`${_.text}
${p}`),r("\uCD08\uB300 \uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694. \uCE5C\uAD6C\uC5D0\uAC8C \uBD99\uC5EC\uB123\uC5B4 \uBCF4\uB0B4\uC138\uC694."))}catch(w){w.name!=="AbortError"&&r(`\uB9C1\uD06C: ${p}`)}};let x=new URLSearchParams(location.search),f=u(x.get("room"));return l("off"),f&&!m(f)&&(l("in"),me("#code").value=f,me("#mk").hidden=!0,x.has("in")&&setTimeout(()=>me("#jn").click(),0)),addEventListener("pagehide",()=>t.net?.close()),t}var C_="./net.js?v=1",P_=33,I_=270,kh=["\uAF2C\uB9C8\uAC8C","\uAC08\uB9E4\uAE30","\uB3CC\uACE0\uB798","\uC18C\uB77C","\uBD88\uAC00\uC0AC\uB9AC","\uD3AD\uADC4","\uAC70\uBD81\uC774"],qd=["l","h","i","c","gone"],Gd=i=>i.p|qd.indexOf(i.k)<<3|(i.t??0)<<6|(i.f??0)<<8|(i.i??0)<<10|((i.a??0)&15)<<15,Wd=(i,t,e,n)=>({n:i,k:qd[t>>3&7],p:t&7,t:t>>6&3,f:t>>8&3,i:t>>10&31,a:t>>15&15,x:e,z:n});function Xd(i){let t={on:!1,me:-1,names:[],id:0,at:0,off:0,bots:new Set,stat:{orders:0,got:0,gaps:0,whole:0,wait:0,lag:0}},e=ya(Math.random()*1e9|0),n=[],s=0,a=0,r=0,l=0,o=0,c=[],h=new Map,d=0,u=6,m=0,v=0,x=0,f=t.room=Vd({net:C_,game:{id:"plankssd-r1-",digits:2,v:2},others:[{digits:5,page:"./plinko-3d.html"},{digits:4,page:"./downhill.html"},{digits:6,page:"./rally.html"},{digits:3,page:"./worm.html"}],title:"\uBAA8\uB798\uC131 \uC9C0\uD0A4\uAE30",color:i.color,racing:()=>t.on,start:(y,C)=>M(y,C),how:"\uCE5C\uAD6C\uB4E4\uACFC \uAC19\uC740 \uBAA8\uB798\uC131\uC744 \uC9C0\uCF1C\uC694. \uB204\uAC00 \uBCBD\uC744 \uC313\uC73C\uBA74 \uBAA8\uB450\uC5D0\uAC8C \uB611\uAC19\uC774 \uBCF4\uC774\uACE0, \uC0AC\uB78C\uC774 \uB9CE\uC744\uC218\uB85D \uD30C\uB3C4\uB3C4 \uC138\uC838\uC694.",on:{start:S,joined(y){t.on&&i.say(`${y} \uB4E4\uC5B4\uC654\uC5B4\uC694`)},places(y,C,R){!t.on||C!==t.id||(f.net?.host?document.hidden&&t.pump():f.net&&y.length>=2&&b(y[0],y[1],y,2))},word(y,C,R){if(!t.on||C!==t.id||!y||typeof y!="object")return;let P=i.game();f.net&&(f.net.host?y.k==="o"?(w(R,y.s,y.d),document.hidden&&t.pump()):y.k==="sum"&&(t.stat.heard=(t.stat.heard??0)+1)&&h.has(y.n)&&h.get(y.n)!==y.v&&(t.stat.whole++,f.net.word(t.id,{k:"whole",to:R,s:P.save(),i:n.length-P.q.length})):y.k==="r"&&Array.isArray(y.d)?b(y.a,y.u,y.d,0):y.k==="whole"&&y.to===t.me&&(t.stat.whole++,P.load(y.s),P.q.length=0,l=y.i,h.clear()))},left(y,C){t.on&&(t.bots.add(C),i.say(`${y} \uB098\uAC14\uC5B4\uC694
\uCEF4\uD4E8\uD130\uAC00 \uC774\uC5B4\uC11C \uB3C4\uC640\uC694`))},lobby(){g()},lost(y){if(!t.on)return!1;let C=i.game();C.upTo=1/0;for(let R of C.p)R.on&&R.id!==t.me&&t.bots.add(R.id);return i.say(t.over()?y:`\uC5F0\uACB0\uC774 \uB04A\uACA8 \uB0A8\uC740 \uC2DC\uAC04\uC740
\uCEF4\uD4E8\uD130\uC640 \uD568\uAED8 \uC9C0\uCF1C\uC694`),!0}}});Object.defineProperty(t,"net",{get:()=>f.net});let p=()=>!f.net||f.net.host,_=y=>{let C=i.game();y.n=C.n,C.q.push(y),n.push([y.n,Gd(y),y.x??0,y.z??0]),t.stat.orders++},w=(y,C,R)=>{if(!(!(C>(c[y]??-1))||!Array.isArray(R)||R.length>135)){c[y]=C;for(let P=0;P+2<R.length;P+=3){if(!Number.isFinite(R[P]+R[P+1]+R[P+2]))return;let L=Wd(0,R[P],Math.round(R[P+1]),Math.round(R[P+2]));if(L.p!==y||!L.k||L.k==="gone")return;_(L)}}},b=(y,C,R,P)=>{let L=i.game(),D=(R.length-P)/4;if(t.stat.got++,y>l){t.stat.gaps++;return}for(let U=l-y;U<D;U++){let q=P+U*4;L.q.push(Wd(R[q],R[q+1],R[q+2],R[q+3])),l++}C>L.upTo&&(L.upTo=C);let F=C-d;Math.abs(F)>60?d=C:d+=F*.1,u=Math.max(u*.996,Math.min(60,d-C))};t.order=y=>{let C=[].concat(y);if(!t.on||!f.net){let R=i.game();for(let P of C)R.act(P)}else f.net.host?C.forEach(_):f.net.word(t.id,{k:"o",s:++o,d:C.flatMap(R=>[Gd(R),R.x??0,R.z??0])})},t.time=y=>(f.net&&(t.off=f.net.host?0:f.net.off),((y??performance.now())+t.off-t.at)/1e3);function S(y){t.on=!0,t.me=y.me,t.names=y.names.map(String),t.id=y.id,t.at=y.at,t.level=y.level,n=[],s=l=o=0,c=[],h=new Map,d=0,u=6,v=0,m=performance.now(),t.bots=new Set(y.names.map((C,R)=>R).filter(C=>C>=y.humans)),f.show("room"),i.enter({seed:y.seed,humans:y.humans,bots:y.names.length-y.humans,me:y.me,level:y.level}),p()||(i.game().upTo=0)}function M(y=f.net,C=f.info){let R=C.players,P=C.bots?Math.max(R.length,Math.min(8,R.length+3)):R.length,L={},D=Array.from({length:P},(U,q)=>{let k=R[q]?.name;return k?(L[k]=(L[k]??0)+1,L[k]>1?k.slice(0,5)+L[k]:k):kh[(q-1)%7]}),F={id:1+Math.floor(Math.random()*1e6),seed:Math.floor(Math.random()*1e9),names:D,humans:R.length,level:i.level(),at:y.now()+3600};y.start(F),S({...F,me:0})}t.steps=y=>{let C=i.game(),R=Math.min(1.5,Math.max(0,(y-m)/1e3));m=y;let P=t.time(y);if(p()){if(f.net===null&&t.on){d+=R*90;let U=Math.min(24,Math.floor(d-C.n));return d-C.n>24&&(d=C.n+24),Math.max(0,U)}if(P<0)return d=0,0;d+=R*90;let F=Math.floor(d-C.n);return F>90?(d=C.n+90,90):Math.max(0,F)}if(C.upTo<=0)return 0;d+=R*90;let L=Math.min(C.upTo,Math.floor(d-u-2)),D=Math.max(0,L-C.n);return t.stat.wait=C.upTo-C.n,t.stat.lag=d-C.n,Math.min(D,30+(D>200?60:0))},t.stepped=()=>{let y=i.game();if(y.n%I_)return;let C=y.sum();h.set(y.n,C),h.size>8&&h.delete(h.keys().next().value),f.net&&!f.net.host&&y.n>v&&(v=y.n,f.net.word(t.id,{k:"sum",n:y.n,v:C}))},t.help=()=>{if(!t.on||!p())return;let y=i.game();if(!y.done)for(let C of t.bots){let R=y.p[C];if(!R?.on)continue;let P=Ar(y,R,.45,e);if(P)for(let L of P)f.net?_(L):y.act(L)}},t.pump=()=>{let y=performance.now(),C=f.net,R=i.game();if(!(!t.on||!C)&&(document.hidden&&i.run?.(),!!C.host)){if(y-r>=P_-4){r=y;let P=n.length;for(;P>0&&n[P-1][0]>R.n-42&&n.length-P<120;)P--;let L=new Float32Array(2+(n.length-P)*4);L[0]=P,L[1]=R.n;for(let D=P,F=2;D<n.length;D++)for(let U of n[D])L[F++]=U;C.cast(t.id,()=>L)}y-a>220&&(a=y,C.word(t.id,{k:"r",a:s,u:R.n,d:n.slice(s).flat()}),s=n.length)}},t.over=()=>i.game().done;function g(){t.on=!1,t.me=-1,i.exit(),f.show(f.net?"room":"in")}return t.back=()=>{let y=f.net?.host;if(!t.over()&&f.net&&performance.now()-x>2500){x=performance.now(),i.say(y?`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74
\uBAA8\uB450 \uBC29\uC73C\uB85C \uB3CC\uC544\uAC00\uC694`:`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74
\uBC29\uC5D0\uC11C \uB098\uAC00\uC694`,2.4);return}y?(f.net.lobby(),g()):t.over()&&f.net?g():(g(),f.quit())},t.home=()=>{f.net?.host&&f.net.lobby(),g()},t.again=()=>{f.net?.host?M():f.net||g()},t.words=y=>{let C=f.net?.host;return f.net?C?["\uBC29\uC73C\uB85C",y?"\uB2E4\uC74C \uB2E8\uACC4":"\uB2E4\uC2DC \uD558\uAE30",!0]:["\uBC29\uC73C\uB85C","\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uACC4\uC18D",!1]:["\uCC98\uC74C\uC73C\uB85C","\uCE5C\uAD6C \uBC29 \uCC3E\uAE30",!0]},t}function Yd(i,t,e){let n=document.createElement("canvas"),s=512,a=64;n.width=s,n.height=a*8;let r=n.getContext("2d");r.textAlign="center",r.textBaseline="middle";let l=new Kr(n),o=new Qe(1,1),c=new xn;l.anisotropy=4,c.index=o.index,c.setAttribute("position",o.attributes.position),c.setAttribute("uv",o.attributes.uv);let h=new sn(new Float32Array(32),4),d=new sn(new Float32Array(32),4);for(let v=0;v<8;v++){let x=new le(t[v]);d.setXYZW(v,x.r,x.g,x.b,2)}c.setAttribute("p",h),c.setAttribute("c",d),c.instanceCount=8;let u=v=>{r.clearRect(0,0,s,a*8),r.fillStyle="#fff",r.font='800 37px system-ui,"Noto Sans KR",Arial,sans-serif';for(let x=0;x<8;x++){let f=String(v[x]??"");r.fillText(f,s/2,x*a+33),d.setW(x,Math.min(7.6,Math.max(1.7,r.measureText(f).width/a+.7)))}d.needsUpdate=l.needsUpdate=!0};u(e);let m=new se(c,new xe({uniforms:{map:{value:l},k:{value:.03}},transparent:!0,depthWrite:!1,toneMapped:!1,blendSrcAlpha:Vn,blendDstAlpha:ti,blending:an,vertexShader:"attribute vec4 p,c; uniform float k; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ w=c.w; q=(uv-.5)*vec2(w,1.); u=vec2(.5+q.x/8.,1.-(float(gl_InstanceID)+.5-q.y)/8.); col=c.rgb; float h=step(5.,p.w); a=p.w-h*10.; vec4 m=viewMatrix*vec4(p.xyz,1.); m.xy+=position.xy*vec2(w,1.)*max(.34,-m.z*k)*(1.+.25*h); gl_Position=a>.01?projectionMatrix*m:vec4(2.,2.,2.,1.); }",fragmentShader:"uniform sampler2D map; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ vec2 d=abs(q)-vec2(w*.5-.44,0.); float r=length(max(d,0.))-.36, f=smoothstep(.03,0.,r), b=smoothstep(.03,0.,abs(r+.02)-.022), t=texture2D(map,u).a; gl_FragColor=vec4(mix(col*.45,vec3(.9),max(b*.8,t)),f*a*.90); }"}));return m.frustumCulled=!1,m.renderOrder=30,i.add(m),{mesh:m,names:u,set(v,x,f,p,_,w){h.setXYZW(v,x,f,p,_>.01&&w?_+10:_)},end(v){h.needsUpdate=!0,m.material.uniforms.k.value=v}}}function $d(){let i=null,t,e={},n=!0,s=0,a=0,r=0,l=(x,f)=>{let p=i.createBuffer(1,i.sampleRate*x,i.sampleRate);return f(p.getChannelData(0)),p},o=(x,f,p,_,w=0)=>{let b=i.createBufferSource();b.buffer=x,b.loop=!0;let S=i.createBiquadFilter();S.type=f,S.frequency.value=p,S.Q.value=_;let M=i.createGain(),g=i.createStereoPanner?.();return M.gain.value=0,b.connect(S).connect(M),g?(g.pan.value=w,M.connect(g).connect(t)):M.connect(t),b.start(0,Math.random()*2),{l:S,g:M,p:g}},c=(x,f,p=.08)=>x.setTargetAtTime(f,i.currentTime,p),h=Math.random;function d(){if(i){i.state!=="running"&&i.resume();return}let x=window.AudioContext||window.webkitAudioContext;if(!x)return;try{i=new x}catch{return}t=i.createGain(),t.gain.value=n?.8:0;let f=i.createDynamicsCompressor();f.threshold.value=-15,f.ratio.value=4;let p=i.createBiquadFilter();p.type="highpass",p.frequency.value=45,t.connect(p).connect(f).connect(i.destination),e.white=l(3,_=>{for(let w=0;w<_.length;w++)_[w]=h()*2-1}),e.pink=l(5,_=>{let w=0,b=0,S=0,M=0;for(let y=0;y<_.length;y++){let C=h()*2-1;w=.997*w+C*.03,b=.963*b+C*.093,S=.57*S+C*.3,_[y]=w+b+S+C*.12,M+=_[y]*_[y]}M=.28/Math.sqrt(M/_.length);let g=5e3;for(let y=0;y<_.length;y++)_[y]*=M;for(let y=0;y<g;y++)_[y]=_[y]*y/g+_[_.length-g+y]*(1-y/g)}),e.brown=l(4,_=>{let w=0;for(let M=0;M<_.length;M++)w=(w+(h()*2-1)*.06)*.996,_[M]=w;let b=0;for(let M of _)b+=M*M;b=.25/Math.sqrt(b/_.length);for(let M=0;M<_.length;M++)_[M]*=b;let S=4e3;for(let M=0;M<S;M++)_[M]=_[M]*M/S+_[_.length-S+M]*(1-M/S)}),e.far=o(e.pink,"lowpass",520,.3),e.wash=o(e.pink,"bandpass",900,.4,.2),e.hiss=o(e.white,"bandpass",4200,.5,-.2),e.deep=o(e.brown,"lowpass",140,.6),e.dig=o(e.white,"bandpass",1500,.8)}let u=(x,{t:f=0,len:p=.4,f0:_=800,f1:w=300,q:b=1,g:S=.5,pan:M=0,type:g="bandpass",att:y=.02})=>{if(!i)return;let C=i.currentTime+f,R=i.createBufferSource(),P=i.createBiquadFilter(),L=i.createGain(),D=i.createStereoPanner?.();R.buffer=x,P.type=g,P.Q.value=b,P.frequency.setValueAtTime(_,C),P.frequency.exponentialRampToValueAtTime(w,C+p),L.gain.setValueAtTime(1e-4,C),L.gain.exponentialRampToValueAtTime(Math.max(2e-4,S),C+y),L.gain.exponentialRampToValueAtTime(1e-4,C+p),R.connect(P).connect(L),D?(D.pan.value=M,L.connect(D).connect(t)):L.connect(t),R.start(C,h()*1.4,p+.05)},m=(x,{t:f=0,len:p=.3,g:_=.2,f1:w=x,type:b="sine",att:S=.005})=>{if(!i)return;x=Math.min(x,17e3),w=Math.min(w,17e3);let M=i.currentTime+f,g=i.createOscillator(),y=i.createGain();g.type=b,g.frequency.setValueAtTime(x,M),g.frequency.exponentialRampToValueAtTime(w,M+p),y.gain.setValueAtTime(1e-4,M),y.gain.exponentialRampToValueAtTime(Math.max(2e-4,_),M+S),y.gain.exponentialRampToValueAtTime(1e-4,M+p),g.connect(y).connect(t),g.start(M),g.stop(M+p+.05)},v=(x,f=0,p=.2,_=.5)=>{m(x,{t:f,len:_,g:p,type:"sine",att:.003}),m(x*3.93,{t:f,len:_*.28,g:p*.28,att:.002}),m(x*9.2,{t:f,len:_*.1,g:p*.08,att:.001})};return{start:d,get on(){return n},toggle(){return n=!n,i&&c(t.gain,n?.8:0,.05),n},quiet(){if(i)for(let x of["far","wash","hiss","deep","dig"])c(e[x].g.gain,0,.4)},sea(x,f,p,_){if(!i)return;let w=.8+.2*Math.sin(i.currentTime*.53)+.12*Math.sin(i.currentTime*1.3);c(e.far.g.gain,.3*w+.46*x,.15),c(e.far.l.frequency,900+900*x,.15),c(e.wash.g.gain,.12*w+.95*x+.62*f,.12),c(e.wash.l.frequency,780+900*f+300*x,.12),c(e.hiss.g.gain,.022+.2*f+.2*p+.05*x,.15),c(e.hiss.l.frequency,3400+2600*p,.2),c(e.deep.g.gain,.06+.8*x,.1),e.wash.p&&c(e.wash.p.pan,_*.6,.2)},work(x,f,p){if(i){if(r+=p,!f){c(e.dig.g.gain,0,.05);return}if(x===2)c(e.dig.g.gain,0,.03),r>.33&&(r=0,u(e.brown,{len:.12,f0:420,f1:120,q:.8,g:1.5,type:"lowpass",att:.003}),u(e.white,{len:.07,f0:1500,f1:700,q:.8,g:.75,att:.002}));else{let _=x?.62:.7,w=Math.max(0,Math.sin(i.currentTime%_/_*Math.PI));c(e.dig.g.gain,(x?.62:.42)*w*w*(.8+.4*h()),.02),c(e.dig.l.frequency,(x?1150:2300)+900*w,.03)}}},shell(x){let f=performance.now();s=f-a<1200?Math.min(7,s+1):0,a=f;let p=[659,740,831,988,1109,1319,1480,1661][s];v(p,0,.26,.6),v(p*1.5,.07,.2,.7),x>1&&v(p*2,.14,.16,.8)},block(x=0,f=0,p=1){let _=[392,440,494,587,659,784,880,988],w=_[Math.min(7,x%14<8?x%14:14-x%14)];u(e.brown,{len:.12,f0:380,f1:110,q:.8,g:1.5*p,type:"lowpass",att:.003,pan:f}),u(e.white,{len:.05,f0:1900,f1:900,q:.9,g:.4*p,att:.002,pan:f}),v(w,.01,.17*p,.3)},crumble(x){for(let f=0;f<5;f++)u(e.white,{t:f*.05*h(),len:.09,f0:900+900*h(),f1:350,q:1,g:.22,pan:x,att:.004})},hit(x){u(e.brown,{len:.09,f0:700,f1:180,q:.9,g:2.4,type:"lowpass",att:.002,pan:x}),u(e.white,{len:.035,f0:3200,f1:1600,q:2,g:.5,att:.001,pan:x}),v(523,0,.13,.12)},gem(x){[659,831,988,1319,1661].slice(0,x>5?5:4).forEach((f,p)=>{v(f,p*.075,.24,.9),m(f*2,{t:p*.075,len:.6,g:.05})})},place(x){let f=(p=1.4)=>u(e.brown,{len:.16,f0:300,f1:90,q:.7,g:p,type:"lowpass",att:.004});if(x==="stone"||x==="tetra")u(e.white,{len:.28,f0:500,f1:1400,q:.8,g:.14,att:.2}),u(e.brown,{t:.29,len:.42,f0:220,f1:50,q:.7,g:3,type:"lowpass",att:.003}),u(e.white,{t:.29,len:.16,f0:900,f1:300,q:.7,g:.45,att:.003});else if(x==="fence")[196,185,208,174,196].forEach((p,_)=>{v(p,.1+_*.15,.42,.22),u(e.white,{t:.1+_*.15,len:.05,f0:1500,f1:600,q:1,g:.3,att:.002})});else if(x==="tower"){u(e.white,{len:.3,f0:700,f1:1900,q:.8,g:.24,att:.1});for(let p of[.34,.5,.66])u(e.brown,{t:p,len:.14,f0:420,f1:110,q:.7,g:2.2,type:"lowpass",att:.003});u(e.white,{t:.78,len:.5,f0:1300,f1:2800,q:.7,g:.2,att:.16}),v(784,1,.18,.5)}else if(x==="coral")[523,622,784,932].forEach((p,_)=>m(p,{t:_*.06,len:.16,g:.16,f1:p*1.35,att:.01}));else if(x==="sponge")u(e.pink,{len:.3,f0:380,f1:900,q:1.6,g:2.3,att:.06}),u(e.pink,{t:.22,len:.2,f0:800,f1:340,q:1.6,g:1.9,att:.03});else if(x==="duck")m(720,{len:.12,g:.2,f1:1150,type:"triangle"}),m(1150,{t:.13,len:.16,g:.16,f1:640,type:"triangle"}),f();else if(x==="penguin"){for(let[p,_]of[[0,520],[.16,590]])m(_,{t:p,len:.13,g:.1,f1:_*.82,type:"sawtooth",att:.012}),m(_*1.5,{t:p,len:.11,g:.05,f1:_*1.2,type:"square",att:.012});f()}else if(x==="whale")m(210,{len:1.1,g:.3,f1:330,att:.18}),m(422,{t:.05,len:.9,g:.07,f1:655,att:.2}),m(330,{t:1,len:.9,g:.24,f1:180,att:.12}),u(e.white,{len:.5,f0:900,f1:400,q:.6,g:.4,att:.02});else if(x==="turtle")v(294,0,.3,.3),v(262,.14,.3,.35),f();else if(x==="squid")[300,380,330].forEach((p,_)=>m(p,{t:_*.09,len:.12,g:.2,f1:p*1.6,att:.02}));else if(x==="pit"){for(let p=0;p<6;p++)u(e.white,{t:p*.05,len:.07,f0:2200+900*h(),f1:900,q:1.2,g:.28,att:.004});f(1.8)}else x==="lamp"?(v(1047,.05,.16,.9),v(1568,.16,.13,1.1),f(1)):(v(622,0,.24,.3),v(932,.08,.2,.6),f(1))},grow(x){(x>2?[523,659,784,1047,1319]:[523,659,784,1047]).forEach((p,_)=>{v(p,_*.07,.24,.7),m(p,{t:_*.07,len:.35,g:.06,type:"triangle"})}),u(e.white,{len:.5,f0:700,f1:3e3,q:1,g:.16,att:.2})},heal(){[523,659,784,1047].forEach((x,f)=>v(x,f*.07,.24,.8)),u(e.white,{len:.7,f0:900,f1:3e3,q:.9,g:.22,att:.2})},dome(){[440,554,659,880,1109].forEach((x,f)=>m(x,{t:f*.05,len:1.5-f*.1,g:.1,f1:x*1.02,att:.12})),m(180,{len:.7,g:.24,f1:520,att:.05})},burst(){u(e.white,{len:.1,f0:3400,f1:1600,q:.8,g:.6,att:.001}),m(1300,{len:.12,g:.12,f1:420});for(let x=0;x<6;x++)v(1200+900*h(),.06+.4*h(),.06,.3)},ebb(){u(e.pink,{len:3.2,f0:1500,f1:260,q:.6,g:1,att:.5}),[880,784,659,587,494].forEach((x,f)=>m(x,{t:.1+f*.16,len:.9,g:.08,att:.03}))},trap(x){for(let f=0;f<5;f++)u(e.white,{t:f*.03,len:.06,f0:2400,f1:900,q:1.2,g:.32,att:.003,pan:x});m(520,{len:.3,g:.16,f1:130,type:"triangle"}),u(e.brown,{t:.26,len:.16,f0:260,f1:80,q:.7,g:1.9,type:"lowpass",att:.003,pan:x})},squirt(x){u(e.white,{len:.24,f0:1500,f1:3800,q:1.4,g:.95,att:.02,pan:x}),u(e.white,{t:.26,len:.14,f0:2600,f1:900,q:.8,g:.75,att:.004,pan:x}),m(420,{len:.1,g:.1,f1:900})},grab(x){m(240,{len:.16,g:.24,f1:560,att:.02}),u(e.pink,{len:.16,f0:500,f1:1100,q:2,g:.7,att:.02,pan:x})},throw_(x){u(e.white,{len:.34,f0:600,f1:2400,q:1.2,g:.66,att:.12,pan:x}),m(560,{len:.3,g:.14,f1:1200,type:"triangle"}),u(e.white,{t:.55,len:.3,f0:1500,f1:500,q:.6,g:.4,att:.01,pan:x})},pearl(){v(1319,0,.13,.7),v(1976,.07,.1,.8)},breath(x){u(e.white,{len:.55,f0:2600,f1:5200,q:.8,g:.66,att:.2,pan:x})},ice(x){for(let f=0;f<9;f++)v(1568+1400*h(),f*.035,.09,.5);u(e.white,{len:.22,f0:5200,f1:2600,q:1.5,g:.34,att:.003,pan:x})},crack(x){for(let f=0;f<7;f++)u(e.white,{t:.25*h(),len:.04,f0:3600+1500*h(),f1:2e3,q:2.5,g:.42,att:.001,pan:x});v(1245,.05,.1,.3),u(e.white,{t:.2,len:.35,f0:1500,f1:600,q:.6,g:.35,att:.02,pan:x})},gulp(x){m(130,{len:.9,g:.38,f1:320,att:.1}),u(e.pink,{len:1.6,f0:300,f1:900,q:.9,g:1.1,att:.4,pan:x})},spout(x){u(e.white,{len:1.9,f0:1400,f1:3e3,q:.6,g:.62,att:.08,pan:x}),m(260,{len:.8,g:.2,f1:420,att:.08})},bang(x,f=1){u(e.brown,{t:.05,len:.9,f0:260,f1:45,q:.6,g:2.4*f,type:"lowpass",att:.004,pan:x});for(let p=0;p<14;p++)u(e.white,{t:.3+.9*h(),len:.03,f0:3e3+2500*h(),f1:2e3,q:2,g:.16,att:.001,pan:x})},kept(){[784,988,1175].forEach((x,f)=>v(x,f*.08,.26,.7))},no(){v(233,0,.3,.2),v(208,.09,.3,.2)},tap(){v(880,0,.12,.12)},crab(x=0){for(let f=0;f<7;f++)u(e.white,{t:f*.055+.02*h(),len:.03,f0:2600+800*h(),f1:1700,q:3,g:.5,pan:x,att:.002})},shoo(x){if(x){u(e.brown,{len:.7,f0:300,f1:50,q:.6,g:3,type:"lowpass",att:.004}),[523,784,1047,1319].forEach((f,p)=>v(f,.12+p*.08,.26,.9));return}for(let f=0;f<9;f++)u(e.white,{t:f*.032,len:.025,f0:3e3,f1:1800,q:3,g:.42,att:.002});v(784,.05,.22),v(1175,.13,.22)},wave(x){x?([147,147,196].forEach((f,p)=>{m(f,{t:p*.34,len:.9,g:.34,type:"triangle",att:.03}),m(f*2.01,{t:p*.34,len:.6,g:.1,type:"sawtooth",att:.03})}),u(e.brown,{len:2.4,f0:60,f1:190,q:.6,g:2.4,type:"lowpass",att:1.2})):(v(392,0,.26,.9),v(523,.16,.26,1))},splash(x,f){u(e.white,{len:.35+.4*x,f0:1800,f1:600,q:.5,g:.85*x,pan:f,att:.02}),u(e.brown,{len:.4,f0:240,f1:60,q:.6,g:1.7*x,type:"lowpass",att:.01,pan:f})},fall(x){u(e.brown,{len:1.5,f0:260,f1:38,q:.5,g:3.2*x,type:"lowpass",att:.02});for(let f=0;f<22;f++)u(e.white,{t:.02+1.1*h()*h(),len:.05+.1*h(),f0:600+1900*h(),f1:300,q:1.2,g:.42*x,pan:h()*1.4-.7,att:.004})},snap(){for(let x of[0,.05,.13])u(e.white,{t:x,len:.06,f0:2200,f1:700,q:1.6,g:.9,att:.001}),v(150+60*h(),x,.4,.14)},gull(x=1,f=0){if(!i)return;let p=i.currentTime,_=2+(h()*3|0),w=1150+250*h();for(let b=0;b<_;b++){let S=p+b*(.3+.05*h()),M=i.createOscillator(),g=i.createOscillator(),y=i.createGain(),C=i.createBiquadFilter(),R=i.createGain(),P=i.createStereoPanner?.(),L=.2+.07*h(),D=w*(1-.03*b);M.type="sawtooth",M.frequency.setValueAtTime(D*.78,S),M.frequency.exponentialRampToValueAtTime(D*1.12,S+.05),M.frequency.exponentialRampToValueAtTime(D*.7,S+L),g.frequency.value=62,y.gain.value=60,g.connect(y).connect(M.frequency),C.type="bandpass",C.frequency.value=D*2.1,C.Q.value=1.7,R.gain.setValueAtTime(1e-4,S),R.gain.exponentialRampToValueAtTime(.36*x,S+.03),R.gain.exponentialRampToValueAtTime(1e-4,S+L+.03),M.connect(C).connect(R),P?(P.pan.value=f,R.connect(P).connect(t)):R.connect(t),M.start(S),g.start(S),M.stop(S+L+.08),g.stop(S+L+.08)}},beep(x){v(x?1047:523,0,.34,x?.9:.25)},tick(){v(988,0,.18,.1)},win(){[392,523,659,784,659,784,1047].forEach((x,f)=>{v(x,f*.13,.34,1.1),m(x/2,{t:f*.13,len:.5,g:.07,type:"triangle"})}),[523,659,784].forEach(x=>m(x,{t:.95,len:2.4,g:.07,type:"triangle",att:.1}))},lose(){[392,370,330,247].forEach((x,f)=>v(x,f*.26,.34,1)),m(98,{t:.8,len:1.8,g:.2,type:"triangle",att:.1})}}}var Tt=i=>document.querySelector(i),ns=/[?&]test/.test(location.search),L_=ns||location.hostname==="localhost",zi=(i=0,t=0,e=0)=>new G(i,t,e),Bt=Math.random,$n=await Hd(Tt("#c"),"./castle/",ns),{cam:ke,renderer:Ql,lens:Xh,maps:_s,spray:ue,ground:D_,glow:un,lines:Xl}=$n,Rt=$d(),Jl=Math.min(devicePixelRatio,2),ai=1,oi=1,Yn=Jl,Yh=4;function Pr(){ai=innerWidth,oi=innerHeight,Ql.setPixelRatio(Yn),Ql.setSize(ai,oi,!1),$n.size(Math.round(ai*Yn),Math.round(oi*Yn)),ke.aspect=ai/oi,ke.updateProjectionMatrix(),ut.first=!0}var eu=["\uB098",...kh],Ms=eu,ct=null,Te="lobby",La=0,$h=0,Fn=1,ts=Math.max(1,+(ji.get("cs-best")??1)||1),Zh=Yd($n.scene,ba,Ms),Ir=i=>i===ct.me,Un=()=>ct.p[ct.me],we=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Pn=i=>{ns||navigator.vibrate?.(i)},ys=Tt("#c"),Mi=new Map,Y={tab:0,tool:0,item:-1,id:null,x:ne,z:0,L:null,ghost:!1,sent:null,seen:!1},Hh=new ia,Zd=new zt,lp=zi(),Vh=zi(),ri=null,es=1;function N_(i,t,e=lp){Zd.set(i/ai*2-1,1-t/oi*2),Hh.setFromCamera(Zd,ke);let n=Hh.ray.origin,s=Hh.ray.direction,a=ct.s;if(s.y>-.03)return null;let r=.2;for(let l=0;l<7;l++){let o=(r-n.y)/s.y,c=n.x+s.x*o,h=n.z+s.z*o,d=ct.at(c,h);r+=(Math.max(a.b[d],0)-r)*.7,e.set(c,r,h)}return e}var F_=58,jl=(i,t)=>N_(i.clientX,i.clientY-(t&&i.pointerType==="touch"?F_:0)),Cr=(i,t,e)=>(Vh.set(i,t,e).project(ke),[(Vh.x*.5+.5)*ai,(.5-Vh.y*.5)*oi]),Jd=(i,t,e,n,s=.08)=>{let a=n*n,r=null;for(let l of i){let[o,c]=Cr(l.x,ct.s.b[ct.at(l.x,l.z)]+s,l.z),h=l.k===2?.35:1,d=((o-t)**2+(c-e)**2)*h;d<a&&(a=d,r=l)}return r},Oi=i=>ye.order(i),li=i=>Math.round(i*100),tc=i=>{Y.x=Pe(i.x,-4.5+.25,-4.5+8.75),Y.z=Pe(i.z,Y.item>=0&&De[Y.item].sea?-4.55:-4.2,3.7)},Nr=()=>Y.item>=0?De[Y.item]:null,sc=()=>Y.item>=0&&De[Y.item].up?ct.over(Y.item,Y.x,Y.z):null,Na=()=>{let i=sc();return i?_a(i):Nr()?.c??0},ec=()=>{let i=Nr();return!!i&&!i.free&&Un().shells>=Na()&&(!!sc()||ct.free(Y.item,Y.x,Y.z))},cp=()=>{let i=Math.atan2(Y.z-Nt,Y.x-ne)+Math.PI/2;return(Math.round(i/(Math.PI/8))%16+16)%16};ys.addEventListener("pointerdown",i=>{if(Rt.start(),Te!=="play"||ut.end)return;Mi.set(i.pointerId,{x:i.clientX,y:i.clientY});try{ys.setPointerCapture(i.pointerId)}catch{}if(Mi.size===2){fp(!1);let[s,a]=[...Mi.values()];ri={d:Math.hypot(s.x-a.x,s.y-a.y),x:(s.x+a.x)/2,y:(s.y+a.y)/2,far:es,vx:ut.x,vz:ut.z};return}if(Mi.size>2||Y.id!==null)return;Y.id=i.pointerId,Y.x0=i.clientX,Y.y0=i.clientY,Y.wait=!1;let t=i.pointerType==="touch"?40:28,e=Jd(ct.crabs.filter(s=>s.st<4),i.clientX,i.clientY,t),n=e?null:Jd(ct.shells,i.clientX,i.clientY,t*.8,.03);if(e||n){let s=e??n;Oi({k:"h",p:ct.me,x:li(s.x),z:li(s.z)}),Y.wait=!0,Pn(8);return}hp(i)});function hp(i){if(Y.item>=0){if(Nr().free)return;let e=jl(i,!0);if(!e)return;tc(e),Y.ghost=!0;return}let t=jl(i);t&&(tc(t),Y.L=[[Y.x,Y.z]],Y.way=0,Pn(6))}ys.addEventListener("pointermove",i=>{let t=Mi.get(i.pointerId);if(!t){if(i.pointerType==="mouse"&&Te==="play"&&!ut.end){Y.mouse=!0;let n=jl(i);n&&tc(n)}return}if(t.x=i.clientX,t.y=i.clientY,ri&&Mi.size>=2){let[n,s]=[...Mi.values()],a=Math.hypot(n.x-s.x,n.y-s.y),r=2*Math.tan(ut.fov*Math.PI/360)*ut.d/oi,l=ut.mode===2?1:-1;es=Pe(ri.far*ri.d/Math.max(40,a),.36,1.25),ut.x=Pe(ri.vx-l*((n.x+s.x)/2-ri.x)*r,-3.2,3.2),ut.z=Pe(ri.vz-l*((n.y+s.y)/2-ri.y)*r*1.3,-3.2,3.2);return}if(i.pointerId!==Y.id)return;if(Y.wait){if(Math.hypot(i.clientX-Y.x0,i.clientY-Y.y0)<20)return;Y.wait=!1,hp({clientX:Y.x0,clientY:Y.y0,pointerType:i.pointerType})}let e=jl(i,Y.item>=0);if(e&&(tc(e),Y.L)){let n=Y.L.at(-1),s=Math.hypot(Y.x-n[0],Y.z-n[1]);s>.05&&Y.way<5&&(Y.L.push([Y.x,Y.z]),Y.way+=s)}});function up(i){let t=i;for(let l=0;l<2&&t.length>3;l++)t=t.map((o,c)=>c&&c<t.length-1?[(t[c-1][0]+2*o[0]+t[c+1][0])/4,(t[c-1][1]+2*o[1]+t[c+1][1])/4]:o);let e=Bh(t),n=Math.round(Pe(e/.14,1,38)),s=[t[0]],a=0,r=0;for(let l=1;l<=n;l++){let o=e*l/n;for(;a+2<t.length&&r+Math.hypot(t[a+1][0]-t[a][0],t[a+1][1]-t[a][1])<o;)r+=Math.hypot(t[a+1][0]-t[a][0],t[a+1][1]-t[a][1]),a++;let c=Math.hypot(t[a+1][0]-t[a][0],t[a+1][1]-t[a][1])||1,h=Pe((o-r)/c,0,1);s.push([t[a][0]+(t[a+1][0]-t[a][0])*h,t[a][1]+(t[a+1][1]-t[a][1])*h])}return s}function fp(i){let t=Y.L;if(Y.L=null,t&&i){let e=Bh(t),n=e<.12?[t[0]]:up(t),s=Y.tool,a=n.map(([r,l],o)=>({k:"l",p:ct.me,t:s,f:o===0?0:o===n.length-1?2:1,x:li(r),z:li(l)}));n.length===1&&a.push({...a[0],f:2}),Oi(a),Y.sent={P:n,t:s,at:performance.now(),n:Un().jobs.length},Y.seen=!0,Rt.tap(),Pn(12),Qh=0}if(Y.ghost&&i){let e=Nr(),n=Na(),s=Un();ec()?(Oi({k:"i",p:ct.me,i:Y.item,x:li(Y.x),z:li(Y.z),a:e.k==="fence"?cp():0}),Y.put=(Y.put??0)+1,s.shells-(ye.on&&!ye.net?.host?n:0)<e.c&&setTimeout(()=>{Y.item>=0&&Te==="play"&&Un().shells<De[Y.item].c&&Lr(0)},700)):(Rt.no(),Pn([12,40,12]),s.shells<n?Oe(`\uC870\uAC1C\uAC00 ${n-s.shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2):e.sea?Oe("\uBC14\uB2E4 \uC704\uC5D0 \uB193\uC544 \uC8FC\uC138\uC694",1.2):Oe("\uC5EC\uAE30\uB294 \uC790\uB9AC\uAC00 \uC5C6\uC5B4\uC694",1.1))}Y.ghost=!1,Y.id=null}var dp=i=>{if(Mi.delete(i.pointerId)){if(ri){Mi.size||(ri=null);return}i.pointerId===Y.id&&(Y.wait?(Y.wait=!1,Y.id=null):fp(i.type==="pointerup"))}};ys.addEventListener("pointerup",dp);ys.addEventListener("pointercancel",dp);ys.addEventListener("contextmenu",i=>i.preventDefault());ys.addEventListener("wheel",i=>{Te==="play"&&(i.preventDefault(),es=Pe(es*Math.exp(i.deltaY*.0012),.36,1.25))},{passive:!1});var rc=()=>{Mi.clear(),ri=null,Y.ghost=!1,Y.L=null,Y.wait=!1,Y.id=null};addEventListener("blur",rc);var pp=["\uBAA8\uB798","\uBB3C\uB9C9\uC774","\uB3D9\uBB3C","\uB3C4\uAD6C","\uB9C8\uBC95"],Kl=[["\uC313\uAE30","\uAE0B\uACE0 \uB5BC\uBA74 \uADF8 \uC790\uB9AC\uC5D0 \uBCBD\uC774 \uC313\uC5EC\uC694","\uAE4E\uC778 \uC131\uBCBD\uC5D0 \uADF8\uC73C\uBA74 \uB2E4\uC2DC \uACE0\uCCD0\uC694"],["\uD30C\uAE30","\uBAA8\uB798\uB97C \uD30C\uC694. \uBC18\uC9DD\uC774\uB294 \uACF3\uC5D4 \uC870\uAC1C\uAC00 \uC788\uC5B4\uC694","\uBCBD \uC55E\uC744 \uD30C\uBA74 \uBB3C\uC774 \uB35C \uC62C\uB77C\uC640\uC694"],["\uB2E4\uC9C0\uAE30","\uBCBD\uC744 \uB450\uB4DC\uB824\uC11C \uB2E8\uB2E8\uD558\uAC8C \uB9CC\uB4E4\uC5B4\uC694","\uB2E8\uB2E8\uD55C \uBCBD\uC740 \uCC9C\uCC9C\uD788 \uAE4E\uC5EC\uC694"]],ac=i=>`<i class="ic" style="--x:${(i%8*100/7).toFixed(2)}%;--y:${((i>>3)*100/3).toFixed(2)}%"></i>`,mp=Tt("#info"),Gh=Tt("#ops"),Ua=[];Tt("#tabs").innerHTML=pp.map((i,t)=>`<button class="tab" aria-label="${i}">${ac(24+t)}<span>${i}</span></button>`).join("");Tt("#purse").insertAdjacentHTML("afterbegin",ac(22));var gp=[...document.querySelectorAll(".tab")];document.querySelectorAll("[data-ic]").forEach(i=>{i.outerHTML=ac(+i.dataset.ic)});function Lr(i,t){Y.tab=i;let e=i?De.map((n,s)=>({...n,i:s})).filter(n=>n.tab===i):Kl.map(([n],s)=>({n,i:s,sand:!0}));Gh.innerHTML=e.map(n=>`<button class="op" aria-label="${n.n}${n.sand?"":`, \uC870\uAC1C ${n.c}\uAC1C`}">${ac(n.sand?n.i:n.i+3)}${n.sand?`<em>${n.n}</em>`:`<u>${n.c}</u>`}</button>`).join(""),Ua=[...Gh.children].map((n,s)=>{let a=e[s];return n.onclick=()=>Te==="play"&&(a.sand?Jh(a.i):xp(a.i)),{e:n,q:a}}),Gh.style.setProperty("--n",e.length),gp.forEach((n,s)=>n.classList.toggle("on",s===i)),t||(Rt.start(),Rt.tap()),i===0?Jh(Y.tool,!0):(Y.item=-1,nu())}gp.forEach((i,t)=>{i.onclick=()=>Te==="play"&&Lr(t)});function Jh(i,t){t||(Rt.start(),Rt.tap()),Y.tool=i,Y.item=-1,nu()}var Kd=0;function xp(i){Rt.start();let t=De[i],e=Un();if(t.free&&Y.item===i){if(e.shells<t.c){Rt.no(),Oe(`\uC870\uAC1C\uAC00 ${t.c-e.shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);return}if(t.k==="mend"&&!ct.parts.some(n=>n.hp>0&&n.hp<1)){Oe("\uC131\uC774 \uC544\uC9C1 \uBA40\uCA61\uD574\uC694",1.2),Rt.no();return}if(t.k==="gull"&&ct.items.filter(n=>n.i===i).length>2){Oe("\uAC08\uB9E4\uAE30\uB294 \uC138 \uB9C8\uB9AC\uAE4C\uC9C0\uC608\uC694",1.2),Rt.no();return}if(t.k==="ebb"&&ct.ebb>0||t.k==="bubble"&&ct.dome>0){Oe("\uC544\uC9C1 \uD798\uC774 \uB0A8\uC544 \uC788\uC5B4\uC694",1.2),Rt.no();return}Oi({k:"i",p:ct.me,i,x:0,z:0,a:0}),Y.put=(Y.put??0)+1,Pn(18);return}Rt.tap(),Y.item=i,nu()}function nu(){let i=-1;Ua.forEach(({e:a,q:r},l)=>{let o=r.sand?Y.item<0&&Y.tab===0&&Y.tool===r.i:Y.item===r.i;a.classList.toggle("on",o),a.setAttribute("aria-pressed",o),o&&(i=l)});let t=Ua[i]?.q,[e,n,s]=mp.children;t?t.sand?(we(e,Kl[t.i][0]),we(n,Kl[t.i][1]),we(s,Kl[t.i][2])):(we(e,t.n),we(n,t.w),we(s,t.free?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uBC14\uB85C \uC368\uC694":t.sea?"\uBC14\uB2E4 \uC704\uC5D0 \uB193\uC544\uC694 \xB7 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uCEE4\uC838\uC694":t.up?"\uC6D0\uD558\uB294 \uACF3\uC744 \uB20C\uB7EC \uB193\uC544\uC694 \xB7 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uCEE4\uC838\uC694":"\uC6D0\uD558\uB294 \uACF3\uC744 \uB20C\uB7EC \uB193\uC544\uC694")):(we(e,pp[Y.tab]),we(n,"\uBB34\uC5C7\uC744 \uB193\uC744\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694"),we(s,"")),Kd=0}addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"||Te!=="play"||i.repeat)return;let t=i.code;/^(Digit|Numpad)[1-9]$/.test(t)?Ua[+t.at(-1)-1]?.e.click():t==="Tab"?(i.preventDefault(),Lr((Y.tab+(i.shiftKey?4:1))%5)):t==="KeyV"?ou(ut.mode+1):t==="KeyZ"||t==="Backspace"?vp():t==="Escape"&&(Y.L||Y.ghost?rc():Lr(0))});var vp=()=>{!Un().jobs.length&&!Y.sent||(Oi({k:"c",p:ct.me,x:0,z:0}),Y.sent=null,Rt.tap())};Tt("#undo").onclick=vp;var ut={mode:0,first:!0,x:0,z:0,d:10,fov:58,shake:0,end:0,ease:0},Xe=zi(),qe=zi(),iu=zi(),su=zi(),ru=zi(),au=zi(),_p=matchMedia("(prefers-reduced-motion: reduce)").matches?.15:1,Yl=i=>Math.sin(i*13.1)*.5+Math.sin(i*23.7+1)*.3+Math.sin(i*41.3+2)*.2,U_=["\uAE30\uBCF8 \uC2DC\uC810","\uC704\uC5D0\uC11C \uBCF4\uAE30","\uC12C\uC5D0\uC11C \uBCF4\uAE30"],yn={x:0,y:0},yp=zi(),Ca=[6,14,2,1.4],nc=null,Mp=()=>{ut.ease=1,iu.copy(ru),su.copy(au)},bp=()=>{es=1,ut.x=0,ut.z=0},O_=(i,t,e)=>lp.set(i,t,e).sub(Xe).dot(yp);function ou(i,t){t||(Mp(),Oe(U_[(i+3)%3],1)),ut.mode=(i+3)%3,bp()}var z_=(i,t,e,n)=>{Ca[0]=Math.max(.4,i),Ca[1]=t,Ca[2]=e,Ca[3]=n,nc=Ca};function lu(i){if(ns&&window.EYE){let r=window.EYE;ke.position.set(...r.p),ke.lookAt(...r.t),ke.fov=r.f??60,nc=r.fo??null,ke.view?.enabled&&ke.clearViewOffset(),ke.updateProjectionMatrix(),ke.updateMatrixWorld();return}let t=ai<oi,e,n=0;if(yn.x=yn.y=0,Te==="lobby"){let r=$h,l=Math.floor(r/13)%3,o=r%13/13;if(l!==ut.shot&&(ut.shot=l,ut.first=!0),l===0){let c=-.5+.34*o;Xe.set(Math.sin(c)*6.4,2+.5*o,Nt-Math.cos(c)*6.6),qe.set(0,.55,Nt-.5),e=t?60:44,n=[1.9,1.5]}else if(l===1){let c=.16-.3*o;Xe.set(Math.sin(c)*10.4,4.9-.4*o,Nt-Math.cos(c)*11.6),qe.set(0,.8,Nt-.6),e=t?58:40,n=[3,2.2]}else{let c=.62-.3*o;Xe.set(Math.sin(c)*4.3,1.05+.2*o,Nt-Math.cos(c)*4.4),qe.set(.05,.42,Nt-.9),e=t?58:42,n=[1.2,1.5]}t?yn.y=.21:yn.x=-.22}else if(ut.end>0){ut.end+=i;let r=ut.end;if(ct.won){let l=-.42+r*.02,o=6.9-.7*Qi(0,20,r);Xe.set(Math.sin(l)*o,1.75+.01*r,Nt-Math.cos(l)*o),qe.set(0,1.12,Nt),e=t?60:46,n=[2.4,3.4,2.4,.12]}else{let l=-.3+r*.018;Xe.set(Math.sin(l)*8.4,4.4+.05*r,Nt-Math.cos(l)*8.4),qe.set(0,.35,Nt-.4),e=t?58:44,n=[2.6,2.4]}t?yn.y=.17:yn.x=.16}else if(ut.mode===2){let r=1.2*(.45+.55*es);Xe.set(ut.x*.9+1.2*r,1.35+1.55*r,Nt+4.3*r+ut.z*.4),qe.set(ut.x,.25,Nt-2+ut.z*.5),e=t?66:50,n=[2.6,5],t?yn.y=.09:yn.x=.1}else if(ut.mode===1){let r=78*Math.PI/180,l=ut.z-.15;ut.d=(t?11.4:9.6)*es,e=t?60:46,Xe.set(ut.x,ut.d*Math.sin(r),l-ut.d*Math.cos(r)),qe.set(ut.x,.05,l),t?yn.y=.085:yn.x=.1}else{let r=ut.z,l=es,o=Qi(1,.45,es)*0;e=t?58:42,qe.set(ut.x,.62-.35*(1-Math.min(1,l)),(t?.3:.2)+r+o),Xe.set(ut.x*.96,qe.y+(t?4.25:3.55)*l,qe.z-(t?9.35:8)*l),n=[2.75*Math.max(.55,l),2.3],t?yn.y=.075:yn.x=.115}if(ut.d=Xe.distanceTo(qe),Te!=="lobby"){let r=ct.at(Xe.x,Xe.z);Xe.y=Math.max(Xe.y,ct.s.b[r]+ct.s.h[r]+.4)}if(ut.first&&(ut.ease=0),ut.ease>0){ut.ease=Math.max(0,ut.ease-i/(ut.end?2.6:.9));let r=ut.ease*ut.ease*(3-2*ut.ease);Xe.lerp(iu,r),qe.lerp(su,r)}if(ru.copy(Xe),au.copy(qe),yp.copy(qe).sub(Xe).normalize(),n){let r=O_(qe.x,qe.y,qe.z);z_(r-n[0],r+n[1],n[2]??2.9,n[3]??1.35)}else nc=null;ut.shake=Math.max(0,ut.shake-i*1.8);let s=ut.shake*ut.shake*_p*.045,a=$h*1.3;Xe.x+=Yl(a)*s,Xe.y+=Yl(a+9)*s,qe.x+=Yl(a+31)*s*1.3,qe.y+=Yl(a+47)*s*1.3,ke.position.copy(Xe),ke.lookAt(qe),ut.fov+=(e-ut.fov)*(ut.first?1:1-Math.exp(-i*4)),ke.fov=ut.fov,yn.x||yn.y?ke.setViewOffset(ai,oi,ai*yn.x,oi*yn.y,ai,oi):ke.view?.enabled&&ke.clearViewOffset(),ke.updateProjectionMatrix(),ke.updateMatrixWorld(),ut.first&&(Xh.first=!0),ut.first=!1}var Sp=[[1,.9,.62],[.6,.88,1],[.76,1,.7]],B_=[.62,1,.62],k_=[1,.34,.24],cu=Array.from({length:Ch},(i,t)=>({id:t,x:0,z:0,t:0,act:!1,k:0,turn:0}));function wp(i){let t=[],e=Te==="play",n=ct.s;for(let s of ct.p){if(!s.on||e&&ut.end>2)continue;let a=cu[s.id];if(a.x+=(s.x-a.x)*Math.min(1,i*18||1),a.z+=(s.z-a.z)*Math.min(1,i*18||1),a.t=s.t,a.act=s.act,a.k+=s.act?i:0,a.turn=Math.PI+.35+s.id%4*.12,t.push(a),!s.act||i<=0)continue;let r=ct.at(a.x,a.z),l=n.b[r]+n.h[r];a.t<2&&Bt()<i*30&&ue.crumbs(a.x,l+(a.t?.06:.24),a.z,a.t?4:5,a.t?1.3:.2,a.t?.7:.25),a.t<2&&n.h[r]<.02&&n.m[r]<.3&&Bt()<i*5&&ue.dust(a.x,l,a.z,1,.1,.1,.22),a.t===2&&Math.abs(Math.sin(a.k*9.5))<.1&&Bt()<.6&&ue.crumbs(a.x,l+.03,a.z,4,.7,.6)}return t}function H_(){let i=ct.s,t=Te==="play",e=(n,s,a,r,l)=>{let o=Vs[a],c=[o[0]*.55+.45,o[1]*.55+.45,o[2]*.55+.45],h=Ir(a)||l,d=h?Sp[s]:c,u=l?1:h?.72:.42;if(s===0)for(let[m,v,x,f]of zh(n,r)){if(ct.parts.some(_=>_.hp>0&&Ji(_,m-ne,v-Nt)<.12))continue;let p=ct.at(m,v);Xl.block(m,Math.max(i.b[p]-.02-Math.min(.12,(i.b[p]-i.b0[p])*.5),i.b[p]+i.h[p]-.1),v,x,f,d,u)}Xl.path(n,d,u,l?.021:.015,r)};if(Xl.begin(),t&&!ut.end){for(let n of ct.p)n.on&&n.jobs.forEach((s,a)=>{s.L.length>1&&e(s.L,s.t,n.id,a?0:s.w??0,!1)});Y.sent&&(performance.now()-Y.sent.at>900||Un().jobs.length>Y.sent.n||Un().act&&Y.sent.n===0?Y.sent=null:Y.sent.P.length>1&&e(Y.sent.P,Y.sent.t,ct.me,0,!1)),Y.L&&Y.L.length>1&&e(up([...Y.L,[Y.x,Y.z]]),Y.tool,ct.me,0,!0)}Xl.end()}var Qd=0;function V_(i){let t=ct.s;if(!(i<=0)){for(let e of ct.items)if(!e.gone){if(e.k==="whale"&&e.st===2){let n=t.b[ct.at(e.x,e.z)]+t.h[ct.at(e.x,e.z)]+.2*(.94+.12*e.lv),s=.7+.25*e.lv;for(let a=0;a<5;a++)Bt()<i*48&&ue.add(0,e.x+(Bt()-.5)*.04,n,e.z-.1,(Bt()-.5)*.9*s,(3+.8*Bt())*s,(Bt()-.5)*.9*s,.9+.3*Bt(),.01+.015*Bt(),.95);Bt()<i*16&&ue.add(1,e.x,n+.75*s,e.z-.1,(Bt()-.5)*.4,.4,(Bt()-.5)*.4,.7,.1,.2)}else if(e.k==="whale"&&e.st===1&&Bt()<i*26)ue.add(0,e.x+(Bt()-.5)*.7,t.b[ct.at(e.x,e.z)]+t.h[ct.at(e.x,e.z)]+.03,e.z+.2+(Bt()-.5)*.5,0,.6+.6*Bt(),-.6,.4,.008,.9);else if(e.k==="penguin"&&e.st===1){for(let n=0;n<3;n++)if(Bt()<i*50){let s=Bt()*6.28;ue.add(1,e.x+Math.sin(s)*.1,t.b[ct.at(e.x,e.z)]+.36,e.z+Math.cos(s)*.1,Math.sin(s)*1.7,-.15,Math.cos(s)*1.7,.45,.07,.3)}}else if(e.k==="penguin"&&e.st===2&&Bt()<i*5){let n=e.ice?.[Bt()*e.ice.length|0];n&&un.glint(-4.5+(n[0]%146-.5)*.0625,n[1]+.04,-8+(Math.floor(n[0]/146)-.5)*.0625,[1.2,2,2.6],.045)}}if((Qd-=i)<0){Qd=.28;for(let e of ct.gems)Bt()<.16&&t.h[ct.at(e.x,e.z)]<.02&&un.glint(e.x+(Bt()-.5)*.12,t.b[ct.at(e.x,e.z)]+.03,e.z+(Bt()-.5)*.12,e.v>9?[2.6,1.3,2.4]:[2.8,2.2,1],.055)}ct.won&&ut.end>.5&&ut.end<24&&Bt()<i*1.5&&un.rocket((Bt()-.5)*6.5,.6,3.2+3.5*Bt(),0,.85+.4*Bt())}}function Dr(i){let t=ct.W.at(-1).hit,e=Math.max(0,ct.t),n=ct.won?1+Qi(0,13,e-ct.end)*.235:Te==="lobby"?Pe(.4+.62*e/70,0,1.05):Pe(e/t,0,1);lu(i);let s=Te==="play",a=wp(i),r=D_.mat.uniforms,l=Nr(),o=l?sc():null,c=Y.mouse&&Y.id===null&&!Y.wait,h=s&&!ut.end&&!window.EYE&&!l?.free&&(Y.L||Y.ghost||c);r.br.value.set(o?o.x:Y.x,o?o.z:Y.z,l?l.k==="fence"?.52:l.k==="whale"?.5:l.r+.06:.17,h?1:0),r.brc.value.set(...l?ec()?B_:k_:Sp[Y.tool]),r.gui.value+=((s&&yi===0&&!uu&&!ut.end?1:0)-r.gui.value)*Math.min(1,i*3),$n.carry=Y.ghost&&l&&!o?{k:l.k,x:Y.x,z:Y.z,a:cp()}:null;for(let d of ct.p){let u=cu[d.id],m=ct.at(u.x,u.z),v=ct.s.b[m],x=!d.on||!s||Ir(d.id)||ut.end>0;Zh.set(d.id,u.x,v+.86,u.z,x?0:1,ye.on&&d.human&&!ye.bots.has(d.id))}Zh.end(ai<oi?.03:.022),H_(),V_(i),$n.draw(ct,i,{day:n,hands:a,carry:$n.carry,focus:nc,blur:i>0&&ut.ease>0?.7*_p:0,dull:s&&ct.done&&!ct.won?Qi(0,3,e-ct.fell)*.38:0})}var Kh=0,Qh=0,Oe=(i,t=1.6,e=!1)=>{let n=performance.now();if(!e&&n<Kh)return;Kh=e?n+t*750:0;let s=Tt("#say");s.innerHTML="";for(let[a,r]of String(i).split(`
`).entries()){let l=document.createElement(a?"small":"b");l.textContent=r,s.append(l)}s.style.animationDuration=t+"s",s.classList.remove("on"),s.offsetWidth,s.classList.add("on")},_i=i=>{let t=Tt("#hint");i&&we(t,i),t.classList.toggle("off",!i)},G_=["\uAC00\uC6B4\uB370 \uD070 \uD0D1","\uC624\uB978\uCABD \uC55E \uD0D1","\uC67C\uCABD \uC55E \uD0D1","\uC624\uB978\uCABD \uB4A4 \uD0D1","\uC67C\uCABD \uB4A4 \uD0D1","\uC131\uBB38","\uC624\uB978\uCABD \uC131\uBCBD","\uC67C\uCABD \uC131\uBCBD","\uB4A4\uCABD \uC131\uBCBD"],Ep=i=>Pe((ke.position.x-i)/5*(ut.mode===2?-1:1),-.8,.8),W_=i=>{let t=i.charCodeAt(i.length-1)-44032;return i+(t>=0&&t<11172&&t%28?"\uC774":"\uAC00")},ic=(i,t)=>ct.s.b[ct.at(i,t)],Rr=[2.8,2,.8],jd=[.9,1.9,2.8],tp=[.4,1.5,2.6],ep=[2.6,1.2,1.9];function Tp(){let i=Te==="play";for(let t of ct.events){let e=i&&t.p===ct.me,n=t.it,s=t.x??n?.x,a=t.z??n?.z,r=s!==void 0?ic(s,a):0,l=s!==void 0?Ep(s):0;switch(t.k){case"wave":if(i){let o=t.w.k==="king";Rt.wave(o),Oe(o?`\uC655\uD30C\uB3C4\uAC00 \uC640\uC694!
\uB9C8\uC9C0\uB9C9\uC774\uC5D0\uC694, \uC131\uC744 \uC9C0\uCF1C\uC694`:`${Ih[t.w.k]}
${t.i+1}\uBC88\uC9F8 \uD30C\uB3C4`,o?2.8:1.7,!0),o&&Pn([60,60,60,60,140])}break;case"part":ue.dust(s,r+.2,a,22,.35,.26,.5),ue.burst(s,r+.2,a,90,.3,2),i&&(Rt.fall(1),ut.shake=1.5,Pn([70,40,90]),Oe(`${W_(G_[t.i])} \uBB34\uB108\uC84C\uC5B4\uC694!`,2,!0));break;case"kept":i&&(Rt.kept(),Oe(`\uC644\uBCBD\uD558\uAC8C \uB9C9\uC558\uC5B4\uC694!
\uC870\uAC1C +2`,1.7,!0),Pn([15,40,15]));for(let o of ct.parts)o.r&&un.spark(ne+o.x,o.base+o.H,Nt+o.z,7,.2,Rr,.05,.7);break;case"block":Qh++,ue.crumbs(s,r+.06,a,10,.7,.7),ue.dust(s,r,a,1,.1,.1,.2),i&&Rt.block(e?Qh:0,l,e?1:.35);break;case"crumble":ue.crumbs(s,r+.12,a,18,.8,.8),i&&Rt.crumble(l);break;case"gift":e&&(Tt("#purse").classList.remove("hop"),Tt("#purse").offsetWidth,Tt("#purse").classList.add("hop"));break;case"shell":e&&(Rt.shell(t.v),Pn(10),Pa(s,r+.2,a,"+"+t.v,"sh")),ue.crumbs(s,r+.02,a,7,.9,.5),un.spark(s,r+.05,a,5,.05,Rr,.03);break;case"gem":un.spark(s,r+.08,a,26,.1,t.v>9?ep:Rr,.055,1.1,1.1),ue.crumbs(s,r+.03,a,22,1.3,.8),e&&(Rt.gem(t.v),Pn([15,30,25]),Pa(s,r+.3,a,"+"+t.v,"sh big"),Oe(`\uBAA8\uB798 \uC18D \uBCF4\uBB3C!
\uC870\uAC1C +${t.v}`,1.4));break;case"tap":ue.crumbs(s,r+.06,a,9,1,.8),un.spark(s,r+.1,a,4,.05,[2.6,1.8,1],.035,.4,.4),i&&Rt.hit(l);break;case"beaten":un.spark(s,r+.12,a,t.c.k===2?50:10,t.c.k===2?.4:.08,Rr,t.c.k===2?.08:.04,.9),i&&(Rt.shoo(t.c.k===2),t.c.k===2&&(Oe(`\uB300\uC655\uAC8C\uB97C \uBB3C\uB9AC\uCCE4\uC5B4\uC694!
\uBAA8\uB450\uC5D0\uAC8C \uC870\uAC1C +8`,2,!0),ut.shake=.8),(e||t.c.k===2)&&t.v&&Pa(s,r+.3,a,"+"+t.v,"sh"));break;case"crab":i&&(Rt.crab(l),t.c.k===2&&(Oe(`\uB300\uC655\uAC8C\uAC00 \uC62C\uB77C\uC640\uC694!
\uC5EC\uB7EC \uBC88 \uB20C\uB7EC \uBB3C\uB9AC\uCCD0\uC694`,2.4,!0),Pn([90,60,90]),ut.shake=1)),ue.burst(s,r+.1,a,t.c.k===2?60:12,.15*(t.c.k+1),1.4);break;case"place":{let o=n.k;o==="stone"||o==="tetra"?setTimeout(()=>{ue.burst(s,r,a,34,.22,1.2),ue.dust(s,r,a,6,.25,.18,.35),i&&(ut.shake=Math.max(ut.shake,.45))},300):o==="tower"?setTimeout(()=>{ue.dust(s,r+.1,a,8,.28,.18,.34),ue.crumbs(s,r+.4,a,24,.6,.8)},700):(ue.crumbs(s,r+.08,a,20,.9,1),un.spark(s,r+.15,a,12,.15,Rr,.042,.7)),i&&(Rt.place(o),e&&(Pa(s,r+.5,a,"\u2212"+De[n.i].c,"pay"),Pn(20)));break}case"grow":un.spark(s,r+.2,a,30,.22,Rr,.055,1.1,1.2),ue.dust(s,r,a,5,.25,.15,.25),i&&(Rt.grow(n.lv),e&&(Oe(`${De[n.i].n} ${"\u2605".repeat(n.lv)}
\uB354 \uD06C\uACE0 \uC138\uC84C\uC5B4\uC694`,1.4),Pn([12,25,12,25,30])));break;case"heal":for(let o of ct.parts)o.hp>0&&(un.spark(ne+o.x,o.base+o.H*.35,Nt+o.z,12,o.r??.3,[1.1,2.7,1.3],.05,1.2,1.1),ue.dust(ne+o.x,o.base+o.H*.5,Nt+o.z,3,.3,.2,.25));i&&(Rt.heal(),Oe("\uC131\uC774 \uB2E4\uC2DC \uD2BC\uD2BC\uD574\uC84C\uC5B4\uC694",1.4));break;case"dome":for(let o=0;o<40;o++){let c=Bt()*6.28,h=Bt();un.spark(ne+Math.sin(c)*1.5*Math.sqrt(1-h*h),.2+1.5*h,Nt+Math.cos(c)*1.5*Math.sqrt(1-h*h),1,.02,o%2?ep:jd,.05,.4,1.3)}i&&(Rt.dome(),Oe(`\uBE44\uB217\uBC29\uC6B8\uC774 \uC131\uC744 \uAC10\uC2F8\uC694
9\uCD08 \uB3D9\uC548 \uC548\uC804\uD574\uC694`,1.8,!0));break;case"burst":for(let o=0;o<46;o++){let c=Bt()*6.28,h=Bt(),d=Math.sqrt(1-h*h);ue.add(0,ne+Math.sin(c)*1.5*d,.25+1.45*h,Nt+Math.cos(c)*1.5*d,Math.sin(c)*d*.7,.3,Math.cos(c)*d*.7,.7,.012,.8)}i&&Rt.burst();break;case"ebb":for(let o=0;o<30;o++)un.spark((Bt()-.5)*7,.08,-3.4+1.6*Bt(),1,.1,tp,.07,.6,1.5);i&&(Rt.ebb(),Oe(`\uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694
18\uCD08 \uB3D9\uC548 \uC595\uC544\uC838\uC694`,1.8,!0));break;case"trap":ue.burst(s,r,a,18,.2,1.1),i&&Rt.trap(l);break;case"squirt":{let o=Math.hypot(t.x-n.x,t.z-n.z),c=ic(n.x,n.z)+.2,h=.22+o*.1;for(let d=0;d<26;d++){let u=.9+.18*Bt();ue.add(0,n.x,c,n.z,(t.x-n.x)/h*u+(Bt()-.5)*.25,3.3*h+(r+.05-c)/h+.2*Bt(),(t.z-n.z)/h*u+(Bt()-.5)*.25,.7,.008+.012*Bt(),.95)}setTimeout(()=>{ue.burst(t.x,r+.05,t.z,14,.06,.9)},h*1e3),i&&Rt.squirt(l);break}case"swoop":ue.crumbs(s,r+.05,a,20,1.2,.9),i&&Rt.gull(.8,l);break;case"grab":i&&Rt.grab(l);break;case"throw":ue.burst(s,r+.1,a,16,.1,1.2),i&&Rt.throw_(l);break;case"pearl":un.spark(s,r+.14,a,7,.04,[2.4,2,2.2],.045,.9,1),e&&(Rt.pearl(l),Pa(s,r+.35,a,"+"+n.lv,"sh"));break;case"breath":i&&Rt.breath(l);break;case"ice":un.spark(s,r+.2,a,34,.6,jd,.055,.6,1.2),i&&Rt.ice(l);break;case"thaw":for(let o=0;o<24;o++){let c=Bt()*6.28,h=.6*Math.sqrt(Bt());ue.add(0,s+Math.sin(c)*h,r+.2,a+Math.cos(c)*h,(Bt()-.5)*.7,.5+.7*Bt(),(Bt()-.5)*.7,.6,.012,.9)}i&&Rt.crack(l);break;case"gulp":i&&Rt.gulp(l);break;case"spout":un.spark(s,r+.5,a,10,.1,tp,.05,1.8,1),i&&Rt.spout(l);break;case"snap":ue.burst(s,n.y+.3,a,30,.4,1.4),i&&(Rt.snap(),Oe("\uB098\uBB34\uD310\uC774 \uBD80\uB7EC\uC84C\uC5B4\uC694",1.3));break;case"over":i&&Cp();break}}ct.events.length=0}un.bang=i=>{Te==="play"&&Rt.bang(Ep(i.x),i.k)};var Pa=(i,t,e,n,s="")=>{let[a,r]=Cr(i,t,e),l=document.createElement("b");l.className="pop "+s,l.textContent=n,l.style.left=a+"px",l.style.top=r+"px",Tt("#pops").append(l),setTimeout(()=>l.remove(),1e3)},hu=ya(77);function np(){if(Te==="lobby"){for(let i of ct.p)if(i.on){let t=Ar(ct,i,.8,hu);if(t)for(let e of t)ct.act(e)}}return ct.step()}function oc(i,t){if(ye.on){ye.help();let n=ye.steps(t);for(let s=0;s<n&&np();s++)ye.stepped();return}La+=i;let e=0;for(;La>=Ki&&e++<14;)La-=Ki,np();e>=14&&(La=0)}var _e={pc:Tt("#pc"),bar:Tt("#hpb"),nx:Tt("#nx"),nk:Tt("#nk"),nh:Tt("#nh"),ns:Tt("#ns"),dir:Tt("#dir"),sh:Tt("#shn"),list:Tt("#ranks"),ring:Tt("#pay"),sun:Tt("#sun"),dial:Tt("#dial"),next:Tt("#next"),undo:Tt("#undo"),len:Tt("#len"),king:Tt("#king")},q_=Array.from({length:9},()=>{let i=document.createElement("i");return i.className="hp",i.innerHTML="<u></u>",Tt("#hps").append(i),i}),qs=document.createElement("i");qs.className="hp kb";qs.innerHTML="<u></u>";Tt("#hps").append(qs);var ip=0,sp=0,Da=99,Ws=1,yi=0,Mn=0,uu=!1,$l=0,Wh=0,jh=0;Tt("#dots").innerHTML=Array.from({length:10},(i,t)=>{let e=(-90+36*t)*Math.PI/180;return`<circle cx="${(44+35.5*Math.cos(e)).toFixed(1)}" cy="${(44+35.5*Math.sin(e)).toFixed(1)}" r="3.6"/>`}).join("");var X_=[...Tt("#dots").children],qh=[];function Y_(){let i=ct.order,t=ct.people>1;if(_e.list.hidden=!t,!!t){for(;qh.length<i.length;){let e=document.createElement("li");e.innerHTML="<i></i><span></span><b></b>",_e.list.append(e),qh.push(e)}qh.forEach((e,n)=>{let s=i[n];e.hidden=!s,s&&(e.className=Ir(s.id)?"me":"",e.firstChild.style.background=ba[s.id],we(e.children[1],Ms[s.id]),we(e.children[2],String(Math.round(s.score))))})}}var $_={left:"M20 20 6 6M6 15V6h9",right:"M4 20 18 6M9 6h9v9",cross:"M3 19l7-7M4 12h6v6M21 19l-7-7M20 12h-6v6",twin:"M12 21V9M6 14l6-6 6 6M7 6l5-4 5 4",three:"M6 15l6-5 6 5M6 9.500l6-5 6 5M6 20.500l6-5 6 5",king:"M12 22V4M4 12l8-9 8 9"},rp="M12 21V5M5 12l7-7 7 7";function Z_(i){let t=ct,e=Un(),n=t.t,s=t.W;if(Ws+=(t.hp-Ws)*Math.min(1,i*6),(ip-=i)<0){ip=.1;let r=Math.round(Ws*100);we(_e.pc,String(r)),_e.bar.style.transform=`scaleX(${Ws.toFixed(3)})`,_e.pc.parentNode.className="st"+(Ws<.4?" bad":Ws<.62?" mid":"");let l=s.findIndex(o=>o.hit>n);if(X_.forEach((o,c)=>o.setAttribute("class",l<0||c<l?"did":c===l?"now":"")),Y_(),_e.sun.style.transform=`rotate(${(Pe(n/s.at(-1).hit,0,1)*324).toFixed(1)}deg)`,_e.dial.classList.toggle("night",n>s.at(-1).hit*.86),l<0)we(_e.nx,"\uB9C8\uC9C0\uB9C9 \uD30C\uB3C4\uC608\uC694"),we(_e.nk,"\uB05D\uAE4C\uC9C0 \uBC84\uD168\uC694"),we(_e.nh,""),we(_e.ns,""),_e.dir.setAttribute("d",rp);else{let o=s[l],c=Math.max(0,Math.ceil(o.hit-n));we(_e.nx,`${l+1}\uBC88\uC9F8 \uD30C\uB3C4`),we(_e.nk,Ih[o.k]),we(_e.nh,pd[o.k]),we(_e.ns,String(c)),_e.dir.setAttribute("d",$_[o.k]??rp),_e.next.classList.toggle("soon",c<=5),_e.next.classList.toggle("king",o.k==="king")}we(_e.sh,String(e.shells)),Ua.forEach(({e:o,q:c})=>{c.sand||o.classList.toggle("no",e.shells<c.c)}),_e.undo.hidden=!e.jobs.length,Y.item>=0&&mp.classList.toggle("poor",e.shells<De[Y.item].c),J_(.1)}_e.ring.style.strokeDasharray=`${(Pe(e.pay/Ol,0,1)*100).toFixed(1)} 100`,t.parts.forEach((r,l)=>{let o=q_[l],c=r.hp>0&&r.hp<.9&&r.hurt>0;if(r.show=Math.max(0,Math.min(1.6,(r.show??0)+(c?i*8:-i))),r.show<=0){o.style.display="none";return}let[h,d]=Cr(ne+r.x,r.base+r.H*(.35+.65*r.hp)+.12,Nt+r.z);o.style.display="",o.style.opacity=Math.min(1,r.show),o.style.transform=`translate(${h.toFixed(1)}px,${d.toFixed(1)}px)`,o.firstChild.style.transform=`scaleX(${r.hp.toFixed(2)})`,o.className="hp"+(r.hp<.4?" bad":"")});let a=t.crabs.find(r=>r.k===2&&r.st<5);if(a){let[r,l]=Cr(a.x,ic(a.x,a.z)+.62,a.z);qs.style.display="",qs.style.transform=`translate(${r.toFixed(1)}px,${l.toFixed(1)}px)`,qs.firstChild.style.transform=`scaleX(${Pe(a.hp/a.max,0,1).toFixed(3)})`}else qs.style.display="none";if(Y.L&&Y.way>.08||Y.ghost){let[r,l]=Cr(Y.x,ic(Y.x,Y.z)+.1,Y.z),o=Y.ghost?sc():null;_e.len.hidden=!1,_e.len.style.transform=`translate(${Pe(r,84,ai-84).toFixed(0)}px,${Math.max(110,l-(Y.ghost?74:58)).toFixed(0)}px) translate(-50%,-50%)`;let c=Y.L?`${Y.way.toFixed(1)} m`:o?`${De[Y.item].n} ${"\u2605".repeat(o.lv+1)}`:De[Y.item].n,h=Y.L?["\uC190\uC744 \uB5BC\uBA74 \uC313\uC544\uC694","\uC190\uC744 \uB5BC\uBA74 \uD30C\uC694","\uC190\uC744 \uB5BC\uBA74 \uB2E4\uC838\uC694"][Y.tool]:e.shells<Na()?`\uC870\uAC1C ${Na()-e.shells}\uAC1C \uBD80\uC871`:ec()?o?`\uC190\uC744 \uB5BC\uBA74 \uD0A4\uC6CC\uC694 \xB7 \uC870\uAC1C ${Na()}`:"\uC190\uC744 \uB5BC\uBA74 \uB193\uC544\uC694":De[Y.item].sea?"\uBC14\uB2E4 \uC704\uB85C \uC62E\uACA8\uC694":"\uB2E4\uB978 \uC790\uB9AC\uB85C \uC62E\uACA8\uC694";we(_e.len.firstChild,c),we(_e.len.lastChild,h),_e.len.classList.toggle("no",Y.ghost&&!ec())}else _e.len.hidden=!0;if(n<0||ye.on&&t.n===0){let r=Math.ceil(-(ye.on?ye.time():n));r!==Da&&r>0&&r<4&&(Da=r,Tt("#cd").hidden=!1,we(Tt("#cd"),String(r)),Rt.beep(!1))}else Da<99&&(Da=99,Tt("#cd").hidden=!0,Rt.beep(!0))}function J_(i){let t=ct,e=Un(),n=t.wave<0||t.t>t.W[t.wave].hit+1.5;if(Mn+=i,t.crabs.some(r=>r.st===2)&&e.crabs<3){_i("\uAC8C\uB97C \uD1A1\uD1A1 \uB20C\uB7EC \uCAD3\uC544\uB0B4\uC138\uC694!");return}if(uu){_i("");return}let a=()=>{yi++,Mn=0,jh=Y.put??0};if(yi===0)_i(Y.L?"\uC190\uC744 \uB5BC\uBA74 \uBCBD\uC774 \uC313\uC5EC\uC694":"\uC810\uC120\uC744 \uB530\uB77C \uC190\uAC00\uB77D\uC73C\uB85C \uADF8\uC5B4 \uBCF4\uC138\uC694"),(e.built>.05||e.jobs.length||Mn>24)&&a();else if(yi===1)_i(Mn>1.2?Y.tab===0?"\uC870\uAC1C\uB85C \u2018\uBB3C\uB9C9\uC774\u2019\uC5D0\uC11C \uD558\uB098 \uACE8\uB77C \uBCF4\uC138\uC694":Y.item<0?"\uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uAC78 \uD558\uB098 \uB204\uB974\uC138\uC694":Nr().free?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uC368\uC694":"\uB193\uACE0 \uC2F6\uC740 \uACF3\uC744 \uB204\uB974\uC138\uC694":""),((Y.put??0)>jh||Mn>26)&&a();else if(yi===2)_i(n&&Mn>1.5?t.shells.length&&Mn>6?"\uB5A0\uBC00\uB824 \uC628 \uC870\uAC1C\uB294 \uB20C\uB7EC\uC11C \uC8FC\uC6B0\uC138\uC694":"\uC870\uAC1C\uB294 \uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC800\uC808\uB85C \uBAA8\uC5EC\uC694":""),Mn>11&&a();else if(yi===3)_i(n&&Mn>2?"\uBC18\uC9DD\uC774\uB294 \uBAA8\uB798\uB97C \u2018\uD30C\uAE30\u2019\uB85C \uD30C\uBA74 \uC870\uAC1C\uAC00 \uB098\uC640\uC694":""),Mn>12&&a();else if(yi===4)_i(n&&Mn>5?"\uAC19\uC740 \uAC78 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uB354 \uD06C\uACE0 \uC138\uC838\uC694":""),Mn>13&&a();else if(yi===5){let r=t.parts.some(l=>l.hp>0&&l.hp<.8);_i(r?"\uAE4E\uC778 \uC131\uBCBD\uC5D0 \uC120\uC744 \uADF8\uC73C\uBA74 \uB2E4\uC2DC \uACE0\uCCD0\uC838\uC694":""),r?Mn>7&&(a(),ji.set("cs-ok2",1)):Mn=0}else _i("")}function K_(i){let t=ct,e=t.s,n=Te==="play";if((sp-=i)>0)return;sp=.07;let s=0,a=0,r=0,l=0,o=0;for(let h=60;h<176;h+=5)for(let d=4;d<142;d+=6){let u=h*146+d,m=e.h[u];if(m<.004)continue;let v=.5*(e.v[u]+e.v[u-146]),x=Math.min(m,.2)*Math.abs(v);v>.25?(a+=x,l-=x*(d-72)/72,o+=x):v<-.2&&(r+=x),s+=e.hit[u]}a=Pe(a/9,0,1),r=Pe(r/9,0,1);let c=0;for(let h of t.K){let d=(t.t-h.t-3.6)/(h.w+.7);c=Math.max(c,h.H/.32*Math.exp(-d*d))}if($l+=(Pe(c,0,1)-$l)*.3,Te==="play"&&Rt.sea($l*.85,a,r,o>0?l/o:0),Wh-=.07,n&&s>.9&&Wh<0){Wh=.5+.4*Bt();let h=Pe(s/7,.15,1);Rt.splash(h,o>0?l/o:0),ut.shake=Math.max(ut.shake,.3+.62*h*(.5+$l))}}function Ap(i){Rt.start(),ct=new Sr({sea:$n.sea,...i}),Te="play",document.body.className="play",uu=!ns&&!!ji.get("cs-ok2"),Rp(),Q_(),Pr(),ut.first=!1}var Q_=()=>{ut.first=!0,lu(0);let i=ru.clone(),t=au.clone();iu.set(i.x+1.8,i.y*.55,i.z+3.4),su.set(t.x,t.y+.2,t.z+.8),ut.ease=1};function Rp(){$n.fresh(ct),Zh.names(Ms),La=0,ut.first=!0,ut.end=ut.shake=0,bp(),Y.tool=0,Y.ghost=!1,Y.L=Y.sent=null,Y.put=jh=0,Y.x=.4,Y.z=.1,Lr(0,!0),Da=99,yi=Mn=0,Ws=ct.hp,Tt("#cd").hidden=!0,Tt("#end").hidden=!0,Tt("#say").classList.remove("on"),Kh=0,Tt("#pops").textContent="";for(let i of cu){i.lift=void 0;let t=ct.p[i.id];i.x=t.x,i.z=t.z}Tt("#lvn").textContent=`${ct.level}\uB2E8\uACC4`,Mi.clear(),ri=null}function fu(){Ms=eu,Ap({seed:ns?window.SEED??5:Bt()*1e9|0,me:0,humans:1,level:Fn})}function Fr(){Ms=eu,ct=new Sr({sea:$n.sea,seed:ns?3:Bt()*1e9|0,me:-1,humans:3,level:1}),j_(ct),ct.n=Math.round(11.2/Ki),Te="lobby",document.body.className="lobby",Rp(),Rt.quiet(),ut.shot=-1,du()}function j_(i){let t=i.s.x,e=(a,r)=>[(a- -4.5)*16+.5,(r+8)*16+.5],n=[];for(let a=0;a<=64;a++){let r=a/64*2-1,l=Math.abs(r);n.push([l>.62?Math.sign(r)*(1.72+.1*Math.sin((l-.62)*6)):r/.62*1.72,l>.62?Nt-1.66+(l-.62)/.38*1.6:Nt-1.86+(r/.62)**4*.2])}for(let a=0;a<3;a++)for(let[r,l]of n){let[o,c]=e(r,l);t.pile(o,c,3.3,.0062,.4),a===2&&t.pat(o,c,3.6,.35)}for(let[a,r,l,o]of zh(n)){let c=i.at(a,r);i.blocks.push({id:i.no++,x:a,z:r,dx:l,dz:o,n:-900,p:0,firm:1,low:0,top:i.s.b[c]-i.s.b0[c]})}i.n=5400;let s=i.p[0];for(let[a,r,l]of[["penguin",.18,-.02],["lamp",-1.36,-.02],["lamp",1.3,.02],["squid",-.75,.1],["pearl",.98,.22],["duck",.98,-.95],["tetra",-.52,-.92],["tetra",.3,-1.02],["coral",-1.45,-1.25],["coral",1.72,-1.15],["turtle",-2.05,.9],["whale",-.6,-2.9],["clam",1.62,.95]])s.shells=60,i.act({k:"i",p:0,i:ks[a],x:li(r),z:li(l),a:0});for(let a of i.items)a.n=-900,a.k==="coral"&&(a.full=.95);i.slow();for(let a of i.p)a.on&&(a.shells=9);i.events.length=0}function Cp(){let i=ct;rc(),Mp(),ut.end=.001,_i(""),_e.len.hidden=!0,document.body.classList.add("over"),i.won?(Rt.win(),Oe("\uC131\uC744 \uC9C0\uCF1C \uB0C8\uC5B4\uC694!",2.4,!0),Pn([40,60,40,60,120]),i.level+1>ts&&i.level<=30&&(ts=i.level+1,ji.set("cs-best",ts)),Fn=Math.min(ts,i.level+1)):(Rt.lose(),Rt.fall(1),ut.shake=1.4,Oe("\uD30C\uB3C4\uAC00 \uC131\uC744 \uC0BC\uCF30\uC5B4\uC694",2.6,!0),Pn([140,60,200]),Fn=i.level),setTimeout(()=>{ct!==i||Te!=="play"||(Tt("#end").hidden=!1,Pp())},3200)}function Pp(){let i=ct,t=Un(),e=i.order,n=i.people>1,s=c=>`\uBCBD ${(c.built*13).toFixed(1)} m`;Tt("#et").textContent=i.won?"\uC131\uC744 \uC9C0\uCF1C \uB0C8\uC5B4\uC694!":`${i.wave+1}\uBC88\uC9F8 \uD30C\uB3C4\uC5D0 \uBB34\uB108\uC84C\uC5B4\uC694`,Tt("#stars").hidden=!i.won,[...Tt("#stars").children].forEach((c,h)=>c.classList.toggle("on",h<i.stars)),Tt("#es").textContent=i.won?`${i.level}\uB2E8\uACC4 \xB7 \uC131 ${Math.round(i.hp*100)}% \uB0A8\uC74C`:`${i.level}\uB2E8\uACC4 \xB7 \uC655\uD30C\uB3C4\uAE4C\uC9C0 ${10-i.wave-1||"\uD55C \uAC78\uC74C"}${10-i.wave-1?"\uBC88 \uB0A8\uC558\uC5B4\uC694":" \uB0A8\uC558\uC5B4\uC694"}`,Tt("#list").hidden=!n,Tt("#facts").hidden=n,Tt("#facts").innerHTML=[["\uC313\uC740 \uBCBD",`${(t.built*13).toFixed(1)} m`],["\uBAA8\uC740 \uC870\uAC1C",`${t.found}\uAC1C`],["\uBB3C\uB9AC\uCE5C \uAC8C",`${t.crabs}\uB9C8\uB9AC`]].map(([c,h])=>`<li><b>${h}</b>${c}</li>`).join(""),n&&Tt("#list").replaceChildren(...e.map((c,h)=>{let d=document.createElement("li");Ir(c.id)&&(d.className="me");let u=document.createElement("b"),m=document.createElement("i"),v=document.createElement("span"),x=document.createElement("small"),f=document.createElement("u");return u.textContent=h+1,m.style.background=ba[c.id],v.textContent=Ms[c.id]+(Ir(c.id)&&ye.on?" (\uB098)":""),x.textContent=s(c),f.textContent=Math.round(c.score)+"\uC810",d.append(u,m,v,x,f),d}));let[a,r,l]=ye.on?ye.words(i.won):["\uAC8C\uC784 \uACE0\uB974\uAE30",i.won?"\uB2E4\uC74C \uB2E8\uACC4":"\uB2E4\uC2DC \uD558\uAE30",!0],o=Tt("#again");we(Tt("#home"),a),we(o,r),o.disabled=!l}var du=()=>{Fn=Pe(Fn,1,ts),Tt("#lvt").textContent=`${Fn}\uB2E8\uACC4`,Tt("#lvd").disabled=Fn<=1,Tt("#lvu").disabled=Fn>=ts,Tt("#lvl").hidden=ts<2};Tt("#lvd").onclick=()=>{Fn--,du(),Rt.start(),Rt.tap()};Tt("#lvu").onclick=()=>{Fn++,du(),Rt.start(),Rt.tap()};Tt("#go").onclick=fu;Tt("#again").onclick=()=>ye.on?ye.again():fu();Tt("#back").onclick=()=>ye.on?ye.back():Fr();Tt("#home").onclick=()=>ye.on?ye.home():Fr();Tt("#eye").onclick=()=>{Rt.start(),Rt.tap(),ou(ut.mode+1)};Tt("#snd").onclick=()=>{Rt.start();let i=Rt.toggle();Tt("#snd").classList.toggle("mute",!i),Tt("#snd").setAttribute("aria-label",i?"\uC18C\uB9AC \uB044\uAE30":"\uC18C\uB9AC \uCF1C\uAE30")};Tt("#photo").onclick=async()=>{Dr(0);let i=await new Promise(n=>ys.toBlob(n,"image/jpeg",.93));if(!i)return;let t=new File([i],"\uB0B4 \uBAA8\uB798\uC131.jpg",{type:"image/jpeg"});try{if(navigator.canShare?.({files:[t]})){await navigator.share({files:[t],title:"\uBAA8\uB798\uC131 \uC9C0\uD0A4\uAE30"});return}}catch(n){if(n.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="\uB0B4 \uBAA8\uB798\uC131.jpg",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),9e3)};var ye=Xd({game:()=>ct,say:(i,t=2)=>Oe(i,t,!0),color:i=>ba[i],level:()=>Fn,exit:Fr,run:()=>{oc(0,performance.now())},enter(i){Ms=ye.names,Fn=i.level,Ap(i)}}),tu=0,Ia=0,Zl=0,ap=0,op=6;document.addEventListener("visibilitychange",()=>{document.hidden&&(Rt.quiet(),rc())});setInterval(()=>{document.hidden&&ye.on&&(oc(0,performance.now()),ct.events=ct.events.filter(i=>i.k==="over"||i.k==="part"),Tp(),ye.pump())},250);var Fa=(i,t)=>{if($h+=i,oc(i,t),Tp(),Te==="play")if(K_(i),ut.end)Rt.work(0,!1,i),!Tt("#end").hidden&&ye.on&&(ap-=i)<0&&(ap=.6,Pp());else{Z_(i);let e=Un();Rt.work(e.t,e.act,i),(op-=i)<0&&(op=14+18*Bt(),Rt.gull(.4+.4*Bt(),Bt()*1.6-.8))}else(ct.done&&ct.t>(ct.won?ct.end+6:ct.fell+5)||Te==="lobby"&&ct.t>190)&&Fr()};function pu(i){requestAnimationFrame(pu);let t=(i-tu)/1e3;if(tu=i,t>.5||t<=0){ye.on&&Fa(.016,i);return}let e=Math.min(t,.05);if(Fa(e,i),Dr(e),ye.pump(),Ia=t>.0225?Ia+1:Math.max(0,Ia-.6),Zl=t<.0125?Zl+1:0,Ia>40&&Yn>.7){Yn=Math.max(.7,Yn*.86),Ia=0;let n=Yn<.95?2:Yn<Jl*.8?3:4;n<Yh&&_s.setFine(Yh=n),Pr()}else Zl>900&&Yn<Jl&&(Yn=Math.min(Jl,Yn*1.12),Zl=0,Pr())}function t1(){let i=[];for(let t of[$n.scene,_s.quick,_s.tops])t?.traverse(e=>{let n=e.geometry;if(!n)return;let s=e.visible,a=e.frustumCulled,r=n.isInstancedBufferGeometry?n.instanceCount:-1;i.push(()=>{e.visible=s,e.frustumCulled=a,r>=0&&(n.instanceCount=r)}),e.visible=!0,e.frustumCulled=!1,r===0&&(n.instanceCount=1)});_s.old=!0,_s.update(),Xh.draw($n.scene,ke,{sun:zi(),focus:[1,9,1,1]}),i.forEach(t=>t()),_s.old=!0,Xh.first=!0}Fr();Pr();addEventListener("resize",Pr);!ns&&Ql.extensions.has("KHR_parallel_shader_compile")&&await Promise.race([Promise.all([$n.scene,_s.quick,_s.tops].map(i=>Ql.compileAsync(i,ke))),new Promise(i=>setTimeout(i,12e3))]).catch(()=>{});Dr(0);t1();Dr(0);Tt("#load").classList.add("off");var e1=(i=.7)=>{let t=Un();if(Te!=="play"||!t?.on||ut.end)return;let e=Ar(ct,t,i,hu);e&&Oi(e)};L_&&(window.T={auto:e1,S:$n,U:At,MP:ye,Game:Sr,SHOP:De,KIND_OF:ks,hand:Y,view:ut,look:ou,sound:Rt,tab:Lr,tool:Jh,take:xp,order:Oi,HUES:Vs,say:Oe,tip:_i,get game(){return ct},get page(){return Te},get names(){return Ms},get fine(){return Yh},get pr(){return Yn},set pr(i){Yn=i,Pr()},get level(){return Fn},set level(i){Fn=i,ts=Math.max(ts,i)},get lesson(){return yi},set lesson(i){yi=i,Mn=0},start:fu,lobby:Fr,step:oc,flow:Fa,draw:Dr,finish:Cp,buy(i,t=0,e=0,n=0){Un().shells=60,Oi({k:"i",p:ct.me,i:ks[i],x:li(t),z:li(e),a:n})},line(i,t){Oi(t.map(([e,n],s)=>({k:"l",p:ct.me,t:i,f:s===0?0:s===t.length-1?2:1,x:li(e),z:li(n)})))},spot:Cr,run(i,t=1/60,e=0){for(let n=0;n<i;n+=t){if(e&&Te==="play"){for(let s of ct.p)if(s.on&&(!ye.on||Ir(s.id))){let a=Ar(ct,s,e,hu);a&&Oi(a)}}Fa(t,performance.now()),lu(t),wp(t),ue.sea(ct,t),ue.update(ct,t)}},shot(i=1/60){Fa(i,performance.now()),Dr(i)},frame:pu});ns||requestAnimationFrame(i=>{tu=i,requestAnimationFrame(pu)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
