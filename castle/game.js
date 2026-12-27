var sf=0,Wc=1,rf=2;var aa=1,af=2,_r=3,Ii=0,In=1,ln=2,ei=0,yr=1,qc=2,Xc=3,Yc=4,cn=5;var Os=100,of=101,lf=102,cf=103,Wo=104,Xn=200,Ue=201,hf=202,uf=203,oa=204,ni=205,ff=206,df=207,pf=208,mf=209,gf=210,xf=211,vf=212,_f=213,yf=214,go=0,xo=1,vo=2,cr=3,_o=4,yo=5,hr=6,Mo=7,$c=0,Mf=1,bf=2,ii=0,Zc=1,Jc=2,Kc=3,Qc=4,jc=5,th=6,eh=7;var nh=300,Yi=301,ps=302,la=303,ca=304,Ti=1e3,zn=1001,bo=1002,Fe=1003,qo=1004;var ih=1005;var we=1006,Sf=1007;var Ln=1008;var Yn=1009,sh=1010,rh=1011,Mr=1012,Xo=1013,$n=1014,si=1015,dn=1016,Yo=1017,$o=1018,Bs=1020,ah=35902,oh=35899,lh=1021,ch=1022,Ge=1023,Ai=1026,Li=1027,hh=1028,Zo=1029,Dn=1030,Jo=1031;var Ko=1033,ha=33776,ua=33777,fa=33778,da=33779,Qo=35840,jo=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,al=37489,pa=37490,ol=37491,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,vl=37818,_l=37819,yl=37820,Ml=37821,bl=36492,Sl=36494,wl=36495,El=36283,Tl=36284,ma=36285,Al=36286;var Gr=2300,So=2301,po=2302,zc=2303,Oc=2400,Bc=2401,kc=2402;var wf=3200;var uh=0,Ef=1,$i="",Rn="srgb",Ns="srgb-linear",Wr="linear",xe="srgb";var mo=7680;var Tf=519,Af=512,Rf=513,Cf=514,fh=515,Pf=516,If=517,dh=518,ph=519,Lf=35044,ri=35048;var ga="300 es",ti=2e3,qr=2001;function Gp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Wp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wp.Float16Array=Float16Array);function qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Df(){let i=Xr("canvas");return i.style.display="block",i}var Iu={},ur=null;function mh(...i){let t="THREE."+i.shift();ur?ur("log",t,...i):console.log(t,...i)}function Nf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=Nf(i);let t="THREE."+i.shift();if(ur)ur("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=Nf(i);let t="THREE."+i.shift();if(ur)ur("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ei(...i){let t=i.join(" ");t in Iu||(Iu[t]=!0,qt(...i))}function Ff(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}var Uf={[go]:go,[vo]:hr,[_o]:_o,[cr]:yo,[xo]:xo,[hr]:vo,[Mo]:Mo,[yo]:cr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pc=Math.PI/180,wo=180/Math.PI;function xa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function Xp(i,t){return(i%t+t)%t}function mc(i,t,e){return(1-e)*i+e*t}function Rl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $p(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=a[r+0],m=a[r+1],v=a[r+2],x=a[r+3];if(f!==x||l!==u||c!==m||h!==v){let d=l*u+c*m+h*v+f*x;d<0&&(u=-u,m=-m,v=-v,x=-x,d=-d);let p=1-o;if(d<.9995){let _=Math.acos(d),S=Math.sin(_);p=Math.sin(p*_)/S,o=Math.sin(o*_)/S,l=l*p+u*o,c=c*p+m*o,h=h*p+v*o,f=f*p+x*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+v*o,f=f*p+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,a,r){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=a[r],u=a[r+1],m=a[r+2],v=a[r+3];return t[e]=o*v+h*f+l*m-c*u,t[e+1]=l*v+h*u+c*f-o*m,t[e+2]=c*v+h*m+o*u-l*f,t[e+3]=h*v-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(a/2),u=l(n/2),m=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=u*h*f+c*m*v,this._y=c*m*f-u*h*v,this._z=c*h*v+u*m*f,this._w=c*h*f-u*m*v;break;case"YXZ":this._x=u*h*f+c*m*v,this._y=c*m*f-u*h*v,this._z=c*h*v-u*m*f,this._w=c*h*f+u*m*v;break;case"ZXY":this._x=u*h*f-c*m*v,this._y=c*m*f+u*h*v,this._z=c*h*v+u*m*f,this._w=c*h*f-u*m*v;break;case"ZYX":this._x=u*h*f-c*m*v,this._y=c*m*f+u*h*v,this._z=c*h*v-u*m*f,this._w=c*h*f+u*m*v;break;case"YZX":this._x=u*h*f+c*m*v,this._y=c*m*f+u*h*v,this._z=c*h*v-u*m*f,this._w=c*h*f-u*m*v;break;case"XZY":this._x=u*h*f-c*m*v,this._y=c*m*f-u*h*v,this._z=c*h*v+u*m*f,this._w=c*h*f+u*m*v;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(a-c)*m,this._z=(r-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(a+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(a-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(r-s)/m,this._x=(a+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),h=2*(o*e-a*s),f=2*(a*n-r*e);return this.x=e+l*c+r*f-o*h,this.y=n+l*h+o*c-a*f,this.z=s+l*f+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gc.copy(this).projectOnVector(t),this.sub(gc)}reflect(t){return this.sub(gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new G,Lu=new Pn,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],v=n[8],x=s[0],d=s[3],p=s[6],_=s[1],S=s[4],b=s[7],E=s[2],M=s[5],g=s[8];return a[0]=r*x+o*_+l*E,a[3]=r*d+o*S+l*M,a[6]=r*p+o*b+l*g,a[1]=c*x+h*_+f*E,a[4]=c*d+h*S+f*M,a[7]=c*p+h*b+f*g,a[2]=u*x+m*_+v*E,a[5]=u*d+m*S+v*M,a[8]=u*p+m*b+v*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*r-o*c,u=o*l-h*a,m=c*a-r*l,v=e*f+n*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*r)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*a-o*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(t,e)),this}rotate(t){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xc=new Yt,Du=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zp(){let i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===xe&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xe&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}var le=Zp();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=Xr("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=qi(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jp=0,fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=xa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(vc(s[r].image)):a.push(vc(s[r]))}else a=vc(s);n.url=a}return e||(t.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Kp=0,_c=new G,fn=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,a=we,r=Ln,o=Ge,l=Yn,c=i.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=xa(),this.name="",this.source=new fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=nh;fn.DEFAULT_ANISOTROPY=1;var ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],v=l[9],x=l[2],d=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(v-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(v+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(m+1)/2,E=(p+1)/2,M=(h+u)/4,g=(f+x)/4,y=(v+d)/4;return S>b&&S>E?S<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(S),s=M/n,a=g/n):b>E?b<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(b),n=M/s,a=y/s):E<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),n=g/a,s=y/a),this.set(n,s,a,e),this}let _=Math.sqrt((d-v)*(d-v)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(d-v)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},To=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:we,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e),this.textures=[];let s=n.count;for(let a=0;a<s;a++)this.textures[a]=new fn({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:we,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends To{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var de=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,a,r,o,l,c,h,f,u,m,v,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,h,f,u,m,v,x,d)}set(t,e,n,s,a,r,o,l,c,h,f,u,m,v,x,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=v,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),a=1/Js.setFromMatrixColumn(t,1).length(),r=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let u=r*h,m=r*f,v=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+v*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=v+m*c,e[10]=r*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,v=c*h,x=c*f;e[0]=u+x*o,e[4]=v*o-m,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-o,e[2]=m*o-v,e[6]=x+u*o,e[10]=r*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,v=c*h,x=c*f;e[0]=u-x*o,e[4]=-r*f,e[8]=v+m*o,e[1]=m+v*o,e[5]=r*h,e[9]=x-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){let u=r*h,m=r*f,v=o*h,x=o*f;e[0]=l*h,e[4]=v*c-m,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=m*c-v,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){let u=r*l,m=r*c,v=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=v*f+m,e[1]=f,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+v,e[10]=u-x*f}else if(t.order==="XZY"){let u=r*l,m=r*c,v=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=r*h,e[9]=m*f-v,e[2]=v*f-m,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qp,t,jp)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),as.crossVectors(n,Hn),as.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),as.crossVectors(n,Hn)),as.normalize(),Va.crossVectors(Hn,as),s[0]=as.x,s[4]=Va.x,s[8]=Hn.x,s[1]=as.y,s[5]=Va.y,s[9]=Hn.y,s[2]=as.z,s[6]=Va.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],v=n[2],x=n[6],d=n[10],p=n[14],_=n[3],S=n[7],b=n[11],E=n[15],M=s[0],g=s[4],y=s[8],C=s[12],R=s[1],P=s[5],L=s[9],D=s[13],F=s[2],U=s[6],q=s[10],k=s[14],st=s[3],K=s[7],rt=s[11],St=s[15];return a[0]=r*M+o*R+l*F+c*st,a[4]=r*g+o*P+l*U+c*K,a[8]=r*y+o*L+l*q+c*rt,a[12]=r*C+o*D+l*k+c*St,a[1]=h*M+f*R+u*F+m*st,a[5]=h*g+f*P+u*U+m*K,a[9]=h*y+f*L+u*q+m*rt,a[13]=h*C+f*D+u*k+m*St,a[2]=v*M+x*R+d*F+p*st,a[6]=v*g+x*P+d*U+p*K,a[10]=v*y+x*L+d*q+p*rt,a[14]=v*C+x*D+d*k+p*St,a[3]=_*M+S*R+b*F+E*st,a[7]=_*g+S*P+b*U+E*K,a[11]=_*y+S*L+b*q+E*rt,a[15]=_*C+S*D+b*k+E*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],v=t[3],x=t[7],d=t[11],p=t[15],_=l*m-c*u,S=o*m-c*f,b=o*u-l*f,E=r*m-c*h,M=r*u-l*h,g=r*f-o*h;return e*(x*_-d*S+p*b)-n*(v*_-d*E+p*M)+s*(v*S-x*E+p*g)-a*(v*b-x*M+d*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-n*(a*h-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],v=t[12],x=t[13],d=t[14],p=t[15],_=e*o-n*r,S=e*l-s*r,b=e*c-a*r,E=n*l-s*o,M=n*c-a*o,g=s*c-a*l,y=h*x-f*v,C=h*d-u*v,R=h*p-m*v,P=f*d-u*x,L=f*p-m*x,D=u*p-m*d,F=_*D-S*L+b*P+E*R-M*C+g*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/F;return t[0]=(o*D-l*L+c*P)*U,t[1]=(s*L-n*D-a*P)*U,t[2]=(x*g-d*M+p*E)*U,t[3]=(u*M-f*g-m*E)*U,t[4]=(l*R-r*D-c*C)*U,t[5]=(e*D-s*R+a*C)*U,t[6]=(d*b-v*g-p*S)*U,t[7]=(h*g-u*b+m*S)*U,t[8]=(r*L-o*R+c*y)*U,t[9]=(n*R-e*L-a*y)*U,t[10]=(v*M-x*b+p*_)*U,t[11]=(f*b-h*M-m*_)*U,t[12]=(o*C-r*P-l*y)*U,t[13]=(e*P-n*C+s*y)*U,t[14]=(x*S-v*E-d*_)*U,t[15]=(h*E-f*S+u*_)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,f=o+o,u=a*c,m=a*h,v=a*f,x=r*h,d=r*f,p=o*f,_=l*c,S=l*h,b=l*f,E=n.x,M=n.y,g=n.z;return s[0]=(1-(x+p))*E,s[1]=(m+b)*E,s[2]=(v-S)*E,s[3]=0,s[4]=(m-b)*M,s[5]=(1-(u+p))*M,s[6]=(d+_)*M,s[7]=0,s[8]=(v+S)*g,s[9]=(d-_)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();a<0&&(r=-r),mi.copy(this);let c=1/r,h=1/o,f=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,e.setFromRotationMatrix(mi),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=ti,l=!1){let c=this.elements,h=2*a/(e-t),f=2*a/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),v,x;if(l)v=a/(r-a),x=r*a/(r-a);else if(o===ti)v=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===qr)v=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=ti,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),v,x;if(l)v=1/(r-a),x=r/(r-a);else if(o===ti)v=-2/(r-a),x=-(r+a)/(r-a);else if(o===qr)v=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Js=new G,mi=new de,Qp=new G(0,0,0),jp=new G(1,1,1),as=new G,Va=new G,Hn=new G,Fu=new de,Uu=new Pn,Ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t0=0,zu=new G,Ks=new Pn,Bi=new de,Ga=new G,Br=new G,e0=new G,n0=new Pn,Ou=new G(1,0,0),Bu=new G(0,1,0),ku=new G(0,0,1),Hu={type:"added"},i0={type:"removed"},Qs={type:"childadded",child:null},yc={type:"childremoved",child:null},Mc=!0,bc=!0,Pi=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Ci,n=new Pn,s=new G(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Yt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Mc,this.matrixWorldAutoUpdate=bc,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Ou,t)}rotateY(t){return this.rotateOnAxis(Bu,t)}rotateZ(t){return this.rotateOnAxis(ku,t)}translateOnAxis(t,e){return zu.copy(t).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ou,t)}translateY(t){return this.translateOnAxis(Bu,t)}translateZ(t){return this.translateOnAxis(ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Br,Ga,this.up):Bi.lookAt(Ga,Br,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hu),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(i0),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hu),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,e0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,n0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),u=r(t.skeletons),m=r(t.animations),v=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc=t}};Pi.DEFAULT_UP=new G(0,1,0);var Ds=class extends Pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),p=this._getHandJoint(c,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,v=.005;c.inputState.pinching&&u>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ds;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Xp(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Sc(r,a,t+1/3),this.g=Sc(r,a,t),this.b=Sc(r,a,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Rn){function n(a){a!==void 0&&parseFloat(a)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let n=zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return le.workingToColorSpace(vn.copy(this),t),Math.round(re(vn.r*255,0,255))*65536+Math.round(re(vn.g*255,0,255))*256+Math.round(re(vn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,a=vn.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Rn){le.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Rs),gi.s===0&&(gi.h=Rs.h),Rs.s===0&&(Rs.h=gi.h);let n=mc(gi.h,Rs.h,e),s=mc(gi.s,Rs.s,e),a=mc(gi.l,Rs.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new ce;ce.NAMES=zf;var Gn=class extends Pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new G,ki=new G,wc=new G,Hi=new G,js=new G,tr=new G,Vu=new G,Ec=new G,Tc=new G,Ac=new G,Rc=new ie,Cc=new ie,Pc=new ie,$r=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){xi.subVectors(s,e),ki.subVectors(n,e),wc.subVectors(t,e);let r=xi.dot(xi),o=xi.dot(ki),l=xi.dot(wc),c=ki.dot(ki),h=ki.dot(wc),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,v=(r*h-o*l)*u;return a.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Hi.x),l.addScaledVector(r,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return Rc.setScalar(0),Cc.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Pc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Rc,a.x),r.addScaledVector(Cc,a.y),r.addScaledVector(Pc,a.z),r}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),ki.subVectors(t,e),xi.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),xi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,a=this.c,r,o;js.subVectors(s,n),tr.subVectors(a,n),Ec.subVectors(t,n);let l=js.dot(Ec),c=tr.dot(Ec);if(l<=0&&c<=0)return e.copy(n);Tc.subVectors(t,s);let h=js.dot(Tc),f=tr.dot(Tc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(n).addScaledVector(js,r);Ac.subVectors(t,a);let m=js.dot(Ac),v=tr.dot(Ac);if(v>=0&&m<=v)return e.copy(a);let x=m*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(tr,o);let d=h*v-m*f;if(d<=0&&f-h>=0&&m-v>=0)return Vu.subVectors(a,s),o=(f-h)/(f-h+(m-v)),e.copy(s).addScaledVector(Vu,o);let p=1/(d+x+u);return r=x*p,o=u*p,e.copy(n).addScaledVector(js,r).addScaledVector(tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hs=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,vi):vi.fromBufferAttribute(a,r),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),qa.subVectors(this.max,kr),er.subVectors(t.a,kr),nr.subVectors(t.b,kr),ir.subVectors(t.c,kr),!Ic(r0,er,nr,ir,qa)))return!1;os.subVectors(nr,er),ls.subVectors(ir,nr),Cs.subVectors(er,ir);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Cs.z,Cs.y,os.z,0,-os.x,ls.z,0,-ls.x,Cs.z,0,-Cs.x,-os.y,os.x,0,-ls.y,ls.x,0,-Cs.y,Cs.x,0];return Ic(e,er,nr,ir,qa)?(Xa.crossVectors(os,ls),e=[Xa.x,Xa.y,Xa.z],Ic(e,er,nr,ir,qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new G,new G,new G,new G,new G,new G,new G,new G],vi=new G,Wa=new hs,er=new G,nr=new G,ir=new G,os=new G,ls=new G,Cs=new G,kr=new G,qa=new G,Xa=new G,Ps=new G,r0=[1,0,0,0,1,0,0,0,1];function Ic(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ps.fromArray(i,a);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xe=new G,Ya=new Bt,a0=0,Be=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lf,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$p(t,this.array)}};var Zr=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jr=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ke=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},o0=new hs,Hr=new G,Lc=new G,mr=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):o0.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Lc)),this.expandByPoint(Hr.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},l0=0,jn=new de,Dc=new Pi,sr=new G,Vn=new hs,Vr=new hs,Si=new G,$a=new G,Za=new G,Ve=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gp(t)?Jr:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Yt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let a=e[n];Vn.setFromBufferAttribute(a),this.morphTargetsRelative?($a.addVectors(this.boundingBox.min,Vn.min),Za.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint($a),this.boundingBox.expandByPoint(Za)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){let o=e[a];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?($a.addVectors(Vn.min,Vr.min),Za.addVectors(Vn.max,Vr.max),Vn.expandByPoint($a),Vn.expandByPoint(Za)):(Vn.expandByPoint(Vr.min),Vn.expandByPoint(Vr.max))}Vn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Si.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Si));if(e)for(let a=0,r=e.length;a<r;a++){let o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Si.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(t,c),Si.add(sr)),s=Math.max(s,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,a=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new G,l[C]=new G;let h=new G,f=new G,u=new G,m=new Bt,v=new Bt,x=new Bt,d=new G,p=new G;function _(C,R,P){c[C]=c[R]=c[P]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),m.fromBufferAttribute(a,C),v.fromBufferAttribute(a,R),x.fromBufferAttribute(a,P),f.sub(h),u.sub(h),v.sub(m),x.sub(m);let L=1/(v.x*x.y-x.x*v.y);isFinite(L)&&(d.copy(f).multiplyScalar(x.y).addScaledVector(u,-v.y).multiplyScalar(L),p.copy(u).multiplyScalar(v.x).addScaledVector(f,-x.x).multiplyScalar(L),o[C].add(d),o[R].add(d),o[P].add(d),l[C].add(p),l[R].add(p),l[P].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,R=S.length;C<R;++C){let P=S[C],L=P.start,D=P.count;for(let F=L,U=Math.min(t.count,L+D);F<U;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new G,E=new G,M=new G,g=new G;function y(C){M.fromBufferAttribute(s,C),g.copy(M);let R=o[C];b.copy(R),b.sub(M.multiplyScalar(M.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),E.crossVectors(g,R);let L=E.dot(l[C])<0?-1:1;r.setXYZW(C,b.x,b.y,b.z,L)}for(let C=0,R=n.count;C<R;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new G,a=new G,r=new G,o=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let u=0,m=t.count;u<m;u+=3){let v=t.getX(u+0),x=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,d),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Si.fromBufferAttribute(t,e),Si.normalize(),t.setXYZ(e,Si.x,Si.y,Si.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,v=0;for(let x=0,d=l.length;x<d;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*h;for(let p=0;p<h;p++)u[v++]=c[m++]}return new Be(u,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let a=t.morphAttributes;for(let c in a){let h=[],f=a[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nc=new G,c0=new G,h0=new Yt,_i=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nc.subVectors(n,e).cross(c0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Nc),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||h0.getNormalMatrix(t),s=this.coplanarPoint(Nc).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},u0=0,Fs=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=xa(),this.name="",this.type="Material",this.blending=yr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=ni,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(e){let a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _i().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new G,Fc=new G,Ja=new G,Ka=new G,Kr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fc.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),Ka.copy(this.origin).sub(Fc);let a=t.distanceTo(e)*.5,r=-this.direction.dot(Ja),o=Ka.dot(this.direction),l=-Ka.dot(Ja),c=Ka.lengthSq(),h=Math.abs(1-r*r),f,u,m,v;if(h>0)if(f=r*l-o,u=r*o-l,v=a*h,f>=0)if(u>=-v)if(u<=v){let x=1/h;f*=x,u*=x,m=f*(f+r*u+2*o)+u*(r*f+u+2*l)+c}else u=a,f=Math.max(0,-(r*u+o)),m=-f*f+u*(u+2*l)+c;else u=-a,f=Math.max(0,-(r*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-r*a+o)),u=f>0?-a:Math.min(Math.max(-a,-l),a),m=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-a,-l),a),m=u*(u+2*l)+c):(f=Math.max(0,-(r*a+o)),u=f>0?a:Math.min(Math.max(-a,-l),a),m=-f*f+u*(u+2*l)+c);else u=r>0?-a:a,f=Math.max(0,-(r*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Fc).addScaledVector(Ja,u),m}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-r.x,u=t.y-r.y,m=t.z-r.z,v=e.x-r.x,x=e.y-r.y,d=e.z-r.z,p=n.x-r.x,_=n.y-r.y,S=n.z-r.z,b=Math.abs(l),E=Math.abs(c),M=Math.abs(h),g,y,C,R,P,L,D,F,U,q,k,st;if(b>=E&&b>=M?(C=l,L=f,U=v,st=p,l>=0?(g=c,y=h,R=u,P=m,D=x,F=d,q=_,k=S):(g=h,y=c,R=m,P=u,D=d,F=x,q=S,k=_)):E>=M?(C=c,L=u,U=x,st=_,c>=0?(g=h,y=l,R=m,P=f,D=d,F=v,q=S,k=p):(g=l,y=h,R=f,P=m,D=v,F=d,q=p,k=S)):(C=h,L=m,U=d,st=S,h>=0?(g=l,y=c,R=f,P=u,D=v,F=x,q=p,k=_):(g=c,y=l,R=u,P=f,D=x,F=v,q=_,k=p)),C===0)return null;let K=g/C,rt=y/C,St=1/C,w=R-K*L,Z=P-rt*L,B=D-K*U,tt=F-rt*U,J=q-K*st,$=k-rt*st,Q=J*tt-$*B,ht=w*$-Z*J,zt=B*Z-tt*w;if(s){if(Q<0||ht<0||zt<0)return null}else if((Q<0||ht<0||zt<0)&&(Q>0||ht>0||zt>0))return null;let yt=Q+ht+zt;if(yt===0)return null;let Ht=St*(Q*L+ht*U+zt*st);return(yt>0?Ht<0:Ht>0)?null:this.at(Ht/yt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ro=class extends Fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gu=new de,Is=new Kr,Qa=new mr,Wu=new G,ja=new G,to=new G,eo=new G,qu=new G,Xu=new G,Yu=new G,no=new Bt,io=new Bt,so=new Bt,Uc=new ie,ro=new ie,$u=new G,ao=new G,ae=class extends Pi{constructor(t=new Ve,e=new Ro){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(a,e);let l=this.morphTargetInfluences;if(r&&l){ro.setScalar(0);for(let c=0,h=r.length;c<h;c++){let f=l[c];f!==0&&(Uc.fromBufferAttribute(r[c],e),o?ro.addScaledVector(Uc,f):ro.addScaledVector(Uc.sub(n),f))}n.add(ro)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(a),Is.copy(t.ray).recast(t.near),!(Qa.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Qa,Wu)===null||Is.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Gu.copy(a).invert(),Is.copy(t.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,u=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,x=u.length;v<x;v++){let d=u[v],p=r[d.materialIndex],_=Math.max(d.start,m.start),S=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let b=_,E=S;b<E;b+=3){let M=o.getX(b),g=o.getX(b+1),y=o.getX(b+2);s=oo(this,p,t,n,c,h,f,M,g,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let d=v,p=x;d<p;d+=3){let _=o.getX(d),S=o.getX(d+1),b=o.getX(d+2);s=oo(this,r,t,n,c,h,f,_,S,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,x=u.length;v<x;v++){let d=u[v],p=r[d.materialIndex],_=Math.max(d.start,m.start),S=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let b=_,E=S;b<E;b+=3){let M=b,g=b+1,y=b+2;s=oo(this,p,t,n,c,h,f,M,g,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let d=v,p=x;d<p;d+=3){let _=d,S=d+1,b=d+2;s=oo(this,r,t,n,c,h,f,_,S,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function f0(i,t,e,n,s,a,r,o){let l;if(t.side===In?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Ii,o),l===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ao);return c<e.near||c>e.far?null:{distance:c,point:ao.clone(),object:i}}function oo(i,t,e,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,ja),i.getVertexAttribute("position",l,to),i.getVertexAttribute("position",c,eo);let h=f0(i,t,e,n,ja,to,eo,$u);if(h){let f=new G;$r.getBarycoord($u,ja,to,eo,f),s&&(i.getVertexAttribute("uv",o,no),i.getVertexAttribute("uv",l,io),i.getVertexAttribute("uv",c,so),h.uv=new Bt().addScaledVector(no,f.x).addScaledVector(io,f.y).addScaledVector(so,f.z)),a&&(i.getVertexAttribute("uv1",o,no),i.getVertexAttribute("uv1",l,io),i.getVertexAttribute("uv1",c,so),h.uv1=new Bt().addScaledVector(no,f.x).addScaledVector(io,f.y).addScaledVector(so,f.z)),r&&(i.getVertexAttribute("normal",o,qu),i.getVertexAttribute("normal",l,Xu),i.getVertexAttribute("normal",c,Yu),h.normal=new G().addScaledVector(qu,f.x).addScaledVector(Xu,f.y).addScaledVector(Yu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};$r.getNormal(ja,to,eo,u.normal),h.face=u,h.barycoord=f}return h}var Wn=class extends fn{constructor(t=null,e=1,n=1,s,a,r,o,l,c=Fe,h=Fe,f,u){super(null,r,o,l,c,h,s,a,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ls=new mr,d0=new Bt(.5,.5),lo=new G,Us=class{constructor(t=new _i,e=new _i,n=new _i,s=new _i,a=new _i,r=new _i){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],f=a[5],u=a[6],m=a[7],v=a[8],x=a[9],d=a[10],p=a[11],_=a[12],S=a[13],b=a[14],E=a[15];if(s[0].setComponents(c-r,m-h,p-v,E-_).normalize(),s[1].setComponents(c+r,m+h,p+v,E+_).normalize(),s[2].setComponents(c+o,m+f,p+x,E+S).normalize(),s[3].setComponents(c-o,m-f,p-x,E-S).normalize(),n)s[4].setComponents(l,u,d,b).normalize(),s[5].setComponents(c-l,m-u,p-d,E-b).normalize();else if(s[4].setComponents(c-l,m-u,p-d,E-b).normalize(),e===ti)s[5].setComponents(c+l,m+u,p+d,E+b).normalize();else if(e===qr)s[5].setComponents(l,u,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=d0.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lo.x=s.normal.x>0?t.max.x:t.min.x,lo.y=s.normal.y>0?t.max.y:t.min.y,lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new de,Co=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let a=e[s];Zu.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(Zu,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Us),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qr=class extends fn{constructor(t=[],e=Yi,n,s,a,r,o,l,c,h){super(t,e,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jr=class extends fn{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends fn{constructor(t,e,n=$n,s,a,r,o=Fe,l=Fe,c,h=Ai,f=1){if(h!==Ai&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends yi{constructor(t,e=$n,n=Yi,s,a,r=Fe,o=Fe,l,c=Ai){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,a,r,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gr=class i extends Ve{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],f=[],u=0,m=0;v("z","y","x",-1,-1,n,e,t,r,a,0),v("z","y","x",1,-1,n,e,-t,r,a,1),v("x","z","y",1,1,t,n,e,s,r,2),v("x","z","y",1,-1,t,n,-e,s,r,3),v("x","y","z",1,-1,t,e,n,s,a,4),v("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(f,2));function v(x,d,p,_,S,b,E,M,g,y,C){let R=b/g,P=E/y,L=b/2,D=E/2,F=M/2,U=g+1,q=y+1,k=0,st=0,K=new G;for(let rt=0;rt<q;rt++){let St=rt*P-D;for(let w=0;w<U;w++){let Z=w*R-L;K[x]=Z*_,K[d]=St*S,K[p]=F,c.push(K.x,K.y,K.z),K[x]=0,K[d]=0,K[p]=M>0?1:-1,h.push(K.x,K.y,K.z),f.push(w/g),f.push(1-rt/y),k+=1}}for(let rt=0;rt<y;rt++)for(let St=0;St<g;St++){let w=u+St+U*rt,Z=u+St+U*(rt+1),B=u+(St+1)+U*(rt+1),tt=u+(St+1)+U*rt;l.push(w,Z,tt),l.push(Z,B,tt),st+=6}o.addGroup(m,st,C),m+=st,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var na=class i extends Ve{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let h=[],f=[],u=[],m=[],v=0,x=[],d=n/2,p=0;_(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ke(f,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(m,2));function _(){let b=new G,E=new G,M=0,g=(e-t)/n;for(let y=0;y<=a;y++){let C=[],R=y/a,P=R*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,F=D*l+o,U=Math.sin(F),q=Math.cos(F);E.x=P*U,E.y=-R*n+d,E.z=P*q,f.push(E.x,E.y,E.z),b.set(U,g,q).normalize(),u.push(b.x,b.y,b.z),m.push(D,1-R),C.push(v++)}x.push(C)}for(let y=0;y<s;y++)for(let C=0;C<a;C++){let R=x[C][y],P=x[C+1][y],L=x[C+1][y+1],D=x[C][y+1];(t>0||C!==0)&&(h.push(R,P,D),M+=3),(e>0||C!==a-1)&&(h.push(P,L,D),M+=3)}c.addGroup(p,M,0),p+=M}function S(b){let E=v,M=new Bt,g=new G,y=0,C=b===!0?t:e,R=b===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,d*R,0),u.push(0,R,0),m.push(.5,.5),v++;let P=v;for(let L=0;L<=s;L++){let F=L/s*l+o,U=Math.cos(F),q=Math.sin(F);g.x=C*q,g.y=d*R,g.z=C*U,f.push(g.x,g.y,g.z),u.push(0,R,0),M.x=U*.5+.5,M.y=q*.5*R+.5,m.push(M.x,M.y),v++}for(let L=0;L<s;L++){let D=E+L,F=P+L;b===!0?h.push(F,F+1,D):h.push(F+1,F,D),y+=3}c.addGroup(p,y,b===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ye=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,m=[],v=[],x=[],d=[];for(let p=0;p<h;p++){let _=p*u-r;for(let S=0;S<c;S++){let b=S*f-a;v.push(b,-_,0),x.push(0,0,1),d.push(S/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let S=_+c*p,b=_+c*(p+1),E=_+1+c*(p+1),M=_+1+c*p;m.push(S,b,M),m.push(b,E,M)}this.setIndex(m),this.setAttribute("position",new ke(v,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ia=class i extends Ve{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),c=0,h=[],f=new G,u=new G,m=[],v=[],x=[],d=[];for(let p=0;p<=n;p++){let _=[],S=p/n,b=r+S*o,E=t*Math.cos(b),M=Math.sqrt(t*t-E*E),g=0;p===0&&r===0?g=.5/e:p===n&&l===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){let C=y/e,R=s+C*a;f.x=-M*Math.cos(R),f.y=E,f.z=M*Math.sin(R),v.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),d.push(C+g,1-S),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let S=h[p][_+1],b=h[p][_],E=h[p+1][_],M=h[p+1][_+1];(p!==0||r>0)&&m.push(S,b,M),(p!==n-1||l<Math.PI)&&m.push(b,E,M)}this.setIndex(m),this.setAttribute("position",new ke(v,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ju(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ju(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function Ju(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function p0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Of={clone:ks,merge:yn},m0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ve=class extends Fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=p0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xr=class extends ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Po=class extends Fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Io=class extends Fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],a=e[n-1];n:{t:{let r;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<a)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=e[++n],t<s)break t}r=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=e[--n-1],t>=a)break t}r=n,n=0;break e}break n}for(;n<r;){let o=n+r>>>1;t<e[o]?r=o:n=o+1}if(s=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)e[r]=n[a+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lo=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,n){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Bc:a=t,o=2*e-n;break;case kc:a=s.length-2,o=e+s[a]-s[a+1];break;default:a=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:r=t,l=2*n-e;break;case kc:r=1,l=n+s[1]-s[0];break;default:r=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),x=v*v,d=x*v,p=-u*d+2*u*x-u*v,_=(1+u)*d+(-1.5-2*u)*x+(-.5+u)*v+1,S=(-1-m)*d+(1.5+m)*x+.5*v,b=m*d-m*x;for(let E=0;E!==o;++E)a[E]=p*r[h+E]+_*r[c+E]+S*r[l+E]+b*r[f+E];return a}},Do=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)a[u]=r[c+u]*f+r[l+u]*h;return a}},No=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fo=class extends us{interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-e)/(s-e),x=1-v;for(let d=0;d!==o;++d)a[d]=r[c+d]*x+r[l+d]*v;return a}let u=o*2,m=t-1;for(let v=0;v!==o;++v){let x=r[c+v],d=r[l+v],p=m*u+v*2,_=f[p],S=f[p+1],b=t*u+v*2,E=h[b],M=h[b+1],g=v0(n,e,_,E,s);a[v]=Bf(g,x,S,M,d)}return a}};function Bf(i,t,e,n,s){let a=1-i;return a*a*a*t+3*a*a*i*e+3*a*i*i*n+i*i*i*s}function x0(i,t,e,n,s){let a=1-i;return 3*a*a*(e-t)+6*a*i*(n-e)+3*i*i*(s-n)}function v0(i,t,e,n,s){let a=(i-t)/(s-t);for(let r=0;r<8;r++){let o=Bf(a,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=x0(a,t,e,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),co(t.settings)&&(n.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break;case zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;co(this.settings)&&(Ku(this.settings.inTangents,t),Ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;co(this.settings)&&(Qu(this.settings.inTangents,t),Qu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<t;)++a;for(;r!==-1&&n[r]>e;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,a=n.length;a===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&qp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,m=f+n;for(let v=0;v!==n;++v){let x=e[f+v];if(x!==e[u+v]||x!==e[m+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let f=o*n,u=r*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++r}}if(a>0){t[r]=t[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=So;var fs=class extends qn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Gr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="color";var zo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="number";var Oo=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(a,0,r,c-o,r,c,l);return a}},sa=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends qn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Gr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="vector";var ko=class{constructor(t,e,n){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],v=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kf=new ko,Ho=class{constructor(t){this.manager=t!==void 0?t:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,a){n.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=new G,uo=new Pn,wi=new G,Xi=class extends Pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,uo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ho,uo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new G,ju=new Bt,tf=new Bt,Cn=class extends Xi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,ju,tf),e.subVectors(tf,ju)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vo=class extends Xi{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var _n=class extends Ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ar=-90,or=1,vr=class extends Pi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(ar,or,t,e);s.layers=this.layers,this.add(s);let a=new Cn(ar,or,t,e);a.layers=this.layers,this.add(a);let r=new Cn(ar,or,t,e);r.layers=this.layers,this.add(r);let o=new Cn(ar,or,t,e);o.layers=this.layers,this.add(o);let l=new Cn(ar,or,t,e);l.layers=this.layers,this.add(l);let c=new Cn(ar,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Go=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vh="\\[\\]\\.:\\/",_0=new RegExp("["+vh+"]","g"),_h="[^"+vh+"]",y0="[^"+vh.replace("\\.","")+"]",M0=/((?:WC+[\/:])*)/.source.replace("WC",_h),b0=/(WCOD+)?/.source.replace("WCOD",y0),S0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),w0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),E0=new RegExp("^"+M0+b0+S0+w0+"$"),T0=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"],Hc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(t){let e=E0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);T0.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(n)||fo.includes(e.objectIndex)||fo.includes(s)||fo.includes(a)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(r[a]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Hc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u_=new Float32Array(1);var ef=new de,ra=class{constructor(t,e,n=0,s=1/0){this.ray=new Kr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ef.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ef),this}intersectObject(t,e=!0,n=[]){return Vc(t,this,n,e),n.sort(nf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)Vc(t[s],this,n,e);return n.sort(nf),n}};function nf(i,t){return i.distance-t.distance}function Vc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let a=i.children;for(let r=0,o=a.length;r<o;r++)Vc(a[r],t,e,!0)}}var Gc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=s,this}};var Wi=A0();function A0(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:a,exponentTable:r,offsetTable:o}}function R0(i){Math.abs(i)>65504&&qt("DataUtils.toHalfFloat(): Value out of range."),i=re(i,-65504,65504),Wi.floatView[0]=i;let t=Wi.uint32View[0],e=t>>23&511;return Wi.baseTable[e]+((t&8388607)>>Wi.shiftTable[e])}function C0(i){let t=i>>10;return Wi.uint32View[0]=Wi.mantissaTable[Wi.offsetTable[t]+(i&1023)]+Wi.exponentTable[t],Wi.floatView[0]}var zs=class{static toHalfFloat(t){return R0(t)}static fromHalfFloat(t){return C0(t)}};function yh(i,t,e,n){let s=P0(n);switch(e){case lh:return i*t;case hh:return i*t/s.components*s.byteLength;case Zo:return i*t/s.components*s.byteLength;case Dn:return i*t*2/s.components*s.byteLength;case Jo:return i*t*2/s.components*s.byteLength;case ch:return i*t*3/s.components*s.byteLength;case Ge:return i*t*4/s.components*s.byteLength;case Ko:return i*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fa:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:case el:return Math.max(i,16)*Math.max(t,8)/4;case Qo:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:case rl:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:case pa:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bl:case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case El:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ma:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function P0(i){switch(i){case Yn:case sh:return{byteLength:1,components:1};case Mr:case rh:case dn:return{byteLength:2,components:1};case Yo:case $o:return{byteLength:2,components:4};case $n:case Xo:case si:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ld(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function L0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let v=1;v<u.length;v++){let x=u[m],d=u[v];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++m,u[m]=d)}u.length=m+1;for(let v=0,x=u.length;v<x;v++){let d=u[v];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:a,remove:r,update:o}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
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
#endif`,k0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wm=`#ifdef USE_ANISOTROPY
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Pm=`uniform sampler2D dfgLUT;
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
}`,Im=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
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
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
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
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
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
}`,Fg=`uniform float backgroundBlurriness;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,Gg=`uniform sampler2D tEquirect;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,$g=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,ax=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:D0,alphahash_pars_fragment:N0,alphamap_fragment:F0,alphamap_pars_fragment:U0,alphatest_fragment:z0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:k0,batching_pars_vertex:H0,batching_vertex:V0,begin_vertex:G0,beginnormal_vertex:W0,bsdfs:q0,iridescence_fragment:X0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:K0,color_fragment:Q0,color_pars_fragment:j0,color_pars_vertex:tm,color_vertex:em,common:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:am,emissivemap_pars_fragment:om,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:fm,envmap_pars_vertex:dm,envmap_physical_pars_fragment:wm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:xm,fog_pars_fragment:vm,gradientmap_pars_fragment:_m,lightmap_pars_fragment:ym,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:bm,lights_pars_begin:Sm,lights_toon_fragment:Em,lights_toon_pars_fragment:Tm,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Dm,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:km,map_particle_fragment:Hm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:qm,morphcolor_vertex:Xm,morphnormal_vertex:Ym,morphtarget_pars_vertex:$m,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:Km,normal_pars_fragment:Qm,normal_pars_vertex:jm,normal_vertex:tg,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:ag,packing:og,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:fg,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:xg,skinbase_vertex:vg,skinning_pars_vertex:_g,skinning_vertex:yg,skinnormal_vertex:Mg,specularmap_fragment:bg,specularmap_pars_fragment:Sg,tonemapping_fragment:wg,tonemapping_pars_fragment:Eg,transmission_fragment:Tg,transmission_pars_fragment:Ag,uv_pars_fragment:Rg,uv_pars_vertex:Cg,uv_vertex:Pg,worldpos_vertex:Ig,background_vert:Lg,background_frag:Dg,backgroundCube_vert:Ng,backgroundCube_frag:Fg,cube_vert:Ug,cube_frag:zg,depth_vert:Og,depth_frag:Bg,distance_vert:kg,distance_frag:Hg,equirect_vert:Vg,equirect_frag:Gg,linedashed_vert:Wg,linedashed_frag:qg,meshbasic_vert:Xg,meshbasic_frag:Yg,meshlambert_vert:$g,meshlambert_frag:Zg,meshmatcap_vert:Jg,meshmatcap_frag:Kg,meshnormal_vert:Qg,meshnormal_frag:jg,meshphong_vert:tx,meshphong_frag:ex,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:rx,points_vert:ax,points_frag:ox,shadow_vert:lx,shadow_frag:cx,sprite_vert:hx,sprite_frag:ux},ya=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gr(5,5,5),a=new ve({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:ei});a.uniforms.tEquirect.value=e;let r=new ae(s,a),o=e.minFilter;return e.minFilter===Ln&&(e.minFilter=we),new vr(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}},Il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vr(1,10,null),this._boxMesh=new ae(new gr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yi||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(i,t,e){return new ya(i,{minFilter:Ln,generateMipmaps:t,type:dn,colorSpace:Ns,depthBuffer:e})}function Sr(i,t,e){return new ve({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:In,blending:ei,depthTest:!1,depthWrite:!1})}function Hf(i){return Sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vf(i){return Sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fx=256,Gf=256,dx=512,Sh=class{constructor(t){this._cubeMapGenerator=new Il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Rl(6/a),16),fx),o=Math.min(2*r,Gf),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Ll(r,!1,!1),n.texture.minFilter=we);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=px());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yi||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(Rl(s),Gf),dx);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function px(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Ni={basic:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:yn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:yn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ce(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:yn([wt.points,wt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:yn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:yn([wt.common,wt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:yn([wt.sprite,wt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:yn([wt.common,wt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:yn([wt.lights,wt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Ni.physical={uniforms:yn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Cl={r:0,b:0,g:0},mx=new de,cd=new Yt;cd.set(-1,0,0,0,1,0,0,0,1);function gx(i,t,e,n,s,a){let r=new ce(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,v=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let g=M.mapping;(g===Yi||g===ps||g===la||g===ca)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=d(E):M=t.get(M)}return M}function d(E){let M=E.background,g=m.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(E,g));let y=E.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==y){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;v===null&&(v=new Sh(i)),g.renderTarget=v.fromTexture(M,y,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function p(E){let M=!1,g=x(E);g===null?S(r,o):g&&g.isColor&&(S(g,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,M){let g=x(M);g&&g.isCubeTexture?(c===void 0&&(c=new ae(new gr(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:ks(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cd),c.material.toneMapped=le.getTransfer(g.colorSpace)!==xe,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ae(new Ye(2,2),new ve({name:"BackgroundMaterial",uniforms:ks(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=le.getTransfer(g.colorSpace)!==xe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,M){E.getRGB(Cl,xh(i)),e.buffers.color.setClear(Cl.r,Cl.g,Cl.b,M,a)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return r},setClearColor:function(E,M=1){r.set(E),o=M,S(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(r,o)},render:p,addToRenderList:_,dispose:b}}function xx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),a=s,r=!1;function o(P,L,D,F,U){let q=!1,k=f(P,F,D,L);a!==k&&(a=k,c(a.object)),q=m(P,F,D,U),q&&v(P,F,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,b(P,L,D,F),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,L,D,F){let U=F.wireframe===!0,q=n[L.id];q===void 0&&(q={},n[L.id]=q);let k=P.isInstancedMesh===!0?P.id:0,st=q[k];st===void 0&&(st={},q[k]=st);let K=st[D.id];K===void 0&&(K={},st[D.id]=K);let rt=K[U];return rt===void 0&&(rt=u(l()),K[U]=rt),rt}function u(P){let L=[],D=[],F=[];for(let U=0;U<e;U++)L[U]=0,D[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:F,object:P,attributes:{},index:null}}function m(P,L,D,F){let U=a.attributes,q=L.attributes,k=0,st=D.getAttributes();for(let K in st)if(st[K].location>=0){let St=U[K],w=q[K];if(w===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(w=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(w=P.instanceColor)),St===void 0||St.attribute!==w||w&&St.data!==w.data)return!0;k++}return a.attributesNum!==k||a.index!==F}function v(P,L,D,F){let U={},q=L.attributes,k=0,st=D.getAttributes();for(let K in st)if(st[K].location>=0){let St=q[K];St===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(St=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(St=P.instanceColor));let w={};w.attribute=St,St&&St.data&&(w.data=St.data),U[K]=w,k++}a.attributes=U,a.attributesNum=k,a.index=F}function x(){let P=a.newAttributes;for(let L=0,D=P.length;L<D;L++)P[L]=0}function d(P){p(P,0)}function p(P,L){let D=a.newAttributes,F=a.enabledAttributes,U=a.attributeDivisors;D[P]=1,F[P]===0&&(i.enableVertexAttribArray(P),F[P]=1),U[P]!==L&&(i.vertexAttribDivisor(P,L),U[P]=L)}function _(){let P=a.newAttributes,L=a.enabledAttributes;for(let D=0,F=L.length;D<F;D++)L[D]!==P[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function S(P,L,D,F,U,q,k){k===!0?i.vertexAttribIPointer(P,L,D,U,q):i.vertexAttribPointer(P,L,D,F,U,q)}function b(P,L,D,F){x();let U=F.attributes,q=D.getAttributes(),k=L.defaultAttributeValues;for(let st in q){let K=q[st];if(K.location>=0){let rt=U[st];if(rt===void 0&&(st==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),st==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor)),rt!==void 0){let St=rt.normalized,w=rt.itemSize,Z=t.get(rt);if(Z===void 0)continue;let B=Z.buffer,tt=Z.type,J=Z.bytesPerElement,$=tt===i.INT||tt===i.UNSIGNED_INT||rt.gpuType===Xo;if(rt.isInterleavedBufferAttribute){let Q=rt.data,ht=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,zt=rt.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let yt=0;yt<K.locationSize;yt++)p(K.location+yt,Q.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let yt=0;yt<K.locationSize;yt++)d(K.location+yt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let yt=0;yt<K.locationSize;yt++)S(K.location+yt,w/K.locationSize,tt,St,ht*J,(zt+w/K.locationSize*yt)*J,$)}else{if(rt.isInstancedBufferAttribute){for(let Q=0;Q<K.locationSize;Q++)p(K.location+Q,rt.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Q=0;Q<K.locationSize;Q++)d(K.location+Q);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Q=0;Q<K.locationSize;Q++)S(K.location+Q,w/K.locationSize,tt,St,w*J,w/K.locationSize*Q*J,$)}}else if(k!==void 0){let St=k[st];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(K.location,St);break;case 3:i.vertexAttrib3fv(K.location,St);break;case 4:i.vertexAttrib4fv(K.location,St);break;default:i.vertexAttrib1fv(K.location,St)}}}}_()}function E(){C();for(let P in n){let L=n[P];for(let D in L){let F=L[D];for(let U in F){let q=F[U];for(let k in q)h(q[k].object),delete q[k];delete F[U]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let D in L){let F=L[D];for(let U in F){let q=F[U];for(let k in q)h(q[k].object),delete q[k];delete F[U]}}delete n[P.id]}function g(P){for(let L in n){let D=n[L];for(let F in D){let U=D[F];if(U[P.id]===void 0)continue;let q=U[P.id];for(let k in q)h(q[k].object),delete q[k];delete U[P.id]}}}function y(P){for(let L in n){let D=n[L],F=P.isInstancedMesh===!0?P.id:0,U=D[F];if(U!==void 0){for(let q in U){let k=U[q];for(let st in k)h(k[st].object),delete k[st];delete U[q]}delete D[F],Object.keys(D).length===0&&delete n[L]}}}function C(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function vx(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function _x(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==Ge&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Yn&&g!==si&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:b,maxSamples:E,samples:M}}function yx(i){let t=this,e=null,n=0,s=!1,a=!1,r=new _i,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let v=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!s||v===null||v.length===0||a&&!d)a?h(null):c();else{let _=a?0:n,S=_*4,b=p.clippingState||null;l.value=b,b=h(v,u,S,m);for(let E=0;E!==S;++E)b[E]=e[E];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,v){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=l.value,v!==!0||d===null){let p=m+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<p)&&(d=new Float32Array(p));for(let S=0,b=m;S!==x;++S,b+=4)r.copy(f[S]).applyMatrix4(_,o),r.normal.toArray(d,b),d[b+3]=r.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var Wf=256,Mx=3,bx=20,hd=256,ud=16,Sx=3,wx=new G,Ex=new ce,Dl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){let{size:r=256,position:o=wx}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ex));let d=new vr(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=v,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wf,Rl(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===ps?this._setSize(t.image.length===0?Wf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ll(t,!1,!1),n=Math.log2(t)-Mx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tx(),this._integrationMaterial=Ax());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/ud);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-Sx)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rx());let n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}};function Tx(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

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
	`)}function Ax(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ud}},`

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
	`)}function Rx(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bx}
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
	`)}function Cx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?r(u):a(u)}function a(u){if(u&&u.isTexture){let m=u.mapping;if(m===la||m===ca)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let x=new ya(v.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,v=m===la||m===ca,x=m===Yi||m===ps;if(v||x){let d=e.get(u),p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Dl(i)),d=v?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let _=u.image;return v&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Dl(i)),d=v?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,m){return m===la?u.mapping=Yi:m===ca&&(u.mapping=ps),u}function l(u){let m=0,v=6;for(let x=0;x<v;x++)u[x]!==void 0&&m++;return m===v}function c(u){let m=u.target;m.removeEventListener("dispose",c);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Px(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ei("WebGLRenderer: "+n+" extension not supported."),s}}}function Ix(i,t,e,n){let s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let d in v.attributes)t.remove(v.attributes[d]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);let x=a.get(v);x&&(t.remove(x),a.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function h(v){let x=v.attributes;for(let d in x)t.update(x[d],i.ARRAY_BUFFER)}function f(v){let x=v.index,d=v.attributes.position,p=0;if(d===void 0)return;let _=x!==null?x.count:d.count-1,S=d.count>=65535?Jr:Zr,b=new S(Math.ceil(_/3)*6,1),E=b.array;if(x!==null){let g=x.array;p=x.version;for(let y=0,C=0;y<_;y+=3){let R=g[y+0],P=g[y+1],L=g[y+2];E[C++]=R,E[C++]=P,E[C++]=P,E[C++]=L,E[C++]=L,E[C++]=R}}else{p=d.version;for(let g=0,y=0;g<_;g+=3){let C=g+0,R=g+1,P=g+2;E[y++]=C,E[y++]=R,E[y++]=R,E[y++]=P,E[y++]=P,E[y++]=C}}b.version=p;let M=a.get(v);M&&t.remove(M),a.set(v,b)}function u(v){let x=a.get(v);if(x){let d=v.index;d!==null&&x.version<d.version&&f(v)}else f(v);return a.get(v)}function m(){for(let v in s){let x=s[v].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Lx(i,t,e){let n;function s(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,u){i.drawElements(n,u,a,f*r),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,a,f*r,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,f,0,m);let x=0;for(let d=0;d<m;d++)x+=u[d];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:Ot("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Nx(i,t,e){let n=new WeakMap,s=new ie;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;m===!0&&(S=1),v===!0&&(S=2),x===!0&&(S=3);let b=o.attributes.position.count*S,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*E*4*f),g=new Yr(M,b,E,f);g.type=si,g.needsUpdate=!0;let y=S*4;for(let R=0;R<f;R++){let P=d[R],L=p[R],D=_[R],F=b*E*4*R;for(let U=0;U<P.count;U++){let q=U*y;m===!0&&(s.fromBufferAttribute(P,U),M[F+q+0]=s.x,M[F+q+1]=s.y,M[F+q+2]=s.z,M[F+q+3]=0),v===!0&&(s.fromBufferAttribute(L,U),M[F+q+4]=s.x,M[F+q+5]=s.y,M[F+q+6]=s.z,M[F+q+7]=0),x===!0&&(s.fromBufferAttribute(D,U),M[F+q+8]=s.x,M[F+q+9]=s.y,M[F+q+10]=s.z,M[F+q+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Bt(b,E)},n.set(o,u),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Fx(i,t,e,n,s){let a=new WeakMap;function r(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;a.get(m)!==h&&(m.update(),a.set(m,h))}return u}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Ux={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function zx(i,t,e,n,s,a){let r=new je(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ve;h.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ke([0,2,0,0,2,0],2));let f=new xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ae(h,f),m=new Vo(-1,1,1,-1,0,1),v=null,x=null,d=!1,p,_=null,S=[],b=!1,E=performance.now();this.setSize=function(M,g){r.setSize(M,g),o!==null&&o.setSize(M,g),l!==null&&l.setSize(M,g);for(let y=0;y<S.length;y++){let C=S[y];C.setSize&&C.setSize(M,g)}},this.setEffects=function(M){S=M,b=S.length>0&&S[0].isRenderPass===!0;let g=r.width,y=r.height;S.length>0&&o===null&&(o=new je(g,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new je(g,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(R=>R.needsDepthTexture===!0);C!==(r.depthTexture!==null)&&(C===!0&&c===null&&(c=new yi(g,y),a===!0&&(c.format=Li,c.type=Bs)),r.dispose(),r.depthTexture=C?c:null,r.resolveDepthBuffer=C,r.storeMultisampledDepthBuffer=C);for(let R=0;R<S.length;R++){let P=S[R];P.setSize&&P.setSize(g,y),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,g){if(d||M.toneMapping===ii&&S.length===0)return!1;if(_=g,g!==null){let y=g.width,C=g.height;(r.width!==y||r.height!==C)&&this.setSize(y,C)}return b===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=ii,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=p,d=!0;let g=performance.now(),y=(g-E)/1e3;E=g;let C=r,R=o;for(let P=0;P<S.length;P++){let L=S[P];L.enabled!==!1&&(L.render(M,R,C,y),L.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(v!==M.outputColorSpace||x!==M.toneMapping){v=M.outputColorSpace,x=M.toneMapping,f.defines={},le.getTransfer(v)===xe&&(f.defines.SRGB_TRANSFER="");let P=Ux[x];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(u,m),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var fd=new fn,dd=new yi(1,1),pd=new ta(1),md=new Yr,gd=new Ao,xd=new Qr,qf=[],Xf=[],Yf=new Float32Array(16),$f=new Float32Array(9),Zf=new Float32Array(4);function wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,a=qf[s];if(a===void 0&&(a=new Float32Array(s),qf[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fl(i,t){let e=Xf[t];e===void 0&&(e=new Int32Array(t),Xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function Vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Zf.set(n),i.uniformMatrix2fv(this.addr,!1,Zf),en(e,n)}}function Gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;$f.set(n),i.uniformMatrix3fv(this.addr,!1,$f),en(e,n)}}function Wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Yf.set(n),i.uniformMatrix4fv(this.addr,!1,Yf),en(e,n)}}function qx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function Zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Ul(i){return i.version===0&&(i.compareFunction=ph,i.needsUpdate=!0),i}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Ul(dd):a=fd,e.setTexture2D(t||a,s)}function tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gd,s)}function ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ul(pd):a=xd,e.setTextureCube(t||a,s)}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||md,s)}function iv(i){switch(i){case 5126:return Ox;case 35664:return Bx;case 35665:return kx;case 35666:return Hx;case 35674:return Vx;case 35675:return Gx;case 35676:return Wx;case 5124:case 35670:return qx;case 35667:case 35671:return Xx;case 35668:case 35672:return Yx;case 35669:case 35673:return $x;case 5125:return Zx;case 36294:return Jx;case 36295:return Kx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}function sv(i,t){i.uniform1fv(this.addr,t)}function rv(i,t){let e=wr(t,this.size,2);i.uniform2fv(this.addr,e)}function av(i,t){let e=wr(t,this.size,3);i.uniform3fv(this.addr,e)}function ov(i,t){let e=wr(t,this.size,4);i.uniform4fv(this.addr,e)}function lv(i,t){let e=wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cv(i,t){let e=wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hv(i,t){let e=wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function uv(i,t){i.uniform1iv(this.addr,t)}function fv(i,t){i.uniform2iv(this.addr,t)}function dv(i,t){i.uniform3iv(this.addr,t)}function pv(i,t){i.uniform4iv(this.addr,t)}function mv(i,t){i.uniform1uiv(this.addr,t)}function gv(i,t){i.uniform2uiv(this.addr,t)}function xv(i,t){i.uniform3uiv(this.addr,t)}function vv(i,t){i.uniform4uiv(this.addr,t)}function _v(i,t,e){let n=this.cache,s=t.length,a=Fl(e,s);tn(n,a)||(i.uniform1iv(this.addr,a),en(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul(dd):r=fd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function yv(i,t,e){let n=this.cache,s=t.length,a=Fl(e,s);tn(n,a)||(i.uniform1iv(this.addr,a),en(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||gd,a[r])}function Mv(i,t,e){let n=this.cache,s=t.length,a=Fl(e,s);tn(n,a)||(i.uniform1iv(this.addr,a),en(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ul(pd):r=xd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function bv(i,t,e){let n=this.cache,s=t.length,a=Fl(e,s);tn(n,a)||(i.uniform1iv(this.addr,a),en(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||md,a[r])}function Sv(i){switch(i){case 5126:return sv;case 35664:return rv;case 35665:return av;case 35666:return ov;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return fv;case 35668:case 35672:return dv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return bv}}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=iv(e.type)}},Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sv(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,e[o.id],n)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Jf(i,t){i.seq.push(t),i.map[t.id]=t}function wv(i,t,e){let n=i.name,s=n.length;for(Mh.lastIndex=0;;){let a=Mh.exec(n),r=Mh.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Jf(e,c===void 0?new wh(o,i,t):new Eh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Th(o),Jf(e,f)),e=f}}}var br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);wv(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){let a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){let o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in e&&n.push(r)}return n}};function Kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ev=37297,Tv=0;function Av(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}var Qf=new Yt;function Rv(i){le._getMatrix(Qf,le.workingColorSpace,i);let t=`mat3( ${Qf.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Av(i.getShaderSource(t),o)}else return a}function Cv(i,t){let e=Rv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pv={[Zc]:"Linear",[Jc]:"Reinhard",[Kc]:"Cineon",[Qc]:"ACESFilmic",[th]:"AgX",[eh]:"Neutral",[jc]:"Custom"};function Iv(i,t){let e=Pv[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new G;function Lv(){le.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Nv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(t,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function _a(i){return i!==""}function td(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ed(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(Uv,zv)}function zv(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(i){return i.replace(Ov,Bv)}function Bv(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function id(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var kv={[aa]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function Hv(i){return kv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vv={[ps]:"ENVMAP_MODE_REFRACTION"};function Gv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wv={[$c]:"ENVMAP_BLENDING_MULTIPLY",[Mf]:"ENVMAP_BLENDING_MIX",[bf]:"ENVMAP_BLENDING_ADD"};function qv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wv[i.combine]||"ENVMAP_BLENDING_NONE"}function Xv(i,t,e,n){let s=i.getContext(),a=e.defines,r=e.vertexShader,o=e.fragmentShader,l=Hv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gv(e),f=qv(e),u=Dv(e),m=Nv(a),v=s.createProgram(),x,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_a).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_a).join(`
`),d.length>0&&(d+=`
`)):(x=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),d=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?te.tonemapping_pars_fragment:"",e.toneMapping!==ii?Iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Cv("linearToOutputTexel",e.outputColorSpace),Lv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),r=Ah(r),r=td(r,e),r=ed(r,e),o=Ah(o),o=td(o,e),o=ed(o,e),r=nd(r),o=nd(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===ga?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ga?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=p+x+r,S=p+d+o,b=Kf(s,s.VERTEX_SHADER,_),E=Kf(s,s.FRAGMENT_SHADER,S);s.attachShader(v,b),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v)||"",L=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(E)||"",F=P.trim(),U=L.trim(),q=D.trim(),k=!0,st=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,E);else{let K=jf(s,b,"vertex"),rt=jf(s,E,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+K+`
`+rt)}else F!==""?qt("WebGLProgram: Program Info Log:",F):(U===""||q==="")&&(st=!1);st&&(R.diagnostics={runnable:k,programLog:F,vertexShader:{log:U,prefix:x},fragmentShader:{log:q,prefix:d}})}s.deleteShader(b),s.deleteShader(E),g=new br(s,v),y=Fv(s,v)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(v,Ev)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=E,this}var Yv=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ch(t),e.set(t,n)),n}},Ch=class{constructor(t){this.id=Yv++,this.code=t,this.usedTimes=0}};function $v(i){return i===Dn||i===pa||i===ma}function Zv(i,t,e,n,s,a){let r=new dr,o=new Rh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,y,C,R,P,L){let D=R.fog,F=P.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||U,q),st=u[g.type],K=n.precision;g.precision!==null&&(K=n.getMaxPrecision(g.precision),K!==g.precision&&qt("WebGLProgram.getParameters:",g.precision,"not supported, using",K,"instead."));let rt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,St=rt!==void 0?rt.length:0,w=0;F.morphAttributes.position!==void 0&&(w=1),F.morphAttributes.normal!==void 0&&(w=2),F.morphAttributes.color!==void 0&&(w=3);let Z,B,tt,J;if(st){let bt=Ni[st];Z=bt.vertexShader,B=bt.fragmentShader}else{Z=g.vertexShader,B=g.fragmentShader;let bt=o.getVertexShaderStage(g),jt=o.getFragmentShaderStage(g);o.update(g,bt,jt),tt=bt.id,J=jt.id}let $=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),ht=P.isInstancedMesh===!0,zt=P.isBatchedMesh===!0,yt=!!g.map,Ht=!!g.matcap,Zt=!!k,Vt=Zt&&k.isPMREMTexture===!0,Ft=!!g.aoMap,se=!!g.lightMap,Je=!!g.bumpMap&&g.wireframe===!1,Qt=!!g.normalMap,rn=!!g.displacementMap,pe=!!g.emissiveMap,We=!!g.metalnessMap,Un=!!g.roughnessMap,Kn=g.anisotropy>0,O=g.clearcoat>0,Qn=g.diffuseRoughness>0,Le=g.dispersion>0,De=g.retroreflectivity>0,mt=g.iridescence>0,Ke=g.sheen>0,Gt=g.transmission>0,$t=Kn&&!!g.anisotropyMap,I=O&&!!g.clearcoatMap,T=O&&!!g.clearcoatNormalMap,H=O&&!!g.clearcoatRoughnessMap,ot=Qn&&!!g.diffuseRoughnessMap,it=mt&&!!g.iridescenceMap,dt=mt&&!!g.iridescenceThicknessMap,gt=Ke&&!!g.sheenColorMap,et=Ke&&!!g.sheenRoughnessMap,nt=!!g.specularMap,pt=!!g.specularColorMap,Ct=!!g.specularIntensityMap,N=Gt&&!!g.transmissionMap,j=Gt&&!!g.thicknessMap,lt=!!g.gradientMap,ut=!!g.alphaMap,_t=g.alphaTest>0,Mt=!!g.alphaHash,Wt=!!g.extensions,ct=ii;g.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Jt=Vt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Dt={shaderID:st,shaderType:g.type,shaderName:g.name,vertexShader:Z,fragmentShader:B,defines:g.defines,customVertexShaderID:tt,customFragmentShaderID:J,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:K,batching:zt,batchingColor:zt&&P._colorsTexture!==null,instancing:ht,instancingColor:ht&&P.instanceColor!==null,instancingMorph:ht&&P.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:yt,matcap:Ht,envMap:Zt,envMapMode:Zt&&k.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?Jt.length-1:null,envMapSize:Vt?Jt[0].width:null,aoMap:Ft,lightMap:se,bumpMap:Je,normalMap:Qt,displacementMap:rn,emissiveMap:pe,normalMapObjectSpace:Qt&&g.normalMapType===Ef,normalMapTangentSpace:Qt&&g.normalMapType===uh,packedNormalMap:Qt&&g.normalMapType===uh&&$v(g.normalMap.format),metalnessMap:We,roughnessMap:Un,anisotropy:Kn,anisotropyMap:$t,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:Qn,diffuseRoughnessMap:ot,dispersion:Le,retroreflection:De,iridescence:mt,iridescenceMap:it,iridescenceThicknessMap:dt,sheen:Ke,sheenColorMap:gt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:pt,specularIntensityMap:Ct,transmission:Gt,transmissionMap:N,thicknessMap:j,gradientMap:lt,opaque:g.transparent===!1&&g.blending===yr&&g.alphaToCoverage===!1,alphaMap:ut,alphaTest:_t,alphaHash:Mt,combine:g.combine,mapUv:yt&&m(g.map.channel),aoMapUv:Ft&&m(g.aoMap.channel),lightMapUv:se&&m(g.lightMap.channel),bumpMapUv:Je&&m(g.bumpMap.channel),normalMapUv:Qt&&m(g.normalMap.channel),displacementMapUv:rn&&m(g.displacementMap.channel),emissiveMapUv:pe&&m(g.emissiveMap.channel),metalnessMapUv:We&&m(g.metalnessMap.channel),roughnessMapUv:Un&&m(g.roughnessMap.channel),anisotropyMapUv:$t&&m(g.anisotropyMap.channel),clearcoatMapUv:I&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:it&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:et&&m(g.sheenRoughnessMap.channel),specularMapUv:nt&&m(g.specularMap.channel),specularColorMapUv:pt&&m(g.specularColorMap.channel),specularIntensityMapUv:Ct&&m(g.specularIntensityMap.channel),transmissionMapUv:N&&m(g.transmissionMap.channel),thicknessMapUv:j&&m(g.thicknessMap.channel),alphaMapUv:ut&&m(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Qt||Kn),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(yt||ut),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&Qt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Q,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:w,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(bt=>bt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:yt&&g.map.isVideoTexture===!0&&le.getTransfer(g.map.colorSpace)===xe,decodeVideoTextureEmissive:pe&&g.emissiveMap.isVideoTexture===!0&&le.getTransfer(g.emissiveMap.colorSpace)===xe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ln,flipSided:g.side===In,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Wt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&g.extensions.multiDraw===!0||zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function x(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)y.push(C),y.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(d(y,g),p(y,g)),y.push(g.customProgramCacheKey),y.join()}function d(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function p(g,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function _(g){let y=u[g.type],C;if(y){let R=Ni[y];C=Of.clone(R.uniforms)}else C=g.uniforms;return C}function S(g,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new Xv(i,y,g,s),c.push(C),h.set(y,C)),C}function b(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function M(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:M}}function Jv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Kv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rd(){let i=[],t=0,e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,v,x,d,p){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:m,material:v,materialVariant:r(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:p},i[t]=_):(_.id=u.id,_.object=u,_.geometry=m,_.material=v,_.materialVariant=r(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=d,_.group=p),t++,_}function l(u,m,v,x,d,p,_){_.reversedDepth===!0&&(d=-d);let S=o(u,m,v,x,d,p);v.transmission>0?n.push(S):v.transparent===!0?s.push(S):e.push(S)}function c(u,m,v,x,d,p){let _=o(u,m,v,x,d,p);v.transmission>0?n.unshift(_):v.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,m){e.length>1&&e.sort(u||Kv),n.length>1&&n.sort(m||sd),s.length>1&&s.sort(m||sd)}function f(){for(let u=t,m=i.length;u<m;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:f,sort:h}}function Qv(){let i=new WeakMap;function t(n,s){let a=i.get(n),r;return a===void 0?(r=new rd,i.set(n,[r])):s>=a.length?(r=new rd,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function jv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new ce};break;case"SpotLight":e={position:new G,direction:new G,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function t1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var e1=0;function n1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function i1(i){let t=new jv,e=t1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,a=new de,r=new de;function o(c){let h=0,f=0,u=0,m=0,v=0,x=0,d=0,p=0,_=0,S=0,b=0,E=0,M=0,g=0,y=0,C=0;c.sort(n1);for(let P=0,L=c.length;P<L;P++){let D=c[P],F=D.color,U=D.intensity,q=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Dn?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*U,f+=F.g*U,u+=F.b*U;else if(D.isSunLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,rt=e.get(D);rt.shadowIntensity=K.intensity,rt.shadowBias=K.bias,rt.shadowNormalBias=K.normalBias,rt.shadowRadius=K.radius,rt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[v]=rt,n.sunShadowMap[v]=k;let St=K.getViewportCount();for(let w=0;w<St;w++)n.sunShadowMatrix[x+w]=K.getMatrix(w),n.sunShadowCascade[x+w]=K._cascadeData[w];x+=St,v++}n.sun[m]=st,m++}else if(D.isDirectionalLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,rt=e.get(D);rt.shadowIntensity=K.intensity,rt.shadowBias=K.bias,rt.shadowNormalBias=K.normalBias,rt.shadowRadius=K.radius,rt.shadowMapSize=K.mapSize,n.directionalShadow[d]=rt,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=D.shadow.matrix,E++}n.directional[d]=st,d++}else if(D.isSpotLight){let st=t.get(D);st.position.setFromMatrixPosition(D.matrixWorld),st.color.copy(F).multiplyScalar(U),st.distance=q,st.coneCos=Math.cos(D.angle),st.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),st.decay=D.decay,n.spot[_]=st;let K=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,K.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[_]=K.matrix,D.castShadow){let rt=e.get(D);rt.shadowIntensity=K.intensity,rt.shadowBias=K.bias,rt.shadowNormalBias=K.normalBias,rt.shadowRadius=K.radius,rt.shadowMapSize=K.mapSize,n.spotShadow[_]=rt,n.spotShadowMap[_]=k,g++}_++}else if(D.isRectAreaLight){let st=t.get(D);st.color.copy(F).multiplyScalar(U),st.halfWidth.set(D.width*.5,0,0),st.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=st,S++}else if(D.isPointLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),st.distance=D.distance,st.decay=D.decay,D.castShadow){let K=D.shadow,rt=e.get(D);rt.shadowIntensity=K.intensity,rt.shadowBias=K.bias,rt.shadowNormalBias=K.normalBias,rt.shadowRadius=K.radius,rt.shadowMapSize=K.mapSize,rt.shadowCameraNear=K.camera.near,rt.shadowCameraFar=K.camera.far,n.pointShadow[p]=rt,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=D.shadow.matrix,M++}n.point[p]=st,p++}else if(D.isHemisphereLight){let st=t.get(D);st.skyColor.copy(D.color).multiplyScalar(U),st.groundColor.copy(D.groundColor).multiplyScalar(U),n.hemi[b]=st,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==m||R.directionalLength!==d||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==S||R.hemiLength!==b||R.numSunShadows!==v||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==g||R.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=d,n.spot.length=_,n.rectArea.length=S,n.point.length=p,n.hemi.length=b,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,R.sunLength=m,R.directionalLength=d,R.pointLength=p,R.spotLength=_,R.rectAreaLength=S,R.hemiLength=b,R.numSunShadows=v,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=g,R.numSpotMaps=y,n.version=e1++)}function l(c,h){let f=0,u=0,m=0,v=0,x=0,d=0,p=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let b=c[_];if(b.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),f++}else if(b.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(b.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),v++}else if(b.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),r.identity(),a.copy(b.matrixWorld),a.premultiply(p),r.extractRotation(a),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),x++}else if(b.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function ad(i){let t=new i1(i),e=[],n=[],s=[];function a(f){h.camera=f,e.length=0,n.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function s1(i){let t=new WeakMap;function e(s,a=0){let r=t.get(s),o;return r===void 0?(o=new ad(i),t.set(s,[o])):a>=r.length?(o=new ad(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var r1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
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
}`,o1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],l1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],od=new de,va=new G,bh=new G;function c1(i,t,e){let n=new Us,s=new Bt,a=new Bt,r=new ie,o=new Po,l=new Io,c={},h=e.maxTextureSize,f={[Ii]:In,[In]:Ii,[ln]:ln},u=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:r1,fragmentShader:a1}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new Ve;v.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(v,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let p=this.type;this.render=function(M,g,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===af&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ei),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==this.type;D&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(U=>U.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,U=M.length;F<U;F++){let q=M[F],k=q.shadow;if(k===void 0){qt("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let st=k.getFrameExtents();s.multiply(st),a.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/st.x),s.x=a.x*st.x,k.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/st.y),s.y=a.y*st.y,k.mapSize.y=a.y));let K=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=K,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===_r){if(q.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new je(s.x,s.y,{format:Dn,type:dn,minFilter:we,magFilter:we,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new yi(s.x,s.y,si),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=Ai,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Fe,k.map.depthTexture.magFilter=Fe}else q.isPointLight?(k.map=new ya(s.x),k.map.depthTexture=new ta(s.x,$n)):(k.map=new je(s.x,s.y),k.map.depthTexture=new yi(s.x,s.y,$n)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=Ai,this.type===aa?(k.map.depthTexture.compareFunction=K?dh:fh,k.map.depthTexture.minFilter=we,k.map.depthTexture.magFilter=we):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Fe,k.map.depthTexture.magFilter=Fe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let rt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,y);let St=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let w=0;w<rt;w++){let Z=k.getCamera(w);if(q.isPointLight){let B=k.camera,tt=k.matrix,J=q.distance||B.far;J!==B.far&&(B.far=J,B.updateProjectionMatrix()),va.setFromMatrixPosition(q.matrixWorld),B.position.copy(va),bh.copy(B.position),bh.add(o1[w]),B.up.copy(l1[w]),B.lookAt(bh),B.updateMatrixWorld(),tt.makeTranslation(-va.x,-va.y,-va.z),od.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),k._frustum.setFromProjectionMatrix(od,B.coordinateSystem,B.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,w),i.clear();else{w===0&&(i.setRenderTarget(k.map),i.clear());let B=k.getViewport(w);r.set(a.x*B.x,a.y*B.y,a.x*B.z,a.y*B.w),L.viewport(r)}n=k.getFrustum(w),b(g,y,Z,q,St,this.type)}k.isPointLightShadow!==!0&&this.type===_r&&_(k,y),k.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(C,R,P)};function _(M,g){let y=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new je(s.x,s.y,{format:Dn,type:dn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,y,u,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,y,m,x,null)}function S(M,g,y,C){let R=null,P=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let L=R.uuid,D=g.uuid,F=c[L];F===void 0&&(F={},c[L]=F);let U=F[D];U===void 0&&(U=R.clone(),F[D]=U,g.addEventListener("dispose",E)),R=U}if(R.visible=g.visible,R.wireframe=g.wireframe,C===_r?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:f[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=y}return R}function b(M,g,y,C,R,P){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===_r)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let F=t.update(M),U=M.material;if(Array.isArray(U)){let q=F.groups;for(let k=0,st=q.length;k<st;k++){let K=q[k],rt=U[K.materialIndex];if(rt&&rt.visible){let St=S(M,rt,C,P);M.onBeforeShadow(i,M,g,y,F,St,K),i.renderBufferDirect(y,null,F,St,M,K),M.onAfterShadow(i,M,g,y,F,St,K)}}}else if(U.visible){let q=S(M,U,C,P);M.onBeforeShadow(i,M,g,y,F,q,null),i.renderBufferDirect(y,null,F,q,M,null),M.onAfterShadow(i,M,g,y,F,q,null)}}let D=M.children;for(let F=0,U=D.length;F<U;F++)b(D[F],g,y,C,R,P)}function E(M){M.target.removeEventListener("dispose",E);for(let y in c){let C=c[y],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function h1(i,t){function e(){let N=!1,j=new ie,lt=null,ut=new ie(0,0,0,0);return{setMask:function(_t){lt!==_t&&!N&&(i.colorMask(_t,_t,_t,_t),lt=_t)},setLocked:function(_t){N=_t},setClear:function(_t,Mt,Wt,ct,Jt){Jt===!0&&(_t*=ct,Mt*=ct,Wt*=ct),j.set(_t,Mt,Wt,ct),ut.equals(j)===!1&&(i.clearColor(_t,Mt,Wt,ct),ut.copy(j))},reset:function(){N=!1,lt=null,ut.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,lt=null,ut=null,_t=null;return{setReversed:function(Mt){if(j!==Mt){let Wt=t.get("EXT_clip_control");Mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),j=Mt;let ct=_t;_t=null,this.setClear(ct)}},getReversed:function(){return j},setTest:function(Mt){Mt?Q(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Mt){lt!==Mt&&!N&&(i.depthMask(Mt),lt=Mt)},setFunc:function(Mt){if(j&&(Mt=Uf[Mt]),ut!==Mt){switch(Mt){case go:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case _o:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case hr:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){_t!==Mt&&(_t=Mt,j&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){N=!1,lt=null,ut=null,_t=null,j=!1}}}function s(){let N=!1,j=null,lt=null,ut=null,_t=null,Mt=null,Wt=null,ct=null,Jt=null;return{setTest:function(Dt){N||(Dt?Q(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Dt){j!==Dt&&!N&&(i.stencilMask(Dt),j=Dt)},setFunc:function(Dt,bt,jt){(lt!==Dt||ut!==bt||_t!==jt)&&(i.stencilFunc(Dt,bt,jt),lt=Dt,ut=bt,_t=jt)},setOp:function(Dt,bt,jt){(Mt!==Dt||Wt!==bt||ct!==jt)&&(i.stencilOp(Dt,bt,jt),Mt=Dt,Wt=bt,ct=jt)},setLocked:function(Dt){N=Dt},setClear:function(Dt){Jt!==Dt&&(i.clearStencil(Dt),Jt=Dt)},reset:function(){N=!1,j=null,lt=null,ut=null,_t=null,Mt=null,Wt=null,ct=null,Jt=null}}}let a=new e,r=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,v=[],x=null,d=!1,p=null,_=null,S=null,b=null,E=null,M=null,g=null,y=new ce(0,0,0),C=0,R=!1,P=null,L=null,D=null,F=null,U=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,st=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=st>=1):K.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=st>=2);let rt=null,St={},w=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),B=new ie().fromArray(w),tt=new ie().fromArray(Z);function J(N,j,lt,ut){let _t=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(N,Mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<lt;Wt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(j+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return Mt}let $={};$[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),r.setFunc(cr),Qt(!1),rn(Wc),Q(i.CULL_FACE),se(ei);function Q(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ht(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function zt(N,j){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[N]===j?!1:(i.bindFramebuffer(N,j),u[N]=j,!0)}function yt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function Ht(N,j){let lt=v,ut=!1;if(N){lt=m.get(j),lt===void 0&&(lt=[],m.set(j,lt));let _t=N.textures;if(lt.length!==_t.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Wt=_t.length;Mt<Wt;Mt++)lt[Mt]=i.COLOR_ATTACHMENT0+Mt;lt.length=_t.length,ut=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,ut=!0);ut&&i.drawBuffers(lt)}function Zt(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Vt={[Os]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};Vt[cf]=i.MIN,Vt[Wo]=i.MAX;let Ft={[Xn]:i.ZERO,[Ue]:i.ONE,[hf]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[gf]:i.SRC_ALPHA_SATURATE,[pf]:i.DST_COLOR,[ff]:i.DST_ALPHA,[uf]:i.ONE_MINUS_SRC_COLOR,[ni]:i.ONE_MINUS_SRC_ALPHA,[mf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[yf]:i.ONE_MINUS_CONSTANT_ALPHA};function se(N,j,lt,ut,_t,Mt,Wt,ct,Jt,Dt){if(N===ei){d===!0&&(ht(i.BLEND),d=!1);return}if(d===!1&&(Q(i.BLEND),d=!0),N!==cn){if(N!==p||Dt!==R){if((_!==Os||E!==Os)&&(i.blendEquation(i.FUNC_ADD),_=Os,E=Os),Dt)switch(N){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",N);break}else switch(N){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",N);break}S=null,b=null,M=null,g=null,y.set(0,0,0),C=0,p=N,R=Dt}return}_t=_t||j,Mt=Mt||lt,Wt=Wt||ut,(j!==_||_t!==E)&&(i.blendEquationSeparate(Vt[j],Vt[_t]),_=j,E=_t),(lt!==S||ut!==b||Mt!==M||Wt!==g)&&(i.blendFuncSeparate(Ft[lt],Ft[ut],Ft[Mt],Ft[Wt]),S=lt,b=ut,M=Mt,g=Wt),(ct.equals(y)===!1||Jt!==C)&&(i.blendColor(ct.r,ct.g,ct.b,Jt),y.copy(ct),C=Jt),p=N,R=!1}function Je(N,j){N.side===ln?ht(i.CULL_FACE):Q(i.CULL_FACE);let lt=N.side===In;j&&(lt=!lt),Qt(lt),N.blending===yr&&N.transparent===!1?se(ei):se(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let ut=N.stencilWrite;o.setTest(ut),ut&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),We(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function rn(N){N!==sf?(Q(i.CULL_FACE),N!==L&&(N===Wc?i.cullFace(i.BACK):N===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),L=N}function pe(N){N!==D&&(k&&i.lineWidth(N),D=N)}function We(N,j,lt){N?(Q(i.POLYGON_OFFSET_FILL),(F!==j||U!==lt)&&(F=j,U=lt,r.getReversed()&&(j=-j,lt=-lt),i.polygonOffset(j,lt))):ht(i.POLYGON_OFFSET_FILL)}function Un(N){N?Q(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Kn(N){N===void 0&&(N=i.TEXTURE0+q-1),rt!==N&&(i.activeTexture(N),rt=N)}function O(N,j,lt){lt===void 0&&(rt===null?lt=i.TEXTURE0+q-1:lt=rt);let ut=St[lt];ut===void 0&&(ut={type:void 0,texture:void 0},St[lt]=ut),(ut.type!==N||ut.texture!==j)&&(rt!==lt&&(i.activeTexture(lt),rt=lt),i.bindTexture(N,j||$[N]),ut.type=N,ut.texture=j)}function Qn(){let N=St[rt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Le(){try{i.compressedTexImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function mt(){try{i.texSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Ke(){try{i.texSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function T(){try{i.texStorage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function ot(){try{i.texImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function it(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function dt(N,j){f[N]!==j&&(i.pixelStorei(N,j),f[N]=j)}function gt(N){B.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),B.copy(N))}function et(N){tt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),tt.copy(N))}function nt(N,j){let lt=c.get(j);lt===void 0&&(lt=new WeakMap,c.set(j,lt));let ut=lt.get(N);ut===void 0&&(ut=i.getUniformBlockIndex(j,N.name),i.uniformBlockBinding(j,ut,ut),lt.set(N,ut))}function pt(N,j,lt){let _t=c.get(j).get(N);l[_t]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,lt),l[_t]=lt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},rt=null,St={},u={},l={},m=new WeakMap,v=[],x=null,d=!1,p=null,_=null,S=null,b=null,E=null,M=null,g=null,y=new ce(0,0,0),C=0,R=!1,P=null,L=null,D=null,F=null,U=null,B.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Q,disable:ht,bindFramebuffer:zt,getBoundFramebuffer:yt,drawBuffers:Ht,useProgram:Zt,setBlending:se,setMaterial:Je,setFlipSided:Qt,setCullFace:rn,setLineWidth:pe,setPolygonOffset:We,setScissorTest:Un,activeTexture:Kn,bindTexture:O,unbindTexture:Qn,compressedTexImage2D:Le,compressedTexImage3D:De,texImage2D:H,texImage3D:ot,pixelStorei:dt,getParameter:it,updateUBOMapping:nt,uniformBlockBinding:pt,texStorage2D:I,texStorage3D:T,texSubImage2D:mt,texSubImage3D:Ke,compressedTexSubImage2D:Gt,compressedTexSubImage3D:$t,scissor:gt,viewport:et,reset:Ct}}function u1(i,t,e,n,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,f=new Set,u,m=new WeakMap,v=new Set,x=new FinalizationRegistry(I=>v.delete(I)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,T){return d?new OffscreenCanvas(I,T):Xr("canvas")}function _(I,T,H){let ot=1,it=$t(I);if((it.width>H||it.height>H)&&(ot=H/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let dt=Math.floor(ot*it.width),gt=Math.floor(ot*it.height);u===void 0&&(u=p(dt,gt));let et=T?p(dt,gt):u;return et.width=dt,et.height=gt,et.getContext("2d").drawImage(I,0,0,dt,gt),qt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+dt+"x"+gt+")."),et}else return"data"in I&&qt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function S(I){return I.type===si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,T,H,ot,it,dt=!1){if(I!==null){if(i[I]!==void 0)return i[I];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let gt;ot&&(gt=t.get("EXT_texture_norm16"),gt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===i.RED&&(H===i.FLOAT&&(et=i.R32F),H===i.HALF_FLOAT&&(et=i.R16F),H===i.UNSIGNED_BYTE&&(et=i.R8),H===i.UNSIGNED_SHORT&&gt&&(et=gt.R16_EXT),H===i.SHORT&&gt&&(et=gt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.R8UI),H===i.UNSIGNED_SHORT&&(et=i.R16UI),H===i.UNSIGNED_INT&&(et=i.R32UI),H===i.BYTE&&(et=i.R8I),H===i.SHORT&&(et=i.R16I),H===i.INT&&(et=i.R32I)),T===i.RG&&(H===i.FLOAT&&(et=i.RG32F),H===i.HALF_FLOAT&&(et=i.RG16F),H===i.UNSIGNED_BYTE&&(et=i.RG8),H===i.UNSIGNED_SHORT&&gt&&(et=gt.RG16_EXT),H===i.SHORT&&gt&&(et=gt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.RG8UI),H===i.UNSIGNED_SHORT&&(et=i.RG16UI),H===i.UNSIGNED_INT&&(et=i.RG32UI),H===i.BYTE&&(et=i.RG8I),H===i.SHORT&&(et=i.RG16I),H===i.INT&&(et=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.RGB8UI),H===i.UNSIGNED_SHORT&&(et=i.RGB16UI),H===i.UNSIGNED_INT&&(et=i.RGB32UI),H===i.BYTE&&(et=i.RGB8I),H===i.SHORT&&(et=i.RGB16I),H===i.INT&&(et=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),H===i.UNSIGNED_INT&&(et=i.RGBA32UI),H===i.BYTE&&(et=i.RGBA8I),H===i.SHORT&&(et=i.RGBA16I),H===i.INT&&(et=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_SHORT&&gt&&(et=gt.RGB16_EXT),H===i.SHORT&&gt&&(et=gt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),T===i.RGBA){let nt=dt?Wr:le.getTransfer(it);H===i.FLOAT&&(et=i.RGBA32F),H===i.HALF_FLOAT&&(et=i.RGBA16F),H===i.UNSIGNED_BYTE&&(et=nt===xe?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&gt&&(et=gt.RGBA16_EXT),H===i.SHORT&&gt&&(et=gt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function g(I,T){let H;return I?T===null||T===$n||T===Bs?H=i.DEPTH24_STENCIL8:T===si?H=i.DEPTH32F_STENCIL8:T===Mr&&(H=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$n||T===Bs?H=i.DEPTH_COMPONENT24:T===si?H=i.DEPTH_COMPONENT32F:T===Mr&&(H=i.DEPTH_COMPONENT16),H}function y(I,T){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Fe&&I.minFilter!==we?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function C(I){let T=new WeakRef(I);n.get(I).__ref=T,v.add(T),x.register(I,T,T)}function R(I){let T=n.get(I).__ref;T!==void 0&&(v.delete(T),x.unregister(T))}function P(I){D(I.target)}function L(I){F(I.target)}function D(I){I.removeEventListener("dispose",P),R(I),q(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function F(I){I.removeEventListener("dispose",L),R(I),st(I)}function U(){for(let I of v){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):D(T))}v.clear(),f.clear()}function q(I){let T=n.get(I);if(T.__webglInit===void 0)return;let H=I.source,ot=m.get(H);if(ot){let it=ot[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(I),Object.keys(ot).length===0&&m.delete(H)}n.remove(I)}function k(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let H=I.source,ot=m.get(H);delete ot[T.__cacheKey],r.memory.textures--}function st(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=I.depthTexture;if(H&&H.renderTarget===I&&D(H),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let dt=0;dt<T.__webglFramebuffer[it].length;dt++)i.deleteFramebuffer(T.__webglFramebuffer[it][dt]);else i.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)i.deleteFramebuffer(T.__webglFramebuffer[it]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ot=I.textures;for(let it=0,dt=ot.length;it<dt;it++){let gt=n.get(ot[it]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),r.memory.textures--),n.remove(ot[it])}n.remove(I)}let K=0;function rt(){K=0}function St(){return K}function w(I){K=I}function Z(){let I=K;return I>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,I}function B(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function tt(I,T){let H=n.get(I);if(I.isVideoTexture&&Ke(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let ot=I.image;if(ot===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{se(H,I,T);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function J(I,T){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){se(H,I,T);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function $(I,T){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){se(H,I,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function Q(I,T){let H=n.get(I);if(I.version>0&&H.__version!==I.version){Je(H,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let ht={[Ti]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},zt={[Fe]:i.NEAREST,[qo]:i.NEAREST_MIPMAP_NEAREST,[ih]:i.NEAREST_MIPMAP_LINEAR,[we]:i.LINEAR,[Sf]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},yt={[Af]:i.NEVER,[ph]:i.ALWAYS,[Rf]:i.LESS,[fh]:i.LEQUAL,[Cf]:i.EQUAL,[dh]:i.GEQUAL,[Pf]:i.GREATER,[If]:i.NOTEQUAL};function Ht(I,T){let H=T.magFilter,ot=T.minFilter;if(T.type===si&&T.format!==Ai&&T.format!==Li&&t.has("OES_texture_float_linear")===!1&&((H!==Fe||ot!==Fe&&ot!==qo)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Fe,ot=ot!==Fe&&ot!==we&&T.mipmaps.length>0?qo:Fe),i.texParameteri(I,i.TEXTURE_WRAP_S,ht[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ht[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ht[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,zt[H]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,zt[ot]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,yt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fe||T.minFilter!==ih&&T.minFilter!==Ln||T.type===si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Zt(I,T){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",P),C(T));let ot=T.source,it=m.get(ot);it===void 0&&(it={},m.set(ot,it));let dt=B(T);if(dt!==I.__cacheKey){it[dt]===void 0&&(it[dt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),it[dt].usedTimes++;let gt=it[I.__cacheKey];gt!==void 0&&(it[I.__cacheKey].usedTimes--,gt.usedTimes===0&&k(T)),I.__cacheKey=dt,I.__webglTexture=it[dt].texture}return H}function Vt(I,T,H){return Math.floor(Math.floor(I/H)/T)}function Ft(I,T,H,ot){let dt=I.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,ot,T.data);else{dt.sort((Ct,N)=>Ct.start-N.start);let gt=0;for(let Ct=1;Ct<dt.length;Ct++){let N=dt[gt],j=dt[Ct],lt=N.start+N.count,ut=Vt(j.start,T.width,4),_t=Vt(N.start,T.width,4);j.start<=lt+1&&ut===_t&&Vt(j.start+j.count-1,T.width,4)===ut?N.count=Math.max(N.count,j.start+j.count-N.start):(++gt,dt[gt]=j)}dt.length=gt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ct=0,N=dt.length;Ct<N;Ct++){let j=dt[Ct],lt=Math.floor(j.start/4),ut=Math.ceil(j.count/4),_t=lt%T.width,Mt=Math.floor(lt/T.width),Wt=ut,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Mt,Wt,ct,H,ot,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function se(I,T,H){let ot=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=i.TEXTURE_3D);let it=Zt(I,T),dt=T.source;e.bindTexture(ot,I.__webglTexture,i.TEXTURE0+H);let gt=n.get(dt);if(dt.version!==gt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ct=le.getPrimaries(le.workingColorSpace),Jt=T.colorSpace===$i?null:le.getPrimaries(T.colorSpace),Dt=T.colorSpace===$i||ct===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let nt=_(T.image,!1,s.maxTextureSize);nt=Gt(T,nt);let pt=a.convert(T.format,T.colorSpace),Ct=a.convert(T.type),N=M(T.internalFormat,pt,Ct,T.normalized,T.colorSpace,T.isVideoTexture);Ht(ot,T);let j,lt=T.mipmaps,ut=T.isVideoTexture!==!0,_t=gt.__version===void 0||it===!0,Mt=dt.dataReady,Wt=y(T,nt);if(T.isDepthTexture)N=g(T.format===Li,T.type),_t&&(ut?e.texStorage2D(i.TEXTURE_2D,1,N,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,N,nt.width,nt.height,0,pt,Ct,null));else if(T.isDataTexture)if(lt.length>0){ut&&_t&&e.texStorage2D(i.TEXTURE_2D,Wt,N,lt[0].width,lt[0].height);for(let ct=0,Jt=lt.length;ct<Jt;ct++)j=lt[ct],ut?Mt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,pt,Ct,j.data):e.texImage2D(i.TEXTURE_2D,ct,N,j.width,j.height,0,pt,Ct,j.data);T.generateMipmaps=!1}else ut?(_t&&e.texStorage2D(i.TEXTURE_2D,Wt,N,nt.width,nt.height),Mt&&Ft(T,nt,pt,Ct)):e.texImage2D(i.TEXTURE_2D,0,N,nt.width,nt.height,0,pt,Ct,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ut&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,N,lt[0].width,lt[0].height,nt.depth);for(let ct=0,Jt=lt.length;ct<Jt;ct++)if(j=lt[ct],T.format!==Ge)if(pt!==null)if(ut){if(Mt)if(T.layerUpdates.size>0){let Dt=yh(j.width,j.height,T.format,T.type);for(let bt of T.layerUpdates){let jt=j.data.subarray(bt*Dt/j.data.BYTES_PER_ELEMENT,(bt+1)*Dt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,bt,j.width,j.height,1,pt,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,nt.depth,pt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,N,j.width,j.height,nt.depth,0,j.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,nt.depth,pt,Ct,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,N,j.width,j.height,nt.depth,0,pt,Ct,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ut&&_t&&e.texStorage2D(i.TEXTURE_2D,Wt,N,lt[0].width,lt[0].height);for(let ct=0,Jt=lt.length;ct<Jt;ct++)j=lt[ct],T.format!==Ge?pt!==null?ut?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,pt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,N,j.width,j.height,0,j.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Mt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,pt,Ct,j.data):e.texImage2D(i.TEXTURE_2D,ct,N,j.width,j.height,0,pt,Ct,j.data)}else if(T.isDataArrayTexture)if(ut){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,N,nt.width,nt.height,nt.depth),Mt)if(T.layerUpdates.size>0){let ct=yh(nt.width,nt.height,T.format,T.type);for(let Jt of T.layerUpdates){let Dt=nt.data.subarray(Jt*ct/nt.data.BYTES_PER_ELEMENT,(Jt+1)*ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,nt.width,nt.height,1,pt,Ct,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,Ct,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,nt.width,nt.height,nt.depth,0,pt,Ct,nt.data);else if(T.isData3DTexture)ut?(_t&&e.texStorage3D(i.TEXTURE_3D,Wt,N,nt.width,nt.height,nt.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,Ct,nt.data)):e.texImage3D(i.TEXTURE_3D,0,N,nt.width,nt.height,nt.depth,0,pt,Ct,nt.data);else if(T.isFramebufferTexture){if(_t)if(ut)e.texStorage2D(i.TEXTURE_2D,Wt,N,nt.width,nt.height);else{let ct=nt.width,Jt=nt.height;for(let Dt=0;Dt<Wt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,N,ct,Jt,0,pt,Ct,null),ct>>=1,Jt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ct){ct.appendChild(nt),f.add(T),ct.onpaint=jt=>{let qe=jt.changedElements;for(let di of f)qe.includes(di.image)&&(di.needsUpdate=!0)},ct.requestPaint();return}let Jt;try{Jt=ct.getElementImageDefaultSize(nt)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;ct.requestPaint();return}let Dt=Math.ceil(Jt.width),bt=Math.ceil(Jt.height);if(Dt===0||bt===0)return;(_t||I.__width!==Dt||I.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Dt,I.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Dt,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ut&&_t){let ct=$t(lt[0]);e.texStorage2D(i.TEXTURE_2D,Wt,N,ct.width,ct.height)}for(let ct=0,Jt=lt.length;ct<Jt;ct++)j=lt[ct],ut?Mt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,pt,Ct,j):e.texImage2D(i.TEXTURE_2D,ct,N,pt,Ct,j);T.generateMipmaps=!1}else if(ut){if(_t){let ct=$t(nt);e.texStorage2D(i.TEXTURE_2D,Wt,N,ct.width,ct.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Ct,nt)}else e.texImage2D(i.TEXTURE_2D,0,N,pt,Ct,nt);S(T)&&T.mipmapsAutoUpdate===!0&&b(ot),gt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Je(I,T,H){if(T.image.length!==6)return;let ot=Zt(I,T),it=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let dt=n.get(it);if(it.version!==dt.__version||ot===!0){e.activeTexture(i.TEXTURE0+H);let gt=le.getPrimaries(le.workingColorSpace),et=T.colorSpace===$i?null:le.getPrimaries(T.colorSpace),nt=T.colorSpace===$i||gt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ct=T.image[0]&&T.image[0].isDataTexture,N=[];for(let bt=0;bt<6;bt++)!pt&&!Ct?N[bt]=_(T.image[bt],!0,s.maxCubemapSize):N[bt]=Ct?T.image[bt].image:T.image[bt],N[bt]=Gt(T,N[bt]);let j=N[0],lt=a.convert(T.format,T.colorSpace),ut=a.convert(T.type),_t=M(T.internalFormat,lt,ut,T.normalized,T.colorSpace),Mt=T.isVideoTexture!==!0,Wt=dt.__version===void 0||ot===!0,ct=it.dataReady,Jt=y(T,j);Ht(i.TEXTURE_CUBE_MAP,T);let Dt;if(T.isDepthTexture){if(_t=g(T.format===Li,T.type),Wt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,j.width,j.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,j.width,j.height,0,lt,ut,null)}else if(pt){Mt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,_t,j.width,j.height);for(let bt=0;bt<6;bt++){Dt=N[bt].mipmaps;for(let jt=0;jt<Dt.length;jt++){let qe=Dt[jt];T.format!==Ge?lt!==null?Mt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,qe.width,qe.height,lt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,_t,qe.width,qe.height,0,qe.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,qe.width,qe.height,lt,ut,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,_t,qe.width,qe.height,0,lt,ut,qe.data)}}}else{if(Dt=T.mipmaps,Mt&&Wt){Dt.length>0&&Jt++;let bt=$t(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,_t,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Ct){Mt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,N[bt].width,N[bt].height,lt,ut,N[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,N[bt].width,N[bt].height,0,lt,ut,N[bt].data);for(let jt=0;jt<Dt.length;jt++){let di=Dt[jt].image[bt].image;Mt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,di.width,di.height,lt,ut,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,_t,di.width,di.height,0,lt,ut,di.data)}}else{Mt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,lt,ut,N[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,lt,ut,N[bt]);for(let jt=0;jt<Dt.length;jt++){let qe=Dt[jt];Mt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,lt,ut,qe.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,_t,lt,ut,qe.image[bt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),dt.__version=it.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Qt(I,T,H,ot,it,dt){let gt=a.convert(H.format,H.colorSpace),et=a.convert(H.type),nt=M(H.internalFormat,gt,et,H.normalized,H.colorSpace),pt=n.get(T),Ct=n.get(H);if(Ct.__renderTarget=T,!pt.__hasExternalTextures){let N=Math.max(1,T.width>>dt),j=Math.max(1,T.height>>dt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,dt,nt,N,j,T.depth,0,gt,et,null):e.texImage2D(it,dt,nt,N,j,0,gt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,it,Ct.__webglTexture,0,De(T)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,it,Ct.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(I,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let ot=T.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,dt=g(T.stencilBuffer,it),gt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(T),dt,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(T),dt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,I)}else{let ot=T.textures;for(let it=0;it<ot.length;it++){let dt=ot[it],gt=a.convert(dt.format,dt.colorSpace),et=a.convert(dt.type),nt=M(dt.internalFormat,gt,et,dt.normalized,dt.colorSpace);mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(T),nt,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(T),nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,nt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(I,T,H){let ot=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(T.depthTexture);it.__renderTarget=T;let dt=ot?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||dt.width!==T.width||dt.height!==T.height)&&(dt.width=T.width,dt.height=T.height,T.depthTexture.needsUpdate=!0),ot?Q(T.depthTexture,0):tt(T.depthTexture,0);let gt=it.__webglTexture,et=De(T),nt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,pt=T.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ai)mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,gt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,gt,0);else if(T.depthTexture.format===Li)mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,gt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(I){let T=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=ot}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let ot=0;ot<6;ot++)pe(T.__webglFramebuffer[ot],I,ot);else I.texture.mipmaps.length>0?pe(T.__webglFramebuffer[0],I,0):pe(T.__webglFramebuffer,I,0);else if(H){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=i.createRenderbuffer(),rn(T.__webglDepthbuffer[ot],I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,dt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),rn(T.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(I,T,H){let ot=n.get(I);T!==void 0&&Qt(ot.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&We(I)}function Kn(I){let T=I.texture,H=n.get(I),ot=n.get(T);I.addEventListener("dispose",L),C(I);let it=I.textures,dt=I.isWebGLCubeRenderTarget===!0,gt=it.length>1;if(gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=T.version,r.memory.textures++),dt){H.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps.length>0){H.__webglFramebuffer[et]=[];for(let nt=0;nt<T.mipmaps.length;nt++)H.__webglFramebuffer[et][nt]=i.createFramebuffer()}else H.__webglFramebuffer[et]=i.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)H.__webglFramebuffer[et]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(gt)for(let et=0,nt=it.length;et<nt;et++){let pt=n.get(it[et]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&mt(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let et=0;et<it.length;et++){let nt=it[et];H.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[et]);let pt=a.convert(nt.format,nt.colorSpace),Ct=a.convert(nt.type),N=M(nt.internalFormat,pt,Ct,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),j=De(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,H.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),rn(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)Qt(H.__webglFramebuffer[et][nt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else Qt(H.__webglFramebuffer[et],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(T)?b(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let et=0,nt=it.length;et<nt;et++){let pt=it[et],Ct=n.get(pt),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Ct.__webglTexture),Ht(N,pt),Qt(H.__webglFramebuffer,I,pt,i.COLOR_ATTACHMENT0+et,N,0),S(pt)&&b(N)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ot.__webglTexture),Ht(et,T),T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)Qt(H.__webglFramebuffer[nt],I,T,i.COLOR_ATTACHMENT0,et,nt);else Qt(H.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,et,0);S(T)?b(et):T.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&We(I)}function O(I){let T=I.textures;for(let H=0,ot=T.length;H<ot;H++){let it=T[H];if(S(it)&&it.mipmapsAutoUpdate===!0){let dt=E(I),gt=n.get(it).__webglTexture;e.bindTexture(dt,gt),b(dt),e.unbindTexture()}}}let Qn=[];function Le(I){if(I.samples>0){if(mt(I)===!1){let T=I.textures,H=I.width,ot=I.height,it=i.COLOR_BUFFER_BIT,dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(I),et=T.length>1;if(et)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Ct=n.get(T[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,H,ot,0,0,H,ot,it,i.NEAREST),l===!0&&(Qn.length=0,Qn.push(i.COLOR_ATTACHMENT0+pt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Qn.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Ct=n.get(T[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function De(I){return Math.min(s.maxSamples,I.samples)}function mt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ke(I){let T=r.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Gt(I,T){let H=I.colorSpace,ot=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Ns&&H!==$i&&(le.getTransfer(H)===xe?(ot!==Ge||it!==Yn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",H)),T}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=rt,this.getTextureUnits=St,this.setTextureUnits=w,this.setTexture2D=tt,this.setTexture2DArray=J,this.setTexture3D=$,this.setTextureCube=Q,this.rebindTextures=Un,this.setupRenderTarget=Kn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=mt,this.dispose=U}function f1(i,t){function e(n,s=$i){let a,r=le.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Ge)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===Dn)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===ha||n===ua||n===fa||n===da)if(r===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ha)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ha)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===jo||n===tl||n===el)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Qo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl||n===rl||n===al||n===pa||n===ol)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===nl||n===il)return r===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===sl)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return a.COMPRESSED_R11_EAC;if(n===al)return a.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return a.COMPRESSED_RG11_EAC;if(n===ol)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===ll)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bl||n===Sl||n===wl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===bl)return r===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Tl||n===ma||n===Al)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===El)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ve({vertexShader:d1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends Ri{constructor(t,e){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,v=null,x=typeof XRWebGLBinding<"u",d=new Ph,p={},_=e.getContextAttributes(),S=null,b=null,E=[],M=[],g=new Bt,y=null,C=null,R=new Cn;R.viewport=new ie;let P=new Cn;P.viewport=new ie;let L=[R,P],D=new Go,F=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let tt=E[B];return tt===void 0&&(tt=new pr,E[B]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(B){let tt=E[B];return tt===void 0&&(tt=new pr,E[B]=tt),tt.getGripSpace()},this.getHand=function(B){let tt=E[B];return tt===void 0&&(tt=new pr,E[B]=tt),tt.getHandSpace()};function q(B){let tt=M.indexOf(B.inputSource);if(tt===-1)return;let J=E[tt];J!==void 0&&(J.update(B.inputSource,B.frame,c||r),J.dispatchEvent({type:B.type,data:B.inputSource}))}function k(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",st);for(let B=0;B<E.length;B++){let tt=M[B];tt!==null&&(M[B]=null,E[B].disconnect(tt))}F=null,U=null,d.reset();for(let B in p)delete p[B];if(t.setRenderTarget(S),m=null,u=null,f=null,s=null,b=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),C!==null){let B=C.camera;B.fov=C.fov,B.zoom=C.zoom,B.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){a=B,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",k),s.addEventListener("inputsourceschange",st),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,$=null,Q=null;_.depth&&(Q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=_.stencil?Li:Ai,$=_.stencil?Bs:$n);let ht={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:a};f=this.getBinding(),u=f.createProjectionLayer(ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new je(u.textureWidth,u.textureHeight,{format:Ge,type:Yn,depthTexture:new yi(u.textureWidth,u.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new je(m.framebufferWidth,m.framebufferHeight,{format:Ge,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function st(B){for(let tt=0;tt<B.removed.length;tt++){let J=B.removed[tt],$=M.indexOf(J);$>=0&&(M[$]=null,E[$].disconnect(J))}for(let tt=0;tt<B.added.length;tt++){let J=B.added[tt],$=M.indexOf(J);if($===-1){for(let ht=0;ht<E.length;ht++)if(ht>=M.length){M.push(J),$=ht;break}else if(M[ht]===null){M[ht]=J,$=ht;break}if($===-1)break}let Q=E[$];Q&&Q.connect(J)}}function K(B,tt){tt===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(tt.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let tt=B.near,J=B.far;d.texture!==null&&(d.depthNear>0&&(tt=d.depthNear),d.depthFar>0&&(J=d.depthFar)),D.near=P.near=R.near=tt,D.far=P.far=R.far=J,(F!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,U=D.far),D.layers.mask=B.layers.mask|6,R.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let $=B.parent,Q=D.cameras;K(D,$);for(let ht=0;ht<Q.length;ht++)K(Q[ht],$);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&B.isPerspectiveCamera&&(C={camera:B,fov:B.fov,zoom:B.zoom}),rt(B,D,$)};function rt(B,tt,J){J===null?B.matrix.copy(tt.matrixWorld):(B.matrix.copy(J.matrixWorld),B.matrix.invert(),B.matrix.multiply(tt.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(tt.projectionMatrix),B.projectionMatrixInverse.copy(tt.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=wo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(B){return p[B]};let St=null;function w(B,tt){if(h=tt.getViewerPose(c||r),v=tt,h!==null){let J=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let $=!1;J.length!==D.cameras.length&&(D.cameras.length=0,$=!0);for(let yt=0;yt<J.length;yt++){let Ht=J[yt],Zt=null;if(m!==null)Zt=m.getViewport(Ht);else{let Ft=f.getViewSubImage(u,Ht);Zt=Ft.viewport,yt===0&&(t.setRenderTargetTextures(b,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(b))}let Vt=L[yt];Vt===void 0&&(Vt=new Cn,Vt.layers.enable(yt),Vt.viewport=new ie,L[yt]=Vt),Vt.matrix.fromArray(Ht.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Ht.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),yt===0&&(D.matrix.copy(Vt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),$===!0&&D.cameras.push(Vt)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let yt=f.getDepthInformation(J[0]);yt&&yt.isValid&&yt.texture&&d.init(yt,s.renderState)}if(Q&&Q.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let yt=0;yt<J.length;yt++){let Ht=J[yt].camera;if(Ht){let Zt=p[Ht];Zt||(Zt=new ea,p[Ht]=Zt);let Vt=f.getCameraImage(Ht);Zt.sourceTexture=Vt}}}}for(let J=0;J<E.length;J++){let $=M[J],Q=E[J];$!==null&&Q!==void 0&&Q.update($,tt,c||r)}St&&St(B,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),v=null}let Z=new ld;Z.setAnimationLoop(w),this.setAnimationLoop=function(B){St=B},this.dispose=function(){}}},m1=new de,vd=new Yt;vd.set(-1,0,0,0,1,0,0,0,1);function g1(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,xh(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,_,S,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(d,p):p.isMeshLambertMaterial?(a(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(d,p),f(d,p)):p.isMeshPhongMaterial?(a(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(d,p),u(d,p),p.isMeshPhysicalMaterial&&m(d,p,b)):p.isMeshMatcapMaterial?(a(d,p),v(d,p)):p.isMeshDepthMaterial?a(d,p):p.isMeshDistanceMaterial?(a(d,p),x(d,p)):p.isMeshNormalMaterial?a(d,p):p.isLineBasicMaterial?(r(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,_,S):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===In&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===In&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let _=t.get(p),S=_.envMap,b=_.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(vd),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function r(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,_,S){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*_,d.scale.value=S*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,_){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){let _=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x1(i,t,e,n){let s={},a={};function r(_,S){let b=S.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,S){let b=s[_.id];b===void 0&&(v(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",d));let E=S.program;n.updateUBOMapping(_,E);let M=t.render.frame;a[_.id]!==M&&(c(_),a[_.id]=M)}function l(_){let S=i.createBuffer(),b=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],b=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,g=b.length;M<g;M++){let y=b[M];if(Array.isArray(y))for(let C=0,R=y.length;C<R;C++)h(y[C],M,C,E);else h(y,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,b,E){if(u(_,S,b,E)===!0){let M=_.__offset,g=_.value;if(Array.isArray(g)){let y=0;for(let C=0;C<g.length;C++){let R=g[C],P=x(R,!0);f(R,_.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function f(_,S,b){typeof _=="number"||typeof _=="boolean"?S[b]=_:_.isMatrix3?(S[b]=_.elements[0],S[b+1]=_.elements[1],S[b+2]=_.elements[2],S[b+3]=0,S[b+4]=_.elements[3],S[b+5]=_.elements[4],S[b+6]=_.elements[5],S[b+7]=0,S[b+8]=_.elements[6],S[b+9]=_.elements[7],S[b+10]=_.elements[8],S[b+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-b),b):_.toArray(S,b)}function u(_,S,b,E){let M=_.value,g=S+"_"+b;if(Array.isArray(M)){E[g]===void 0&&(E[g]=[]);let y=E[g],C=!1;for(let R=0;R<M.length;R++)m(M[R],y,R)===!0&&(C=!0);return C}return m(M,E,g)}function m(_,S,b){if(S[b]===void 0)return typeof _=="number"||typeof _=="boolean"?S[b]=_:ArrayBuffer.isView(_)?S[b]=_.slice():S[b]=_.clone(),!0;{let E=S[b];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function v(_){let S=_.uniforms,b=0,E=16;for(let g=0,y=S.length;g<y;g++){let C=Array.isArray(S[g])?S[g]:[S[g]];for(let R=0,P=C.length;R<P;R++){let L=C[R],D=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(S[g])||Array.isArray(L.value),U=b;for(let k=0,st=D.length;k<st;k++){let K=D[k],rt=x(K,F),St=b%E,w=St%rt.boundary,Z=St+w;b+=w,Z!==0&&E-Z<rt.storage&&(b+=E-Z),k===0&&(U=b),b+=rt.storage}let q=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new q((b-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let M=b%E;return M>0&&(b+=E-M),_.__size=b,_.__cache={},this}function x(_,S){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(_){let S=_.target;S.removeEventListener("dispose",d),i.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},a={}}return{bind:r,update:o,dispose:p}}var v1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function _1(){return Di===null&&(Di=new Wn(v1,16,16,Dn,dn),Di.name="DFG_LUT",Di.minFilter=we,Di.magFilter=we,Di.wrapS=zn,Di.wrapT=zn,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Nl=class{constructor(t={}){let{canvas:e=Df(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Yn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=r;let x=m,d=new Set([Ko,Jo,Zo]),p=new Set([Yn,$n,Mr,Bs,Yo,$o]),_=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,g=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,L=null,D=null,F=null,U=null;this._outputColorSpace=Rn;let q=0,k=0,st=null,K=-1,rt=null,St=new ie,w=new ie,Z=null,B=new ce(0),tt=0,J=e.width,$=e.height,Q=1,ht=null,zt=null,yt=new ie(0,0,J,$),Ht=new ie(0,0,J,$),Zt=!1,Vt=new Us,Ft=new Co,se=!1,Je=!1,Qt=new de,rn=new G,pe=new ie,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function Kn(){return st===null?Q:1}let O=n;function Qn(A,z){return e.getContext(A,z)}let Le,De,mt,Ke,Gt,$t,I,T,H,ot,it,dt,gt,et,nt,pt,Ct,N,j,lt,ut,_t,Mt;try{let A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),O===null){let z="webgl2";if(O=Qn(z,A),O===null)throw Qn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(A){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Ot("WebGLRenderer: "+A.message),A}function Wt(){Le=new Px(O),Le.init(),ut=new f1(O,Le),De=new _x(O,Le,t,ut),mt=new h1(O,Le),De.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),D=O.createFramebuffer(),F=O.createFramebuffer(),U=O.createFramebuffer(),Ke=new Dx(O),Gt=new Jv,$t=new u1(O,Le,mt,Gt,De,ut,Ke),I=new Cx(R),T=new L0(O),_t=new xx(O,T),H=new Ix(O,T,Ke,_t),ot=new Fx(O,H,T,_t,Ke),N=new Nx(O,De,$t),nt=new yx(Gt),it=new Zv(R,I,Le,De,_t,nt),dt=new g1(R,Gt),gt=new Qv,et=new s1(Le),Ct=new gx(R,I,mt,ot,v,l),pt=new c1(R,ot,De),Mt=new x1(O,Ke,De,mt),j=new vx(O,Le,Ke),lt=new Lx(O,Le,Ke),Ke.programs=it.programs,R.capabilities=De,R.extensions=Le,R.properties=Gt,R.renderLists=gt,R.shadowMap=pt,R.state=mt,R.info=Ke}x!==Yn&&(C=new zx(x,e.width,e.height,o,s,a));let ct=new Ih(R,O);this.xr=ct,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A===void 0||A===Q||(Q=A,this.setSize(J,$,!1))},this.getSize=function(A){return A.set(J,$)},this.setSize=function(A,z,Y=!0){if(ct.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,$=z,e.width=Math.floor(A*Q),e.height=Math.floor(z*Q),Y===!0&&(e.style.width=A+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(J*Q,$*Q).floor()},this.setDrawingBufferSize=function(A,z,Y){J=A,$=z,Q=Y,e.width=Math.floor(A*Y),e.height=Math.floor(z*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(x===Yn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(St)},this.getViewport=function(A){return A.copy(yt)},this.setViewport=function(A,z,Y,V){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,z,Y,V),mt.viewport(St.copy(yt).multiplyScalar(Kn()).round())},this.getScissor=function(A){return A.copy(Ht)},this.setScissor=function(A,z,Y,V){A.isVector4?Ht.set(A.x,A.y,A.z,A.w):Ht.set(A,z,Y,V),mt.scissor(w.copy(Ht).multiplyScalar(Kn()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(A){mt.setScissorTest(Zt=A)},this.setOpaqueSort=function(A){ht=A},this.setTransparentSort=function(A){zt=A},this.getClearColor=function(A){return A.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Y=!0){let V=0;if(A){let W=!1;if(st!==null){let xt=st.texture.format;W=d.has(xt)}if(W){let xt=st.texture.type,Pt=p.has(xt),vt=Ct.getClearColor(),Et=Ct.getClearAlpha(),Ut=vt.r,Xt=vt.g,oe=vt.b;Pt?(_[0]=Ut,_[1]=Xt,_[2]=oe,_[3]=Et,O.clearBufferuiv(O.COLOR,0,_)):(S[0]=Ut,S[1]=Xt,S[2]=oe,S[3]=Et,O.clearBufferiv(O.COLOR,0,S))}else V|=O.COLOR_BUFFER_BIT}z&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),C!==null&&C.dispose(),Ct.dispose(),gt.dispose(),et.dispose(),$t.dispose(),Gt.dispose(),I.dispose(),ot.dispose(),H.dispose(),_t.dispose(),Mt.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Mu),ct.removeEventListener("sessionend",bu),Es.stop()};function Jt(A){A.preventDefault(),mh("WebGLRenderer: Context Lost."),P=!0}function Dt(){mh("WebGLRenderer: Context Restored."),P=!1;let A=Ke.autoReset,z=pt.enabled,Y=pt.autoUpdate,V=pt.needsUpdate,W=pt.type;Wt(),Ke.autoReset=A,pt.enabled=z,pt.autoUpdate=Y,pt.needsUpdate=V,pt.type=W}function bt(A){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function jt(A){let z=A.target;z.removeEventListener("dispose",jt),qe(z)}function qe(A){di(A),Gt.remove(A)}function di(A){let z=Gt.get(A).programs;z!==void 0&&(z.forEach(function(Y){it.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&it.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Y,V,W,xt){z===null&&(z=We);let Pt=W.isMesh&&W.matrixWorld.determinantAffine()<0,vt=kp(A,z,Y,V,W);mt.setMaterial(V,Pt);let Et=Y.index,Ut=1;if(V.wireframe===!0){if(Et=H.getWireframeAttribute(Y),Et===void 0)return;Ut=2}let Xt=Y.drawRange,oe=Y.attributes.position,Lt=Xt.start*Ut,ne=(Xt.start+Xt.count)*Ut;xt!==null&&(Lt=Math.max(Lt,xt.start*Ut),ne=Math.min(ne,(xt.start+xt.count)*Ut)),Et!==null?(Lt=Math.max(Lt,0),ne=Math.min(ne,Et.count)):oe!=null&&(Lt=Math.max(Lt,0),ne=Math.min(ne,oe.count));let Oe=ne-Lt;if(Oe<0||Oe===1/0)return;_t.setup(W,V,vt,Y,Et);let Te,Se=j;if(Et!==null&&(Te=T.get(Et),Se=lt,Se.setIndex(Te)),W.isMesh)V.wireframe===!0?(mt.setLineWidth(V.wireframeLinewidth*Kn()),Se.setMode(O.LINES)):Se.setMode(O.TRIANGLES);else if(W.isLine){let mn=V.linewidth;mn===void 0&&(mn=1),mt.setLineWidth(mn*Kn()),W.isLineSegments?Se.setMode(O.LINES):W.isLineLoop?Se.setMode(O.LINE_LOOP):Se.setMode(O.LINE_STRIP)}else W.isPoints?Se.setMode(O.POINTS):W.isSprite&&Se.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Se.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let mn=W._multiDrawStarts,It=W._multiDrawCounts,An=W._multiDrawCount,me=Et?T.get(Et).bytesPerElement:1,Ts=Gt.get(V).currentProgram.getUniforms();for(let gn=0;gn<An;gn++)Ts.setValue(O,"_gl_DrawID",gn),Se.render(mn[gn]/me,It[gn])}else if(W.isInstancedMesh)Se.renderInstances(Lt,Oe,W.count);else if(Y.isInstancedBufferGeometry){let mn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,It=Math.min(Y.instanceCount,mn);Se.renderInstances(Lt,Oe,It)}else Se.render(Lt,Oe)};function yu(A,z,Y,V){L!==null&&A.isNodeMaterial&&L.setObject(V,A),se===!0&&nt.setState(A,Y,!1),A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=In,A.needsUpdate=!0,Or(A,z,V),A.side=Ii,A.needsUpdate=!0,Or(A,z,V),A.side=ln):Or(A,z,V)}this.compile=function(A,z,Y=null){Y===null&&(Y=A),L!==null&&L.renderStart(A,z,Y),M=et.get(Y),M.init(z),y.push(M),Y.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),A!==Y&&A.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),Je=this.localClippingEnabled,se=nt.init(this.clippingPlanes,Je),se===!0&&nt.setGlobalState(this.clippingPlanes,z),L!==null&&pt.render(M.state.shadowsArray,Y,z);let V=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xt=W.material;if(xt)if(Array.isArray(xt))for(let Pt=0;Pt<xt.length;Pt++){let vt=xt[Pt];yu(vt,Y,z,W),V.add(vt)}else yu(xt,Y,z,W),V.add(xt)}),M=y.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(A,z,Y=null){let V=this.compile(A,z,Y);return new Promise(W=>{function xt(){if(V.forEach(function(Pt){let Et=Gt.get(Pt).currentProgram;(Et===void 0||Et.isReady())&&V.delete(Pt)}),V.size===0){W(A);return}setTimeout(xt,10)}Le.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let fc=null;function Op(A){fc&&fc(A)}function Mu(){Es.stop()}function bu(){Es.start()}let Es=new ld;Es.setAnimationLoop(Op),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(A){fc=A,ct.setAnimationLoop(A),A===null?Es.stop():Es.start()},ct.addEventListener("sessionstart",Mu),ct.addEventListener("sessionend",bu),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(A,z);let Y=ct.enabled===!0&&ct.isPresenting===!0,V=C!==null&&(st===null||Y)&&C.begin(R,st);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(z),z=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,z,st),M=et.get(A,y.length),M.init(z),M.state.textureUnits=$t.getTextureUnits(),y.push(M),Qt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ft.setFromArrayCamera(z):Vt.setFromProjectionMatrix(Qt,ti,z.reversedDepth),Je=this.localClippingEnabled,se=nt.init(this.clippingPlanes,Je),E=gt.get(A,g.length),E.init(),g.push(E),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Pt=R.xr.getDepthSensingMesh();Pt!==null&&dc(Pt,z,-1/0,R.sortObjects)}dc(A,z,0,R.sortObjects),E.finish(),L!==null&&L.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(ht,zt),Un=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Un&&Ct.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),se===!0&&nt.beginShadows();let W=M.state.shadowsArray;if(pt.render(W,A,z),se===!0&&nt.endShadows(),(V&&C.hasRenderPass())===!1){let Pt=E.opaque,vt=E.transmissive;if(M.setupLights(),z.isArrayCamera){let Et=z.cameras;if(vt.length>0)for(let Ut=0,Xt=Et.length;Ut<Xt;Ut++){let oe=Et[Ut];wu(Pt,vt,A,oe)}Un&&Ct.render(A);for(let Ut=0,Xt=Et.length;Ut<Xt;Ut++){let oe=Et[Ut];Su(E,A,oe,oe.viewport)}}else vt.length>0&&wu(Pt,vt,A,z),Un&&Ct.render(A),Su(E,A,z)}st!==null&&k===0&&($t.updateMultisampleRenderTarget(st),$t.updateRenderTargetMipmap(st)),V&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,z),_t.resetDefaultState(),K=-1,rt=null,y.pop(),y.length>0?(M=y[y.length-1],$t.setTextureUnits(M.state.textureUnits),se===!0&&nt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,L!==null&&L.renderEnd()};function dc(A,z,Y,V){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Pt=z.isArrayCamera?Ft:Vt;if(!A.frustumCulled||A.intersectsFrustum(Pt)){V&&pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Qt);let vt=ot.update(A),Et=A.material;Et.visible&&E.push(A,vt,Et,Y,pe.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Pt=z.isArrayCamera?Ft:Vt;if(!A.frustumCulled||A.intersectsFrustum(Pt)){let vt=ot.update(A),Et=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),pe.copy(A.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),pe.copy(vt.boundingSphere.center)),pe.applyMatrix4(A.matrixWorld).applyMatrix4(Qt)),Array.isArray(Et)){let Ut=vt.groups;for(let Xt=0,oe=Ut.length;Xt<oe;Xt++){let Lt=Ut[Xt],ne=Et[Lt.materialIndex];ne&&ne.visible&&E.push(A,vt,ne,Y,pe.z,Lt,z)}}else Et.visible&&E.push(A,vt,Et,Y,pe.z,null,z)}}}let xt=A.children;for(let Pt=0,vt=xt.length;Pt<vt;Pt++)dc(xt[Pt],z,Y,V)}function Su(A,z,Y,V){let{opaque:W,transmissive:xt,transparent:Pt}=A;M.setupLightsView(Y),se===!0&&nt.setGlobalState(R.clippingPlanes,Y),V&&mt.viewport(St.copy(V)),W.length>0&&ka(W,z,Y),xt.length>0&&ka(xt,z,Y),Pt.length>0&&ka(Pt,z,Y),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function wu(A,z,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Lt=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new je(1,1,{generateMipmaps:!0,type:Lt?dn:Yn,minFilter:Ln,samples:Math.max(4,De.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let xt=M.state.transmissionRenderTarget[V.id],Pt=V.viewport||St;xt.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),Et=R.getActiveCubeFace(),Ut=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(B),tt=R.getClearAlpha(),tt<1&&R.setClearColor(16777215,.5),R.clear(),Un&&Ct.render(Y);let Xt=R.toneMapping;R.toneMapping=ii;let oe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),se===!0&&nt.setGlobalState(R.clippingPlanes,V),ka(A,Y,V),$t.updateMultisampleRenderTarget(xt),$t.updateRenderTargetMipmap(xt),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ne=0,Oe=z.length;ne<Oe;ne++){let Te=z[ne],{object:Se,geometry:mn,material:It,group:An}=Te;if(It.side===ln&&Se.layers.test(V.layers)){let me=It.side;It.side=In,It.needsUpdate=!0,Eu(Se,Y,V,mn,It,An),It.side=me,It.needsUpdate=!0,Lt=!0}}Lt===!0&&($t.updateMultisampleRenderTarget(xt),$t.updateRenderTargetMipmap(xt))}R.setRenderTarget(vt,Et,Ut),R.setClearColor(B,tt),oe!==void 0&&(V.viewport=oe),R.toneMapping=Xt}function ka(A,z,Y){let V=z.isScene===!0?z.overrideMaterial:null;for(let W=0,xt=A.length;W<xt;W++){let Pt=A[W],{object:vt,geometry:Et,group:Ut}=Pt,Xt=Pt.material;Xt.allowOverride===!0&&V!==null&&(Xt=V),vt.layers.test(Y.layers)&&Eu(vt,z,Y,Et,Xt,Ut)}}function Eu(A,z,Y,V,W,xt){L!==null&&W.isNodeMaterial&&L.setObject(A,W),A.onBeforeRender(R,z,Y,V,W,xt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,z,Y,V,A,xt),W.transparent===!0&&W.side===ln&&W.forceSinglePass===!1?(W.side=In,W.needsUpdate=!0,R.renderBufferDirect(Y,z,V,W,A,xt),W.side=Ii,W.needsUpdate=!0,R.renderBufferDirect(Y,z,V,W,A,xt),W.side=ln):R.renderBufferDirect(Y,z,V,W,A,xt),A.onAfterRender(R,z,Y,V,W,xt)}function Tu(A){let z=0;for(let Y of A)Y.texture!==null&&z++;return z}function Or(A,z,Y){z.isScene!==!0&&(z=We);let V=Gt.get(A),W=M.state.lights,xt=M.state.shadowsArray,Pt=W.state.version,vt=it.getParameters(A,W.state,xt,z,Y,M.state.lightProbeGridArray),Et=it.getProgramCacheKey(vt),Ut=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,V.fog=z.fog;let Xt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=I.get(A.envMap||V.environment,Xt),V.envMapRotation=V.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ut===void 0&&(A.addEventListener("dispose",jt),Ut=new Map,V.programs=Ut,V.programVariants=new Map);let oe=Ut.get(Et);if(oe!==void 0){if(V.currentProgram===oe&&V.lightsStateVersion===Pt)return Ru(A,vt),oe}else vt.uniforms=it.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Y,vt),A.onBeforeCompile(vt,R),oe=it.acquireProgram(vt,Et),Ut.set(Et,oe),V.uniforms=vt.uniforms;let Lt=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=nt.uniform),Ru(A,vt),V.needsLights=Vp(A),V.lightsStateVersion=Pt,V.needsLights&&(Lt.ambientLightColor.value=W.state.ambient,Lt.sunLights.value=W.state.sun,Lt.sunLightShadows.value=W.state.sunShadow,Lt.directionalLights.value=W.state.directional,Lt.directionalLightShadows.value=W.state.directionalShadow,Lt.spotLights.value=W.state.spot,Lt.spotLightShadows.value=W.state.spotShadow,Lt.rectAreaLights.value=W.state.rectArea,Lt.ltc_1.value=W.state.rectAreaLTC1,Lt.ltc_2.value=W.state.rectAreaLTC2,Lt.pointLights.value=W.state.point,Lt.pointLightShadows.value=W.state.pointShadow,Lt.hemisphereLights.value=W.state.hemi,Lt.sunShadowMatrix.value=W.state.sunShadowMatrix,Lt.sunShadowCascade.value=W.state.sunShadowCascade,Lt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Lt.spotLightMatrix.value=W.state.spotLightMatrix,Lt.spotLightMap.value=W.state.spotLightMap,Lt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Tu(M.state.lightProbeGridArray),V.currentProgram=oe,V.uniformsList=null,oe}function Bp(A,z,Y,V,W){let xt=Gt.get(A),Pt=xt.currentProgram.id+","+V+","+W,vt=xt.programVariants.get(Pt);return vt===void 0?(vt=Or(A,z,Y),xt.programVariants.set(Pt,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=V,xt.toneMapping=W),vt}function Au(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=br.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Ru(A,z){let Y=Gt.get(A);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function kp(A,z,Y,V,W){z.isScene!==!0&&(z=We),$t.resetTextureUnits();let xt=z.fog,Pt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?z.environment:null,vt=st===null?R.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:le.workingColorSpace,Et=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ut=I.get(V.envMap||Pt,Et),Xt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,oe=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!Y.morphAttributes.position,ne=!!Y.morphAttributes.normal,Oe=!!Y.morphAttributes.color,Te=ii;V.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Te=R.toneMapping);let Se=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,mn=Se!==void 0?Se.length:0,It=Gt.get(V),An=M.state.lights;if(se===!0&&(Je===!0||A!==rt)){let Re=A===rt&&V.id===K;nt.setState(V,A,Re)}let me=!1,Ts=!1;V.version===It.__version?It.needsLights&&It.lightsStateVersion!==An.state.version||W.isBatchedMesh&&It.batching===!1||!W.isBatchedMesh&&It.batching===!0||W.isBatchedMesh&&It.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&It.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&It.instancing===!1||!W.isInstancedMesh&&It.instancing===!0||W.isSkinnedMesh&&It.skinning===!1||!W.isSkinnedMesh&&It.skinning===!0||W.isInstancedMesh&&It.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&It.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&It.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&It.instancingMorph===!1&&W.morphTexture!==null||It.envMap!==Ut||V.fog===!0&&It.fog!==xt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==nt.numPlanes||It.numIntersection!==nt.numIntersection)||It.vertexAlphas!==Xt||It.vertexTangents!==oe||It.morphTargets!==Lt||It.morphNormals!==ne||It.morphColors!==Oe||It.morphTargetsCount!==mn||It.numLightProbeGrids!==Tu(M.state.lightProbeGridArray)?me=!0:(It.outputColorSpace!==vt||It.toneMapping!==Te)&&(Ts=!0):(me=!0,It.__version=V.version);let gn=It.currentProgram;(me===!0||Ts===!0)&&(gn=Ts===!0?Bp(V,z,W,vt,Te):Or(V,z,W),L&&V.isNodeMaterial&&L.onUpdateProgram(V,gn,It));let Ha=!1,rs=!1,As=!1,ue=gn.getUniforms(),an=It.uniforms;if(mt.useProgram(gn.program)&&(Ha=!0,rs=!0,As=!0),V.id!==K&&(K=V.id,rs=!0),Ha||rt!==A){mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ue.setValue(O,"projectionMatrix",A.projectionMatrix),ue.setValue(O,"viewMatrix",A.matrixWorldInverse);let Qe=ue.map.cameraPosition;Qe!==void 0&&Qe.setValue(O,rn.setFromMatrixPosition(A.matrixWorld)),De.logarithmicDepthBuffer&&ue.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ue.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),rt!==A&&(rt=A,rs=!0,As=!0)}if(It.needsLights&&(An.state.sunShadowMap.length>0&&ue.setValue(O,"sunShadowMap",An.state.sunShadowMap,$t),An.state.directionalShadowMap.length>0&&ue.setValue(O,"directionalShadowMap",An.state.directionalShadowMap,$t),An.state.spotShadowMap.length>0&&ue.setValue(O,"spotShadowMap",An.state.spotShadowMap,$t),An.state.pointShadowMap.length>0&&ue.setValue(O,"pointShadowMap",An.state.pointShadowMap,$t)),W.isSkinnedMesh){ue.setOptional(O,W,"bindMatrix"),ue.setOptional(O,W,"bindMatrixInverse");let Re=W.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ue.setValue(O,"boneTexture",Re.boneTexture,$t))}W.isBatchedMesh&&(ue.setOptional(O,W,"batchingTexture"),ue.setValue(O,"batchingTexture",W._matricesTexture,$t),ue.setOptional(O,W,"batchingIdTexture"),ue.setValue(O,"batchingIdTexture",W._indirectTexture,$t),ue.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&ue.setValue(O,"batchingColorTexture",W._colorsTexture,$t));let pi=Y.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&N.update(W,Y,gn),(rs||It.receiveShadow!==W.receiveShadow)&&(It.receiveShadow=W.receiveShadow,ue.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&z.environment!==null&&(an.envMapIntensity.value=z.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=_1()),rs){if(ue.setValue(O,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&Hp(an,As),xt&&V.fog===!0&&dt.refreshFogUniforms(an,xt),dt.refreshMaterialUniforms(an,V,Q,$,M.state.transmissionRenderTarget[A.id]),It.needsLights&&It.numLightProbeGrids>0){let Re=b,Qe=0;for(let bi of M.state.lightProbeGridArray)bi.texture!==null&&(Re.textures[Qe]=bi.texture,Re.min[Qe]=bi.boundingBox.min,Re.max[Qe]=bi.boundingBox.max,Re.resolution[Qe]=bi.resolution,Re.intensity[Qe]=bi.intensity,Qe++);for(let bi in Re)Re[bi].length=Qe;an.probesSH.value=Re.textures,an.probesMin.value=Re.min,an.probesMax.value=Re.max,an.probesResolution.value=Re.resolution,an.probesIntensity.value=Re.intensity}br.upload(O,Au(It),an,$t)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(br.upload(O,Au(It),an,$t),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ue.setValue(O,"center",W.center),ue.setValue(O,"modelViewMatrix",W.modelViewMatrix),ue.setValue(O,"normalMatrix",W.normalMatrix),ue.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Re=V.uniformsGroups;for(let Qe=0,bi=Re.length;Qe<bi;Qe++){let Pu=Re[Qe];Mt.update(Pu,gn),Mt.bind(Pu,gn)}}return gn}function Hp(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Vp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(A,z,Y){let V=Gt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Gt.get(A.texture).__webglTexture=z,Gt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let Y=Gt.get(A);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,Y=0){st=A,q=z,k=Y;let V=null,W=!1,xt=!1;if(A){let vt=Gt.get(A);if(vt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(O.FRAMEBUFFER,vt.__webglFramebuffer),St.copy(A.viewport),w.copy(A.scissor),Z=A.scissorTest,mt.viewport(St),mt.scissor(w),mt.setScissorTest(Z),K=-1;return}else if(vt.__webglFramebuffer===void 0)$t.setupRenderTarget(A);else if(vt.__hasExternalTextures)$t.rebindTextures(A,Gt.get(A.texture).__webglTexture,Gt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xt=A.depthTexture;if(vt.__boundDepthTexture!==Xt){if(Xt!==null&&Gt.has(Xt)&&(A.width!==Xt.image.width||A.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(A)}}let Et=A.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(xt=!0);let Ut=Gt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ut[z])?V=Ut[z][Y]:V=Ut[z],W=!0):A.samples>0&&$t.useMultisampledRTT(A)===!1?V=Gt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ut)?V=Ut[Y]:V=Ut,St.copy(A.viewport),w.copy(A.scissor),Z=A.scissorTest}else St.copy(yt).multiplyScalar(Q).round(),w.copy(Ht).multiplyScalar(Q).round(),Z=Zt;if(Y!==0&&(V=D),mt.bindFramebuffer(O.FRAMEBUFFER,V)&&mt.drawBuffers(A,V),mt.viewport(St),mt.scissor(w),mt.setScissorTest(Z),W){let vt=Gt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,Y)}else if(xt){let vt=z;for(let Et=0;Et<A.textures.length;Et++){let Ut=Gt.get(A.textures[Et]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Et,Ut.__webglTexture,Y,vt)}}else if(A!==null&&Y!==0){let vt=Gt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,Y)}K=-1};function Cu(A){let z=Gt.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=De.textureFormatReadable(A.format),z.__typeReadable=De.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,Y,V,W,xt,Pt,vt=0){if(!(A&&A.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ut=mt.getBoundFramebuffer(O.READ_FRAMEBUFFER);mt.bindFramebuffer(O.READ_FRAMEBUFFER,Et);try{let Xt=A.textures[vt],oe=Xt.format,Lt=Xt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+vt);let ne=Cu(Xt);if(ne.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-V&&Y>=0&&Y<=A.height-W&&O.readPixels(z,Y,V,W,ut.convert(oe),ut.convert(Lt),xt)}finally{mt.bindFramebuffer(O.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(A,z,Y,V,W,xt,Pt,vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(z>=0&&z<=A.width-V&&Y>=0&&Y<=A.height-W){let Ut=mt.getBoundFramebuffer(O.READ_FRAMEBUFFER);mt.bindFramebuffer(O.READ_FRAMEBUFFER,Et);let Xt=A.textures[vt],oe=Xt.format,Lt=Xt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+vt);let ne=Cu(Xt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Oe),O.bufferData(O.PIXEL_PACK_BUFFER,xt.byteLength,O.STREAM_READ),O.readPixels(z,Y,V,W,ut.convert(oe),ut.convert(Lt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(O.READ_FRAMEBUFFER,Ut);let Te=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ff(O,Te,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Oe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Oe),O.deleteSync(Te),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(A.image.width*V),xt=Math.floor(A.image.height*V),Pt=z!==null?z.x:0,vt=z!==null?z.y:0;$t.setTexture2D(A,0),mt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Pt,vt,W,xt),mt.unbindTexture()},this.copyTextureToTexture=function(A,z,Y=null,V=null,W=0,xt=0){let Pt,vt,Et,Ut,Xt,oe,Lt,ne,Oe,Te=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(Y!==null)Pt=Y.max.x-Y.min.x,vt=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,Ut=Y.min.x,Xt=Y.min.y,oe=Y.isBox3?Y.min.z:0;else{let ue=Math.pow(2,-W);Pt=Math.floor(A.width*ue),vt=Math.floor(A.height*ue),A.isDataArrayTexture?Et=Te.depth:A.isData3DTexture?Et=Math.floor(Te.depth*ue):Et=1,Ut=0,Xt=0,oe=0}V!==null?(Lt=V.x,ne=V.y,Oe=V.z):(Lt=0,ne=0,Oe=0);let Se=ut.convert(z.format),mn=ut.convert(z.type),It;z.isData3DTexture?($t.setTexture3D(z,0),It=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?($t.setTexture2DArray(z,0),It=O.TEXTURE_2D_ARRAY):($t.setTexture2D(z,0),It=O.TEXTURE_2D),mt.activeTexture(O.TEXTURE0),mt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),mt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),mt.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let An=mt.getParameter(O.UNPACK_ROW_LENGTH),me=mt.getParameter(O.UNPACK_IMAGE_HEIGHT),Ts=mt.getParameter(O.UNPACK_SKIP_PIXELS),gn=mt.getParameter(O.UNPACK_SKIP_ROWS),Ha=mt.getParameter(O.UNPACK_SKIP_IMAGES);mt.pixelStorei(O.UNPACK_ROW_LENGTH,Te.width),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te.height),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ut),mt.pixelStorei(O.UNPACK_SKIP_ROWS,Xt),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,oe);let rs=A.isDataArrayTexture||A.isData3DTexture,As=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let ue=Gt.get(A),an=Gt.get(z),pi=Gt.get(ue.__renderTarget),Re=Gt.get(an.__renderTarget);mt.bindFramebuffer(O.READ_FRAMEBUFFER,pi.__webglFramebuffer),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Qe=0;Qe<Et;Qe++)rs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Gt.get(A).__webglTexture,W,oe+Qe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Gt.get(z).__webglTexture,xt,Oe+Qe)),O.blitFramebuffer(Ut,Xt,Ut+Pt,Xt+vt,Lt,ne,Lt+Pt,ne+vt,O.DEPTH_BUFFER_BIT,O.NEAREST);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Gt.has(A)){let ue=Gt.get(A),an=Gt.get(z);mt.bindFramebuffer(O.READ_FRAMEBUFFER,F),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let pi=0;pi<Et;pi++)rs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.__webglTexture,W,oe+pi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,W),As?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,an.__webglTexture,xt,Oe+pi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,an.__webglTexture,xt),W!==0?O.blitFramebuffer(Ut,Xt,Ut+Pt,Xt+vt,Lt,ne,Lt+Pt,ne+vt,O.COLOR_BUFFER_BIT,O.NEAREST):As?O.copyTexSubImage3D(It,xt,Lt,ne,Oe+pi,Ut,Xt,Pt,vt):O.copyTexSubImage2D(It,xt,Lt,ne,Ut,Xt,Pt,vt);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else As?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(It,xt,Lt,ne,Oe,Pt,vt,Et,Se,mn,Te.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(It,xt,Lt,ne,Oe,Te.width,Te.height,Et,Se,Te.data):O.texSubImage3D(It,xt,Lt,ne,Oe,Pt,vt,Et,Se,mn,Te):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xt,Lt,ne,Pt,vt,Se,mn,Te.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xt,Lt,ne,Te.width,Te.height,Se,Te.data):O.texSubImage2D(O.TEXTURE_2D,xt,Lt,ne,Pt,vt,Se,mn,Te);mt.pixelStorei(O.UNPACK_ROW_LENGTH,An),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ts),mt.pixelStorei(O.UNPACK_SKIP_ROWS,gn),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ha),xt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(It),mt.unbindTexture()},this.initRenderTarget=function(A){Gt.get(A).__webglFramebuffer===void 0&&$t.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$t.setTextureCube(A,0):A.isData3DTexture?$t.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$t.setTexture2DArray(A,0):$t.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){q=0,k=0,st=null,mt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Ki=.011111111111111112,Dh=8,ee=0,Nt=1.65;var y1=.25,kl=5,Ne=[{k:"stone",tab:1,c:3,n:"\uB3CC",w:"\uBB3C\uC0B4\uC744 \uB9C9\uACE0 \uBCBD\uC744 \uC9C0\uCF1C\uC694",r:.24,up:1},{k:"tetra",tab:1,c:5,n:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC",w:"\uD30C\uB3C4\uB97C \uBD80\uC234\uC11C \uD798\uC744 \uBE7C\uC694",r:.28,up:1},{k:"fence",tab:1,c:4,n:"\uB098\uBB34\uD310",w:"\uD070 \uD30C\uB3C4\uB97C \uB9C9\uC544\uC694. \uC624\uB798 \uB9DE\uC73C\uBA74 \uBD80\uB7EC\uC838\uC694",r:.1,up:1},{k:"tower",tab:1,c:3,n:"\uBAA8\uB798\uD0D1",w:"\uC591\uB3D9\uC774\uB85C \uCC0D\uC740 \uB2E8\uB2E8\uD55C \uD0D1\uC774\uC5D0\uC694",r:.26},{k:"coral",tab:1,c:4,n:"\uC0B0\uD638",w:"\uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC790\uB77C\uC11C \uD30C\uB3C4\uB97C \uC57D\uD558\uAC8C \uD574\uC694",r:.3,up:1},{k:"sponge",tab:1,c:4,n:"\uC2A4\uD380\uC9C0",w:"\uACE0\uC778 \uBB3C\uC744 \uCB49\uCB49 \uBE68\uC544\uB4E4\uC5EC\uC694",r:.26,up:1},{k:"duck",tab:1,c:6,n:"\uC624\uB9AC \uD29C\uBE0C",w:"\uBB3C\uC774 \uCC28\uBA74 \uAC19\uC774 \uB5A0\uC62C\uB77C \uB9C9\uC544\uC694",r:.2,up:1},{k:"penguin",tab:2,c:9,n:"\uD3AD\uADC4",w:"\uBC00\uB824\uC628 \uBB3C\uC744 \uC5BC\uB824 \uC5BC\uC74C\uBCBD\uC744 \uB9CC\uB4E4\uC5B4\uC694",r:.24,up:1},{k:"whale",tab:2,c:12,n:"\uC544\uAE30 \uACE0\uB798",w:"\uBC14\uB2E4\uC5D0 \uB450\uBA74 \uD30C\uB3C4\uB97C \uC0BC\uCF30\uB2E4 \uBFDC\uC5B4\uC694",r:.55,up:1,sea:!0},{k:"turtle",tab:2,c:8,n:"\uAC70\uBD81\uC774",w:"\uB3CC\uC544\uB2E4\uB2C8\uBA70 \uB0AE\uC544\uC9C4 \uBCBD\uC744 \uACE0\uCCD0\uC694",r:.3,up:1},{k:"squid",tab:2,c:9,n:"\uBB38\uC5B4",w:"\uB2E4\uB9AC\uB85C \uAC8C\uB97C \uBD99\uC7A1\uC544 \uB358\uC838\uC694",r:.34,up:1},{k:"gull",tab:2,c:8,n:"\uAC08\uB9E4\uAE30",w:"\uD558\uB298\uC5D0\uC11C \uAC8C\uB97C \uB09A\uC544\uCC44\uC694",r:0,free:!0},{k:"pit",tab:3,c:3,n:"\uAD6C\uB369\uC774",w:"\uB9DB\uC788\uB294 \uB0C4\uC0C8\uB85C \uAC8C\uB97C \uBD88\uB7EC \uC3D9 \uBE60\uB728\uB824\uC694",r:.26,up:1},{k:"clam",tab:3,c:6,n:"\uBB3C\uCD1D\uC870\uAC1C",w:"\uB2E4\uAC00\uC624\uB294 \uAC8C\uC5D0\uAC8C \uBB3C\uC744 \uC3F4\uC694",r:.24,up:1},{k:"lamp",tab:3,c:3,n:"\uB4F1\uBD88",w:"\uBC24\uC744 \uBC1D\uD788\uACE0 \uAC8C\uB97C \uB290\uB9AC\uAC8C \uD574\uC694",r:.16,up:1},{k:"pearl",tab:3,c:6,n:"\uC9C4\uC8FC\uC870\uAC1C",w:"6\uCD08\uB9C8\uB2E4 \uC870\uAC1C\uB97C \uB9CC\uB4E4\uC5B4\uC694",r:.24,up:1},{k:"mend",tab:4,c:5,n:"\uC131 \uACE0\uCE58\uAE30",w:"\uC131 \uC804\uCCB4\uB97C \uC870\uAE08\uC529 \uACE0\uCCD0\uC694",r:0,free:!0},{k:"bubble",tab:4,c:8,n:"\uBE44\uB217\uBC29\uC6B8",w:"9\uCD08 \uB3D9\uC548 \uC131\uC744 \uBB3C\uC5D0\uC11C \uC9C0\uCF1C\uC694",r:0,free:!0},{k:"ebb",tab:4,c:10,n:"\uC370\uBB3C",w:"18\uCD08 \uB3D9\uC548 \uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694",r:0,free:!0},{k:"net",tab:0,c:4,n:"\uD574\uCD08 \uADF8\uBB3C",w:"\uBAA8\uB798\uB97C \uAF49 \uBD99\uC7A1\uC544 \uC4F8\uB824 \uAC00\uC9C0 \uC54A\uAC8C \uD574\uC694",r:.3,up:1},{k:"reed",tab:0,c:3,n:"\uAC2F\uD480",w:"\uBFCC\uB9AC\uB85C \uBAA8\uB798\uB97C \uBD99\uC7A1\uACE0 \uC870\uAE08\uC529 \uB2E4\uC2DC \uC313\uC544\uC694",r:.18,up:1},{k:"sun",tab:4,c:7,n:"\uD587\uC0B4",w:"\uBAA8\uB4E0 \uBCBD\uC744 \uD55C \uBC88\uC5D0 \uB2E8\uB2E8\uD558\uAC8C \uAD73\uD600\uC694",r:0,free:!0}],_d=i=>{let t=0;for(let e=0;e+1<i.length;e++)t+=Math.sqrt((i[e+1][0]-i[e][0])*(i[e+1][0]-i[e][0])+(i[e+1][1]-i[e][1])*(i[e+1][1]-i[e][1]));return t},Gs=i=>Math.max(1,Math.ceil(_d(i)/.5-.12)),Qi=i=>.5+.15*i,Ma=i=>Math.ceil(Ne[i.i].c*(.7+.4*i.lv)),yd={small:"\uBCBD\uC744 \uC774\uC5B4 \uB450\uBA74 \uCDA9\uBD84\uD574\uC694",plain:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC\uC640 \uC0B0\uD638\uAC00 \uC88B\uC544\uC694",twin:"\uD3AD\uADC4\uC774 \uC88B\uC544\uC694",left:"\uC624\uB978\uCABD\uC744 \uB192\uAC8C \uC313\uC544\uC694",right:"\uC67C\uCABD\uC744 \uB192\uAC8C \uC313\uC544\uC694",swell:"\uC2A4\uD380\uC9C0\uC640 \uACE0\uB798\uAC00 \uC88B\uC544\uC694",three:"\uD3AD\uADC4\uACFC \uC624\uB9AC \uD29C\uBE0C\uAC00 \uC88B\uC544\uC694",cross:"\uC591\uC606\uC744 \uB192\uAC8C \uC313\uC544\uC694",king:"\uACE0\uB798\uC640 \uBE44\uB217\uBC29\uC6B8\uC774 \uC88B\uC544\uC694"},ms=Object.fromEntries(Ne.map((i,t)=>[i.k,t])),pn=(i,t,e)=>i<t?t:i>e?e:i,Mn=i=>(i- -4.5)/.0625+.5,bn=i=>(i- -8)/.0625+.5,Nn=(i,t)=>pn(Math.floor(bn(t)+.5),1,192)*146+pn(Math.floor(Mn(i)+.5),1,144),ba=i=>{let t=()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};return t.at=e=>e===void 0?i:i=e,t},zl=(i,t,e)=>{let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Zi=i=>i*i*(3-2*i),Bl=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),a=Zi(i-n),r=Zi(t-s);return(zl(n,s,e)*(1-a)+zl(n+1,s,e)*a)*(1-r)+(zl(n,s+1,e)*(1-a)+zl(n+1,s+1,e)*a)*r},M1=(i,t,e)=>{let n=t<-1.5?-.02+(t+1.5)*.062:t<1.4?-.02+(t+1.5)*.074:t<2.6?.1946+(t-1.4)*.052:.257+(t-2.6)*.125,s=pn((t+3)/3,0,1);return n+=(Bl(i*.42+9,t*.2,e)-.5)*.05*s+(Bl(i*1.1,t*.8,e+1)-.5)*.022*s+(Bl(i*.5,t*.5,e+3)-.5)*.05*(1-s),n},Nh=[{k:"keep",x:0,z:.02,r:.4,H:1.45,w:.3,hard:1.9},{k:"tower",x:-.82,z:-.7,r:.25,H:.98,w:.11,hard:1.1},{k:"tower",x:.82,z:-.7,r:.25,H:.98,w:.11,hard:1.1},{k:"tower",x:-.82,z:.72,r:.25,H:.98,w:.1,hard:1.1},{k:"tower",x:.82,z:.72,r:.25,H:.98,w:.1,hard:1.1},{k:"gate",x:0,z:-.72,x1:-.6,x2:.6,t:.22,H:.64,w:.08,hard:.95},{k:"wall",x:-.82,z:.01,z1:-.48,z2:.5,t:.2,H:.56,w:.06,hard:.85},{k:"wall",x:.82,z:.01,z1:-.48,z2:.5,t:.2,H:.56,w:.06,hard:.85},{k:"wall",x:0,z:.7,x1:-.6,x2:.6,t:.2,H:.56,w:.08,hard:.85}],Ji=(i,t,e)=>{if(i.r)return Math.sqrt((t-i.x)*(t-i.x)+(e-i.z)*(e-i.z))-i.r;let n=i.x1!==void 0?Math.max(i.x1-t,t-i.x2):Math.abs(t-i.x)-i.t/2,s=i.z1!==void 0?Math.max(i.z1-e,e-i.z2):Math.abs(e-i.z)-i.t/2,a=Math.max(n,0),r=Math.max(s,0);return a||r?Math.sqrt(a*a+r*r):Math.max(n,s)},Lh=i=>(i=1+i*i,1/(i*i)),Fh={small:"\uC794\uC794\uD55C \uD30C\uB3C4",plain:"\uBCF4\uD1B5 \uD30C\uB3C4",twin:"\uC5F0\uB2EC\uC544 \uB450 \uBC88",left:"\uC624\uB978\uCABD\uC5D0\uC11C",right:"\uC67C\uCABD\uC5D0\uC11C",swell:"\uAE38\uACE0 \uD070 \uB108\uC6B8",three:"\uC5F0\uB2EC\uC544 \uC138 \uBC88",cross:"\uC591\uCABD\uC5D0\uC11C",king:"\uC655\uD30C\uB3C4"};async function Md(i){let t=typeof i=="string"?await(await fetch(i)).arrayBuffer():i,e=await WebAssembly.compile(t);return()=>{let n=new WebAssembly.Instance(e).exports,s=n.memory.buffer,a=r=>new Float32Array(s,n.field(r),28324);return{x:n,b0:a(0),b:a(1),o:a(2),h:a(3),u:a(4),v:a(5),s:a(6),m:a(7),k:a(8),r:a(9),f:a(10),hit:a(11),sp:a(12),Z:a(13),e:a(14),P:a(15),Q:a(16),dr:a(17),ar:a(18),in:new Float32Array(s,n.shore(),146),half:new Uint16Array(s,n.halves(),27648*8)}}}var Ol=["b0","b","o","h","u","v","s","m","k","r","f","hit","sp","P","Q","dr","ar"],b1=["peb","grown","n","tide","wave","items","shells","crabs","blocks","gems","no","hp","done","won","fell","high","end","spawn","ebb","dome"],Hs=[{hp:2,v:.46,dig:.005,pay:1,s:1},{hp:5,v:.3,dig:.007,pay:2,s:1.12},{hp:26,v:.25,dig:.02,pay:8,s:2.7}],S1=[.52,.55,1,.85],Er=1.56,Tr=class{constructor({sea:t,seed:e=1,humans:n=1,bots:s=0,me:a=0,level:r=1}){let o=this.s=t(),l=this.r=ba(e);this.rs=l.at,Object.assign(this,{seed:e,humans:n,me:a,level:r,n:0,upTo:1/0,events:[],q:[],done:!1,won:!1,quiet:!1,tide:-.04,wave:-1,items:[],shells:[],crabs:[],blocks:[],gems:[],peb:[],spawn:[],ebb:0,dome:0,no:0,hp:1,people:n+s}),o.x.set(0,.94+.06*r);let c=e%9973;for(let h=0;h<194;h++)for(let f=0;f<146;f++){let u=-4.5+(f-.5)*.0625,m=-8+(h-.5)*.0625,v=h*146+f,x=M1(u,m,c),d=Math.sqrt((u-ee)*(u-ee)+(m-Nt)*(m-Nt)*1.1),p=Zi(pn((1.75-d)/.55,0,1));x+=.1*p,o.b0[v]=o.b[v]=x,o.o[v]=-9,o.h[v]=Math.max(0,this.tide-x);let _=Zi(pn((x-.02)/.16,0,1));o.k[v]=.86-.24*_,o.m[v]=1-.9*Zi(pn((x+.02)/.17,0,1)),o.r[v]=.08+.8*_}this.parts=Nh.map((h,f)=>({...h,i:f,hp:1,base:0,ring:[],in:[],wet:-9,hurt:0}));for(let h of this.parts){let f=[];for(let m=1;m<=192;m++)for(let v=1;v<=144;v++){let x=-4.5+(v-.5)*.0625-ee,d=-8+(m-.5)*.0625-Nt;if(Math.abs(x)>1.4||Math.abs(d)>1.4)continue;let p=Ji(h,x,d);p<.02?h.in.push(m*146+v):p<.085&&f.push(m*146+v)}let u=0;for(let m of h.in)u+=o.b[m];h.base=u/h.in.length,h.ring=f}for(let h of this.parts)h.ring=h.ring.filter(f=>!this.parts.some(u=>u!==h&&u.in.includes(f)));this.stand(),this.p=Array.from({length:Dh},(h,f)=>({id:f,on:f<n+s,human:f<n,x:ee+(f%4-1.5)*.9,z:Nt-1.9-.5*(f>>2),t:0,act:!1,jobs:[],cur:null,shells:7,pay:0,found:0,score:0,built:0,crabs:0,busy:0,tapped:-99,ai:null})),this.plan(),this.lay();for(let h=0;h<6;h++)this.gem()}say(t){this.quiet||this.events.push(t)}get t(){return this.n*Ki}at(t,e){return Nn(t,e)}plan(){let t=this.r,e=["small","plain","twin",t()<.5?"left":"right","swell","plain",t()<.5?"left":"right","three","cross","king"],n=[.14,.175,.16,.205,.19,.24,.245,.2,.24,.32],s=(1+.05*(this.people-1))*(.92+.08*this.level),a=[1,2,2,3,4,4,5,6,6,5],r=1+.3*(this.people-1),o=22;this.W=e.map((l,c)=>{let h={k:l,H:n[c]*s,t:o,w:l==="swell"?1.7:l==="king"?1.45:.8+.04*c,a:l==="left"?1:l==="right"?-1:0,s:t()*1e3|0,crabs:Math.round(a[c]*r*(.85+.15*this.level))};return h.hit=o+5.2,o+=(l==="three"?28:l==="twin"||l==="swell"?26.5:25)-.2*c,h}),this.end=this.W.at(-1).hit+15,this.high=.085+.01*(this.people-1)+.018*(this.level-1),this.W.forEach((l,c)=>{for(let h=0;h<l.crabs;h++)this.spawn.push({t:l.hit+1.8+14*(h+t())/l.crabs,k:c>=4&&t()<.18+.03*c?1:0,a:l.a,r:t()})}),this.spawn.push({t:this.W.at(-1).t-14,k:2,a:0,r:.5}),this.spawn.sort((l,c)=>l.t-c.t)}lay(){let t=this.W;this.K=t.flatMap(e=>{let n=[];return e.k==="twin"?n.push([e.t,1],[e.t+3.1,1.08]):e.k==="three"?n.push([e.t,.95],[e.t+2.9,1],[e.t+5.8,1.12]):n.push([e.t,1]),n.map(([s,a])=>({t:s,H:e.H*a,w:e.w,a:e.a,s:e.s,k:e.k}))})}sea(t){let e=this.s,n=e.in,s=t+3;for(let a=0;a<146;a++){let r=-4.5+(a-.5)*.0625,o=s*.2+r*.03,l=s*.31+.3-r*.045,c=h=>(h-=Math.floor(h),h=h<.5?h*2:2-h*2,Zi(h)*2-1);n[a]=c(o)*.017+c(l)*.01}for(let a of this.K)if(!(t<a.t-7||t>a.t+9))for(let r=0;r<146;r++){let o=-4.5+(r-.5)*.0625,l=Bl(o*.45+50,a.s*.37,a.s),c=.8+.4*l,h;a.k==="cross"?h=.8*(Lh((t-a.t-(o+4.5)*.24)/a.w)+Lh((t-a.t-(4.5-o)*.24)/a.w)):h=Lh((t-a.t-(a.a*o+0)*.27-(l-.5)*.35)/a.w)*(a.a?1.1-.055*a.a*o:1),n[r]+=a.H*c*h}if(this.ebb>0){let a=1-.45*Zi(pn(Math.min(this.ebb,18-this.ebb)/2.5,0,1));for(let r=0;r<146;r++)n[r]*=a}}stand(){let t=this.s.o;for(let e of this.parts)if(e.hp>0){let n=e.base+e.H*(.3+.7*e.hp);for(let s of e.in)t[s]=Math.max(t[s],n)}}step(){if(this.n>=this.upTo)return!1;for(;this.q.length&&this.q[0].n<=this.n;)this.act(this.q.shift());let t=this.s,e=this.n++,n=this.t;if(this.done&&!this.won&&n>this.fell+14)return!0;if(e%3===0){let s=pn(n/this.W.at(-1).t,0,1),a=this.won?pn((n-this.end)/12,0,1):0;this.ebb>0&&(this.ebb=Math.max(0,this.ebb-3*Ki)),this.tide=-.04+(this.high+.04)*s-a*.2-.13*Zi(pn(Math.min(this.ebb,18-this.ebb)/3.5,0,1)),t.x.setTide(this.tide),this.sea(n)}if(t.x.water(Ki),e%3===0){let s=3*Ki;t.x.sand(s);for(let a of this.p)a.on&&this.work(a,s);for(e%9===0&&this.harm(9*Ki),this.life(s,n),this.crawl(s,n),this.guard(s,n),this.stem(s,n);this.wave+1<this.W.length&&n>this.W[this.wave+1].t-1.2;)this.wave++,this.say({k:"wave",i:this.wave,w:this.W[this.wave]});if(!this.done&&n>this.end){this.done=this.won=!0;for(let a of this.crabs)a.st<3&&this.beat(a,99,null);this.say({k:"over",won:!0})}}return!0}act(t){let e=this.p[t.p];if(!e||t.k!=="gone"&&!Number.isFinite(t.x+t.z))return;let n=pn(t.x/100,-4.5+.2,-4.5+8.8),s=pn(t.z/100,-5,3.9);if(t.k==="l"){if(t.f===0)e.cur={t:t.t,L:[[n,s]],s:0,i:0,on:!1,id:this.no++};else if(e.cur){let a=e.cur.L.at(-1);if((n-a[0])*(n-a[0])+(s-a[1])*(s-a[1])>9e-4&&e.cur.L.length<40&&e.cur.L.push([n,s]),t.f===2){let o=e.cur;if(e.cur=null,o.t===3){if(o.c=Gs(o.L),o.c>e.shells){this.say({k:"poor",p:e.id});return}e.shells-=o.c,e.score+=12*o.c}e.jobs.length>3&&this.back(e,e.jobs.pop()),e.jobs.push(o)}}}else if(t.k==="h")this.tap(e,n,s);else if(t.k==="i")this.place(e,t.i,n,s,t.a|0);else if(t.k==="c"){for(let a of e.jobs)this.back(e,a);e.jobs.length=0,e.cur=null}else t.k==="gone"&&(e.on=!1,e.act=!1)}back(t,e){if(e.c){let n=_d(e.L);t.shells=Math.min(60,t.shells+(e.on?n>0?Math.floor(e.c*Math.max(0,1-e.w/n)+.2):0:e.c))}}tap(t,e,n){let s=.36,a=null;for(let r of this.crabs){if(r.st>3)continue;let o=(r.x-e)*(r.x-e)+(r.z-n)*(r.z-n),l=r.k===2?o*.4:o;l<s&&(s=l,a=r)}if(a){if(this.n-t.tapped<14)return;t.tapped=this.n,this.beat(a,1,t),this.say({k:"tap",x:a.x,z:a.z,c:a,p:t.id});return}for(let r=this.shells.length;r--;){let o=this.shells[r];(o.x-e)*(o.x-e)+(o.z-n)*(o.z-n)<.16&&this.pick(t,r)}}pick(t,e){let n=this.shells.splice(e,1)[0];this.pay(t,n.v),t.score+=6*n.v,this.say({k:"shell",p:t.id,x:n.x,z:n.z,v:n.v})}pay(t,e){t.shells=Math.min(60,t.shells+e),t.found+=e}beat(t,e,n){if(!(t.st>3)&&(t.hp-=e,t.hurt=this.n,!(t.hp>0))){if(t.st=5,t.t=0,n){let s=Hs[t.k].pay;if(t.k===2)for(let a of this.p)a.on&&this.pay(a,s);else this.pay(n,s);n.crabs++,n.score+=20*s}this.say({k:"beaten",x:t.x,z:t.z,c:t,p:n?n.id:-1,v:n?Hs[t.k].pay:0})}}work(t,e){let n=this.s.x;(t.pay+=e)>=kl&&!this.done&&(t.pay-=kl,this.pay(t,1),this.say({k:"gift",p:t.id})),t.busy=0;let s=t.jobs[0];if(!s||this.done&&!this.won){t.act=!1;return}if(!s.on){let[r,o]=s.L[0],l=r-t.x,c=o-t.z,h=Math.sqrt(l*l+c*c),f=(2.6+3*h)*e;if(t.t=s.t,h>f){t.x+=l/h*f,t.z+=c/h*f,t.act=!1;return}t.x=r,t.z=o,s.on=!0,s.w=0,this.say({k:"start",p:t.id,t:s.t})}if(t.act=!0,t.busy=1,s.L.length===1){s.s+=e;let r=Math.sqrt(t.x*t.x+(t.z-Nt)*(t.z-Nt))+1e-6;this.dab(t,s,e,-(t.z-Nt)/r,t.x/r,s.s<.05),s.s>.85&&this.next(t);return}let a=S1[s.t]*e;for(;a>0;){let r=s.L[s.i],o=s.L[s.i+1];if(!o){this.next(t);return}let l=o[0]-t.x,c=o[1]-t.z,h=Math.sqrt(l*l+c*c),f=o[0]-r[0],u=o[1]-r[1],m=Math.sqrt(f*f+u*u)+1e-9;s.dx=f/m,s.dz=u/m,h<=a?(t.x=o[0],t.z=o[1],s.i++,a-=h,s.w+=h):(t.x+=l/h*a,t.z+=c/h*a,s.w+=a,a=0)}this.dab(t,s,e,s.dx,s.dz,!1)}next(t){let e=t.jobs.shift();t.act=!1,this.say({k:"ready",p:t.id,t:e.t})}dab(t,e,n,s,a,r){let o=this.s.x,l=Mn(t.x),c=bn(t.z),h=t.x-ee,f=t.z-Nt;for(let u=this.shells.length;u--;){let m=this.shells[u];(m.x-t.x)*(m.x-t.x)+(m.z-t.z)*(m.z-t.z)<.12&&this.pick(t,u)}if(e.t===0){let u=this.parts.filter(d=>d.hp>0&&d.hp<1&&Ji(d,h,f)<.13).sort((d,p)=>d.hp-p.hp)[0];if(u){let d=.03*n;u.hp=Math.min(1,u.hp+d*2.4/u.hard),t.score+=d*1400,t.built+=d;return}if(this.parts.some(d=>d.hp>0&&Ji(d,h,f)<.05))return;let m=-a,v=s;m*h+v*f<0&&(m=-m,v=-v),o.dig(l+m*7.4,c+v*7.4,3,.017*n,.24);let x=o.pile(l,c,3.3,.034*n,.5);o.pat(l-s*3,c-a*3,3.2,n*1.5),t.built+=x,t.score+=x*1e3,(r||e.w>=(e.nb??.1))&&(e.nb=(e.nb??.1)+.262,this.block(t,t.x,t.z,s,a))}else if(e.t===1){let u=o.dig(l,c,3.4,.052*n,.34);t.score+=u*250;for(let m=this.gems.length;m--;){let v=this.gems[m];(v.x-t.x)*(v.x-t.x)+(v.z-t.z)*(v.z-t.z)<.14&&(v.dug+=u,v.dug>.012&&(this.gems.splice(m,1),this.pay(t,v.v),t.score+=15*v.v,this.say({k:"gem",p:t.id,x:v.x,z:v.z,v:v.v}),this.regem=this.n+1440))}}else if(e.t===2){let u=o.pat(l,c,3.7,n*3.4);t.score+=u*.22;for(let m of this.blocks)(m.x-t.x)*(m.x-t.x)+(m.z-t.z)*(m.z-t.z)<.06&&m.firm<2&&(m.firm=Math.min(2,m.firm+n*4.5),m.firm===2&&this.say({k:"firm",x:m.x,z:m.z,hard:!0}))}else o.pat(l,c,3.4,n*2),(r||e.w>=(e.nb??.05))&&(e.nb=(e.nb??.05)+.15,this.stud(t,t.x,t.z))}block(t,e,n,s,a){if(!this.parts.some(r=>r.hp>0&&Ji(r,e-ee,n-Nt)<.12)){for(let r of this.blocks)if((r.x-e)*(r.x-e)+(r.z-n)*(r.z-n)<.034){r.n=this.n,r.low=0,r.id2=this.no++;return}this.blocks.length>109||(this.blocks.push({id:this.no++,x:e,z:n,dx:s,dz:a,n:this.n,p:t.id,firm:0,low:0,top:0}),this.say({k:"block",p:t.id,x:e,z:n}))}}stud(t,e,n){for(let s of this.peb)if((s.x-e)*(s.x-e)+(s.z-n)*(s.z-n)<.008){s.hp=1,s.n=this.n;return}this.peb.length>139&&this.peb.shift(),this.peb.push({id:this.no++,x:e,z:n,hp:1,n:this.n,p:t.id}),this.held=!0,this.say({k:"stud",p:t.id,x:e,z:n})}hold(){let t=this.s.ar;t.fill(0);let e=(n,s,a,r)=>{for(let o=Math.max(1,Math.floor(bn(s-a)));o<=Math.min(192,Math.floor(bn(s+a))+1);o++)for(let l=Math.max(1,Math.floor(Mn(n-a)));l<=Math.min(144,Math.floor(Mn(n+a))+1);l++){let c=-4.5+(l-.5)*.0625-n,h=-8+(o-.5)*.0625-s,f=1-(c*c+h*h)/(a*a);if(f>0){let u=o*146+l;t[u]=Math.max(t[u],r*Math.min(1,f*2.5))}}};for(let n of this.blocks)n.firm>1&&e(n.x,n.z,.23,.55*(n.firm-1));for(let n of this.peb)e(n.x,n.z,.21,.96*Math.min(1,n.hp*1.6));for(let n of this.items)n.gone||(n.k==="net"?e(n.x,n.z,Qi(n.lv),.92*Math.min(1,n.hp*2)):n.k==="reed"&&e(n.x,n.z,.28+.3*n.full+.08*n.lv,.25+.55*n.full));this.held=!1}gem(){let t=this.r;for(let e=0;e<20;e++){let n=-3.6+t()*7.2,s=-1.4+t()*4.4;if(this.parts.some(r=>Ji(r,n-ee,s-Nt)<.45)||this.gems.some(r=>(r.x-n)*(r.x-n)+(r.z-s)*(r.z-s)<.6))continue;let a=t();this.gems.push({id:this.no++,x:n,z:s,v:a<.6?4:a<.9?6:10,dug:0});return}}place(t,e,n,s,a){let r=Ne[e];if(!r||this.done)return;let o=this.s,l=o.b[Nn(n,s)],c=r.up&&this.over(e,n,s);if(c){let f=Ma(c);if(f>t.shells)return;if(t.shells-=f,t.score+=12*f,c.lv++,c.n2=this.n,r.k==="stone")for(let u of c.cells)u[1]*=1.28;else if(r.k==="fence"){c.hp=Math.min(1,c.hp)+.9;for(let u of c.cells)u[1]*=1.12}else r.k==="net"&&(c.hp=1);this.held=!0,this.slow(),this.redo(),this.say({k:"grow",it:c,p:t.id});return}if(r.c>t.shells)return;if(r.k==="bubble"){if(this.dome>0)return;this.dome=9,t.shells-=r.c,t.score+=90;for(let f=1;f<=192;f++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-ee,v=-8+(f-.5)*.0625-Nt;m*m+v*v<Er*Er&&(o.h[f*146+u]=0)}this.redo(),this.say({k:"dome",p:t.id});return}if(r.k==="ebb"){if(this.ebb>0)return;this.ebb=18,t.shells-=r.c,t.score+=100,this.say({k:"ebb",p:t.id});return}if(r.k==="mend"){let f=0;for(let u of this.parts)u.hp>0&&u.hp<1&&(u.hp=Math.min(1,u.hp+.22),f++);if(!f)return;t.shells-=r.c,t.score+=60,this.say({k:"heal",p:t.id}),this.redo();return}if(r.k==="sun"){if(!this.blocks.length)return;t.shells-=r.c,t.score+=80;for(let f of this.blocks)f.firm=2,o.x.cure(Mn(f.x),bn(f.z),3.9,.9,1);this.hold(),this.say({k:"sun",p:t.id});return}if(r.k==="gull"&&this.items.filter(f=>f.i===e).length>=3||this.items.length>59||!r.free&&!this.free(e,n,s))return;t.shells-=r.c,t.score+=12*r.c;let h={id:this.no++,i:e,k:r.k,x:n,z:s,a:(a%16+16)%16,y:l,p:t.id,hp:1,n:this.n,cells:[],cd:1.2,st:0,t:0,lv:1,full:0};if(r.k==="tower"){for(let f=1;f<=192;f++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-n,v=-8+(f-.5)*.0625-s,x=Math.sqrt(m*m+v*v);if(x>.3)continue;let d=f*146+u,p=Zi(pn((.265-x)/.09,0,1));p<=0||(o.b[d]=Math.max(o.b[d],l+.5*p),o.k[d]=Math.max(o.k[d],p),o.m[d]=.5,o.r[d]=.12)}t.built+=.07}else if(r.k==="stone")for(let f=1;f<=192;f++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-n,v=-8+(f-.5)*.0625-s,x=(m*m+v*v)/.0484;x<1&&h.cells.push([f*146+u,.36*Math.sqrt(1-x*x)])}else if(r.k==="fence"){let f=Vs[h.a],u=Vs[(h.a+12)%16],m=.52;for(let v=-m;v<=m;v+=.02)for(let x of[-.022,.022]){let d=Nn(n+f*v-u*x,s+u*v+f*x);h.cells.some(p=>p[0]===d)||h.cells.push([d,.46])}}else if(r.k==="tetra")for(let[f,u]of[[0,0],[.15,.04],[-.11,.12],[-.05,-.15]])for(let m=1;m<=192;m++)for(let v=1;v<=144;v++){let x=-4.5+(v-.5)*.0625-n-f,d=-8+(m-.5)*.0625-s-u;(x*x+d*d)/.0064<1&&!h.cells.some(_=>_[0]===m*146+v)&&h.cells.push([m*146+v,f||u?.2:.34])}else if(r.k==="duck")for(let f=1;f<=192;f++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-n,v=-8+(f-.5)*.0625-s;m*m+v*v<.066&&h.cells.push([f*146+u,.22])}else r.k==="gull"?(h.x=ee,h.z=Nt,h.cd=2):r.k==="pearl"&&(h.cd=6);this.items.push(h),(r.k==="tetra"||r.k==="coral")&&this.slow(),(r.k==="net"||r.k==="reed")&&(this.held=!0),this.redo(),this.say({k:"place",it:h,p:t.id})}free(t,e,n){let s=Ne[t];return(s.sea?n>-4.6&&n<-1.9:n>-4.4&&n<3.7)&&!this.parts.some(a=>a.hp>0&&Ji(a,e-ee,n-Nt)<s.r)&&!this.items.some(a=>{if(a.gone||Ne[a.i].free||a.k==="net"!=(s.k==="net"))return!1;let r=a.k==="fence"||s.k==="fence"?.12:.55*(Ne[a.i].r+s.r);return(a.x-e)*(a.x-e)+(a.z-n)*(a.z-n)<r*r})}over(t,e,n){let s=Math.max(.22,Ne[t].r*.9);return this.items.find(a=>a.i===t&&!a.gone&&a.lv<3&&(a.x-e)*(a.x-e)+(a.z-n)*(a.z-n)<s*s)}redo(){let t=this.s.o;t.fill(-9),this.stand();for(let e of this.items)if(!e.gone){for(let[n,s]of e.cells)t[n]=Math.max(t[n],e.y+s);if(e.ice)for(let[n,s]of e.ice)t[n]=Math.max(t[n],s)}if(this.dome>0){let e=this.s.b;for(let n=60;n<=192;n++)for(let s=1;s<=144;s++){let a=-4.5+(s-.5)*.0625-ee,r=-8+(n-.5)*.0625-Nt,o=Math.sqrt(a*a+r*r);if(o>Er-.07&&o<Er+.07){let l=n*146+s;t[l]=Math.max(t[l],e[l]+1.2)}}}}slow(){let t=this.s.dr;t.fill(0);for(let e of this.items){if(e.gone||e.k!=="coral"&&e.k!=="tetra")continue;let n=e.k==="coral"?.3+.34*e.full+.12*(e.lv-1):.5+.1*(e.lv-1),s=e.k==="coral"?(.1+.55*e.full)*(.7+.3*e.lv):.42*(.7+.3*e.lv);for(let a=Math.max(1,Math.floor(bn(e.z-n)));a<=Math.min(192,Math.floor(bn(e.z+n))+1);a++)for(let r=Math.max(1,Math.floor(Mn(e.x-n)));r<=Math.min(144,Math.floor(Mn(e.x+n))+1);r++){let o=-4.5+(r-.5)*.0625-e.x,l=-8+(a-.5)*.0625-e.z,c=1-(o*o+l*l)/(n*n);c>0&&(t[a*146+r]=Math.min(1.4,t[a*146+r]+s*Math.min(1,c*2)))}}}stem(t,e){let n=this.s,s=n.h,a=n.o,r=n.b,o=!1;this.dome>0&&(this.dome=Math.max(0,this.dome-t),this.dome===0&&(o=!0,this.say({k:"burst"}))),this.grown=(this.grown??0)+t;let l=this.grown>1;l&&(this.grown=0);let c=!1;for(let h of this.items){if(h.gone)continue;let f=h.lv,u=Nn(h.x,h.z);if(h.k==="coral")h.full<1&&(h.full=Math.min(1,h.full+t/38*(.8+.2*f)),c=!0);else if(h.k==="reed")h.full=Math.min(1,h.full+t/32),s[u]<.02&&(this.n-1)%9===0&&n.x.pile(Mn(h.x),bn(h.z),4.6+3.4*h.full+f,(4e-4+5e-4*h.full)*(.7+.3*f)*.1,.36);else if(h.k==="sponge"){let m=.055+.045*f;if(s[u]>.006||s[u+3]>.006||s[u-3]>.006||s[u+438]>.006||s[u-438]>.006){if(h.full<m){let v=n.x.suck(Mn(h.x),bn(h.z),11+2.5*f,(.022+.014*f)*t,.35);h.full+=v,h.drink=v>2e-5?this.n:h.drink??-99}}else h.full=Math.max(0,h.full-t*m/7)}else if(h.k==="duck"){let m=-9;for(let[x]of h.cells){let d=Math.max(s[x+146]>.02?r[x+146]+s[x+146]:-9,s[x-146]>.02?r[x-146]+s[x-146]:-9,s[x+1]>.02?r[x+1]+s[x+1]:-9,s[x-1]>.02?r[x-1]+s[x-1]:-9);d>m&&(m=d)}let v=Math.max(r[u],m>-9?m-.05:-9);h.y+=(v-h.y)*Math.min(1,t*(v>h.y?9:3));for(let x of h.cells)x[1]=.2+.05*f,a[x[0]]=Math.max(r[x[0]],h.y+x[1])}else if(h.k==="penguin"){if(h.st===0)if(h.cd<=0){let m=.62+.14*f,v=0;h.cd=.1;for(let x=0;x<12;x++){let d=Nn(h.x+Vs[x*4%16]*m*(.5+.04*x),h.z+Vs[(x*4+12)%16]*m*(.5+.04*x));s[d]>.05&&v++}v>2&&(h.st=1,h.cd=.45,h.n1=this.n,this.say({k:"breath",it:h}))}else h.cd-=t;else if(h.st===1){if(h.cd-=t,h.cd<=0){let m=.62+.14*f;h.ice=[];for(let v=Math.floor(bn(h.z-m));v<=bn(h.z+m)+1;v++)for(let x=Math.floor(Mn(h.x-m));x<=Mn(h.x+m)+1;x++){if(x<1||v<12||x>144||v>192)continue;let d=-4.5+(x-.5)*.0625-h.x,p=-8+(v-.5)*.0625-h.z,_=d*d+p*p,S=v*146+x;_>m*m||_<.03||s[S]<.02||a[S]>r[S]||(h.ice.push([S,r[S]+s[S]+.05+.02*f,s[S]]),s[S]=0)}h.st=2,h.cd=3.6+1.2*f,o=!0,this.say({k:"ice",it:h})}}else if(h.cd-=t,h.cd<=0){for(let[m,,v]of h.ice)s[m]=Math.min(s[m]+v*.8,.8),n.m[m]=1;this.say({k:"thaw",it:h,ice:h.ice.length}),h.ice=null,h.st=0,h.cd=6.5-f,o=!0}}else if(h.k==="whale"){h.cd-=t;let m=r[u]+s[u];h.st===0?h.cd<=0&&m>this.tide+.055&&(h.st=1,h.cd=1.9+.3*f,h.got=0,this.say({k:"gulp",it:h})):h.st===1?(h.got+=n.x.suck(Mn(h.x),bn(h.z)+3,15+3*f,(.16+.09*f)*t,.2),h.cd<=0&&(h.st=2,h.cd=2.6,h.n1=this.n,this.say({k:"spout",it:h}))):h.cd<=0&&(h.st=0,h.cd=3.2)}}c&&l&&this.slow(),o&&this.redo()}harm(t){let e=this.s,n=0,s=!1,a=!1;for(let o of this.parts){if(o.hp>0){let l=0,c=-9;for(let h of o.ring){let f=e.h[h];f>.012&&(l+=Math.min(f,.26)*(.12+2.7*Math.min(e.sp[h],1)),c=Math.max(c,e.e[h]))}if(l=l/o.ring.length,c>o.wet&&(o.wet=Math.min(c+.05,o.base+o.H)),l>0&&!(this.done&&this.won)&&(o.hp-=l*t*.88/o.hard,o.hurt=1),o.pinch&&(o.hp-=o.pinch/o.hard,o.pinch=0,o.hurt=1),o.hurt===1&&(s=!0),o.hp<=0){o.hp=0;let h=o.H*.16;for(let f of o.in)e.b[f]=Math.max(e.b[f],o.base+h),e.k[f]=.2,e.m[f]=.8,e.r[f]=1;this.say({k:"part",i:o.i,x:ee+o.x,z:Nt+o.z}),o.k==="keep"&&(a=!0)}}o.hurt=Math.max(0,o.hurt-t),n+=o.w*o.hp}this.hp=n,(a||n<y1)&&!this.done&&(this.done=!0,this.fell=this.t,this.say({k:"over",won:!1}));for(let o of this.items)if(o.k==="fence"&&!o.gone){let l=0;for(let[c]of o.cells){let h=Math.max(e.h[c+146],e.h[c-146],e.h[c+1],e.h[c-1]),f=Math.max(e.sp[c+146],e.sp[c-146],e.sp[c+1],e.sp[c-1]);l+=h*(.25+f)}o.hp-=l/o.cells.length*t*.42,o.hp<=0&&(o.gone=this.n,s=!0,this.say({k:"snap",it:o}))}s&&this.redo();for(let o=this.blocks.length;o--;){let l=this.blocks[o],c=Nn(l.x,l.z),h=Math.max(e.b[c],e.b[c+1],e.b[c-1],e.b[c+146],e.b[c-146])-e.b0[c];l.top=Math.max(l.top*(this.n-l.n<60?1:.9995),h),this.n-l.n>70&&h<Math.max(.1,l.top*.5)&&(this.blocks.splice(o,1),this.say({k:"crumble",x:l.x,z:l.z}))}let r=(o,l)=>{let c=Nn(o,l),h=e.sp[c];return Math.min(e.h[c],.3)*(.15+h)};for(let o=this.peb.length;o--;){let l=this.peb[o];l.hp-=r(l.x,l.z)*t*.3,l.hp<=0&&(this.peb.splice(o,1),this.held=!0,this.say({k:"shed",x:l.x,z:l.z}))}for(let o of this.items)if(o.k==="net"&&!o.gone){let l=Qi(o.lv)*.6;o.hp-=(r(o.x,o.z)+r(o.x+l,o.z)+r(o.x-l,o.z)+r(o.x,o.z-l))*t*.055/(.7+.3*o.lv),o.hp<=0&&(o.gone=this.n,this.held=!0,this.say({k:"torn",it:o}))}(this.held||(this.n-1)%45===0)&&this.hold();for(let o of this.blocks)e.h[Nn(o.x,o.z)]<.02&&o.firm<1&&(o.firm=Math.min(1,o.firm+t/20),o.firm===1&&this.say({k:"firm",x:o.x,z:o.z})),e.x.cure(Mn(o.x),bn(o.z),3.7,t*.5,.5+.45*Math.min(1,o.firm));this.regem&&this.n>this.regem&&(this.regem=0,this.gems.length<6&&this.gem()),this.items=this.items.filter(o=>!o.gone||this.n-o.gone<270)}life(t,e){let n=this.s,s=this.r;for(let a=0;a<this.W.length;a++){let r=this.W[a];if(r.h0===void 0&&e>r.t-1&&(r.h0=this.hp),!r.left&&e>r.hit+3.6){if(r.left=!0,this.hp>r.h0-.003&&!this.done){for(let l of this.p)l.on&&(this.pay(l,2),l.score+=40);this.say({k:"kept",i:a})}let o=3+Math.round(this.people*1.2)+(a>4?1:0);for(let l=0;l<o;l++)for(let c=0;c<9;c++){let h=-3.3+s()*6.6,f=-1.9+s()*2.5,u=Nn(h,f);if(n.h[u]>.05||n.b[u]-n.b0[u]>.12||Math.abs(h)<1.2&&f>.7)continue;let m=s();this.shells.push({id:this.no++,x:h,z:f,v:m<.72?1:m<.93?2:4,a:s(),t:e});break}}}for(let a=this.shells.length;a--;){let r=this.shells[a];e-r.t>1.5&&n.h[Nn(r.x,r.z)]>.05&&(this.shells.splice(a,1),this.say({k:"lost",x:r.x,z:r.z}))}}crawl(t,e){let n=this.s,s=this.r;for(;this.spawn.length&&this.spawn[0].t<e;){let a=this.spawn.shift();if(this.done)continue;let r=Hs[a.k],o=a.a?-a.a*(1.2+2.6*a.r):(a.r-.5)*6.4;this.crabs.push({id:this.no++,k:a.k,x:o,z:-3.1,tx:o,tz:0,st:0,t:0,dug:0,c:0,d:1,hp:a.k===2?r.hp*(.75+.25*this.people)*(.9+.1*this.level):r.hp,max:0,hurt:-999,by:0});let l=this.crabs.at(-1);l.max=l.hp,this.say({k:"crab",c:l})}for(let a=this.crabs.length;a--;){let r=this.crabs[a],o=Hs[r.k],l=Nn(r.x,r.z),c=n.h[l];if(r.t+=t,r.st>3){r.t>(r.st===6?1.7:1.1)&&this.crabs.splice(a,1);continue}if(r.st===3){r.by||(r.st=0);continue}if(c>.1&&r.k!==2&&(r.x=pn(r.x+.45*t*.5*(n.u[l]+n.u[l-1]),-4.5+.3,-4.5+8.7),r.z=pn(r.z+.45*t*.5*(n.v[l]+n.v[l-146]),-4.6,3.4),r.st===2&&(r.st=0)),r.st===0){let x=1e9,d=ee,p=Nt-.95;for(let _ of this.blocks){let S=(_.x-r.x)*(_.x-r.x)+(_.z-r.z)*(_.z-r.z)*.7+s()*.5;S<x&&(x=S,d=_.x,p=_.z)}if(x>9||s()<.22){let _=1e9;for(let S of this.parts){if(S.hp<=0)continue;let b=S.x1!==void 0?pn(r.x-ee,S.x1,S.x2):S.x,E=S.z1!==void 0?pn(r.z-Nt,S.z1,S.z2):S.z,M=(b+ee-r.x)*(b+ee-r.x)+(E+Nt-r.z)*(E+Nt-r.z);M<_&&(_=M,d=ee+b,p=Nt+E)}}if(r.k!==2){for(let _ of this.items)if(_.k==="pit"&&_.st===0&&(_.x-r.x)*(_.x-r.x)+(_.z-r.z)*(_.z-r.z)<11&&s()<.34+.08*_.lv){d=_.x,p=_.z;break}}r.tx=d,r.tz=p,r.st=1,r.t=0}let h=r.tx-r.x,f=r.tz-r.z,u=Math.sqrt(h*h+f*f)+1e-9,m=o.v*t*(c>.05?.6:1);for(let x of this.items)x.k==="lamp"&&(x.x-r.x)*(x.x-r.x)+(x.z-r.z)*(x.z-r.z)<1.1+.4*x.lv&&(m*=.45);this.done&&(m=0);let v=this.parts.find(x=>x.hp>0&&Ji(x,r.x+h/u*.1*o.s-ee,r.z+f/u*.1*o.s-Nt)<.03);if(r.st===1)v?(r.st=2,r.at=v.i,r.t=0):u<.05?(r.st=2,r.at=-1,r.t=0):(r.x+=h/u*Math.min(u,m),r.z+=f/u*Math.min(u,m),r.c=h/u,r.d=f/u,r.t>14&&(r.st=0));else if(r.st===2)if(r.at>=0){let x=this.parts[r.at];if(x.hp<=0){r.st=0;continue}x.pinch=(x.pinch??0)+o.dig*t*1.5,r.t>9&&(r.st=0)}else{let x=n.x.dig(Mn(r.x),bn(r.z),2.6*(r.k===2?1.6:1),o.dig*t,.1);r.dug+=x,(r.t>6||x<=0)&&(r.st=0,r.dug=0)}}}guard(t,e){if(this.done)return;let n=this.s,s=this.crabs,a=(r,o,l)=>{let c=o*o,h=null;for(let f of s){if(f.st>2||l&&!l(f))continue;let u=(f.x-r.x)*(f.x-r.x)+(f.z-r.z)*(f.z-r.z);u<c&&(c=u,h=f)}return h};for(let r of this.items){if(r.gone)continue;r.cd-=t;let o=this.p[r.p];if(r.k==="pit")if(r.st===0&&r.cd<=0){let l=a(r,.22+.05*r.lv);l&&(l.k===2?(this.beat(l,4+3*r.lv,o),r.st=2,r.cd=14):(r.st=1,r.c=l.id,r.cd=1.6,l.st=3,l.by=r.id,l.x=r.x,l.z=r.z),this.say({k:"trap",it:r}))}else if(r.st===1&&r.cd<=0){let l=s.find(c=>c.id===r.c);l&&(l.by=0,l.st=1,this.beat(l,99,o)),r.st=2,r.cd=8.5-2*r.lv}else r.st===2&&r.cd<=0&&(r.st=0,r.cd=0);else if(r.k==="clam"){if(r.cd<=0){let l=a(r,1.95+.25*r.lv);if(l&&n.h[Nn(r.x,r.z)]<.14){r.cd=1.55-.3*r.lv,r.n1=this.n,r.tx=l.x,r.tz=l.z;let c=Math.sqrt((l.x-r.x)*(l.x-r.x)+(l.z-r.z)*(l.z-r.z))+1e-6,h=l.k===2?.02:.13;l.x+=(l.x-r.x)/c*h,l.z+=(l.z-r.z)/c*h,this.beat(l,1,o),this.say({k:"squirt",it:r,x:l.x,z:l.z})}else r.cd=.15}}else if(r.k==="gull")if(r.t+=t,r.st===0&&r.cd<=0){let l=a({x:ee,z:Nt-.6},3.6);l?(r.st=1,r.t=0,r.c=l.id,r.cd=1):r.cd=.4}else if(r.st===1&&r.cd<=0){let l=s.find(c=>c.id===r.c&&c.st<4);r.st=2,r.t=0,r.cd=1.7,l?(r.tx=l.x,r.tz=l.z,l.k===2?(this.beat(l,4,o),r.c=-1):(l.by=0,l.st=1,this.beat(l,99,o),l.st=6,l.t=0,l.by=r.id),this.say({k:"swoop",it:r,x:r.tx,z:r.tz})):(r.c=-1,r.tx=r.x,r.tz=r.z)}else r.st===2&&r.cd<=0&&(r.st=0,r.cd=4.6,r.t=0);else if(r.k==="squid"){if(r.st===0&&r.cd<=0){let l=a(r,.95+.12*r.lv);l?(r.st=1,r.c=l.id,r.cd=1.5-.25*r.lv,r.t=0,r.tx=l.x,r.tz=l.z,l.k!==2&&(l.st=3,l.by=r.id),this.say({k:"grab",it:r})):r.cd=.2}else if(r.st===1){r.t+=t;let l=s.find(c=>c.id===r.c);l&&l.k===2&&(this.beat(l,(2+1.3*r.lv)*t,o),r.tx=l.x,r.tz=l.z),(r.cd<=0||!l||l.st>3)&&(l&&l.k!==2&&l.st===3&&(l.by=0,l.st=1,this.beat(l,99,o),this.say({k:"throw",it:r,x:l.x,z:l.z})),r.st=0,r.cd=1.9-.4*r.lv)}}else if(r.k==="turtle"){if(r.st===0){let l=.3,c=null;for(let h of this.blocks){let f=Nn(h.x,h.z),u=Math.max(n.b[f],n.b[f+1],n.b[f-1])-n.b0[f],m=Math.sqrt((h.x-r.x)*(h.x-r.x)+(h.z-r.z)*(h.z-r.z)),v=u+.03*m;v<l&&(l=v,c=h)}c&&r.cd<=0?(r.st=1,r.tx=c.x,r.tz=c.z,r.t=0):r.cd<=-2&&(r.cd=0)}if(r.st===1){let l=r.tx-r.x,c=r.tz-r.z,h=Math.sqrt(l*l+c*c);if(r.t+=t,r.c1=l/(h+1e-9),r.c2=c/(h+1e-9),h>.27){let f=(.34+.09*r.lv)*t;r.x+=r.c1*f,r.z+=r.c2*f,r.t>12&&(r.st=0,r.cd=.5)}else r.st=2,r.t=0}else if(r.st===2){r.t+=t;let l=n.x.pile(Mn(r.tx),bn(r.tz),3.3,(.011+.007*r.lv)*t,.46);n.x.pat(Mn(r.tx),bn(r.tz),3.3,t*1.6),o.built+=l;for(let c of this.blocks)(c.x-r.tx)*(c.x-r.tx)+(c.z-r.tz)*(c.z-r.tz)<.03&&(c.top=Math.min(c.top,.3));r.t>1.7&&(r.st=0,r.cd=.3)}}else r.k==="pearl"&&r.cd<=0&&(r.cd=6,r.n1=this.n,this.pay(o,r.lv),this.say({k:"pearl",it:r,p:r.p}))}}get stars(){return this.won?this.hp>=.8?3:this.hp>=.5?2:1:0}save(){let t=this.s,e=new Float32Array(Ol.length*t.b.length),n={};Ol.forEach((s,a)=>e.set(t[s],a*t.b.length));for(let s of b1)n[s]=this[s];return{a:e.buffer,j:JSON.stringify({...n,regem:this.regem,r:this.rs(),p:this.p.map(({ai:s,...a})=>a),parts:this.parts.map(({hp:s,wet:a,hurt:r,pinch:o=0})=>({hp:s,wet:a,hurt:r,pinch:o})),W:this.W,K:this.K},(s,a)=>s[0]==="_"?void 0:a)}}load({a:t,j:e}){let n=this.s,s=new Float32Array(t),a=JSON.parse(e),r=n.b.length;if(s.length!==Ol.length*r)return;Ol.forEach((f,u)=>n[f].set(s.subarray(u*r,(u+1)*r)));let{p:o,parts:l,r:c,...h}=a;Object.assign(this,h),this.rs(c),o.forEach((f,u)=>Object.assign(this.p[u],f)),l.forEach((f,u)=>Object.assign(this.parts[u],f)),this.q=this.q.filter(f=>f.n>=this.n),n.x.setTide(this.tide),this.held=!1}sum(){let t=this.s.x.sum()>>>0,e=n=>{t=Math.imul(t^Math.floor(n*4096),16777619)>>>0};for(let n of this.p)e(n.x),e(n.z),e(n.shells),e(n.jobs.length);for(let n of this.parts)e(n.hp);e(this.items.length),e(this.shells.length),e(this.blocks.length),e(this.peb.length);for(let n of this.crabs)e(n.x+n.z+n.hp);for(let n of this.items)e(n.x+n.st);return t}get order(){return this.p.filter(t=>t.on||t.score>0).sort((t,e)=>e.score-t.score||t.id-e.id)}},Vs=[1,.9238795325112867,.7071067811865476,.3826834323650898,0,-.3826834323650898,-.7071067811865476,-.9238795325112867,-1,-.9238795325112867,-.7071067811865476,-.3826834323650898,0,.3826834323650898,.7071067811865476,.9238795325112867];var gs=(i=0,t=0,e=0)=>new G(i,t,e),Pe=i=>({value:i}),Sa=(i,t,e)=>i+(t-i)*e,Ie=(i,t,e)=>i<t?t:i>e?e:i,ji=(i,t,e)=>{let n=Ie((e-i)/(t-i),0,1);return n*n*(3-2*n)};var xs=globalThis.location?.search.includes("test")?"":"?v=3",qs=[[.9,.055,.035],[.02,.2,.78],[.96,.52,.015],[.035,.46,.1],[.8,.07,.36],[.015,.5,.58],[.34,.09,.62],[.95,.23,.02]],wa=["#ff5a4d","#5aa2ff","#ffcf3a","#5fd97a","#ff7ac0","#3fd9e6","#b58aff","#ff9a4a"],Rt={eye:Pe(gs()),sunDir:Pe(gs(0,1,0)),sunC:Pe(gs()),skyC:Pe(gs()),gndC:Pe(gs()),horC:Pe(gs()),zenC:Pe(gs()),glC:Pe(gs()),time:Pe(0),tide:Pe(0),eve:Pe(0),star:Pe(0),warm:Pe(0),night:Pe(0),litK:Pe(0),fL:Pe(null),fG:Pe(null),fA:Pe(null),fB:Pe(null),fF:Pe(null),fW:Pe(null),fS:Pe(null),fI:Pe(null),inT:Pe(new ie),gul:Pe([new ie,new ie])},Me=`precision highp float; precision highp sampler2D;
uniform vec3 eye,sunDir,sunC,skyC,gndC,horC,zenC,glC; uniform float time,tide,eve,star,warm,night;
const vec2 F0=vec2(${(-4.5).toFixed(1)},${(-8).toFixed(1)}), FS=vec2(${(144*.0625).toFixed(1)},${(192*.0625).toFixed(1)});
vec2 fuv(vec2 p){ return clamp((p-F0)/FS,.0035,.9965); }
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y); }
float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(k*sqrt(k)); }
/* clear sky; what the air sends from far away is its lowest part */
vec3 clear(vec3 d){ float y=max(d.y,0.), c=dot(d,sunDir), k=1.-exp(-y*4.6); vec3 a=mix(horC,zenC,k)+glC*(hg(c,.55)*.20+hg(c,.86)*.035)*(1.-.55*k); return a; }
vec3 airy(vec3 c,vec3 p){ vec3 r=p-eye; float L=length(r), T=exp(-L*.0011-max(0.,L-60.)*.0010); return c*T+clear(normalize(vec3(r.x,max(r.y,.0),r.z)))*(1.-T); }
vec3 agr(vec3 c){ return c; }`,Hl=[[0,40,52,[4.1,3.62,2.95],[.44,.52,.66],[.38,.31,.23],[.74,.82,.92],[.15,.3,.6],[.34,.3,.22]],[.34,32,66,[4.45,3.66,2.66],[.44,.48,.6],[.38,.29,.21],[.88,.84,.82],[.15,.28,.54],[.56,.45,.3]],[.57,21,88,[4.95,3.55,2.1],[.43,.42,.52],[.36,.26,.18],[1.02,.84,.68],[.165,.235,.44],[.84,.58,.32]],[.7,11.5,112,[5.4,3.1,1.36],[.42,.36,.45],[.31,.2,.14],[1.08,.7,.48],[.175,.19,.36],[1.08,.58,.24]],[.79,5.6,131,[5,2.25,.74],[.37,.28,.4],[.25,.145,.11],[.98,.48,.34],[.145,.14,.31],[1.15,.45,.16]],[.835,2.6,140,[1.9,.62,.18],[.27,.225,.37],[.14,.09,.09],[.66,.31,.3],[.085,.092,.24],[.78,.27,.11]],[.865,1.6,145,[0,0,0],[.175,.18,.33],[.075,.065,.08],[.34,.2,.265],[.038,.05,.15],[.36,.14,.09]],[.93,38,-46,[.5,.7,1.16],[.13,.165,.31],[.045,.05,.075],[.135,.15,.265],[.016,.026,.08],[.09,.1,.15]],[1.1,44,-54,[.62,.84,1.36],[.125,.165,.315],[.04,.048,.075],[.095,.13,.25],[.011,.02,.066],[.07,.1,.17]],[3,50,-60,[.64,.88,1.42],[.125,.165,.315],[.04,.048,.075],[.085,.125,.245],[.01,.019,.064],[.07,.1,.17]]],Ar=(i,t,e,n)=>i.value.set(Sa(t[0],e[0],n),Sa(t[1],e[1],n),Sa(t[2],e[2],n));function bd(i){let t=0;for(;t<Hl.length-2&&Hl[t+1][0]<=i;)t++;let e=Hl[t],n=Hl[t+1],s=Ie((i-e[0])/(n[0]-e[0]),0,1),a=i>=.865,r=(a&&e[1]<10?n[1]-5*(1-s):Sa(e[1],n[1],s))*Math.PI/180,o=(a&&e[1]<10?n[2]:Sa(e[2],n[2],s))*Math.PI/180;Rt.sunDir.value.set(Math.sin(o)*Math.cos(r),Math.sin(r),-Math.cos(o)*Math.cos(r)),Ar(Rt.sunC,e[3],n[3],s),Ar(Rt.skyC,e[4],n[4],s),Ar(Rt.gndC,e[5],n[5],s),Ar(Rt.horC,e[6],n[6],s),Ar(Rt.zenC,e[7],n[7],s),Ar(Rt.glC,e[8],n[8],s),Rt.eve.value=ji(.4,.78,i)*(1-.6*ji(.84,.93,i)),Rt.night.value=Rt.star.value=ji(.835,.93,i),Rt.warm.value=ji(.74,.87,i)}var w1="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Fi=i=>({value:i}),Sd=dn,Ea=64,_s=256,Rr={W:Ea,H:_s,dt:1/14},vs=(i,t,e={})=>{let{mips:n=!1,...s}=e;return new je(i,t,{type:Sd,format:Ge,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:n,minFilter:n?Ln:we,magFilter:we,wrapS:zn,wrapT:zn,...s})},Vl=class{constructor(t,e){this.r=t;let n=new Ve;n.setAttribute("position",new ke([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new ae(n),this.quad.frustumCulled=!1,this.sc=new Gn,this.sc.add(this.quad),this.cam=new Xi;let s=(l,c,h={})=>new ve({uniforms:l,vertexShader:w1,fragmentShader:"precision highp float; precision highp sampler2D; varying vec2 u;"+c,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:ei,...h}),a=(l,c)=>{let h=new Wn(new Uint16Array(l*c*4),l,c,Ge,Sd);return h.minFilter=h.magFilter=we,h.wrapS=h.wrapT=zn,h.needsUpdate=!0,h};this.A=a(144,192),this.B=a(144,192),this.I=a(Ea,_s),this.I.wrapT=Ti,this.row=-1,this.line=new Float32Array(146);let r=576,o=768;this.F=vs(r,o,{count:2});for(let l of this.F.textures)l.minFilter=l.magFilter=we;this.H=[vs(r,o,{format:Dn}),vs(r,o,{format:Dn}),vs(r,o,{format:Dn})],this.T=vs(r,o,{format:Dn}),this.C=vs(144,192,{format:Dn,mips:!0}),this.soft=s({...Rt,tn:Fi(e.sandn),rub:Fi(e.rub),px:Fi(new Bt)},`${Me} uniform sampler2D fA,fB,tn,rub; layout(location=1) out highp vec4 o2; float ht(vec2 p){ return texture2D(tn,p/3.).b*.0630-.0393; }
			void main(){ vec2 q=u*vec2(${144}.,${192}.)-.5, i=floor(q), f=q-i; vec4 a=vec4(1.-f.x,2.-f.x,1.+f.x,f.x), X=vec4(a.x*a.x*a.x,(4.-6.*f.x*f.x+3.*f.x*f.x*f.x),(4.-6.*(1.-f.x)*(1.-f.x)+3.*(1.-f.x)*(1.-f.x)*(1.-f.x)),f.x*f.x*f.x)/6., Y=vec4((1.-f.y)*(1.-f.y)*(1.-f.y),(4.-6.*f.y*f.y+3.*f.y*f.y*f.y),(4.-6.*(1.-f.y)*(1.-f.y)+3.*(1.-f.y)*(1.-f.y)*(1.-f.y)),f.y*f.y*f.y)/6.;
			vec4 dX=vec4(-.5*(1.-f.x)*(1.-f.x),-2.*f.x+1.5*f.x*f.x,2.*(1.-f.x)-1.5*(1.-f.x)*(1.-f.x),.5*f.x*f.x), dY=vec4(-.5*(1.-f.y)*(1.-f.y),-2.*f.y+1.5*f.y*f.y,2.*(1.-f.y)-1.5*(1.-f.y)*(1.-f.y),.5*f.y*f.y);
			vec3 b=vec3(0.), e=vec3(0.), w=vec3(0.); float fo=0., r=0., k=0., m=0.; for(int y=0;y<4;y++) for(int x=0;x<4;x++){ ivec2 p=clamp(ivec2(i)+ivec2(x-1,y-1),ivec2(0),ivec2(${143},${191})); vec4 s=texelFetch(fA,p,0), t=texelFetch(fB,p,0); float W=X[x]*Y[y]; vec3 g=vec3(W,dX[x]*Y[y],X[x]*dY[y]); b+=s.r*g; float wt=smoothstep(.0008,.004,t.r); e+=(s.r+t.r)*wt*g; w+=wt*g; fo+=t.a*W; r+=s.a*W; k+=max(s.b,0.)*W; m+=s.g*W; }
			vec2 P=F0+u*FS; float fr=1.-smoothstep(.22,.56,k), am=r*(1.-.85*smoothstep(.62,.95,m)), dn=ht(P)*am*(1.-fr*.75)+(texture2D(rub,P*.62).b-.42)*.050*am*fr+(texture2D(rub,P.yx*1.9).b-.42)*.014*am;
			gl_FragColor=vec4(b.x,b.yz/${.0625},b.x+dn); float E=w.x>.004?e.x/w.x:-9.; vec2 s=w.x>.004?(e.yz-E*w.yz)/w.x/${.0625}:vec2(0.); float d=w.x>.004?E-b.x-smoothstep(.35,.0,w.x)*.05:-1.; o2=vec4(d,s,fo); }`.replace(`precision highp float; precision highp sampler2D;
`,`
`),{glslVersion:null}),this.copy=s({t:Fi(this.F.textures[0])},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).a,0.,0.,1.); }"),this.none=s({},"void main(){ gl_FragColor=vec4(-9.,0.,0.,1.); }"),this.tone=s({t:Fi(null)},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).r,0.,0.,1.); }"),this.jump=s({t:Fi(null),d:Fi(new Bt),k:Fi(0),l:Fi(0)},"uniform sampler2D t; uniform vec2 d; uniform float k,l; void main(){ vec2 m=texture2D(t,u).xy; for(int j=1;j<4;j++){ float f=float(j); vec2 q=u+d*f; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) break; vec2 a=texture2D(t,q).xy; a.x-=k*f; a.y+=l*f; if(a.x>m.x) m=a; } gl_FragColor=vec4(m,0.,1.); }"),this.L=vs(144,192,{mips:!0}),this.emit=s({...Rt},`${Me} uniform sampler2D fW,fB; void main(){ vec4 B=texture2D(fW,u), V=texture2D(fB,u); float f=clamp(B.w,0.,1.2), s=min(length(V.yz),1.6); gl_FragColor=vec4(vec3(.03,.46,1.)*night*f*(.22+.85*s)*smoothstep(-.02,.01,B.x),1.); }`);{let l=new Ye(2,2),c=this.sg=new _n;c.index=l.index,c.setAttribute("position",l.attributes.position),this.sa=new on(new Float32Array(256),4).setUsage(ri),this.sc4=new on(new Float32Array(256),4).setUsage(ri),c.setAttribute("a",this.sa),c.setAttribute("c",this.sc4),c.instanceCount=0;let h=new ae(c,new ve({uniforms:{},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:ln,blending:cn,blendSrc:Ue,blendDst:Ue,vertexShader:`${Me} attribute vec4 a,c; varying vec2 q; varying vec4 k; void main(){ float R=a.z*5.; q=position.xy*R; k=vec4(c.rgb,a.z); gl_Position=vec4((a.xy+q-F0)/FS*2.-1.,0.,1.); }`,fragmentShader:"precision highp float; varying vec2 q; varying vec4 k; void main(){ float h=k.a, d=dot(q,q)+h*h; gl_FragColor=vec4(k.rgb*h*h*h/(d*sqrt(d))*max(0.,1.-dot(q,q)/(h*h*25.)),1.); }"}));h.frustumCulled=!1,this.ss=new Gn,this.ss.add(h)}this.nl=0,Rt.fL.value=this.L.texture,this.tops=new Gn,this.still=vs(r,o,{format:Dn}),this.old=!0,this.tick=0,this.fresh=!0,Rt.fA.value=this.A,Rt.fB.value=this.B,Rt.fF.value=this.F.textures[0],Rt.fW.value=this.F.textures[1],Rt.fS.value=this.H[0].texture,Rt.fI.value=this.I,Rt.fC=Fi(this.C.texture),this.max={blending:cn,blendEquation:Wo,blendSrc:Ue,blendDst:Ue,depthTest:!1,depthWrite:!1,toneMapped:!1,side:ln}}light(t,e,n,s,a,r){if(this.nl>63)return;let o=this.nl++;this.sa.setXYZW(o,t,e,n,0),this.sc4.setXYZW(o,s,a,r,1)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}load(t){let e=t.s;e.x.pack();let n=27648*4;this.A.image.data.set(e.half.subarray(0,n)),this.B.image.data.set(e.half.subarray(n,2*n)),this.A.needsUpdate=this.B.needsUpdate=!0,this.coming(t)}coming(t){let e=t.t,n=Math.floor((e+_s*Rr.dt*.92)/Rr.dt);if((this.game!==t||this.row<0)&&(this.game=t,this.row=Math.floor(e/Rr.dt)-8),this.row>=n){Rt.inT.value.set(e,1/(_s*Rr.dt),0,0);return}let s=this.line,a=t.s.in,r=this.I.image.data;s.set(a);let o=0;for(;this.row<n&&o++<300;){this.row++,t.sea(this.row*Rr.dt);let l=(this.row%_s+_s)%_s;for(let c=0;c<Ea;c++){let h=a[1+Math.round(c/(Ea-1)*143)];r[(l*Ea+c)*4]=zs.toHalfFloat(h)}}a.set(s),this.I.needsUpdate=!0,Rt.inT.value.set(e,1/(_s*Rr.dt),0,0)}update(){let t=this.r,e=t.autoClear;t.autoClear=!1,this.pass(this.soft,this.F),this.old&&(this.old=!1,this.pass(this.none,this.still),t.render(this.tops,this.cam));let[n,s,a]=this.H;this.pass(this.copy,n),this.tone.uniforms.t.value=this.still.texture,Object.assign(this.tone,this.max),this.pass(this.tone,n),this.tone.blending=ei,this.quick?.children.length&&(t.setRenderTarget(n),t.render(this.quick,this.cam)),this.tone.uniforms.t.value=n.texture,this.pass(this.tone,this.C);let r=this.nl>0||Rt.night.value>0;if(Rt.litK.value=r?1:0,r&&(this.L.texture.generateMipmaps=!this.nl,this.pass(this.emit,this.L)),this.nl&&(this.sg.instanceCount=this.nl,this.sa.needsUpdate=this.sc4.needsUpdate=!0,this.L.texture.generateMipmaps=!0,t.setRenderTarget(this.L),t.render(this.ss,this.cam)),this.nl=0,this.tick++&1&&!this.fresh){t.setRenderTarget(null),t.autoClear=e;return}this.fresh=!1;let o=Rt.sunDir.value,l=Math.hypot(o.x,o.z),c=o.y/l,h=this.jump.uniforms,f=144*.0625/n.width*1.15,u=n,m=s,v=f;for(let x=0;x<5;x++)h.t.value=u.texture,h.d.value.set(o.x/l*v/(144*.0625),o.z/l*v/(192*.0625)),h.k.value=c*v,h.l.value=v,this.pass(this.jump,m),u=m,m=m===s?a:s,v*=x===0?3.4:3.6;Rt.fS.value=u.texture,t.setRenderTarget(null),t.autoClear=e}setFine(t){let e=144*t,n=192*t;if(this.F.width!==e){for(let s of[this.F,...this.H,this.still])s.setSize(e,n);this.old=!0}}},Oh={VS:"varying float hy; vec4 onto(vec3 p){ hy=p.y; return vec4((p.xz-F0)/FS*2.-1.,0.,1.); }",FS:"precision highp float; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"},ys="uniform sampler2D fS,fC,fF,fL; uniform float litK; vec3 lamps(vec2 p){ if(litK<.5) return vec3(0.); vec2 q=(p-F0)/FS, o=max(abs(q-.5)-.5,0.)*FS; return (texture2D(fL,q).rgb+textureLod(fL,q,2.3).rgb*.75+textureLod(fL,q,4.).rgb*.5)*exp(-dot(o,o)*.42-length(o)*.25); } float sunny(vec3 p,float soft){ vec2 d=sunDir.xz/max(length(sunDir.xz),.01), a=(p.xz-F0-FS)/min(d,-.001)*-1., b=(F0-p.xz)/max(d,.001); float t=max(max(max(a.x*step(d.x,0.),a.y*step(d.y,0.)),max(b.x*step(0.,d.x),b.y*step(0.,d.y))),0.); vec2 q=(p.xz+d*(t+.02*step(.0001,t))-F0)/FS; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return 1.; vec2 s=texture2D(fS,q).xy; s.x-=t*sunDir.y/max(length(sunDir.xz),.01); s.y+=t; return 1.-smoothstep(.004,.018+.055*s.y*1.+soft,s.x-p.y); }";var Ta=async(i,t=!1,e=2)=>{let n=await createImageBitmap(await(await fetch(i+xs)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new fn(n);return s.flipY=!1,s.wrapS=s.wrapT=Ti,s.minFilter=Ln,s.generateMipmaps=!0,s.anisotropy=e,t&&(s.colorSpace=Rn),s.needsUpdate=!0,s};function wd(i=512){let t=11,e=()=>(t=t*16807%2147483647)/2147483647,n=new Float32Array(i*i);for(let c=10,h=1;c<200;c*=2,h*=.56){let f=new Float32Array(c*c);for(let x=0;x<c*c;x++){let d=e();f[x]=d*d*(.4+d)}let u=new Float32Array(i),m=new Int32Array(i),v=new Int32Array(i);for(let x=0;x<i;x++){let d=x*c/i,p=Math.floor(d),_=d-p;m[x]=p,v[x]=(p+1)%c,u[x]=_*_*(3-2*_)}for(let x=0,d=0;x<i;x++){let p=m[x]*c,_=v[x]*c,S=u[x];for(let b=0;b<i;b++,d++){let E=u[b],M=m[b],g=v[b];n[d]+=h*((f[p+M]*(1-E)+f[p+g]*E)*(1-S)+(f[_+M]*(1-E)+f[_+g]*E)*S)}}}let s=new Uint8Array(i*i*4),a=i-1,r=(c,h)=>n[(h&a)*i+(c&a)],o=c=>Math.max(0,Math.min(255,c));for(let c=0,h=0;c<i;c++)for(let f=0;f<i;f++)s[h++]=o(127.5+(r(f+1,c)-r(f-1,c))*300),s[h++]=o(127.5+(r(f,c+1)-r(f,c-1))*300),s[h++]=o(r(f,c)*118),s[h++]=255*e();let l=new Wn(s,i,i,Ge);return l.wrapS=l.wrapT=Ti,l.magFilter=we,l.minFilter=Ln,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}function Ed(i=256){let t=23,e=()=>(t=t*16807%2147483647)/2147483647,n=new Uint8Array(i*i*4),s=new Float32Array(i*i);for(let r=0;r<4;r++){s.fill(0);for(let o=8,l=.62;o<100;o*=2,l*=.45){let c=new Float32Array(o*o);for(let h=0;h<o*o;h++)c[h]=e();for(let h=0,f=0;h<i;h++){let u=h*o/i,m=Math.floor(u),v=u-m,x=v*v*(3-2*v),d=m*o,p=(m+1)%o*o;for(let _=0;_<i;_++,f++){let S=_*o/i,b=Math.floor(S),E=(b+1)%o,M=S-b,g=M*M*(3-2*M);s[f]+=l*((c[d+b]*(1-g)+c[d+E]*g)*(1-x)+(c[p+b]*(1-g)+c[p+E]*g)*x)}}}for(let o=0;o<i*i;o++)n[o*4+r]=Math.max(0,Math.min(255,(s[o]/1.08-.5)*1.35*255+127.5))}let a=new Wn(n,i,i,Ge);return a.wrapS=a.wrapT=Ti,a.magFilter=we,a.minFilter=Ln,a.generateMipmaps=!0,a.anisotropy=1,a.needsUpdate=!0,a}async function Gl(i,t){let e=await(await fetch(i+xs)).blob(),n=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),s=new DataView(n),a=s.getUint32(0,!0),r={},o=4,l=[];for(let h=0;h<a;h++)l.push([s.getUint32(o,!0),s.getUint32(o+4,!0),s.getFloat32(o+8,!0)]),o+=12;let c=()=>{o+=(4-o%4)%4};return l.forEach(([h,f,u],m)=>{let v=new Ve,x=new Int16Array(n,o,h*3);o+=h*6,c();let d=new Int8Array(n,o,h*4);o+=h*4;let p=new Uint8Array(n,o,h);o+=h,c();let _=new Uint16Array(n,o,f*3);o+=f*6,c();let S=new Int8Array(h*4),b=new Uint8Array(h*4),E=new Uint8Array(d.buffer,d.byteOffset,h*4);for(let M=0;M<h;M++)S[M*4]=d[M*4],S[M*4+1]=d[M*4+1],S[M*4+2]=d[M*4+2],b[M*4]=E[M*4+3],b[M*4+1]=p[M];v.setAttribute("position",new Be(x,3,!0)),v.setAttribute("nor",new Be(S,4,!0)),v.setAttribute("ak",new Be(b,4,!1)),v.setIndex(new Be(_,1)),v.userData.s=u,r[t[m]]=v}),r}var Wl=i=>{let t=r=>r-Math.floor(r),e=t(i[0]*.1031),n=t(i[1]*.1031),s=e,a=e*(n+33.33)+n*(s+33.33)+s*(e+33.33);return e+=a,n+=a,s+=a,t((e+n)*s)},ql=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=o=>o*o*(3-2*o),a=s(i-e),r=s(t-n);return(Wl([e,n])*(1-a)+Wl([e+1,n])*a)*(1-r)+(Wl([e,n+1])*(1-a)+Wl([e+1,n+1])*a)*r},Aa=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Ra=(i,t)=>{let e=Math.hypot(Math.max(0,Math.abs(i)-4.5)/5.4,Math.max(0,t-4)/6.4);return e+(ql(i*.33+5,t*.33+5)-.5)*.34*Aa(0,.35,e)},Ms=(i,t)=>{let e=Ra(i,t),n=Math.max(0,t-4);return Aa(0,.42,n/6.4)*(.16+.62*ql(i*.42+3,t*.42+3)+.12*ql(i*1.3,t*1.3))*(1-Aa(.45,.92,e))+(ql(i*.7,t*.7)-.5)*.1*Aa(0,.3,e)-2.3*Aa(.46,1.3,e)};var Ui=i=>({value:i}),Td=`uniform sampler2D fI; uniform vec4 inT; const float AL=.055;
float dep(float s){ return .36+tide+.04+AL*min(s,90.); }
/* what the wave looks like s metres before the field: height, slope towards the land */
vec2 swell(float x,float s,float lag){ float D0=dep(0.), dp=dep(s), T=(2./(AL*3.132))*(sqrt(dp)-sqrt(D0)), u=(x+4.5)/9.; float a=smoothstep(16.6,12.,T); vec2 q=vec2(clamp(u,.01,.99),(inT.x+T-lag)*inT.y); float h=texture2D(fI,q).r, g=texture2D(fI,q+vec2(0.,.12*inT.y)).r, k=pow(D0/dp,.25)*a; return vec2(h,-(g-h)/.12/(3.132*sqrt(dp)))*k; }
/* how the ground goes on outside: low dunes, then down into the sea; r: 0 at the field, 1 where the water begins */
uniform sampler2D fG; vec4 island(vec2 p){ return textureLod(fG,(p-vec2(-16.,-8.))/vec2(32.,28.),0.); }
/* how much of the field's own water still counts here */
float own(vec2 p){ return 1.-smoothstep(0.,1.,max(max(0.,abs(p.x)-4.5)/mix(5.,.8,smoothstep(-1.8,.8,p.y)),max(0.,p.y-4.)/.8)); }`;function E1(){let e=new Uint16Array(229376),n=zs.toHalfFloat,s=.06;for(let r=0,o=0;r<224;r++)for(let l=0;l<256;l++){let c=-16+(l+.5)/256*32,h=-8+(r+.5)/224*28,f=Ms(c,h);e[o++]=n(f),e[o++]=n((Ms(c+s,h)-Ms(c-s,h))/(2*s)),e[o++]=n((Ms(c,h+s)-Ms(c,h-s))/(2*s)),e[o++]=n(Ra(c,h))}let a=new Wn(e,256,224,Ge,dn);return a.magFilter=a.minFilter=we,a.needsUpdate=!0,a}function Ad(i,t){Rt.fG.value=E1();let e=[],n=[],s=[60,40,28,21,17,14.5];for(let u=13;u>4.6;u-=.42)s.push(u);for(let u of s)e.push(-u);for(let u=0;u<=144;u++)e.push(-4.5+u*.0625);for(let u of s.reverse())e.push(u);for(let u of[4e3,1800,800,420,240,150,105,84,70,60,52,46,41,37,33.6,30.6])n.push(-u);for(let u=28;u>14;u-=.75)n.push(-u);for(let u=14;u>8.05;u-=.3)n.push(-u);for(let u=0;u<=192;u++)n.push(-8+u*.0625);for(let u=4.28;u<14.5;u+=.34)n.push(u);for(let u of[15.5,17,19,22,26,32,40,52,70,95,140,220,400,800,1800,4e3])n.push(u);let a=e.length,r=n.length,o=new Float32Array(a*r*3),l=new Uint32Array((a-1)*(r-1)*6);for(let u=0,m=0;u<r;u++)for(let v=0;v<a;v++)o[m++]=Math.abs(n[u])>60?e[v]*(1+(Math.abs(n[u])-60)/40):e[v],o[m++]=n[u],o[m++]=0;for(let u=0,m=0;u<r-1;u++)for(let v=0;v<a-1;v++){let x=u*a+v,d=x+1,p=x+a,_=p+1;v+u&1?(l[m++]=x,l[m++]=p,l[m++]=d,l[m++]=d,l[m++]=p,l[m++]=_):(l[m++]=x,l[m++]=p,l[m++]=_,l[m++]=x,l[m++]=_,l[m++]=d)}let c=new Ve;c.setAttribute("position",new Be(o,3)),c.setIndex(new Be(l,1));let h=new ve({uniforms:{...Rt,tn:Ui(t.sandn),tc:Ui(t.sandc),rub:Ui(t.rub),lace:Ui(t.foam),rip:Ui(t.rip),noi:Ui(t.noi),gui:Ui(0),br:Ui(new ie(0,0,.22,0)),brc:Ui(new G(1,1,1))},defines:{FINE:1},vertexShader:`${Me} uniform sampler2D fF,fW; ${Td} varying vec3 P; varying float sf; void main(){ vec2 p=position.xy, q=fuv(p); vec4 A=textureLod(fF,q,0.), B=textureLod(fW,q,0.); float s=-8.-p.y, w=smoothstep(-.006,.006,B.x), y; y=mix(A.a,A.r+B.x+B.w*.020*(vn(p*17.+time*3.)-.2),w); float o=own(p); if(o<1.&&s<0.){ float g=A.a+island(p).r, e=tide+.012*sin(p.x*1.1+time*.8)+.010*sin(p.y*.9-time*.6); y=mix(max(g,e),y,o); } sf=y; if(s>0.){ float e=tide+swell(p.x,s,0.).x+(vn(p*.35+vec2(0.,time*.5))-.5)*.05*smoothstep(0.,6.,s); y=mix(e,y,smoothstep(1.1,0.,s)); } P=vec3(p.x,y,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Me} ${ys} ${Td} uniform sampler2D fW,fA,fB,tn,tc,rub,lace,rip,noi; uniform float gui; uniform vec4 br,gul[2]; uniform vec3 brc; float wing(vec2 p,vec4 g){ if(g.w<=0.) return 0.; vec2 q=p-g.xy, d=normalize(vec2(1.,g.z)); q=vec2(dot(q,d),dot(q,vec2(-d.y,d.x))); float w=smoothstep(.72,.30,abs(q.y))*smoothstep(.13,.03,abs(q.x+abs(q.y)*.12)-.02), b=smoothstep(.30,.10,abs(q.x))*smoothstep(.10,.03,abs(q.y)); return max(w,b); } varying vec3 P; varying float sf;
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
			gl_FragColor=vec4(airy(c,P),1.); }`}),f=new ae(c,h);return f.frustumCulled=!1,i.add(f),{me:f,mat:h}}function Rd(i){let t=new ae(new Ye(2,2),new ve({uniforms:{...Rt,inv:Ui(new de)},depthWrite:!1,toneMapped:!1,vertexShader:"uniform mat4 inv; varying vec3 d; void main(){ vec4 a=inv*vec4(position.xy,1.,1.); d=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`${Me} varying vec3 d; float fb(vec2 p){ float a=0., k=.5; for(int i=0;i<5;i++){ a+=k*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; k*=.5; } return a; }
		void main(){ vec3 v=normalize(d); float y=v.y; vec3 c=clear(vec3(v.x,max(y,0.),v.z)); vec2 q=v.xz/(max(y,0.)+.13); float w=fb(q*vec2(.5,.9)+vec2(time*.004,0.)), a=fb(q*vec2(.8,1.9)+w*1.4+vec2(time*.006,2.)); float cl=smoothstep(.46,.80,a)*smoothstep(.0,.10,y); float s=max(dot(v,sunDir),0.); vec3 lit=sunC*(.21+.22*pow(s,6.)+.16*pow(s,40.))+skyC*.80+horC*.32; float dk=smoothstep(.5,.95,a); c=mix(c,lit*(1.-.38*dk),cl*.80); float cu=smoothstep(.50,.62,fb(vec2(atan(v.x,-v.z)*7.,y*26.)+vec2(time*.004,0.))-.9*abs(y-.055)*7.)*step(0.,y); c=mix(c,(sunC*(.24+.35*pow(s,5.))+skyC*.85+horC*.35)*.98,cu*.80);
			if(y<.17){ float an=atan(v.x,v.z); vec3 hz=clear(normalize(vec3(v.x,.03,v.z))), li=sunC*.055+skyC*.62; float n1=fb(vec2(an*2.1+1.7,4.2)), n2=fb(vec2(an*11.+3.,1.)), h1=.105*smoothstep(.40,.86,n1)*(.72+.5*n2)+.004; c=mix(c,mix(hz,vec3(.62,.50,.52)*li,.40+.22*smoothstep(0.,h1,y)*(1.-n2*.7)),smoothstep(h1+.0016,h1-.0016,y)*step(.42,n1)); float n3=fb(vec2(an*3.7+9.3,7.7)), h2=.052*smoothstep(.50,.80,n3)*(.6+.8*fb(vec2(an*21.,5.))); vec3 gc=mix(vec3(.60,.46,.40),vec3(.20,.27,.15),smoothstep(.35,.7,fb(vec2(an*34.,y*160.))+y*9.-.1)); c=mix(c,mix(hz,gc*li*1.15,.62),smoothstep(h2+.0012,h2-.0012,y)*step(.52,n3)); }
			float dd=dot(v,sunDir); float mo=night*step(.001,sunC.b); c+=sunC*(smoothstep(.99955,.99985,dd)*mix(30.,7.,mo)*(1.-mo*.35*vn(v.xy*260.))+pow(max(dd,0.),1400.)*mix(2.2,.8,mo)+pow(max(dd,0.),120.)*mix(.10,.05,mo))*smoothstep(-.004,.006,y);
			if(star>0.){ vec3 g=v*150., i=floor(g), p=fract(g)-.5; float t=h12(i.xy+i.z*17.3); vec3 of=vec3(h12(i.yz+t),h12(i.zx+t*3.),h12(i.xy+t*5.))-.5; c+=star*vec3(.85,.92,1.1)*smoothstep(.20,.0,length(p-of*.6))*smoothstep(.968,1.,t)*(1.+3.*fract(t*91.))*smoothstep(.04,.35,y)*(.8+.2*sin(time*3.+t*90.))*(1.-cl); }
			gl_FragColor=vec4(c,1.); }`}));return t.frustumCulled=!1,t.renderOrder=5,i.add(t),t}var Cd=[[.8,.76,.68],[.4,.41,.42],[.3,.36,.41],[.45,.31,.21],[.74,.5,.41],[.2,.2,.22],[.66,.6,.5]],Pd={x:0,y:0,z:0,w:1},Xl=i=>i-Math.floor(i),ze=i=>({value:i}),Yl=(i=0,t=0,e=0)=>new G(i,t,e),Ca=`${ys} uniform sampler2D fW,fA,tc,rub,noi; const float skip=.075; vec3 skyr(vec3 r){ vec3 c=clear(vec3(r.x,abs(r.y)*.9+.02,r.z)); return mix(vec3(.40,.31,.22)*(sunC*.12+skyC*.8),c,smoothstep(-.12,.10,r.y)); }
vec3 lit(vec3 P,vec3 a,vec3 n,float ao,float gl,float ro,float so){ vec3 v=normalize(P-eye); vec4 A=texture2D(fF,fuv(P.xz)); float nl=dot(n,sunDir); vec3 sd=sunDir/max(length(sunDir.xz),.02); float sh=sunny(P+n*(.006+so)+sd*skip,so); float lo=clamp((P.y-A.a)*3.2+.32,.3,1.); vec3 c=a*(lamps(P.xz)*exp(-max(0.,P.y-A.a)*1.0)*(.55+.30*n.y)*ao*1.4+sunC*sh*max(nl,0.)+(skyC*(.58+.42*n.y)+gndC*(.60-.50*n.y)*(1.-.35*sh*0.))*ao*lo); if(gl>.001){ vec3 h=normalize(sunDir-v); float F=.04+.96*pow(1.-max(dot(n,-v),0.),5.); c=c*(1.-F*gl)+skyr(reflect(v,n))*F*gl*ao+sunC*sh*step(0.,nl)*pow(max(dot(n,h),0.),ro)*(ro+8.)*.040*(.04+.96*pow(1.-max(dot(h,-v),0.),5.))*gl*6.; } return c; }
/* sand on all sides of a thing */
int side(vec3 n){ vec3 a=abs(n); return a.y>max(a.x,a.z)*1.15?1:a.x>a.z?0:2; } vec2 flat2(vec3 p,int s){ return s==1?p.xz:s==0?p.zy:p.xy; }
vec3 grain(vec3 p,vec3 n){ return texture2D(tc,flat2(p,side(n))/2.1).rgb; }
vec3 bump(vec3 p,vec3 n,float s,float k){ int i=side(n); vec2 a=(texture2D(rub,flat2(p,i)*s).xy-.5)*k; return normalize(n-(i==1?vec3(a.x,0.,a.y):i==0?vec3(0.,a.y,a.x):vec3(a.x,a.y,0.))); }`,Bh=`${Me} attribute vec3 position; attribute vec4 nor,ak; uniform float sc;`,Xs=i=>new xr({glslVersion:ga,toneMapped:!1,...i,vertexShader:`#define attribute in
#define varying out
#define texture2D texture
#define textureLod textureLod
uniform mat4 viewMatrix,projectionMatrix;
`+i.vertexShader,fragmentShader:`#define varying in
#define texture2D texture
`+i.fragmentShader.replace("precision highp float; precision highp sampler2D;","precision highp float; precision highp sampler2D; layout(location=0) out highp vec4 oCol;").replaceAll("gl_FragColor","oCol")});function zd(i,t,e,n){let s={keep:[6,.26,.44,.12,.075,.4],tower:[5,.3,.42,.1,.058,.25],wall:[0,0,0,0,0,0],gate:[0,0,0,0,0,0]},a="uniform vec4 pos,st,sz; vec3 shape(vec3 q,inout vec3 nn,out float e0){ float e=1.-st.x, c=e<.002?0.:vn(q.xz*4.3+st.w)*.62+vn(q.xz*12.+st.w)*.38; e0=e; if(e<.002){ q.y-=st.z; return q; } float k=clamp(e*(.30+1.30*c)-.02*0.,0.,.94), y=max(q.y,0.); q.y=q.y<0.?q.y:y*(1.-k); float mo=smoothstep(.42,.93,e), rr=sz.z>0.?length(q.xz)/sz.z:abs(q.z)/.16; q.y=mix(q.y,min(y,sz.y*(sz.z>0.?.20:.26)*max(0.,1.15-rr*rr*.8)*(.75+.5*c)),q.y<0.?0.:mo); nn=normalize(mix(nn,normalize(vec3(q.x*2.2,.9,q.z*2.2)),mo*.8)); y=max(q.y,0.); float lo=smoothstep(.30,.0,y/sz.y); q.xz+=nn.xz*(e*.11*lo-.055*e*smoothstep(.1,.5,y/sz.y)*(.3+1.4*vn(vec2(atan(q.z,q.x)*3.+st.w,y*9.)))); q.y-=st.z; return q; } vec3 world(vec3 q){ float c=cos(pos.w), s=sin(pos.w); return vec3(q.x*c+q.z*s,q.y,-q.x*s+q.z*c)+pos.xyz; }",r=Nh.map((f,u)=>{let m=n[f.k],v=f.k==="wall"&&f.z1!==void 0?f.x<0?-Math.PI/2:Math.PI/2:f.k==="gate"?Math.PI:f.k==="wall"?0:f.k==="tower"?u*1.3:.35,x=f.z1!==void 0?(f.z2-f.z1)/1.2:1,d={...Rt,sc:ze(m.userData.s),pos:ze(new ie(ee+f.x,0,Nt+f.z,v)),st:ze(new ie(1,-9,0,u*3.7)),sz:ze(new ie(x,f.H,f.r??0,0)),win:ze(new ie(...s[f.k].slice(0,4))),wi2:ze(new Bt(...s[f.k].slice(4))),tc:ze(e.sandc),rub:ze(e.rub),noi:ze(e.noi)},p=new ae(m,Xs({uniforms:d,vertexShader:`${Bh} ${a} varying vec3 Q,P,N; varying vec2 E; void main(){ float e; vec3 a=position*sc; a.x*=sz.x; Q=a; vec3 nn=nor.xyz; vec3 q=shape(a,nn,e); float c=cos(pos.w), s=sin(pos.w); N=vec3(nn.x*c+nn.z*s,nn.y,-nn.x*s+nn.z*c); P=world(q); E=vec2(ak.x/255.,e); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Me} ${Ca} uniform vec4 pos,st,sz,win; uniform vec2 wi2; varying vec3 Q,P,N; varying vec2 E; void main(){ vec3 n=normalize(N); float e=E.y; vec4 M=texture2D(noi,vec2(P.x+P.z*.83,P.y)*.52+st.w*.13); float nz=M.r, er=clamp(e*1.5*(.4+1.2*nz),0.,1.); n=bump(P,n,1.7,.30+1.5*er); n=bump(P+.37,n,6.3,.22+.35*er); vec3 a=grain(P,n); a*=.93+.10*texture2D(noi,vec2((Q.x+Q.z)*.06,P.y*7.2)).g+.12*(M.b-.5); float dry=smoothstep(.35,.95,E.x)*(.55+.45*smoothstep(0.,.5,Q.y/sz.y)); a=mix(pow(a,vec3(1.16))*vec3(.87,.765,.65),a*vec3(1.01,.925,.82),dry);
				float wl=st.y+.055*(M.a-.35), wt=smoothstep(wl+.025,wl-.02,P.y); wt=max(wt,smoothstep(.10,.0,Q.y)*.55); a=mix(a,pow(a,vec3(1.30))*vec3(.62,.58,.545),wt); float ao=E.x*mix(1.,.75,er); vec3 c=lit(P,a,n,ao,wt*.55*smoothstep(-9.,-1.,st.y),38.,.006);
				if(warm>0.&&win.x>0.){ float s=6.28319/win.x, an=atan(Q.z,Q.x)+win.y, r=length(Q.xz); an=mod(an+s*.5,s)-s*.5; float x=r*sin(an), y=Q.y-win.z; float d=y>0.?length(vec2(x,y))-wi2.x*.5:max(abs(x)-wi2.x*.5,-y-win.w); float fl=.86+.14*sin(time*7.+st.w*3.+floor((an+3.)/s))*sin(time*11.3+st.w); c+=vec3(3.4,1.45,.36)*warm*st.x*fl*(smoothstep(.004,-.006,d)*2.2+.10*exp(-max(d,0.)*22.))*step(r,wi2.y); }
				gl_FragColor=vec4(airy(c,P),1.); }`}));p.frustumCulled=!1,p.renderOrder=-2,i.add(p);let _=new ae(m,Xs({uniforms:d,...t.max,vertexShader:`${Bh} ${a} ${Oh.VS} void main(){ float e; vec3 nn=nor.xyz, a=position*sc; a.x*=sz.x; gl_Position=onto(world(shape(a,nn,e))); }`,fragmentShader:"precision highp float; precision highp sampler2D; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"}));return _.frustumCulled=!1,t.tops.add(_),{m:p,t:_,u:d,sink:0}}),o=new Ye(1,1,14,5);o.translate(.5,0,0);let l=new ae(o,Xs({uniforms:{...Rt,at:ze(Yl()),tc:ze(e.sandc),rub:ze(e.rub),noi:ze(e.noi)},side:ln,vertexShader:`${Me} attribute vec3 position; uniform vec3 at; varying vec3 P,N; varying vec2 k; void main(){ float x=position.x, w=time*5.2-x*7.5; vec3 q=vec3(x*.46,position.y*.24*(1.-x*.86)-.05*x*x,.055*x*sin(w)+.02*x*sin(w*1.7+1.)); vec3 d=normalize(vec3(.86,0.,.42)); P=at+d*q.x+vec3(0.,q.y,0.)+vec3(-d.z,0.,d.x)*q.z; float g=.055*x*cos(w)*-7.5*2.1; N=normalize(vec3(-d.z,0.,d.x)-d*g*.8+vec3(0.,.12,0.)); k=vec2(x,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Me} ${Ca} varying vec3 P,N; varying vec2 k; void main(){ vec3 n=normalize(N), v=normalize(P-eye); if(dot(n,v)>0.) n=-n; vec3 a=vec3(.74,.035,.030); a=mix(a,vec3(.86,.80,.70),smoothstep(.05,.035,abs(k.y/(1.-k.x*.86)*.9)-.02)*0.); a*=.9+.2*vn(k*vec2(90.,60.)); float th=max(dot(-n,sunDir),0.); vec3 c=lit(P,a,n,1.,.12,24.,.02)+a*sunC*th*.42; gl_FragColor=vec4(airy(c,P),1.); }`}));l.frustumCulled=!1,i.add(l);let c=new na(.0085,.011,.62,7),h=new ae(c,Xs({uniforms:{...Rt,at:ze(Yl()),tc:ze(e.sandc),rub:ze(e.rub),noi:ze(e.noi)},vertexShader:`${Me} attribute vec3 position,normal; uniform vec3 at; varying vec3 P,N; void main(){ P=at+position; N=normal; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Me} ${Ca} varying vec3 P,N; void main(){ vec3 c=lit(P,vec3(.50,.36,.21)*(.8+.4*vn(vec2(P.y*70.,P.x*200.))),normalize(N),1.,.2,20.,.02); gl_FragColor=vec4(airy(c,P),1.); }`}));return h.frustumCulled=!1,i.add(h),{P:r,pose(f,u){let m=!1;f.parts.forEach((d,p)=>{let _=r[p],S=_.u.st.value;_.hp=_.hp===void 0||u===0&&!_.on?d.hp:_.hp+(d.hp-_.hp)*Math.min(1,u*5);let b=d.hp<=0;_.sink=b?Math.min(2,_.sink+u*1.4):0;let E=Math.max(b?0:.03,_.hp);(Math.abs(E-S.x)>.0015||_.u.pos.value.y!==d.base-.015||_.sink!==S.z)&&(m=!0,S.x=E),S.y=d.wet,S.z=_.sink,_.u.pos.value.y=d.base-.015,_.m.visible=_.t.visible=_.sink<1.4,_.on=!0}),m&&(t.old=!0);let v=r[0],x=f.parts[0].base+1.45*(1-(1-v.u.st.value.x)*.75)-v.sink;l.material.uniforms.at.value.set(ee+0,x+.42,Nt+.02),h.material.uniforms.at.value.set(ee,x+.24,Nt+.02),l.visible=h.visible=v.sink<1.2},fresh(){for(let f of r)f.hp=void 0,f.on=!1,f.sink=0;t.old=!0}}}function Bn(i,t,e,n,{bend:s="",look:a,tex:r,shadow:o=!0,more:l={},wet:c=!1,two:h=!1,head:f=""}){let u=new _n;u.index=e.index;for(let S of["position","nor","ak"])u.setAttribute(S,e.attributes[S]);let m={};for(let[S,b]of[["a",4],["r",4],["c",4]])m[S]=new on(new Float32Array(n*b),b).setUsage(ri),u.setAttribute(S,m[S]);u.instanceCount=0;let v={...Rt,sc:ze(e.userData.s),tc:ze(r.sandc),rub:ze(r.rub),noi:ze(r.noi),...l},x=`${Bh} ${f} attribute vec4 a,r,c; vec3 turn(vec3 v){ return v+2.*cross(r.xyz,cross(r.xyz,v)+r.w*v); } vec3 form(vec3 q,float k,inout vec3 n){ ${s} return turn(q*abs(a.w))+a.xyz; }`,d=[],p=new ae(u,Xs({uniforms:v,vertexShader:`${x} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec3 n=nor.xyz; Q=position*sc; M=n; P=form(Q,ak.y,n); N=turn(n); C=c; E=vec2(ak.x/255.,ak.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Me} ${Ca} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec3 n=normalize(N), a=C.rgb, em=vec3(0.); float ao=E.x, gl=.1, ro=30., so=.006; ${h?"if(dot(n,P-eye)>0.) n=-n;":""} ${a} gl_FragColor=vec4(airy(lit(P,a,n,ao,gl,ro,so)+em,P),1.); }`,side:h?ln:Ii}));if(p.frustumCulled=!1,p.renderOrder=-1,i.add(p),c){let S=new ae(u,Xs({uniforms:v,vertexShader:p.material.vertexShader.replace(/^[^]*?uniform mat4 viewMatrix,projectionMatrix;\n/,""),transparent:!0,depthWrite:!1,depthFunc:hr,blending:cn,blendSrc:oa,blendDst:ni,blendSrcAlpha:Xn,blendDstAlpha:Ue,fragmentShader:`${Me} ${Ca} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec4 B=texture2D(fW,fuv(P.xz)); float e=texture2D(fF,fuv(P.xz)).r+B.x; if(B.x<.012||P.y>e) discard; vec3 r=eye-P; for(int i=1;i<4;i++){ vec3 q=P+r*(float(i)*.045); if(texture2D(fF,fuv(q.xz)).r>q.y+.02) discard; } vec3 n=normalize(N), a=C.rgb, em=vec3(0.); float ao=E.x, gl=.1, ro=30., so=.006; ${a} float t=(e-P.y)*(1.+length(r)/max(r.y,.4)); vec3 c=lit(P,a,n,ao,0.,ro,so)*exp(-vec3(3.2,.7,.4)*t)+em; gl_FragColor=vec4(c,exp(-t*1.5)*.80*(1.-smoothstep(.15,.75,B.w))); }`}));S.frustumCulled=!1,S.renderOrder=2,i.add(S),d[0]=S}if(o){let S=new ae(u,Xs({uniforms:v,...t.max,vertexShader:`${x} ${Oh.VS} void main(){ vec3 n=nor.xyz; gl_Position=onto(form(position*sc,ak.y,n)); if(a.w<0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; precision highp sampler2D; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"}));S.frustumCulled=!1,(t.quick??=new Gn).add(S),d[1]=S}let _=0;return{m:p,begin(){_=0},add(S,b,E,M,g,y,C,R,P=0){if(_>=n)return;let L=_++*4;m.a.array.set([S,b,E,M],L),m.r.array.set([g.x,g.y,g.z,g.w],L),m.c.array.set([y,C,R,P],L)},end(){u.instanceCount=_;let S=_>0;if(p.visible=S,d[0]&&(d[0].visible=S),d[1]&&(d[1].visible=S),S)for(let b in m)m[b].clearUpdateRanges(),m[b].addUpdateRange(0,_*4),m[b].needsUpdate=!0}}}var Od=new Ci,kh=new Pn,T1=new Pn,Id=Yl(0,1,0),Ld=Yl(),fe=(i,t,e,n="YXZ")=>kh.setFromEuler(Od.set(i,t,e,n)),Bd=(i,t,e,n)=>{let s=i.s,a=i.at(t,e),r=(s.b[a+1]-s.b[a-1])/.125,o=(s.b[a+146]-s.b[a-146])/.125;return Ld.set(-r,1,-o).normalize(),kh.setFromUnitVectors(Id,Ld),kh.multiply(T1.setFromAxisAngle(Id,n))},wn=i=>i<=0?0:i>1.6?1:1-Math.exp(-5.2*i)*Math.cos(10.5*i);function kd(i,t,e,n,s,a){let r={...I1(i,t,e,a),stone0:Bn(i,t,n.stone0,16,{tex:e,look:Nd}),stone1:Bn(i,t,n.stone1,16,{tex:e,look:Nd}),fence:Bn(i,t,n.fence,24,{tex:e,look:C1,bend:"if(c.x<1.){ float i=clamp(floor(q.y/.118+.18),0.,4.), f=clamp(c.x*5.5-i,0.,1.); q.y+=(1.-f)*(1.-f)*.75; q.x+=(1.-f)*.14*sin(i*2.); q*=step(.001,f); } if(c.w>0.){ float e=c.w; q.y-=e*.30*(q.y+.2); q.z+=e*(q.y+.2)*.9; }"}),pot:Bn(i,t,s.tower,24,{tex:e,bend:"q=vec3(q.x*1.02,q.y*.52,q.z*1.02); q.y*=clamp(c.w,.02,1.); float w=vn(q.xz*9.+a.xz*7.); q.y-=(1.-c.w)*.16*w*smoothstep(.0,.3,q.y); q.xz*=1.+(1.-c.w)*.22;",look:"a=grain(P,n); n=bump(P,n,1.9,.35+1.2*(1.-C.w)); n=bump(P+.37,n,6.3,.22); a=mix(pow(a,vec3(1.18))*vec3(.82,.765,.70),a,.45*smoothstep(.4,1.,E.x)); a=mix(a,pow(a,vec3(1.3))*.60,smoothstep(.14,.02,Q.y*.52)*.8); gl=.05;"}),scallop:Bn(i,t,n.scallop,40,{tex:e,look:Fd,shadow:!1}),snail:Bn(i,t,n.snail,50,{tex:e,look:Fd,shadow:!1}),star:Bn(i,t,n.star,16,{tex:e,look:"a=mix(vec3(.80,.26,.075),vec3(.88,.50,.22),smoothstep(.45,.9,vn(Q.xz*420.)))*(.85+.2*E.x); n=normalize(n+.35*(vec3(vn(Q.xz*600.),.5,vn(Q.zx*600.))-.5)); gl=.25; ro=26.;",shadow:!1}),ice:Bn(i,t,a.ice,420,{tex:e,shadow:!1,look:"float f=pow(1.-max(dot(n,-normalize(P-eye)),0.),2.); n=normalize(n+.25*(texture2D(noi,Q.xy*9.+C.x).rgb-.5)); a=mix(vec3(.38,.66,.82),vec3(.86,.95,1.),f*.7+.3*texture2D(noi,Q.xy*5.+C.x).r); gl=1.; ro=150.; em=vec3(.10,.24,.34)*(skyC*1.4+sunC*.05)+vec3(.05,.30,.62)*night*.6; em+=vec3(.8,.95,1.)*sunC*.10*step(.93,texture2D(rub,Q.xy*3.+C.x*7.+floor(time*3.)*.13).a);"}),crab:Bn(i,t,n.crab,40,{tex:e,bend:"if(k>1.5){ float i=k-2., sd=i<3.5?-1.:1., j=mod(i,4.), ph=c.w*9.+j*2.2+(sd>0.?1.57:0.); vec3 h=vec3(sd*.05,.044,.018-.020*j); vec3 d=q-h; float o=smoothstep(0.,.05,abs(d.x)); float sw=sin(ph)*.55*o*step(.001,c.w), li=max(0.,cos(ph))*.022*o*step(.001,c.w); float cs=cos(sw*.5), sn=sin(sw*.5); d.xz=vec2(d.x*cs-d.z*sn,d.x*sn+d.z*cs); q=h+d+vec3(0.,li,0.); }",look:"if(E.y>.5&&E.y<1.5){ a=vec3(.012); gl=1.; ro=160.; } else { float s=vn(Q.xz*160.)*.6+vn(Q.xz*60.)*.4; vec3 k0=C.x<.5?vec3(.70,.10,.028):C.x<1.5?vec3(.10,.17,.30):vec3(.36,.022,.045), k1=C.x<.5?vec3(.86,.30,.09):C.x<1.5?vec3(.34,.44,.58):vec3(.78,.16,.10); a=mix(k0,k1,smoothstep(.35,.8,s)); em=vec3(1.,.8,.6)*C.y*.7; a=mix(a,vec3(.93,.72,.50),smoothstep(.2,-.6,M.y)*.75); if(E.y>1.5) a*=vec3(1.02,1.1,1.1); gl=.55; ro=34.; n=normalize(n+.22*(vec3(vn(Q.xz*300.),.5,vn(Q.zx*300.))-.5)); }"}),shovel:Bn(i,t,n.shovel,8,{tex:e,look:Ud}),gull:Bn(i,t,n.gull,8,{tex:e,bend:"float al=max(0.,abs(q.x)-.04), f=sin(c.w)*c.r, h=sin(c.w-1.)*c.r; q.y+=f*.62*al+h*.9*pow(max(0.,al-.22),1.35)+.10*al; q.x*=1.-.12*abs(f); if(k>1.5) n=normalize(n-vec3(sign(q.x)*(f*.6+.1),0.,0.));",look:"a=vec3(.90,.90,.89); if(E.y>.5&&E.y<1.5) a=vec3(.90,.50,.06); else if(E.y>1.5){ a=mix(a,vec3(.50,.54,.59),smoothstep(-.1,.25,M.y)); a=mix(a,vec3(.045),smoothstep(.45,.50,abs(Q.x)+Q.z*.25)); a=mix(a,vec3(.9),smoothstep(.555,.57,abs(Q.x))*step(abs(Q.x),.59)); } a*=.92+.12*vn(Q.xz*vec2(140.,30.)); gl=.03; so=.05;",shadow:!1}),bucket:Bn(i,t,n.bucket,20,{tex:e,look:`if(E.y>.5) a=vec3(.86,.85,.82); ${Ud}`})},o=[],l=b=>{let E=Math.random()<.5?-1:1;o.push({t:b,d:E,z:4.5+4*Math.random(),y:2.3+1.2*Math.random(),v:2.5+.8*Math.random(),b:(Math.random()-.5)*.1,ph:Math.random()*6})},c=5,h=[1,1.24,1.5],f=[[1,.36,.42],[1,.56,.18],[.66,.36,.95]],u=new Set(["palm","grass"]),m=b=>{for(let E in r)u.has(E)||r[E][b]()},v=new Pn,x=R1(i),d=null,p=b=>{let E=5,M=()=>(E=E*16807%2147483647)/2147483647,g=b.s,y=(R,P)=>g.b0[b.at(Math.min(4.4,Math.max(-4.4,R)),Math.min(3.9,P))]+Ms(R,P);r.palm.begin(),r.grass.begin();for(let[R,P,L,D]of[[-4.9,6.9,1.05,.4],[-6.1,6.3,.86,2.2],[5.6,7.6,1.12,3.4],[6.7,6.6,.9,5],[2.2,8.6,.95,1.3],[-1.6,9.2,.8,4.1]])r.palm.add(R,y(R,P)-.06,P,L,fe(0,D,0),1,1,1,0);let C=0;for(let R=0;R<900&&C<88;R++){let P=(M()-.5)*15,L=4.6+6.5*M(),D=y(P,L),F=Ra(P,L);D<.5||F>.85||M()>.25+(D-.5)*1.6||(r.grass.add(P,D-.02,L,.8+.9*M(),fe(0,M()*6.3,0),M(),M(),M(),0),C++)}r.palm.end(),r.grass.end()},_=(b,E,M,g,y)=>(b[E]=b[E]===void 0||g===0&&b[E]===void 0?M:b[E]+(M-b[E])*Math.min(1,g*y),b[E]),S=(b,E,M,g,y)=>{if(b[E]===void 0)return b[E]=M;let C=M-b[E];return C-=Math.PI*2*Math.round(C/(Math.PI*2)),b[E]+=C*Math.min(1,g*y)};return{f:r,plant:p,bird:l,dome:x,pose(b,E,M,g,y){m("begin");let C=b.s,R=b.t,P=w=>(b.n-w)/90,L=(w,Z)=>C.b[b.at(w,Z)],D=146,F=(w,Z)=>{let B=b.at(w,Z),tt=C.b;return tt[B]*.44+.14*(tt[B+1]+tt[B-1]+tt[B+D]+tt[B-D])},U=Rt.night.value,q=.22+.78*Math.max(U,.55*Rt.eve.value),k=w=>{let Z=w.n2?P(w.n2):9,B=h[Math.max(0,w.lv-2)],tt=h[w.lv-1];return B+(tt-B)*wn(Z*1.7)};for(let w of b.blocks){let Z=P(w.n),B=_(w,"_y",F(w.x,w.z),E,9),tt=w.top>.05?Math.min(1,(B-C.b0[b.at(w.x,w.z)])/(w.top*.8)):1,J=w._p=Math.max(w._p??0,1),$=w.id2?wn(Z*1.5+.3):wn(Z*1.5),Q=(1-tt)*.9;r.block.add(w.x,B-.262-.24*(1-$),w.z,.98*(.7+.3*$),fe(.05*Math.sin(w.id*1.9)+Q*Math.sin(w.id),Math.atan2(-w.dz,w.dx),.05*Math.sin(w.id*2.7)+Q*Math.cos(w.id)),_(w,"_f",Math.min(1,w.firm),E,3),Math.max(0,w.firm-1),1,0)}for(let w of b.peb){let Z=P(w.n),B=w.x-ee,tt=w.z-Nt,J=Math.hypot(B,tt)||1,$=B/J,Q=tt/J;for(let ht=0;ht<8;ht++){let zt=w.id*8+ht,yt=Xl(zt*.7549),Ht=Xl(zt*.5698),Zt=Xl(zt*.8191),Vt=ht<7?.065+.205*(ht+yt)/7:-.09-.09*yt,Ft=(Ht-.5)*.19,se=w.x+$*Vt-Q*Ft,Je=w.z+Q*Vt+$*Ft,Qt=Math.min(1,Math.max(0,(Z-ht*.04)/.2));if(Qt<=0)continue;let rn=Cd[(zt*5+w.id)%Cd.length];r.peb.add(se,F(se,Je)-.002+.45*(1-Qt*Qt),Je,(.72+.62*Zt)*Math.min(1,.45+w.hp)*(Qt<1?-1:1),fe(yt*6,Ht*6,Zt*6),rn[0],rn[1],rn[2],zt%13)}}let st=(w,Z)=>w<.32?Z*(1-(w/.32)**2):w<.52?Z*.1*Math.sin((w-.32)/.2*Math.PI):0;for(let w of b.items){let Z=P(w.n),B=k(w),tt=L(w.x,w.z),J=w.id;if(w.k==="stone")r[J%2?"stone1":"stone0"].add(w.x,w.y+.1*B+st(Z,1.1),w.z,(.86+J*37%10*.012)*B*(Z<.3?-1:1),fe(J*1.7,J*2.3,J),1,.9+J*13%7*.03,1,J%97);else if(w.k==="tetra")r.tetra.add(w.x,tt-.03+st(Z,1.3),w.z,B*(Z<.3?-.98:.98),fe(.06*Math.sin(J),J*2.1,.05),1,1,1,J%97);else if(w.k==="fence"){let $=w.gone?P(w.gone):0;if($>2.5)continue;r.fence.add(w.x,w.y+.02-$*.3,w.z,1+.1*(w.lv-1),fe($*.6,-Math.acos(Vs[w.a])*(w.a>8?-1:1),(1-Math.min(1,w.hp))*.1*(J%2?1:-1)),Math.min(1,Z/.9),1,1,w.gone?Math.min(1,$):0)}else if(w.k==="tower"){let $=Math.min(1,Math.max(0,(tt-w.y)/.49));if($>.12&&Z>.36&&r.pot.add(w.x,w.y-.01,w.z,1,fe(0,J*2.1,0),1,1,1,$),Z<1.5){let Q=qs[w.p],ht=Z<.36?st(Z,1.2):Z<.72?-.02*Math.sin((Z-.36)*17):(Z-.72)**2*1.9,zt=Z<1.1?1:1-(Z-1.1)/.4;r.bucket.add(w.x,w.y+.53+ht,w.z,2.45*zt*(Z<.32||Z>.8?-1:1),fe(Math.PI+(Z>.72?(Z-.72)*1.2:0),J,0),Q[0],Q[1],Q[2],0)}}else if(w.k==="coral"){let $=f[J%3],Q=(.3+.75*w.full)*B*wn(Z*1.4);r.coral.add(w.x,tt-.02,w.z,Q,fe(0,J*1.7,0),$[0],$[1],$[2],0),U>.02&&t.light(w.x,w.z,.22,$[0]*.5*U,$[1]*.5*U,$[2]*.5*U)}else if(w.k==="net"){let $=w.gone?P(w.gone):0,Q=Math.min(1,Z/.55);$<2.6&&r.net.add(w.x,tt,w.z,(Qi(w.lv)+(w.n2?(Qi(w.lv-1)-Qi(w.lv))*Math.exp(-6*P(w.n2)):0))*(.5+.5*Q)*1.06,Pd,w.gone?Math.max(0,.35-$*.3):Math.min(1,.35+w.hp),w.gone?$*.25:(1-Q)*(1-Q),0,J%11)}else if(w.k==="reed"){let $=Math.round(1+4.4*w.full+1.5*w.lv),Q=wn(Z*1.4)*(.55+.45*w.full)*(.92+.1*w.lv);for(let ht=0;ht<$;ht++){let zt=ht*2.4+J,yt=ht?.06+.045*ht*(.6+.4*w.full):0,Ht=w.x+Math.sin(zt)*yt,Zt=w.z+Math.cos(zt)*yt;r.reed.add(Ht,F(Ht,Zt)-.02,Zt,Q*(1-.05*ht),fe(0,zt*3,0),Xl(ht*.618+J*.3),1,1,0)}}else if(w.k==="sponge"){let $=.055+.045*w.lv,Q=P(w.drink??-999)<.2?1:0;r.sponge.add(w.x,tt-.02,w.z,.92*B*wn(Z*1.4)*(1+.025*Q*Math.sin(g*17)),fe(0,J*1.3,.03*Q*Math.sin(g*11)),1,1,1,_(w,"_f",w.full/$,E,5))}else if(w.k==="duck"){let $=w.y>tt+.03?1:0;r.duck.add(w.x,w.y-.02+.012*$*Math.sin(g*3+J),w.z,(.94+.1*w.lv)*wn(Z*1.3),fe($*.1*Math.sin(g*2.3+J),Math.PI+.35*Math.sin(J*2.1)+$*.2*Math.sin(g*.8),$*.1*Math.sin(g*2.9+J)),1,1,1,0)}else if(w.k==="penguin"){let $=w.st===1?1:0,Q=_(w,"_u",$,E,12);if(r.penguin.add(w.x,tt-.005+Math.abs(Math.sin(g*3.1+J))*.012*(1-Q),w.z,.98*B*wn(Z*1.3),fe(0,Math.PI+.5*Math.sin(g*.45+J),.055*Math.sin(g*3.1+J)*(1-Q)),Q,1,1,Q*(.6+.4*Math.sin(g*34))+.06+.05*Math.sin(g*1.7)),w.ice){let ht=w.st===2?Math.max(0,Math.min(1,(3.6+1.2*w.lv-w.cd)*5)):0,zt=Math.min(1,w.cd*4),yt=w.ice,Ht=Math.max(1,Math.round(yt.length/130));for(let Zt=0;Zt<yt.length;Zt+=Ht){let[Vt,Ft]=yt[Zt],se=-4.5+(Vt%146-.5)*.0625,Je=-8+(Math.floor(Vt/146)-.5)*.0625,Qt=Zt*7919%97/97;r.ice.add(se+(Qt-.5)*.05,Ft-.15+.07*Qt,Je,(.85+.75*Qt)*ht*(.4+.6*zt)*(Ht>1?1.15:.9),fe((Qt-.5)*.7,Qt*40,(Zt*31%89/89-.5)*.7),Qt,1,1,1-zt)}t.light(w.x,w.z,.5,.08,.22+.2*U,.4+.5*U)}}else if(w.k==="whale"){let $=b.at(w.x,w.z),Q=_(w,"_y",C.b[$]+C.h[$],E,5),ht=w.st===1?1:w.st===2?w.cd/2.6:0,zt=_(w,"_u",ht,E,4),yt=(.94+.12*w.lv)*(1+.16*zt);r.whale.add(w.x+.05*Math.sin(g*.5+J),Q-.015+.02*Math.sin(g*1.5+J)-.05*(w.st===1?1:0),w.z,yt*wn(Z*1.1),fe(.1*Math.sin(g*1.2+J)+(w.st===1?.22:0),Math.PI+.45*Math.sin(g*.23+J),.06*Math.sin(g*.9)),1,1,1,g+J)}else if(w.k==="turtle"){let $=w.st===1||w.st===2;w._w=(w._w??0)+E*($?w.st===2?11:7.5:.8),r.turtle.add(w.x,_(w,"_y",F(w.x,w.z),E,9)+(w.st===2?.012*Math.abs(Math.sin(w._w)):0),w.z,.92*B*wn(Z*1.3),Dd(b,w.x,w.z,S(w,"_a",Math.atan2(w.c1??0,w.c2??-1),E,4)),1,1,1,w._w)}else if(w.k==="squid"){let $=J*1.3,Q=(w.tx??w.x)-w.x,ht=(w.tz??w.z)-w.z,zt=_(w,"_e",w.st===1?1:0,E,9);r.squid.add(w.x,tt-.01,w.z,.96*B*wn(Z*1.3),fe(0,$,0),(Q*Math.cos($)-ht*Math.sin($))/B,(Q*Math.sin($)+ht*Math.cos($))/B,zt,0)}else if(w.k==="pit"){let $=w.st===1?1:w.st===2?Math.min(1,w.cd):0;r.pit.add(w.x,tt+.004,w.z,(.92+.1*w.lv)*wn(Z*1.5),Dd(b,w.x,w.z,J),J*7%10/10,1,1,_(w,"_o",$,E,16))}else if(w.k==="clam"){let $=P(w.n1??-999),Q=w.n1?Math.atan2(w.tx-w.x,w.tz-w.z):Math.PI;r.clam.add(w.x,tt-.03,w.z,.98*B*wn(Z*1.3)*(1+.1*Math.exp(-$*9)*Math.sin($*30)),fe(-.1,S(w,"_a",Q,E,9),0),1,1,1,.05*Math.sin(g*1.7+J)+($<.6?-.34*Math.exp(-$*7):0)),U>.02&&t.light(w.x,w.z,.24,.05*U,.3*U,.75*U)}else if(w.k==="pearl"){let $=Math.exp(-2.2*P(w.n1??-999));r.pearl.add(w.x,tt-.02,w.z,.96*B*wn(Z*1.3),fe(-.08,Math.PI+.4*Math.sin(J),0),1,1,1,$),t.light(w.x,w.z,.26,.9*(.12+.6*U+$),.7*(.12+.6*U+$),.62*(.12+.6*U+$))}else if(w.k==="lamp"){let $=q*(.93+.07*Math.sin(g*9+J)*Math.sin(g*5.3+J*2))*Math.min(1,Math.max(0,Z*2-.8)),Q=J*2.4,ht=B*1;r.lamp.add(w.x,tt-.03,w.z,ht*wn(Z*1.4),fe(.03*Math.sin(J),Q,.03*Math.cos(J)),1,1,1,$),t.light(w.x-.12*ht*Math.cos(Q),w.z+.12*ht*Math.sin(Q),.42*ht,2.9*$,1.42*$,.42*$)}else if(w.k==="gull"){let $=g*.62+J*2.1,Q=ee+2.1*Math.cos($),ht=Nt-.2+1.7*Math.sin($),zt=2.45+.18*Math.sin(g*.9+J),yt=Q,Ht=zt,Zt=ht,Vt=2.6;if(w.st===1){let pe=b.crabs.find(Un=>Un.id===w.c),We=Math.min(1,w.t/1);pe&&(yt=pe.x,Zt=pe.z,Ht=L(pe.x,pe.z)+.28+(1-We)*1.6,Vt=3+6*We)}else if(w.st===2){let pe=Math.min(1,w.t/1.7);yt=w.tx*(1+.5*pe),Zt=w.tz-pe*6.5,Ht=.5+2.4*pe,Vt=6}w._p??=[Q,zt+3,ht];let Ft=w._p,se=Ft[0],Je=Ft[2],Qt=Math.min(1,E*Vt);if(Ft[0]+=(yt-Ft[0])*Qt,Ft[1]+=(Ht-Ft[1])*Qt,Ft[2]+=(Zt-Ft[2])*Qt,E>0){let pe=(Ft[0]-se)/E,We=(Ft[2]-Je)/E;pe*pe+We*We>.02&&S(w,"_a",Math.atan2(pe,We),E,6)}let rn=w.st?1:Math.sin(g*.7+J)>0?.9:.12;w._w=(w._w??0)+E*(6+6*rn),r.gull.add(Ft[0],Ft[1],Ft[2],1.05,fe(w.st===1?.5:-.05,w._a??0,.25),rn,1,1,w._w)}}if(y){let w=Math.max(L(y.x,y.z),C.b[b.at(y.x,y.z)]+C.h[b.at(y.x,y.z)])+.14+.02*Math.sin(g*5),Z=y.x,B=y.z,tt=y.k;if(tt==="stone")r.stone0.add(Z,w+.1,B,.9,fe(1,2,0),1,1,1,1);else if(tt==="fence")r.fence.add(Z,w,B,1,fe(0,-Math.acos(Vs[y.a])*(y.a>8?-1:1),0),1,1,1,0);else if(tt==="tower")r.pot.add(Z,w-.02,B,1,fe(0,1,0),1,1,1,1);else if(tt==="net")r.net.add(Z,L(Z,B),B,Qi(1)*1.06,Pd,1,.1,0,1);else if(tt==="reed")for(let J=0;J<3;J++)r.reed.add(Z+Math.sin(J*2.1)*.07,w-.12,B+Math.cos(J*2.1)*.07,.75,fe(0,J*2,0),J*.3,1,1,0);else tt==="squid"?r.squid.add(Z,w,B,.96,fe(0,0,0),0,0,0,0):tt==="coral"?r.coral.add(Z,w,B,.6,fe(0,1,0),1,.4,.42,0):tt==="lamp"?r.lamp.add(Z,w,B,1,fe(0,1,0),1,1,1,q):r[tt]&&r[tt].add(Z,w,B,.96,fe(0,Math.PI,0),0,1,1,tt==="whale"?g:0)}for(let w of b.shells){let Z=L(w.x,w.z),B=w.v>2?"star":w.v>1?"snail":"scallop",tt=Math.min(1,(R-w.t)*2),J=w.a*6.283,$=w.a*7%1;r[B].add(w.x,Z+.012,w.z,(B==="star"?2.3:2.5)*(.92+.18*$)*tt*(1+.05*Math.sin(g*3+w.id)),Bd(b,w.x,w.z,J),$,w.a*13%1,w.a*29%1,0)}for(let w of b.crabs){let Z=b.at(w.x,w.z),B=w.st===1,tt=2.9*Hs[w.k].s,J=w.k===2,$=w.x,Q=w.z,ht=_(w,"_y",F($,Q)+Math.min(J?.02:.06,C.h[Z]),E,10),zt=0,yt=0,Ht=1;w.w=(w.w??0)+(B?E*(J?.8:1.1):0),S(w,"_a",Math.atan2(w.d,w.c),E,6);let Zt=0;if(w.st===2&&(Zt=Math.sin(g*(J?13:21))*.1,zt=.2+Zt*.5),w.st===3){let Ft=b.items.find(se=>se.id===w.by);if(Ft?.k==="pit")ht-=Math.min(.24,w.t*1.4)*.8,Ht=1-Math.min(.25,w.t*.5),yt=Math.sin(g*24)*.2;else if(Ft){let se=Ft._e??0;$+=(Ft.x-$)*.35*se,Q+=(Ft.z-Q)*.35*se,ht+=.3*se,yt=Math.sin(g*20)*.3}}else if(w.st===5){let Ft=w.t;zt=Math.min(1,Ft*3.2)*Math.PI,ht+=.9*Ft*(1.1-Ft)*1.4+.1,$+=(w._vx??=(Math.random()-.5)*.9)*Ft,Q-=.9*Ft,Ht=Ft>.75?1-(Ft-.75)/.35:1}else if(w.st===6){let Ft=b.items.find(se=>se.id===w.by);Ft?._p&&($=Ft._p[0],ht=Ft._p[1]-.3,Q=Ft._p[2]),zt=.6,yt=Math.sin(g*22)*.35,Ht=w.t>1.3?Math.max(0,1-(w.t-1.3)/.4):1}let Vt=Math.max(0,1-P(w.hurt)*6);r.crab.add($,ht+.004,Q,tt*Ht*(1+.12*Vt),fe(zt,-w._a+Math.PI/2*0+Zt,yt),w.k,Vt,1,B?w.w+.01:w.st===3||w.st===6?g*3:0),w.k===1&&w.st<7&&r.snail.add($,ht+.13*Ht,Q,6.2*Ht,fe(zt-.5,-w._a+1.6,yt+.2),.3,.6,.9,0)}for(let w of M){let Z=L(w.x,w.z),B=qs[w.id],tt=w.k,J=Z,$=0,Q=0;if(w.t===0){let ht=.5+.5*Math.sin(tt*9);J+=.13+.05*ht,$=.95+.42*ht,Q=.12}else if(w.t===1){let ht=.5+.5*Math.sin(tt*10);J+=-.075+.085*ht,$=.42+.5*ht}else{let ht=Math.abs(Math.sin(tt*9.5));J+=.035+.16*ht,$=1.36-.1*ht}w.act||(J=Z+.1+.02*Math.sin(g*2+w.id),$=.55,Q=.15),_(w,"lift",J,E,26),_(w,"rx",$,E,24),_(w,"rz",Q,E,12),v.setFromEuler(Od.set(w.rx,w.turn,w.rz,"YXZ")),r.shovel.add(w.x,w.lift,w.z,w.act?1.55:-1.55,v,B[0],B[1],B[2],0)}if(b.p.filter(w=>w.on).forEach((w,Z)=>{let B=Z%2?-1:1,tt=B*(2.15+.42*(Z>>1)+.1*Math.sin(w.id*5)),J=2.35+.25*Math.sin(w.id*3+1),$=b.at(tt,J),Q=C.h[$],ht=Math.max(C.b[$],C.b[$]+Q-.05),zt=qs[w.id],yt=Q>.06?1:0;r.bucket.add(tt,ht-.012,J,1.25,fe(yt*.13*Math.sin(g*1.9+Z),w.id*2.2+yt*.2*Math.sin(g*.7),yt*.13*Math.sin(g*2.3+Z*2)),zt[0],zt[1],zt[2],0)}),Rt.warm.value>.01){for(let w of b.parts)if(w.r&&w.hp>.05){let Z=Rt.warm.value*(.5+.5*w.hp)*(.94+.06*Math.sin(g*7+w.i*3));t.light(ee+w.x*1.18,Nt+w.z*1.18-.12,.42,1.9*Z,.85*Z,.22*Z)}}x.pose(b.dome>0?Math.min(1,(9-b.dome)*2.2):0,b.dome,g,E);let rt=Rt.gul.value;rt[0].w=rt[1].w=0;let St=0;g>c&&E>0&&(c=g+14+16*Math.random(),l(g),Math.random()<.4&&(l(g+.7),o.at(-1).d=o.at(-2).d,o.at(-1).z=o.at(-2).z+.9));for(let w=o.length;w--;){let Z=o[w],B=g-Z.t;if(B<0)continue;if(B*Z.v>24){o.splice(w,1);continue}let tt=B*Z.v-12,J=Math.sin(B*.8+Z.ph)>-.15?1:.12,$=Z.z+Z.b*tt*tt*.25+.4*Math.sin(B*.7),Q=(Z.b*tt*.5+.28*Math.cos(B*.7)/Z.v)*Z.d;_(Z,"a",J,E,3),Z.w=(Z.w??0)+E*(5+5*Z.a),r.gull.add(tt*Z.d,Z.y+.12*Math.sin(B*1.1)-.05*Math.sin(Z.w)*Z.a,$,1,fe(-.05,Math.PI/2*Z.d-Math.atan(Q)*Z.d,Math.atan(Q)*.8),Z.a,1,1,Z.w)}for(let w of b.items)if(w.k==="gull"&&w._p&&St<2){let Z=Rt.sunDir.value,B=(w._p[1]-.1)/Math.max(.12,Z.y);rt[St++].set(w._p[0]-Z.x*B,w._p[2]-Z.z*B,Math.tan((w._a??0)+1.57)||0,1)}m("end")}}}var A1=new Pn,Dd=(i,t,e,n)=>A1.copy(Bd(i,t,e,n));function R1(i){let t=new ia(Er,48,28),e={...Rt,k:ze(0),pop_:ze(0)},n=new ae(t,new ve({uniforms:e,transparent:!0,depthWrite:!1,toneMapped:!1,blending:cn,blendSrc:Ue,blendDst:ni,blendSrcAlpha:Xn,blendDstAlpha:Ue,vertexShader:"uniform float k,time; varying vec3 P,N; void main(){ N=normal; vec3 q=position*(k+.012*sin(position.y*5.+time*4.)*k+.010*sin(position.x*6.-time*3.)); P=q+vec3(0.,.12,1.65); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",fragmentShader:`${Me} varying vec3 P,N; void main(){ vec3 v=normalize(P-eye), n=normalize(N); float c=abs(dot(n,v)), F=pow(1.-c,2.6), th=n.y*1.4+vn(n.xz*2.6+time*.25)*.9+vn(n.xy*5.-time*.2)*.35+time*.05; vec3 film=.5+.5*cos(6.2832*(vec3(0.,.33,.67)+th)); vec3 r=reflect(v,n); vec3 sk=clear(vec3(r.x,abs(r.y),r.z)); vec3 h=normalize(sunDir-v); float sp=pow(max(dot(n,h),0.),260.)*9.+pow(max(dot(-n,h),0.),200.)*3.; vec3 col=(film*.85+.35)*(sk*1.3+sunC*.10+vec3(.05,.10,.16)*night*3.)*(F*1.15+.045)+sunC*min(sp,1.6)*.35*(1.-.80*night); gl_FragColor=vec4(col,F*.35+.02); }`}));n.frustumCulled=!1,n.renderOrder=16,n.visible=!1,i.add(n);let s=0;return{m:n,pose(a,r,o,l){r>0?(s=.22,e.k.value=wn(a*1)*(r<.4?1+.05*Math.sin(o*40):1),n.visible=!0):s>0?(s-=l,e.k.value=1+(.22-s)*.5,n.visible=s>.11):n.visible=!1}}}var Nd="float s=vn(Q.xy*23.+C.w*3.)*.5+vn(Q.yz*47.)*.3+vn(Q.zx*110.)*.2; a=mix(vec3(.20,.195,.19),vec3(.46,.43,.39),s)*vec3(1.,C.g,C.g*.97); a*=mix(.62,1.,smoothstep(.30,.55,vn(Q.xz*14.+C.w))); a=mix(a,vec3(.62,.60,.56),smoothstep(.72,.80,vn(Q.yx*8.+vec2(Q.z*9.,C.w)))*.5); n=bump(Q,n,3.1,.55); n=bump(Q.yzx,n,9.,.30); float wl=smoothstep(.10,.0,P.y-texture2D(fF,fuv(P.xz)).a); a*=mix(1.,.50,wl); gl=.10+.6*wl; ro=30.;",C1="float g=vn(vec2(Q.x*7.,Q.y*160.+Q.z*90.))*.55+vn(vec2(Q.x*19.,Q.y*420.))*.45; a=mix(vec3(.235,.185,.145),vec3(.58,.50,.41),g)*(.82+.36*vn(vec2(floor(Q.y/.118+.18)*7.3,1.))); if(abs(Q.z-.032)<.03&&abs(M.y)<.5&&Q.z>.0165) a*=vec3(.92,.86,.78); if(E.y>.5){ a=vec3(.62,.50,.33)*(.65+.6*vn(vec2(Q.x*150.+Q.y*260.,Q.z*150.))); } n=bump(Q*vec3(.3,2.,1.),n,3.,.55); float wl=smoothstep(.22,.02,P.y-texture2D(fF,fuv(P.xz)).r); a=mix(a,pow(a,vec3(1.35))*.62,wl); gl=.04+.35*wl; ro=22.;",Fd="float r=length(Q.xz+vec2(0.,.040)), b=.5+.5*sin(r*330.+C.r*6.); vec3 t=mix(vec3(.86,.44,.30),vec3(.90,.72,.50),C.g); t=mix(t,vec3(.70,.50,.62),step(.8,C.b)); a=mix(vec3(.93,.88,.80),t,(.30+.45*b)*(.55+.45*C.r)); a*=.80+.25*vn(Q.xz*500.); gl=.5; ro=70.;",Ud="a*=.92+.16*vn(Q.xy*240.); float sd=smoothstep(.13,.03,Q.y)*smoothstep(.35,.62,vn(Q.xy*70.)*.6+vn(Q.xy*24.)*.4); a=mix(a,vec3(.50,.40,.28),sd*.8); gl=1.-.85*sd; ro=95.;";function P1(i=26){let t=new Ye(2,2,i,i).rotateX(-Math.PI/2),e=t.attributes.position.count,n=new Ve,s=new Float32Array(e*4),a=new Float32Array(e*2);for(let r=0;r<e;r++)s.set([0,1,0,1],r*4),a.set([255,0],r*2);return n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("nor",new Be(s,4)),n.setAttribute("ak",new Be(a,2)),n.userData.s=1,n}function I1(i,t,e,n){let s=(c,h,f)=>Bn(i,t,n[c],h,{tex:e,...f}),a="vec3 spin(vec3 q,vec3 o,int ax,float w){ q-=o; float s=sin(w), c=cos(w); if(ax==0) q.yz=vec2(c*q.y-s*q.z,s*q.y+c*q.z); else if(ax==1) q.xz=vec2(c*q.x+s*q.z,-s*q.x+c*q.z); else q.xy=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return q+o; }",r=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.yz=vec2(c_*q.y-s_*q.z,s_*q.y+c_*q.z); q+=o_; n.yz=vec2(c_*n.y-s_*n.z,s_*n.y+c_*n.z); }`,o=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.xz=vec2(c_*q.x+s_*q.z,-s_*q.x+c_*q.z); q+=o_; n.xz=vec2(c_*n.x+s_*n.z,-s_*n.x+c_*n.z); }`,l=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.xy=vec2(c_*q.x-s_*q.y,s_*q.x+c_*q.y); q+=o_; n.xy=vec2(c_*n.x-s_*n.y,s_*n.x+c_*n.y); }`;return{block:s("block",110,{look:"vec3 g0=grain(P,n); a=g0; n=bump(P,n,1.9,.40); n=bump(P+.37,n,6.3,.22); a=mix(pow(a,vec3(1.16))*vec3(.86,.76,.65),a*vec3(1.0,.92,.82),.6*smoothstep(.35,.95,ao)); float sk=smoothstep(.17,.06,Q.y), dr=1.-smoothstep(.22,.66,texture2D(fA,fuv(P.xz)).g); a=mix(a,mix(pow(g0,vec3(1.27))*vec3(.70,.665,.62),g0*vec3(1.10,1.02,.925),dr),sk); ao=mix(ao,1.,sk*.7); float wl=smoothstep(.05,.0,P.y-texture2D(fF,fuv(P.xz)).r-max(0.,texture2D(fW,fuv(P.xz)).x)); a=mix(a,pow(a,vec3(1.3))*.62,wl*.8*(1.-sk*.8)); a*=mix(vec3(1.),mix(vec3(.76,.73,.70),vec3(1.10,1.08,1.05),C.x),1.-sk); gl=.04+.16*C.y*(1.-sk); ro=18.; so=.02;"}),peb:s("peb",1e3,{look:"float s=texture2D(noi,Q.xz*5.+C.w).r; a*=.70+.55*s; a=mix(a,a*1.5+.05,smoothstep(.62,.68,texture2D(noi,Q.xy*3.3+C.w*1.7).g)*.5); float w=smoothstep(.03,.0,texture2D(fW,fuv(P.xz)).x-.004); gl=mix(.75,.12,w); a*=mix(.62,1.,w); ro=60.; so=.03;"}),net:Bn(i,t,P1(),14,{tex:e,shadow:!1,two:!0,head:"uniform sampler2D fF;",bend:"vec2 w=q.xz*abs(a.w)+a.xz; vec4 F0_=textureLod(fF,fuv(w),0.), F1=textureLod(fF,fuv(w+vec2(.06,0.)),0.), F2=textureLod(fF,fuv(w+vec2(0.,.06)),0.); float y=max(F0_.r,F0_.a), dr=c.y*(.75+.25*sin(q.x*5.+q.z*4.+time*9.)); q.y=(y-a.y+dr*.8)/abs(a.w)+.030; n=normalize(vec3(y-max(F1.r,F1.a),.06,y-max(F2.r,F2.a)));",look:"float r=length(Q.xz)+.045*sin(atan(Q.x,Q.z)*5.+C.w*3.); vec2 p=vec2(Q.x+Q.z,Q.x-Q.z)*4.6+C.w*.31, g=abs(fract(p)-.5); float l=min(g.x,g.y), kn=length(g), t=texture2D(noi,Q.xz*1.35+C.w*.37).r+.10*texture2D(noi,Q.xz*6.).g, lf=smoothstep(.66,.69,t), rim=smoothstep(.050,.030,abs(r-.94)), hole=texture2D(noi,Q.xz*.9+C.w*.7).g-(1.-C.x)*.62; if(r>.985||hole<.0||(l>.090&&kn>.17&&lf<.5&&rim<.5)) discard; a=mix(vec3(.22,.225,.09),vec3(.10,.125,.04),smoothstep(.02,.095,l)); vec3 kelp=mix(vec3(.050,.135,.030),vec3(.20,.31,.055),texture2D(noi,Q.xz*5.+.3).g); a=mix(a,kelp,lf); a=mix(a,vec3(.44,.35,.20),rim*(1.-lf)); n=bump(P,n,5.,.35); em=kelp*sunC*.03*lf; gl=mix(.25,.9,lf); ro=34.; so=.03;"}),reed:s("grass",110,{shadow:!1,two:!0,bend:"float w=sin(time*1.6+a.x*1.7+a.z)*.6+sin(time*3.1+a.x*3.)*.3; q.x+=(w*.07+.04)*q.y*q.y*3.;",look:"a=mix(vec3(.075,.17,.035),mix(vec3(.24,.44,.09),vec3(.56,.62,.20),C.x*.6),smoothstep(.3,1.,E.x)); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.30,.44,.08)*sunC*th*.16*E.x; gl=.10;"}),tetra:s("tetra",14,{wet:!0,look:"float s=texture2D(noi,Q.xz*1.4+Q.y+C.w).r; a=mix(vec3(.36,.355,.34),vec3(.56,.545,.51),s); a*=.82+.3*texture2D(noi,Q.xy*5.+C.w).g; float y=P.y-texture2D(fF,fuv(P.xz)).r; a=mix(a,vec3(.10,.15,.055),smoothstep(.16,.02,y+.10*(s-.5))*.75); n=bump(Q,n,2.6,.30); gl=.06+.5*smoothstep(.10,.0,y); ro=26.; so=.05;"}),coral:s("coral",14,{wet:!0,bend:"q.xz+=sin(time*1.3+a.x*3.+q.y*5.)*.010*q.y;",look:"float h=smoothstep(.12,.44,Q.y); a=mix(C.rgb*.62,C.rgb*1.05,smoothstep(.3,1.,ao)); a=mix(a,vec3(1.,.90,.84),h*h*.65); if(E.y>1.5) a=mix(vec3(.36,.50,.12),vec3(.78,.80,.32),smoothstep(.4,.9,ao)); n=bump(Q,n,6.,.35); gl=.30; ro=22.; em=C.rgb*night*(.10+.25*h);"}),sponge:s("sponge",14,{bend:"float f=c.w; q.xz*=1.+f*.30*sin(clamp(q.y/.30,0.,1.)*3.14); q.y*=1.+.12*f;",look:"a=mix(vec3(.95,.70,.20),vec3(.70,.42,.075),C.w*.75)*mix(.42,1.05,smoothstep(.2,.9,ao)); a*=.88+.24*texture2D(noi,Q.xy*6.).r; n=bump(Q,n,7.,.35); gl=.10+.45*C.w; ro=24.;"}),duck:s("duck",10,{look:"a=E.y>1.5?vec3(1.,.30,.03):vec3(1.,.74,.045); so=.045; gl=1.; ro=130.; ao=mix(ao,1.,.3); a*=.97+.06*smoothstep(-.2,.6,n.y); vec3 e_=(Q-vec3(sign(Q.x)*.046,.268,.236))/vec3(.0185,.0215,.030); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.010),eg); em=vec3(.85)*eg*smoothstep(.42,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x);"}),penguin:s("penguin",10,{bend:`if(k>1.5&&k<2.5){ float e=sign(q.x); ${l("vec3(e*.105,.27,0.)","e*(.10+c.w*1.25)")} } if(k<2.5&&c.r>.01){ ${r("vec3(0.,.02,0.)","c.r*.34*smoothstep(.05,.35,q.y)")} }`,look:"if(E.y<.5){ float be=smoothstep(.0,.022,Q.z-.030-.9*max(0.,abs(Q.x)-.052)-.10*smoothstep(.28,.42,Q.y)), ck=smoothstep(.028,.012,length((Q-vec3(sign(Q.x)*.060,.318,.036))*vec3(1.,.7,1.))-.012); a=mix(vec3(.022,.028,.045),vec3(.90,.91,.92),be); a=mix(a,vec3(1.,.66,.10),ck); a=mix(a,vec3(1.,.80,.30),be*smoothstep(.20,.29,Q.y)*smoothstep(.34,.28,Q.y)*.55); gl=.22; ro=22.; float fc=smoothstep(.052,.040,length((Q-vec3(sign(Q.x)*.030,.362,.072))*vec3(1.,.88,.9)))*step(.02,Q.z); a=mix(a,vec3(.93,.93,.92),fc); vec3 e_=(Q-vec3(sign(Q.x)*.034,.366,.082))/vec3(.0140,.0165,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.008),eg); em=vec3(.85)*eg*smoothstep(.45,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else if(E.y<1.5){ vec3 e_=(Q-vec3(sign(Q.x)*.034,.366,.082))/vec3(.0140,.0165,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(vec3(.93),vec3(.008),eg); gl=1.; ro=200.; em=vec3(.85)*eg*smoothstep(.45,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else if(E.y<2.5){ a=mix(vec3(.03,.035,.055),vec3(.85),smoothstep(.2,-.4,M.x*sign(Q.x))); gl=.2; } else { a=vec3(1.,.40,.05); gl=.3; } so=.03;"}),whale:s("whale",5,{wet:!0,bend:`if(q.z<-.12){ float w=sin(c.w*2.4)*.30*smoothstep(-.12,-.55,q.z); ${r("vec3(0.,.02,-.12)","w")} } if(k>2.5){ ${l("vec3(sign(q.x)*.19,-.06,.16)","sign(q.x)*sin(c.w*1.7)*.28")} }`,look:"float be=smoothstep(.02,-.05,Q.y+.03*sin(Q.z*7.)); a=mix(vec3(.075,.165,.27),vec3(.13,.27,.40),texture2D(noi,Q.xz*2.).r); a=mix(a,vec3(.86,.90,.92),be); a*=1.-.35*be*smoothstep(.75,.98,sin(Q.x*105.))*smoothstep(.0,.2,Q.z); a=mix(a,vec3(.70,.80,.86),smoothstep(.62,.70,texture2D(noi,Q.zy*3.7+.3).g)*.35*(1.-be)); vec3 e_=(Q-vec3(sign(Q.x)*.202,.035,.300))/vec3(.030,.024,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); eg*=step(.15,abs(Q.x)); a=mix(a,vec3(.95),smoothstep(1.45,1.32,ey)*step(.15,abs(Q.x))); a=mix(a,vec3(.008),eg); em=vec3(.9)*eg*smoothstep(.45,.30,length(e_.yz-vec2(.35,.25)))*(.25+sunC.x*.10+skyC.x); so=.045; gl=.95; ro=70.;"}),turtle:s("turtle",8,{bend:`if(k>2.5){ float e=sign(q.x), f=q.z>0.?1.:-1.; ${o("vec3(e*.15,.045,.16*f)","e*sin(c.w+(e*f>0.?0.:3.1))*.42")} q.y+=max(0.,sin(c.w+(e*f>0.?1.57:4.7)))*.035*smoothstep(.12,.3,abs(q.x)); }`,look:"if(E.y<.5){ vec2 h=Q.xz*vec2(8.2,7.4)+vec2(.0,.35); h.x+=.5*mod(floor(h.y),2.); vec2 g=fract(h)-.5; float e=max(abs(g.x)*1.05,abs(g.y)); float ed=smoothstep(.40,.48,e); a=mix(mix(vec3(.30,.22,.085),vec3(.50,.40,.15),smoothstep(.42,.0,e)),vec3(.11,.095,.045),ed); a=mix(a,vec3(.62,.58,.34),smoothstep(.055,.035,Q.y)); n=normalize(n+vec3(g.x,0.,g.y)*ed*.5); gl=.45; ro=40.; } else if(E.y<1.5){ a=vec3(.01); gl=1.; ro=160.; } else { a=mix(vec3(.30,.40,.17),vec3(.62,.66,.38),smoothstep(.45,.62,texture2D(noi,Q.xz*6.).r)); gl=.2; }"}),squid:s("squid",8,{wet:!0,bend:"if(k>2.5){ float i=k-3., w=i*.7854+.39, r=length(q.xz); vec2 d=vec2(sin(w),cos(w)); float L=length(c.xy), m=L>.01?pow(max(0.,dot(d,c.xy/L)),10.)*c.z:0., s=clamp((r-.06)/.36,0.,1.); q.y+=sin(time*2.2+i*1.9+r*9.)*.016*s; q.xz+=vec2(d.y,-d.x)*sin(time*1.6+i*2.3+r*7.)*.030*s; vec2 t=c.xy*s; q=mix(q,vec3(t.x+q.x*.10,.05+.26*sin(s*2.6)*L+.02,t.y+q.z*.10),m); } else { q.y+=.010*sin(time*2.+a.x); q.xz*=1.+.03*sin(time*2.+a.x)*smoothstep(.1,.3,q.y); }",look:"if(E.y>.5&&E.y<1.5){ a=vec3(.96,.93,.84); gl=1.; ro=160.; vec3 e_=(Q-vec3(sign(Q.x)*.068,.176,.146))/vec3(.0165,.0190,.022); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.01),eg); em=vec3(.9)*eg*smoothstep(.55,.35,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else { float s=texture2D(noi,Q.xz*3.+Q.y*2.).r; a=mix(vec3(.62,.12,.13),vec3(.92,.34,.22),s); a=mix(a,vec3(1.,.72,.52),smoothstep(.66,.74,texture2D(noi,Q.xy*7.+Q.z*5.).g)*.6); if(E.y>2.5) a=mix(a,vec3(1.,.74,.62),smoothstep(.1,-.6,M.y)*.9); so=.045; gl=.55; ro=36.; }"}),pit:s("pit",14,{bend:"if(k>1.5){ float r=length(q.xz); q.y-=c.w*max(0.,.275-r)*1.15; q.xz*=1.+c.w*.10*(1.-r*3.); }",look:"if(E.y<.5){ a=grain(P,n)*vec3(.95,.86,.76); n=bump(P,n,3.,.4); } else if(E.y<1.5){ a=vec3(.012,.009,.006); ao=.2; } else { float v=abs(fract(atan(Q.x,Q.z)*1.432+.5)-.5); a=mix(vec3(.16,.22,.055),vec3(.38,.44,.14),smoothstep(.0,.3,v)); a=mix(a,vec3(.44,.32,.14),smoothstep(.4,.7,texture2D(noi,Q.xz*4.+C.x).r)*.7); gl=.12; }",two:!0}),clam:s("clam",14,{bend:`if(k>1.5){ ${r("vec3(0.,.115,-.135)","c.w")} }`,look:"if(E.y>.5&&E.y<1.5){ float s=texture2D(noi,Q.xz*7.).r; a=mix(vec3(.05,.12,.55),vec3(.10,.62,.80),smoothstep(.45,.7,s)); a=mix(a,vec3(.75,.35,.95),smoothstep(.10,.16,length(Q.xz))*.6); gl=.8; ro=60.; em=vec3(.08,.42,1.)*(.05+.65*night)*smoothstep(.5,.8,s); } else { float r=length(Q.xz+vec2(0.,.14)); a=mix(vec3(.80,.66,.55),vec3(.95,.90,.84),.5+.5*sin(r*120.)); a=mix(a,vec3(.86,.45,.42),smoothstep(.55,.9,texture2D(noi,Q.xz*3.+.4).g)*.35); a*=mix(.55,1.,ao); gl=.30; ro=36.; }"}),pearl:s("pearl",12,{bend:`if(k>1.5){ ${r("vec3(0.,.085,-.135)","c.w*.16")} }`,look:"if(E.y>.5&&E.y<1.5){ float f=pow(1.-max(dot(n,-normalize(P-eye)),0.),2.); a=mix(vec3(.95,.90,.88),vec3(.80,.72,.98),f); gl=1.; ro=140.; em=vec3(1.,.82,.70)*(.10+.55*night+.9*C.w*C.w); } else { float in_=smoothstep(.1,-.1,dot(normalize(vec3(Q.x,Q.y-.09,Q.z)),M)); a=mix(vec3(.23,.20,.19)*(.7+.7*texture2D(noi,Q.xz*5.).r),mix(vec3(.86,.80,.84),vec3(.66,.80,.86),texture2D(noi,Q.xz*2.4).g),in_); gl=.2+.6*in_; ro=40.; }"}),lamp:s("lamp",16,{bend:"if(k>.5&&k<2.5) q.x+=sin(time*1.9+a.x*5.)*.10*(q.y-.60);",look:"if(E.y<.5){ a=mix(vec3(.27,.20,.14),vec3(.58,.48,.36),texture2D(noi,vec2(Q.x*6.+Q.z*6.,Q.y*.9)).r); n=bump(Q,n,5.,.4); gl=.05; } else if(E.y<1.5){ float f=pow(max(dot(n,-normalize(P-eye)),0.),1.2); a=vec3(.9,.7,.4); gl=.6; ro=120.; em=vec3(3.6,1.75,.48)*C.w*(.35+.9*f); } else if(E.y<2.5){ a=vec3(.055,.06,.075); gl=.7; ro=50.; } else { a=vec3(.40,.38,.35)*(.7+.6*texture2D(noi,Q.xz*5.).g); }"}),palm:s("palm",8,{shadow:!1,two:!0,bend:"float w=sin(time*1.1+a.x)*.5+sin(time*2.3+a.z)*.25; q.x+=w*.035*q.y*q.y*.3; if(k>.5&&k<1.5){ float r=length(q.xz-vec2(.34,.08)); q.y+=sin(time*2.1+q.x*3.+q.z*4.+a.x)*.045*r; q.x+=w*.05*r; }",look:"if(E.y<.5){ a=mix(vec3(.28,.21,.15),vec3(.50,.40,.30),.5+.5*sin(Q.y*52.)); a*=.8+.4*texture2D(noi,Q.xy*2.).r; } else if(E.y<1.5){ a=mix(vec3(.045,.115,.022),vec3(.20,.31,.060),E.x); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.26,.40,.05)*sunC*th*.16; gl=.18; ro=20.; } else a=vec3(.30,.18,.07);"}),grass:s("grass",90,{shadow:!1,two:!0,bend:"float w=sin(time*1.6+a.x*1.7+a.z)*.6+sin(time*3.1+a.x*3.)*.3; q.x+=(w*.07+.05)*q.y*q.y*3.;",look:"a=mix(vec3(.10,.15,.035),mix(vec3(.30,.38,.10),vec3(.62,.58,.27),C.x),smoothstep(.3,1.,E.x)); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.36,.40,.09)*sunC*th*.14*E.x; gl=.05;"})}}var L1="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",$l=class{constructor(t){this.r=t;let e=new Ve;e.setAttribute("position",new ke([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new ae(e),this.quad.frustumCulled=!1,this.sc=new Gn,this.sc.add(this.quad),this.cam=new Xi;let n=o=>({value:o}),s=(o,l)=>new ve({uniforms:o,vertexShader:L1,fragmentShader:l,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:ei}),a=dn;this.rt=new je(4,4,{type:a,samples:4,depthTexture:new yi(4,4,$n)}),this.b=Array.from({length:6},()=>new je(4,4,{type:a,depthBuffer:!1})),this.h=[0,1].map(()=>new je(4,4,{type:a,depthBuffer:!1})),this.prev=new de,this.inv=new de,this.vp=new de,this.first=!0,this.down=s({t:n(null),px:n(new Bt),k:n(0)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.5+(texture2D(t,u+px*vec2(1.2,1.2)).rgb+texture2D(t,u+px*vec2(-1.2,1.2)).rgb+texture2D(t,u+px*vec2(1.2,-1.2)).rgb+texture2D(t,u-px*1.2).rgb)*.125; if(!(dot(c,vec3(1.))<1e5)) c=vec3(0.); if(k>0.){ c=min(c,vec3(26.)); float m=max(c.r,max(c.g,c.b)); c*=smoothstep(1.8,5.5,m)*.90+.10; } gl_FragColor=vec4(c,1.); }"),this.up=s({t:n(null),px:n(new Bt),k:n(1)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.25+(texture2D(t,u+px*vec2(1.,0.)).rgb+texture2D(t,u-px*vec2(1.,0.)).rgb+texture2D(t,u+px*vec2(0.,1.)).rgb+texture2D(t,u-px*vec2(0.,1.)).rgb)*.125+(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb)*.0625; gl_FragColor=vec4(c*k,1.); }"),this.up.blending=cn,this.up.blendSrc=this.up.blendDst=Ue,this.up.transparent=!0;let r="uniform vec2 nf; uniform vec4 fo; float coc(float z){ z=2.*nf.x*nf.y/(nf.y+nf.x-(z*2.-1.)*(nf.y-nf.x)); return z<fo.x?-min(1.,(fo.x-z)/fo.x*fo.z):z>fo.y?min(1.,(z-fo.y)/z*fo.w):0.; }";this.foc={nf:n(new Bt(.1,1e3)),fo:n(new ie(6,12,2,2))},this.half=s({t:n(null),d:n(null),px:n(new Bt),...this.foc},`precision highp float; precision highp sampler2D; uniform sampler2D t,d; uniform vec2 px; varying vec2 u; ${r} void main(){ vec3 c=vec3(0.); float w=0., k=coc(texture2D(d,u).r); for(int i=0;i<4;i++){ vec2 q=u+px*(vec2(float(i&1),float(i>>1))-.5); vec3 a=min(texture2D(t,q).rgb,vec3(40.)); float e=1./(1.+max(a.r,max(a.g,a.b))*.35); c+=a*e; w+=e; } gl_FragColor=vec4(c/w,k); }`),this.disc=s({t:n(null),px:n(new Bt),R:n(9)},"precision highp float; precision highp sampler2D; uniform sampler2D t; uniform vec2 px; uniform float R; varying vec2 u; void main(){ vec4 c=texture2D(t,u); float cr=abs(c.a), W=1., N=c.a<0.?-c.a:0.; vec3 s=c.rgb; float ig=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); for(int i=1;i<TAPS;i++){ float f=sqrt(float(i)/float(TAPS)), a=float(i)*2.399963+ig*.12; vec4 q=texture2D(t,u+px*R*f*vec2(cos(a),sin(a))); float qr=abs(q.a); if(q.a>0.) qr=min(qr,max(cr,q.a*.0+cr)); float w=smoothstep(f-.14,f+.05,max(qr,.0))*(1.+dot(q.rgb,vec3(.22))*.55); s+=q.rgb*w; W+=w; N+=q.a<0.?-q.a*w*.12:0.; } gl_FragColor=vec4(s/W,clamp(max(c.a>0.?c.a:0.,min(1.,N)),0.,1.)); }"),this.disc.defines={TAPS:26},this.even=s({t:n(null),px:n(new Bt),R:n(9)},"uniform sampler2D t; uniform vec2 px; uniform float R; varying vec2 u; void main(){ vec4 c=texture2D(t,u); vec2 q=px*(.45+R*.135*min(1.,c.a*1.25)); vec3 s=c.rgb*.20+(texture2D(t,u+q).rgb+texture2D(t,u-q).rgb+texture2D(t,u+q*vec2(1.,-1.)).rgb+texture2D(t,u+q*vec2(-1.,1.)).rgb)*.125+(texture2D(t,u+q*vec2(1.7,0.)).rgb+texture2D(t,u-q*vec2(1.7,0.)).rgb+texture2D(t,u+q*vec2(0.,1.7)).rgb+texture2D(t,u-q*vec2(0.,1.7)).rgb)*.075; gl_FragColor=vec4(s,c.a); }"),this.last=s({hb:n(null),hk:n(0),t:n(null),d:n(null),b:n(null),re:n(new de),amt:n(0),seed:n(0),flash:n(new G),asp:n(1),ex:n(1),sun:n(new G),eve:n(0),dull:n(0)},`precision highp float; uniform sampler2D t,d,b,hb; uniform mat4 re; uniform float amt,seed,asp,ex,eve,dull,hk; uniform vec3 sun,flash; varying vec2 u;
			vec3 agx(vec3 c){ const mat3 A=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956), I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859), O=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405), B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
				c=I*(A*(c*1.5)); c=clamp((log2(max(c,1e-10))+12.47393)/16.499999,0.,1.); vec3 x=c*c, y=x*x; c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232; c=pow(max(O*c,vec3(0.)),vec3(2.2)); return clamp(B*c,0.,1.); }
			void main(){ vec3 c=texture2D(t,u).rgb; if(!(dot(c,vec3(1.))<1e5)) c=vec3(.1); if(hk>.5){ vec4 hq=texture2D(hb,u); if(hq.a<=1.) c=mix(c,hq.rgb,smoothstep(.03,.30,hq.a)); } float z=texture2D(d,u).r; float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy+seed*7.,vec2(.06711056,.00583715))));
				if(amt>0.){ vec4 q=re*vec4(vec3(u,z)*2.-1.,1.); vec2 v=(u-(q.xy/q.w*.5+.5))*amt; v.x*=asp; float L=length(v), M=.05; v*=min(1.,M/max(L,1e-5)); L=min(L,M); v.x/=asp; if(L>.0016){ vec3 s=c; float w=1.; int n=int(clamp(L*150.,3.,8.)); for(int i=0;i<n;i++){ float f=(float(i)+ig)/float(n)-.5; s+=min(texture2D(t,u+v*f).rgb,vec3(30.)); w+=1.; } c=s/w; } }
				vec2 r=(u-.5)*vec2(min(asp,1.),min(1./asp,1.))*2.; float rr=dot(r,r); c+=texture2D(b,u).rgb*.105; c*=ex; if(sun.z>0.){ vec2 q=(u-sun.xy)*vec2(asp,1.); float a=atan(q.y,q.x), l=length(q); c+=mix(vec3(1.,.90,.74),vec3(1.,.58,.26),eve)*sun.z*(.085/(1.+l*l*22.)+.035*exp(-l*4.)*(.6+.4*sin(a*7.+1.))*(.7+.3*sin(a*13.))); vec2 g=u-.5, h=sun.xy-.5; for(int i=0;i<3;i++){ float f=i==0?-.55:i==1?-.95:.42; vec2 e=(u-(.5+h*f))*vec2(asp,1.); float n=smoothstep(i==1?.085:.045,i==1?.070:.028,length(e)); c+=(i==1?vec3(.10,.15,.20):vec3(.22,.13,.06))*n*sun.z*.055; } }
				c+=flash; float n=max(c.r,max(c.g,c.b)); if(n>1.6) c*=(1.6+(1.-exp(-(n-1.6)/3.4))*3.0)/n; c*=1.-smoothstep(.75,2.8,rr)*.26;
				c=agx(c); c=mix(c*12.92,1.055*pow(max(c,vec3(1e-9)),vec3(1./2.4))-.055,step(.0031308,c)); float l=dot(c,vec3(.2126,.7152,.0722)); c=l+(c-l)*(1.20-.02*eve); c=mix(c,smoothstep(.0,.975,c),.40); float k=smoothstep(.1,.8,l); c*=mix(mix(vec3(.985,1.,1.02),vec3(1.0,.995,1.0),eve),vec3(1.015,1.,.97),k); c=c*.965+mix(vec3(.026,.028,.034),vec3(.036,.024,.032),eve); c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(.92,.96,1.02)*.80,dull);
				float gr=fract(sin(dot(gl_FragCoord.xy+seed*13.7,vec2(12.9898,78.233)))*43758.5453)-.5; c+=gr*.017*(1.-l*.6); gl_FragColor=vec4(c,1.); }`)}size(t,e){this.rt.setSize(t,e),this.b.forEach((n,s)=>n.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1)));for(let n of this.h)n.setSize(Math.max(2,t>>1),Math.max(2,e>>1))}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}draw(t,e,{blur:n=0,flash:s,sun:a,seed:r=0,ex:o=1,eve:l=0,dull:c=0,focus:h=null}){let f=this.r,u=this.rt;if(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.inv.copy(this.vp).invert(),f.autoClear=!0,f.setRenderTarget(u),f.render(t,e),f.autoClear=!1,h){let[p,_]=this.h,S=this.half.uniforms,b=this.disc.uniforms;this.foc.nf.value.set(e.near,e.far),this.foc.fo.value.set(...h),S.t.value=u.texture,S.d.value=u.depthTexture,S.px.value.set(1/u.width,1/u.height),this.pass(this.half,p),b.t.value=p.texture,b.px.value.set(1/p.width,1/p.height),b.R.value=Math.min(p.width,p.height)*.034,this.pass(this.disc,_),this.even.uniforms.t.value=_.texture,this.even.uniforms.R.value=b.R.value,this.even.uniforms.px.value.set(1/_.width,1/_.height),this.pass(this.even,p)}let m=u.texture,v=u.width,x=u.height;this.b.forEach((p,_)=>{this.down.uniforms.t.value=m,this.down.uniforms.px.value.set(1/v,1/x),this.down.uniforms.k.value=_?0:1,this.pass(this.down,p),m=p.texture,v=p.width,x=p.height});for(let p=5;p>0;p--){let _=this.b[p];this.up.uniforms.t.value=_.texture,this.up.uniforms.px.value.set(1/_.width,1/_.height),this.pass(this.up,this.b[p-1])}let d=this.last.uniforms;this.first&&(this.prev.copy(this.vp),this.first=!1),d.re.value.multiplyMatrices(this.prev,this.inv),this.prev.copy(this.vp),d.hb.value=this.h[0].texture,d.hk.value=h?1:0,d.t.value=u.texture,d.d.value=u.depthTexture,d.b.value=this.b[0].texture,d.amt.value=n,s?d.flash.value.set(...s):d.flash.value.set(0,0,0),d.ex.value=o,d.seed.value=r,d.asp.value=u.width/u.height,d.eve.value=l,d.dull.value=c,a&&d.sun.value.copy(a),this.pass(this.last,null),f.autoClear=!0}};async function Vd(i){let t=await createImageBitmap(await(await fetch(i+xs)).blob(),{colorSpaceConversion:"none"}),e=document.createElement("canvas");e.width=2048,e.height=1024;let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(t,0,0);let s=n.getImageData(0,0,2048,1024).data,a=r=>{let o=new Uint8Array(1048576);for(let c=0;c<512;c++)for(let h=0;h<512;h++)for(let f=0;f<4;f++)o[(c*512+h)*4+f]=s[((r*512+c)*2048+f*512+h)*4];let l=new Wn(o,512,512,Ge);return l.magFilter=we,l.minFilter=Ln,l.generateMipmaps=!0,l.needsUpdate=!0,l};return[a(0),a(1)]}var Pa=0,Hh=1,Zl=2,Hd=3,Kt=Math.random;function Gd(i,[t,e],n=1500){let s=new Float32Array(n*3),a=new Float32Array(n*3),r=new Float32Array(n),o=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n),h=new Uint8Array(n),f=new Float32Array(n),u=0,m=0,v=new Ye(2,2),x=new _n;x.index=v.index,x.setAttribute("position",v.attributes.position);let d=E=>new on(new Float32Array(n*E),E).setUsage(ri),p=d(4),_=d(4);x.setAttribute("a",p),x.setAttribute("b",_),x.instanceCount=0;let S=new ae(x,new ve({uniforms:{...Rt,pA:{value:t},pB:{value:e}},transparent:!0,depthWrite:!1,toneMapped:!1,blending:cn,blendSrc:Ue,blendDst:ni,blendSrcAlpha:Xn,blendDstAlpha:Ue,vertexShader:`${Me} ${ys} attribute vec4 a,b; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am; varying float kd,sh; void main(){ u=position.xy; kd=floor(b.w); float sd=fract(b.w); vec4 m=viewMatrix*vec4(a.xyz,1.); float z=-m.z; sh=sunny(a.xyz+vec3(0.,.03,0.),.05); vec3 v=normalize(a.xyz-eye); float ph=dot(v,sunDir);
			if(kd<.5){ vec3 w=mat3(viewMatrix)*vec3(b.y,b.z,0.); vec2 d=w.xy; float l=length(d), R=max(a.w,z*.0011); d=l>.01?d/l:vec2(0.,1.); float st=1.+min(l*.32,2.6); m.xy+=(vec2(-d.y,d.x)*position.x+d*position.y*st)*R; float al=b.x*min(1.,a.w/R); c=vec4(sunC*sh*(.10+hg(ph,.70)*.30)+skyC*1.05,al*.85); }
			else if(kd>1.5&&kd<2.5){ float R=max(a.w,z*.0009); float r=sd*6.28+time*6.*(sd-.5); m.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*R*vec2(1.,.75+.25*sd); c=vec4(vec3(.52,.40,.265)*(.75+.5*sd)*(sunC*sh*.42+skyC*.9),b.x); }
			else { float r=sd*6.2832, cs=cos(r), sn=sin(r); m.xy+=mat2(cs,sn,-sn,cs)*position.xy*a.w; m.z+=a.w*.35; float f=floor(sd*3.999); qv=(position.xy*vec2(.5,-.5)+.5+vec2(mod(f,2.),floor(f/2.)))*.5; vec3 S=mat3(viewMatrix)*sunDir, s=vec3(transpose(mat2(cs,sn,-sn,cs))*S.xy,S.z), w=mat3(viewMatrix)*vec3(0.,1.,0.); w.xy=transpose(mat2(cs,sn,-sn,cs))*w.xy; vec3 p1=max(s,0.), p2=max(-s,0.); l1=vec3(p1.x*p1.x,p1.y*p1.y,p2.z*p2.z*1.15); l2=vec3(p2.x*p2.x,p2.y*p2.y,p1.z*p1.z); am=w; c=vec4(kd<1.5?vec3(.95,.97,1.):vec3(.62,.49,.34),b.x*smoothstep(.1,.8,z)); }
			gl_Position=b.x>.004?projectionMatrix*m:vec4(2.,2.,2.,1.); }`,fragmentShader:`${Me} uniform sampler2D pA,pB; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am; varying float kd,sh; void main(){ if(kd<.5||kd>1.5&&kd<2.5){ float r=length(u), k=c.a*smoothstep(1.,kd<.5?.25:.7,r); if(k<.004) discard; gl_FragColor=vec4(c.rgb*(kd<.5?.75+.5*(1.-r):.8+.3*u.y)*k,k); return; } vec4 A=texture2D(pA,qv); vec3 B=texture2D(pB,qv).rgb; float a=smoothstep((1.-c.a)*.40,1.05,A.a)*c.a; if(a<.003) discard; float s=dot(A.rgb,l1)+dot(B,l2); vec3 up=max(am,0.), dn=max(-am,0.); float sk=dot(A.rgb,up*up)+dot(B,dn*dn); gl_FragColor=vec4(c.rgb*(sunC*sh*(.62*s+.10)+skyC*(.45+.70*sk)+gndC*.15)*a,a); }`}));S.frustumCulled=!1,S.renderOrder=20,i.add(S);let b=(E,M,g,y,C,R,P,L,D,F)=>{let U=u;u=(u+1)%n;let q=U*3;s[q]=M,s[q+1]=g,s[q+2]=y,a[q]=C,a[q+1]=R,a[q+2]=P,r[U]=o[U]=L,l[U]=D,c[U]=F,h[U]=E,f[U]=Kt()};return{add:b,clear(){r.fill(0)},strike(E,M,g,y,C,R){let P=Math.ceil(3+8*R);for(let L=0;L<P;L++){let D=Kt()*6.28,F=.25+.5*Kt();b(Pa,E+(Kt()-.5)*.1,M+.02,g+(Kt()-.5)*.1,-y*.18+Math.sin(D)*F*R,(.8+1.9*Kt())*Math.sqrt(R),-C*.18+Math.cos(D)*F*R,.35+.45*Kt(),.005+.017*Kt()*Kt()*Kt(),.95)}Kt()<.16*R&&b(Hh,E,M+.03,g,-y*.1+(Kt()-.5)*.3,.35+.65*R*Kt(),-C*.1+(Kt()-.5)*.3,.45+.35*Kt(),.07+.08*R*Kt(),.1+.1*R)},crumbs(E,M,g,y,C,R){for(let P=0;P<y;P++){let L=Kt()*6.28,D=R*Kt();b(Zl,E+Math.sin(L)*.07*Kt(),M,g+Math.cos(L)*.07*Kt(),Math.sin(L)*D,C*(.4+.8*Kt()),Math.cos(L)*D,.5+.4*Kt(),.004+.012*Kt()*Kt(),1)}},dust(E,M,g,y,C,R,P){for(let L=0;L<y;L++){let D=Kt()*6.28,F=C*Math.sqrt(Kt());b(Hd,E+Math.sin(D)*F,M+.05+.25*Kt(),g+Math.cos(D)*F,Math.sin(D)*.35,.15+.4*Kt(),Math.cos(D)*.35,.8+.8*Kt(),R*(.6+.7*Kt()),P*(.6+.4*Kt()))}},burst(E,M,g,y,C,R){for(let P=0;P<y;P++){let L=Kt()*6.28,D=C*Math.sqrt(Kt()),F=.3+1.2*Kt();b(P%3?Zl:Pa,E+Math.sin(L)*D,M+Kt()*.4,g+Math.cos(L)*D,Math.sin(L)*F,R*(.3+Kt()),Math.cos(L)*F,.6+.7*Kt(),P%3?.006+.02*Kt()*Kt():.004+.009*Kt(),1)}},sea(E,M,g){let y=E.s,C=y.hit;m^=1;let R=0;for(let P=14;P<=192;P++)for(let L=1+(P+m&1);L<=144;L+=2){let D=P*146+L,F=C[D];if(F<.1||Kt()>F*M*26)continue;let U=-4.5+(L-.5)*.0625,q=-8+(P-.5)*.0625;if(R++>26)return;this.strike(U,y.e[D],q,y.u[D],y.v[D],Math.min(1.25,.35+F*.9))}},update(E,M){let g=0,y=E.s,C=p.array,R=_.array;for(let P=0;P<n;P++){if(r[P]<=0||(r[P]-=M,r[P]<=0))continue;let L=P*3,D=h[P];if(D===Pa||D===Zl)a[L+1]-=9.2*M*(D===Pa?.72:.9);else{let k=Math.exp(-M*1.6);a[L]*=k,a[L+2]*=k,a[L+1]=a[L+1]*k-(D===Hh?.25:.1)*M}if(s[L]+=a[L]*M,s[L+1]+=a[L+1]*M,s[L+2]+=a[L+2]*M,D===Pa||D===Zl){let k=E.at(s[L],s[L+2]);if(a[L+1]<0&&s[L+1]<y.b[k]+y.h[k]){r[P]=0;continue}}let F=r[P]/o[P],U=g++*4,q=D===Hh||D===Hd;C[U]=s[L],C[U+1]=s[L+1],C[U+2]=s[L+2],C[U+3]=q?l[P]*(1+1.9*(1-F)):l[P],R[U]=c[P]*(q?Math.min(1,(1-F)*7)*F:Math.min(1,F*4)),R[U+1]=Math.hypot(a[L],a[L+2])*Math.sign(a[L]||1),R[U+2]=a[L+1],R[U+3]=D+f[P]*.999}return x.instanceCount=g,p.needsUpdate=_.needsUpdate=!0,g}}}var nn=Math.random,Wd=()=>{let i=new Ye(2,2),t=new _n;return t.index=i.index,t.setAttribute("position",i.attributes.position),t},qd={transparent:!0,depthWrite:!1,toneMapped:!1,blending:cn,blendSrc:Ue,blendDst:Ue,blendSrcAlpha:Xn,blendDstAlpha:Ue};function Xd(i,t,e=1500){let s=Wd(),a=new Float32Array(600);for(let S=0;S<150;S++)a.set([nn(),nn(),nn(),S/150],S*4);s.setAttribute("a",new on(a,4)),s.instanceCount=150;let r=new ae(s,new ve({uniforms:{...Rt},...qd,vertexShader:`${Me} attribute vec4 a; varying vec2 u; varying vec3 k; void main(){ u=position.xy; float w=a.w, t=time*(.05+.07*a.y); bool sea=w>.62; vec3 p; if(sea) p=vec3(-5.5+11.*fract(a.x+t*.12),.03+tide+.05*sin(time*.7+a.z*40.)+.55*a.z*a.z,-6.6+5.2*a.y); else p=vec3(-4.6+9.2*fract(a.x+.05*sin(t*3.+a.y*9.)),.18+1.9*a.z*a.z+.12*sin(time*.6+a.x*30.),-1.8+7.6*fract(a.y+.03*sin(t*4.+a.x*7.)));
			p.x+=.30*sin(time*.31+a.y*50.)+.10*sin(time*.9+a.z*20.); p.z+=.30*cos(time*.27+a.x*50.); float bl=.5+.5*sin(time*(1.1+1.6*a.y)+a.x*60.); bl*=bl; float day=(1.-night)*(.35+.65*eve); vec3 v=normalize(p-eye); float sc=pow(max(dot(v,sunDir),0.),3.); k=sea?vec3(.10,.62,1.)*night*1.7*bl+sunC*.02*day*bl:vec3(1.,.72,.20)*(night+.45*warm)*2.1*bl*step(w,.40)+(sunC*.055*(.35+2.2*sc)+vec3(1.,.75,.45)*eve*.05)*day; float R=(sea?.016:.018)*(.6+.8*a.x)*(1.+1.2*max(night,warm*.7)); vec4 q=viewMatrix*vec4(p,1.); R=max(R,-q.z*.0016); q.xy+=position.xy*R*2.4; gl_Position=dot(k,k)>.0001?projectionMatrix*q:vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; varying vec2 u; varying vec3 k; void main(){ float r=length(u); gl_FragColor=vec4(k*(smoothstep(.38,.0,r)*1.2+.30*pow(max(0.,1.-r),2.5)),1.); }"}));r.frustumCulled=!1,r.renderOrder=22,i.add(r);let o=Wd(),l=()=>{let S=new on(new Float32Array(e*4),4).setUsage(ri);return S.array.fill(-99),S},c=l(),h=l(),f=l();o.setAttribute("a",c),o.setAttribute("b",h),o.setAttribute("c",f),o.instanceCount=e;let u=0,m=!1,v=[],x=[],d=new ae(o,new ve({uniforms:{...Rt},...qd,vertexShader:`${Me} attribute vec4 a,b,c; varying vec2 u; varying vec3 k; varying float st; void main(){ u=position.xy; float t=time-a.w, L=abs(b.w), f=t/L; if(f<0.||f>1.){ gl_Position=vec4(2.,2.,2.,1.); return; } bool big=b.w<0.; float dr=big?1.9:3.2, gr=big?.55:.12; vec3 p=a.xyz+b.xyz*(1.-exp(-dr*t))/dr-vec3(0.,gr*t*t*.5,0.); float fl=.55+.45*sin(t*31.+a.x*99.); float e=big?(1.-f)*(1.-f)*mix(1.,fl,smoothstep(.35,.8,f)):sin(min(1.,f*1.02)*3.1416)*mix(.7,1.,fl); k=c.rgb*e; if(big) k+=vec3(1.)*exp(-t*7.)*2.; st=big?0.:1.; vec4 q=viewMatrix*vec4(p,1.); float R=max(c.w*(big?1.:.55+.45*e),-q.z*.0016); vec2 o=position.xy; if(!big){ float w_=a.x*7.+t*1.2, cs=cos(w_), sn=sin(w_); o=mat2(cs,sn,-sn,cs)*o; } else { vec2 ve=(viewMatrix*vec4(b.xyz*exp(-dr*t)-vec3(0.,gr*t,0.),0.)).xy; float l=length(ve); if(l>.02){ ve/=l; l=min(l*2.6,3.6); o=vec2(-ve.y,ve.x)*position.x+ve*(position.y*(1.+l)-l*.85); } } q.xy+=o*R*2.6; gl_Position=projectionMatrix*q; }`,fragmentShader:"precision highp float; varying vec2 u; varying vec3 k; varying float st; void main(){ float r=length(u); vec2 q=abs(u); float s=max(0.,1.-r)*(.012/(q.x*q.y+.012))*st; gl_FragColor=vec4(k*(smoothstep(.34,.0,r)*1.3+.28*pow(max(0.,1.-r),2.5)+s*.8),1.); }"}));d.frustumCulled=!1,d.renderOrder=23,i.add(d);let p=(S,b,E,M,g,y,C,R,P,L,D,F)=>{let U=u*4;u=(u+1)%e,c.array.set([S,b,E,F],U),h.array.set([M,g,y,C],U),f.array.set([R,P,L,D],U),m=!0},_={spark(S,b,E,M,g,y,C=.028,R=.5,P=.9){let L=Rt.time.value;for(let D=0;D<M;D++){let F=nn()*6.283,U=g*Math.sqrt(nn()),q=.25+.5*nn();p(S+Math.sin(F)*U,b+.1*nn(),E+Math.cos(F)*U,Math.sin(F)*q,R*(.4+nn()),Math.cos(F)*q,P*(.6+.8*nn()),y[0],y[1],y[2],C*(.6+.8*nn()),L+.12*nn())}},glint(S,b,E,M=[2.2,1.8,1],g=.05){p(S,b,E,0,.05,0,.9,M[0],M[1],M[2],g,Rt.time.value)},rocket(S,b,E,M=0,g=1){let y=[[3.2,.9,.35],[.5,1.6,3.4],[3.2,.5,1.7],[.6,3,1.2],[3,2.1,.6],[1.9,.9,3.4]],C=y[nn()*y.length|0];x.push({x:S,y:b,z:E,t:Rt.time.value+M,k:g,c:C,d:y[nn()*y.length|0],up:.9,at:b+2.6*g})},update(S){let b=Rt.time.value;for(let E=x.length;E--;){let M=x[E],g=b-M.t;if(g<0)continue;if(g<M.up){let R=g/M.up,P=M.y+(1-(1-R)*(1-R))*2.6*M.k;S>0&&p(M.x+(nn()-.5)*.03,P,M.z,0,-.4,0,.45,2.2,1.3,.5,.02,b),M.at=P;continue}let y=95,C=nn()<.5;for(let R=0;R<y;R++){let P=nn()*2-1,L=nn()*6.283,D=Math.sqrt(1-P*P),F=(C&&R%3===0?1.1:2.3)*M.k*(.86+.2*nn()),U=C&&R%3===0?M.d:M.c;p(M.x,M.at,M.z,D*Math.cos(L)*F,P*F,D*Math.sin(L)*F,-(1.5+.8*nn()),U[0],U[1],U[2],.032*M.k,b)}v.push({x:M.x,z:M.z,y:M.at,c:M.c,t:b}),_.bang?.(M),x.splice(E,1)}for(let E=v.length;E--;){let M=v[E],g=(b-M.t)/1.1;if(g>1){v.splice(E,1);continue}let y=(1-g)*(1-g)*.62;t.light(M.x,M.z,1.9,M.c[0]*y,M.c[1]*y,M.c[2]*y)}m&&(c.needsUpdate=h.needsUpdate=f.needsUpdate=!0,m=!1)},clear(){c.array.fill(-99),x.length=v.length=0,m=!0}};return _}var Yd={transparent:!0,depthWrite:!1,toneMapped:!1,blending:cn,blendSrc:Ue,blendDst:ni,blendSrcAlpha:Xn,blendDstAlpha:Ue},D1=.262,N1=.1;function Vh(i,t=0){let e=[],n=0,s=N1;for(let a=0;a+1<i.length;a++){let[r,o]=i[a],[l,c]=i[a+1],h=Math.hypot(l-r,c-o);if(h<1e-5)continue;let f=(l-r)/h,u=(c-o)/h;for(;s<=n+h;){let m=s-n;s>t&&e.push([r+f*m,o+u*m,f,u,s]),s+=D1}n+=h}return e}var Gh=i=>{let t=0;for(let e=0;e+1<i.length;e++)t+=Math.hypot(i[e+1][0]-i[e][0],i[e+1][1]-i[e][1]);return t};function $d(i,t,e=480,n=90){let s=new Ye(2,2),a=new _n;a.index=s.index,a.setAttribute("position",s.attributes.position);let r=p=>new on(new Float32Array(p*4),4).setUsage(ri),o=r(e),l=r(e),c=r(e);a.setAttribute("a",o),a.setAttribute("b",l),a.setAttribute("c",c),a.instanceCount=0;let h=new ae(a,new ve({uniforms:{...Rt},...Yd,side:ln,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`${Me} ${ys} uniform sampler2D fW; attribute vec4 a,b,c; varying vec2 u; varying vec4 k; varying float w; void main(){ vec2 d=a.zw-a.xy; float L=max(length(d),1e-4); d/=L; w=b.z; float e=position.x*(L*.5+.004)+L*.5; vec2 p=a.xy+d*e+vec2(-d.y,d.x)*position.y*w*1.9; u=vec2(b.x+e,position.y*1.9); k=vec4(c.rgb,b.w); vec4 F=textureLod(fF,fuv(p),0.); float y=max(F.r,F.a)+max(textureLod(fW,fuv(p),0.).x,0.)+.035; gl_Position=projectionMatrix*viewMatrix*vec4(p.x,y,p.y,1.); }`,fragmentShader:"precision highp float; uniform float time; varying vec2 u; varying vec4 k; varying float w; void main(){ float q=fract(u.x*5.2-time*1.1)-.5, r=length(vec2(max(abs(q)/5.2-.055,0.),u.y*w))/w, a=smoothstep(1.,.62,r), h=exp(-r*r*.9)*.34; float s=(a+h*(1.-a))*k.a; gl_FragColor=vec4(k.rgb*(a*3.1+h*1.2)*k.a,s*.95); }".replace("uniform float time;","uniform float time;")}));h.frustumCulled=!1,h.renderOrder=14,i.add(h);let f=new _n;f.index=t.index;for(let p of["position","nor"])f.setAttribute(p,t.attributes[p]);let u=r(n),m=r(n);f.setAttribute("a",u),f.setAttribute("c",m),f.instanceCount=0;let v=new ae(f,new ve({uniforms:{...Rt,sc:{value:t.userData.s}},...Yd,vertexShader:`${Me} attribute vec4 nor,a,c; uniform float sc; varying vec3 P,N; varying vec4 k; void main(){ float s=sin(a.w), o=cos(a.w); vec3 q=position*sc, n=nor.xyz; q=vec3(q.x*o+q.z*s,q.y,-q.x*s+q.z*o); N=vec3(n.x*o+n.z*s,n.y,-n.x*s+n.z*o); P=q+a.xyz; k=c; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Me} varying vec3 P,N; varying vec4 k; void main(){ vec3 v=normalize(P-eye); float f=pow(1.-abs(dot(normalize(N),v)),1.6), y=.5+.5*sin(P.y*46.-time*5.); float a=(.27+.50*f+.12*y*y)*k.a; gl_FragColor=vec4(k.rgb*(1.25+1.1*f+.45*y*y)*a*(1.+.7*(1.-night)),a); }`}));v.frustumCulled=!1,v.renderOrder=13,i.add(v);let x=0,d=0;return{begin(){x=d=0},path(p,_,S=1,b=.02,E=0){let M=0;for(let g=0;g+1<p.length&&x<e;g++){let[y,C]=p[g],[R,P]=p[g+1],L=Math.hypot(R-y,P-C);if(L<1e-4)continue;let D=M;if(M+=L,M<=E)continue;if(D<E){let U=(E-D)/L;y+=(R-y)*U,C+=(P-C)*U,D=E}let F=x++*4;o.array.set([y,C,R,P],F),l.array.set([D,M,b,S],F),c.array.set([_[0],_[1],_[2],0],F)}},block(p,_,S,b,E,M,g){if(d>=n)return;let y=d++*4;u.array.set([p,_,S,Math.atan2(-E,b)],y),m.array.set([M[0],M[1],M[2],g],y)},end(){a.instanceCount=x,f.instanceCount=d,h.visible=x>0,v.visible=d>0,x&&(o.needsUpdate=l.needsUpdate=c.needsUpdate=!0),d&&(u.needsUpdate=m.needsUpdate=!0)}}}async function Zd(i,t,e){let n=new Nl({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:e});n.toneMapping=ii,n.info.autoReset=!1,n.outputColorSpace=Ns;let[s,a,r,o,l,c,h,f,u]=await Promise.all([Vd(t+"puff.webp"),Md(t+"sea.wasm"+xs),Ta(t+"sandn.webp",!1,4),Ta(t+"sandc.webp",!0,4),Ta(t+"foam.webp"),Ta(t+"rip.webp"),Gl(t+"castle.bin",["keep","tower","wall","gate"]),Gl(t+"props.bin",["stone0","stone1","scallop","snail","star","crab","shovel","bucket","fence","gull"]),Gl(t+"pals.bin",["block","tetra","coral","sponge","duck","penguin","whale","turtle","squid","pit","clam","pearl","lamp","palm","grass","peb","ice"])]),m={sandn:r,sandc:o,foam:l,rip:c,rub:wd(),noi:Ed()},v=new Gn,x=new Cn(50,1,.15,6e3),d=new Vl(n,m),p=zd(v,d,m,h),_=kd(v,d,m,f,h,u),S=Ad(v,m),b=Rd(v),E=Gd(v,s),M=Xd(v,d),g=$d(v,u.block),y=new $l(n),C=new de,R=new G,P=[0,0,0],L=0,D=0;return{renderer:n,scene:v,cam:x,sea:a,maps:d,spray:E,castle:p,things:_,ground:S,lens:y,flash:P,glow:M,lines:g,get clock(){return L},size(F,U){y.size(F,U)},fresh(F){p.fresh(),_.plant(F),E.clear(),M.clear(),d.row=-1,P.fill(0)},draw(F,U,q={}){L+=U,Rt.time.value=L,bd(q.day??0),Rt.tide.value=F.tide;let k=x.position;Rt.eye.value.copy(k),x.updateMatrixWorld(),p.pose(F,U),_.pose(F,U,q.hands??[],L,q.carry),U>0&&E.sea(F,U,k),E.update(F,U),M.update(U),d.load(F),d.update(),C.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).invert(),b.material.uniforms.inv.value.copy(C),R.copy(Rt.sunDir.value).multiplyScalar(3e3).add(k).project(x);let st=Rt.sunC.value,K=R.z<1&&Math.abs(R.x)<1.25&&Math.abs(R.y)<1.25?Ie(st.x/4,0,1):0;D+=(K-D)*Math.min(1,U*9+(U===0?1:0));for(let rt=0;rt<3;rt++)P[rt]*=Math.exp(-U*7);n.info.reset(),y.draw(v,x,{blur:q.blur??0,flash:P,sun:R.set(R.x*.5+.5,R.y*.5+.5,D),seed:(L*60|0)%97,ex:(q.ex??1)*(.3+.05*Rt.eve.value+.17*Rt.night.value),eve:Rt.eve.value,dull:q.dull??0,focus:q.focus??null})}}}var Cr=[];for(let i=0;i<=34;i++){let t=i/34*2-1,e=Math.abs(t),n=t<-.62?-1.8:t>.62?1.8:t/.62*1.8,s=e>.62?Nt-1.52+(e-.62)/.38*2.1:Nt-1.66+(n/1.8)**4*.14;Cr.push({x:ee+n,z:s})}var F1=[["pearl",1.35,2.75],["clam",.75,.42],["coral",-.6,-1.5],["turtle",-1.35,.5],["tetra",.7,-.75],["penguin",.05,-.28],["pit",.1,-1],["net",0,-.05],["clam",-.8,.42],["reed",1.05,.12],["sponge",1.3,.35],["gull"],["whale",.3,-3],["coral",.9,-1.6],["pearl",-1.35,2.75],["squid",1.15,-.62],["net",-1.25,.12],["reed",-.72,.02],["duck",-.55,-.45],["lamp",0,.36],["sponge",-1.3,.9],["tetra",-.9,-.8],["pit",-1.3,-.85],["clam",1.45,.95],["stone",1.2,-.45],["lamp",-1.45,-.2],["squid",-1.2,-.62],["turtle",1.35,1.6],["gull"],["fence",-1,-.5],["tower",1.72,-.2],["tower",-1.72,-.2],["clam",-1.45,.95]];function Pr(i,t,e,n){let s=t.ai??={t:0};if(i.t<s.t||i.done)return null;s.t=i.t+(.35+.5*n())*(1.7-e);let a=i.s,r=(_,S)=>({x:Math.round(_*100),z:Math.round(S*100)}),o=_=>{let S=Nn(_.x,_.z);return Math.max(a.b[S],a.b[S+146],a.b[S-146],a.b[S+1],a.b[S-1])-a.b0[S]};if(i.blocks.length>13&&t.shells>=13&&n()<.05*e&&i.blocks.filter(_=>_.firm<1.5).length>12)return[{k:"i",p:t.id,i:ms.sun,x:0,z:0,a:0}];let l=i.crabs.filter(_=>_.st<3&&_.z>-2.4);if(l.length&&n()<.15+.5*e){let _=l[Math.floor(n()*l.length)];return[{k:"h",p:t.id,...r(_.x,_.z)}]}if(i.shells.length&&n()<.2+.4*e){let _=i.shells[Math.floor(n()*i.shells.length)];return[{k:"h",p:t.id,...r(_.x,_.z)}]}if(i.hp<.72&&t.shells>=5&&n()<.5)return[{k:"i",p:t.id,i:ms.mend,x:0,z:0,a:0}];if(n()<.3+.5*e){let _={};for(let[S,b,E]of F1){let M=ms[S],g=_[S]=(_[S]??0)+1;if(!(i.items.filter(y=>y.k===S&&!y.gone).length>=g)){if(t.shells<Ne[M].c)break;if(b===void 0)return[{k:"i",p:t.id,i:M,x:0,z:0,a:0}];for(let y=0;y<5;y++){let C=b+(n()-.5)*.16*y,R=E+(n()-.5)*.16*y;if(i.free(M,C,R))return[{k:"i",p:t.id,i:M,...r(C,R),a:0}]}}}}if(t.shells>15&&n()<.1+.25*e){let _=i.items.filter(S=>Ne[S.i].up&&!S.gone&&S.lv<3&&Ma(S)<=t.shells);if(_.length){let S=_[Math.floor(n()*_.length)];return[{k:"i",p:t.id,i:S.i,...r(S.x,S.z),a:0}]}}if(t.jobs.length>0||t.cur)return null;let c=(_,S)=>S.map((b,E)=>({k:"l",p:t.id,t:_,f:E===0?0:E===S.length-1?2:1,...r(b.x+(n()-.5)*.08*(1.3-e),b.z+(n()-.5)*.08*(1.3-e))})),h=i.W[Math.min(i.W.length-1,i.wave+1)],f=.22+.62*(h?.H??.2),u=i.p.filter(_=>_.on).length,m=9,v=0;for(let _=0;_+7<Cr.length;_++){let S=0;for(let b=0;b<8;b++)S+=o(Cr[_+b])/8;S+=Math.abs(_+3.5-17)*.004+(u>1?.1*Math.abs((_+3.5)/34-(t.id+.5)/u):0)+.02*Math.hypot(Cr[_+3].x-t.x,Cr[_+3].z-t.z),S<m&&(m=S,v=_)}let x=Cr.slice(v,v+8);n()<.5&&x.reverse();let d=i.parts.filter(_=>_.hp>0&&_.hp<.7).sort((_,S)=>_.hp/_.w-S.hp/S.w)[0];if(d&&n()<.25){let _=ee+d.x,S=Nt+d.z-(d.r??.1)-.02;return c(0,[{x:_-.12,z:S},{x:_+.12,z:S}])}if(m<f)return c(0,x);let p=i.gems.filter(_=>_.dug<.012);if(p.length&&n()<.5*e){let _=p[Math.floor(n()*p.length)];return c(1,[{x:_.x,z:_.z},{x:_.x+.1,z:_.z}])}return c(t.shells>10&&n()<.55&&!i.peb.some(_=>Math.hypot(_.x-x[4].x,_.z-x[4].z)<.35)?3:n()<.5?2:0,x)}var ge=i=>document.querySelector(i),U1=i=>String(i).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),ts={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem(i,t)}catch{}}};function Jd(i){let t={net:null,info:null,at:"off"},e=ge("#how"),n=e.textContent,s=!1,a=null,r=t.note=p=>{ge("#mpe").textContent=p},o=t.show=p=>{t.at=p,ge("#solo").hidden=p!=="off",ge("#mp").hidden=p==="off",ge("#mpin").hidden=p!=="in",ge("#mprm").hidden=p!=="room",e.textContent=p==="off"?n:i.how,r(""),p==="room"?(c(),l()):(a?.release?.().catch(()=>{}),a=null)};async function l(){try{a??=await navigator.wakeLock?.request("screen"),a?.addEventListener("release",()=>{a=null})}catch{}}document.addEventListener("visibilitychange",()=>{!document.hidden&&t.net&&l()});function c(){let p=t.info;if(!p)return;let _=!!t.net?.host;ge("#rcode").textContent=p.code,ge("#seats").innerHTML=Array.from({length:8},(E,M)=>{let g=p.players[M],y=!g&&p.bots&&M<Math.max(p.players.length+3,0);return`<li class="${g?"":"off"}"><i style="background:${g||y?i.color(M):"transparent"}"></i>${g?U1(g.name):y?"\uCEF4\uD4E8\uD130":"\uBE48\uC790\uB9AC"}<em>${M===p.you?"\uB098":M===0?"\uBC29\uC7A5":""}</em></li>`}).join(""),ge("#botl").hidden=!_,ge("#bots").checked=p.bots;let S=ge("#mgo"),b=!p.bots&&p.players.length<2;S.disabled=!_||b,S.textContent=_?b?"\uCE5C\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911":"\uAC8C\uC784 \uC2DC\uC791":p.busy?"\uACBD\uAE30 \uC911 \xB7 \uB2E4\uC74C \uD310\uC5D0 \uAC19\uC774 \uD574\uC694":"\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uCD9C\uBC1C\uD574\uC694"}let h={...i.on,room(p){t.info=p,c(),i.on.room?.(p)},joined(p){r(""),i.on.joined?.(p)},lost(p){t.net=null,i.on.lost(p)||(o("in"),r(p))}};async function f(p,_,S){if(s)return;s=!0;let b=S.textContent;S.textContent=_,r("");let E=ge("#nick").value.trim();ts.set("mp-name",E);try{let M=await import(i.net);t.net=await p(M,{name:E}),i.racing()||o("room"),t.net.host&&t.net.setBots(!1)}catch(M){r(M.message||"\uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uD574\uC8FC\uC138\uC694.")}s=!1,S.textContent=b}let u=p=>(String(p??"").match(/\d+/)??[""])[0],m=p=>{let _=i.others.find(S=>S.digits===p.length);return _?(ts.set("mp-name",ge("#nick").value.trim()||(ts.get("mp-name")??"")),location.href=`${_.page}?room=${p}&in=1`,!0):!1};ge("#nick").value=ts.get("mp-name")??"",ge("#mpo").onclick=()=>{t.net||o("in")},ge("#mpx").onclick=()=>o("off"),ge("#mk").onclick=()=>f((p,_)=>p.host(i.game,_,h),"\uBC29\uC744 \uB9CC\uB4DC\uB294 \uC911\u2026",ge("#mk")),ge("#jn").onclick=()=>{let p=u(ge("#code").value);if(p.length!==i.game.digits){m(p)||r(`\uBC29 \uBC88\uD638 ${i.game.digits}\uC790\uB9AC\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694.`);return}f((_,S)=>_.join(i.game,p,S,h),"\uC5F0\uACB0 \uC911\u2026",ge("#jn"))},ge("#code").onkeydown=p=>{p.key==="Enter"&&ge("#jn").click()};let v=t.quit=()=>{t.net?.close(),t.net=null,t.info=null,o("in"),ge("#mk").hidden=!1};ge("#lv").onclick=v,ge("#mgo").onclick=()=>{t.net?.host&&i.start(t.net,t.info)},ge("#bots").onchange=p=>t.net?.host&&t.net.setBots(p.target.checked),ge("#inv").onclick=async()=>{let p=`${location.origin}${location.pathname}?room=${t.info.code}`,_={title:i.title,text:`\uAC19\uC774 \uD574\uC694! \uBC29 \uBC88\uD638 ${t.info.code}`,url:p};try{navigator.share?await navigator.share(_):(await navigator.clipboard.writeText(`${_.text}
${p}`),r("\uCD08\uB300 \uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694. \uCE5C\uAD6C\uC5D0\uAC8C \uBD99\uC5EC\uB123\uC5B4 \uBCF4\uB0B4\uC138\uC694."))}catch(S){S.name!=="AbortError"&&r(`\uB9C1\uD06C: ${p}`)}};let x=new URLSearchParams(location.search),d=u(x.get("room"));return o("off"),d&&!m(d)&&(o("in"),ge("#code").value=d,ge("#mk").hidden=!0,x.has("in")&&setTimeout(()=>ge("#jn").click(),0)),addEventListener("pagehide",()=>t.net?.close()),t}var z1="./net.js?v=1",O1=33,B1=270,Wh=["\uAF2C\uB9C8\uAC8C","\uAC08\uB9E4\uAE30","\uB3CC\uACE0\uB798","\uC18C\uB77C","\uBD88\uAC00\uC0AC\uB9AC","\uD3AD\uADC4","\uAC70\uBD81\uC774"],jd=["l","h","i","c","gone"],Kd=i=>i.p|jd.indexOf(i.k)<<3|(i.t??0)<<6|(i.f??0)<<8|(i.i??0)<<10|((i.a??0)&15)<<15,Qd=(i,t,e,n)=>({n:i,k:jd[t>>3&7],p:t&7,t:t>>6&3,f:t>>8&3,i:t>>10&31,a:t>>15&15,x:e,z:n});function tp(i){let t={on:!1,me:-1,names:[],id:0,at:0,off:0,bots:new Set,stat:{orders:0,got:0,gaps:0,whole:0,wait:0,lag:0}},e=ba(Math.random()*1e9|0),n=[],s=0,a=0,r=0,o=0,l=0,c=[],h=new Map,f=0,u=6,m=0,v=0,x=0,d=t.room=Jd({net:z1,game:{id:"plankssd-r1-",digits:2,v:3},others:[{digits:5,page:"./plinko-3d.html"},{digits:4,page:"./downhill.html"},{digits:6,page:"./rally.html"},{digits:3,page:"./worm.html"}],title:"\uBAA8\uB798\uC131 \uC9C0\uD0A4\uAE30",color:i.color,racing:()=>t.on,start:(y,C)=>M(y,C),how:"\uCE5C\uAD6C\uB4E4\uACFC \uAC19\uC740 \uBAA8\uB798\uC131\uC744 \uC9C0\uCF1C\uC694. \uB204\uAC00 \uBCBD\uC744 \uC313\uC73C\uBA74 \uBAA8\uB450\uC5D0\uAC8C \uB611\uAC19\uC774 \uBCF4\uC774\uACE0, \uC0AC\uB78C\uC774 \uB9CE\uC744\uC218\uB85D \uD30C\uB3C4\uB3C4 \uC138\uC838\uC694.",on:{start:E,joined(y){t.on&&i.say(`${y} \uB4E4\uC5B4\uC654\uC5B4\uC694`)},places(y,C,R){!t.on||C!==t.id||(d.net?.host?document.hidden&&t.pump():d.net&&y.length>=2&&b(y[0],y[1],y,2))},word(y,C,R){if(!t.on||C!==t.id||!y||typeof y!="object")return;let P=i.game();d.net&&(d.net.host?y.k==="o"?(S(R,y.s,y.d),document.hidden&&t.pump()):y.k==="sum"&&(t.stat.heard=(t.stat.heard??0)+1)&&h.has(y.n)&&h.get(y.n)!==y.v&&(t.stat.whole++,d.net.word(t.id,{k:"whole",to:R,s:P.save(),i:n.length-P.q.length})):y.k==="r"&&Array.isArray(y.d)?b(y.a,y.u,y.d,0):y.k==="whole"&&y.to===t.me&&(t.stat.whole++,P.load(y.s),P.q.length=0,o=y.i,h.clear()))},left(y,C){t.on&&(t.bots.add(C),i.say(`${y} \uB098\uAC14\uC5B4\uC694
\uCEF4\uD4E8\uD130\uAC00 \uC774\uC5B4\uC11C \uB3C4\uC640\uC694`))},lobby(){g()},lost(y){if(!t.on)return!1;let C=i.game();C.upTo=1/0;for(let R of C.p)R.on&&R.id!==t.me&&t.bots.add(R.id);return i.say(t.over()?y:`\uC5F0\uACB0\uC774 \uB04A\uACA8 \uB0A8\uC740 \uC2DC\uAC04\uC740
\uCEF4\uD4E8\uD130\uC640 \uD568\uAED8 \uC9C0\uCF1C\uC694`),!0}}});Object.defineProperty(t,"net",{get:()=>d.net});let p=()=>!d.net||d.net.host,_=y=>{let C=i.game();y.n=C.n,C.q.push(y),n.push([y.n,Kd(y),y.x??0,y.z??0]),t.stat.orders++},S=(y,C,R)=>{if(!(!(C>(c[y]??-1))||!Array.isArray(R)||R.length>135)){c[y]=C;for(let P=0;P+2<R.length;P+=3){if(!Number.isFinite(R[P]+R[P+1]+R[P+2]))return;let L=Qd(0,R[P],Math.round(R[P+1]),Math.round(R[P+2]));if(L.p!==y||!L.k||L.k==="gone")return;_(L)}}},b=(y,C,R,P)=>{let L=i.game(),D=(R.length-P)/4;if(t.stat.got++,y>o){t.stat.gaps++;return}for(let U=o-y;U<D;U++){let q=P+U*4;L.q.push(Qd(R[q],R[q+1],R[q+2],R[q+3])),o++}C>L.upTo&&(L.upTo=C);let F=C-f;Math.abs(F)>60?f=C:f+=F*.1,u=Math.max(u*.996,Math.min(60,f-C))};t.order=y=>{let C=[].concat(y);if(!t.on||!d.net){let R=i.game();for(let P of C)R.act(P)}else d.net.host?C.forEach(_):d.net.word(t.id,{k:"o",s:++l,d:C.flatMap(R=>[Kd(R),R.x??0,R.z??0])})},t.time=y=>(d.net&&(t.off=d.net.host?0:d.net.off),((y??performance.now())+t.off-t.at)/1e3);function E(y){t.on=!0,t.me=y.me,t.names=y.names.map(String),t.id=y.id,t.at=y.at,t.level=y.level,n=[],s=o=l=0,c=[],h=new Map,f=0,u=6,v=0,m=performance.now(),t.bots=new Set(y.names.map((C,R)=>R).filter(C=>C>=y.humans)),d.show("room"),i.enter({seed:y.seed,humans:y.humans,bots:y.names.length-y.humans,me:y.me,level:y.level}),p()||(i.game().upTo=0)}function M(y=d.net,C=d.info){let R=C.players,P=C.bots?Math.max(R.length,Math.min(8,R.length+3)):R.length,L={},D=Array.from({length:P},(U,q)=>{let k=R[q]?.name;return k?(L[k]=(L[k]??0)+1,L[k]>1?k.slice(0,5)+L[k]:k):Wh[(q-1)%7]}),F={id:1+Math.floor(Math.random()*1e6),seed:Math.floor(Math.random()*1e9),names:D,humans:R.length,level:i.level(),at:y.now()+3600};y.start(F),E({...F,me:0})}t.steps=y=>{let C=i.game(),R=Math.min(1.5,Math.max(0,(y-m)/1e3));m=y;let P=t.time(y);if(p()){if(d.net===null&&t.on){f+=R*90;let U=Math.min(24,Math.floor(f-C.n));return f-C.n>24&&(f=C.n+24),Math.max(0,U)}if(P<0)return f=0,0;f+=R*90;let F=Math.floor(f-C.n);return F>90?(f=C.n+90,90):Math.max(0,F)}if(C.upTo<=0)return 0;f+=R*90;let L=Math.min(C.upTo,Math.floor(f-u-2)),D=Math.max(0,L-C.n);return t.stat.wait=C.upTo-C.n,t.stat.lag=f-C.n,Math.min(D,30+(D>200?60:0))},t.stepped=()=>{let y=i.game();if(y.n%B1)return;let C=y.sum();h.set(y.n,C),h.size>8&&h.delete(h.keys().next().value),d.net&&!d.net.host&&y.n>v&&(v=y.n,d.net.word(t.id,{k:"sum",n:y.n,v:C}))},t.help=()=>{if(!t.on||!p())return;let y=i.game();if(!y.done)for(let C of t.bots){let R=y.p[C];if(!R?.on)continue;let P=Pr(y,R,.45,e);if(P)for(let L of P)d.net?_(L):y.act(L)}},t.pump=()=>{let y=performance.now(),C=d.net,R=i.game();if(!(!t.on||!C)&&(document.hidden&&i.run?.(),!!C.host)){if(y-r>=O1-4){r=y;let P=n.length;for(;P>0&&n[P-1][0]>R.n-42&&n.length-P<120;)P--;let L=new Float32Array(2+(n.length-P)*4);L[0]=P,L[1]=R.n;for(let D=P,F=2;D<n.length;D++)for(let U of n[D])L[F++]=U;C.cast(t.id,()=>L)}y-a>220&&(a=y,C.word(t.id,{k:"r",a:s,u:R.n,d:n.slice(s).flat()}),s=n.length)}},t.over=()=>i.game().done;function g(){t.on=!1,t.me=-1,i.exit(),d.show(d.net?"room":"in")}return t.back=()=>{let y=d.net?.host;if(!t.over()&&d.net&&performance.now()-x>2500){x=performance.now(),i.say(y?`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74
\uBAA8\uB450 \uBC29\uC73C\uB85C \uB3CC\uC544\uAC00\uC694`:`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74
\uBC29\uC5D0\uC11C \uB098\uAC00\uC694`,2.4);return}y?(d.net.lobby(),g()):t.over()&&d.net?g():(g(),d.quit())},t.home=()=>{d.net?.host&&d.net.lobby(),g()},t.again=()=>{d.net?.host?M():d.net||g()},t.words=y=>{let C=d.net?.host;return d.net?C?["\uBC29\uC73C\uB85C",y?"\uB2E4\uC74C \uB2E8\uACC4":"\uB2E4\uC2DC \uD558\uAE30",!0]:["\uBC29\uC73C\uB85C","\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uACC4\uC18D",!1]:["\uCC98\uC74C\uC73C\uB85C","\uCE5C\uAD6C \uBC29 \uCC3E\uAE30",!0]},t}function ep(i,t,e){let n=document.createElement("canvas"),s=512,a=64;n.width=s,n.height=a*8;let r=n.getContext("2d");r.textAlign="center",r.textBaseline="middle";let o=new jr(n),l=new Ye(1,1),c=new _n;o.anisotropy=4,c.index=l.index,c.setAttribute("position",l.attributes.position),c.setAttribute("uv",l.attributes.uv);let h=new on(new Float32Array(32),4),f=new on(new Float32Array(32),4);for(let v=0;v<8;v++){let x=new ce(t[v]);f.setXYZW(v,x.r,x.g,x.b,2)}c.setAttribute("p",h),c.setAttribute("c",f),c.instanceCount=8;let u=v=>{r.clearRect(0,0,s,a*8),r.fillStyle="#fff",r.font='800 37px system-ui,"Noto Sans KR",Arial,sans-serif';for(let x=0;x<8;x++){let d=String(v[x]??"");r.fillText(d,s/2,x*a+33),f.setW(x,Math.min(7.6,Math.max(1.7,r.measureText(d).width/a+.7)))}f.needsUpdate=o.needsUpdate=!0};u(e);let m=new ae(c,new ve({uniforms:{map:{value:o},k:{value:.03}},transparent:!0,depthWrite:!1,toneMapped:!1,blendSrcAlpha:Xn,blendDstAlpha:ni,blending:cn,vertexShader:"attribute vec4 p,c; uniform float k; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ w=c.w; q=(uv-.5)*vec2(w,1.); u=vec2(.5+q.x/8.,1.-(float(gl_InstanceID)+.5-q.y)/8.); col=c.rgb; float h=step(5.,p.w); a=p.w-h*10.; vec4 m=viewMatrix*vec4(p.xyz,1.); m.xy+=position.xy*vec2(w,1.)*max(.34,-m.z*k)*(1.+.25*h); gl_Position=a>.01?projectionMatrix*m:vec4(2.,2.,2.,1.); }",fragmentShader:"uniform sampler2D map; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ vec2 d=abs(q)-vec2(w*.5-.44,0.); float r=length(max(d,0.))-.36, f=smoothstep(.03,0.,r), b=smoothstep(.03,0.,abs(r+.02)-.022), t=texture2D(map,u).a; gl_FragColor=vec4(mix(col*.45,vec3(.9),max(b*.8,t)),f*a*.90); }"}));return m.frustumCulled=!1,m.renderOrder=30,i.add(m),{mesh:m,names:u,set(v,x,d,p,_,S){h.setXYZW(v,x,d,p,_>.01&&S?_+10:_)},end(v){h.needsUpdate=!0,m.material.uniforms.k.value=v}}}function np(){let i=null,t,e={},n=!0,s=0,a=0,r=0,o=(x,d)=>{let p=i.createBuffer(1,i.sampleRate*x,i.sampleRate);return d(p.getChannelData(0)),p},l=(x,d,p,_,S=0)=>{let b=i.createBufferSource();b.buffer=x,b.loop=!0;let E=i.createBiquadFilter();E.type=d,E.frequency.value=p,E.Q.value=_;let M=i.createGain(),g=i.createStereoPanner?.();return M.gain.value=0,b.connect(E).connect(M),g?(g.pan.value=S,M.connect(g).connect(t)):M.connect(t),b.start(0,Math.random()*2),{l:E,g:M,p:g}},c=(x,d,p=.08)=>x.setTargetAtTime(d,i.currentTime,p),h=Math.random;function f(){if(i){i.state!=="running"&&i.resume();return}let x=window.AudioContext||window.webkitAudioContext;if(!x)return;try{i=new x}catch{return}t=i.createGain(),t.gain.value=n?.8:0;let d=i.createDynamicsCompressor();d.threshold.value=-15,d.ratio.value=4;let p=i.createBiquadFilter();p.type="highpass",p.frequency.value=45,t.connect(p).connect(d).connect(i.destination),e.white=o(3,_=>{for(let S=0;S<_.length;S++)_[S]=h()*2-1}),e.pink=o(5,_=>{let S=0,b=0,E=0,M=0;for(let y=0;y<_.length;y++){let C=h()*2-1;S=.997*S+C*.03,b=.963*b+C*.093,E=.57*E+C*.3,_[y]=S+b+E+C*.12,M+=_[y]*_[y]}M=.28/Math.sqrt(M/_.length);let g=5e3;for(let y=0;y<_.length;y++)_[y]*=M;for(let y=0;y<g;y++)_[y]=_[y]*y/g+_[_.length-g+y]*(1-y/g)}),e.brown=o(4,_=>{let S=0;for(let M=0;M<_.length;M++)S=(S+(h()*2-1)*.06)*.996,_[M]=S;let b=0;for(let M of _)b+=M*M;b=.25/Math.sqrt(b/_.length);for(let M=0;M<_.length;M++)_[M]*=b;let E=4e3;for(let M=0;M<E;M++)_[M]=_[M]*M/E+_[_.length-E+M]*(1-M/E)}),e.far=l(e.pink,"lowpass",520,.3),e.wash=l(e.pink,"bandpass",900,.4,.2),e.hiss=l(e.white,"bandpass",4200,.5,-.2),e.deep=l(e.brown,"lowpass",140,.6),e.dig=l(e.white,"bandpass",1500,.8)}let u=(x,{t:d=0,len:p=.4,f0:_=800,f1:S=300,q:b=1,g:E=.5,pan:M=0,type:g="bandpass",att:y=.02})=>{if(!i)return;let C=i.currentTime+d,R=i.createBufferSource(),P=i.createBiquadFilter(),L=i.createGain(),D=i.createStereoPanner?.();R.buffer=x,P.type=g,P.Q.value=b,P.frequency.setValueAtTime(_,C),P.frequency.exponentialRampToValueAtTime(S,C+p),L.gain.setValueAtTime(1e-4,C),L.gain.exponentialRampToValueAtTime(Math.max(2e-4,E),C+y),L.gain.exponentialRampToValueAtTime(1e-4,C+p),R.connect(P).connect(L),D?(D.pan.value=M,L.connect(D).connect(t)):L.connect(t),R.start(C,h()*1.4,p+.05)},m=(x,{t:d=0,len:p=.3,g:_=.2,f1:S=x,type:b="sine",att:E=.005})=>{if(!i)return;x=Math.min(x,17e3),S=Math.min(S,17e3);let M=i.currentTime+d,g=i.createOscillator(),y=i.createGain();g.type=b,g.frequency.setValueAtTime(x,M),g.frequency.exponentialRampToValueAtTime(S,M+p),y.gain.setValueAtTime(1e-4,M),y.gain.exponentialRampToValueAtTime(Math.max(2e-4,_),M+E),y.gain.exponentialRampToValueAtTime(1e-4,M+p),g.connect(y).connect(t),g.start(M),g.stop(M+p+.05)},v=(x,d=0,p=.2,_=.5)=>{m(x,{t:d,len:_,g:p,type:"sine",att:.003}),m(x*3.93,{t:d,len:_*.28,g:p*.28,att:.002}),m(x*9.2,{t:d,len:_*.1,g:p*.08,att:.001})};return{start:f,get on(){return n},toggle(){return n=!n,i&&c(t.gain,n?.8:0,.05),n},quiet(){if(i)for(let x of["far","wash","hiss","deep","dig"])c(e[x].g.gain,0,.4)},sea(x,d,p,_){if(!i)return;let S=.8+.2*Math.sin(i.currentTime*.53)+.12*Math.sin(i.currentTime*1.3);c(e.far.g.gain,.3*S+.46*x,.15),c(e.far.l.frequency,900+900*x,.15),c(e.wash.g.gain,.12*S+.95*x+.62*d,.12),c(e.wash.l.frequency,780+900*d+300*x,.12),c(e.hiss.g.gain,.022+.2*d+.2*p+.05*x,.15),c(e.hiss.l.frequency,3400+2600*p,.2),c(e.deep.g.gain,.06+.8*x,.1),e.wash.p&&c(e.wash.p.pan,_*.6,.2)},work(x,d,p){if(i){if(r+=p,!d){c(e.dig.g.gain,0,.05);return}if(x>1)c(e.dig.g.gain,0,.03),r>.33&&(r=0,u(e.brown,{len:.12,f0:420,f1:120,q:.8,g:1.5,type:"lowpass",att:.003}),u(e.white,{len:.07,f0:1500,f1:700,q:.8,g:.75,att:.002}));else{let _=x?.62:.7,S=Math.max(0,Math.sin(i.currentTime%_/_*Math.PI));c(e.dig.g.gain,(x?.62:.42)*S*S*(.8+.4*h()),.02),c(e.dig.l.frequency,(x?1150:2300)+900*S,.03)}}},shell(x){let d=performance.now();s=d-a<1200?Math.min(7,s+1):0,a=d;let p=[659,740,831,988,1109,1319,1480,1661][s];v(p,0,.26,.6),v(p*1.5,.07,.2,.7),x>1&&v(p*2,.14,.16,.8)},block(x=0,d=0,p=1){let _=[392,440,494,587,659,784,880,988],S=_[Math.min(7,x%14<8?x%14:14-x%14)];u(e.brown,{len:.12,f0:380,f1:110,q:.8,g:1.5*p,type:"lowpass",att:.003,pan:d}),u(e.white,{len:.05,f0:1900,f1:900,q:.9,g:.4*p,att:.002,pan:d}),v(S,.01,.17*p,.3)},crumble(x){for(let d=0;d<5;d++)u(e.white,{t:d*.05*h(),len:.09,f0:900+900*h(),f1:350,q:1,g:.22,pan:x,att:.004})},stud(x){for(let d=0;d<3;d++){let p=d*.045+.02*h();v(1050+900*h(),p,.11,.06),u(e.white,{t:p,len:.03,f0:3200,f1:1500,q:1.6,g:.36,att:.001,pan:x})}u(e.brown,{t:.05,len:.08,f0:420,f1:150,q:.8,g:.9,type:"lowpass",att:.003,pan:x})},sun(){[523,659,784,988,1175,1568].forEach((x,d)=>{m(x,{t:d*.1,len:1.3-d*.12,g:.09,att:.1}),v(x*2,.05+d*.1,.07,.9)}),u(e.white,{len:1.5,f0:1800,f1:5200,q:.7,g:.16,att:.7})},hit(x){u(e.brown,{len:.09,f0:700,f1:180,q:.9,g:2.4,type:"lowpass",att:.002,pan:x}),u(e.white,{len:.035,f0:3200,f1:1600,q:2,g:.5,att:.001,pan:x}),v(523,0,.13,.12)},gem(x){[659,831,988,1319,1661].slice(0,x>5?5:4).forEach((d,p)=>{v(d,p*.075,.24,.9),m(d*2,{t:p*.075,len:.6,g:.05})})},place(x){let d=(p=1.4)=>u(e.brown,{len:.16,f0:300,f1:90,q:.7,g:p,type:"lowpass",att:.004});if(x==="stone"||x==="tetra")u(e.white,{len:.28,f0:500,f1:1400,q:.8,g:.14,att:.2}),u(e.brown,{t:.29,len:.42,f0:220,f1:50,q:.7,g:3,type:"lowpass",att:.003}),u(e.white,{t:.29,len:.16,f0:900,f1:300,q:.7,g:.45,att:.003});else if(x==="fence")[196,185,208,174,196].forEach((p,_)=>{v(p,.1+_*.15,.42,.22),u(e.white,{t:.1+_*.15,len:.05,f0:1500,f1:600,q:1,g:.3,att:.002})});else if(x==="tower"){u(e.white,{len:.3,f0:700,f1:1900,q:.8,g:.24,att:.1});for(let p of[.34,.5,.66])u(e.brown,{t:p,len:.14,f0:420,f1:110,q:.7,g:2.2,type:"lowpass",att:.003});u(e.white,{t:.78,len:.5,f0:1300,f1:2800,q:.7,g:.2,att:.16}),v(784,1,.18,.5)}else if(x==="coral")[523,622,784,932].forEach((p,_)=>m(p,{t:_*.06,len:.16,g:.16,f1:p*1.35,att:.01}));else if(x==="sponge")u(e.pink,{len:.3,f0:380,f1:900,q:1.6,g:2.3,att:.06}),u(e.pink,{t:.22,len:.2,f0:800,f1:340,q:1.6,g:1.9,att:.03});else if(x==="duck")m(720,{len:.12,g:.2,f1:1150,type:"triangle"}),m(1150,{t:.13,len:.16,g:.16,f1:640,type:"triangle"}),d();else if(x==="penguin"){for(let[p,_]of[[0,520],[.16,590]])m(_,{t:p,len:.13,g:.1,f1:_*.82,type:"sawtooth",att:.012}),m(_*1.5,{t:p,len:.11,g:.05,f1:_*1.2,type:"square",att:.012});d()}else if(x==="whale")m(210,{len:1.1,g:.3,f1:330,att:.18}),m(422,{t:.05,len:.9,g:.07,f1:655,att:.2}),m(330,{t:1,len:.9,g:.24,f1:180,att:.12}),u(e.white,{len:.5,f0:900,f1:400,q:.6,g:.4,att:.02});else if(x==="turtle")v(294,0,.3,.3),v(262,.14,.3,.35),d();else if(x==="squid")[300,380,330].forEach((p,_)=>m(p,{t:_*.09,len:.12,g:.2,f1:p*1.6,att:.02}));else if(x==="pit"){for(let p=0;p<6;p++)u(e.white,{t:p*.05,len:.07,f0:2200+900*h(),f1:900,q:1.2,g:.28,att:.004});d(1.8)}else if(x==="net")u(e.pink,{len:.34,f0:900,f1:300,q:.9,g:1.5,att:.1}),u(e.brown,{t:.3,len:.2,f0:380,f1:120,q:.7,g:2,type:"lowpass",att:.006});else if(x==="reed"){for(let p=0;p<7;p++)u(e.white,{t:p*.05,len:.09,f0:3200+1500*h(),f1:1800,q:1.4,g:.26,att:.012});v(659,.08,.16,.4),d(1)}else x==="lamp"?(v(1047,.05,.16,.9),v(1568,.16,.13,1.1),d(1)):(v(622,0,.24,.3),v(932,.08,.2,.6),d(1))},grow(x){(x>2?[523,659,784,1047,1319]:[523,659,784,1047]).forEach((p,_)=>{v(p,_*.07,.24,.7),m(p,{t:_*.07,len:.35,g:.06,type:"triangle"})}),u(e.white,{len:.5,f0:700,f1:3e3,q:1,g:.16,att:.2})},heal(){[523,659,784,1047].forEach((x,d)=>v(x,d*.07,.24,.8)),u(e.white,{len:.7,f0:900,f1:3e3,q:.9,g:.22,att:.2})},dome(){[440,554,659,880,1109].forEach((x,d)=>m(x,{t:d*.05,len:1.5-d*.1,g:.1,f1:x*1.02,att:.12})),m(180,{len:.7,g:.24,f1:520,att:.05})},burst(){u(e.white,{len:.1,f0:3400,f1:1600,q:.8,g:.6,att:.001}),m(1300,{len:.12,g:.12,f1:420});for(let x=0;x<6;x++)v(1200+900*h(),.06+.4*h(),.06,.3)},ebb(){u(e.pink,{len:3.2,f0:1500,f1:260,q:.6,g:1,att:.5}),[880,784,659,587,494].forEach((x,d)=>m(x,{t:.1+d*.16,len:.9,g:.08,att:.03}))},trap(x){for(let d=0;d<5;d++)u(e.white,{t:d*.03,len:.06,f0:2400,f1:900,q:1.2,g:.32,att:.003,pan:x});m(520,{len:.3,g:.16,f1:130,type:"triangle"}),u(e.brown,{t:.26,len:.16,f0:260,f1:80,q:.7,g:1.9,type:"lowpass",att:.003,pan:x})},squirt(x){u(e.white,{len:.24,f0:1500,f1:3800,q:1.4,g:.95,att:.02,pan:x}),u(e.white,{t:.26,len:.14,f0:2600,f1:900,q:.8,g:.75,att:.004,pan:x}),m(420,{len:.1,g:.1,f1:900})},grab(x){m(240,{len:.16,g:.24,f1:560,att:.02}),u(e.pink,{len:.16,f0:500,f1:1100,q:2,g:.7,att:.02,pan:x})},throw_(x){u(e.white,{len:.34,f0:600,f1:2400,q:1.2,g:.66,att:.12,pan:x}),m(560,{len:.3,g:.14,f1:1200,type:"triangle"}),u(e.white,{t:.55,len:.3,f0:1500,f1:500,q:.6,g:.4,att:.01,pan:x})},pearl(){v(1319,0,.13,.7),v(1976,.07,.1,.8)},breath(x){u(e.white,{len:.55,f0:2600,f1:5200,q:.8,g:.66,att:.2,pan:x})},ice(x){for(let d=0;d<9;d++)v(1568+1400*h(),d*.035,.09,.5);u(e.white,{len:.22,f0:5200,f1:2600,q:1.5,g:.34,att:.003,pan:x})},crack(x){for(let d=0;d<7;d++)u(e.white,{t:.25*h(),len:.04,f0:3600+1500*h(),f1:2e3,q:2.5,g:.42,att:.001,pan:x});v(1245,.05,.1,.3),u(e.white,{t:.2,len:.35,f0:1500,f1:600,q:.6,g:.35,att:.02,pan:x})},gulp(x){m(130,{len:.9,g:.38,f1:320,att:.1}),u(e.pink,{len:1.6,f0:300,f1:900,q:.9,g:1.1,att:.4,pan:x})},spout(x){u(e.white,{len:1.9,f0:1400,f1:3e3,q:.6,g:.62,att:.08,pan:x}),m(260,{len:.8,g:.2,f1:420,att:.08})},bang(x,d=1){u(e.brown,{t:.05,len:.9,f0:260,f1:45,q:.6,g:2.4*d,type:"lowpass",att:.004,pan:x});for(let p=0;p<14;p++)u(e.white,{t:.3+.9*h(),len:.03,f0:3e3+2500*h(),f1:2e3,q:2,g:.16,att:.001,pan:x})},kept(){[784,988,1175].forEach((x,d)=>v(x,d*.08,.26,.7))},no(){v(233,0,.3,.2),v(208,.09,.3,.2)},tap(){v(880,0,.12,.12)},crab(x=0){for(let d=0;d<7;d++)u(e.white,{t:d*.055+.02*h(),len:.03,f0:2600+800*h(),f1:1700,q:3,g:.5,pan:x,att:.002})},shoo(x){if(x){u(e.brown,{len:.7,f0:300,f1:50,q:.6,g:3,type:"lowpass",att:.004}),[523,784,1047,1319].forEach((d,p)=>v(d,.12+p*.08,.26,.9));return}for(let d=0;d<9;d++)u(e.white,{t:d*.032,len:.025,f0:3e3,f1:1800,q:3,g:.42,att:.002});v(784,.05,.22),v(1175,.13,.22)},wave(x){x?([147,147,196].forEach((d,p)=>{m(d,{t:p*.34,len:.9,g:.34,type:"triangle",att:.03}),m(d*2.01,{t:p*.34,len:.6,g:.1,type:"sawtooth",att:.03})}),u(e.brown,{len:2.4,f0:60,f1:190,q:.6,g:2.4,type:"lowpass",att:1.2})):(v(392,0,.26,.9),v(523,.16,.26,1))},splash(x,d){u(e.white,{len:.35+.4*x,f0:1800,f1:600,q:.5,g:.85*x,pan:d,att:.02}),u(e.brown,{len:.4,f0:240,f1:60,q:.6,g:1.7*x,type:"lowpass",att:.01,pan:d})},fall(x){u(e.brown,{len:1.5,f0:260,f1:38,q:.5,g:3.2*x,type:"lowpass",att:.02});for(let d=0;d<22;d++)u(e.white,{t:.02+1.1*h()*h(),len:.05+.1*h(),f0:600+1900*h(),f1:300,q:1.2,g:.42*x,pan:h()*1.4-.7,att:.004})},snap(){for(let x of[0,.05,.13])u(e.white,{t:x,len:.06,f0:2200,f1:700,q:1.6,g:.9,att:.001}),v(150+60*h(),x,.4,.14)},gull(x=1,d=0){if(!i)return;let p=i.currentTime,_=2+(h()*3|0),S=1150+250*h();for(let b=0;b<_;b++){let E=p+b*(.3+.05*h()),M=i.createOscillator(),g=i.createOscillator(),y=i.createGain(),C=i.createBiquadFilter(),R=i.createGain(),P=i.createStereoPanner?.(),L=.2+.07*h(),D=S*(1-.03*b);M.type="sawtooth",M.frequency.setValueAtTime(D*.78,E),M.frequency.exponentialRampToValueAtTime(D*1.12,E+.05),M.frequency.exponentialRampToValueAtTime(D*.7,E+L),g.frequency.value=62,y.gain.value=60,g.connect(y).connect(M.frequency),C.type="bandpass",C.frequency.value=D*2.1,C.Q.value=1.7,R.gain.setValueAtTime(1e-4,E),R.gain.exponentialRampToValueAtTime(.36*x,E+.03),R.gain.exponentialRampToValueAtTime(1e-4,E+L+.03),M.connect(C).connect(R),P?(P.pan.value=d,R.connect(P).connect(t)):R.connect(t),M.start(E),g.start(E),M.stop(E+L+.08),g.stop(E+L+.08)}},beep(x){v(x?1047:523,0,.34,x?.9:.25)},tick(){v(988,0,.18,.1)},win(){[392,523,659,784,659,784,1047].forEach((x,d)=>{v(x,d*.13,.34,1.1),m(x/2,{t:d*.13,len:.5,g:.07,type:"triangle"})}),[523,659,784].forEach(x=>m(x,{t:.95,len:2.4,g:.07,type:"triangle",att:.1}))},lose(){[392,370,330,247].forEach((x,d)=>v(x,d*.26,.34,1)),m(98,{t:.8,len:1.8,g:.2,type:"triangle",att:.1})}}}var At=i=>document.querySelector(i),ss=/[?&]test/.test(location.search),k1=ss||location.hostname==="localhost",Oi=(i=0,t=0,e=0)=>new G(i,t,e),kt=Math.random,Jn=await Zd(At("#c"),"./castle/",ss),{cam:He,renderer:ic,lens:Jh,maps:es,spray:he,ground:H1,glow:sn,lines:Jl}=Jn,Tt=np(),tc=Math.min(devicePixelRatio,2),hi=1,ui=1,Zn=tc,Kh=4;function Lr(){hi=innerWidth,ui=innerHeight,ic.setPixelRatio(Zn),ic.setSize(hi,ui,!1),Jn.size(Math.round(hi*Zn),Math.round(ui*Zn)),He.aspect=hi/ui,He.updateProjectionMatrix(),ft.first=!0}var au=["\uB098",...Wh],ws=au,at=null,Ae="lobby",Na=0,Qh=0,kn=1,ns=Math.max(1,+(ts.get("cs-best")??1)||1),jh=ep(Jn.scene,wa,ws),Dr=i=>i===at.me,Fn=()=>at.p[at.me],Ee=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Tn=i=>{ss||navigator.vibrate?.(i)},Ss=At("#c"),Mi=new Map,X={tab:0,tool:0,item:-1,id:null,x:ee,z:0,L:null,ghost:!1,sent:null,seen:!1},qh=new ra,ip=new Bt,gp=Oi(),Xh=Oi(),ci=null,is=1;function V1(i,t,e=gp){ip.set(i/hi*2-1,1-t/ui*2),qh.setFromCamera(ip,He);let n=qh.ray.origin,s=qh.ray.direction,a=at.s;if(s.y>-.03)return null;let r=.2;for(let o=0;o<7;o++){let l=(r-n.y)/s.y,c=n.x+s.x*l,h=n.z+s.z*l,f=at.at(c,h);r+=(Math.max(a.b[f],0)-r)*.7,e.set(c,r,h)}return e}var G1=58,sc=(i,t)=>V1(i.clientX,i.clientY-(t&&i.pointerType==="touch"?G1:0)),Ir=(i,t,e)=>(Xh.set(i,t,e).project(He),[(Xh.x*.5+.5)*hi,(.5-Xh.y*.5)*ui]),sp=(i,t,e,n,s=.08)=>{let a=n*n,r=null;for(let o of i){let[l,c]=Ir(o.x,at.s.b[at.at(o.x,o.z)]+s,o.z),h=o.k===2?.35:1,f=((l-t)**2+(c-e)**2)*h;f<a&&(a=f,r=o)}return r},zi=i=>ye.order(i),fi=i=>Math.round(i*100),rc=i=>{X.x=Ie(i.x,-4.5+.25,-4.5+8.75),X.z=Ie(i.z,X.item>=0&&Ne[X.item].sea?-4.55:-4.2,3.7)},Ur=()=>X.item>=0?Ne[X.item]:null,lc=()=>X.item>=0&&Ne[X.item].up?at.over(X.item,X.x,X.z):null,Ua=()=>{let i=lc();return i?Ma(i):Ur()?.c??0},ac=()=>{let i=Ur();return!!i&&!i.free&&Fn().shells>=Ua()&&(!!lc()||at.free(X.item,X.x,X.z))},xp=()=>{let i=Math.atan2(X.z-Nt,X.x-ee)+Math.PI/2;return(Math.round(i/(Math.PI/8))%16+16)%16};Ss.addEventListener("pointerdown",i=>{if(Tt.start(),Ae!=="play"||ft.end)return;Mi.set(i.pointerId,{x:i.clientX,y:i.clientY});try{Ss.setPointerCapture(i.pointerId)}catch{}if(Mi.size===2){_p(!1);let[s,a]=[...Mi.values()];ci={d:Math.hypot(s.x-a.x,s.y-a.y),x:(s.x+a.x)/2,y:(s.y+a.y)/2,far:is,vx:ft.x,vz:ft.z};return}if(Mi.size>2||X.id!==null)return;X.id=i.pointerId,X.x0=i.clientX,X.y0=i.clientY,X.wait=!1;let t=i.pointerType==="touch"?40:28,e=sp(at.crabs.filter(s=>s.st<4),i.clientX,i.clientY,t),n=e?null:sp(at.shells,i.clientX,i.clientY,t*.8,.03);if(e||n){let s=e??n;zi({k:"h",p:at.me,x:fi(s.x),z:fi(s.z)}),X.wait=!0,Tn(8);return}vp(i)});function vp(i){if(X.item>=0){if(Ur().free)return;let e=sc(i,!0);if(!e)return;rc(e),X.ghost=!0;return}let t=sc(i);t&&(rc(t),X.L=[[X.x,X.z]],X.way=0,Tn(6))}Ss.addEventListener("pointermove",i=>{let t=Mi.get(i.pointerId);if(!t){if(i.pointerType==="mouse"&&Ae==="play"&&!ft.end){X.mouse=!0;let n=sc(i);n&&rc(n)}return}if(t.x=i.clientX,t.y=i.clientY,ci&&Mi.size>=2){let[n,s]=[...Mi.values()],a=Math.hypot(n.x-s.x,n.y-s.y),r=2*Math.tan(ft.fov*Math.PI/360)*ft.d/ui,o=ft.mode===2?1:-1;is=Ie(ci.far*ci.d/Math.max(40,a),.36,1.25),ft.x=Ie(ci.vx-o*((n.x+s.x)/2-ci.x)*r,-3.2,3.2),ft.z=Ie(ci.vz-o*((n.y+s.y)/2-ci.y)*r*1.3,-3.2,3.2);return}if(i.pointerId!==X.id)return;if(X.wait){if(Math.hypot(i.clientX-X.x0,i.clientY-X.y0)<20)return;X.wait=!1,vp({clientX:X.x0,clientY:X.y0,pointerType:i.pointerType})}let e=sc(i,X.item>=0);if(e&&(rc(e),X.L)){let n=X.L.at(-1),s=Math.hypot(X.x-n[0],X.z-n[1]);s>.05&&X.way<5&&(X.L.push([X.x,X.z]),X.way+=s)}});function tu(i){let t=i;for(let o=0;o<2&&t.length>3;o++)t=t.map((l,c)=>c&&c<t.length-1?[(t[c-1][0]+2*l[0]+t[c+1][0])/4,(t[c-1][1]+2*l[1]+t[c+1][1])/4]:l);let e=Gh(t),n=Math.round(Ie(e/.14,1,38)),s=[t[0]],a=0,r=0;for(let o=1;o<=n;o++){let l=e*o/n;for(;a+2<t.length&&r+Math.hypot(t[a+1][0]-t[a][0],t[a+1][1]-t[a][1])<l;)r+=Math.hypot(t[a+1][0]-t[a][0],t[a+1][1]-t[a][1]),a++;let c=Math.hypot(t[a+1][0]-t[a][0],t[a+1][1]-t[a][1])||1,h=Ie((l-r)/c,0,1);s.push([t[a][0]+(t[a+1][0]-t[a][0])*h,t[a][1]+(t[a+1][1]-t[a][1])*h])}return s}function _p(i){let t=X.L;X.L=null;let e=t&&i&&X.tool===3?Gs(t.length>1?tu(t):t)-Fn().shells:0;if(e>0)Tt.no(),Tn([12,40,12]),be(`\uC870\uAC1C\uAC00 ${e}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);else if(t&&i){let n=Gh(t),s=n<.12?[t[0]]:tu(t),a=X.tool,r=s.map(([o,l],c)=>({k:"l",p:at.me,t:a,f:c===0?0:c===s.length-1?2:1,x:fi(o),z:fi(l)}));s.length===1&&r.push({...r[0],f:2}),zi(r),X.sent={P:s,t:a,at:performance.now(),n:Fn().jobs.length},X.seen=!0,Tt.tap(),Tn(12),iu=0}if(X.ghost&&i){let n=Ur(),s=Ua(),a=Fn();ac()?(zi({k:"i",p:at.me,i:X.item,x:fi(X.x),z:fi(X.z),a:n.k==="fence"?xp():0}),X.put=(X.put??0)+1,a.shells-(ye.on&&!ye.net?.host?s:0)<n.c&&setTimeout(()=>{X.item>=0&&Ae==="play"&&Fn().shells<Ne[X.item].c&&Nr(0)},700)):(Tt.no(),Tn([12,40,12]),a.shells<s?be(`\uC870\uAC1C\uAC00 ${s-a.shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2):n.sea?be("\uBC14\uB2E4 \uC704\uC5D0 \uB193\uC544 \uC8FC\uC138\uC694",1.2):be("\uC5EC\uAE30\uB294 \uC790\uB9AC\uAC00 \uC5C6\uC5B4\uC694",1.1))}X.ghost=!1,X.id=null}var yp=i=>{if(Mi.delete(i.pointerId)){if(ci){Mi.size||(ci=null);return}i.pointerId===X.id&&(X.wait?(X.wait=!1,X.id=null):_p(i.type==="pointerup"))}};Ss.addEventListener("pointerup",yp);Ss.addEventListener("pointercancel",yp);Ss.addEventListener("contextmenu",i=>i.preventDefault());Ss.addEventListener("wheel",i=>{Ae==="play"&&(i.preventDefault(),is=Ie(is*Math.exp(i.deltaY*.0012),.36,1.25))},{passive:!1});var cc=()=>{Mi.clear(),ci=null,X.ghost=!1,X.L=null,X.wait=!1,X.id=null};addEventListener("blur",cc);var Mp=["\uBAA8\uB798","\uBB3C\uB9C9\uC774","\uB3D9\uBB3C","\uB3C4\uAD6C","\uB9C8\uBC95"],ec=[["\uC313\uAE30","\uAE0B\uACE0 \uB5BC\uBA74 \uADF8 \uC790\uB9AC\uC5D0 \uBCBD\uC774 \uC313\uC5EC\uC694","\uAE4E\uC778 \uC131\uBCBD\uC5D0 \uADF8\uC73C\uBA74 \uB2E4\uC2DC \uACE0\uCCD0\uC694"],["\uD30C\uAE30","\uBAA8\uB798\uB97C \uD30C\uC694. \uBC18\uC9DD\uC774\uB294 \uACF3\uC5D4 \uC870\uAC1C\uAC00 \uC788\uC5B4\uC694","\uBCBD \uC55E\uC744 \uD30C\uBA74 \uBB3C\uC774 \uB35C \uC62C\uB77C\uC640\uC694"],["\uB2E4\uC9C0\uAE30","\uBCBD\uC744 \uB450\uB4DC\uB824\uC11C \uC544\uC8FC \uB2E8\uB2E8\uD558\uAC8C \uB9CC\uB4E4\uC5B4\uC694","\uADF8\uB0E5 \uB46C\uB3C4 \uBCBD\uC740 20\uCD08\uCBE4 \uC9C0\uB098\uBA74 \uAD73\uC5B4\uC694"],["\uC870\uC57D\uB3CC","\uBCBD\uC5D0 \uBD99\uC774\uBA74 \uD30C\uB3C4\uB97C \uB300\uC2E0 \uB9DE\uC544 \uC918\uC694","\uBCBD\uC744 \uB530\uB77C \uADF8\uC5B4\uC694 \xB7 50cm\uC5D0 \uC870\uAC1C 1\uAC1C",29]],W1={net:30,reed:31,sun:32},hc=i=>`<i class="ic" style="--x:${(i%8*100/7).toFixed(2)}%;--y:${((i>>3)*100/4).toFixed(2)}%"></i>`,bp=At("#info"),Yh=At("#ops"),Ba=[];At("#tabs").innerHTML=Mp.map((i,t)=>`<button class="tab" aria-label="${i}">${hc(24+t)}<span>${i}</span></button>`).join("");At("#purse").insertAdjacentHTML("afterbegin",hc(22));var Sp=[...document.querySelectorAll(".tab")];document.querySelectorAll("[data-ic]").forEach(i=>{i.outerHTML=hc(+i.dataset.ic)});function Nr(i,t){X.tab=i;let e=Ne.map((n,s)=>({...n,i:s,ic:W1[n.k]??s+3})).filter(n=>n.tab===i);i||e.unshift(...ec.map(([n,,,s],a)=>({n,i:a,sand:!0,ic:s??a,c:s?1:0}))),Yh.innerHTML=e.map(n=>`<button class="op" aria-label="${n.n}${n.c?`, \uC870\uAC1C ${n.c}\uAC1C`:""}">${hc(n.ic)}${n.c?`<u>${n.c}</u>`:`<em>${n.n}</em>`}</button>`).join(""),Ba=[...Yh.children].map((n,s)=>{let a=e[s];return n.onclick=()=>Ae==="play"&&(a.sand?eu(a.i):wp(a.i)),{e:n,q:a}}),Yh.style.setProperty("--n",e.length),Sp.forEach((n,s)=>n.classList.toggle("on",s===i)),t||(Tt.start(),Tt.tap()),i===0?eu(X.tool,!0):(X.item=-1,ou())}Sp.forEach((i,t)=>{i.onclick=()=>Ae==="play"&&Nr(t)});function eu(i,t){t||(Tt.start(),Tt.tap()),X.tool=i,X.item=-1,ou()}var rp=0;function wp(i){Tt.start();let t=Ne[i],e=Fn();if(t.free&&X.item===i){if(e.shells<t.c){Tt.no(),be(`\uC870\uAC1C\uAC00 ${t.c-e.shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);return}if(t.k==="mend"&&!at.parts.some(n=>n.hp>0&&n.hp<1)){be("\uC131\uC774 \uC544\uC9C1 \uBA40\uCA61\uD574\uC694",1.2),Tt.no();return}if(t.k==="gull"&&at.items.filter(n=>n.i===i).length>2){be("\uAC08\uB9E4\uAE30\uB294 \uC138 \uB9C8\uB9AC\uAE4C\uC9C0\uC608\uC694",1.2),Tt.no();return}if(t.k==="sun"&&!at.blocks.length){be("\uBA3C\uC800 \uBCBD\uC744 \uC313\uC544 \uC8FC\uC138\uC694",1.2),Tt.no();return}if(t.k==="ebb"&&at.ebb>0||t.k==="bubble"&&at.dome>0){be("\uC544\uC9C1 \uD798\uC774 \uB0A8\uC544 \uC788\uC5B4\uC694",1.2),Tt.no();return}zi({k:"i",p:at.me,i,x:0,z:0,a:0}),X.put=(X.put??0)+1,Tn(18);return}Tt.tap(),X.item=i,ou()}function ou(){let i=-1;Ba.forEach(({e:a,q:r},o)=>{let l=r.sand?X.item<0&&X.tab===0&&X.tool===r.i:X.item===r.i;a.classList.toggle("on",l),a.setAttribute("aria-pressed",l),l&&(i=o)});let t=Ba[i]?.q,[e,n,s]=bp.children;t?t.sand?(Ee(e,ec[t.i][0]),Ee(n,ec[t.i][1]),Ee(s,ec[t.i][2])):(Ee(e,t.n),Ee(n,t.w),Ee(s,t.free?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uBC14\uB85C \uC368\uC694":t.sea?"\uBC14\uB2E4 \uC704\uC5D0 \uB193\uC544\uC694 \xB7 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uCEE4\uC838\uC694":t.up?"\uC6D0\uD558\uB294 \uACF3\uC744 \uB20C\uB7EC \uB193\uC544\uC694 \xB7 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uCEE4\uC838\uC694":"\uC6D0\uD558\uB294 \uACF3\uC744 \uB20C\uB7EC \uB193\uC544\uC694")):(Ee(e,Mp[X.tab]),Ee(n,"\uBB34\uC5C7\uC744 \uB193\uC744\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694"),Ee(s,"")),rp=0}addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"||Ae!=="play"||i.repeat)return;let t=i.code;/^(Digit|Numpad)[1-9]$/.test(t)?Ba[+t.at(-1)-1]?.e.click():t==="Tab"?(i.preventDefault(),Nr((X.tab+(i.shiftKey?4:1))%5)):t==="KeyV"?fu(ft.mode+1):t==="KeyZ"||t==="Backspace"?Ep():t==="Escape"&&(X.L||X.ghost?cc():Nr(0))});var Ep=()=>{!Fn().jobs.length&&!X.sent||(zi({k:"c",p:at.me,x:0,z:0}),X.sent=null,Tt.tap())};At("#undo").onclick=Ep;var ft={mode:0,first:!0,x:0,z:0,d:10,fov:58,shake:0,end:0,ease:0},Ze=Oi(),$e=Oi(),lu=Oi(),cu=Oi(),hu=Oi(),uu=Oi(),Tp=matchMedia("(prefers-reduced-motion: reduce)").matches?.15:1,Kl=i=>Math.sin(i*13.1)*.5+Math.sin(i*23.7+1)*.3+Math.sin(i*41.3+2)*.2,q1=["\uAE30\uBCF8 \uC2DC\uC810","\uC704\uC5D0\uC11C \uBCF4\uAE30","\uC12C\uC5D0\uC11C \uBCF4\uAE30"],En={x:0,y:0},Ap=Oi(),Ia=[6,14,2,1.4],oc=null,Rp=()=>{ft.ease=1,lu.copy(hu),cu.copy(uu)},Cp=()=>{is=1,ft.x=0,ft.z=0},X1=(i,t,e)=>gp.set(i,t,e).sub(Ze).dot(Ap);function fu(i,t){t||(Rp(),be(q1[(i+3)%3],1)),ft.mode=(i+3)%3,Cp()}var Y1=(i,t,e,n)=>{Ia[0]=Math.max(.4,i),Ia[1]=t,Ia[2]=e,Ia[3]=n,oc=Ia};function du(i){if(ss&&window.EYE){let r=window.EYE;He.position.set(...r.p),He.lookAt(...r.t),He.fov=r.f??60,oc=r.fo??null,He.view?.enabled&&He.clearViewOffset(),He.updateProjectionMatrix(),He.updateMatrixWorld();return}let t=hi<ui,e,n=0;if(En.x=En.y=0,Ae==="lobby"){let r=Qh,o=Math.floor(r/13)%3,l=r%13/13;if(o!==ft.shot&&(ft.shot=o,ft.first=!0),o===0){let c=-.5+.34*l;Ze.set(Math.sin(c)*6.4,2+.5*l,Nt-Math.cos(c)*6.6),$e.set(0,.55,Nt-.5),e=t?60:44,n=[1.9,1.5]}else if(o===1){let c=.16-.3*l;Ze.set(Math.sin(c)*10.4,4.9-.4*l,Nt-Math.cos(c)*11.6),$e.set(0,.8,Nt-.6),e=t?58:40,n=[3,2.2]}else{let c=.62-.3*l;Ze.set(Math.sin(c)*4.3,1.05+.2*l,Nt-Math.cos(c)*4.4),$e.set(.05,.42,Nt-.9),e=t?58:42,n=[1.2,1.5]}t?En.y=.21:En.x=-.22}else if(ft.end>0){ft.end+=i;let r=ft.end;if(at.won){let o=-.42+r*.02,l=6.9-.7*ji(0,20,r);Ze.set(Math.sin(o)*l,1.75+.01*r,Nt-Math.cos(o)*l),$e.set(0,1.12,Nt),e=t?60:46,n=[2.4,3.4,2.4,.12]}else{let o=-.3+r*.018;Ze.set(Math.sin(o)*8.4,4.4+.05*r,Nt-Math.cos(o)*8.4),$e.set(0,.35,Nt-.4),e=t?58:44,n=[2.6,2.4]}t?En.y=.17:En.x=.16}else if(ft.mode===2){let r=1.2*(.45+.55*is);Ze.set(ft.x*.9+1.2*r,1.35+1.55*r,Nt+4.3*r+ft.z*.4),$e.set(ft.x,.25,Nt-2+ft.z*.5),e=t?66:50,n=[2.6,5],t?En.y=.09:En.x=.1}else if(ft.mode===1){let r=78*Math.PI/180,o=ft.z-.15;ft.d=(t?11.4:9.6)*is,e=t?60:46,Ze.set(ft.x,ft.d*Math.sin(r),o-ft.d*Math.cos(r)),$e.set(ft.x,.05,o),t?En.y=.085:En.x=.1}else{let r=ft.z,o=is,l=ji(1,.45,is)*0;e=t?58:42,$e.set(ft.x,.62-.35*(1-Math.min(1,o)),(t?.3:.2)+r+l),Ze.set(ft.x*.96,$e.y+(t?4.25:3.55)*o,$e.z-(t?9.35:8)*o),n=[2.75*Math.max(.55,o),2.3],t?En.y=.075:En.x=.115}if(ft.d=Ze.distanceTo($e),Ae!=="lobby"){let r=at.at(Ze.x,Ze.z);Ze.y=Math.max(Ze.y,at.s.b[r]+at.s.h[r]+.4)}if(ft.first&&(ft.ease=0),ft.ease>0){ft.ease=Math.max(0,ft.ease-i/(ft.end?2.6:.9));let r=ft.ease*ft.ease*(3-2*ft.ease);Ze.lerp(lu,r),$e.lerp(cu,r)}if(hu.copy(Ze),uu.copy($e),Ap.copy($e).sub(Ze).normalize(),n){let r=X1($e.x,$e.y,$e.z);Y1(r-n[0],r+n[1],n[2]??2.9,n[3]??1.35)}else oc=null;ft.shake=Math.max(0,ft.shake-i*1.8);let s=ft.shake*ft.shake*Tp*.045,a=Qh*1.3;Ze.x+=Kl(a)*s,Ze.y+=Kl(a+9)*s,$e.x+=Kl(a+31)*s*1.3,$e.y+=Kl(a+47)*s*1.3,He.position.copy(Ze),He.lookAt($e),ft.fov+=(e-ft.fov)*(ft.first?1:1-Math.exp(-i*4)),He.fov=ft.fov,En.x||En.y?He.setViewOffset(hi,ui,hi*En.x,ui*En.y,hi,ui):He.view?.enabled&&He.clearViewOffset(),He.updateProjectionMatrix(),He.updateMatrixWorld(),ft.first&&(Jh.first=!0),ft.first=!1}var Pp=[[1,.9,.62],[.6,.88,1],[.76,1,.7],[1,.72,.52]],$1=[.62,1,.62],Z1=[1,.34,.24],pu=Array.from({length:Dh},(i,t)=>({id:t,x:0,z:0,t:0,act:!1,k:0,turn:0}));function Ip(i){let t=[],e=Ae==="play",n=at.s;for(let s of at.p){if(!s.on||e&&ft.end>2)continue;let a=pu[s.id];if(a.x+=(s.x-a.x)*Math.min(1,i*18||1),a.z+=(s.z-a.z)*Math.min(1,i*18||1),a.t=s.t,a.act=s.act,a.k+=s.act?i:0,a.turn=Math.PI+.35+s.id%4*.12,t.push(a),!s.act||i<=0)continue;let r=at.at(a.x,a.z),o=n.b[r]+n.h[r];(a.t<2||a.t===3)&&kt()<i*(a.t?20:30)&&he.crumbs(a.x,o+(a.t?.06:.24),a.z,a.t?4:5,a.t?1.3:.2,a.t?.7:.25),a.t<2&&n.h[r]<.02&&n.m[r]<.3&&kt()<i*5&&he.dust(a.x,o,a.z,1,.1,.1,.22),a.t>1&&Math.abs(Math.sin(a.k*9.5))<.1&&kt()<.6&&he.crumbs(a.x,o+.03,a.z,4,.7,.6)}return t}function J1(){let i=at.s,t=Ae==="play",e=(n,s,a,r,o)=>{let l=qs[a],c=[l[0]*.55+.45,l[1]*.55+.45,l[2]*.55+.45],h=Dr(a)||o,f=h?Pp[s]:c,u=o?1:h?.72:.42;if(s===0)for(let[m,v,x,d]of Vh(n,r)){if(at.parts.some(_=>_.hp>0&&Ji(_,m-ee,v-Nt)<.12))continue;let p=at.at(m,v);Jl.block(m,Math.max(i.b[p]-.02-Math.min(.12,(i.b[p]-i.b0[p])*.5),i.b[p]+i.h[p]-.1),v,x,d,f,u)}Jl.path(n,f,u,o?.021:.015,r)};if(Jl.begin(),t&&!ft.end){for(let n of at.p)n.on&&n.jobs.forEach((s,a)=>{s.L.length>1&&e(s.L,s.t,n.id,a?0:s.w??0,!1)});X.sent&&(performance.now()-X.sent.at>900||Fn().jobs.length>X.sent.n||Fn().act&&X.sent.n===0?X.sent=null:X.sent.P.length>1&&e(X.sent.P,X.sent.t,at.me,0,!1)),X.L&&X.L.length>1&&e(tu([...X.L,[X.x,X.z]]),X.tool,at.me,0,!0)}Jl.end()}var ap=0;function K1(i){let t=at.s;if(!(i<=0)){if(nc>0){nc-=i;let e=1-nc/1.7,n=Math.sin(Math.min(1,e)*Math.PI)*5.5;if(n>0)for(let s of[-1.2,0,1.2])es.light(-3.2+6.4*e+s,.2,1.4,1.5*n,1.1*n,.55*n)}for(let e of at.items)if(!e.gone){if(e.k==="whale"&&e.st===2){let n=t.b[at.at(e.x,e.z)]+t.h[at.at(e.x,e.z)]+.2*(.94+.12*e.lv),s=.7+.25*e.lv;for(let a=0;a<5;a++)kt()<i*48&&he.add(0,e.x+(kt()-.5)*.04,n,e.z-.1,(kt()-.5)*.9*s,(3+.8*kt())*s,(kt()-.5)*.9*s,.9+.3*kt(),.01+.015*kt(),.95);kt()<i*16&&he.add(1,e.x,n+.75*s,e.z-.1,(kt()-.5)*.4,.4,(kt()-.5)*.4,.7,.1,.2)}else if(e.k==="whale"&&e.st===1&&kt()<i*26)he.add(0,e.x+(kt()-.5)*.7,t.b[at.at(e.x,e.z)]+t.h[at.at(e.x,e.z)]+.03,e.z+.2+(kt()-.5)*.5,0,.6+.6*kt(),-.6,.4,.008,.9);else if(e.k==="penguin"&&e.st===1){for(let n=0;n<3;n++)if(kt()<i*50){let s=kt()*6.28;he.add(1,e.x+Math.sin(s)*.1,t.b[at.at(e.x,e.z)]+.36,e.z+Math.cos(s)*.1,Math.sin(s)*1.7,-.15,Math.cos(s)*1.7,.45,.07,.3)}}else if(e.k==="penguin"&&e.st===2&&kt()<i*5){let n=e.ice?.[kt()*e.ice.length|0];n&&sn.glint(-4.5+(n[0]%146-.5)*.0625,n[1]+.04,-8+(Math.floor(n[0]/146)-.5)*.0625,[1.2,2,2.6],.045)}}if((ap-=i)<0){ap=.28;for(let e of at.gems)kt()<.16&&t.h[at.at(e.x,e.z)]<.02&&sn.glint(e.x+(kt()-.5)*.12,t.b[at.at(e.x,e.z)]+.03,e.z+(kt()-.5)*.12,e.v>9?[2.6,1.3,2.4]:[2.8,2.2,1],.055)}at.won&&ft.end>.5&&ft.end<24&&kt()<i*1.5&&sn.rocket((kt()-.5)*6.5,.6,3.2+3.5*kt(),0,.85+.4*kt())}}function Fr(i){let t=at.W.at(-1).hit,e=Math.max(0,at.t),n=at.won?1+ji(0,13,e-at.end)*.235:Ae==="lobby"?Ie(.4+.62*e/80,0,1.05):Ie(e/t,0,1);du(i);let s=Ae==="play",a=Ip(i),r=H1.mat.uniforms,o=Ur(),l=o?lc():null,c=X.mouse&&X.id===null&&!X.wait,h=s&&!ft.end&&!window.EYE&&!o?.free&&(X.L||X.ghost||c);r.br.value.set(l?l.x:X.x,l?l.z:X.z,o?o.k==="fence"?.52:o.k==="whale"?.5:o.k==="net"?Qi(l?l.lv+1:1):o.r+.06:.17,h?1:0),r.brc.value.set(...o?ac()?$1:Z1:Pp[X.tool]),r.gui.value+=((s&&li===0&&!gu&&!ft.end?1:0)-r.gui.value)*Math.min(1,i*3),Jn.carry=X.ghost&&o&&!l?{k:o.k,x:X.x,z:X.z,a:xp()}:null;for(let f of at.p){let u=pu[f.id],m=at.at(u.x,u.z),v=at.s.b[m],x=!f.on||!s||Dr(f.id)||ft.end>0;jh.set(f.id,u.x,v+.86,u.z,x?0:1,ye.on&&f.human&&!ye.bots.has(f.id))}jh.end(hi<ui?.03:.022),J1(),K1(i),Jn.draw(at,i,{day:n,hands:a,carry:Jn.carry,focus:oc,blur:i>0&&ft.ease>0?.7*Tp:0,dull:s&&at.done&&!at.won?ji(0,3,e-at.fell)*.38:0})}var nu=0,iu=0,nc=0,be=(i,t=1.6,e=!1)=>{let n=performance.now();if(!e&&n<nu)return;nu=e?n+t*750:0;let s=At("#say");s.innerHTML="";for(let[a,r]of String(i).split(`
`).entries()){let o=document.createElement(a?"small":"b");o.textContent=r,s.append(o)}s.style.animationDuration=t+"s",s.classList.remove("on"),s.offsetWidth,s.classList.add("on")},oi=i=>{let t=At("#hint");i&&Ee(t,i),t.classList.toggle("off",!i)},Q1=["\uAC00\uC6B4\uB370 \uD070 \uD0D1","\uC624\uB978\uCABD \uC55E \uD0D1","\uC67C\uCABD \uC55E \uD0D1","\uC624\uB978\uCABD \uB4A4 \uD0D1","\uC67C\uCABD \uB4A4 \uD0D1","\uC131\uBB38","\uC624\uB978\uCABD \uC131\uBCBD","\uC67C\uCABD \uC131\uBCBD","\uB4A4\uCABD \uC131\uBCBD"],Lp=i=>Ie((He.position.x-i)/5*(ft.mode===2?-1:1),-.8,.8),j1=i=>{let t=i.charCodeAt(i.length-1)-44032;return i+(t>=0&&t<11172&&t%28?"\uC774":"\uAC00")},za=(i,t)=>at.s.b[at.at(i,t)],bs=[2.8,2,.8],op=[.9,1.9,2.8],lp=[.4,1.5,2.6],cp=[2.6,1.2,1.9];function Dp(){let i=Ae==="play";for(let t of at.events){let e=i&&t.p===at.me,n=t.it,s=t.x??n?.x,a=t.z??n?.z,r=s!==void 0?za(s,a):0,o=s!==void 0?Lp(s):0;switch(t.k){case"wave":if(i){let l=t.w.k==="king";Tt.wave(l),be(l?`\uC655\uD30C\uB3C4\uAC00 \uC640\uC694!
\uB9C8\uC9C0\uB9C9\uC774\uC5D0\uC694, \uC131\uC744 \uC9C0\uCF1C\uC694`:`${Fh[t.w.k]}
${t.i+1}\uBC88\uC9F8 \uD30C\uB3C4`,l?2.8:1.7,!0),l&&Tn([60,60,60,60,140])}break;case"part":he.dust(s,r+.2,a,22,.35,.26,.5),he.burst(s,r+.2,a,90,.3,2),i&&(Tt.fall(1),ft.shake=1.5,Tn([70,40,90]),be(`${j1(Q1[t.i])} \uBB34\uB108\uC84C\uC5B4\uC694!`,2,!0));break;case"kept":i&&(Tt.kept(),be(`\uC644\uBCBD\uD558\uAC8C \uB9C9\uC558\uC5B4\uC694!
\uC870\uAC1C +2`,1.7,!0),Tn([15,40,15]));for(let l of at.parts)l.r&&sn.spark(ee+l.x,l.base+l.H,Nt+l.z,7,.2,bs,.05,.7);break;case"block":iu++,he.crumbs(s,r+.06,a,10,.7,.7),he.dust(s,r,a,1,.1,.1,.2),i&&Tt.block(e?iu:0,o,e?1:.35);break;case"stud":i&&Tt.stud(o);break;case"shed":for(let l=0;l<3;l++)he.crumbs(s,r+.05,a,4,.9,.7);break;case"torn":he.burst(s,r+.05,a,26,.5,.9),i&&(Tt.snap(),be("\uD574\uCD08 \uADF8\uBB3C\uC774 \uB04A\uC5B4\uC84C\uC5B4\uC694",1.3));break;case"poor":e&&(Tt.no(),be("\uC870\uAC1C\uAC00 \uBAA8\uC790\uB77C\uC694",1.2));break;case"firm":sn.spark(s,r+.1,a,t.hard?5:2,.1,bs,.034,.35,.8);break;case"sun":{let l=[...at.blocks].sort((h,f)=>h.x-f.x),c=at;l.forEach((h,f)=>setTimeout(()=>{at===c&&sn.spark(h.x,za(h.x,h.z)+.1,h.z,7,.1,f%3?bs:[3,2.6,1.6],.055,.8,1.1)},26*f)),nc=1.7,i&&(Tt.sun(),be(`\uBCBD\uC774 \uB2E8\uB2E8\uD574\uC84C\uC5B4\uC694!
\uB530\uB73B\uD55C \uD587\uC0B4 \uB355\uBD84\uC774\uC5D0\uC694`,1.8,!0));break}case"crumble":he.crumbs(s,r+.12,a,18,.8,.8),i&&Tt.crumble(o);break;case"gift":e&&(At("#purse").classList.remove("hop"),At("#purse").offsetWidth,At("#purse").classList.add("hop"));break;case"shell":e&&(Tt.shell(t.v),Tn(10),La(s,r+.2,a,"+"+t.v,"sh")),he.crumbs(s,r+.02,a,7,.9,.5),sn.spark(s,r+.05,a,5,.05,bs,.03);break;case"gem":sn.spark(s,r+.08,a,26,.1,t.v>9?cp:bs,.055,1.1,1.1),he.crumbs(s,r+.03,a,22,1.3,.8),e&&(Tt.gem(t.v),Tn([15,30,25]),La(s,r+.3,a,"+"+t.v,"sh big"),be(`\uBAA8\uB798 \uC18D \uBCF4\uBB3C!
\uC870\uAC1C +${t.v}`,1.4));break;case"tap":he.crumbs(s,r+.06,a,9,1,.8),sn.spark(s,r+.1,a,4,.05,[2.6,1.8,1],.035,.4,.4),i&&Tt.hit(o);break;case"beaten":sn.spark(s,r+.12,a,t.c.k===2?50:10,t.c.k===2?.4:.08,bs,t.c.k===2?.08:.04,.9),i&&(Tt.shoo(t.c.k===2),t.c.k===2&&(be(`\uB300\uC655\uAC8C\uB97C \uBB3C\uB9AC\uCCE4\uC5B4\uC694!
\uBAA8\uB450\uC5D0\uAC8C \uC870\uAC1C +8`,2,!0),ft.shake=.8),(e||t.c.k===2)&&t.v&&La(s,r+.3,a,"+"+t.v,"sh"));break;case"crab":i&&(Tt.crab(o),t.c.k===2&&(be(`\uB300\uC655\uAC8C\uAC00 \uC62C\uB77C\uC640\uC694!
\uC5EC\uB7EC \uBC88 \uB20C\uB7EC \uBB3C\uB9AC\uCCD0\uC694`,2.4,!0),Tn([90,60,90]),ft.shake=1)),he.burst(s,r+.1,a,t.c.k===2?60:12,.15*(t.c.k+1),1.4);break;case"place":{let l=n.k;l==="stone"||l==="tetra"?setTimeout(()=>{he.burst(s,r,a,34,.22,1.2),he.dust(s,r,a,6,.25,.18,.35),i&&(ft.shake=Math.max(ft.shake,.45))},300):l==="tower"?setTimeout(()=>{he.dust(s,r+.1,a,8,.28,.18,.34),he.crumbs(s,r+.4,a,24,.6,.8)},700):(he.crumbs(s,r+.08,a,20,.9,1),sn.spark(s,r+.15,a,12,.15,bs,.042,.7)),i&&(Tt.place(l),e&&(La(s,r+.5,a,"\u2212"+Ne[n.i].c,"pay"),Tn(20)));break}case"grow":sn.spark(s,r+.2,a,30,.22,bs,.055,1.1,1.2),he.dust(s,r,a,5,.25,.15,.25),i&&(Tt.grow(n.lv),e&&(be(`${Ne[n.i].n} ${"\u2605".repeat(n.lv)}
\uB354 \uD06C\uACE0 \uC138\uC84C\uC5B4\uC694`,1.4),Tn([12,25,12,25,30])));break;case"heal":for(let l of at.parts)l.hp>0&&(sn.spark(ee+l.x,l.base+l.H*.35,Nt+l.z,12,l.r??.3,[1.1,2.7,1.3],.05,1.2,1.1),he.dust(ee+l.x,l.base+l.H*.5,Nt+l.z,3,.3,.2,.25));i&&(Tt.heal(),be("\uC131\uC774 \uB2E4\uC2DC \uD2BC\uD2BC\uD574\uC84C\uC5B4\uC694",1.4));break;case"dome":for(let l=0;l<40;l++){let c=kt()*6.28,h=kt();sn.spark(ee+Math.sin(c)*1.5*Math.sqrt(1-h*h),.2+1.5*h,Nt+Math.cos(c)*1.5*Math.sqrt(1-h*h),1,.02,l%2?cp:op,.05,.4,1.3)}i&&(Tt.dome(),be(`\uBE44\uB217\uBC29\uC6B8\uC774 \uC131\uC744 \uAC10\uC2F8\uC694
9\uCD08 \uB3D9\uC548 \uC548\uC804\uD574\uC694`,1.8,!0));break;case"burst":for(let l=0;l<46;l++){let c=kt()*6.28,h=kt(),f=Math.sqrt(1-h*h);he.add(0,ee+Math.sin(c)*1.5*f,.25+1.45*h,Nt+Math.cos(c)*1.5*f,Math.sin(c)*f*.7,.3,Math.cos(c)*f*.7,.7,.012,.8)}i&&Tt.burst();break;case"ebb":for(let l=0;l<30;l++)sn.spark((kt()-.5)*7,.08,-3.4+1.6*kt(),1,.1,lp,.07,.6,1.5);i&&(Tt.ebb(),be(`\uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694
18\uCD08 \uB3D9\uC548 \uC595\uC544\uC838\uC694`,1.8,!0));break;case"trap":he.burst(s,r,a,18,.2,1.1),i&&Tt.trap(o);break;case"squirt":{let l=Math.hypot(t.x-n.x,t.z-n.z),c=za(n.x,n.z)+.2,h=.22+l*.1;for(let f=0;f<26;f++){let u=.9+.18*kt();he.add(0,n.x,c,n.z,(t.x-n.x)/h*u+(kt()-.5)*.25,3.3*h+(r+.05-c)/h+.2*kt(),(t.z-n.z)/h*u+(kt()-.5)*.25,.7,.008+.012*kt(),.95)}setTimeout(()=>{he.burst(t.x,r+.05,t.z,14,.06,.9)},h*1e3),i&&Tt.squirt(o);break}case"swoop":he.crumbs(s,r+.05,a,20,1.2,.9),i&&Tt.gull(.8,o);break;case"grab":i&&Tt.grab(o);break;case"throw":he.burst(s,r+.1,a,16,.1,1.2),i&&Tt.throw_(o);break;case"pearl":sn.spark(s,r+.14,a,7,.04,[2.4,2,2.2],.045,.9,1),e&&(Tt.pearl(o),La(s,r+.35,a,"+"+n.lv,"sh"));break;case"breath":i&&Tt.breath(o);break;case"ice":sn.spark(s,r+.2,a,34,.6,op,.055,.6,1.2),i&&Tt.ice(o);break;case"thaw":for(let l=0;l<24;l++){let c=kt()*6.28,h=.6*Math.sqrt(kt());he.add(0,s+Math.sin(c)*h,r+.2,a+Math.cos(c)*h,(kt()-.5)*.7,.5+.7*kt(),(kt()-.5)*.7,.6,.012,.9)}i&&Tt.crack(o);break;case"gulp":i&&Tt.gulp(o);break;case"spout":sn.spark(s,r+.5,a,10,.1,lp,.05,1.8,1),i&&Tt.spout(o);break;case"snap":he.burst(s,n.y+.3,a,30,.4,1.4),i&&(Tt.snap(),be("\uB098\uBB34\uD310\uC774 \uBD80\uB7EC\uC84C\uC5B4\uC694",1.3));break;case"over":i&&Up();break}}at.events.length=0}sn.bang=i=>{Ae==="play"&&Tt.bang(Lp(i.x),i.k)};var La=(i,t,e,n,s="")=>{let[a,r]=Ir(i,t,e),o=document.createElement("b");o.className="pop "+s,o.textContent=n,o.style.left=a+"px",o.style.top=r+"px",At("#pops").append(o),setTimeout(()=>o.remove(),1e3)},mu=ba(77);function hp(){if(Ae==="lobby"){for(let i of at.p)if(i.on){let t=Pr(at,i,.8,mu);if(t)for(let e of t)at.act(e)}}return at.step()}function uc(i,t){if(ye.on){ye.help();let n=ye.steps(t);for(let s=0;s<n&&hp();s++)ye.stepped();return}Na+=i;let e=0;for(;Na>=Ki&&e++<14;)Na-=Ki,hp();e>=14&&(Na=0)}var _e={pc:At("#pc"),bar:At("#hpb"),nx:At("#nx"),nk:At("#nk"),nh:At("#nh"),ns:At("#ns"),dir:At("#dir"),sh:At("#shn"),list:At("#ranks"),ring:At("#pay"),sun:At("#sun"),dial:At("#dial"),next:At("#next"),undo:At("#undo"),len:At("#len"),king:At("#king")},t_=Array.from({length:9},()=>{let i=document.createElement("i");return i.className="hp",i.innerHTML="<u></u>",At("#hps").append(i),i}),$s=document.createElement("i");$s.className="hp kb";$s.innerHTML="<u></u>";At("#hps").append($s);var up=0,fp=0,Fa=99,Ys=1,li=0,un=0,gu=!1,Ql=0,$h=0,su=0;At("#dots").innerHTML=Array.from({length:10},(i,t)=>{let e=(-90+36*t)*Math.PI/180;return`<circle cx="${(44+35.5*Math.cos(e)).toFixed(1)}" cy="${(44+35.5*Math.sin(e)).toFixed(1)}" r="3.6"/>`}).join("");var e_=[...At("#dots").children],Zh=[];function n_(){let i=at.order,t=at.people>1;if(_e.list.hidden=!t,!!t){for(;Zh.length<i.length;){let e=document.createElement("li");e.innerHTML="<i></i><span></span><b></b>",_e.list.append(e),Zh.push(e)}Zh.forEach((e,n)=>{let s=i[n];e.hidden=!s,s&&(e.className=Dr(s.id)?"me":"",e.firstChild.style.background=wa[s.id],Ee(e.children[1],ws[s.id]),Ee(e.children[2],String(Math.round(s.score))))})}}var i_={left:"M20 20 6 6M6 15V6h9",right:"M4 20 18 6M9 6h9v9",cross:"M3 19l7-7M4 12h6v6M21 19l-7-7M20 12h-6v6",twin:"M12 21V9M6 14l6-6 6 6M7 6l5-4 5 4",three:"M6 15l6-5 6 5M6 9.500l6-5 6 5M6 20.500l6-5 6 5",king:"M12 22V4M4 12l8-9 8 9"},dp="M12 21V5M5 12l7-7 7 7";function s_(i){let t=at,e=Fn(),n=t.t,s=t.W;if(Ys+=(t.hp-Ys)*Math.min(1,i*6),(up-=i)<0){up=.1;let r=Math.round(Ys*100);Ee(_e.pc,String(r)),_e.bar.style.transform=`scaleX(${Ys.toFixed(3)})`,_e.pc.parentNode.className="st"+(Ys<.4?" bad":Ys<.62?" mid":"");let o=s.findIndex(l=>l.hit>n);if(e_.forEach((l,c)=>l.setAttribute("class",o<0||c<o?"did":c===o?"now":"")),n_(),_e.sun.style.transform=`rotate(${(Ie(n/s.at(-1).hit,0,1)*324).toFixed(1)}deg)`,_e.dial.classList.toggle("night",n>s.at(-1).hit*.86),o<0)Ee(_e.nx,"\uB9C8\uC9C0\uB9C9 \uD30C\uB3C4\uC608\uC694"),Ee(_e.nk,"\uB05D\uAE4C\uC9C0 \uBC84\uD168\uC694"),Ee(_e.nh,""),Ee(_e.ns,""),_e.dir.setAttribute("d",dp);else{let l=s[o],c=Math.max(0,Math.ceil(l.hit-n));Ee(_e.nx,`${o+1}\uBC88\uC9F8 \uD30C\uB3C4`),Ee(_e.nk,Fh[l.k]),Ee(_e.nh,yd[l.k]),Ee(_e.ns,String(c)),_e.dir.setAttribute("d",i_[l.k]??dp),_e.next.classList.toggle("soon",c<=5),_e.next.classList.toggle("king",l.k==="king")}Ee(_e.sh,String(e.shells)),Ba.forEach(({e:l,q:c})=>{c.c&&l.classList.toggle("no",e.shells<c.c)}),_e.undo.hidden=!e.jobs.length,X.item>=0&&bp.classList.toggle("poor",e.shells<Ne[X.item].c),r_(.1)}_e.ring.style.strokeDasharray=`${(Ie(e.pay/kl,0,1)*100).toFixed(1)} 100`,t.parts.forEach((r,o)=>{let l=t_[o],c=r.hp>0&&r.hp<.9&&r.hurt>0;if(r.show=Math.max(0,Math.min(1.6,(r.show??0)+(c?i*8:-i))),r.show<=0){l.style.display="none";return}let[h,f]=Ir(ee+r.x,r.base+r.H*(.35+.65*r.hp)+.12,Nt+r.z);l.style.display="",l.style.opacity=Math.min(1,r.show),l.style.transform=`translate(${h.toFixed(1)}px,${f.toFixed(1)}px)`,l.firstChild.style.transform=`scaleX(${r.hp.toFixed(2)})`,l.className="hp"+(r.hp<.4?" bad":"")});let a=t.crabs.find(r=>r.k===2&&r.st<5);if(a){let[r,o]=Ir(a.x,za(a.x,a.z)+.62,a.z);$s.style.display="",$s.style.transform=`translate(${r.toFixed(1)}px,${o.toFixed(1)}px)`,$s.firstChild.style.transform=`scaleX(${Ie(a.hp/a.max,0,1).toFixed(3)})`}else $s.style.display="none";if(X.L&&X.way>.08||X.ghost){let[r,o]=Ir(X.x,za(X.x,X.z)+.1,X.z),l=X.ghost?lc():null;_e.len.hidden=!1,_e.len.style.transform=`translate(${Ie(r,84,hi-84).toFixed(0)}px,${Math.max(110,o-(X.ghost?74:58)).toFixed(0)}px) translate(-50%,-50%)`;let c=X.L?`${X.way.toFixed(1)} m`:l?`${Ne[X.item].n} ${"\u2605".repeat(l.lv+1)}`:Ne[X.item].n,h=X.L?X.tool===3?e.shells<Gs(X.L)?`\uC870\uAC1C ${Gs(X.L)-e.shells}\uAC1C \uBD80\uC871`:`\uC190\uC744 \uB5BC\uBA74 \uBD99\uC5EC\uC694 \xB7 \uC870\uAC1C ${Gs(X.L)}`:["\uC190\uC744 \uB5BC\uBA74 \uC313\uC544\uC694","\uC190\uC744 \uB5BC\uBA74 \uD30C\uC694","\uC190\uC744 \uB5BC\uBA74 \uB2E4\uC838\uC694"][X.tool]:e.shells<Ua()?`\uC870\uAC1C ${Ua()-e.shells}\uAC1C \uBD80\uC871`:ac()?l?`\uC190\uC744 \uB5BC\uBA74 \uD0A4\uC6CC\uC694 \xB7 \uC870\uAC1C ${Ua()}`:"\uC190\uC744 \uB5BC\uBA74 \uB193\uC544\uC694":Ne[X.item].sea?"\uBC14\uB2E4 \uC704\uB85C \uC62E\uACA8\uC694":"\uB2E4\uB978 \uC790\uB9AC\uB85C \uC62E\uACA8\uC694";Ee(_e.len.firstChild,c),Ee(_e.len.lastChild,h),_e.len.classList.toggle("no",X.ghost?!ac():X.tool===3&&e.shells<Gs(X.L))}else _e.len.hidden=!0;if(n<0||ye.on&&t.n===0){let r=Math.ceil(-(ye.on?ye.time():n));r!==Fa&&r>0&&r<4&&(Fa=r,At("#cd").hidden=!1,Ee(At("#cd"),String(r)),Tt.beep(!1))}else Fa<99&&(Fa=99,At("#cd").hidden=!0,Tt.beep(!0))}function r_(i){let t=at,e=Fn(),n=t.wave<0||t.t>t.W[t.wave].hit+1.5;if(un+=i,t.crabs.some(r=>r.st===2)&&e.crabs<3){oi("\uAC8C\uB97C \uD1A1\uD1A1 \uB20C\uB7EC \uCAD3\uC544\uB0B4\uC138\uC694!");return}if(gu){oi("");return}let a=()=>{li++,un=0,su=X.put??0};if(li===0)oi(X.L?"\uC190\uC744 \uB5BC\uBA74 \uBCBD\uC774 \uC313\uC5EC\uC694":"\uC810\uC120\uC744 \uB530\uB77C \uC190\uAC00\uB77D\uC73C\uB85C \uADF8\uC5B4 \uBCF4\uC138\uC694"),(e.built>.05||e.jobs.length||un>24)&&a();else if(li===1&&un<5)oi(e.jobs.length?"":un>1?"\uC313\uC740 \uBCBD\uC740 \uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC810\uC810 \uB2E8\uB2E8\uD574\uC838\uC694":"");else if(li===1)oi(un>5.4?X.tab===0?"\uC870\uAC1C\uB85C \u2018\uBB3C\uB9C9\uC774\u2019\uC5D0\uC11C \uD558\uB098 \uACE8\uB77C \uBCF4\uC138\uC694":X.item<0?"\uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uAC78 \uD558\uB098 \uB204\uB974\uC138\uC694":Ur().free?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uC368\uC694":"\uB193\uACE0 \uC2F6\uC740 \uACF3\uC744 \uB204\uB974\uC138\uC694":""),((X.put??0)>su||un>31)&&a();else if(li===2)oi(n&&un>1.5?t.shells.length&&un>6?"\uB5A0\uBC00\uB824 \uC628 \uC870\uAC1C\uB294 \uB20C\uB7EC\uC11C \uC8FC\uC6B0\uC138\uC694":"\uC870\uAC1C\uB294 \uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC800\uC808\uB85C \uBAA8\uC5EC\uC694":""),un>11&&a();else if(li===3)oi(n&&un>2?"\uBC18\uC9DD\uC774\uB294 \uBAA8\uB798\uB97C \u2018\uD30C\uAE30\u2019\uB85C \uD30C\uBA74 \uC870\uAC1C\uAC00 \uB098\uC640\uC694":""),un>12&&a();else if(li===4)oi(n&&un>5?"\uAC19\uC740 \uAC78 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uB354 \uD06C\uACE0 \uC138\uC838\uC694":""),un>13&&a();else if(li===5){let r=t.parts.some(o=>o.hp>0&&o.hp<.8);oi(r?"\uAE4E\uC778 \uC131\uBCBD\uC5D0 \uC120\uC744 \uADF8\uC73C\uBA74 \uB2E4\uC2DC \uACE0\uCCD0\uC838\uC694":""),r?un>7&&(a(),ts.set("cs-ok2",1)):un=0}else oi("")}function a_(i){let t=at,e=t.s,n=Ae==="play";if((fp-=i)>0)return;fp=.07;let s=0,a=0,r=0,o=0,l=0;for(let h=60;h<176;h+=5)for(let f=4;f<142;f+=6){let u=h*146+f,m=e.h[u];if(m<.004)continue;let v=.5*(e.v[u]+e.v[u-146]),x=Math.min(m,.2)*Math.abs(v);v>.25?(a+=x,o-=x*(f-72)/72,l+=x):v<-.2&&(r+=x),s+=e.hit[u]}a=Ie(a/9,0,1),r=Ie(r/9,0,1);let c=0;for(let h of t.K){let f=(t.t-h.t-3.6)/(h.w+.7);c=Math.max(c,h.H/.32*Math.exp(-f*f))}if(Ql+=(Ie(c,0,1)-Ql)*.3,Ae==="play"&&Tt.sea(Ql*.85,a,r,l>0?o/l:0),$h-=.07,n&&s>.9&&$h<0){$h=.5+.4*kt();let h=Ie(s/7,.15,1);Tt.splash(h,l>0?o/l:0),ft.shake=Math.max(ft.shake,.3+.62*h*(.5+Ql))}}function Np(i){Tt.start(),at=new Tr({sea:Jn.sea,...i}),Ae="play",document.body.className="play",gu=!ss&&!!ts.get("cs-ok2"),Fp(),o_(),Lr(),ft.first=!1}var o_=()=>{ft.first=!0,du(0);let i=hu.clone(),t=uu.clone();lu.set(i.x+1.8,i.y*.55,i.z+3.4),cu.set(t.x,t.y+.2,t.z+.8),ft.ease=1};function Fp(){Jn.fresh(at),jh.names(ws),Na=0,ft.first=!0,ft.end=ft.shake=0,Cp(),X.tool=0,X.ghost=!1,X.L=X.sent=null,X.put=su=0,X.x=.4,X.z=.1,Nr(0,!0),Fa=99,li=un=0,Ys=at.hp,At("#cd").hidden=!0,At("#end").hidden=!0,At("#say").classList.remove("on"),nu=0,At("#pops").textContent="";for(let i of pu){i.lift=void 0;let t=at.p[i.id];i.x=t.x,i.z=t.z}At("#lvn").textContent=`${at.level}\uB2E8\uACC4`,Mi.clear(),ci=null}function xu(){ws=au,Np({seed:ss?window.SEED??5:kt()*1e9|0,me:0,humans:1,level:kn})}function zr(){ws=au,at=new Tr({sea:Jn.sea,seed:ss?3:kt()*1e9|0,me:-1,humans:3,level:1}),l_(at),at.n=Math.round(16.8/Ki),Ae="lobby",document.body.className="lobby",Fp(),Tt.quiet(),ft.shot=-1,vu()}function l_(i){let t=i.s.x,e=(a,r)=>[(a- -4.5)*16+.5,(r+8)*16+.5],n=[];for(let a=0;a<=64;a++){let r=a/64*2-1,o=Math.abs(r);n.push([o>.62?Math.sign(r)*(1.72+.1*Math.sin((o-.62)*6)):r/.62*1.72,o>.62?Nt-1.66+(o-.62)/.38*1.6:Nt-1.86+(r/.62)**4*.2])}for(let a=0;a<3;a++)for(let[r,o]of n){let[l,c]=e(r,o);t.pile(l,c,3.3,.0062,.4),a===2&&t.pat(l,c,3.6,.35)}for(let[a,r,o,l]of Vh(n)){let c=i.at(a,r);i.blocks.push({id:i.no++,x:a,z:r,dx:o,dz:l,n:-900,p:0,firm:1,low:0,top:i.s.b[c]-i.s.b0[c]})}i.n=5400;let s=i.p[0];for(let[a,r,o]of[["penguin",.18,-.02],["lamp",-1.36,-.02],["lamp",1.3,.02],["squid",-.75,.1],["pearl",.98,.22],["duck",.98,-.95],["tetra",-.52,-.92],["tetra",.3,-1.02],["coral",-1.45,-1.25],["coral",1.72,-1.15],["turtle",-2.05,.9],["whale",-.6,-2.9],["clam",1.62,.95],["net",.62,-.32],["reed",-1.02,-.22]])s.shells=60,i.act({k:"i",p:0,i:ms[a],x:fi(r),z:fi(o),a:0});for(let a of i.items)a.n=-900,(a.k==="coral"||a.k==="reed")&&(a.full=.95);n.forEach(([a,r],o)=>{o>4&&o<20&&o%2===0&&i.peb.push({id:i.no++,x:a,z:r,hp:1,n:-900,p:0})});for(let a of i.blocks)a.firm=1;i.held=!0,i.slow();for(let a of i.p)a.on&&(a.shells=9);i.events.length=0}function Up(){let i=at;cc(),Rp(),ft.end=.001,oi(""),_e.len.hidden=!0,document.body.classList.add("over"),i.won?(Tt.win(),be("\uC131\uC744 \uC9C0\uCF1C \uB0C8\uC5B4\uC694!",2.4,!0),Tn([40,60,40,60,120]),i.level+1>ns&&i.level<=30&&(ns=i.level+1,ts.set("cs-best",ns)),kn=Math.min(ns,i.level+1)):(Tt.lose(),Tt.fall(1),ft.shake=1.4,be("\uD30C\uB3C4\uAC00 \uC131\uC744 \uC0BC\uCF30\uC5B4\uC694",2.6,!0),Tn([140,60,200]),kn=i.level),setTimeout(()=>{at!==i||Ae!=="play"||(At("#end").hidden=!1,zp())},3200)}function zp(){let i=at,t=Fn(),e=i.order,n=i.people>1,s=c=>`\uBCBD ${(c.built*13).toFixed(1)} m`;At("#et").textContent=i.won?"\uC131\uC744 \uC9C0\uCF1C \uB0C8\uC5B4\uC694!":`${i.wave+1}\uBC88\uC9F8 \uD30C\uB3C4\uC5D0 \uBB34\uB108\uC84C\uC5B4\uC694`,At("#stars").hidden=!i.won,[...At("#stars").children].forEach((c,h)=>c.classList.toggle("on",h<i.stars)),At("#es").textContent=i.won?`${i.level}\uB2E8\uACC4 \xB7 \uC131 ${Math.round(i.hp*100)}% \uB0A8\uC74C`:`${i.level}\uB2E8\uACC4 \xB7 \uC655\uD30C\uB3C4\uAE4C\uC9C0 ${10-i.wave-1||"\uD55C \uAC78\uC74C"}${10-i.wave-1?"\uBC88 \uB0A8\uC558\uC5B4\uC694":" \uB0A8\uC558\uC5B4\uC694"}`,At("#list").hidden=!n,At("#facts").hidden=n,At("#facts").innerHTML=[["\uC313\uC740 \uBCBD",`${(t.built*13).toFixed(1)} m`],["\uBAA8\uC740 \uC870\uAC1C",`${t.found}\uAC1C`],["\uBB3C\uB9AC\uCE5C \uAC8C",`${t.crabs}\uB9C8\uB9AC`]].map(([c,h])=>`<li><b>${h}</b>${c}</li>`).join(""),n&&At("#list").replaceChildren(...e.map((c,h)=>{let f=document.createElement("li");Dr(c.id)&&(f.className="me");let u=document.createElement("b"),m=document.createElement("i"),v=document.createElement("span"),x=document.createElement("small"),d=document.createElement("u");return u.textContent=h+1,m.style.background=wa[c.id],v.textContent=ws[c.id]+(Dr(c.id)&&ye.on?" (\uB098)":""),x.textContent=s(c),d.textContent=Math.round(c.score)+"\uC810",f.append(u,m,v,x,d),f}));let[a,r,o]=ye.on?ye.words(i.won):["\uAC8C\uC784 \uACE0\uB974\uAE30",i.won?"\uB2E4\uC74C \uB2E8\uACC4":"\uB2E4\uC2DC \uD558\uAE30",!0],l=At("#again");Ee(At("#home"),a),Ee(l,r),l.disabled=!o}var vu=()=>{kn=Ie(kn,1,ns),At("#lvt").textContent=`${kn}\uB2E8\uACC4`,At("#lvd").disabled=kn<=1,At("#lvu").disabled=kn>=ns,At("#lvl").hidden=ns<2};At("#lvd").onclick=()=>{kn--,vu(),Tt.start(),Tt.tap()};At("#lvu").onclick=()=>{kn++,vu(),Tt.start(),Tt.tap()};At("#go").onclick=xu;At("#again").onclick=()=>ye.on?ye.again():xu();At("#back").onclick=()=>ye.on?ye.back():zr();At("#home").onclick=()=>ye.on?ye.home():zr();At("#eye").onclick=()=>{Tt.start(),Tt.tap(),fu(ft.mode+1)};At("#snd").onclick=()=>{Tt.start();let i=Tt.toggle();At("#snd").classList.toggle("mute",!i),At("#snd").setAttribute("aria-label",i?"\uC18C\uB9AC \uB044\uAE30":"\uC18C\uB9AC \uCF1C\uAE30")};At("#photo").onclick=async()=>{Fr(0);let i=await new Promise(n=>Ss.toBlob(n,"image/jpeg",.93));if(!i)return;let t=new File([i],"\uB0B4 \uBAA8\uB798\uC131.jpg",{type:"image/jpeg"});try{if(navigator.canShare?.({files:[t]})){await navigator.share({files:[t],title:"\uBAA8\uB798\uC131 \uC9C0\uD0A4\uAE30"});return}}catch(n){if(n.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="\uB0B4 \uBAA8\uB798\uC131.jpg",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),9e3)};var ye=tp({game:()=>at,say:(i,t=2)=>be(i,t,!0),color:i=>wa[i],level:()=>kn,exit:zr,run:()=>{uc(0,performance.now())},enter(i){ws=ye.names,kn=i.level,Np(i)}}),ru=0,Da=0,jl=0,pp=0,mp=6;document.addEventListener("visibilitychange",()=>{document.hidden&&(Tt.quiet(),cc())});setInterval(()=>{document.hidden&&ye.on&&(uc(0,performance.now()),at.events=at.events.filter(i=>i.k==="over"||i.k==="part"),Dp(),ye.pump())},250);var Oa=(i,t)=>{if(Qh+=i,uc(i,t),Dp(),Ae==="play")if(a_(i),ft.end)Tt.work(0,!1,i),!At("#end").hidden&&ye.on&&(pp-=i)<0&&(pp=.6,zp());else{s_(i);let e=Fn();Tt.work(e.t,e.act,i),(mp-=i)<0&&(mp=14+18*kt(),Tt.gull(.4+.4*kt(),kt()*1.6-.8))}else(at.done&&at.t>(at.won?at.end+6:at.fell+5)||Ae==="lobby"&&at.t>190)&&zr()};function _u(i){requestAnimationFrame(_u);let t=(i-ru)/1e3;if(ru=i,t>.5||t<=0){ye.on&&Oa(.016,i);return}let e=Math.min(t,.05);if(Oa(e,i),Fr(e),ye.pump(),Da=t>.0225?Da+1:Math.max(0,Da-.6),jl=t<.0125?jl+1:0,Da>40&&Zn>.7){Zn=Math.max(.7,Zn*.86),Da=0;let n=Zn<.95?2:Zn<tc*.8?3:4;n<Kh&&es.setFine(Kh=n),Lr()}else jl>900&&Zn<tc&&(Zn=Math.min(tc,Zn*1.12),jl=0,Lr())}function c_(){let i=[];for(let t of[Jn.scene,es.quick,es.tops])t?.traverse(e=>{let n=e.geometry;if(!n)return;let s=e.visible,a=e.frustumCulled,r=n.isInstancedBufferGeometry?n.instanceCount:-1;i.push(()=>{e.visible=s,e.frustumCulled=a,r>=0&&(n.instanceCount=r)}),e.visible=!0,e.frustumCulled=!1,r===0&&(n.instanceCount=1)});es.old=!0,es.update(),Jh.draw(Jn.scene,He,{sun:Oi(),focus:[1,9,1,1]}),i.forEach(t=>t()),es.old=!0,Jh.first=!0}zr();Lr();addEventListener("resize",Lr);!ss&&ic.extensions.has("KHR_parallel_shader_compile")&&await Promise.race([Promise.all([Jn.scene,es.quick,es.tops].map(i=>ic.compileAsync(i,He))),new Promise(i=>setTimeout(i,12e3))]).catch(()=>{});Fr(0);c_();Fr(0);At("#load").classList.add("off");var h_=(i=.7)=>{let t=Fn();if(Ae!=="play"||!t?.on||ft.end)return;let e=Pr(at,t,i,mu);e&&zi(e)};k1&&(window.T={auto:h_,S:Jn,U:Rt,MP:ye,Game:Tr,SHOP:Ne,KIND_OF:ms,hand:X,view:ft,look:fu,sound:Tt,tab:Nr,tool:eu,take:wp,order:zi,HUES:qs,say:be,tip:oi,get game(){return at},get page(){return Ae},get names(){return ws},get fine(){return Kh},get pr(){return Zn},set pr(i){Zn=i,Lr()},get level(){return kn},set level(i){kn=i,ns=Math.max(ns,i)},get lesson(){return li},set lesson(i){li=i,un=0},start:xu,lobby:zr,step:uc,flow:Oa,draw:Fr,finish:Up,buy(i,t=0,e=0,n=0){Fn().shells=60,zi({k:"i",p:at.me,i:ms[i],x:fi(t),z:fi(e),a:n})},line(i,t){zi(t.map(([e,n],s)=>({k:"l",p:at.me,t:i,f:s===0?0:s===t.length-1?2:1,x:fi(e),z:fi(n)})))},spot:Ir,run(i,t=1/60,e=0){for(let n=0;n<i;n+=t){if(e&&Ae==="play"){for(let s of at.p)if(s.on&&(!ye.on||Dr(s.id))){let a=Pr(at,s,e,mu);a&&zi(a)}}Oa(t,performance.now()),du(t),Ip(t),he.sea(at,t),he.update(at,t)}},shot(i=1/60){Oa(i,performance.now()),Fr(i)},frame:_u});ss||requestAnimationFrame(i=>{ru=i,requestAnimationFrame(_u)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
