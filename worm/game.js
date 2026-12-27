var hu=0,Mc=1,uu=2;var Yr=1,du=2,ar=3,ss=0,gn=1,He=2,In=0,or=1,Sc=2,bc=3,Ec=4,xn=5;var Ms=100,fu=101,pu=102,mu=103,To=104,oi=200,an=201,gu=202,xu=203,Ss=204,Oi=205,vu=206,_u=207,yu=208,Mu=209,Su=210,bu=211,Eu=212,Tu=213,wu=214,Xa=0,Ya=1,$a=2,tr=3,Za=4,Ja=5,Ka=6,ja=7,Tc=0,Au=1,Ru=2,Yn=0,wc=1,Ac=2,Rc=3,Cc=4,Ic=5,Pc=6,Lc=7;var Dc=300,Bi=301,rs=302,$r=303,Zr=304,Xn=1e3,Wn=1001,Qa=1002,ge=1003,wo=1004;var Nc=1005;var Te=1006,Cu=1007;var vn=1008;var _n=1009,Fc=1010,Uc=1011,lr=1012,Ao=1013,Pn=1014,qe=1015,yn=1016,Ro=1017,Co=1018,bs=1020,Oc=35902,Bc=35899,zc=1021,kc=1022,Ce=1023,_i=1026,Ei=1027,Jr=1028,Io=1029,li=1030,Po=1031;var Lo=1033,Kr=33776,jr=33777,Qr=33778,ta=33779,Do=35840,No=35841,Fo=35842,Uo=35843,Oo=36196,Bo=37492,zo=37496,ko=37488,Ho=37489,ea=37490,Go=37491,Vo=37808,Wo=37809,qo=37810,Xo=37811,Yo=37812,$o=37813,Zo=37814,Jo=37815,Ko=37816,jo=37817,Qo=37818,tl=37819,el=37820,nl=37821,il=36492,sl=36494,rl=36495,al=36283,ol=36284,na=36285,ll=36286;var Pr=2300,to=2301,Wa=2302,mc=2303,gc=2400,xc=2401,vc=2402;var Iu=3200;var Hc=0,Pu=1,zi="",dn="srgb",_s="srgb-linear",Lr="linear",he="srgb";var qa=7680;var Lu=519,Du=512,Nu=513,Fu=514,Gc=515,Uu=516,Ou=517,Vc=518,Wc=519,qc=35044,Ln=35048;var Xc="300 es",qn=2e3,Dr=2001;function Pf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Lf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lf.Float16Array=Float16Array);function Df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bu(){let i=Nr("canvas");return i.style.display="block",i}var zh={},er=null;function Fr(...i){let t="THREE."+i.shift();er?er("log",t,...i):console.log(t,...i)}function zu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=zu(i);let t="THREE."+i.shift();if(er)er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=zu(i);let t="THREE."+i.shift();if(er)er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vi(...i){let t=i.join(" ");t in zh||(zh[t]=!0,Ot(...i))}function ku(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hu={[Xa]:Xa,[$a]:Ka,[Za]:Za,[tr]:Ja,[Ya]:Ya,[Ka]:$a,[ja]:ja,[Ja]:tr},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,eo=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Nf(i,t){return(i%t+t)%t}function Yl(i,t,e){return(1-e)*i+e*t}function cl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new Y,kh=new Mi,Bt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],w=s[4],T=s[7],b=s[2],y=s[5],x=s[8];return r[0]=a*v+o*_+l*b,r[3]=a*m+o*w+l*y,r[6]=a*g+o*T+l*x,r[1]=c*v+h*_+u*b,r[4]=c*m+h*w+u*y,r[7]=c*g+h*T+u*x,r[2]=d*v+f*_+p*b,r[5]=d*m+f*w+p*y,r[8]=d*g+f*T+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new Bt,Hh=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ff(){let i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var Jt=Ff();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,no=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=Nr("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uf=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jl(s[a].image)):r.push(Jl(s[a]))}else r=Jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?no.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Of=0,Kl=new Y,Ze=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=Te,a=vn,o=Ce,l=_n,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Es(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xn:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xn:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Dc;Ze.DEFAULT_ANISOTROPY=1;var pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,T=(f+1)/2,b=(g+1)/2,y=(h+d)/4,x=(u+v)/4,E=(p+m)/4;return w>T&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=y/n,r=x/n):T>b?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=y/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bf,t,zf)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Yi.crossVectors(n,An),Yi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Yi.crossVectors(n,An)),Yi.normalize(),_a.crossVectors(An,Yi),s[0]=Yi.x,s[4]=_a.x,s[8]=An.x,s[1]=Yi.y,s[5]=_a.y,s[9]=An.y,s[2]=Yi.z,s[6]=_a.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],w=n[7],T=n[11],b=n[15],y=s[0],x=s[4],E=s[8],L=s[12],R=s[1],D=s[5],N=s[9],C=s[13],B=s[2],k=s[6],H=s[10],F=s[14],G=s[3],z=s[7],I=s[11],V=s[15];return r[0]=a*y+o*R+l*B+c*G,r[4]=a*x+o*D+l*k+c*z,r[8]=a*E+o*N+l*H+c*I,r[12]=a*L+o*C+l*F+c*V,r[1]=h*y+u*R+d*B+f*G,r[5]=h*x+u*D+d*k+f*z,r[9]=h*E+u*N+d*H+f*I,r[13]=h*L+u*C+d*F+f*V,r[2]=p*y+v*R+m*B+g*G,r[6]=p*x+v*D+m*k+g*z,r[10]=p*E+v*N+m*H+g*I,r[14]=p*L+v*C+m*F+g*V,r[3]=_*y+w*R+T*B+b*G,r[7]=_*x+w*D+T*k+b*z,r[11]=_*E+w*N+T*H+b*I,r[15]=_*L+w*C+T*F+b*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*f-c*d,w=o*f-c*u,T=o*d-l*u,b=a*f-c*h,y=a*d-l*h,x=a*u-o*h;return e*(v*_-m*w+g*T)-n*(p*_-m*b+g*y)+s*(p*w-v*b+g*x)-r*(p*T-v*y+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,w=e*l-s*a,T=e*c-r*a,b=n*l-s*o,y=n*c-r*o,x=s*c-r*l,E=h*v-u*p,L=h*m-d*p,R=h*g-f*p,D=u*m-d*v,N=u*g-f*v,C=d*g-f*m,B=_*C-w*N+T*D+b*R-y*L+x*E;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return t[0]=(o*C-l*N+c*D)*k,t[1]=(s*N-n*C-r*D)*k,t[2]=(v*x-m*y+g*b)*k,t[3]=(d*y-u*x-f*b)*k,t[4]=(l*R-a*C-c*L)*k,t[5]=(e*C-s*R+r*L)*k,t[6]=(m*T-p*x-g*w)*k,t[7]=(h*x-d*T+f*w)*k,t[8]=(a*N-o*R+c*E)*k,t[9]=(n*R-e*N-r*E)*k,t[10]=(p*y-v*T+g*_)*k,t[11]=(u*T-h*y-f*_)*k,t[12]=(o*L-a*D-l*E)*k,t[13]=(e*D-n*L+s*E)*k,t[14]=(v*w-p*b-m*_)*k,t[15]=(h*b-u*w+d*_)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,v=a*h,m=a*u,g=o*u,_=l*c,w=l*h,T=l*u,b=n.x,y=n.y,x=n.z;return s[0]=(1-(v+g))*b,s[1]=(f+T)*b,s[2]=(p-w)*b,s[3]=0,s[4]=(f-T)*y,s[5]=(1-(d+g))*y,s[6]=(m+_)*y,s[7]=0,s[8]=(p+w)*x,s[9]=(m-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let c=1/a,h=1/o,u=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,e.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===qn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Dr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===qn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Dr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hs=new Y,ei=new ee,Bf=new Y(0,0,0),zf=new Y(1,1,1),Yi=new Y,_a=new Y,An=new Y,Vh=new ee,Wh=new Mi,Ki=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kf=0,qh=new Y,Gs=new Mi,Ci=new ee,ya=new Y,Ar=new Y,Hf=new Y,Gf=new Mi,Xh=new Y(1,0,0),Yh=new Y(0,1,0),$h=new Y(0,0,1),Zh={type:"added"},Vf={type:"removed"},Vs={type:"childadded",child:null},jl={type:"childremoved",child:null},Ql=!0,tc=!0,Si=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Ki,n=new Mi,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Bt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Ql,this.matrixWorldAutoUpdate=tc,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ya.copy(t):ya.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Ar,ya,this.up):Ci.lookAt(ya,Ar,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vf),jl.child=t,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,Hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc=t}};Si.DEFAULT_UP=new Y(0,1,0);var vs=class extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wf={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},fs={h:0,s:0,l:0};function ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Nf(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ec(a,r,t+1/3),this.g=ec(a,r,t),this.b=ec(a,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=Wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Jt.workingToColorSpace(sn.copy(this),t),Math.round(Kt(sn.r*255,0,255))*65536+Math.round(Kt(sn.g*255,0,255))*256+Math.round(Kt(sn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=dn){Jt.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(fs),ni.s===0&&(ni.h=fs.h),fs.s===0&&(fs.h=ni.h);let n=Yl(ni.h,fs.h,e),s=Yl(ni.s,fs.s,e),r=Yl(ni.l,fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Qt;Qt.NAMES=Wu;var bi=class extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ii=new Y,Ii=new Y,nc=new Y,Pi=new Y,Ws=new Y,qs=new Y,Jh=new Y,ic=new Y,sc=new Y,rc=new Y,ac=new pe,oc=new pe,lc=new pe,Br=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Ii.subVectors(n,e),nc.subVectors(t,e);let a=ii.dot(ii),o=ii.dot(Ii),l=ii.dot(nc),c=Ii.dot(Ii),h=Ii.dot(nc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ac.setScalar(0),oc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,n),lc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ac,r.x),a.addScaledVector(oc,r.y),a.addScaledVector(lc,r.z),a}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Ii.subVectors(t,e),ii.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ii.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),qs.subVectors(r,n),ic.subVectors(t,n);let l=Ws.dot(ic),c=qs.dot(ic);if(l<=0&&c<=0)return e.copy(n);sc.subVectors(t,s);let h=Ws.dot(sc),u=qs.dot(sc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ws,a);rc.subVectors(t,r);let f=Ws.dot(rc),p=qs.dot(rc);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(qs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Jh.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Jh,o);let g=1/(m+v+d);return a=v*g,o=d*g,e.copy(n).addScaledVector(Ws,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ji=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rr),Sa.subVectors(this.max,Rr),Xs.subVectors(t.a,Rr),Ys.subVectors(t.b,Rr),$s.subVectors(t.c,Rr),!cc(qf,Xs,Ys,$s,Sa)))return!1;$i.subVectors(Ys,Xs),Zi.subVectors($s,Ys),ps.subVectors(Xs,$s);let e=[0,-$i.z,$i.y,0,-Zi.z,Zi.y,0,-ps.z,ps.y,$i.z,0,-$i.x,Zi.z,0,-Zi.x,ps.z,0,-ps.x,-$i.y,$i.x,0,-Zi.y,Zi.x,0,-ps.y,ps.x,0];return cc(e,Xs,Ys,$s,Sa)?(ba.crossVectors($i,Zi),e=[ba.x,ba.y,ba.z],cc(e,Xs,Ys,$s,Sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],si=new Y,Ma=new ji,Xs=new Y,Ys=new Y,$s=new Y,$i=new Y,Zi=new Y,ps=new Y,Rr=new Y,Sa=new Y,ba=new Y,ms=new Y,qf=[1,0,0,0,1,0,0,0,1];function cc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var De=new Y,Ea=new kt,Xf=0,Be=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=qe,this.version=0,this._normalizationScale=t!==void 0?hl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vu(t,this.array)}};var zr=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var kr=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yf=new ji,Cr=new Y,hc=new Y,Qi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(hc)),this.expandByPoint(Cr.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$f=0,Vn=new ee,uc=new Si,Zs=new Y,Rn=new ji,Ir=new ji,gi=new Y,Ta=new Y,wa=new Y,pn=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pf(t)?kr:zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ta.addVectors(this.boundingBox.min,Rn.min),wa.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ta),this.boundingBox.expandByPoint(wa)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ta.addVectors(Rn.min,Ir.min),wa.addVectors(Rn.max,Ir.max),Rn.expandByPoint(Ta),Rn.expandByPoint(wa)):(Rn.expandByPoint(Ir.min),Rn.expandByPoint(Ir.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gi.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(t,c),gi.add(Zs)),s=Math.max(s,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new Y,l[L]=new Y;let h=new Y,u=new Y,d=new Y,f=new kt,p=new kt,v=new kt,m=new Y,g=new Y;function _(L,R,D){c[L]=c[R]=c[D]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(N),o[L].add(m),o[R].add(m),o[D].add(m),l[L].add(g),l[R].add(g),l[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,R=w.length;L<R;++L){let D=w[L],N=D.start,C=D.count;for(let B=N,k=Math.min(t.count,N+C);B<k;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let T=new Y,b=new Y,y=new Y,x=new Y;function E(L){y.fromBufferAttribute(s,L),x.copy(y);let R=o[L];T.copy(R),T.sub(y.multiplyScalar(y.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(x.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(x,T).normalize()),b.crossVectors(x,R);let N=b.dot(l[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,N)}for(let L=0,R=n.count;L<R;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,u=new Y;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gi.fromBufferAttribute(t,e),gi.normalize(),t.setXYZ(e,gi.x,gi.y,gi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Be(d,h,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ro=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qc,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Kh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Es()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var un=new Y,ts=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?hl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vu(t,this.data.array)}},dc=new Y,Zf=new Y,Jf=new Bt,ri=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dc.subVectors(n,e).cross(Zf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jf.getNormalMatrix(t),s=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kf=0,ys=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=or,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ss,this.blendDst=Oi,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Di=new Y,fc=new Y,Aa=new Y,Ra=new Y,ao=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fc.copy(t).add(e).multiplyScalar(.5),Aa.copy(e).sub(t).normalize(),Ra.copy(this.origin).sub(fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Aa),o=Ra.dot(this.direction),l=-Ra.dot(Aa),c=Ra.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fc).addScaledVector(Aa,d),f}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,w=n.z-a.z,T=Math.abs(l),b=Math.abs(c),y=Math.abs(h),x,E,L,R,D,N,C,B,k,H,F,G;if(T>=b&&T>=y?(L=l,N=u,k=p,G=g,l>=0?(x=c,E=h,R=d,D=f,C=v,B=m,H=_,F=w):(x=h,E=c,R=f,D=d,C=m,B=v,H=w,F=_)):b>=y?(L=c,N=d,k=v,G=_,c>=0?(x=h,E=l,R=f,D=u,C=m,B=p,H=w,F=g):(x=l,E=h,R=u,D=f,C=p,B=m,H=g,F=w)):(L=h,N=f,k=m,G=w,h>=0?(x=l,E=c,R=u,D=d,C=p,B=v,H=g,F=_):(x=c,E=l,R=d,D=u,C=v,B=p,H=_,F=g)),L===0)return null;let z=x/L,I=E/L,V=1/L,tt=R-z*N,xt=D-I*N,$=C-z*k,nt=B-I*k,ct=H-z*G,Mt=F-I*G,at=ct*nt-Mt*$,Ct=tt*Mt-xt*ct,Ht=$*xt-nt*tt;if(s){if(at<0||Ct<0||Ht<0)return null}else if((at<0||Ct<0||Ht<0)&&(at>0||Ct>0||Ht>0))return null;let Tt=at+Ct+Ht;if(Tt===0)return null;let jt=V*(at*N+Ct*k+Ht*G);return(Tt>0?jt<0:jt>0)?null:this.at(jt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oo=class extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jh=new ee,gs=new ao,Ca=new Qi,Qh=new Y,Ia=new Y,Pa=new Y,La=new Y,tu=new Y,eu=new Y,nu=new Y,Da=new kt,Na=new kt,Fa=new kt,pc=new pe,Ua=new pe,iu=new Y,Oa=new Y,re=class extends Si{constructor(t=new pn,e=new oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ua.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(pc.fromBufferAttribute(a[c],e),o?Ua.addScaledVector(pc,u):Ua.addScaledVector(pc.sub(n),u))}n.add(Ua)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(Ca.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Ca,Qh)===null||gs.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(jh.copy(r).invert(),gs.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=_,b=w;T<b;T+=3){let y=o.getX(T),x=o.getX(T+1),E=o.getX(T+2);s=Ba(this,g,t,n,c,h,u,y,x,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),w=o.getX(m+1),T=o.getX(m+2);s=Ba(this,a,t,n,c,h,u,_,w,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=_,b=w;T<b;T+=3){let y=T,x=T+1,E=T+2;s=Ba(this,g,t,n,c,h,u,y,x,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=m,w=m+1,T=m+2;s=Ba(this,a,t,n,c,h,u,_,w,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jf(i,t,e,n,s,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ss,o),l===null)return null;Oa.copy(o),Oa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Oa);return c<e.near||c>e.far?null:{distance:c,point:Oa.clone(),object:i}}function Ba(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ia),i.getVertexAttribute("position",l,Pa),i.getVertexAttribute("position",c,La);let h=jf(i,t,e,n,Ia,Pa,La,iu);if(h){let u=new Y;Br.getBarycoord(iu,Ia,Pa,La,u),s&&(i.getVertexAttribute("uv",o,Da),i.getVertexAttribute("uv",l,Na),i.getVertexAttribute("uv",c,Fa),h.uv=new kt().addScaledVector(Da,u.x).addScaledVector(Na,u.y).addScaledVector(Fa,u.z)),r&&(i.getVertexAttribute("uv1",o,Da),i.getVertexAttribute("uv1",l,Na),i.getVertexAttribute("uv1",c,Fa),h.uv1=new kt().addScaledVector(Da,u.x).addScaledVector(Na,u.y).addScaledVector(Fa,u.z)),a&&(i.getVertexAttribute("normal",o,tu),i.getVertexAttribute("normal",l,eu),i.getVertexAttribute("normal",c,nu),h.normal=new Y().addScaledVector(tu,u.x).addScaledVector(eu,u.y).addScaledVector(nu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new Y,materialIndex:0};Br.getNormal(Ia,Pa,La,d.normal),h.face=d,h.barycoord=u}return h}var rn=class extends Ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ge,h=ge,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ke=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var xs=new Qi,Qf=new kt(.5,.5),za=new Y,Fi=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],w=r[13],T=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,g-p,b-_).normalize(),s[1].setComponents(c+a,f+h,g+p,b+_).normalize(),s[2].setComponents(c+o,f+u,g+v,b+w).normalize(),s[3].setComponents(c-o,f-u,g-v,b-w).normalize(),n)s[4].setComponents(l,d,m,T).normalize(),s[5].setComponents(c-l,f-d,g-m,b-T).normalize();else if(s[4].setComponents(c-l,f-d,g-m,b-T).normalize(),e===qn)s[5].setComponents(c+l,f+d,g+m,b+T).normalize();else if(e===Dr)s[5].setComponents(l,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=Qf.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(za.x=s.normal.x>0?t.max.x:t.min.x,za.y=s.normal.y>0?t.max.y:t.min.y,za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},su=new ee,lo=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(su,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Hr=class extends Ze{constructor(t=[],e=Bi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gr=class extends Ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends Ze{constructor(t,e,n=Pn,s,r,a,o=ge,l=ge,c,h=_i,u=1){if(h!==_i&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends ai{constructor(t,e=Pn,n=Bi,s,r,a=ge,o=ge,l,c=_i){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},sr=class i extends pn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2));function p(v,m,g,_,w,T,b,y,x,E,L){let R=T/x,D=b/E,N=T/2,C=b/2,B=y/2,k=x+1,H=E+1,F=0,G=0,z=new Y;for(let I=0;I<H;I++){let V=I*D-C;for(let tt=0;tt<k;tt++){let xt=tt*R-N;z[v]=xt*_,z[m]=V*w,z[g]=B,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[g]=y>0?1:-1,h.push(z.x,z.y,z.z),u.push(tt/x),u.push(1-I/E),F+=1}}for(let I=0;I<E;I++)for(let V=0;V<x;V++){let tt=d+V+k*I,xt=d+V+k*(I+1),$=d+(V+1)+k*(I+1),nt=d+(V+1)+k*I;l.push(tt,xt,nt),l.push(xt,$,nt),G+=6}o.addGroup(f,G,L),f+=G,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var mn=class i extends pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let w=0;w<c;w++){let T=w*u-r;p.push(T,-_,0),v.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let w=_+c*g,T=_+c*(g+1),b=_+1+c*(g+1),y=_+1+c*g;f.push(w,T,y),f.push(T,b,y)}this.setIndex(f),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ru(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ru(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function ru(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var qu={clone:Ts,merge:on},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,se=class extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},co=class extends se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ho=class extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uo=class extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fo=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xc:r=t,o=2*e-n;break;case vc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xc:a=t,l=2*n-e;break;case vc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*v+.5*p,T=f*m-f*v;for(let b=0;b!==o;++b)r[b]=g*a[h+b]+_*a[c+b]+w*a[l+b]+T*a[u+b];return r}},po=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},mo=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},go=class extends es{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*d+p*2,_=u[g],w=u[g+1],T=t*d+p*2,b=h[T],y=h[T+1],x=sp(n,e,_,b,s);r[p]=Xu(x,v,w,y,m)}return r}};function Xu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ip(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function sp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Xu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ip(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ka(t.settings)&&(n.settings={inTangents:Js(t.settings.inTangents,Array),outTangents:Js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new go(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case to:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case mc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ka(this.settings)&&(au(this.settings.inTangents,t),au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ka(this.settings)&&(ou(this.settings.inTangents,t),ou(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Df(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ou(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=to;var ns=class extends Cn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Pr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="color";var vo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="number";var _o=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Mi.slerpFlat(r,0,a,c-o,a,c,l);return r}},qr=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Cn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Pr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="vector";var Mo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yu=new Mo,So=class{constructor(t){this.manager=t!==void 0?t:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=new Y,Ga=new Mi,xi=new Y,Ui=class extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ha,Ga,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ha,Ga,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new Y,lu=new kt,cu=new kt,fn=class extends Ui{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,lu,cu),e.subVectors(cu,lu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bo=class extends Ui{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Je=class extends pn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Xr=class extends ro{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Ks=-90,js=1,rr=class extends Si{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ks,js,t,e);s.layers=this.layers,this.add(s);let r=new fn(Ks,js,t,e);r.layers=this.layers,this.add(r);let a=new fn(Ks,js,t,e);a.layers=this.layers,this.add(a);let o=new fn(Ks,js,t,e);o.layers=this.layers,this.add(o);let l=new fn(Ks,js,t,e);l.layers=this.layers,this.add(l);let c=new fn(Ks,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Eo=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $c="\\[\\]\\.:\\/",rp=new RegExp("["+$c+"]","g"),Zc="[^"+$c+"]",ap="[^"+$c.replace("\\.","")+"]",op=/((?:WC+[\/:])*)/.source.replace("WC",Zc),lp=/(WCOD+)?/.source.replace("WCOD",ap),cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),up=new RegExp("^"+op+lp+cp+hp+"$"),dp=["material","materials","bones","map"],Va=["__proto__","constructor","prototype"],_c=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rp,"")}static parseTrackName(t){let e=up.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Va.includes(n)||Va.includes(e.objectIndex)||Va.includes(s)||Va.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=_c;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var yc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Jc(i,t,e,n){let s=fp(n);switch(e){case zc:return i*t;case Jr:return i*t/s.components*s.byteLength;case Io:return i*t/s.components*s.byteLength;case li:return i*t*2/s.components*s.byteLength;case Po:return i*t*2/s.components*s.byteLength;case kc:return i*t*3/s.components*s.byteLength;case Ce:return i*t*4/s.components*s.byteLength;case Lo:return i*t*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:case Uo:return Math.max(i,16)*Math.max(t,8)/4;case Do:case Fo:return Math.max(i,8)*Math.max(t,8)/2;case Oo:case Bo:case ko:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:case ea:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case il:case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case al:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case na:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fp(i){switch(i){case _n:case Fc:return{byteLength:1,components:1};case lr:case Uc:case yn:return{byteLength:2,components:1};case Ro:case Co:return{byteLength:2,components:4};case Pn:case Ao:case qe:return{byteLength:4,components:1};case Oc:case Bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function md(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mp(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let v=d[f],m=d[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,om=`#ifdef USE_ANISOTROPY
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,fm=`uniform sampler2D dfgLUT;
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,e0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,S0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,H0=`#define TOON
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
}`,G0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,$0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:vp,alphamap_pars_fragment:_p,alphatest_fragment:yp,alphatest_pars_fragment:Mp,aomap_fragment:Sp,aomap_pars_fragment:bp,batching_pars_vertex:Ep,batching_vertex:Tp,begin_vertex:wp,beginnormal_vertex:Ap,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Np,color_fragment:Fp,color_pars_fragment:Up,color_pars_vertex:Op,color_vertex:Bp,common:zp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Gp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Wp,colorspace_fragment:qp,colorspace_pars_fragment:Xp,envmap_fragment:Yp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:om,envmap_vertex:Kp,fog_vertex:jp,fog_pars_vertex:Qp,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:am,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:dm,lights_physical_pars_fragment:fm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,lightprobes_pars_fragment:xm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:Sm,map_pars_fragment:bm,map_particle_fragment:Em,map_particle_pars_fragment:Tm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Am,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Im,morphtarget_pars_vertex:Pm,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Nm,normal_pars_fragment:Fm,normal_pars_vertex:Um,normal_vertex:Om,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Gm,opaque_fragment:Vm,packing:Wm,premultiplied_alpha_fragment:qm,project_vertex:Xm,dithering_fragment:Ym,dithering_pars_fragment:$m,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:t0,skinbase_vertex:e0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:s0,specularmap_fragment:r0,specularmap_pars_fragment:a0,tonemapping_fragment:o0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:d0,uv_vertex:f0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:x0,backgroundCube_frag:v0,cube_vert:_0,cube_frag:y0,depth_vert:M0,depth_frag:S0,distance_vert:b0,distance_frag:E0,equirect_vert:T0,equirect_frag:w0,linedashed_vert:A0,linedashed_frag:R0,meshbasic_vert:C0,meshbasic_frag:I0,meshlambert_vert:P0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:N0,meshnormal_vert:F0,meshnormal_frag:U0,meshphong_vert:O0,meshphong_frag:B0,meshphysical_vert:z0,meshphysical_frag:k0,meshtoon_vert:H0,meshtoon_frag:G0,points_vert:V0,points_frag:W0,shadow_vert:q0,shadow_frag:X0,sprite_vert:Y0,sprite_frag:$0},ra=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sr(5,5,5),r=new se({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:In});r.uniforms.tEquirect.value=e;let a=new re(s,r),o=e.minFilter;return e.minFilter===vn&&(e.minFilter=Te),new rr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new rr(1,10,null),this._boxMesh=new re(new sr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pl(i,t,e){return new ra(i,{minFilter:vn,generateMipmaps:t,type:yn,colorSpace:_s,depthBuffer:e})}function hr(i,t,e){return new se({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:gn,blending:In,depthTest:!1,depthWrite:!1})}function $u(i){return hr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zu(i){return hr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Z0=256,Ju=256,J0=512,Qc=class{constructor(t){this._cubeMapGenerator=new fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(cl(6/r),16),Z0),o=Math.min(2*a,Ju),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pl(a,!1,!1),n.texture.minFilter=Te);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=K0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(cl(s),Ju),J0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function K0(){return hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},wi={basic:{uniforms:on([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:on([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:on([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:on([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:on([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:on([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:on([yt.points,yt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:on([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:on([yt.common,yt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:on([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:on([yt.sprite,yt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:on([yt.common,yt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:on([yt.lights,yt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};wi.physical={uniforms:on([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var ul={r:0,b:0,g:0},j0=new ee,gd=new Bt;gd.set(-1,0,0,0,1,0,0,0,1);function Q0(i,t,e,n,s,r){let a=new Qt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function v(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let x=y.mapping;(x===Bi||x===rs||x===$r||x===Zr)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(b):y=t.get(y)}return y}function m(b){let y=b.background,x=f.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(b,x));let E=b.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==E){let L=y.image;if(!(L&&(y.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Qc(i)),x.renderTarget=p.fromTexture(y,E,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(b){let y=!1,x=v(b);x===null?w(a,o):x&&x.isColor&&(w(x,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,y){let x=v(y);x&&x.isCubeTexture?(c===void 0&&(c=new re(new sr(1,1,1),new se({name:"BackgroundCubeMaterial",uniforms:Ts(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gd),c.material.toneMapped=Jt.getTransfer(x.colorSpace)!==he,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new re(new mn(2,2),new se({name:"BackgroundMaterial",uniforms:Ts(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(x.colorSpace)!==he,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,y){b.getRGB(ul,Yc(i)),e.buffers.color.setClear(ul.r,ul.g,ul.b,y,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,w(a,o)},render:g,addToRenderList:_,dispose:T}}function tg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,N,C,B,k){let H=!1,F=u(D,B,C,N);r!==F&&(r=F,c(r.object)),H=f(D,B,C,k),H&&p(D,B,C,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,T(D,N,C,B),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,N,C,B){let k=B.wireframe===!0,H=n[N.id];H===void 0&&(H={},n[N.id]=H);let F=D.isInstancedMesh===!0?D.id:0,G=H[F];G===void 0&&(G={},H[F]=G);let z=G[C.id];z===void 0&&(z={},G[C.id]=z);let I=z[k];return I===void 0&&(I=d(l()),z[k]=I),I}function d(D){let N=[],C=[],B=[];for(let k=0;k<e;k++)N[k]=0,C[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:C,attributeDivisors:B,object:D,attributes:{},index:null}}function f(D,N,C,B){let k=r.attributes,H=N.attributes,F=0,G=C.getAttributes();for(let z in G)if(G[z].location>=0){let V=k[z],tt=H[z];if(tt===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),V===void 0||V.attribute!==tt||tt&&V.data!==tt.data)return!0;F++}return r.attributesNum!==F||r.index!==B}function p(D,N,C,B){let k={},H=N.attributes,F=0,G=C.getAttributes();for(let z in G)if(G[z].location>=0){let V=H[z];V===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(V=D.instanceColor));let tt={};tt.attribute=V,V&&V.data&&(tt.data=V.data),k[z]=tt,F++}r.attributes=k,r.attributesNum=F,r.index=B}function v(){let D=r.newAttributes;for(let N=0,C=D.length;N<C;N++)D[N]=0}function m(D){g(D,0)}function g(D,N){let C=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;C[D]=1,B[D]===0&&(i.enableVertexAttribArray(D),B[D]=1),k[D]!==N&&(i.vertexAttribDivisor(D,N),k[D]=N)}function _(){let D=r.newAttributes,N=r.enabledAttributes;for(let C=0,B=N.length;C<B;C++)N[C]!==D[C]&&(i.disableVertexAttribArray(C),N[C]=0)}function w(D,N,C,B,k,H,F){F===!0?i.vertexAttribIPointer(D,N,C,k,H):i.vertexAttribPointer(D,N,C,B,k,H)}function T(D,N,C,B){v();let k=B.attributes,H=C.getAttributes(),F=N.defaultAttributeValues;for(let G in H){let z=H[G];if(z.location>=0){let I=k[G];if(I===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(I=D.instanceColor)),I!==void 0){let V=I.normalized,tt=I.itemSize,xt=t.get(I);if(xt===void 0)continue;let $=xt.buffer,nt=xt.type,ct=xt.bytesPerElement,Mt=nt===i.INT||nt===i.UNSIGNED_INT||I.gpuType===Ao;if(I.isInterleavedBufferAttribute){let at=I.data,Ct=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Ht=I.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Tt=0;Tt<z.locationSize;Tt++)g(z.location+Tt,at.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Tt=0;Tt<z.locationSize;Tt++)m(z.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Tt=0;Tt<z.locationSize;Tt++)w(z.location+Tt,tt/z.locationSize,nt,V,Ct*ct,(Ht+tt/z.locationSize*Tt)*ct,Mt)}else{if(I.isInstancedBufferAttribute){for(let at=0;at<z.locationSize;at++)g(z.location+at,I.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let at=0;at<z.locationSize;at++)m(z.location+at);i.bindBuffer(i.ARRAY_BUFFER,$);for(let at=0;at<z.locationSize;at++)w(z.location+at,tt/z.locationSize,nt,V,tt*ct,tt/z.locationSize*at*ct,Mt)}}else if(F!==void 0){let V=F[G];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(z.location,V);break;case 3:i.vertexAttrib3fv(z.location,V);break;case 4:i.vertexAttrib4fv(z.location,V);break;default:i.vertexAttrib1fv(z.location,V)}}}}_()}function b(){L();for(let D in n){let N=n[D];for(let C in N){let B=N[C];for(let k in B){let H=B[k];for(let F in H)h(H[F].object),delete H[F];delete B[k]}}delete n[D]}}function y(D){if(n[D.id]===void 0)return;let N=n[D.id];for(let C in N){let B=N[C];for(let k in B){let H=B[k];for(let F in H)h(H[F].object),delete H[F];delete B[k]}}delete n[D.id]}function x(D){for(let N in n){let C=n[N];for(let B in C){let k=C[B];if(k[D.id]===void 0)continue;let H=k[D.id];for(let F in H)h(H[F].object),delete H[F];delete k[D.id]}}}function E(D){for(let N in n){let C=n[N],B=D.isInstancedMesh===!0?D.id:0,k=C[B];if(k!==void 0){for(let H in k){let F=k[H];for(let G in F)h(F[G].object),delete F[G];delete k[H]}delete C[B],Object.keys(C).length===0&&delete n[N]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function eg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ce&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==_n&&x!==qe&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:T,maxSamples:b,samples:y}}function ig(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ri,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,w=_*4,T=g.clippingState||null;l.value=T,T=h(p,d,w,f);for(let b=0;b!==w;++b)T[b]=e[b];g.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,T=f;w!==v;++w,T+=4)a.copy(u[w]).applyMatrix4(_,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Ku=256,sg=3,rg=20,xd=256,vd=16,ag=3,og=new Y,lg=new Qt,ml=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=og}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(lg));let m=new rr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ku,cl(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===rs?this._setSize(t.image.length===0?Ku:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pl(t,!1,!1),n=Math.log2(t)-sg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cg(),this._integrationMaterial=hg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/vd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ag)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ug());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function cg(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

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
	`)}function hg(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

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
	`)}function ug(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rg}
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
	`)}function dg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===$r||f===Zr)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new ra(p.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===$r||f===Zr,v=f===Bi||f===rs;if(p||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ml(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new ml(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===$r?d.mapping=Bi:f===Zr&&(d.mapping=rs),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function fg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function pg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,w=m.count>=65535?kr:zr,T=new w(Math.ceil(_/3)*6,1),b=T.array;if(v!==null){let x=v.array;g=v.version;for(let E=0,L=0;E<_;E+=3){let R=x[E+0],D=x[E+1],N=x[E+2];b[L++]=R,b[L++]=D,b[L++]=D,b[L++]=N,b[L++]=N,b[L++]=R}}else{g=m.version;for(let x=0,E=0;x<_;x+=3){let L=x+0,R=x+1,D=x+2;b[E++]=L,b[E++]=R,b[E++]=R,b[E++]=D,b[E++]=D,b[E++]=L}}T.version=g;let y=r.get(p);y&&t.remove(y),r.set(p,T)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function mg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xg(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let T=o.attributes.position.count*w,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let y=new Float32Array(T*b*4*u),x=new Ur(y,T,b,u);x.type=qe,x.needsUpdate=!0;let E=w*4;for(let R=0;R<u;R++){let D=m[R],N=g[R],C=_[R],B=T*b*4*R;for(let k=0;k<D.count;k++){let H=k*E;f===!0&&(s.fromBufferAttribute(D,k),y[B+H+0]=s.x,y[B+H+1]=s.y,y[B+H+2]=s.z,y[B+H+3]=0),p===!0&&(s.fromBufferAttribute(N,k),y[B+H+4]=s.x,y[B+H+5]=s.y,y[B+H+6]=s.z,y[B+H+7]=0),v===!0&&(s.fromBufferAttribute(C,k),y[B+H+8]=s.x,y[B+H+9]=s.y,y[B+H+10]=s.z,y[B+H+11]=C.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new kt(T,b)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function vg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var _g={[wc]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function yg(i,t,e,n,s,r){let a=new ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pn;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let u=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new re(h,u),f=new bo(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,w=[],T=!1,b=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),l!==null&&l.setSize(y,x);for(let E=0;E<w.length;E++){let L=w[E];L.setSize&&L.setSize(y,x)}},this.setEffects=function(y){w=y,T=w.length>0&&w[0].isRenderPass===!0;let x=a.width,E=a.height;w.length>0&&o===null&&(o=new ze(x,E,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new ze(x,E,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new ai(x,E),r===!0&&(c.format=Ei,c.type=bs)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<w.length;R++){let D=w[R];D.setSize&&D.setSize(x,E),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(y,x){if(m||y.toneMapping===Yn&&w.length===0)return!1;if(_=x,x!==null){let E=x.width,L=x.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return T===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Yn,!0},this.hasRenderPass=function(){return T},this.end=function(y){y.toneMapping=g,m=!0;let x=performance.now(),E=(x-b)/1e3;b=x;let L=a,R=o;for(let D=0;D<w.length;D++){let N=w[D];N.enabled!==!1&&(N.render(y,R,L,E),N.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(p!==y.outputColorSpace||v!==y.toneMapping){p=y.outputColorSpace,v=y.toneMapping,u.defines={},Jt.getTransfer(p)===he&&(u.defines.SRGB_TRANSFER="");let D=_g[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(_),y.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var _d=new Ze,yd=new ai(1,1),Md=new Vr(1),Sd=new Ur,bd=new so,Ed=new Hr,ju=[],Qu=[],td=new Float32Array(16),ed=new Float32Array(9),nd=new Float32Array(4);function ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ju[s];if(r===void 0&&(r=new Float32Array(s),ju[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xl(i,t){let e=Qu[t];e===void 0&&(e=new Int32Array(t),Qu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function Tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;nd.set(n),i.uniformMatrix2fv(this.addr,!1,nd),Ve(e,n)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),Ve(e,n)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;td.set(n),i.uniformMatrix4fv(this.addr,!1,td),Ve(e,n)}}function Rg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function vl(i){return i.version===0&&(i.compareFunction=Wc,i.needsUpdate=!0),i}function Ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vl(yd):r=_d,e.setTexture2D(t||r,s)}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bd,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vl(Md):r=Ed,e.setTextureCube(t||r,s)}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sd,s)}function kg(i){switch(i){case 5126:return Mg;case 35664:return Sg;case 35665:return bg;case 35666:return Eg;case 35674:return Tg;case 35675:return wg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Ig;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}function Hg(i,t){i.uniform1fv(this.addr,t)}function Gg(i,t){let e=ur(t,this.size,2);i.uniform2fv(this.addr,e)}function Vg(i,t){let e=ur(t,this.size,3);i.uniform3fv(this.addr,e)}function Wg(i,t){let e=ur(t,this.size,4);i.uniform4fv(this.addr,e)}function qg(i,t){let e=ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xg(i,t){let e=ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Yg(i,t){let e=ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $g(i,t){i.uniform1iv(this.addr,t)}function Zg(i,t){i.uniform2iv(this.addr,t)}function Jg(i,t){i.uniform3iv(this.addr,t)}function Kg(i,t){i.uniform4iv(this.addr,t)}function jg(i,t){i.uniform1uiv(this.addr,t)}function Qg(i,t){i.uniform2uiv(this.addr,t)}function tx(i,t){i.uniform3uiv(this.addr,t)}function ex(i,t){i.uniform4uiv(this.addr,t)}function nx(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vl(yd):a=_d;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ix(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bd,r[a])}function sx(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vl(Md):a=Ed;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function rx(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sd,r[a])}function ax(i){switch(i){case 5126:return Hg;case 35664:return Gg;case 35665:return Vg;case 35666:return Wg;case 35674:return qg;case 35675:return Xg;case 35676:return Yg;case 5124:case 35670:return $g;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return Kg;case 5125:return jg;case 36294:return Qg;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}var th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kg(e.type)}},eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ax(e.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function id(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){let n=i.name,s=n.length;for(Kc.lastIndex=0;;){let r=Kc.exec(n),a=Kc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){id(e,c===void 0?new th(o,i,t):new eh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new nh(o),id(e,u)),e=u}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ox(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function sd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lx=37297,cx=0;function hx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rd=new Bt;function ux(i){Jt._getMatrix(rd,Jt.workingColorSpace,i);let t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+hx(i.getShaderSource(t),o)}else return r}function dx(i,t){let e=ux(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fx={[wc]:"Linear",[Ac]:"Reinhard",[Rc]:"Cineon",[Cc]:"ACESFilmic",[Pc]:"AgX",[Lc]:"Neutral",[Ic]:"Custom"};function px(i,t){let e=fx[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dl=new Y;function mx(){Jt.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),t=dl.y.toFixed(4),e=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function xx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function sa(i){return i!==""}function od(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(_x,yx)}function yx(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ih(e)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(Mx,Sx)}function Sx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var bx={[Yr]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function Ex(i){return bx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tx={[rs]:"ENVMAP_MODE_REFRACTION"};function wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ax={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[Au]:"ENVMAP_BLENDING_MIX",[Ru]:"ENVMAP_BLENDING_ADD"};function Rx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ax[i.combine]||"ENVMAP_BLENDING_NONE"}function Cx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ex(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wx(e),u=Rx(e),d=gx(e),f=xx(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(sa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(sa).join(`
`),m.length>0&&(m+=`
`)):(v=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),m=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),a=ih(a),a=od(a,e),a=ld(a,e),o=ih(o),o=od(o,e),o=ld(o,e),a=cd(a),o=cd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,w=g+m+o,T=sd(s,s.VERTEX_SHADER,_),b=sd(s,s.FRAGMENT_SHADER,w);s.attachShader(p,T),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(T)||"",C=s.getShaderInfoLog(b)||"",B=D.trim(),k=N.trim(),H=C.trim(),F=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,b);else{let z=ad(s,T,"vertex"),I=ad(s,b,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+z+`
`+I)}else B!==""?Ot("WebGLProgram: Program Info Log:",B):(k===""||H==="")&&(G=!1);G&&(R.diagnostics={runnable:F,programLog:B,vertexShader:{log:k,prefix:v},fragmentShader:{log:H,prefix:m}})}s.deleteShader(T),s.deleteShader(b),x=new cr(s,p),E=vx(s,p)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,lx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=b,this}var Ix=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rh(t),e.set(t,n)),n}},rh=class{constructor(t){this.id=Ix++,this.code=t,this.usedTimes=0}};function Px(i){return i===li||i===ea||i===na}function Lx(i,t,e,n,s,r){let a=new Or,o=new sh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,L,R,D,N){let C=R.fog,B=D.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||k,H),G=d[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&Ot("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let I=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,V=I!==void 0?I.length:0,tt=0;B.morphAttributes.position!==void 0&&(tt=1),B.morphAttributes.normal!==void 0&&(tt=2),B.morphAttributes.color!==void 0&&(tt=3);let xt,$,nt,ct;if(G){let _t=wi[G];xt=_t.vertexShader,$=_t.fragmentShader}else{xt=x.vertexShader,$=x.fragmentShader;let _t=o.getVertexShaderStage(x),qt=o.getFragmentShaderStage(x);o.update(x,_t,qt),nt=_t.id,ct=qt.id}let Mt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Ct=D.isInstancedMesh===!0,Ht=D.isBatchedMesh===!0,Tt=!!x.map,jt=!!x.matcap,de=!!F,Yt=de&&F.isPMREMTexture===!0,Ye=!!x.aoMap,Ae=!!x.lightMap,zn=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,jn=!!x.displacementMap,$e=!!x.emissiveMap,wn=!!x.metalnessMap,kn=!!x.roughnessMap,Hn=x.anisotropy>0,O=x.clearcoat>0,Gn=x.diffuseRoughness>0,be=x.dispersion>0,Ee=x.retroreflectivity>0,dt=x.iridescence>0,Ue=x.sheen>0,Dt=x.transmission>0,zt=Hn&&!!x.anisotropyMap,A=O&&!!x.clearcoatMap,M=O&&!!x.clearcoatNormalMap,W=O&&!!x.clearcoatRoughnessMap,it=Gn&&!!x.diffuseRoughnessMap,et=dt&&!!x.iridescenceMap,ht=dt&&!!x.iridescenceThicknessMap,ft=Ue&&!!x.sheenColorMap,j=Ue&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ut=!!x.specularColorMap,Et=!!x.specularIntensityMap,P=Dt&&!!x.transmissionMap,K=Dt&&!!x.thicknessMap,st=!!x.gradientMap,lt=!!x.alphaMap,gt=x.alphaTest>0,vt=!!x.alphaHash,Nt=!!x.extensions,rt=Yn;x.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Vt=Yt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,It={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:xt,fragmentShader:$,defines:x.defines,customVertexShaderID:nt,customFragmentShaderID:ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Ht,batchingColor:Ht&&D._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&D.instanceColor!==null,instancingMorph:Ct&&D.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Tt,matcap:jt,envMap:de,envMapMode:de&&F.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?Vt.length-1:null,envMapSize:Yt?Vt[0].width:null,aoMap:Ye,lightMap:Ae,bumpMap:zn,normalMap:Se,displacementMap:jn,emissiveMap:$e,normalMapObjectSpace:Se&&x.normalMapType===Pu,normalMapTangentSpace:Se&&x.normalMapType===Hc,packedNormalMap:Se&&x.normalMapType===Hc&&Px(x.normalMap.format),metalnessMap:wn,roughnessMap:kn,anisotropy:Hn,anisotropyMap:zt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:Gn,diffuseRoughnessMap:it,dispersion:be,retroreflection:Ee,iridescence:dt,iridescenceMap:et,iridescenceThicknessMap:ht,sheen:Ue,sheenColorMap:ft,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ut,specularIntensityMap:Et,transmission:Dt,transmissionMap:P,thicknessMap:K,gradientMap:st,opaque:x.transparent===!1&&x.blending===or&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:gt,alphaHash:vt,combine:x.combine,mapUv:Tt&&f(x.map.channel),aoMapUv:Ye&&f(x.aoMap.channel),lightMapUv:Ae&&f(x.lightMap.channel),bumpMapUv:zn&&f(x.bumpMap.channel),normalMapUv:Se&&f(x.normalMap.channel),displacementMapUv:jn&&f(x.displacementMap.channel),emissiveMapUv:$e&&f(x.emissiveMap.channel),metalnessMapUv:wn&&f(x.metalnessMap.channel),roughnessMapUv:kn&&f(x.roughnessMap.channel),anisotropyMapUv:zt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:ut&&f(x.specularColorMap.channel),specularIntensityMapUv:Et&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:K&&f(x.thicknessMap.channel),alphaMapUv:lt&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Se||Hn),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Tt||lt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:tt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Tt&&x.map.isVideoTexture===!0&&Jt.getTransfer(x.map.colorSpace)===he,decodeVideoTextureEmissive:$e&&x.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(x.emissiveMap.colorSpace)===he,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===He,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&x.extensions.multiDraw===!0||Ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)E.push(L),E.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let E=d[x.type],L;if(E){let R=wi[E];L=qu.clone(R.uniforms)}else L=x.uniforms;return L}function w(x,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new Cx(i,E,x,s),c.push(L),h.set(E,L)),L}function T(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:y}}function Dx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,m,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let w=o(d,f,p,v,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(d,f,p,v,m,g){let _=o(d,f,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||Nx),n.length>1&&n.sort(f||ud),s.length>1&&s.sort(f||ud)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Fx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new dd,i.set(n,[a])):s>=r.length?(a=new dd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Qt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function Ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bx=0;function zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kx(i){let t=new Ux,e=Ox(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new ee,a=new ee;function o(c){let h=0,u=0,d=0,f=0,p=0,v=0,m=0,g=0,_=0,w=0,T=0,b=0,y=0,x=0,E=0,L=0;c.sort(zx);for(let D=0,N=c.length;D<N;D++){let C=c[D],B=C.color,k=C.intensity,H=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===li?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=B.r*k,u+=B.g*k,d+=B.b*k;else if(C.isSunLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,I=e.get(C);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=I,n.sunShadowMap[p]=F;let V=z.getViewportCount();for(let tt=0;tt<V;tt++)n.sunShadowMatrix[v+tt]=z.getMatrix(tt),n.sunShadowCascade[v+tt]=z._cascadeData[tt];v+=V,p++}n.sun[f]=G,f++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,I=e.get(C);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,n.directionalShadow[m]=I,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=C.shadow.matrix,b++}n.directional[m]=G,m++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(B).multiplyScalar(k),G.distance=H,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[_]=G;let z=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,z.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[_]=z.matrix,C.castShadow){let I=e.get(C);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,n.spotShadow[_]=I,n.spotShadowMap[_]=F,x++}_++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(B).multiplyScalar(k),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=G,w++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let z=C.shadow,I=e.get(C);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,I.shadowCameraNear=z.camera.near,I.shadowCameraFar=z.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(k),G.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[T]=G,T++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==w||R.hemiLength!==T||R.numSunShadows!==p||R.numDirectionalShadows!==b||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=g,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=w,R.hemiLength=T,R.numSunShadows=p,R.numDirectionalShadows=b,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=E,n.version=Bx++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let T=c[_];if(T.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(g),u++}else if(T.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(T.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function fd(i){let t=new kx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Hx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fd(i),t.set(s,[o])):r>=a.length?(o=new fd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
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
}`,Wx=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],qx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],pd=new ee,ia=new Y,jc=new Y;function Xx(i,t,e){let n=new Fi,s=new kt,r=new kt,a=new pe,o=new ho,l=new uo,c={},h=e.maxTextureSize,u={[ss]:gn,[gn]:ss,[He]:He},d=new se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Gx,fragmentShader:Vx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new pn;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new re(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let g=this.type;this.render=function(y,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===du&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yr);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(In),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let C=g!==this.type;C&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(k=>k.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,k=y.length;B<k;B++){let H=y[B],F=H.shadow;if(F===void 0){Ot("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let G=F.getFrameExtents();s.multiply(G),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,F.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||C===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ar){if(H.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new ze(s.x,s.y,{format:li,type:yn,minFilter:Te,magFilter:Te,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new ai(s.x,s.y,qe),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=_i,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ge,F.map.depthTexture.magFilter=ge}else H.isPointLight?(F.map=new ra(s.x),F.map.depthTexture=new Vr(s.x,Pn)):(F.map=new ze(s.x,s.y),F.map.depthTexture=new ai(s.x,s.y,Pn)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=_i,this.type===Yr?(F.map.depthTexture.compareFunction=z?Vc:Gc,F.map.depthTexture.minFilter=Te,F.map.depthTexture.magFilter=Te):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ge,F.map.depthTexture.magFilter=ge);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let I=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,E);let V=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:E.layers;for(let tt=0;tt<I;tt++){let xt=F.getCamera(tt);if(H.isPointLight){let $=F.camera,nt=F.matrix,ct=H.distance||$.far;ct!==$.far&&($.far=ct,$.updateProjectionMatrix()),ia.setFromMatrixPosition(H.matrixWorld),$.position.copy(ia),jc.copy($.position),jc.add(Wx[tt]),$.up.copy(qx[tt]),$.lookAt(jc),$.updateMatrixWorld(),nt.makeTranslation(-ia.x,-ia.y,-ia.z),pd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),F._frustum.setFromProjectionMatrix(pd,$.coordinateSystem,$.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(F.map),i.clear());let $=F.getViewport(tt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(a)}n=F.getFrustum(tt),T(x,E,xt,H,V,this.type)}F.isPointLightShadow!==!0&&this.type===ar&&_(F,E),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,R,D)};function _(y,x){let E=t.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new ze(s.x,s.y,{format:li,type:yn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,E,d,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,E,f,v,null)}function w(y,x,E,L){let R=null,D=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)R=D;else if(R=E.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=R.uuid,C=x.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let k=B[C];k===void 0&&(k=R.clone(),B[C]=k,x.addEventListener("dispose",b)),R=k}if(R.visible=x.visible,R.wireframe=x.wireframe,L===ar?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=E}return R}function T(y,x,E,L,R,D){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===ar)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);let B=t.update(y),k=y.material;if(Array.isArray(k)){let H=B.groups;for(let F=0,G=H.length;F<G;F++){let z=H[F],I=k[z.materialIndex];if(I&&I.visible){let V=w(y,I,L,D);y.onBeforeShadow(i,y,x,E,B,V,z),i.renderBufferDirect(E,null,B,V,y,z),y.onAfterShadow(i,y,x,E,B,V,z)}}}else if(k.visible){let H=w(y,k,L,D);y.onBeforeShadow(i,y,x,E,B,H,null),i.renderBufferDirect(E,null,B,H,y,null),y.onAfterShadow(i,y,x,E,B,H,null)}}let C=y.children;for(let B=0,k=C.length;B<k;B++)T(C[B],x,E,L,R,D)}function b(y){y.target.removeEventListener("dispose",b);for(let E in c){let L=c[E],R=y.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Yx(i,t){function e(){let P=!1,K=new pe,st=null,lt=new pe(0,0,0,0);return{setMask:function(gt){st!==gt&&!P&&(i.colorMask(gt,gt,gt,gt),st=gt)},setLocked:function(gt){P=gt},setClear:function(gt,vt,Nt,rt,Vt){Vt===!0&&(gt*=rt,vt*=rt,Nt*=rt),K.set(gt,vt,Nt,rt),lt.equals(K)===!1&&(i.clearColor(gt,vt,Nt,rt),lt.copy(K))},reset:function(){P=!1,st=null,lt.set(-1,0,0,0)}}}function n(){let P=!1,K=!1,st=null,lt=null,gt=null;return{setReversed:function(vt){if(K!==vt){let Nt=t.get("EXT_clip_control");vt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),K=vt;let rt=gt;gt=null,this.setClear(rt)}},getReversed:function(){return K},setTest:function(vt){vt?at(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(vt){st!==vt&&!P&&(i.depthMask(vt),st=vt)},setFunc:function(vt){if(K&&(vt=Hu[vt]),lt!==vt){switch(vt){case Xa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=vt}},setLocked:function(vt){P=vt},setClear:function(vt){gt!==vt&&(gt=vt,K&&(vt=1-vt),i.clearDepth(vt))},reset:function(){P=!1,st=null,lt=null,gt=null,K=!1}}}function s(){let P=!1,K=null,st=null,lt=null,gt=null,vt=null,Nt=null,rt=null,Vt=null;return{setTest:function(It){P||(It?at(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(It){K!==It&&!P&&(i.stencilMask(It),K=It)},setFunc:function(It,_t,qt){(st!==It||lt!==_t||gt!==qt)&&(i.stencilFunc(It,_t,qt),st=It,lt=_t,gt=qt)},setOp:function(It,_t,qt){(vt!==It||Nt!==_t||rt!==qt)&&(i.stencilOp(It,_t,qt),vt=It,Nt=_t,rt=qt)},setLocked:function(It){P=It},setClear:function(It){Vt!==It&&(i.clearStencil(It),Vt=It)},reset:function(){P=!1,K=null,st=null,lt=null,gt=null,vt=null,Nt=null,rt=null,Vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,T=null,b=null,y=null,x=null,E=new Qt(0,0,0),L=0,R=!1,D=null,N=null,C=null,B=null,k=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=G>=2);let I=null,V={},tt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),$=new pe().fromArray(tt),nt=new pe().fromArray(xt);function ct(P,K,st,lt){let gt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(P,vt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<st;Nt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(K+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return vt}let Mt={};Mt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(tr),Se(!1),jn(Mc),at(i.CULL_FACE),Ae(In);function at(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ct(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ht(P,K){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[P]===K?!1:(i.bindFramebuffer(P,K),d[P]=K,!0)}function Tt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function jt(P,K){let st=p,lt=!1;if(P){st=f.get(K),st===void 0&&(st=[],f.set(K,st));let gt=P.textures;if(st.length!==gt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Nt=gt.length;vt<Nt;vt++)st[vt]=i.COLOR_ATTACHMENT0+vt;st.length=gt.length,lt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,lt=!0);lt&&i.drawBuffers(st)}function de(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let Yt={[Ms]:i.FUNC_ADD,[fu]:i.FUNC_SUBTRACT,[pu]:i.FUNC_REVERSE_SUBTRACT};Yt[mu]=i.MIN,Yt[To]=i.MAX;let Ye={[oi]:i.ZERO,[an]:i.ONE,[gu]:i.SRC_COLOR,[Ss]:i.SRC_ALPHA,[Su]:i.SRC_ALPHA_SATURATE,[yu]:i.DST_COLOR,[vu]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[Oi]:i.ONE_MINUS_SRC_ALPHA,[Mu]:i.ONE_MINUS_DST_COLOR,[_u]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[Tu]:i.CONSTANT_ALPHA,[wu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(P,K,st,lt,gt,vt,Nt,rt,Vt,It){if(P===In){m===!0&&(Ct(i.BLEND),m=!1);return}if(m===!1&&(at(i.BLEND),m=!0),P!==xn){if(P!==g||It!==R){if((_!==Ms||b!==Ms)&&(i.blendEquation(i.FUNC_ADD),_=Ms,b=Ms),It)switch(P){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFunc(i.ONE,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",P);break}else switch(P){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bc:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",P);break}w=null,T=null,y=null,x=null,E.set(0,0,0),L=0,g=P,R=It}return}gt=gt||K,vt=vt||st,Nt=Nt||lt,(K!==_||gt!==b)&&(i.blendEquationSeparate(Yt[K],Yt[gt]),_=K,b=gt),(st!==w||lt!==T||vt!==y||Nt!==x)&&(i.blendFuncSeparate(Ye[st],Ye[lt],Ye[vt],Ye[Nt]),w=st,T=lt,y=vt,x=Nt),(rt.equals(E)===!1||Vt!==L)&&(i.blendColor(rt.r,rt.g,rt.b,Vt),E.copy(rt),L=Vt),g=P,R=!1}function zn(P,K){P.side===He?Ct(i.CULL_FACE):at(i.CULL_FACE);let st=P.side===gn;K&&(st=!st),Se(st),P.blending===or&&P.transparent===!1?Ae(In):Ae(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let lt=P.stencilWrite;o.setTest(lt),lt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),wn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function jn(P){P!==hu?(at(i.CULL_FACE),P!==N&&(P===Mc?i.cullFace(i.BACK):P===uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),N=P}function $e(P){P!==C&&(F&&i.lineWidth(P),C=P)}function wn(P,K,st){P?(at(i.POLYGON_OFFSET_FILL),(B!==K||k!==st)&&(B=K,k=st,a.getReversed()&&(K=-K,st=-st),i.polygonOffset(K,st))):Ct(i.POLYGON_OFFSET_FILL)}function kn(P){P?at(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function Hn(P){P===void 0&&(P=i.TEXTURE0+H-1),I!==P&&(i.activeTexture(P),I=P)}function O(P,K,st){st===void 0&&(I===null?st=i.TEXTURE0+H-1:st=I);let lt=V[st];lt===void 0&&(lt={type:void 0,texture:void 0},V[st]=lt),(lt.type!==P||lt.texture!==K)&&(I!==st&&(i.activeTexture(st),I=st),i.bindTexture(P,K||Mt[P]),lt.type=P,lt.texture=K)}function Gn(){let P=V[I];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function dt(){try{i.texSubImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function A(){try{i.texStorage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function M(){try{i.texStorage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function W(){try{i.texImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function it(){try{i.texImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function et(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function ht(P,K){u[P]!==K&&(i.pixelStorei(P,K),u[P]=K)}function ft(P){$.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function j(P){nt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),nt.copy(P))}function Q(P,K){let st=c.get(K);st===void 0&&(st=new WeakMap,c.set(K,st));let lt=st.get(P);lt===void 0&&(lt=i.getUniformBlockIndex(K,P.name),i.uniformBlockBinding(K,lt,lt),st.set(P,lt))}function ut(P,K,st){let gt=c.get(K).get(P);l[gt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,st),l[gt]=st)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},I=null,V={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,T=null,b=null,y=null,x=null,E=new Qt(0,0,0),L=0,R=!1,D=null,N=null,C=null,B=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Ct,bindFramebuffer:Ht,getBoundFramebuffer:Tt,drawBuffers:jt,useProgram:de,setBlending:Ae,setMaterial:zn,setFlipSided:Se,setCullFace:jn,setLineWidth:$e,setPolygonOffset:wn,setScissorTest:kn,activeTexture:Hn,bindTexture:O,unbindTexture:Gn,compressedTexImage2D:be,compressedTexImage3D:Ee,texImage2D:W,texImage3D:it,pixelStorei:ht,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:ut,texStorage2D:A,texStorage3D:M,texSubImage2D:dt,texSubImage3D:Ue,compressedTexSubImage2D:Dt,compressedTexSubImage3D:zt,scissor:ft,viewport:j,reset:Et}}function $x(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return m?new OffscreenCanvas(A,M):Nr("canvas")}function _(A,M,W){let it=1,et=zt(A);if((et.width>W||et.height>W)&&(it=W/Math.max(et.width,et.height)),it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ht=Math.floor(it*et.width),ft=Math.floor(it*et.height);d===void 0&&(d=g(ht,ft));let j=M?g(ht,ft):d;return j.width=ht,j.height=ft,j.getContext("2d").drawImage(A,0,0,ht,ft),Ot("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ht+"x"+ft+")."),j}else return"data"in A&&Ot("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function w(A){return A.type===qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,M,W,it,et,ht=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ft;it&&(ft=t.get("EXT_texture_norm16"),ft||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&ft&&(j=ft.R16_EXT),W===i.SHORT&&ft&&(j=ft.R16_SNORM_EXT)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),M===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&ft&&(j=ft.RG16_EXT),W===i.SHORT&&ft&&(j=ft.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_SHORT&&ft&&(j=ft.RGB16_EXT),W===i.SHORT&&ft&&(j=ft.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){let Q=ht?Lr:Jt.getTransfer(et);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Q===he?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ft&&(j=ft.RGBA16_EXT),W===i.SHORT&&ft&&(j=ft.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(A,M){let W;return A?M===null||M===Pn||M===bs?W=i.DEPTH24_STENCIL8:M===qe?W=i.DEPTH32F_STENCIL8:M===lr&&(W=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Pn||M===bs?W=i.DEPTH_COMPONENT24:M===qe?W=i.DEPTH_COMPONENT32F:M===lr&&(W=i.DEPTH_COMPONENT16),W}function E(A,M){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==ge&&A.minFilter!==Te?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function L(A){let M=new WeakRef(A);n.get(A).__ref=M,p.add(M),v.register(A,M,M)}function R(A){let M=n.get(A).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function D(A){C(A.target)}function N(A){B(A.target)}function C(A){A.removeEventListener("dispose",D),R(A),H(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function B(A){A.removeEventListener("dispose",N),R(A),G(A)}function k(){for(let A of p){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):C(M))}p.clear(),u.clear()}function H(A){let M=n.get(A);if(M.__webglInit===void 0)return;let W=A.source,it=f.get(W);if(it){let et=it[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&F(A),Object.keys(it).length===0&&f.delete(W)}n.remove(A)}function F(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let W=A.source,it=f.get(W);delete it[M.__cacheKey],a.memory.textures--}function G(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A&&C(W),A.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let ht=0;ht<M.__webglFramebuffer[et].length;ht++)i.deleteFramebuffer(M.__webglFramebuffer[et][ht]);else i.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)i.deleteFramebuffer(M.__webglFramebuffer[et]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let it=A.textures;for(let et=0,ht=it.length;et<ht;et++){let ft=n.get(it[et]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(it[et])}n.remove(A)}let z=0;function I(){z=0}function V(){return z}function tt(A){z=A}function xt(){let A=z;return A>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,A}function $(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function nt(A,M){let W=n.get(A);if(A.isVideoTexture&&Ue(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let it=A.image;if(it===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(W,A,M);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function ct(A,M){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Ae(W,A,M);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function Mt(A,M){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Ae(W,A,M);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function at(A,M){let W=n.get(A);if(A.version>0&&W.__version!==A.version){zn(W,A,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let Ct={[Xn]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},Ht={[ge]:i.NEAREST,[wo]:i.NEAREST_MIPMAP_NEAREST,[Nc]:i.NEAREST_MIPMAP_LINEAR,[Te]:i.LINEAR,[Cu]:i.LINEAR_MIPMAP_NEAREST,[vn]:i.LINEAR_MIPMAP_LINEAR},Tt={[Du]:i.NEVER,[Wc]:i.ALWAYS,[Nu]:i.LESS,[Gc]:i.LEQUAL,[Fu]:i.EQUAL,[Vc]:i.GEQUAL,[Uu]:i.GREATER,[Ou]:i.NOTEQUAL};function jt(A,M){let W=M.magFilter,it=M.minFilter;if(M.type===qe&&M.format!==_i&&M.format!==Ei&&t.has("OES_texture_float_linear")===!1&&((W!==ge||it!==ge&&it!==wo)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=ge,it=it!==ge&&it!==Te&&M.mipmaps.length>0?wo:ge),i.texParameteri(A,i.TEXTURE_WRAP_S,Ct[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ct[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ct[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ht[W]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ht[it]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Tt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ge||M.minFilter!==Nc&&M.minFilter!==vn||M.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function de(A,M){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",D),L(M));let it=M.source,et=f.get(it);et===void 0&&(et={},f.set(it,et));let ht=$(M);if(ht!==A.__cacheKey){et[ht]===void 0&&(et[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[ht].usedTimes++;let ft=et[A.__cacheKey];ft!==void 0&&(et[A.__cacheKey].usedTimes--,ft.usedTimes===0&&F(M)),A.__cacheKey=ht,A.__webglTexture=et[ht].texture}return W}function Yt(A,M,W){return Math.floor(Math.floor(A/W)/M)}function Ye(A,M,W,it){let ht=A.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,it,M.data);else{ht.sort((Et,P)=>Et.start-P.start);let ft=0;for(let Et=1;Et<ht.length;Et++){let P=ht[ft],K=ht[Et],st=P.start+P.count,lt=Yt(K.start,M.width,4),gt=Yt(P.start,M.width,4);K.start<=st+1&&lt===gt&&Yt(K.start+K.count-1,M.width,4)===lt?P.count=Math.max(P.count,K.start+K.count-P.start):(++ft,ht[ft]=K)}ht.length=ft+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Et=0,P=ht.length;Et<P;Et++){let K=ht[Et],st=Math.floor(K.start/4),lt=Math.ceil(K.count/4),gt=st%M.width,vt=Math.floor(st/M.width),Nt=lt,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,gt,vt,Nt,rt,W,it,M.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function Ae(A,M,W){let it=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=i.TEXTURE_3D);let et=de(A,M),ht=M.source;e.bindTexture(it,A.__webglTexture,i.TEXTURE0+W);let ft=n.get(ht);if(ht.version!==ft.__version||et===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let rt=Jt.getPrimaries(Jt.workingColorSpace),Vt=M.colorSpace===zi?null:Jt.getPrimaries(M.colorSpace),It=M.colorSpace===zi||rt===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=_(M.image,!1,s.maxTextureSize);Q=Dt(M,Q);let ut=r.convert(M.format,M.colorSpace),Et=r.convert(M.type),P=y(M.internalFormat,ut,Et,M.normalized,M.colorSpace,M.isVideoTexture);jt(it,M);let K,st=M.mipmaps,lt=M.isVideoTexture!==!0,gt=ft.__version===void 0||et===!0,vt=ht.dataReady,Nt=E(M,Q);if(M.isDepthTexture)P=x(M.format===Ei,M.type),gt&&(lt?e.texStorage2D(i.TEXTURE_2D,1,P,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,P,Q.width,Q.height,0,ut,Et,null));else if(M.isDataTexture)if(st.length>0){lt&&gt&&e.texStorage2D(i.TEXTURE_2D,Nt,P,st[0].width,st[0].height);for(let rt=0,Vt=st.length;rt<Vt;rt++)K=st[rt],lt?vt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,ut,Et,K.data):e.texImage2D(i.TEXTURE_2D,rt,P,K.width,K.height,0,ut,Et,K.data);M.generateMipmaps=!1}else lt?(gt&&e.texStorage2D(i.TEXTURE_2D,Nt,P,Q.width,Q.height),vt&&Ye(M,Q,ut,Et)):e.texImage2D(i.TEXTURE_2D,0,P,Q.width,Q.height,0,ut,Et,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){lt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,P,st[0].width,st[0].height,Q.depth);for(let rt=0,Vt=st.length;rt<Vt;rt++)if(K=st[rt],M.format!==Ce)if(ut!==null)if(lt){if(vt)if(M.layerUpdates.size>0){let It=Jc(K.width,K.height,M.format,M.type);for(let _t of M.layerUpdates){let qt=K.data.subarray(_t*It/K.data.BYTES_PER_ELEMENT,(_t+1)*It/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,_t,K.width,K.height,1,ut,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,Q.depth,ut,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,P,K.width,K.height,Q.depth,0,K.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,Q.depth,ut,Et,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,P,K.width,K.height,Q.depth,0,ut,Et,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{lt&&gt&&e.texStorage2D(i.TEXTURE_2D,Nt,P,st[0].width,st[0].height);for(let rt=0,Vt=st.length;rt<Vt;rt++)K=st[rt],M.format!==Ce?ut!==null?lt?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,ut,K.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,P,K.width,K.height,0,K.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?vt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,ut,Et,K.data):e.texImage2D(i.TEXTURE_2D,rt,P,K.width,K.height,0,ut,Et,K.data)}else if(M.isDataArrayTexture)if(lt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,P,Q.width,Q.height,Q.depth),vt)if(M.layerUpdates.size>0){let rt=Jc(Q.width,Q.height,M.format,M.type);for(let Vt of M.layerUpdates){let It=Q.data.subarray(Vt*rt/Q.data.BYTES_PER_ELEMENT,(Vt+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,Q.width,Q.height,1,ut,Et,It)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ut,Et,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,Q.width,Q.height,Q.depth,0,ut,Et,Q.data);else if(M.isData3DTexture)lt?(gt&&e.texStorage3D(i.TEXTURE_3D,Nt,P,Q.width,Q.height,Q.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ut,Et,Q.data)):e.texImage3D(i.TEXTURE_3D,0,P,Q.width,Q.height,Q.depth,0,ut,Et,Q.data);else if(M.isFramebufferTexture){if(gt)if(lt)e.texStorage2D(i.TEXTURE_2D,Nt,P,Q.width,Q.height);else{let rt=Q.width,Vt=Q.height;for(let It=0;It<Nt;It++)e.texImage2D(i.TEXTURE_2D,It,P,rt,Vt,0,ut,Et,null),rt>>=1,Vt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==rt){rt.appendChild(Q),u.add(M),rt.onpaint=qt=>{let Le=qt.changedElements;for(let Qn of u)Le.includes(Qn.image)&&(Qn.needsUpdate=!0)},rt.requestPaint();return}let Vt;try{Vt=rt.getElementImageDefaultSize(Q)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;rt.requestPaint();return}let It=Math.ceil(Vt.width),_t=Math.ceil(Vt.height);if(It===0||_t===0)return;(gt||A.__width!==It||A.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=It,A.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:It,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(lt&&gt){let rt=zt(st[0]);e.texStorage2D(i.TEXTURE_2D,Nt,P,rt.width,rt.height)}for(let rt=0,Vt=st.length;rt<Vt;rt++)K=st[rt],lt?vt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ut,Et,K):e.texImage2D(i.TEXTURE_2D,rt,P,ut,Et,K);M.generateMipmaps=!1}else if(lt){if(gt){let rt=zt(Q);e.texStorage2D(i.TEXTURE_2D,Nt,P,rt.width,rt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Et,Q)}else e.texImage2D(i.TEXTURE_2D,0,P,ut,Et,Q);w(M)&&M.mipmapsAutoUpdate===!0&&T(it),ft.__version=ht.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function zn(A,M,W){if(M.image.length!==6)return;let it=de(A,M),et=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let ht=n.get(et);if(et.version!==ht.__version||it===!0){e.activeTexture(i.TEXTURE0+W);let ft=Jt.getPrimaries(Jt.workingColorSpace),j=M.colorSpace===zi?null:Jt.getPrimaries(M.colorSpace),Q=M.colorSpace===zi||ft===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ut=M.isCompressedTexture||M.image[0].isCompressedTexture,Et=M.image[0]&&M.image[0].isDataTexture,P=[];for(let _t=0;_t<6;_t++)!ut&&!Et?P[_t]=_(M.image[_t],!0,s.maxCubemapSize):P[_t]=Et?M.image[_t].image:M.image[_t],P[_t]=Dt(M,P[_t]);let K=P[0],st=r.convert(M.format,M.colorSpace),lt=r.convert(M.type),gt=y(M.internalFormat,st,lt,M.normalized,M.colorSpace),vt=M.isVideoTexture!==!0,Nt=ht.__version===void 0||it===!0,rt=et.dataReady,Vt=E(M,K);jt(i.TEXTURE_CUBE_MAP,M);let It;if(M.isDepthTexture){if(gt=x(M.format===Ei,M.type),Nt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,K.width,K.height,0,st,lt,null)}else if(ut){vt&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,gt,K.width,K.height);for(let _t=0;_t<6;_t++){It=P[_t].mipmaps;for(let qt=0;qt<It.length;qt++){let Le=It[qt];M.format!==Ce?st!==null?vt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,0,0,Le.width,Le.height,st,Le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,gt,Le.width,Le.height,0,Le.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,0,0,Le.width,Le.height,st,lt,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,gt,Le.width,Le.height,0,st,lt,Le.data)}}}else{if(It=M.mipmaps,vt&&Nt){It.length>0&&Vt++;let _t=zt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,gt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Et){vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,P[_t].width,P[_t].height,st,lt,P[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,P[_t].width,P[_t].height,0,st,lt,P[_t].data);for(let qt=0;qt<It.length;qt++){let Qn=It[qt].image[_t].image;vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,0,0,Qn.width,Qn.height,st,lt,Qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,gt,Qn.width,Qn.height,0,st,lt,Qn.data)}}else{vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,st,lt,P[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,st,lt,P[_t]);for(let qt=0;qt<It.length;qt++){let Le=It[qt];vt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,0,0,st,lt,Le.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,gt,st,lt,Le.image[_t])}}}w(M)&&M.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ht.__version=et.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Se(A,M,W,it,et,ht){let ft=r.convert(W.format,W.colorSpace),j=r.convert(W.type),Q=y(W.internalFormat,ft,j,W.normalized,W.colorSpace),ut=n.get(M),Et=n.get(W);if(Et.__renderTarget=M,!ut.__hasExternalTextures){let P=Math.max(1,M.width>>ht),K=Math.max(1,M.height>>ht);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ht,Q,P,K,M.depth,0,ft,j,null):e.texImage2D(et,ht,Q,P,K,0,ft,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),dt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,et,Et.__webglTexture,0,Ee(M)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,et,Et.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jn(A,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let it=M.depthTexture,et=it&&it.isDepthTexture?it.type:null,ht=x(M.stencilBuffer,et),ft=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(M),ht,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(M),ht,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ht,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,A)}else{let it=M.textures;for(let et=0;et<it.length;et++){let ht=it[et],ft=r.convert(ht.format,ht.colorSpace),j=r.convert(ht.type),Q=y(ht.internalFormat,ft,j,ht.normalized,ht.colorSpace);dt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(M),Q,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(A,M,W){let it=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(M.depthTexture);et.__renderTarget=M;let ht=it?M.depthTexture.image[0]:M.depthTexture.image;(!et.__webglTexture||ht.width!==M.width||ht.height!==M.height)&&(ht.width=M.width,ht.height=M.height,M.depthTexture.needsUpdate=!0),it?at(M.depthTexture,0):nt(M.depthTexture,0);let ft=et.__webglTexture,j=Ee(M),Q=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ut=M.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===_i)dt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,Q,ft,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ut,Q,ft,0);else if(M.depthTexture.format===Ei)dt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,Q,ft,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ut,Q,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wn(A){let M=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let it=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=it}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let it=0;it<6;it++)$e(M.__webglFramebuffer[it],A,it);else A.texture.mipmaps.length>0?$e(M.__webglFramebuffer[0],A,0):$e(M.__webglFramebuffer,A,0);else if(W){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=i.createRenderbuffer(),jn(M.__webglDepthbuffer[it],A,!1);else{let et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=M.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ht)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),jn(M.__webglDepthbuffer,A,!1);else{let et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kn(A,M,W){let it=n.get(A);M!==void 0&&Se(it.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&wn(A)}function Hn(A){let M=A.texture,W=n.get(A),it=n.get(M);A.addEventListener("dispose",N),L(A);let et=A.textures,ht=A.isWebGLCubeRenderTarget===!0,ft=et.length>1;if(ft||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=M.version,a.memory.textures++),ht){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<M.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ft)for(let j=0,Q=et.length;j<Q;j++){let ut=n.get(et[j]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&dt(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let ut=r.convert(Q.format,Q.colorSpace),Et=r.convert(Q.type),P=y(Q.internalFormat,ut,Et,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),K=Ee(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,P,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),jn(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),jt(i.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Se(W.__webglFramebuffer[j][Q],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Se(W.__webglFramebuffer[j],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(M)?T(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let j=0,Q=et.length;j<Q;j++){let ut=et[j],Et=n.get(ut),P=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Et.__webglTexture),jt(P,ut),Se(W.__webglFramebuffer,A,ut,i.COLOR_ATTACHMENT0+j,P,0),w(ut)&&T(P)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,it.__webglTexture),jt(j,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Se(W.__webglFramebuffer[Q],A,M,i.COLOR_ATTACHMENT0,j,Q);else Se(W.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,j,0);w(M)?T(j):M.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&wn(A)}function O(A){let M=A.textures;for(let W=0,it=M.length;W<it;W++){let et=M[W];if(w(et)&&et.mipmapsAutoUpdate===!0){let ht=b(A),ft=n.get(et).__webglTexture;e.bindTexture(ht,ft),T(ht),e.unbindTexture()}}}let Gn=[];function be(A){if(A.samples>0){if(dt(A)===!1){let M=A.textures,W=A.width,it=A.height,et=i.COLOR_BUFFER_BIT,ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(A),j=M.length>1;if(j)for(let ut=0;ut<M.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ut=0;ut<M.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let Et=n.get(M[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,W,it,0,0,W,it,et,i.NEAREST),l===!0&&(Gn.length=0,Gn.push(i.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Gn.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ut=0;ut<M.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let Et=n.get(M[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ee(A){return Math.min(s.maxSamples,A.samples)}function dt(A){let M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ue(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Dt(A,M){let W=A.colorSpace,it=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==_s&&W!==zi&&(Jt.getTransfer(W)===he?(it!==Ce||et!==_n)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",W)),M}function zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=I,this.getTextureUnits=V,this.setTextureUnits=tt,this.setTexture2D=nt,this.setTexture2DArray=ct,this.setTexture3D=Mt,this.setTextureCube=at,this.rebindTextures=kn,this.setupRenderTarget=Hn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=wn,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=dt,this.dispose=k}function Zx(i,t){function e(n,s=zi){let r,a=Jt.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===Ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===Ao)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===qe)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===kc)return i.RGB;if(n===Ce)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===Jr)return i.RED;if(n===Io)return i.RED_INTEGER;if(n===li)return i.RG;if(n===Po)return i.RG_INTEGER;if(n===Lo)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===Qr||n===ta)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Do||n===No||n===Fo||n===Uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===zo||n===ko||n===Ho||n===ea||n===Go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===Bo)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ko)return r.COMPRESSED_R11_EAC;if(n===Ho)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ea)return r.COMPRESSED_RG11_EAC;if(n===Go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vo||n===Wo||n===qo||n===Xo||n===Yo||n===$o||n===Zo||n===Jo||n===Ko||n===jo||n===Qo||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ko)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===il||n===sl||n===rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===il)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===ol||n===na||n===ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new se({vertexShader:Jx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new ah,g={},_=e.getContextAttributes(),w=null,T=null,b=[],y=[],x=new kt,E=null,L=null,R=new fn;R.viewport=new pe;let D=new fn;D.viewport=new pe;let N=[R,D],C=new Eo,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=b[$];return nt===void 0&&(nt=new ir,b[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=b[$];return nt===void 0&&(nt=new ir,b[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=b[$];return nt===void 0&&(nt=new ir,b[$]=nt),nt.getHandSpace()};function H($){let nt=y.indexOf($.inputSource);if(nt===-1)return;let ct=b[nt];ct!==void 0&&(ct.update($.inputSource,$.frame,c||a),ct.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let $=0;$<b.length;$++){let nt=y[$];nt!==null&&(y[$]=null,b[$].disconnect(nt))}B=null,k=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(w),f=null,d=null,u=null,s=null,T=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),L!==null){let $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Mt=null,at=null;_.depth&&(at=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=_.stencil?Ei:_i,Mt=_.stencil?bs:Pn);let Ct={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new ze(d.textureWidth,d.textureHeight,{format:Ce,type:_n,depthTexture:new ai(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new ze(f.framebufferWidth,f.framebufferHeight,{format:Ce,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G($){for(let nt=0;nt<$.removed.length;nt++){let ct=$.removed[nt],Mt=y.indexOf(ct);Mt>=0&&(y[Mt]=null,b[Mt].disconnect(ct))}for(let nt=0;nt<$.added.length;nt++){let ct=$.added[nt],Mt=y.indexOf(ct);if(Mt===-1){for(let Ct=0;Ct<b.length;Ct++)if(Ct>=y.length){y.push(ct),Mt=Ct;break}else if(y[Ct]===null){y[Ct]=ct,Mt=Ct;break}if(Mt===-1)break}let at=b[Mt];at&&at.connect(ct)}}function z($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let nt=$.near,ct=$.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),C.near=D.near=R.near=nt,C.far=D.far=R.far=ct,(B!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,k=C.far),C.layers.mask=$.layers.mask|6,R.layers.mask=C.layers.mask&-5,D.layers.mask=C.layers.mask&-3;let Mt=$.parent,at=C.cameras;z(C,Mt);for(let Ct=0;Ct<at.length;Ct++)z(at[Ct],Mt);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),I($,C,Mt)};function I($,nt,ct){ct===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(ct.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=eo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function($){return g[$]};let V=null;function tt($,nt){if(h=nt.getViewerPose(c||a),p=nt,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let Mt=!1;ct.length!==C.cameras.length&&(C.cameras.length=0,Mt=!0);for(let Tt=0;Tt<ct.length;Tt++){let jt=ct[Tt],de=null;if(f!==null)de=f.getViewport(jt);else{let Ye=u.getViewSubImage(d,jt);de=Ye.viewport,Tt===0&&(t.setRenderTargetTextures(T,Ye.colorTexture,Ye.depthStencilTexture),t.setRenderTarget(T))}let Yt=N[Tt];Yt===void 0&&(Yt=new fn,Yt.layers.enable(Tt),Yt.viewport=new pe,N[Tt]=Yt),Yt.matrix.fromArray(jt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(jt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(de.x,de.y,de.width,de.height),Tt===0&&(C.matrix.copy(Yt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Mt===!0&&C.cameras.push(Yt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Tt=u.getDepthInformation(ct[0]);Tt&&Tt.isValid&&Tt.texture&&m.init(Tt,s.renderState)}if(at&&at.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Tt=0;Tt<ct.length;Tt++){let jt=ct[Tt].camera;if(jt){let de=g[jt];de||(de=new Wr,g[jt]=de);let Yt=u.getCameraImage(jt);de.sourceTexture=Yt}}}}for(let ct=0;ct<b.length;ct++){let Mt=y[ct],at=b[ct];Mt!==null&&at!==void 0&&at.update(Mt,nt,c||a)}V&&V($,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}let xt=new md;xt.setAnimationLoop(tt),this.setAnimationLoop=function($){V=$},this.dispose=function(){}}},jx=new ee,Td=new Bt;Td.set(-1,0,0,0,1,0,0,0,1);function Qx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Yc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,w,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,T=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Td),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tv(i,t,e,n){let s={},r={};function a(_,w){let T=w.program;n.uniformBlockBinding(_,T,s[_.id])}function o(_,w){let T=s[_.id];T===void 0&&(p(_),T=l(_),s[_.id]=T,_.addEventListener("dispose",m));let b=w.program;n.updateUBOMapping(_,b);let y=t.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function l(_){let w=i.createBuffer(),T=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],T=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,x=T.length;y<x;y++){let E=T[y];if(Array.isArray(E))for(let L=0,R=E.length;L<R;L++)h(E[L],y,L,b);else h(E,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,T,b){if(d(_,w,T,b)===!0){let y=_.__offset,x=_.value;if(Array.isArray(x)){let E=0;for(let L=0;L<x.length;L++){let R=x[L],D=v(R,!0);u(R,_.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function u(_,w,T){typeof _=="number"||typeof _=="boolean"?w[T]=_:_.isMatrix3?(w[T]=_.elements[0],w[T+1]=_.elements[1],w[T+2]=_.elements[2],w[T+3]=0,w[T+4]=_.elements[3],w[T+5]=_.elements[4],w[T+6]=_.elements[5],w[T+7]=0,w[T+8]=_.elements[6],w[T+9]=_.elements[7],w[T+10]=_.elements[8],w[T+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-T),T):_.toArray(w,T)}function d(_,w,T,b){let y=_.value,x=w+"_"+T;if(Array.isArray(y)){b[x]===void 0&&(b[x]=[]);let E=b[x],L=!1;for(let R=0;R<y.length;R++)f(y[R],E,R)===!0&&(L=!0);return L}return f(y,b,x)}function f(_,w,T){if(w[T]===void 0)return typeof _=="number"||typeof _=="boolean"?w[T]=_:ArrayBuffer.isView(_)?w[T]=_.slice():w[T]=_.clone(),!0;{let b=w[T];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return w[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function p(_){let w=_.uniforms,T=0,b=16;for(let x=0,E=w.length;x<E;x++){let L=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,D=L.length;R<D;R++){let N=L[R],C=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(w[x])||Array.isArray(N.value),k=T;for(let F=0,G=C.length;F<G;F++){let z=C[F],I=v(z,B),V=T%b,tt=V%I.boundary,xt=V+tt;T+=tt,xt!==0&&b-xt<I.storage&&(T+=b-xt),F===0&&(k=T),T+=I.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((T-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let y=T%b;return y>0&&(T+=b-y),_.__size=T,_.__cache={},this}function v(_,w){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=16,T.storage=48):_.isMatrix4?(T.boundary=16,T.storage=64):_.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(_){let w=_.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function nv(){return Ti===null&&(Ti=new rn(ev,16,16,li,yn),Ti.name="DFG_LUT",Ti.minFilter=Te,Ti.magFilter=Te,Ti.wrapS=Wn,Ti.wrapT=Wn,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var gl=class{constructor(t={}){let{canvas:e=Bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_n}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([Lo,Po,Io]),g=new Set([_n,Pn,lr,bs,Ro,Co]),_=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,x=[],E=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,N=null,C=null,B=null,k=null;this._outputColorSpace=dn;let H=0,F=0,G=null,z=-1,I=null,V=new pe,tt=new pe,xt=null,$=new Qt(0),nt=0,ct=e.width,Mt=e.height,at=1,Ct=null,Ht=null,Tt=new pe(0,0,ct,Mt),jt=new pe(0,0,ct,Mt),de=!1,Yt=new Fi,Ye=new lo,Ae=!1,zn=!1,Se=new ee,jn=new Y,$e=new pe,wn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kn=!1;function Hn(){return G===null?at:1}let O=n;function Gn(S,U){return e.getContext(S,U)}let be,Ee,dt,Ue,Dt,zt,A,M,W,it,et,ht,ft,j,Q,ut,Et,P,K,st,lt,gt,vt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",_t,!1),O===null){let U="webgl2";if(O=Gn(U,S),O===null)throw Gn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(S){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ft("WebGLRenderer: "+S.message),S}function Nt(){be=new fg(O),be.init(),lt=new Zx(O,be),Ee=new ng(O,be,t,lt),dt=new Yx(O,be),Ee.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),C=O.createFramebuffer(),B=O.createFramebuffer(),k=O.createFramebuffer(),Ue=new gg(O),Dt=new Dx,zt=new $x(O,be,dt,Dt,Ee,lt,Ue),A=new dg(R),M=new mp(O),gt=new tg(O,M),W=new pg(O,M,Ue,gt),it=new vg(O,W,M,gt,Ue),P=new xg(O,Ee,zt),Q=new ig(Dt),et=new Lx(R,A,be,Ee,gt,Q),ht=new Qx(R,Dt),ft=new Fx,j=new Hx(be),Et=new Q0(R,A,dt,it,p,l),ut=new Xx(R,it,Ee),vt=new tv(O,Ue,Ee,dt),K=new eg(O,be,Ue),st=new mg(O,be,Ue),Ue.programs=et.programs,R.capabilities=Ee,R.extensions=be,R.properties=Dt,R.renderLists=ft,R.shadowMap=ut,R.state=dt,R.info=Ue}v!==_n&&(L=new yg(v,e.width,e.height,o,s,r));let rt=new oh(R,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=be.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=be.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(S){S===void 0||S===at||(at=S,this.setSize(ct,Mt,!1))},this.getSize=function(S){return S.set(ct,Mt)},this.setSize=function(S,U,Z=!0){if(rt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=S,Mt=U,e.width=Math.floor(S*at),e.height=Math.floor(U*at),Z===!0&&(e.style.width=S+"px",e.style.height=U+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(ct*at,Mt*at).floor()},this.setDrawingBufferSize=function(S,U,Z){ct=S,Mt=U,at=Z,e.width=Math.floor(S*Z),e.height=Math.floor(U*Z),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(v===_n){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(V)},this.getViewport=function(S){return S.copy(Tt)},this.setViewport=function(S,U,Z,q){S.isVector4?Tt.set(S.x,S.y,S.z,S.w):Tt.set(S,U,Z,q),dt.viewport(V.copy(Tt).multiplyScalar(Hn()).round())},this.getScissor=function(S){return S.copy(jt)},this.setScissor=function(S,U,Z,q){S.isVector4?jt.set(S.x,S.y,S.z,S.w):jt.set(S,U,Z,q),dt.scissor(tt.copy(jt).multiplyScalar(Hn()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(S){dt.setScissorTest(de=S)},this.setOpaqueSort=function(S){Ct=S},this.setTransparentSort=function(S){Ht=S},this.getClearColor=function(S){return S.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,Z=!0){let q=0;if(S){let X=!1;if(G!==null){let pt=G.texture.format;X=m.has(pt)}if(X){let pt=G.texture.type,wt=g.has(pt),mt=Et.getClearColor(),St=Et.getClearAlpha(),Lt=mt.r,Ut=mt.g,Zt=mt.b;wt?(_[0]=Lt,_[1]=Ut,_[2]=Zt,_[3]=St,O.clearBufferuiv(O.COLOR,0,_)):(w[0]=Lt,w[1]=Ut,w[2]=Zt,w[3]=St,O.clearBufferiv(O.COLOR,0,w))}else q|=O.COLOR_BUFFER_BIT}U&&(q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),L!==null&&L.dispose(),Et.dispose(),ft.dispose(),j.dispose(),zt.dispose(),Dt.dispose(),A.dispose(),it.dispose(),W.dispose(),gt.dispose(),vt.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ch),rt.removeEventListener("sessionend",Ih),hs.stop()};function Vt(S){S.preventDefault(),Fr("WebGLRenderer: Context Lost."),D=!0}function It(){Fr("WebGLRenderer: Context Restored."),D=!1;let S=Ue.autoReset,U=ut.enabled,Z=ut.autoUpdate,q=ut.needsUpdate,X=ut.type;Nt(),Ue.autoReset=S,ut.enabled=U,ut.autoUpdate=Z,ut.needsUpdate=q,ut.type=X}function _t(S){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function qt(S){let U=S.target;U.removeEventListener("dispose",qt),Le(U)}function Le(S){Qn(S),Dt.remove(S)}function Qn(S){let U=Dt.get(S).programs;U!==void 0&&(U.forEach(function(Z){et.releaseProgram(Z)}),(S.isShaderMaterial||S.isNodeMaterial)&&et.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,Z,q,X,pt){U===null&&(U=wn);let wt=X.isMesh&&X.matrixWorld.determinantAffine()<0,mt=Rf(S,U,Z,q,X);dt.setMaterial(q,wt);let St=Z.index,Lt=1;if(q.wireframe===!0){if(St=W.getWireframeAttribute(Z),St===void 0)return;Lt=2}let Ut=Z.drawRange,Zt=Z.attributes.position,Rt=Ut.start*Lt,$t=(Ut.start+Ut.count)*Lt;pt!==null&&(Rt=Math.max(Rt,pt.start*Lt),$t=Math.min($t,(pt.start+pt.count)*Lt)),St!==null?(Rt=Math.max(Rt,0),$t=Math.min($t,St.count)):Zt!=null&&(Rt=Math.max(Rt,0),$t=Math.min($t,Zt.count));let Re=$t-Rt;if(Re<0||Re===1/0)return;gt.setup(X,q,mt,Z,St);let me,fe=K;if(St!==null&&(me=M.get(St),fe=st,fe.setIndex(me)),X.isMesh)q.wireframe===!0?(dt.setLineWidth(q.wireframeLinewidth*Hn()),fe.setMode(O.LINES)):fe.setMode(O.TRIANGLES);else if(X.isLine){let tn=q.linewidth;tn===void 0&&(tn=1),dt.setLineWidth(tn*Hn()),X.isLineSegments?fe.setMode(O.LINES):X.isLineLoop?fe.setMode(O.LINE_LOOP):fe.setMode(O.LINE_STRIP)}else X.isPoints?fe.setMode(O.POINTS):X.isSprite&&fe.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(be.get("WEBGL_multi_draw"))fe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let tn=X._multiDrawStarts,At=X._multiDrawCounts,hn=X._multiDrawCount,le=St?M.get(St).bytesPerElement:1,us=Dt.get(q).currentProgram.getUniforms();for(let en=0;en<hn;en++)us.setValue(O,"_gl_DrawID",en),fe.render(tn[en]/le,At[en])}else if(X.isInstancedMesh)fe.renderInstances(Rt,Re,X.count);else if(Z.isInstancedBufferGeometry){let tn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,At=Math.min(Z.instanceCount,tn);fe.renderInstances(Rt,Re,At)}else fe.render(Rt,Re)};function Rh(S,U,Z,q){N!==null&&S.isNodeMaterial&&N.setObject(q,S),Ae===!0&&Q.setState(S,Z,!1),S.transparent===!0&&S.side===He&&S.forceSinglePass===!1?(S.side=gn,S.needsUpdate=!0,wr(S,U,q),S.side=ss,S.needsUpdate=!0,wr(S,U,q),S.side=He):wr(S,U,q)}this.compile=function(S,U,Z=null){Z===null&&(Z=S),N!==null&&N.renderStart(S,U,Z),y=j.get(Z),y.init(U),E.push(y),Z.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),S!==Z&&S.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),zn=this.localClippingEnabled,Ae=Q.init(this.clippingPlanes,zn),Ae===!0&&Q.setGlobalState(this.clippingPlanes,U),N!==null&&ut.render(y.state.shadowsArray,Z,U);let q=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let pt=X.material;if(pt)if(Array.isArray(pt))for(let wt=0;wt<pt.length;wt++){let mt=pt[wt];Rh(mt,Z,U,X),q.add(mt)}else Rh(pt,Z,U,X),q.add(pt)}),y=E.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(S,U,Z=null){let q=this.compile(S,U,Z);return new Promise(X=>{function pt(){if(q.forEach(function(wt){let St=Dt.get(wt).currentProgram;(St===void 0||St.isReady())&&q.delete(wt)}),q.size===0){X(S);return}setTimeout(pt,10)}be.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Wl=null;function wf(S){Wl&&Wl(S)}function Ch(){hs.stop()}function Ih(){hs.start()}let hs=new md;hs.setAnimationLoop(wf),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(S){Wl=S,rt.setAnimationLoop(S),S===null?hs.stop():hs.start()},rt.addEventListener("sessionstart",Ch),rt.addEventListener("sessionend",Ih),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(S,U);let Z=rt.enabled===!0&&rt.isPresenting===!0,q=L!==null&&(G===null||Z)&&L.begin(R,G);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,U,G),y=j.get(S,E.length),y.init(U),y.state.textureUnits=zt.getTextureUnits(),E.push(y),Se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ye.setFromArrayCamera(U):Yt.setFromProjectionMatrix(Se,qn,U.reversedDepth),zn=this.localClippingEnabled,Ae=Q.init(this.clippingPlanes,zn),b=ft.get(S,x.length),b.init(),x.push(b),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let wt=R.xr.getDepthSensingMesh();wt!==null&&ql(wt,U,-1/0,R.sortObjects)}ql(S,U,0,R.sortObjects),b.finish(),N!==null&&N.updateLights(y.state.lightsArray),R.sortObjects===!0&&b.sort(Ct,Ht),kn=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,kn&&Et.addToRenderList(b,S),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&Q.beginShadows();let X=y.state.shadowsArray;if(ut.render(X,S,U),Ae===!0&&Q.endShadows(),(q&&L.hasRenderPass())===!1){let wt=b.opaque,mt=b.transmissive;if(y.setupLights(),U.isArrayCamera){let St=U.cameras;if(mt.length>0)for(let Lt=0,Ut=St.length;Lt<Ut;Lt++){let Zt=St[Lt];Lh(wt,mt,S,Zt)}kn&&Et.render(S);for(let Lt=0,Ut=St.length;Lt<Ut;Lt++){let Zt=St[Lt];Ph(b,S,Zt,Zt.viewport)}}else mt.length>0&&Lh(wt,mt,S,U),kn&&Et.render(S),Ph(b,S,U)}G!==null&&F===0&&(zt.updateMultisampleRenderTarget(G),zt.updateRenderTargetMipmap(G)),q&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,U),gt.resetDefaultState(),z=-1,I=null,E.pop(),E.length>0?(y=E[E.length-1],zt.setTextureUnits(y.state.textureUnits),Ae===!0&&Q.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,N!==null&&N.renderEnd()};function ql(S,U,Z,q){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)y.pushLight(S),S.castShadow&&y.pushShadow(S);else if(S.isSprite){let wt=U.isArrayCamera?Ye:Yt;if(!S.frustumCulled||S.intersectsFrustum(wt)){q&&$e.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Se);let mt=it.update(S),St=S.material;St.visible&&b.push(S,mt,St,Z,$e.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let wt=U.isArrayCamera?Ye:Yt;if(!S.frustumCulled||S.intersectsFrustum(wt)){let mt=it.update(S),St=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),$e.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),$e.copy(mt.boundingSphere.center)),$e.applyMatrix4(S.matrixWorld).applyMatrix4(Se)),Array.isArray(St)){let Lt=mt.groups;for(let Ut=0,Zt=Lt.length;Ut<Zt;Ut++){let Rt=Lt[Ut],$t=St[Rt.materialIndex];$t&&$t.visible&&b.push(S,mt,$t,Z,$e.z,Rt,U)}}else St.visible&&b.push(S,mt,St,Z,$e.z,null,U)}}}let pt=S.children;for(let wt=0,mt=pt.length;wt<mt;wt++)ql(pt[wt],U,Z,q)}function Ph(S,U,Z,q){let{opaque:X,transmissive:pt,transparent:wt}=S;y.setupLightsView(Z),Ae===!0&&Q.setGlobalState(R.clippingPlanes,Z),q&&dt.viewport(V.copy(q)),X.length>0&&xa(X,U,Z),pt.length>0&&xa(pt,U,Z),wt.length>0&&xa(wt,U,Z),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Lh(S,U,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[q.id]===void 0){let Rt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[q.id]=new ze(1,1,{generateMipmaps:!0,type:Rt?yn:_n,minFilter:vn,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let pt=y.state.transmissionRenderTarget[q.id],wt=q.viewport||V;pt.setSize(wt.z*R.transmissionResolutionScale,wt.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),St=R.getActiveCubeFace(),Lt=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor($),nt=R.getClearAlpha(),nt<1&&R.setClearColor(16777215,.5),R.clear(),kn&&Et.render(Z);let Ut=R.toneMapping;R.toneMapping=Yn;let Zt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),y.setupLightsView(q),Ae===!0&&Q.setGlobalState(R.clippingPlanes,q),xa(S,Z,q),zt.updateMultisampleRenderTarget(pt),zt.updateRenderTargetMipmap(pt),be.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let $t=0,Re=U.length;$t<Re;$t++){let me=U[$t],{object:fe,geometry:tn,material:At,group:hn}=me;if(At.side===He&&fe.layers.test(q.layers)){let le=At.side;At.side=gn,At.needsUpdate=!0,Dh(fe,Z,q,tn,At,hn),At.side=le,At.needsUpdate=!0,Rt=!0}}Rt===!0&&(zt.updateMultisampleRenderTarget(pt),zt.updateRenderTargetMipmap(pt))}R.setRenderTarget(mt,St,Lt),R.setClearColor($,nt),Zt!==void 0&&(q.viewport=Zt),R.toneMapping=Ut}function xa(S,U,Z){let q=U.isScene===!0?U.overrideMaterial:null;for(let X=0,pt=S.length;X<pt;X++){let wt=S[X],{object:mt,geometry:St,group:Lt}=wt,Ut=wt.material;Ut.allowOverride===!0&&q!==null&&(Ut=q),mt.layers.test(Z.layers)&&Dh(mt,U,Z,St,Ut,Lt)}}function Dh(S,U,Z,q,X,pt){N!==null&&X.isNodeMaterial&&N.setObject(S,X),S.onBeforeRender(R,U,Z,q,X,pt),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(R,U,Z,q,S,pt),X.transparent===!0&&X.side===He&&X.forceSinglePass===!1?(X.side=gn,X.needsUpdate=!0,R.renderBufferDirect(Z,U,q,X,S,pt),X.side=ss,X.needsUpdate=!0,R.renderBufferDirect(Z,U,q,X,S,pt),X.side=He):R.renderBufferDirect(Z,U,q,X,S,pt),S.onAfterRender(R,U,Z,q,X,pt)}function Nh(S){let U=0;for(let Z of S)Z.texture!==null&&U++;return U}function wr(S,U,Z){U.isScene!==!0&&(U=wn);let q=Dt.get(S),X=y.state.lights,pt=y.state.shadowsArray,wt=X.state.version,mt=et.getParameters(S,X.state,pt,U,Z,y.state.lightProbeGridArray),St=et.getProgramCacheKey(mt),Lt=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let Ut=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=A.get(S.envMap||q.environment,Ut),q.envMapRotation=q.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Lt===void 0&&(S.addEventListener("dispose",qt),Lt=new Map,q.programs=Lt,q.programVariants=new Map);let Zt=Lt.get(St);if(Zt!==void 0){if(q.currentProgram===Zt&&q.lightsStateVersion===wt)return Uh(S,mt),Zt}else mt.uniforms=et.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,Z,mt),S.onBeforeCompile(mt,R),Zt=et.acquireProgram(mt,St),Lt.set(St,Zt),q.uniforms=mt.uniforms;let Rt=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Rt.clippingPlanes=Q.uniform),Uh(S,mt),q.needsLights=If(S),q.lightsStateVersion=wt,q.needsLights&&(Rt.ambientLightColor.value=X.state.ambient,Rt.sunLights.value=X.state.sun,Rt.sunLightShadows.value=X.state.sunShadow,Rt.directionalLights.value=X.state.directional,Rt.directionalLightShadows.value=X.state.directionalShadow,Rt.spotLights.value=X.state.spot,Rt.spotLightShadows.value=X.state.spotShadow,Rt.rectAreaLights.value=X.state.rectArea,Rt.ltc_1.value=X.state.rectAreaLTC1,Rt.ltc_2.value=X.state.rectAreaLTC2,Rt.pointLights.value=X.state.point,Rt.pointLightShadows.value=X.state.pointShadow,Rt.hemisphereLights.value=X.state.hemi,Rt.sunShadowMatrix.value=X.state.sunShadowMatrix,Rt.sunShadowCascade.value=X.state.sunShadowCascade,Rt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Rt.spotLightMatrix.value=X.state.spotLightMatrix,Rt.spotLightMap.value=X.state.spotLightMap,Rt.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=Nh(y.state.lightProbeGridArray),q.currentProgram=Zt,q.uniformsList=null,Zt}function Af(S,U,Z,q,X){let pt=Dt.get(S),wt=pt.currentProgram.id+","+q+","+X,mt=pt.programVariants.get(wt);return mt===void 0?(mt=wr(S,U,Z),pt.programVariants.set(wt,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=q,pt.toneMapping=X),mt}function Fh(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=cr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Uh(S,U){let Z=Dt.get(S);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function Rf(S,U,Z,q,X){U.isScene!==!0&&(U=wn),zt.resetTextureUnits();let pt=U.fog,wt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,mt=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Jt.workingColorSpace,St=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Lt=A.get(q.envMap||wt,St),Ut=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Zt=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Rt=!!Z.morphAttributes.position,$t=!!Z.morphAttributes.normal,Re=!!Z.morphAttributes.color,me=Yn;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(me=R.toneMapping);let fe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,tn=fe!==void 0?fe.length:0,At=Dt.get(q),hn=y.state.lights;if(Ae===!0&&(zn===!0||S!==I)){let ve=S===I&&q.id===z;Q.setState(q,S,ve)}let le=!1,us=!1;q.version===At.__version?At.needsLights&&At.lightsStateVersion!==hn.state.version||X.isBatchedMesh&&At.batching===!1||!X.isBatchedMesh&&At.batching===!0||X.isBatchedMesh&&At.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&At.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&At.instancing===!1||!X.isInstancedMesh&&At.instancing===!0||X.isSkinnedMesh&&At.skinning===!1||!X.isSkinnedMesh&&At.skinning===!0||X.isInstancedMesh&&At.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&At.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&At.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&At.instancingMorph===!1&&X.morphTexture!==null||At.envMap!==Lt||q.fog===!0&&At.fog!==pt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Q.numPlanes||At.numIntersection!==Q.numIntersection)||At.vertexAlphas!==Ut||At.vertexTangents!==Zt||At.morphTargets!==Rt||At.morphNormals!==$t||At.morphColors!==Re||At.morphTargetsCount!==tn||At.numLightProbeGrids!==Nh(y.state.lightProbeGridArray)?le=!0:(At.outputColorSpace!==mt||At.toneMapping!==me)&&(us=!0):(le=!0,At.__version=q.version);let en=At.currentProgram;(le===!0||us===!0)&&(en=us===!0?Af(q,U,X,mt,me):wr(q,U,X),N&&q.isNodeMaterial&&N.onUpdateProgram(q,en,At));let va=!1,Xi=!1,ds=!1,ie=en.getUniforms(),We=At.uniforms;if(dt.useProgram(en.program)&&(va=!0,Xi=!0,ds=!0),q.id!==z&&(z=q.id,Xi=!0),va||I!==S){dt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ie.setValue(O,"projectionMatrix",S.projectionMatrix),ie.setValue(O,"viewMatrix",S.matrixWorldInverse);let Oe=ie.map.cameraPosition;Oe!==void 0&&Oe.setValue(O,jn.setFromMatrixPosition(S.matrixWorld)),Ee.logarithmicDepthBuffer&&ie.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ie.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),I!==S&&(I=S,Xi=!0,ds=!0)}if(At.needsLights&&(hn.state.sunShadowMap.length>0&&ie.setValue(O,"sunShadowMap",hn.state.sunShadowMap,zt),hn.state.directionalShadowMap.length>0&&ie.setValue(O,"directionalShadowMap",hn.state.directionalShadowMap,zt),hn.state.spotShadowMap.length>0&&ie.setValue(O,"spotShadowMap",hn.state.spotShadowMap,zt),hn.state.pointShadowMap.length>0&&ie.setValue(O,"pointShadowMap",hn.state.pointShadowMap,zt)),X.isSkinnedMesh){ie.setOptional(O,X,"bindMatrix"),ie.setOptional(O,X,"bindMatrixInverse");let ve=X.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),ie.setValue(O,"boneTexture",ve.boneTexture,zt))}X.isBatchedMesh&&(ie.setOptional(O,X,"batchingTexture"),ie.setValue(O,"batchingTexture",X._matricesTexture,zt),ie.setOptional(O,X,"batchingIdTexture"),ie.setValue(O,"batchingIdTexture",X._indirectTexture,zt),ie.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ie.setValue(O,"batchingColorTexture",X._colorsTexture,zt));let ti=Z.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&P.update(X,Z,en),(Xi||At.receiveShadow!==X.receiveShadow)&&(At.receiveShadow=X.receiveShadow,ie.setValue(O,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(We.envMapIntensity.value=U.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=nv()),Xi){if(ie.setValue(O,"toneMappingExposure",R.toneMappingExposure),At.needsLights&&Cf(We,ds),pt&&q.fog===!0&&ht.refreshFogUniforms(We,pt),ht.refreshMaterialUniforms(We,q,at,Mt,y.state.transmissionRenderTarget[S.id]),At.needsLights&&At.numLightProbeGrids>0){let ve=T,Oe=0;for(let mi of y.state.lightProbeGridArray)mi.texture!==null&&(ve.textures[Oe]=mi.texture,ve.min[Oe]=mi.boundingBox.min,ve.max[Oe]=mi.boundingBox.max,ve.resolution[Oe]=mi.resolution,ve.intensity[Oe]=mi.intensity,Oe++);for(let mi in ve)ve[mi].length=Oe;We.probesSH.value=ve.textures,We.probesMin.value=ve.min,We.probesMax.value=ve.max,We.probesResolution.value=ve.resolution,We.probesIntensity.value=ve.intensity}cr.upload(O,Fh(At),We,zt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(cr.upload(O,Fh(At),We,zt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ie.setValue(O,"center",X.center),ie.setValue(O,"modelViewMatrix",X.modelViewMatrix),ie.setValue(O,"normalMatrix",X.normalMatrix),ie.setValue(O,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let ve=q.uniformsGroups;for(let Oe=0,mi=ve.length;Oe<mi;Oe++){let Bh=ve[Oe];vt.update(Bh,en),vt.bind(Bh,en)}}return en}function Cf(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function If(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(S,U,Z){let q=Dt.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Dt.get(S.texture).__webglTexture=U,Dt.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let Z=Dt.get(S);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,Z=0){G=S,H=U,F=Z;let q=null,X=!1,pt=!1;if(S){let mt=Dt.get(S);if(mt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(O.FRAMEBUFFER,mt.__webglFramebuffer),V.copy(S.viewport),tt.copy(S.scissor),xt=S.scissorTest,dt.viewport(V),dt.scissor(tt),dt.setScissorTest(xt),z=-1;return}else if(mt.__webglFramebuffer===void 0)zt.setupRenderTarget(S);else if(mt.__hasExternalTextures)zt.rebindTextures(S,Dt.get(S.texture).__webglTexture,Dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ut=S.depthTexture;if(mt.__boundDepthTexture!==Ut){if(Ut!==null&&Dt.has(Ut)&&(S.width!==Ut.image.width||S.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(S)}}let St=S.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(pt=!0);let Lt=Dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?q=Lt[U][Z]:q=Lt[U],X=!0):S.samples>0&&zt.useMultisampledRTT(S)===!1?q=Dt.get(S).__webglMultisampledFramebuffer:Array.isArray(Lt)?q=Lt[Z]:q=Lt,V.copy(S.viewport),tt.copy(S.scissor),xt=S.scissorTest}else V.copy(Tt).multiplyScalar(at).round(),tt.copy(jt).multiplyScalar(at).round(),xt=de;if(Z!==0&&(q=C),dt.bindFramebuffer(O.FRAMEBUFFER,q)&&dt.drawBuffers(S,q),dt.viewport(V),dt.scissor(tt),dt.setScissorTest(xt),X){let mt=Dt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,Z)}else if(pt){let mt=U;for(let St=0;St<S.textures.length;St++){let Lt=Dt.get(S.textures[St]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+St,Lt.__webglTexture,Z,mt)}}else if(S!==null&&Z!==0){let mt=Dt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,Z)}z=-1};function Oh(S){let U=Dt.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=Ee.textureFormatReadable(S.format),U.__typeReadable=Ee.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,Z,q,X,pt,wt,mt=0){if(!(S&&S.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt]),Array.isArray(St)&&(St=St[0]),St){let Lt=dt.getBoundFramebuffer(O.READ_FRAMEBUFFER);dt.bindFramebuffer(O.READ_FRAMEBUFFER,St);try{let Ut=S.textures[mt],Zt=Ut.format,Rt=Ut.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let $t=Oh(Ut);if($t.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-q&&Z>=0&&Z<=S.height-X&&O.readPixels(U,Z,q,X,lt.convert(Zt),lt.convert(Rt),pt)}finally{dt.bindFramebuffer(O.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(S,U,Z,q,X,pt,wt,mt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt]),Array.isArray(St)&&(St=St[0]),St)if(U>=0&&U<=S.width-q&&Z>=0&&Z<=S.height-X){let Lt=dt.getBoundFramebuffer(O.READ_FRAMEBUFFER);dt.bindFramebuffer(O.READ_FRAMEBUFFER,St);let Ut=S.textures[mt],Zt=Ut.format,Rt=Ut.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let $t=Oh(Ut);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Re),O.bufferData(O.PIXEL_PACK_BUFFER,pt.byteLength,O.STREAM_READ),O.readPixels(U,Z,q,X,lt.convert(Zt),lt.convert(Rt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(O.READ_FRAMEBUFFER,Lt);let me=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ku(O,me,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Re),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Re),O.deleteSync(me),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,Z=0){let q=Math.pow(2,-Z),X=Math.floor(S.image.width*q),pt=Math.floor(S.image.height*q),wt=U!==null?U.x:0,mt=U!==null?U.y:0;zt.setTexture2D(S,0),dt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,wt,mt,X,pt),dt.unbindTexture()},this.copyTextureToTexture=function(S,U,Z=null,q=null,X=0,pt=0){let wt,mt,St,Lt,Ut,Zt,Rt,$t,Re,me=S.isCompressedTexture?S.mipmaps[pt]:S.image;if(Z!==null)wt=Z.max.x-Z.min.x,mt=Z.max.y-Z.min.y,St=Z.isBox3?Z.max.z-Z.min.z:1,Lt=Z.min.x,Ut=Z.min.y,Zt=Z.isBox3?Z.min.z:0;else{let ie=Math.pow(2,-X);wt=Math.floor(S.width*ie),mt=Math.floor(S.height*ie),S.isDataArrayTexture?St=me.depth:S.isData3DTexture?St=Math.floor(me.depth*ie):St=1,Lt=0,Ut=0,Zt=0}q!==null?(Rt=q.x,$t=q.y,Re=q.z):(Rt=0,$t=0,Re=0);let fe=lt.convert(U.format),tn=lt.convert(U.type),At;U.isData3DTexture?(zt.setTexture3D(U,0),At=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(zt.setTexture2DArray(U,0),At=O.TEXTURE_2D_ARRAY):(zt.setTexture2D(U,0),At=O.TEXTURE_2D),dt.activeTexture(O.TEXTURE0),dt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),dt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),dt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let hn=dt.getParameter(O.UNPACK_ROW_LENGTH),le=dt.getParameter(O.UNPACK_IMAGE_HEIGHT),us=dt.getParameter(O.UNPACK_SKIP_PIXELS),en=dt.getParameter(O.UNPACK_SKIP_ROWS),va=dt.getParameter(O.UNPACK_SKIP_IMAGES);dt.pixelStorei(O.UNPACK_ROW_LENGTH,me.width),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me.height),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,Lt),dt.pixelStorei(O.UNPACK_SKIP_ROWS,Ut),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,Zt);let Xi=S.isDataArrayTexture||S.isData3DTexture,ds=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let ie=Dt.get(S),We=Dt.get(U),ti=Dt.get(ie.__renderTarget),ve=Dt.get(We.__renderTarget);dt.bindFramebuffer(O.READ_FRAMEBUFFER,ti.__webglFramebuffer),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Oe=0;Oe<St;Oe++)Xi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(S).__webglTexture,X,Zt+Oe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(U).__webglTexture,pt,Re+Oe)),O.blitFramebuffer(Lt,Ut,Lt+wt,Ut+mt,Rt,$t,Rt+wt,$t+mt,O.DEPTH_BUFFER_BIT,O.NEAREST);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Dt.has(S)){let ie=Dt.get(S),We=Dt.get(U);dt.bindFramebuffer(O.READ_FRAMEBUFFER,B),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let ti=0;ti<St;ti++)Xi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ie.__webglTexture,X,Zt+ti):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ie.__webglTexture,X),ds?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.__webglTexture,pt,Re+ti):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,We.__webglTexture,pt),X!==0?O.blitFramebuffer(Lt,Ut,Lt+wt,Ut+mt,Rt,$t,Rt+wt,$t+mt,O.COLOR_BUFFER_BIT,O.NEAREST):ds?O.copyTexSubImage3D(At,pt,Rt,$t,Re+ti,Lt,Ut,wt,mt):O.copyTexSubImage2D(At,pt,Rt,$t,Lt,Ut,wt,mt);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ds?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(At,pt,Rt,$t,Re,wt,mt,St,fe,tn,me.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(At,pt,Rt,$t,Re,me.width,me.height,St,fe,me.data):O.texSubImage3D(At,pt,Rt,$t,Re,wt,mt,St,fe,tn,me):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pt,Rt,$t,wt,mt,fe,tn,me.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pt,Rt,$t,me.width,me.height,fe,me.data):O.texSubImage2D(O.TEXTURE_2D,pt,Rt,$t,wt,mt,fe,tn,me);dt.pixelStorei(O.UNPACK_ROW_LENGTH,hn),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,le),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,us),dt.pixelStorei(O.UNPACK_SKIP_ROWS,en),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,va),pt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(At),dt.unbindTexture()},this.initRenderTarget=function(S){Dt.get(S).__webglFramebuffer===void 0&&zt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?zt.setTextureCube(S,0):S.isData3DTexture?zt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?zt.setTexture2DArray(S,0):zt.setTexture2D(S,0),dt.unbindTexture()},this.resetState=function(){H=0,F=0,G=null,dt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var aa=512,Ie=1024,as="?v=1",Mn=(i,t,e)=>i<t?t:i>e?e:i,$n=(i,t,e)=>i+(t-i)*e,ln=(i,t,e)=>{let n=Mn((e-i)/(t-i),0,1);return n*n*(3-2*n)},ws=null,_l=Ie-1;async function wd(i){let t=new Uint8Array(await new Response((await fetch(i+"dunes.bin"+as)).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),e=512,n=e*e,s=new Float32Array(n),r=new Int32Array(e);for(let c=0,h=0;c<e;c++){let u=0,d=0;for(let f=0;f<e;f++,h++){let p=t[h]|t[n+h]<<8;p>32767&&(p-=65536);let v=r[f],m=p+u+v-d;d=v,u=m,r[f]=m,s[h]=m/200}}let a=[[1/6,4/6,1/6,0],[1/48,23/48,23/48,1/48]],o=new Float32Array(e*Ie);for(let c=0;c<e;c++)for(let h=0;h<Ie;h++){let u=h>>1,d=a[h&1],f=0;for(let p=0;p<4;p++)f+=d[p]*s[c*e+(u+p-1&511)];o[c*Ie+h]=f}ws=new Float32Array(Ie*Ie);for(let c=0;c<Ie;c++){let h=c>>1,u=a[c&1],d=[0,1,2,3].map(f=>(h+f-1&511)*Ie);for(let f=0;f<Ie;f++)ws[c*Ie+f]=u[0]*o[d[0]+f]+u[1]*o[d[1]+f]+u[2]*o[d[2]+f]+u[3]*o[d[3]+f]}let l=new rn(ws,Ie,Ie,Jr,qe);return l.wrapS=l.wrapT=Xn,l.needsUpdate=!0,l}function ne(i,t){let e=(i+aa/2)*2-.5,n=(t+aa/2)*2-.5,s=Math.floor(e),r=Math.floor(n),a=e-s,o=n-r,l=s&_l,c=s+1&_l,h=(r&_l)*Ie,u=(r+1&_l)*Ie;return(ws[h+l]*(1-a)+ws[h+c]*a)*(1-o)+(ws[u+l]*(1-a)+ws[u+c]*a)*o}var ci=(i=0,t=0,e=0)=>new Y(i,t,e),we=i=>({value:i}),ki=[[.05,.78,1],[1,.1,.05],[.16,1,.16],[.52,.16,1],[1,.13,.55],[.06,.26,1],[1,.76,.04],[.62,.69,.8]],Zn=["#35dcff","#ff5b45","#5dff6a","#a978ff","#ff62bd","#5b86ff","#ffdb45","#eef4ff"],As=[1,.5,.12],bt={eye:we(ci()),sunDir:we(ci(0,1,0)),sunC:we(ci()),skyC:we(ci()),gndC:we(ci()),hazC:we(ci()),zenC:we(ci()),glC:we(ci()),dens:we(.004),low:we(.004),day:we(1),star:we(0),moonDir:we(ci(0,1,0)),time:we(0),uC:we(null),uS:we(null),uL:we(null),uT:we(null),uN:we(null),hue:we([...ki.map(i=>ci(...i)),ci()]),me:we(0),lit:we(1),arena:we(192)},ye=`precision highp float; precision highp sampler2D;
uniform vec3 eye,sunDir,sunC,skyC,gndC,hazC,zenC,glC,moonDir; uniform float dens,low,day,star,time,lit; uniform vec3 hue[9];
vec2 wuv(vec2 p){ return p*(1./512.)+.5; }
float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(k*sqrt(k)); }
/* light that the dusty air sends to the eye from far away */
vec3 glow(vec3 d){ float c=dot(d,sunDir); return hazC+glC*(hg(c,.42)*.55+hg(c,.80)*.12); }
float od(vec3 p){ vec3 r=p-eye; float L=length(r), a=max(eye.y,-2.), b=max(p.y,-2.), dy=b-a; float h1=abs(dy)<.3?exp(-a/42.):42.*(exp(-a/42.)-exp(-b/42.))/dy, h2=abs(dy)<.05?exp(-a/9.):9.*(exp(-a/9.)-exp(-b/9.))/dy; return L*(dens*h1+low*h2); }
vec3 airy(vec3 c,vec3 p){ float T=exp(-od(p)); return c*T+glow(normalize(p-eye))*(1.-T); }
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y); }`,yl=[[0,14.5,[8.4,6.05,3.9],[.54,.43,.36],[.56,.37,.24],[.345,.245,.172],[.18,.142,.128],[.6,.405,.245],.0023,.0036],[70,9.5,[7.9,4.95,2.6],[.49,.355,.31],[.46,.28,.165],[.315,.195,.128],[.148,.112,.12],[.64,.355,.165],.0024,.0042],[102,5.6,[5.2,2.05,.62],[.46,.3,.34],[.3,.15,.1],[.29,.125,.095],[.105,.085,.14],[.72,.25,.08],.0031,.005],[118,3.6,[0,0,0],[.235,.215,.35],[.1,.07,.08],[.105,.065,.095],[.03,.036,.085],[.26,.09,.05],.0029,.005],[136,30,[.62,.9,1.5],[.11,.14,.255],[.03,.036,.055],[.026,.034,.06],[.007,.011,.03],[.04,.058,.095],.0027,.005],[400,38,[.68,.96,1.58],[.115,.145,.262],[.03,.036,.055],[.026,.034,.06],[.007,.011,.03],[.04,.058,.095],.0027,.005]],iv=2.45,lh=-.85,dr=(i,t,e,n)=>i.value.set($n(t[0],e[0],n),$n(t[1],e[1],n),$n(t[2],e[2],n));function Ad(i){let t=0;for(;t<yl.length-2&&yl[t+1][0]<=i;)t++;let e=yl[t],n=yl[t+1],s=Math.min(1,Math.max(0,(i-e[0])/(n[0]-e[0]))),r=s*s*(3-2*s),a=i>=118,o=$n(e[1],n[1],s);i>=102&&i<118&&(o=$n(5.6,3.6,s)),a&&(o=$n(26,36,ln(118,400,i))),o*=Math.PI/180;let l=a?lh+(i-118)*.0011:iv+i*.0016;bt.sunDir.value.set(Math.sin(l)*Math.cos(o),Math.sin(o),Math.cos(l)*Math.cos(o)),dr(bt.sunC,e[2],n[2],r),dr(bt.skyC,e[3],n[3],r),dr(bt.gndC,e[4],n[4],r),dr(bt.hazC,e[5],n[5],r),dr(bt.zenC,e[6],n[6],r),dr(bt.glC,e[7],n[7],r),bt.dens.value=$n(e[8],n[8],r),bt.low.value=$n(e[9],n[9],r),bt.day.value=1-ln(84,126,i),bt.star.value=ln(112,140,i),bt.moonDir.value.set(Math.sin(lh),.52,Math.cos(lh)).normalize()}var Ml=class{constructor(){this.a=new Uint8Array(512*512),this.w=new Uint8Array(512*512),this.count=new Int32Array(10),this.no=0,this.v=0,this.seen=new Uint8Array(512*512),this.stack=new Int32Array(512*512);let t=0;for(let e=0;e<512;e++)for(let n=0;n<512;n++){let s=(n+.5)*.8-204.8,r=(e+.5)*.8-204.8;s*s+r*r>36864?this.a[e*512+n]=255:t++}this.total=t}clear(){for(let t=0;t<512*512;t++)this.a[t]!==255&&(this.a[t]=0);this.w.fill(0),this.count.fill(0),this.no=0,this.v++}cell(t,e){let n=Math.floor((t+204.8)/.8),s=Math.floor((e+204.8)/.8);return n<0||s<0||n>=512||s>=512?-1:s*512+n}at(t,e){let n=this.cell(t,e),s=n<0?0:this.a[n];return s===255?-1:s-1}share(t){return this.count[t+1]/this.total}next(){return this.no=this.no%255+1,this.v++,this.no}set(t,e,n){let s=this.a[t];return s===255||s===e?0:(this.count[s]--,this.count[e]++,this.a[t]=e,this.w[t]=n,1)}disc(t,e,n,s){let r=this.next(),a=Math.floor((e+204.8)/.8),o=Math.floor((n+204.8)/.8),l=Math.ceil(s/.8),c=(s/.8)**2,h=0;for(let u=-l;u<=l;u++)for(let d=-l;d<=l;d++){let f=a+d,p=o+u;f<0||p<0||f>=512||p>=512||d*d+u*u>c||(h+=this.set(p*512+f,t+1,r))}return h}give(t,e){let n=this.next(),s=t+1,r=0;for(let a=0;a<512*512;a++)this.a[a]===s&&(r+=this.set(a,e<0?0:e+1,n));return r}take(t,e){let n=t+1,s=this.next(),{a:r,seen:a,stack:o}=this,l=[],c=512,h=-1,u=512,d=-1,f=(b,y)=>{b<c&&(c=b),b>h&&(h=b),y<u&&(u=y),y>d&&(d=y)},p=(b,y)=>{for(let x=-2;x<=2;x++)for(let E=-2;E<=2;E++){if(E*E+x*x>5)continue;let L=b+E,R=y+x;if(L<1||R<1||L>=511||R>=511)continue;let D=R*512+L;r[D]!==255&&(l.push(D),f(L,R))}};for(let b=0;b+3<e.length;b+=2){let y=e[b],x=e[b+1],E=e[b+2],L=e[b+3],R=Math.max(1,Math.ceil(Math.max(Math.abs(E-y),Math.abs(L-x))/(.8*16)));for(let D=0;D<=R;D++)p(Math.floor((Math.round(y+(E-y)*D/R)/16+204.8)/.8),Math.floor((Math.round(x+(L-x)*D/R)/16+204.8)/.8))}for(let b=0;b<512*512;b++)r[b]===n&&f(b%512,b/512|0);if(h<0)return{n:0,from:[]};c=Math.max(0,c-1),u=Math.max(0,u-1),h=Math.min(511,h+1),d=Math.min(511,d+1);for(let b=u;b<=d;b++)a.fill(0,b*512+c,b*512+h+1);for(let b of l)a[b]=2;let v=0,m=b=>{a[b]||r[b]===n||(a[b]=1,o[v++]=b)};for(let b=c;b<=h;b++)m(u*512+b),m(d*512+b);for(let b=u;b<=d;b++)m(b*512+c),m(b*512+h);for(;v;){let b=o[--v],y=b%512,x=b/512|0;y>c&&m(b-1),y<h&&m(b+1),x>u&&m(b-512),x<d&&m(b+512)}let g=new Array(9).fill(0),_=0,w=0,T=0;for(let b=u;b<=d;b++)for(let y=c;y<=h;y++){let x=b*512+y;if(a[x]===1)continue;let E=r[x];this.set(x,n,s)&&(_++,g[E]++,w+=y,T+=b)}return{n:_,from:g,x:_?(w/_+.5)*.8-204.8:0,z:_?(T/_+.5)*.8-204.8:0}}nearest(t,e,n,s=3){let r=t+1,a=1e9,o=0,l=0;for(let c=s>>1;c<512;c+=s)for(let h=s>>1;h<512;h+=s)if(this.a[c*512+h]===r){let u=(h+.5)*.8-204.8,d=(c+.5)*.8-204.8,f=(u-e)**2+(d-n)**2;f<a&&(a=f,o=u,l=d)}return a<1e9?[o,l,Math.sqrt(a)]:null}sum(){let t=2166136261;for(let e=0;e<512*512;e++){let n=this.a[e];n&&n!==255&&(t=Math.imul(t^e*9+n,16777619))}return t>>>0}pack(){let t=[],e=this.a[0],n=0;for(let s=0;s<512*512;s++)this.a[s]===e&&n<6e4?n++:(t.push(e,n),e=this.a[s],n=1);return t.push(e,n),t}unpack(t){let e=this.next(),n=0;for(let s=0;s+1<t.length;s+=2)for(let r=t[s+1];r>0&&n<512*512;r--,n++)t[s]!==255&&this.set(n,t[s],e)}};var ui=1/60,Hi=14,mr=180,Sl=8,sv=17,Rd=16,rv=27,av=21,ov=1.62,lv=1.22,Rs=1024,fr=Rs-1,Cd=42,oa=135,Cs=240,Id=150,pr=3.25,ch=9,Pd=[42,84,126,156],cv=25,Ke=(i,t,e)=>i<t?t:i>e?e:i,bl=i=>i-Math.PI*2*Math.round(i/(Math.PI*2)),la=(i,t,e)=>{let n=Ke((e-i)/(t-i),0,1);return n*n*(3-2*n)},hv=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ai=i=>2.05+.75*Math.min(1,i/oa),Ld=i=>i<=0||i>=pr?0:1.3*la(0,.18,i)*la(.46,.2,i)-6.2*la(.2,.66,i)*la(2.32,1.88,i)+6*Math.max(0,Math.sin(Math.PI*Ke((i-2.12)/(pr-2.12),0,1))),ca=i=>i<-2.6,hh=i=>i>2.6,hi=class{constructor({seed:t=1,n:e=Sl,me:n=0,humans:s=1,host:r=!0}){let a=this.rnd=hv(t);Object.assign(this,{seed:t,n:e,me:n,humans:s,host:r,t:-3,land:new Ml,events:[],out:[],done:!1,quiet:!1,sumAt:5,delay:.12,late:[],star:null,starNo:0});let o=Array.from({length:Sl},(c,h)=>h);for(let c=Sl-1;c>0;c--){let h=Math.floor(a()*(c+1));[o[c],o[h]]=[o[h],o[c]]}let l=a()*6.2832;this.w=Array.from({length:e},(c,h)=>{let u=l+o[h]*6.2832/Sl,d=Math.round(Math.sin(u)*118*16)/16,f=Math.round(-Math.cos(u)*118*16)/16,p={id:h,human:h<s,net:h<s?h!==n:!r,px:new Float32Array(Rs),pz:new Float32Array(Rs),py:new Float32Array(Rs),kills:0,best:0,deaths:0,ai:{bold:.35+.65*a(),care:.4+.6*a(),size:.75+.6*a(),wild:a()}};return this.born(p,d,f,u+Math.PI+(a()-.5)),p.len=Cd,p}),this.orbs=Array.from({length:Cs},()=>({x:0,z:0,k:0,who:-1,on:!1,t:0,ask:-9})),this.scatter(a,Id).forEach((c,h)=>Object.assign(this.orbs[h],c,{on:!0})),this.more=0}say(t){this.quiet||this.events.push(t)}scatter(t,e){let n=[];for(;n.length<e;){let s=t()*6.2832,r=Math.sqrt(t())*176,a=Math.sin(s)*r,o=Math.cos(s)*r,l=t()*6.2832,c=3+Math.floor(t()*9),h=(t()-.5)*.5;for(let u=0;u<c&&n.length<e;u++)a*a+o*o<184**2&&n.push({x:Math.round(a*16)/16,z:Math.round(o*16)/16,k:1,who:-1}),l+=h+(t()-.5)*.3,a+=Math.sin(l)*(3.2+t()*1.6),o+=Math.cos(l)*(3.2+t()*1.6)}return n}born(t,e,n,s,r){Object.assign(t,{alive:!0,dead:0,x:e,z:n,h:bl(s),v:Rd*.6,turn:0,S:512,dy:0,len:4,want:Cd,power:.6,rush:!1,dive:0,cool:1.5,out:!1,home:!0,outS:0,fresh:2.6,steer:0,mode:"",idle:0,wait:0,told:null,T:[]});for(let a=0;a<512;a++){let o=512-a;t.px[a]=e-Math.sin(s)*o,t.pz[a]=n+Math.cos(s)*o,t.py[a]=0}t.px[512]=e,t.pz[512]=n,t.py[512]=0,t.k=512,this.land.disc(t.id,e,n,sv),t.lineS=0,t.fade=0,t.y0=0,r&&(t.dive=1.72,t.y0=t.dy=Ld(1.72),t.py.fill(t.dy))}at(t,e,n){let s=t.S-e,r=Math.floor(s),a=s-r;if(r>=t.k){let c=Ke((s-t.k)/Math.max(.001,t.S-t.k),0,1),h=t.k&fr;return n[0]=t.px[h]+(t.x-t.px[h])*c,n[1]=t.py[h]+(t.dy-t.py[h])*c,n[2]=t.pz[h]+(t.z-t.pz[h])*c,n}let o=r&fr,l=r+1&fr;return n[0]=t.px[o]+(t.px[l]-t.px[o])*a,n[1]=t.py[o]+(t.py[l]-t.py[o])*a,n[2]=t.pz[o]+(t.pz[l]-t.pz[o])*a,n}step(t,e){this.t+=t;let n=this.land;if(this.t<0)return;if(this.t>=mr&&!this.done){this.done=!0;for(let r of this.w)r.best=Math.max(r.best,n.share(r.id));this.say({k:"over"})}for(let r of this.w){if(!r.alive){r.dead+=t,this.host&&!this.done&&r.dead>2.6&&this.rebirth(r);continue}if(r.fresh>0&&(r.fresh-=t),r.net){this.follow(r,t);continue}let a=r.id===this.me&&e&&!this.done;a&&(r.idle=e.turn===null&&!e.rush&&!e.dive?r.idle+t:0),!a||r.human&&r.idle>20?this.pilot(r,t):(r.steer=e.turn??0,r.push=e.rush,e.dive?this.plungeIn(r):!(r.cool>0)&&!(r.dive>0)&&this.wall(r)&&(this.plungeIn(r),r.reflex=!0)),this.move(r,t),this.done||this.rules(r)}let s=this.star;if(s&&!s.down&&this.t>=s.t&&(s.down=!0,this.say({k:"impact",x:s.x,z:s.z}),this.host&&this.shower(s)),this.host&&!this.done){if(this.starNo<Pd.length&&this.t>Pd[this.starNo]&&(this.starNo++,this.fall()),this.t>this.more){this.more=this.t+.8;let r=[],a=0;this.orbs.forEach((l,c)=>{l.on?l.who<0&&a++:r.push(c)});let o=Math.min(12,Id-a,r.length-40);o>3&&this.act({k:"orbs",L:this.scatter(this.rnd,o).map((l,c)=>[r[c],l.x,l.z,l.k,-1])},!0)}this.t>this.sumAt&&(this.sumAt=this.t+6,this.humans>1&&this.out.push({k:"sum",h:n.sum()}))}}fall(){let t=this.rnd,e=this.order.filter(a=>a.alive).slice(-3),n=-1e9,s=0,r=0;for(let a=0;a<24;a++){let o=t()*6.2832,l=Math.sqrt(t())*152,c=Math.sin(o)*l,h=Math.cos(o)*l,u=-Math.min(...e.map(d=>Math.abs(Math.hypot(d.x-c,d.z-h)-70)),200);for(let d of this.w)d.alive&&Math.hypot(d.x-c,d.z-h)<34&&(u-=60);u+=t()*40,u>n&&(n=u,s=c,r=h)}this.act({k:"star",x:Math.round(s*16)/16,z:Math.round(r*16)/16,t:Math.round((this.t+3.6)*100)/100},!0)}shower(t){let e=[];for(let n=0;n<Cs&&e.length<16;n++)if(!this.orbs[n].on){let s=e.length*.3927+.2,r=9+5*(e.length%2)+2*this.rnd();e.push([n,Math.round((t.x+Math.sin(s)*r)*16)/16,Math.round((t.z+Math.cos(s)*r)*16)/16,2,-2])}this.act({k:"orbs",L:e},!0)}wall(t){let e=.42*t.v+1.5,n=t.h+t.turn*.25;for(let s of[.55,1])if(this.room(t,t.x+Math.sin(n)*e*s,t.z-Math.cos(n)*e*s)<.9)return!0;return!1}plungeIn(t){return t.cool>0||t.dive>0||!t.alive?!1:(t.dive=1e-4,t.reflex=!1,this.say({k:"dive",w:t}),!0)}move(t,e){if(t.cool>0&&(t.cool-=e),t.dive>0){let f=t.dy;t.dive+=e,t.dy=Ld(t.dive),f>-1.2&&t.dy<=-1.2&&this.say({k:"in",w:t}),f<-.6&&t.dy>=-.6&&this.say({k:"leap",w:t}),t.dive>=pr&&(t.dive=0,t.dy=0,t.cool=ch,this.say({k:"land",w:t}))}t.rush=!!t.push&&t.power>(t.rush?0:.12)&&!(t.dive>0),t.rush?t.power=Math.max(0,t.power-.36*e):t.power=Math.min(1,t.power+.045*e),t.len+=(t.want-t.len)*Math.min(1,e*1.1);let n=t.dive>0?av:t.rush?rv:Rd;t.v+=(n-t.v)*Math.min(1,e*3.2),t.turn+=(Ke(t.steer,-1,1)*(t.rush?lv:ov)-t.turn)*Math.min(1,e*9);let s=t.h+t.turn*e,r=Math.hypot(t.x,t.z),a=187;if(r>a-14){let f=Math.atan2(t.x,-t.z),p=bl(s-f),v=Math.cos(p),m=la(a-14,a,r);v>-.05&&(s+=(p>=0?1:-1)*m*(.6+v)*3.4*e)}t.h=bl(s);let o=t.S+t.v*e,l=t.x+Math.sin(s)*t.v*e,c=t.z-Math.cos(s)*t.v*e,h=l,u=c,d=Math.hypot(l,c);d>a&&(h=l*a/d,u=c*a/d),this.lay(t,h,u,t.dy,o)}lay(t,e,n,s,r){let a=t.S,o=t.x,l=t.z,c=t.y0??0;for(;t.k+1<=r;){t.k++;let h=r>a?Ke((t.k-a)/(r-a),0,1):1,u=t.k&fr;t.px[u]=o+(e-o)*h,t.pz[u]=l+(n-l)*h,t.py[u]=c+(s-c)*h}t.x=e,t.z=n,t.S=r,t.dy=s,t.y0=s}rules(t){let e=this.land,n=e.at(t.x,t.z)===t.id;if(t.wait>0&&(t.wait-=ui),!t.out&&!n&&!(t.wait>0))t.out=!0,t.outS=t.S,this.say({k:"leave",w:t});else if(t.out&&n){if(t.S-t.outS>5){let l=[],c=Math.max(t.S-Rs+8,t.outS-3),h=Math.max(2,Math.ceil((t.S-c)/2)),u=[0,0,0];for(let d=0;d<=h;d++)this.at(t,t.S-c-(t.S-c)*d/h,u),l.push(Math.round(u[0]*16),Math.round(u[2]*16));t.wait=.6,this.ask({k:"take",w:t.id,p:l,s:Math.round(t.outS*8)/8})}t.out=!1}let s=ca(t.dy),r=hh(t.dy),a=Ai(t.len),o=this.star;o?.on&&o.down&&!s&&this.t-(t.grabAt??-9)>.7&&(o.x-t.x)**2+(o.z-t.z)**2<49&&(t.grabAt=this.t,this.ask({k:"grab",w:t.id}));for(let l=0;l<Cs;l++){let c=this.orbs[l];c.on&&!s&&this.t-c.ask>.7&&(c.x-t.x)**2+(c.z-t.z)**2<16&&(c.ask=this.t,this.ask({k:"eat",w:t.id,i:l}))}if(!(s||r||t.fresh>0))for(let l of this.w){if(l===t||!l.alive||l.fresh>0)continue;let c=[0,0,0],h=Math.min(l.len,l.S-1),u=Ai(l.len);if(l.out&&l.S-l.outS>h+2&&this.t-(l.cutAt??-9)>.6)for(let f=Math.ceil(Math.max(l.outS,l.S-Rs+8));f<l.S-h;f++){let p=f&fr;if((l.px[p]-t.x)**2+(l.pz[p]-t.z)**2<6.2&&!ca(l.py[p])&&l.py[p]<2.6){l.cutAt=this.t,this.ask({k:"die",w:l.id,by:t.id,how:"cut",x:Math.round(t.x*4)/4,z:Math.round(t.z*4)/4});break}}if(this.t-(t.hitAt??-9)<.6)continue;let d=(a*.3+u*.92)**2;if(!((l.x-t.x)**2+(l.z-t.z)**2>(h+12)**2)){for(let f=0;f<h;f+=1.5)if(this.at(l,f,c),!(Math.abs(c[1]-t.dy)>3.2||(c[0]-t.x)**2+(c[2]-t.z)**2>d)){if(f<3.2&&t.len>l.len+1.5)break;t.hitAt=this.t,this.ask({k:"die",w:t.id,by:l.id,how:f<3.2?"head":"body",x:Math.round(t.x*4)/4,z:Math.round(t.z*4)/4});break}}}}ask(t){this.host?this.judge(t,-1):this.out.push(t)}judge(t,e){let n=this.w[t.w];if(!n||this.done||this.t<0)return;let s=t.k==="die"&&t.how==="cut"?this.w[t.by]:n;if(!(e>=0&&s?.id!==e))if(t.k==="take"){if(!n.alive||!Array.isArray(t.p)||t.p.length<4||t.p.length>1100)return;let r=t.p.map(a=>Ke(Math.round(+a||0),-Dd,Dd));for(let a=2;a+1<r.length;a+=2)if(Math.abs(r[a]-r[a-2])+Math.abs(r[a+1]-r[a-1])>144)return;if(Math.hypot(r.at(-2)/16-n.x,r.at(-1)/16-n.z)>90)return;this.act({k:"take",w:n.id,p:r,s:+t.s||0},!0)}else if(t.k==="die"){if(!n.alive||n.fresh>0||t.how==="cut"&&(!s?.alive||!n.out))return;this.kill(n,this.w[t.by]?.alive&&t.by!==n.id?t.by:-1,t.how,+t.x||0,+t.z||0)}else t.k==="grab"?this.star?.on&&this.star.down&&n.alive&&this.act({k:"grab",w:n.id},!0):t.k==="eat"&&this.orbs[t.i]?.on&&n.alive&&this.act({k:"eat",w:n.id,i:t.i},!0)}kill(t,e,n,s,r){let a=[],o=[];this.orbs.forEach((h,u)=>{h.on||o.push(u)});let l=Math.min(o.length,Math.round(6+t.len/4)),c=[0,0,0];for(let h=0;h<l;h++){this.at(t,t.len*(h+.5)/l,c);let u=c[0]+(this.rnd()-.5)*4,d=c[2]+(this.rnd()-.5)*4;u*u+d*d<188**2&&a.push([o[h],Math.round(u*16)/16,Math.round(d*16)/16,2,t.id])}this.act({k:"die",w:t.id,by:e,how:n,x:s,z:r,L:a},!0)}rebirth(t){let e=this.rnd,n=-1,s=0,r=0;for(let a=0;a<36;a++){let o=e()*6.2832,l=Math.sqrt(e())*158,c=Math.sin(o)*l,h=Math.cos(o)*l,u=90;for(let d of this.w)if(d.alive){let f=[0,0,0];for(let p=0;p<d.len;p+=9)this.at(d,p,f),u=Math.min(u,Math.hypot(f[0]-c,f[2]-h))}for(let d=0;d<8;d++)this.land.at(c+Math.sin(d)*14,h+Math.cos(d)*14)>=0&&(u-=6);u>n&&(n=u,s=c,r=h)}this.act({k:"born",w:t.id,x:Math.round(s*16)/16,z:Math.round(r*16)/16,h:Math.round(Math.atan2(-s,r)*100)/100},!0)}act(t,e=!1){if(e){if(!this.host)return;this.out.push(t)}let n=this.w[t.w],s=this.land;if(t.k==="take"){let r=s.take(n.id,t.p);n.lineS=t.s,n.lineE=(n.net,n.S),n.fade=1,n.net||(n.wait=0),r.n>0&&(n.want=Math.min(oa,n.want+Math.sqrt(r.n)*.1),n.power=Math.min(1,n.power+Math.min(.35,r.n/6e3))),n.best=Math.max(n.best,s.share(n.id)),this.say({k:"take",w:n,n:r.n,share:r.n/s.total,from:r.from,x:r.x,z:r.z,no:s.no,hx:t.p.at(-2)/16,hz:t.p.at(-1)/16})}else if(t.k==="die"){if(!n.alive)return;let r=this.w[t.by],a=s.count[n.id+1];n.alive=!1,n.dead=0,n.deaths++,n.out=!1,n.dive=0,r&&(r.kills++,r.power=Math.min(1,r.power+.4)),s.give(n.id,t.by);for(let[o,l,c,h,u]of t.L??[])this.orbs[o]&&Object.assign(this.orbs[o],{x:l,z:c,k:h,who:u,on:!0,t:this.t,ask:this.t+.5});this.say({k:"die",w:n,by:r,how:t.how,x:t.x,z:t.z,no:s.no,n:a,share:a/s.total})}else if(t.k==="born")this.born(n,t.x,t.z,t.h,!0),this.say({k:"born",w:n,no:s.no});else if(t.k==="eat"){let r=this.orbs[t.i];if(!r?.on)return;r.on=!1,n.want=Math.min(oa,n.want+.6*r.k),n.power=Math.min(1,n.power+.055*r.k),this.say({k:"eat",w:n,x:r.x,z:r.z,q:r})}else if(t.k==="orbs")for(let[r,a,o,l,c]of t.L)this.orbs[r]&&Object.assign(this.orbs[r],{x:a,z:o,k:l,who:c,on:!0,t:this.t,ask:-9});else if(t.k==="star")this.star={x:t.x,z:t.z,t:t.t,from:this.t,on:!0,down:!1},this.say({k:"star",x:t.x,z:t.z,t:t.t});else if(t.k==="grab"){let r=this.star;if(!r?.on)return;r.on=!1;let a=s.disc(n.id,r.x,r.z,cv);n.power=1,n.want=Math.min(oa,n.want+6),n.best=Math.max(n.best,s.share(n.id)),this.say({k:"grab",w:n,x:r.x,z:r.z,n:a,share:a/s.total,no:s.no})}else if(t.k==="sum")t.h!==s.sum()&&this.out.push({k:"whole"});else if(t.k==="grid"){s.unpack(t.g);for(let[r,a]of(t.a??[]).entries())this.w[r]&&!a&&this.w[r].alive&&(this.w[r].alive=!1,this.w[r].dead=0)}}whole(){return{k:"grid",g:this.land.pack(),a:this.w.map(t=>t.alive?1:0)}}tell(t,e,n){e[n]=t.id,e[n+1]=this.t,e[n+2]=t.x,e[n+3]=t.z,e[n+4]=t.h,e[n+5]=t.v,e[n+6]=t.turn,e[n+7]=t.dy,e[n+8]=t.len,e[n+9]=t.power,e[n+10]=t.S,e[n+11]=t.out?t.S-t.outS:-1,e[n+12]=(t.rush?1:0)+(t.dive>0?2:0)+(t.alive?4:0)+(t.deaths&15)*8,e[n+13]=t.dive}hear(t,e){let n=this.w[t[e]];if(!n||!n.net)return;for(let c=0;c<Hi;c++)if(!Number.isFinite(t[e+c]))return;let s=t[e+1],r=n.T,a=t[e+12]|0;if(!(a&4)||!n.alive||a>>3!==(n.deaths&15)||r.length&&s<=r.at(-1).t)return;let o={t:s,x:Ke(t[e+2],-192,192),z:Ke(t[e+3],-192,192),h:t[e+4],v:Ke(t[e+5],0,40),turn:Ke(t[e+6],-3,3),dy:Ke(t[e+7],-8,8),len:Ke(t[e+8],2,oa),power:Ke(t[e+9],0,1),S:t[e+10],out:t[e+11],f:a,dive:Ke(t[e+13],0,pr)};r.push(o),r.length>40&&r.shift();let l=this.late;l.push(this.t-s),l.length>90&&l.shift()}follow(t,e){if(this.late.length>10){let d=[...this.late].sort((f,p)=>f-p);this.delay+=(Ke(d[Math.floor(d.length*.95)]+.03,.07,.45)-this.delay)*Math.min(1,e*.7)}let n=t.T;if(!n.length)return;let s=this.t-this.delay;for(;n.length>2&&n[1].t<=s;)n.shift();let r=n[0],a=n[1],o,l=t.dive,c=t.dy;if(a&&s>r.t){let d=a.t-r.t,f=Ke((s-r.t)/d,0,1),p=a.S-r.S,v=f*f,m=v*f,g=2*m-3*v+1,_=m-2*v+f,w=3*v-2*m,T=m-v;o={x:g*r.x+_*p*Math.sin(r.h)+w*a.x+T*p*Math.sin(a.h),z:g*r.z-_*p*Math.cos(r.h)+w*a.z-T*p*Math.cos(a.h),h:r.h+bl(a.h-r.h)*f,S:r.S+p*f,dy:r.dy+(a.dy-r.dy)*f,e:f<.5?r:a}}else{let d=a??r,f=Ke(s-d.t,0,.5),p=d.h+d.turn*f*.5;o={x:d.x+Math.sin(p)*d.v*f,z:d.z-Math.cos(p)*d.v*f,h:d.h+d.turn*f,S:d.S+d.v*f,dy:d.dy,e:d}}if(!(o.S>t.S-40&&o.S<t.S+300)){let d=o.S-t.S;if(Math.abs(d)>40){t.S=o.S,t.k=Math.floor(o.S);for(let f=0;f<Rs;f++){let p=t.k-f,v=p&fr;t.px[v]=o.x-Math.sin(o.h)*f,t.pz[v]=o.z+Math.cos(o.h)*f,t.py[v]=0}}}o.S>t.S&&this.lay(t,o.x,o.z,o.dy,o.S),t.h=o.h;let h=o.e;t.v=h.v,t.turn=h.turn,t.len+=(h.len-t.len)*Math.min(1,e*4),t.want=h.len,t.power=h.power,t.rush=!!(h.f&1),t.dive=h.dive;let u=h.out>=0;u&&!t.out&&(t.outS=h.S-h.out),t.out=u,u&&(t.outS=h.S-h.out),t.dive>0&&!(l>0)&&this.say({k:"dive",w:t}),c>-1.2&&t.dy<=-1.2&&this.say({k:"in",w:t}),c<-.6&&t.dy>=-.6&&this.say({k:"leap",w:t}),l>0&&!(t.dive>0)&&this.say({k:"land",w:t})}adopt(t){t.net=!1,t.idle=99,t.gone=t.human,t.T=[],t.wait=0}get order(){return[...this.w].sort((t,e)=>this.land.count[e.id+1]-this.land.count[t.id+1]||e.kills-t.kills||t.id-e.id)}},Dd=3280;var Nn=128,Gi=1.62,Is=16,Pe=[0,0,0],El=[0,0,0];var uv=(i,t,e)=>i>t||i<0?0:e*(.6+.4*ln(-.5,6,i))*Math.min(1,Math.pow(Math.max(0,t-i)/15,.62)+.02),Tl=class{constructor(){this.d=new Float32Array(Nn*Is*4),this.tex=new rn(this.d,Nn,Is,Ce,qe),this.n=new Int32Array(Is),this.gone=new Float32Array(8).fill(-1),this.head=Array.from({length:8},()=>({x:0,y:0,z:0,h:0,r:2,off:0,lift:0})),this.I=Array.from({length:Is},()=>new pe(0,0,0,0))}update(t,e,n){let{d:s,n:r,head:a}=this;for(let o of t.w){let l=o.id,c=a[l];if(!o.alive){(r[l]!==0||s[l*Nn*4+7]>0)&&s.fill(0,l*Nn*4,(l+1)*Nn*4),r[l]=0;continue}let h=Ai(o.len),u=Math.max(0,(1-e)*(o.S-(o.S0??o.S))),d=Math.min(Nn-3,Math.ceil(o.len/Gi)+1);r[l]=d;let f=0;for(let p=-1;p<d+2;p++){let v=p*Gi;t.at(o,Math.max(0,v)+u,Pe),p<0&&(Pe[0]+=Math.sin(o.h)*Gi,Pe[2]-=Math.cos(o.h)*Gi);let m=uv(Math.max(0,v),o.len,h),g=Pe[1]+m*.5+(ne(Pe[0],Pe[2])*2+ne(Pe[0]+2,Pe[2])+ne(Pe[0]-2,Pe[2])+ne(Pe[0],Pe[2]+2)+ne(Pe[0],Pe[2]-2))/6,_=(l*Nn+p+1)*4;s[_]=Pe[0],s[_+1]=g,s[_+2]=Pe[2],s[_+3]=m,p===0&&(c.x=Pe[0],c.y=g,c.z=Pe[2],c.lift=Pe[1],c.r=h,c.off=u),p===2&&(El[0]=Pe[0],El[1]=g,El[2]=Pe[2]),f=g}for(let p=0;p<6;p++){let v=(l*Nn+p)*4,m=1-p/6;s[v+1]+=h*.34*m*m}c.y+=h*.24,c.h=o.h}for(let o=0;o<8;o++){let l=this.I[o+8];this.gone[o]>=0&&(this.gone[o]+=n,l.x=this.gone[o],this.gone[o]>4.2&&(this.gone[o]=-1,r[o+8]=0));let c=this.I[o];c.w>0&&(c.z+=n*95,c.w=c.z>230?0:c.w),c.y+=(0-c.y)*Math.min(1,n*2.2)}this.tex.needsUpdate=!0}leave(t){this.d.copyWithin((t+8)*Nn*4,t*Nn*4,(t+1)*Nn*4),this.n[t+8]=this.n[t],this.gone[t]=0,this.I[t+8].set(0,0,0,0),this.n[t]=0}wave(t,e){this.I[t].z=0,this.I[t].w=e}at(t,e,n){let s=(t*Nn+e+1)*4,r=this.d;return n.set(r[s],r[s+1],r[s+2])}clear(){this.n.fill(0),this.gone.fill(-1)}},os=`uniform highp sampler2D spine; uniform vec4 body[16];
vec4 knot(float row,float k){ return texelFetch(spine,ivec2(int(k)+1,int(row)),0); }
/* point and direction on the body at ring k, share a of the way to the next */
void bone(float row,float k,float a,out vec4 c,out vec3 t){ vec4 p=knot(row,k-1.), q=knot(row,k), r=knot(row,k+1.), s=knot(row,k+2.); vec4 A=(r-p)*.5, B=p-2.5*q+2.*r-.5*s, C=(s-p)*.5+1.5*(q-r); c=q+a*(A+a*(B+a*C)); c.w=mix(q.w,r.w,a); t=normalize((A+a*(2.*B+a*3.*C)).xyz); }
float plate(float a){ return .915+.165*pow(clamp(a,0.,1.),1.7)-.25*smoothstep(.93,1.06,a); }
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float jag(float row,float k,float th){ float s=k*7.31+row*3.7; vec2 q=vec2(th*1.9099+s,s*1.7); float a=floor(q.x), f=fract(q.x), b=floor(q.x*2.37), g=fract(q.x*2.37); return (mix(h11(a+s),h11(a+1.+s),f*f*(3.-2.*f))-.5)*.20+(mix(h11(b+s*3.),h11(b+1.+s*3.),g)-.5)*.12; }`;var Nd="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",di=i=>({value:i}),dv=yn,Ps=(i,t,{mips:e=!1,near:n=!1,type:s=dv,wrap:r=Xn}={})=>{let a=new ze(i,i,{type:s,format:t,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:e,minFilter:n?ge:e?vn:Te,magFilter:n?ge:Te,wrapS:r,wrapT:r});return e&&(a.texture.anisotropy=4),a},wl=class{constructor(t,e,n,s){this.r=t,this.land=s;let r=new pn;r.setAttribute("position",new Ne([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new re(r),this.quad.frustumCulled=!1,this.sc=new bi,this.sc.add(this.quad),this.cam=new Ui,this.one=new bi;let a=(u,d,f={})=>new se({uniforms:u,vertexShader:Nd,fragmentShader:"precision highp float; precision highp sampler2D; varying vec2 u;"+d,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:In,...f}),o=Ce,l=li;this.F=Ps(Ie,l),this.C=Ps(Ie,o,{mips:!0}),this.H=[Ps(Ie,l),Ps(Ie,l),Ps(Ie,l)],this.L=Ps(512,o,{mips:!0}),this.T=Ps(512,o,{near:!0,type:_n,wrap:Wn}),this.solid=a({d:di(e),f:di(this.F.texture)},"uniform sampler2D d,f; float h(ivec2 p){ p&=1023; return texelFetch(d,p,0).r+texelFetch(f,p,0).r; } void main(){ ivec2 p=ivec2(gl_FragCoord.xy); gl_FragColor=vec4(h(p),h(p+ivec2(1,0))-h(p-ivec2(1,0)),h(p+ivec2(0,1))-h(p-ivec2(0,1)),texelFetch(f,p&1023,0).g); }"),this.copy=a({t:di(this.C.texture)},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texelFetch(t,ivec2(gl_FragCoord.xy*S),0).r,0.,0.,1.); }",{defines:{S:"1."}}),this.jump=a({t:di(null),d:di(new kt),k:di(0),l:di(0)},"uniform sampler2D t; uniform vec2 d; uniform float k,l; void main(){ vec2 m=texture2D(t,u).xy; for(int j=1;j<4;j++){ float f=float(j); vec2 a=texture2D(t,u+d*f).xy; a.x-=k*f; a.y+=l*f; if(a.x>m.x) m=a; } gl_FragColor=vec4(m,0.,1.); }"),this.wind=a({k:di(1)},"uniform float k; void main(){ gl_FragColor=vec4(0.,0.,0.,k); }",{transparent:!0,blending:xn,blendSrc:oi,blendDst:Ss,blendSrcAlpha:oi,blendDstAlpha:Ss}),this.grid=new Uint8Array(512*512*2),this.gridT=new rn(this.grid,512,512,li),this.gridT.unpackAlignment=1,this.seen=-1,this.when=new Float32Array(256*4),this.whenT=new rn(this.when,256,1,Ce,qe),this.whenT.needsUpdate=!0,this.edge=a({t:di(this.gridT)},"uniform sampler2D t; void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec4 a=texelFetch(t,p,0); float s=0., w=0.; for(int y=-4;y<=4;y++) for(int x=-4;x<=4;x++){ if(((x+y)&1)==1||x*x+y*y>18) continue; float k=exp(-float(x*x+y*y)*.115); s+=k*step(abs(texelFetch(t,clamp(p+ivec2(x,y),0,511),0).r-a.r),.001); w+=k; } gl_FragColor=vec4(a.r>.9?0.:a.r,clamp(s/w*2.-1.,0.,1.),a.g,1.); }");let c=this.stamp=this.boxes(64,{a:4,b:4,c:4},{...bt},"attribute vec4 a,b,c; varying vec2 q; varying vec4 k; void main(){ q=vec2(position.x*c.z,mix(c.x,c.y,position.y*.5+.5)); k=vec4(a.w,b.w,c.w,position.y*.5+.5); vec2 p=mix(a.xy,b.xy,position.y*.5+.5), n=normalize(mix(vec2(cos(a.z),sin(a.z)),vec2(cos(b.z),sin(b.z)),position.y*.5+.5)); gl_Position=vec4((p+n*position.x*c.z)/256.,0.,1.); }",`${ye} varying vec2 q; varying vec4 k; void main(){ float R=abs(k.z), x=abs(q.x)/R, d=mix(k.x,k.y,k.w), saw=fract(q.y/${Gi.toFixed(2)}), n=vn(vec2(q.y*.55,sign(q.x)*7.))-.5, m=vn(vec2(q.y*1.9,q.x*1.6))-.5; float X=x+.16*(saw-.5)*smoothstep(.5,1.,x)+n*.20;
			float tr=-1.28*(1.-smoothstep(.45,1.06,X))+.16*(1.-saw)*smoothstep(.75,.2,x), be=(1.12+.55*n)*exp(-pow((X-1.42)*2.5,2.))+.30*exp(-pow((X-2.05)*1.7,2.)); float up=d<-1.6?.95*exp(-x*x*1.7)*(1.+m):tr+be+m*.16; float a=1.-smoothstep(1.9,3.1,X); if(d<-1.6) a=1.-smoothstep(1.3,2.3,x); a*=smoothstep(3.4,1.2,d); gl_FragColor=vec4(up*step(0.,k.z+99.),1.,0.,a); }`,{blending:xn,blendSrc:Ss,blendDst:Oi});this.patch=this.boxes(40,{a:4},this.solid.uniforms,"attribute vec4 a; void main(){ gl_Position=vec4(a.xy+position.xy*a.zw,0.,1.); }",this.solid.fragmentShader,{}),this.row=0,this.whole=!0,this.tick=0,this.tops=this.boxes(fv*112,{id:2},{spine:di(n.tex),body:di(n.I)},`precision highp float; ${os} attribute vec2 id; varying vec4 q; varying vec2 k; void main(){ float a=position.y*.5+.5; vec4 c; vec3 t; bone(id.x,id.y,a,c,t); vec2 s=normalize(vec2(-t.z,t.x)); float w=c.w*1.16; q=vec4(position.x*w,a,c.w,c.y); k=id; gl_Position=vec4((c.xz+s*position.x*w)/256.,0.,c.w>.05?1.:0.); if(c.w<=.05) gl_Position=vec4(2.,2.,0.,1.); }`,`precision highp float; ${os} varying vec4 q; varying vec2 k; void main(){ float r=q.z*(plate(q.y)+.10*(q.y-.4)); float d=r*r-q.x*q.x; if(d<0.) discard; gl_FragColor=vec4(q.w+sqrt(d),0.,0.,1.); }`,{blending:xn,blendEquation:To,blendSrc:an,blendDst:an});let h={blending:xn,blendSrc:an,blendDst:an};this.shore=new se({uniforms:bt,vertexShader:Nd,fragmentShader:`${ye} ${uh} varying vec2 u; void main(){ vec2 p=(u-.5)*512.; float f; vec4 L=land(p,f); vec3 c=hue[int(max(L.x-1.,0.))]*(L.x>0.?1.:0.); float t=time-L.y; gl_FragColor=vec4(c*lit*((.030+.85*exp(-f*4.2))*smoothstep(0.,.06,f)+L.z*.9),1.); }`,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:In}),this.spots=this.boxes(420,{a:4,c:4},{},"attribute vec4 a,c; varying vec2 q; varying vec4 k; void main(){ q=position.xy*a.z; k=vec4(c.rgb,a.w); gl_Position=vec4((a.xy+q)/256.,0.,1.); q=vec2(q.x,q.y); k.a=a.w; }","varying vec2 q; varying vec4 k; void main(){ float h=k.a, d=dot(q,q)+h*h; float r=dot(q,q)/(h*h*36.); gl_FragColor=vec4(k.rgb*h*h*h/(d*sqrt(d))*max(0.,1.-r)*1.,1.); }",h),this.lm=h,this.sunH=new kt,bt.uC.value=this.C.texture,bt.uL.value=this.L.texture,bt.uT.value=this.T.texture,bt.uN.value=this.whenT,this.fine=1,this.wait=0}boxes(t,e,n,s,r,a){let o=new mn(2,2),l=new Je;l.index=o.index,l.setAttribute("position",o.attributes.position);let c={};for(let u in e)c[u]=new ke(new Float32Array(t*e[u]),e[u]).setUsage(Ln),l.setAttribute(u,c[u]);let h=new re(l,new se({uniforms:n,vertexShader:s,fragmentShader:r.includes("precision")?r:"precision highp float; precision highp sampler2D; "+r,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0,side:He,blending:In,...a}));return h.frustumCulled=!1,l.instanceCount=0,{m:h,g:l,A:c,max:t,n:0,end(){l.instanceCount=this.n;for(let u in c)c[u].needsUpdate=!0}}}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}put(t,e){t.n&&(t.end(),this.one.children.length=0,this.one.children.push(t.m),this.r.setRenderTarget(e),this.r.render(this.one,this.cam))}clear(){this.r.setRenderTarget(this.F),this.r.setClearColor(0,0),this.r.clear(),this.whole=!0,this.seen=-1,this.when.fill(0);for(let t=0;t<256;t++)this.when[t*4+2]=-99;this.whenT.needsUpdate=!0}mark(t,e,n,s,r){this.when.set([e,n,s,r],t*4),this.whenT.needsUpdate=!0}furrow(t){let e=this.r,n=e.autoClear;e.autoClear=!1,this.wait+=t,this.wait>.5&&(this.wind.uniforms.k.value=Math.pow(.5,this.wait/46),this.wait=0,this.pass(this.wind,this.F)),this.put(this.stamp,this.F),this.stamp.n=0,this.whole=!0,e.setRenderTarget(null),e.autoClear=n}update(t,e){let n=this.r,s=n.autoClear;n.autoClear=!1,this.tick++;let r=this.stamp;this.wait+=t,this.wait>.5&&(this.wind.uniforms.k.value=Math.pow(.5,this.wait/46),this.wait=0,this.pass(this.wind,this.F)),this.put(r,this.F);let a=this.whole||this.tick%3===0;if(this.C.texture.generateMipmaps=a,this.whole)this.pass(this.solid,this.C),this.whole=!1;else{let _=this.patch,w=r.A;_.n=0;for(let T=0;T<r.n;T++){let b=w.a.array[T*4],y=w.a.array[T*4+1],x=w.b.array[T*4],E=w.b.array[T*4+1],L=_.n++;if(_.A.a.setXYZW(L,(b+x)/512,(y+E)/512,(Math.abs(b-x)/2+11)/256,(Math.abs(y-E)/2+11)/256),_.n>38)break}this.row=(this.row+1)%64,_.A.a.setXYZW(_.n++,0,(this.row+.5)/32-1,1,1/64),this.put(_,this.C)}r.n=0;let[o,l,c]=this.H,h=bt.sunDir.value,u=Math.hypot(h.x,h.z),d=h.y/u,f=aa/o.width,p=this.jump.uniforms;this.pass(this.copy,o),this.put(this.tops,o);let v=o,m=l,g=f;for(let _=0;_<(o.width>700,4);_++)p.t.value=v.texture,p.d.value.set(h.x/u,h.z/u).multiplyScalar(g/aa),p.k.value=d*g,p.l.value=g,this.pass(this.jump,m),v=m,m=m===l?c:l,g*=_===0?3.6:3.8;if(bt.uS.value=v.texture,this.land&&this.seen!==this.land.v){this.seen=this.land.v;let _=this.land.a,w=this.land.w,T=this.grid;for(let b=0,y=0;b<_.length;b++)T[y++]=_[b],T[y++]=w[b];this.gridT.needsUpdate=!0,this.pass(this.edge,this.T)}bt.uL.value=null,this.pass(this.shore,this.L);for(let _ of this.lights??[])this.put(_,this.L);this.L.texture.generateMipmaps=!0,this.put(this.spots,this.L),bt.uL.value=this.L.texture,this.L.texture.generateMipmaps=!1,n.setRenderTarget(null),n.autoClear=s}setFine(t){if(this.H[0].width!==t){for(let e of this.H)e.setSize(t,t);this.copy.defines.S=(Ie/t).toFixed(4),this.copy.needsUpdate=!0}}},fv=16,uh=`uniform sampler2D uT,uN;
vec4 land(vec2 p,out float f){ f=0.; vec2 q=(p+${(512*.8/2).toFixed(1)})/${.8.toFixed(2)}-.5; if(q.x<0.||q.y<0.||q.x>510.||q.y>510.) return vec4(0.); ivec2 i=ivec2(floor(q)); vec2 r=q-vec2(i); vec4 a=texelFetch(uT,i,0), b=texelFetch(uT,i+ivec2(1,0),0), c=texelFetch(uT,i+ivec2(0,1),0), d=texelFetch(uT,i+ivec2(1,1),0), w=vec4((1.-r.x)*(1.-r.y),r.x*(1.-r.y),(1.-r.x)*r.y,r.x*r.y), I=floor(vec4(a.r,b.r,c.r,d.r)*255.+.5), E=vec4(a.g,b.g,c.g,d.g); float o=0., no=0.; f=-1.;
for(int k=0;k<4;k++){ float g=dot(w,E*(vec4(equal(I,vec4(I[k])))*2.-1.)); if(g>f){ f=g; o=I[k]; no=(k==0?a:k==1?b:k==2?c:d).b; } } f=max(f,0.); vec4 n=texelFetch(uN,ivec2(int(no*255.+.5),0),0); float t=time-n.z; if(t>7.||n.z<-50.) return vec4(o,-9.,0.,1.); float s=distance(p,n.xy), v=62., e=t-s/v; return vec4(o,t,e<0.?0.:n.w*exp(-e*2.6),smoothstep(-.02,.10,e)); }`;var Ls=i=>({value:i}),dh=async(i,t=!1)=>{let e=await createImageBitmap(await(await fetch(i+as)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),n=new Ze(e);return n.flipY=!1,n.wrapS=n.wrapT=Xn,n.minFilter=vn,n.generateMipmaps=!0,n.anisotropy=8,t&&(n.colorSpace=dn),n.needsUpdate=!0,n};async function Fd(i){let t=await createImageBitmap(await(await fetch(i+"ripple.webp"+as)).blob(),{colorSpaceConversion:"none"}),e=t.width,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(t,0,0);let r=s.getImageData(0,0,e,e).data,a=(f,p)=>r[((p+e)%e*e+(f+e)%e)*4]/255,o=new Uint8Array(e*e*4),l=7,c=()=>(l=l*16807%2147483647)/2147483647,h=new Float32Array(e*e);for(let f=0;f<e;f++)for(let p=0;p<e;p++)h[f*e+p]=(a(p,f)*4+(a(p-1,f)+a(p+1,f)+a(p,f-1)+a(p,f+1))*2+a(p-1,f-1)+a(p+1,f-1)+a(p-1,f+1)+a(p+1,f+1))/16;let u=(f,p)=>h[(p+e)%e*e+(f+e)%e];for(let f=0,p=0;f<e;f++)for(let v=0;v<e;v++)o[p++]=Math.max(0,Math.min(255,127.5+(u(v+1,f)-u(v-1,f))*510)),o[p++]=Math.max(0,Math.min(255,127.5+(u(v,f+1)-u(v,f-1))*510)),o[p++]=u(v,f)*255,o[p++]=255*c();let d=new rn(o,e,e,Ce);return d.wrapS=d.wrapT=Xn,d.magFilter=Te,d.minFilter=vn,d.generateMipmaps=!0,d.anisotropy=8,d.needsUpdate=!0,d}function pv(i=512){let t=11,e=()=>(t=t*16807%2147483647)/2147483647,n=new Float32Array(i*i);for(let c=10,h=1;c<200;c*=2,h*=.56){let u=new Float32Array(c*c);for(let v=0;v<c*c;v++){let m=e();u[v]=m*m*(.4+m)}let d=new Float32Array(i),f=new Int32Array(i),p=new Int32Array(i);for(let v=0;v<i;v++){let m=v*c/i,g=Math.floor(m),_=m-g;f[v]=g,p[v]=(g+1)%c,d[v]=_*_*(3-2*_)}for(let v=0,m=0;v<i;v++){let g=f[v]*c,_=p[v]*c,w=d[v];for(let T=0;T<i;T++,m++){let b=d[T],y=f[T],x=p[T];n[m]+=h*((u[g+y]*(1-b)+u[g+x]*b)*(1-w)+(u[_+y]*(1-b)+u[_+x]*b)*w)}}}let s=new Uint8Array(i*i*4),r=i-1,a=(c,h)=>n[(h&r)*i+(c&r)],o=c=>Math.max(0,Math.min(255,c));for(let c=0,h=0;c<i;c++)for(let u=0;u<i;u++)s[h++]=o(127.5+(a(u+1,c)-a(u-1,c))*300),s[h++]=o(127.5+(a(u,c+1)-a(u,c-1))*300),s[h++]=o(a(u,c)*118),s[h++]=255*e();let l=new rn(s,i,i,Ce);return l.wrapS=l.wrapT=Xn,l.magFilter=Te,l.minFilter=vn,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,l}var Ds="uniform sampler2D uC,uS,uL; float sunny(vec3 p,float soft){ vec2 s=texture2D(uS,wuv(p.xz)).xy; return 1.-smoothstep(.03,.13+.010*s.y+soft,s.x-p.y); } vec3 lamp(vec2 p,out vec3 d){ vec2 u=wuv(p); vec3 a=texture2D(uL,u).rgb, b=texture2D(uL,u+vec2(1.5/512.,0.)).rgb, c=texture2D(uL,u+vec2(0.,1.5/512.)).rgb; const vec3 W=vec3(.4,.45,.35); float l=dot(a,W); vec2 g=vec2(dot(b,W)-l,dot(c,W)-l)/(1.5*l+.02); d=normalize(vec3(clamp(g.x*2.4,-2.,2.),1.,clamp(g.y*2.4,-2.,2.))); return a; }";function Ud(i,t){let n=[],s=[[],[]];for(let c=0;c<=96;c++)for(let h=0;h<=96;h++)n.push(h-96/2,c-96/2,0);for(let c=0;c<96;c++)for(let h=0;h<96;h++){let u=c*97+h,d=u+1,f=u+96+1,p=f+1,v=h+c&1?[u,f,d,d,f,p]:[u,f,p,u,p,d],m=96/4+2;s[0].push(...v),h>=m&&h<96-m&&c>=m&&c<96-m||s[1].push(...v)}let r={...bt,rip:Ls(t),rub:Ls(pv()),cell:Ls(.5),ctr:Ls(new kt),LV:Ls(0)},a=c=>new se({uniforms:{...r,LV:Ls(c)},vertexShader:`${ye} uniform sampler2D uC; uniform vec2 ctr; uniform float LV,arena; varying vec3 P; void main(){ float c=.5*exp2(LV); vec2 o=floor(ctr/(2.*c)+.5)*2.*c, p=position.xy*c+o; vec2 q=abs(p-ctr)/(c*${(96/2).toFixed(1)}); float m=clamp((max(q.x,q.y)-.72)/.22,0.,1.); p-=(fract((position.xy+96.)*.5)*2.)*c*m; float h=textureLod(uC,wuv(p),max(0.,LV-1.+m)).r; P=vec3(p.x,h-(LV>4.5?(LV-4.)*1.5:0.),p.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${ye} ${Ds} ${uh} uniform sampler2D rip,rub; uniform float arena,me; varying vec3 P;
		void main(){ vec3 r=P-eye; float L=length(r); vec3 v=r/L; vec2 uv=wuv(P.xz); vec4 C=texture2D(uC,uv); vec4 C0=textureLod(uC,uv,0.), C3=textureLod(uC,uv,3.); vec2 g=C.yz; float fr=C.w, near=smoothstep(90.,20.,L);
			vec2 w=P.xz+C3.yz*5.; w=mat2(.82,-.572,.572,.82)*w; vec4 R=texture2D(rip,w*vec2(.105,.082)), R2=texture2D(rip,w.yx*vec2(.021,-.017)+w*vec2(.013,.004)); float calm=clamp(1.-1.5*fr,0.,1.)*clamp(1.25-1.4*length(g),.25,1.);
			vec2 a=(R.xy-.5)*.62*calm, b=(R2.xy-.5)*.20*(1.-fr*.6); a=mat2(.82,.572,-.572,.82)*a; b=mat2(.82,.572,-.572,.82)*b.yx; vec2 gr=vec2(texture2D(rip,P.xz*1.31).a,texture2D(rip,P.zx*1.17+.3).a)-.5; vec4 Q=texture2D(rub,P.xz*.147), Q2=texture2D(rub,P.zx*.049+.37); vec2 lump=((Q.xy-.5)*1.15+(Q2.yx-.5)*.75)*fr+(Q.xy-.5)*.10; vec2 s=g+a+b+lump+gr*(.10+.10*fr)*smoothstep(30.,3.,L);
			vec3 n=normalize(vec3(-s.x,1.,-s.y)); float nl=dot(n,sunDir), lt=sunny(vec3(P.x,C0.x,P.z),L*.0016)*smoothstep(-.02,.10,dot(normalize(vec3(-g.x,1.,-g.y)),sunDir)); float cav=clamp(1.-max(0.,C3.x-C0.x)*.40,.30,1.)*(.82+.30*R.z*calm)*mix(1.,.62+.75*Q.z,fr);
			float ton=.80+.40*R2.z+.10*(vn(P.xz*.05)-.5)+(R.a-.5)*.16*smoothstep(60.,4.,L); vec3 alb=vec3(.560,.418,.286)*ton; alb=mix(alb,vec3(.40,.282,.184)*(.75+.5*Q.z),clamp(fr,0.,1.)*.45); alb*=mix(vec3(1.),vec3(1.05,1.03,.98),smoothstep(-.3,.6,nl));
			float f; vec4 T=land(P.xz,f); float own=step(.5,T.x)*T.w; vec3 hc=hue[int(max(T.x-1.,0.))]*own; float crest=smoothstep(.50,.88,R.z)*calm; alb=mix(alb,alb*(.50+.14*day)+hc*(.10+.08*day)*(.45+1.1*R.z),own*.86); float ob=step(7.5,T.x)*own; alb=mix(alb,alb*.30+.012,ob*.82);
			float df=max(nl,0.)*(.92+.22*pow(1.-max(dot(n,-v),0.),3.)); vec3 h=normalize(sunDir-v); float sp=pow(max(dot(n,h),0.),14.)*.20*step(0.,nl); vec3 c=alb*(sunC*lt*(df+sp)+(skyC*(.62+.38*n.y)+gndC*(.35+.35*max(0.,-dot(n.xz,sunDir.xz))))*cav);
			float gl=smoothstep(.93,1.,fract(R.a*7.+gr.x*3.1+dot(v,vec3(23.,41.,31.))))*smoothstep(26.,2.,L)*pow(max(dot(n,h),0.),5.); c+=sunC*lt*gl*.55;
			vec3 ld; vec3 lc=lamp(P.xz,ld); c+=alb*lc*max(dot(n,ld),0.)*1.5;
			float nt=1.-day, wf=fwidth(f)*.9, fx=abs(f-.10+.05*(vn(P.xz*2.3+time*.35)-.5)), ln=exp(-pow(max(0.,fx-wf*.45)/(.026+wf*.6),2.)), ha=exp(-f*7.5)*smoothstep(0.,.07,f), wv=.5+.5*sin(dot(P.xz,vec2(.045,.031))+vn(P.xz*.045)*7.-time*.8); vec3 em=hc*(ln*(4.3+5.2*nt)+ha*(.75+.15*nt)+crest*(.62-.06*nt)*(.35+.95*wv*wv)+(.125-.065*nt)*(.55+.9*R.z)*(.75+.5*wv)*(1.-.92*ob)+smoothstep(.975,1.,R.a)*crest*near*2.5*wv)+hc*T.z*(.85+3.4*crest)*(.42+.58*day); c+=em*lit;
			float e=length(P.xz)-arena; c+=vec3(1.,.62,.25)*exp(-pow(e/(.22+L*.004),2.))*(1.2+1.6*(1.-day))*lit; c*=mix(1.,.80,smoothstep(0.,1.5,e));
			gl_FragColor=vec4(airy(c,P),1.); }`,extensions:{}}),o=[],l=new Be(new Float32Array(n),3);for(let c=0;c<7;c++){let h=new pn;h.setAttribute("position",l),h.setIndex(s[c?1:0]);let u=new re(h,a(c));u.frustumCulled=!1,u.renderOrder=-c,i.add(u),o.push(u)}return{at(c,h){r.ctr.value.set(c,h)},M:o}}function Od(i){let t=new re(new mn(2,2),new se({uniforms:{...bt,inv:Ls(new ee)},depthWrite:!1,toneMapped:!1,vertexShader:"uniform mat4 inv; varying vec3 d; void main(){ vec4 a=inv*vec4(position.xy,1.,1.); d=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`${ye} varying vec3 d; void main(){ vec3 v=normalize(d); float y=v.y; vec3 h=glow(normalize(vec3(v.x,max(y,.0),v.z))); vec2 q=v.xz/(max(y,0.)+.16); float a=vn(q*vec2(.55,.9)+time*.010)*.55+vn(q*vec2(1.7,2.6)-time*.016)*.28+vn(q*vec2(4.6,7.)+3.)*.17; vec3 z=zenC+glC*hg(dot(v,sunDir),.55)*.16; float k=smoothstep(-.02,.62,y+.16*(a-.5)); vec3 c=mix(h,z,k); c*=mix(1.,.72+.62*a,smoothstep(.02,.35,y)*(.35+.65*day)); float s=dot(v,sunDir); c+=sunC*(day>0.?1.:0.)*(smoothstep(.99985,.99994,s)*22.+pow(max(s,0.),900.)*1.1)*smoothstep(-.01,.05,y);
			if(star>0.){ float m=dot(v,moonDir); vec3 e=normalize(cross(moonDir,vec3(0.,1.,0.))), f=cross(e,moonDir); vec2 o=vec2(dot(v,e),dot(v,f))/.034; float r=length(o); float cr=.72+.5*(vn(o*2.6+4.)*.6+vn(o*6.+9.)*.4)-.32*smoothstep(.45,.6,vn(o*1.5+2.)); c+=star*vec3(.86,.93,1.)*(smoothstep(1.,.94,r)*2.6*cr+.055/(1.+r*r*.35)); vec3 g=v*170.; vec3 i=floor(g), p=fract(g)-.5; float t=h12(i.xy+i.z*17.3); vec3 of=vec3(h12(i.yz+t),h12(i.zx+t*3.),h12(i.xy+t*5.))-.5; float st=smoothstep(.20,.0,length(p-of*.6))*smoothstep(.965,1.,t); float bd=exp(-pow(dot(v,normalize(vec3(.5,.45,-.74)))*3.2,2.)); c+=star*vec3(.8,.9,1.1)*(st*(1.2+4.*fract(t*91.))*smoothstep(.02,.3,y)*(.8+.2*sin(time*3.+t*90.))+bd*.035*(.4+a)*smoothstep(.02,.3,y))*step(1.,r); }
			gl_FragColor=vec4(c,1.); }`}));return t.frustumCulled=!1,t.renderOrder=5,i.add(t),t}var Al=i=>({value:i}),Bd=`${ye} ${Ds} uniform sampler2D hide,hidec;
/* the light on hide at p; n: rough shape, T: along the body, B: around it */
vec3 skin(vec3 p,vec3 n0,vec3 T,vec3 B,vec2 q,float ao,float wet,float far,out vec4 H,out vec4 K){ H=texture2D(hide,q); K=texture2D(hidec,q); vec2 m=(H.xy*2.-1.)*1.05; vec3 n=normalize(n0+B*m.x+T*m.y), v=normalize(p-eye); float g=p.y-textureLod(uC,wuv(p.xz),1.).r;
 vec3 alb=mix(vec3(.150,.104,.074),vec3(.345,.250,.172),K.r)*(.70+.6*H.b); alb=mix(alb,vec3(.040,.026,.019),smoothstep(.50,1.05,K.b)*.72); float du=smoothstep(.18,.86,n.y*.85+H.b*.42-.20+.3*vn(p.xz*.7+p.y))*(1.-wet); alb=mix(alb,vec3(.470,.350,.240)*(.80+.4*H.b),du*.55); alb=mix(alb,vec3(.50,.37,.25),(1.-wet)*smoothstep(1.3,.1,g+H.b*.5)*.7);
 float a=ao*mix(1.,K.g,.85)*(.30+.70*smoothstep(-.3,1.9,g)); vec2 sd=sunDir.xz/max(length(sunDir.xz),.05); float e=2.7, tn=sunDir.y/max(length(sunDir.xz),.05); float lt=sunny(vec3(p.x+sd.x*e,p.y+e*tn+.25,p.z+sd.y*e),.25+far*.001)*smoothstep(-.12,.16,dot(n0,sunDir)); float nl=max(dot(n,sunDir),0.), nv=max(dot(n,-v),0.); vec3 h=normalize(sunDir-v); float gl=mix(18.,70.,wet), sp=pow(max(dot(n,h),0.),gl)*mix(.10,1.1,wet)*step(0.,nl);
 vec3 c=alb*(sunC*lt*nl+(skyC*(.60+.40*n.y)+gndC*(.55-.45*n.y))*a)+sunC*lt*sp*mix(.6,1.,K.g); c+=alb*(sunC*lt*(.10+.8*pow(max(dot(v,sunDir),0.),3.))+skyC*.4*a)*pow(1.-nv,3.5)*.8;
 vec3 ld; vec3 lc=lamp(p.xz,ld); float f=exp(-max(g,0.)*.42); c+=alb*lc*f*(max(dot(n,normalize(vec3(ld.x*1.6,-.35,ld.z*1.6))),0.)*1.5+.25)*mix(1.,K.g,.7); c+=lc*f*wet*.2*pow(1.-nv,2.); return c; }`,zd=(i,t,e,n={})=>new se({uniforms:{...bt,...e},vertexShader:`${ye} ${os} ${i}`,fragmentShader:t,toneMapped:!1,...n});function kd(i,t,e,n){let s={spine:Al(t.tex),body:Al(t.I),hide:Al(e),hidec:Al(n)},r=Is*110,a=(D,N)=>{let C=[],B=[];for(let F=0;F<=N;F++){let G=F/N,z=G<.7?G/.7*.8:.8+(G-.7)/.3*.27;for(let I=0;I<=D;I++)C.push(I/D,z,0)}for(let F=0;F<N;F++)for(let G=0;G<D;G++){let z=F*(D+1)+G,I=z+1,V=z+D+1,tt=V+1;B.push(z,V,I,I,V,tt)}let k=new Je;k.setAttribute("position",new Ne(C,3)),k.setIndex(B);let H=new ke(new Float32Array(r*2),2).setUsage(Ln);return k.setAttribute("id",H),k.instanceCount=0,{g:k,id:H,n:0}},o=`attribute vec2 id; uniform sampler2D hide; varying vec3 P,N,T,B; varying vec2 q; varying vec4 k; void main(){ float row=id.x, r=id.y, th=position.x*6.2831853, a=position.y; float j=jag(row,r,th), A=a+j*smoothstep(.40,.95,a); vec4 c; vec3 t; bone(row,r,A,c,t); vec4 I=body[int(row)]; float dead=I.x; if(dead>0.){ float w=h11(r*1.7+row*9.); c.y-=dead*dead*(.10+.16*w); c.xz+=(vec2(h11(r*3.1+row),h11(r*5.3+row))-.5)*dead*.9; c.w*=1.+.05*dead; }
		vec3 up=normalize(vec3(0.,1.,0.)-t*t.y), sd=cross(t,up); float s=(r+A)*${Gi}; float e=.05, p0=plate(a), dp=(plate(a+e)-plate(a-e))/(2.*e); float br=1.+.028*sin(s*.55+time*5.5); vec3 rd=sd*cos(th)+up*sin(th); float fl=sin(th)<0.?1.-.14*sin(th)*sin(th):1.; float R=c.w*p0*br*fl; q=vec2(position.x*3.+floor(h11(r*2.3+row*5.)*3.)/3.+h11(r+row*7.)*.31,s*.2+h11(r*4.7+row)*.8); float hh=textureLod(hide,q,3.).b-.45; R+=hh*.20*smoothstep(1.,.85,a);
		P=c.xyz+rd*R; N=normalize(rd-t*clamp(dp*c.w/${Gi},-1.6,1.6)); T=t; B=normalize(cross(rd,t)); B=-sd*sin(th)+up*cos(th); k=vec4(a,s,row,c.w); gl_Position=c.w>.03?projectionMatrix*viewMatrix*vec4(P,1.):vec4(2.,2.,2.,1.); }`,l=`${Bd} uniform vec4 body[16]; varying vec3 P,N,T,B; varying vec2 q; varying vec4 k; void main(){ vec4 H,K,I=body[int(k.z+.5)]; float row=mod(k.z+.5,8.); vec3 hc=hue[int(row)]; float a=k.x, far=distance(P,eye); float ao=mix(.22,1.,smoothstep(-.02,.30,a))*mix(1.,.30,smoothstep(.94,1.04,a)); vec3 c=skin(P,normalize(N),T,B,q,ao,0.,far,H,K);
		float dead=I.x, wv=exp(-pow((k.y-I.z)/7.,2.))*I.w, nt=1.-day, g=(.35+1.5*nt+I.y*2.2+wv*9.)*smoothstep(-.05,.3,P.y-textureLod(uC,wuv(P.xz),1.).r); float gn=vn(vec2(q.x*31.,k.y*2.3))*.7+H.b*.6; float gap=exp(-max(a,0.)*mix(30.,14.,min(1.,I.y+wv))*(.45+gn))*1.25+smoothstep(.97,1.03,a)*1.2; vec3 em=(hc+.10)*gap*g*1.7; em+=hc*smoothstep(.45,1.,K.b)*(.06*nt+I.y*.30+wv*2.2);
		if(dead>0.){ float d=dead/3.3, z=H.b*.55+vn(P.xz*.9+P.y)*.45, th=d*1.55-.25-.25*fract(k.y*.13); if(z<th) discard; em*=max(0.,1.-dead*1.4); em+=vec3(1.,.50,.14)*(smoothstep(.13,.0,z-th)*7.+exp(-dead*3.)*1.5)*step(.02,dead); }
		c+=em*lit*mix(.16,1.,smoothstep(2.,17.,far)); gl_FragColor=vec4(airy(c,P),1.); }`,c=a(44,9),h=a(26,5),u=a(12,2),d=zd(o,l,s),f=[c,h,u].map(D=>{let N=new re(D.g,d);return N.frustumCulled=!1,i.add(N),N}),p=[],v=[],m=[],g=[[.545,-.06,0],[.6,.06,0],[.625,.2,0],[.62,.36,0],[.585,.5,0],[.53,.585,.05],[.475,.575,.4],[.445,.48,.9],[.43,.32,1],[.415,.12,1],[.395,-.12,1],[.36,-.5,1],[.31,-1,1],[.2,-1.5,1],[.02,-1.8,1]],_=36;for(let[D,N,C]of g)for(let B=0;B<=_;B++)p.push(B/_,D,N),v.push(C,0);for(let D=0;D<g.length-1;D++)for(let N=0;N<_;N++){let C=D*(_+1)+N,B=C+1,k=C+_+1,H=k+1;m.push(C,k,B,B,k,H)}[[.45,.44,20,.23],[.425,.22,15,.21],[.4,-.04,12,.18]].forEach(([D,N,C,B],k)=>{for(let H=0;H<C;H++){let F=(H+k*.5)/C,G=.3/C,z=B*(.7+.6*((H*.618+k*.3)%1)),I=p.length/3;p.push(F-G,D,N-.045,F+G,D,N-.045,F,D,N+.055,F+.012*(H*.38%1-.5),D-z,N+.14),v.push(1,1,1,1,1,1,1,2),m.push(I,I+3,I+1,I+1,I+3,I+2,I+2,I+3,I)}});let w=new Je;w.setAttribute("position",new Ne(p,3)),w.setAttribute("w",new Ne(v,2)),w.setIndex(m),w.setAttribute("id",new ke(new Float32Array([0,1,2,3,4,5,6,7]),1)),w.instanceCount=8;let T=new ke(new Float32Array(8),1).setUsage(Ln);w.setAttribute("open",T);let b=new re(w,zd("attribute vec2 w; attribute float id,open; varying vec3 P,N,T,B; varying vec2 q; varying vec4 k; void main(){ vec4 c; vec3 t; bone(id,0.,0.,c,t); float R=c.w/.60; if(position.z<0.){ float b=-position.z*R/1.62; vec4 c2; bone(id,floor(b),fract(b),c2,t); c=vec4(c2.xyz,c.w); } vec3 up=normalize(vec3(0.,1.,0.)-t*t.y), sd=cross(t,up); float th=position.x*6.2831853, r=position.y, z=position.z; float o=open*smoothstep(-.3,.4,z), lo=pow(abs(sin(th*2.5+.4)),.55), li=smoothstep(.05,.5,z); r*=1.+.22*o+li*(lo*.10-.07); z+=.05*o+li*(lo-.72)*.24; vec3 rd=sd*cos(th)+up*sin(th); P=c.xyz+rd*r*R-t*max(z,0.)*R; float in_=w.x; vec3 n=mix(rd,-rd*.75-t*.65,smoothstep(.2,.9,in_)); if(in_>.1&&in_<.6) n=normalize(-t+rd*.1); N=normalize(n); T=t; B=-sd*sin(th)+up*cos(th); q=vec2(position.x*2.,z*.45); k=vec4(in_,w.y,id,z); gl_Position=c.w>.03?projectionMatrix*viewMatrix*vec4(P,1.):vec4(2.,2.,2.,1.); }",`${Bd} uniform vec4 body[16]; varying vec3 P,N,T,B; varying vec2 q; varying vec4 k; void main(){ vec4 H,K,I=body[int(k.z+.5)]; vec3 hc=hue[int(k.z+.5)]; float in_=smoothstep(.3,.9,k.x), dp=clamp(.45-k.w,0.,2.2); float ao=mix(1.,exp(-dp*1.7),in_); vec3 c=skin(P,normalize(N)*(gl_FrontFacing?1.:-1.),T,B,q,ao,in_*.8,distance(P,eye),H,K); if(k.y>.5){ vec3 v=normalize(P-eye); vec3 n=normalize(cross(dFdx(P),dFdy(P))); if(dot(n,v)>0.) n=-n; c=mix(vec3(.16,.10,.06),vec3(.80,.72,.58),smoothstep(.1,.8,k.y-1.))*(sunC*max(dot(n,sunDir),0.)*.5*ao+skyC*.6*ao+hc*.5*exp(-dp)); } else c=mix(c,c*vec3(.80,.26,.20),in_*.85); if(in_<.5&&k.y<.5){ float th=q.x*3.14159265, g=smoothstep(.55,.0,abs(sin(th*2.5+.4)))*smoothstep(.02,.35,k.w); c*=1.-.75*g; c+=hc*g*lit*(.35+1.2*(1.-day)+I.y*2.)*.8; }
		float nt=1.-day; vec3 em=mix(hc,vec3(1.,.55,.18),.35)*in_*smoothstep(.35,1.9,dp)*(5.+4.*nt+I.y*7.)*(.75+.25*sin(time*7.+dp*4.)); if(k.y>.5) em*=.12; c+=em*lit; gl_FragColor=vec4(airy(c,P),1.); }`,s,{side:He}));b.frustumCulled=!1,i.add(b);let y=new Y,x=new Fi,E=new ee,L=new Qi(new Y,4),R=1;return{open:T,set detail(D){R=D},get detail(){return R},update(D){x.setFromProjectionMatrix(E.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse));let N=[c,h,u];for(let C of N)C.n=0;for(let C=0;C<Is;C++)for(let B=0;B<t.n[C];B++){if(t.at(C,B,L.center),!x.intersectsSphere(L))continue;let k=y.copy(L.center).distanceTo(D.position)/R,H=k<34?c:k<95?h:u;H.n<r&&H.id.setXY(H.n++,C,B)}for(let C of N)C.g.instanceCount=C.n,C.id.needsUpdate=!0;T.needsUpdate=!0},count:()=>[c.n,h.n,u.n],L:f,head:b}}var mv=i=>({value:i}),Rl={transparent:!0,depthWrite:!1,toneMapped:!1,blending:xn,blendSrc:an,blendDst:an,blendSrcAlpha:oi,blendDstAlpha:an},Hd=2600,fh=900;function Gd(i,t){let e=new mn(2,2),n=(x,E)=>{let L=new Je;L.index=e.index,L.setAttribute("position",e.attributes.position);let R={};for(let D in E)R[D]=new ke(new Float32Array(x*E[D]),E[D]).setUsage(Ln),L.setAttribute(D,R[D]);return L.instanceCount=0,{g:L,A:R,n:0,max:x,end(){L.instanceCount=this.n;for(let D in R)R[D].needsUpdate=!0}}},s=(x,E,L)=>{let R=new re(x.g,E);return R.frustumCulled=!1,R.renderOrder=L,i.add(R),R},r=n(Cs+260,{a:4,c:4});s(r,new se({uniforms:bt,...Rl,vertexShader:`${ye} attribute vec4 a,c; varying vec2 u; varying vec4 k; void main(){ vec4 m=viewMatrix*vec4(a.xyz,1.); float z=-m.z, R=max(a.w,z*.0021); k=vec4(c.rgb*(a.w*a.w)/(R*R),c.w); float T=exp(-od(a.xyz)); k.rgb*=T; u=position.xy*7.; m.xy+=position.xy*R*7.; m.z+=min(1.2,z*.3); gl_Position=projectionMatrix*m; }`,fragmentShader:"varying vec2 u; varying vec4 k; void main(){ float r=dot(u,u), e=1.-r/49.; if(e<=0.) discard; float g=exp(-r*1.1)*13.+exp(-r*.28)*1.3+.36/(1.+r*.9)*e*e; vec3 h=k.rgb*g+vec3(1.,.93,.80)*dot(k.rgb,vec3(.4))*exp(-r*2.)*10.; gl_FragColor=vec4(h*k.w,1.); }"}),24);let a=new Xr(new Float32Array(Hd*8),8).setUsage(Ln),o=new ts(a,4,0),l=new ts(a,4,4),c=new ts(a,4,8),h=new ts(a,4,12),u=new Je;u.index=e.index,u.setAttribute("position",e.attributes.position),u.setAttribute("a",o),u.setAttribute("e",l),u.setAttribute("b",c),u.setAttribute("f",h),u.instanceCount=0;let d=0,f=new re(u,new se({uniforms:bt,...Rl,side:He,vertexShader:`${ye} uniform sampler2D uC; attribute vec4 a,e,b,f; varying vec2 u; varying vec4 k; void main(){ float y=position.y*.5+.5; vec2 p=mix(a.xy,b.xy,y), n=normalize(mix(a.zw,b.zw,y)); vec3 P=vec3(p.x,0.,p.y); float d=distance(P,eye), W=2.1+d*.006; P.y=textureLod(uC,wuv(p),2.).r+.50; vec3 v=normalize(eye-P), s=vec3(n.x,0.,n.y); vec3 t=normalize(vec3(-n.y,.0,n.x)); s=normalize(mix(s,normalize(cross(t,v))*sign(dot(cross(t,v),s)+1e-4),.65)); P+=s*position.x*W+v*.5; u=vec2(position.x*W,mix(e.x,f.x,y)); k=vec4(hue[int(e.y+.5)]*mix(e.z,f.z,y)*exp(-od(P)),d); gl_Position=f.w>.5||e.z<=0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${ye} varying vec2 u; varying vec4 k; void main(){ float w=.13+k.w*.0011, x=abs(u.x)+.16*(vn(vec2(u.y*1.3,time*2.))-.5)*smoothstep(80.,10.,k.w); float p=fract(u.y*.045-time*1.1), pu=exp(-p*7.)*1.8+.75; float g=exp(-x*x/(w*w))*9.+exp(-x*2.6)*1.15; g*=smoothstep(2.1+k.w*.006,.6,abs(u.x)); float nt=1.-day; vec3 c=k.rgb*g*pu*mix(.62,1.,nt)+vec3(1.)*dot(k.rgb,vec3(.36))*exp(-x*x/(w*w*.35))*mix(1.1,5.,nt)*pu; gl_FragColor=vec4(c*lit,1.); }`}));f.frustumCulled=!1,f.renderOrder=23,i.add(f);let p=new re(u,new se({uniforms:bt,...Rl,depthTest:!1,side:He,vertexShader:`${ye} attribute vec4 a,e,b,f; varying float x; varying vec3 k; void main(){ float y=position.y*.5+.5; vec2 p=mix(a.xy,b.xy,y), n=normalize(mix(a.zw,b.zw,y)); x=position.x*9.; k=hue[int(e.y+.5)]*mix(e.z,f.z,y); gl_Position=f.w>.5||e.z<=0.?vec4(2.,2.,2.,1.):vec4((p+n*x)/256.,0.,1.); }`,fragmentShader:"varying float x; varying vec3 k; void main(){ float r=x*x; gl_FragColor=vec4(k*(.95/(r+.95))*max(0.,1.-r/81.)*1.5,1.); }"}));p.frustumCulled=!1,t.lights=[{m:p,get n(){return u.instanceCount},end(){}}];let v=n(fh,{a:4,b:4,c:4}),m=Array.from({length:fh},()=>({l:0})),g=0;s(v,new se({uniforms:bt,...Rl,vertexShader:`${ye} attribute vec4 a,b,c; varying vec2 u; varying vec3 k; void main(){ vec3 e=a.xyz-b.xyz*.022; vec4 A=viewMatrix*vec4(a.xyz,1.), B=viewMatrix*vec4(e,1.); vec2 d=A.xy-B.xy; float L=length(d), z=-A.z, r=max(a.w,z*.0011); vec2 t=L>1e-4?d/L:vec2(0.,1.), n=vec2(-t.y,t.x); vec4 m=mix(B,A,position.y*.5+.5); m.xy+=t*position.y*r*2.+n*position.x*r*2.; u=position.xy; k=c.rgb*(a.w*a.w)/(r*r)*c.w*exp(-od(a.xyz)); gl_Position=projectionMatrix*m; }`,fragmentShader:"varying vec2 u; varying vec3 k; void main(){ float r=dot(u,u); if(r>1.) discard; gl_FragColor=vec4(k*(exp(-r*5.)*9.+.5*(1.-r)),1.); }"}),25);let _=(x,E,L,R,D,N,C,B,k,H=1,F=9,G=.6)=>{let z=m[g];g=(g+1)%fh,Object.assign(z,{x,y:E,z:L,vx:R,vy:D,vz:N,l:C,m:C,s:B,c:k,k:H,g:F,drag:G})},w=[],T=[],b=new Float32Array(Cs),y=Math.random;return{spark:_,flash(x,E,L,R,D,N,C){w.push({x,y:E,z:L,c:R,l:D,m:D,h:N,k:C})},swallow(x,E,L,R){T.push({w:x,x:E,z:L,t:0,big:R})},clear(){w.length=T.length=0;for(let x of m)x.l=0;b.fill(0)},update(x,E,L,R,D){let N=t.spots;r.n=0,N.n=0;let C=x.t,B=bt.day.value,k=(I,V,tt,xt,$,nt)=>{if(r.n>=r.max)return;let ct=r.n++;r.A.a.setXYZW(ct,I,V,tt,xt),r.A.c.setXYZW(ct,$[0],$[1],$[2],nt)},H=(I,V,tt,xt,$)=>{if(N.n>=N.max)return;let nt=N.n++;N.A.a.setXYZW(nt,I,V,tt*6,tt),N.A.c.setXYZW(nt,xt[0]*$,xt[1]*$,xt[2]*$,1)};for(let I=0;I<Cs;I++){let V=x.orbs[I];if(!V.on){b[I]=0;continue}b[I]=Math.min(1,b[I]+L*2.2);let tt=b[I],xt=V.k>1?1.35:1,$=Math.hypot(V.x-R.x,V.z-R.z),nt=ne(V.x,V.z)+.85+.22*Math.sin(bt.time.value*1.7+I*2.4)+3.2*Math.sin(Math.PI*tt)*(V.k>1?1:.2),ct=tt*(.8+.2*Math.sin(bt.time.value*5+I*1.7));$<420&&k(V.x,nt,V.z,.27*xt,As,ct*(.75+.35*(1-B))),H(V.x,V.z,1.15*xt,As,ct*(1.7+.9*(1-B)))}for(let I=T.length;I--;){let V=T[I],tt=E.head[V.w];if(V.t+=L*3.4,V.t>=1||!x.w[V.w].alive){T.splice(I,1);continue}let xt=V.t*V.t,$=V.x+(tt.x+Math.sin(tt.h)*1.5-V.x)*xt,nt=V.z+(tt.z-Math.cos(tt.h)*1.5-V.z)*xt,ct=(ne(V.x,V.z)+.8)*(1-xt)+tt.y*xt+2.2*Math.sin(Math.PI*V.t);k($,ct,nt,.27*(V.big?1.35:1),As,1.2),H($,nt,1.3,As,2.4)}for(let I of x.w){if(!I.alive)continue;let V=E.head[I.id],tt=ki[I.id];V.lift>-2&&(H(V.x+Math.sin(V.h)*4.2,V.z-Math.cos(V.h)*4.2,2.2,tt,(.55+1.1*(1-B))*(I.rush?2.2:1)),I.rush&&k(V.x+Math.sin(V.h)*1.2,V.y,V.z-Math.cos(V.h)*1.2,.5,tt,.5))}for(let I=w.length;I--;){let V=w[I];if(V.l-=L,V.l<=0){w.splice(I,1);continue}let tt=V.k*(V.l/V.m)**1.6;H(V.x,V.z,V.h,V.c,tt);{let xt=Math.hypot(V.x-R.x,V.y-R.y,V.z-R.z);k(V.x,V.y,V.z,V.h*.2,V.c,Math.min(3,tt*.5)*ln(3,26,xt))}}r.end(),d=0;let F=a.array,G=[0,0,0],z=(I,V,tt,xt)=>{if(d>=Hd-1)return;x.at(I,I.S-V,G);let $=G[0],nt=G[2],ct=G[1];x.at(I,I.S-V+1,G);let Mt=-(nt-G[2]),at=$-G[0],Ct=Math.hypot(Mt,at)||1,Ht=d++*8;F[Ht]=$,F[Ht+1]=nt,F[Ht+2]=Mt/Ct,F[Ht+3]=at/Ct,F[Ht+4]=V,F[Ht+5]=I.id,F[Ht+6]=tt*(ct<-1.6?.35:1),F[Ht+7]=xt};for(let I of x.w){if(I.fade>0&&(I.fade=Math.max(0,I.fade-L*.9)),!I.alive)continue;let V=I.id===x.me?1:.92,tt=(xt,$,nt)=>{if(xt=Math.max(xt,I.S-1010),$-xt<1)return;let ct=$-xt>700?3:2,Mt=Math.floor(xt/ct)*ct,at=1;for(;Mt<$;Mt+=ct)z(I,Math.max(xt,Mt),nt*Math.min(1,(Mt-xt+1)/4),at),at=0;z(I,$,nt,0)};I.out&&tt(I.outS,I.S-(E.head[I.id].off||0)-2,V),I.fade>0&&I.lineE>I.lineS&&tt(I.lineS,Math.min(I.lineE,I.S-2),I.fade*2.6)}u.instanceCount=Math.max(0,d-1),a.needsUpdate=!0,v.n=0;for(let I of m){if(I.l<=0||(I.l-=L,I.l<=0))continue;let V=Math.exp(-L*I.drag);if(I.vx*=V,I.vz*=V,I.vy=I.vy*V-I.g*L,I.x+=I.vx*L,I.y+=I.vy*L,I.z+=I.vz*L,I.g>2){let $=ne(I.x,I.z)+.05;I.y<$&&(I.y=$,I.vy=Math.abs(I.vy)*.3,I.vx*=.6,I.vz*=.6)}let tt=v.n++,xt=I.k*Math.min(1,I.l/I.m*2.2)*(.7+.3*Math.sin(I.l*40+I.x));v.A.a.setXYZW(tt,I.x,I.y,I.z,I.s),v.A.b.setXYZW(tt,I.vx,I.vy,I.vz,0),v.A.c.setXYZW(tt,I.c[0],I.c[1],I.c[2],xt)}v.end()},get lines(){return d},get sparks(){return v.n}}}async function Vd(i){let t=await createImageBitmap(await(await fetch(i+"puff.webp"+as)).blob(),{colorSpaceConversion:"none"}),e=document.createElement("canvas");e.width=2048,e.height=1024;let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(t,0,0);let s=n.getImageData(0,0,2048,1024).data,r=a=>{let o=new Uint8Array(1048576);for(let c=0;c<512;c++)for(let h=0;h<512;h++)for(let u=0;u<4;u++)o[(c*512+h)*4+u]=s[((a*512+c)*2048+u*512+h)*4];let l=new rn(o,512,512,Ce);return l.magFilter=Te,l.minFilter=vn,l.generateMipmaps=!0,l.needsUpdate=!0,l};return[r(0),r(1)]}function Wd(i,[t,e],n=620){let s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n),o=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n),h=new Float32Array(n),u=new Float32Array(n),d=new Uint8Array(n),f=[],p=0,v=new mn(2,2),m=new Je;m.index=v.index,m.setAttribute("position",v.attributes.position);let g=x=>new ke(new Float32Array(n*x),x).setUsage(Ln),_=g(4),w=g(4);m.setAttribute("a",_),m.setAttribute("b",w);let T=new re(m,new se({uniforms:{...bt,pA:{value:t},pB:{value:e}},transparent:!0,depthWrite:!1,toneMapped:!1,blending:xn,blendSrc:an,blendDst:Oi,blendSrcAlpha:oi,blendDstAlpha:an,vertexShader:`${ye} uniform sampler2D uS,uL; attribute vec4 a,b; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am,w,lc; varying float kd,gy,er; void main(){ u=position.xy; kd=step(1.,b.w); float sd=fract(b.w); vec4 m=viewMatrix*vec4(a.xyz,1.); float z=-m.z, al=b.x*smoothstep(1.,1.5+a.w*1.2,z); float r=sd*6.2832, cs=cos(r), sn=sin(r); vec2 q=mat2(cs,sn,-sn,cs)*position.xy; m.xy+=q*a.w; float hy=a.y+a.w*(q.x*viewMatrix[1][0]+q.y*viewMatrix[1][1])-b.z; float f=floor(sd*3.999); qv=(position.xy*vec2(.5,-.5)+.5+vec2(mod(f,2.),floor(f/2.)))*.5;
		vec2 h=textureLod(uS,wuv(a.xz),0.).xy; er=1.-smoothstep(-.4,1.6,h.x-a.y-a.w*.25); lc=textureLod(uL,wuv(a.xz),1.8).rgb*exp(-max(0.,a.y-b.z)*.30);
		vec3 S=mat3(viewMatrix)*sunDir; vec3 s=vec3(transpose(mat2(cs,sn,-sn,cs))*S.xy,S.z); vec3 v=mat3(viewMatrix)*vec3(0.,1.,0.); v.xy=transpose(mat2(cs,sn,-sn,cs))*v.xy; vec3 p1=max(s,0.), p2=max(-s,0.); l1=vec3(p1.x*p1.x,p1.y*p1.y,p2.z*p2.z*1.15); l2=vec3(p2.x*p2.x,p2.y*p2.y,p1.z*p1.z); am=v; float Tr=exp(-od(a.xyz)); c=vec4(glow(normalize(a.xyz-eye))*(1.-Tr),al); w=vec3(Tr); gy=hy/max(a.w,.05); gl_Position=al>.004?projectionMatrix*m:vec4(2.,2.,2.,1.); }`,fragmentShader:`${ye} uniform sampler2D pA,pB; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am,w,lc; varying float kd,gy,er; void main(){ const vec3 al=vec3(.74,.53,.34); if(kd>.5){ float r=length(u), a=c.a*smoothstep(1.,.5,r); vec3 n=vec3(u,sqrt(max(0.,1.-r*r))); gl_FragColor=vec4((al*.7*(sunC*er*(.25+.5*max(0.,dot(n,normalize(l1-l2))))+skyC+lc*.6)*w+c.rgb)*a,a); return; } vec4 A=texture2D(pA,qv); vec3 B=texture2D(pB,qv).rgb; float a=smoothstep((1.-c.a)*.40,1.05,A.a)*c.a*smoothstep(-.10,.55,gy); if(a<.003) discard; float s=dot(A.rgb,l1)+dot(B,l2); vec3 up=max(am,0.), dn=max(-am,0.); float sk=dot(vec3(A.r,A.g,B.b),up*up)+dot(vec3(B.r,B.g,B.b),dn*dn), bl=dot(vec3(B.r,B.g,B.b),up*up)+dot(vec3(A.r,A.g,A.b),dn*dn); vec3 k=al*(sunC*(1.12*s+.07)*er+skyC*(.40+.80*sk)+gndC*.30*bl+lc*(.35+.9*bl)); gl_FragColor=vec4((k*w+c.rgb)*a,a); }`}));T.frustumCulled=!1,T.renderOrder=20,i.add(T);let b=(x,E,L,R,D,N,C,B,k,H=0)=>{let F=p;p=(p+1)%n;let G=F*3;s[G]=x,s[G+1]=E,s[G+2]=L,r[G]=R,r[G+1]=D,r[G+2]=N,a[F]=o[F]=C,l[F]=B,c[F]=k,d[F]=H,u[F]=ne(x,L)},y=Math.random;return{add:b,clear(){a.fill(0)},burst(x,E,L,R,D,N,C,B=.8){let k=ne(x,E);for(let H=0;H<L;H++){let F=y()*6.2832,G=Math.sqrt(y())*R,z=Math.sin(F),I=Math.cos(F),V=H%3===0?1:0;b(x+z*G,k+.2+y()*.8,E+I*G,z*N*(.4+.8*y()),D*(.35+.9*y()),I*N*(.4+.8*y()),V?.8+y()*.9:1.6+y()*1.9,V?.1+y()*y()*.3:C*(.6+.7*y()),V?1:B*(.6+.4*y()),V)}},update(x,E){f.length=0;for(let N=0;N<n;N++){if(a[N]<=0||(a[N]-=x,a[N]<=0))continue;let C=N*3;if(d[N])r[C+1]-=9.8*x;else{let B=Math.exp(-x*1.5);r[C]=r[C]*B+.5*x,r[C+2]=r[C+2]*B+.25*x,r[C+1]=r[C+1]*Math.exp(-x*1.7)+.05*x}if(s[C]+=r[C]*x,s[C+1]+=r[C+1]*x,s[C+2]+=r[C+2]*x,d[N]&&s[C+1]<u[N]-.3){a[N]=0;continue}h[N]=(s[C]-E.x)**2+(s[C+1]-E.y)**2+(s[C+2]-E.z)**2,f.push(N)}f.sort((N,C)=>h[C]-h[N]);let L=_.array,R=w.array,D=0;for(let N of f){let C=N*3,B=1-a[N]/o[N],k=D++*4,H=Math.pow(B,.6);L[k]=s[C],L[k+1]=s[C+1]+(d[N]?0:l[N]*.45*H),L[k+2]=s[C+2],L[k+3]=d[N]?l[N]:l[N]*(.55+1.75*H),R[k]=d[N]?c[N]*Math.min(1,(1-B)*5):c[N]*Math.min(1,B*11)*Math.pow(1-B,1.3),R[k+1]=B,R[k+2]=u[N],R[k+3]=N*.61803%1*.999+d[N]}m.instanceCount=D,T.visible=D>0,_.needsUpdate=w.needsUpdate=!0},get count(){return m.instanceCount}}}var gv="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Cl=class{constructor(t){this.r=t;let e=new pn;e.setAttribute("position",new Ne([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new re(e),this.quad.frustumCulled=!1,this.sc=new bi,this.sc.add(this.quad),this.cam=new Ui;let n=a=>({value:a}),s=(a,o)=>new se({uniforms:a,vertexShader:gv,fragmentShader:o,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:In}),r=yn;this.rt=new ze(4,4,{type:r,samples:4,depthTexture:new ai(4,4,Pn)}),this.b=Array.from({length:6},()=>new ze(4,4,{type:r,depthBuffer:!1})),this.f=[0,1].map(()=>new ze(4,4,{type:r,depthBuffer:!1})),this.prev=new ee,this.inv=new ee,this.vp=new ee,this.first=!0,this.down=s({t:n(null),px:n(new kt),k:n(0)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.5+(texture2D(t,u+px*vec2(1.2,1.2)).rgb+texture2D(t,u+px*vec2(-1.2,1.2)).rgb+texture2D(t,u+px*vec2(1.2,-1.2)).rgb+texture2D(t,u-px*1.2).rgb)*.125; if(!(dot(c,vec3(1.))<1e5)) c=vec3(0.); if(k>0.){ c=min(c,vec3(30.)); float m=max(c.r,max(c.g,c.b)); c*=smoothstep(.85,3.2,m)*.97+.03; } gl_FragColor=vec4(c,1.); }"),this.up=s({t:n(null),px:n(new kt),k:n(1)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.25+(texture2D(t,u+px*vec2(1.,0.)).rgb+texture2D(t,u-px*vec2(1.,0.)).rgb+texture2D(t,u+px*vec2(0.,1.)).rgb+texture2D(t,u-px*vec2(0.,1.)).rgb)*.125+(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb)*.0625; gl_FragColor=vec4(c*k,1.); }"),this.up.blending=xn,this.up.blendSrc=this.up.blendDst=an,this.up.transparent=!0,this.mist=s({...bt,d:n(null),inv:n(new ee),k:n(new kt(1,1))},`${ye} ${Ds} uniform sampler2D d; uniform mat4 inv; uniform vec2 k; uniform float arena; varying vec2 u; void main(){ vec4 q=inv*vec4(vec3(u,texture2D(d,u).r)*2.-1.,1.); vec3 r=q.xyz/q.w-eye; float L=length(r); vec3 v=r/L; L=min(L,240.); float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), ph=dot(v,sunDir); vec3 sc=glC*(hg(ph,.42)*.55+hg(ph,.80)*.12), s=vec3(0.); float T=1., a=0.; for(int i=0;i<STEPS;i++){ float f=(float(i)+1.)/float(STEPS), b=L*f*(.35+.65*f), dt=b-a, t=a+dt*ig; a=b; vec3 p=eye+v*t; vec2 w=wuv(p.xz); float y=max(p.y,0.), D=dens*exp(-y/42.)+low*exp(-y/9.), h=p.y-textureLod(uC,w,2.).r, li=1.-smoothstep(0.,.9,texture2D(uS,w).x-p.y); float e=T*D*dt; s+=e*sc*(li-1.)*k.x; if(h<11.) s+=T*dt*(textureLod(uL,w,1.6).rgb*.55+textureLod(uL,w,3.2).rgb*.8)*exp(-max(h,0.)/2.3)*k.y*smoothstep(2.,20.,t); T*=exp(-D*dt); } gl_FragColor=vec4(s,1.); }`),this.mist.defines={STEPS:16},this.soft=s({t:n(null),px:n(new kt)},"uniform sampler2D t; uniform vec2 px; varying vec2 u; void main(){ vec3 c=vec3(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) c+=texture2D(t,u+px*(vec2(float(x),float(y))*1.5)).rgb; gl_FragColor=vec4(c/9.,1.); }"),this.last=s({t:n(null),d:n(null),b:n(null),m:n(null),re:n(new ee),amt:n(0),seed:n(0),edge:n(0),flash:n(new Y),asp:n(1),ex:n(1),sun:n(new Y),cool:n(0)},`precision highp float; uniform sampler2D t,d,b,m; uniform mat4 re; uniform float amt,seed,edge,asp,ex,cool; uniform vec3 sun,flash; varying vec2 u;
			vec3 agx(vec3 c){ const mat3 A=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956), I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859), O=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405), B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
				c=I*(A*(c*1.5)); c=clamp((log2(max(c,1e-10))+12.47393)/16.499999,0.,1.); vec3 x=c*c, y=x*x; c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232; c=pow(max(O*c,vec3(0.)),vec3(2.2)); return clamp(B*c,0.,1.); }
			void main(){ vec4 c0=texture2D(t,u); vec3 c=c0.rgb; if(!(dot(c,vec3(1.))<1e5)) c=vec3(.1); float z=texture2D(d,u).r; float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy+seed*7.,vec2(.06711056,.00583715))));
				if(amt>0.&&c0.a>.5){ vec4 q=re*vec4(vec3(u,z)*2.-1.,1.); vec2 v=(u-(q.xy/q.w*.5+.5))*amt; v.x*=asp; float L=length(v), M=.07; v*=min(1.,M/max(L,1e-5)); L=min(L,M); v.x/=asp; if(L>.0014){ vec3 s=c; float w=1.; int n=int(clamp(L*150.,4.,11.)); for(int i=0;i<n;i++){ float f=(float(i)+ig)/float(n)-.5; vec4 a=texture2D(t,u+v*f); float k=step(.5,a.a); s+=min(a.rgb,vec3(30.))*k; w+=k; } c=s/w; } }
				vec2 r=(u-.5)*vec2(min(asp,1.),min(1./asp,1.))*2.; float rr=dot(r,r); if(edge>0.){ vec3 s=c; float w=1.; for(int i=0;i<7;i++){ vec4 a=texture2D(t,u-(u-.5)*(float(i)+ig)*.0125*edge*smoothstep(.14,1.5,rr)); float k=step(.5,a.a); s+=min(a.rgb,vec3(30.))*k; w+=k; } if(c0.a>.5) c=s/w; }
				c=max(c+texture2D(m,u).rgb,c*.10); c+=texture2D(b,u).rgb*.145; c*=ex; if(sun.z>0.){ vec2 q=(u-sun.xy)*vec2(asp,1.); float a=atan(q.y,q.x), l=length(q); c+=vec3(1.,.66,.34)*sun.z*(.060/(1.+l*l*22.)+.026*exp(-l*4.)*(.6+.4*sin(a*7.+1.))*(.7+.3*sin(a*13.))); vec2 g=u-.5, h=sun.xy-.5; for(int i=0;i<3;i++){ float f=i==0?-.55:i==1?-.95:.42; vec2 e=(u-(.5+h*f))*vec2(asp,1.); float n=smoothstep(i==1?.085:.045,i==1?.070:.028,length(e)); c+=(i==1?vec3(.10,.15,.20):vec3(.22,.13,.06))*n*sun.z*.055; } }
				c+=flash; float n=max(c.r,max(c.g,c.b)); if(n>1.3) c*=(1.3+(1.-exp(-(n-1.3)/3.))*2.9)/n; c*=1.-smoothstep(.55,2.4,rr)*.42;
				c=agx(c); c=mix(c*12.92,1.055*pow(max(c,vec3(1e-9)),vec3(1./2.4))-.055,step(.0031308,c)); float l=dot(c,vec3(.2126,.7152,.0722)); c=l+(c-l)*mix(1.02,1.16,cool); c=mix(c,smoothstep(.0,.97,c),.66); float k=smoothstep(.1,.8,l); c*=mix(mix(vec3(1.02,1.,.965),vec3(.96,1.,1.05),cool),vec3(1.03,1.,.955),k); c=c*.955+mix(vec3(.047,.034,.028),vec3(.014,.014,.018),cool);
				float gr=fract(sin(dot(gl_FragCoord.xy+seed*13.7,vec2(12.9898,78.233)))*43758.5453)-.5; c+=gr*.024*(1.-l*.6); gl_FragColor=vec4(c,1.); }`)}size(t,e){this.rt.setSize(t,e),this.b.forEach((n,s)=>n.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1)));for(let n of this.f)n.setSize(Math.max(2,t>>2),Math.max(2,e>>2))}steps(t){this.mist.defines.STEPS!==t&&(this.mist.defines.STEPS=t,this.mist.needsUpdate=!0)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}draw(t,e,{blur:n=0,edge:s=0,flash:r,sun:a,seed:o=0,ex:l=1,k:c=[1,1],cool:h=0}){let u=this.r,d=this.rt;this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.inv.copy(this.vp).invert(),u.autoClear=!0,u.setRenderTarget(d),u.render(t,e),u.autoClear=!1;let f=this.mist.uniforms;f.d.value=d.depthTexture,f.inv.value.copy(this.inv),f.k.value.set(c[0],c[1]),this.pass(this.mist,this.f[0]);let p=this.soft.uniforms,[v,m]=this.f;p.px.value.set(1/v.width,1/v.height),p.t.value=v.texture,this.pass(this.soft,m);let g=d.texture,_=d.width,w=d.height;this.b.forEach((b,y)=>{this.down.uniforms.t.value=g,this.down.uniforms.px.value.set(1/_,1/w),this.down.uniforms.k.value=y?0:1,this.pass(this.down,b),g=b.texture,_=b.width,w=b.height});for(let b=5;b>0;b--){let y=this.b[b];this.up.uniforms.t.value=y.texture,this.up.uniforms.px.value.set(1/y.width,1/y.height),this.pass(this.up,this.b[b-1])}let T=this.last.uniforms;this.first&&(this.prev.copy(this.vp),this.first=!1),T.re.value.multiplyMatrices(this.prev,this.inv),this.prev.copy(this.vp),T.t.value=d.texture,T.d.value=d.depthTexture,T.b.value=this.b[0].texture,T.m.value=m.texture,T.amt.value=n,T.edge.value=s,r?T.flash.value.set(...r):T.flash.value.set(0,0,0),T.ex.value=l,T.seed.value=o,T.asp.value=d.width/d.height,T.cool.value=h,a&&T.sun.value.copy(a),this.pass(this.last,null),u.autoClear=!0}};async function qd(i){let t=await new Response((await fetch(i+"rider.bin"+as)).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=new DataView(t),n=e.getUint32(0,!0),s=e.getUint32(4,!0),r=8,a=new Int16Array(t,r,n*3),o=new Float32Array(n*3);r+=n*6;let l=new Int8Array(t,r,n*3),c=new Float32Array(n*3);r+=n*3;let h=new Uint8Array(t,r,n);r+=n;let u=new Uint8Array(t,r,n),d=new Float32Array(n*2);r+=n,r%2&&r++;for(let f=0;f<n*3;f++)o[f]=a[f]*2.2/32767,c[f]=l[f]/127;for(let f=0;f<n;f++)d[f*2]=h[f]/255,d[f*2+1]=u[f];return{P:o,N:c,W:d,I:new Uint16Array(t.slice(r,r+s*6))}}function Xd(i,t,e){let n=new ke(new Float32Array([0,1,2,3,4,5,6,7]),1),s=new ke(new Float32Array(8),1).setUsage(Ln),r=(v,m,g,_)=>{let w=new Je;return w.setAttribute("position",new Be(v,3)),m&&w.setAttribute("normal",new Be(m,3)),w.setAttribute("w",new Be(g,2)),w.setIndex(new Be(_,1)),w.setAttribute("id",n),w.setAttribute("on",s),w.instanceCount=8,w},a="attribute vec2 w; attribute float id,on; varying vec3 P,N; varying vec3 k; const float Z=1.32; void seat(out vec3 o,out mat3 F,out float v){ vec4 c; vec3 t; bone(id,2.,.05,c,t); vec3 u=normalize(vec3(0.,1.,0.)-t*t.y), s=cross(t,u); F=mat3(s,u,-t); o=c.xyz+u*c.w*.985; v=c.w>.05&&on>0.?1.:0.; }",o=`${ye} ${Ds} varying vec3 P,N; varying vec3 k; vec3 lit3(vec3 a,vec3 n,float ao,float gloss){ vec3 v=normalize(P-eye); vec2 sd=sunDir.xz/max(length(sunDir.xz),.05); float tn=sunDir.y/max(length(sunDir.xz),.05), lt=sunny(vec3(P.x+sd.x*.9,P.y+tn*.9+.3,P.z+sd.y*.9),.3), nl=dot(n,sunDir); vec3 h=normalize(sunDir-v); vec3 c=a*(sunC*lt*max(nl,0.)*mix(.55,1.,ao)+(skyC*(.6+.4*n.y)+gndC*(.6-.4*n.y))*ao)+sunC*lt*pow(max(dot(n,h),0.),mix(9.,60.,gloss))*step(0.,nl)*mix(.03,.45,gloss); c+=a*sunC*lt*pow(1.-max(dot(n,-v),0.),3.)*(.12+.9*pow(max(dot(v,sunDir),0.),2.)); vec3 ld, lc=lamp(P.xz,ld); return c+a*lc*(.10+.35*max(0.,dot(n,normalize(vec3(ld.x,-.5,ld.z)))))*ao; }`,l=new re(r(e.P,e.N,e.W,e.I),new se({uniforms:{...bt,spine:{value:t.tex},body:{value:t.I}},toneMapped:!1,vertexShader:`${ye} ${os} ${a} void main(){ vec3 o; mat3 F; float v; seat(o,F,v); vec3 p=position, n=normal; float b=sin(time*2.3+id*2.)*.012+sin(time*6.1+id)*.006, up=smoothstep(.15,1.4,p.y)*step(p.z,.75); p.z+=b*2.*up; p.y-=abs(b)*up; P=o+F*p*Z; N=F*n; k=vec3(w,id); gl_Position=v>0.?projectionMatrix*viewMatrix*vec4(P,1.):vec4(2.,2.,2.,1.); }`,fragmentShader:`${o} void main(){ float m=floor(k.y+.5); vec3 hc=hue[int(k.z+.5)], n=normalize(N); vec3 a=m<.5?vec3(.128,.108,.092):m<1.5?vec3(.085,.055,.036):m<2.5?vec3(.30,.20,.135):m<3.5?vec3(.33,.31,.28):hc*.32+.03; a*=.85+.3*vn(P.xz*31.+P.y*37.); a=mix(a,vec3(.47,.35,.24),(m<4.5?.38:.12)*smoothstep(.1,.9,n.y+.25*vn(P.xz*9.))); vec3 c=lit3(a,n,k.x,m>2.5&&m<3.5?1.:.12); if(m>3.5&&m<4.5) c=(hc*7.+vec3(1.2))*(.9+.1*sin(time*11.+k.z*3.))*lit; if(m>4.5) c+=hc*(1.-day)*.10*lit; gl_FragColor=vec4(airy(c,P),1.); }`})),c=12,h=16,u=[],d=[],f=[];for(let v=0;v<=h;v++)for(let m=0;m<=c;m++)u.push(m/c-.5,v/h,0),d.push(1,0);for(let v=0;v<h;v++)for(let m=0;m<c;m++){let g=v*(c+1)+m;f.push(g,g+1,g+c+1,g+1,g+c+2,g+c+1)}let p=new re(r(new Float32Array(u),null,new Float32Array(d),new Uint16Array(f)),new se({uniforms:{...bt,spine:{value:t.tex},body:{value:t.I}},side:He,toneMapped:!1,vertexShader:`${ye} ${os} ${a} varying vec2 q; vec3 cape(float u,float v){ float a=u*2.5, sw=on; vec3 p=vec3(.215*sin(a)*(1.+.12*v),1.455-.075*abs(sin(a)),.055-.205*cos(a)); float L=1.22*v, th=mix(.50,1.12,clamp(sw-1.,0.,1.))+.16*sin(time*2.1+id*1.7)*v; p+=vec3(u*.62*v*v+u*.25*v,-cos(th)*L+.18*v*v*sin(th),-sin(th)*L); float s=time*(7.5+2.*sw)+id*2.3; float f=v*(.35+.65*v); p.y+=(.085*sin(v*7.5-s+u*2.2)+.035*sin(v*15.-s*1.7-u*5.))*f*sw*.8; p.x+=.05*sin(v*6.-s*.8)*f; p.z+=.045*cos(u*17.+v*2.+sin(s*.4)*.8)*(.25+.75*v)*.9; p.y+=.030*cos(u*17.+v*2.+sin(s*.4)*.8)*(.25+.75*v); return p; } void main(){ vec3 o; mat3 F; float vis; seat(o,F,vis); float u=position.x, v=position.y; vec3 p=cape(u,v), a=cape(u+.02,v)-p, b=cape(u,v+.02)-p; P=o+F*p*Z; N=F*normalize(cross(b,a)); q=vec2(u,v); k=vec3(1.,0.,id); gl_Position=vis>0.?projectionMatrix*viewMatrix*vec4(P,1.):vec4(2.,2.,2.,1.); }`,fragmentShader:`${o} varying vec2 q; void main(){ vec3 hc=hue[int(k.z+.5)], n=normalize(N); vec3 v=normalize(P-eye); if(dot(n,v)>0.) n=-n; float e=min(.5-abs(q.x),1.-q.y), rag=q.y+.05*vn(vec2(q.x*26.,k.z*7.))+.03*vn(vec2(q.x*70.,2.)); if(rag>1.) discard; float tr=smoothstep(.055,.045,e)*smoothstep(.020,.030,e); vec3 a=vec3(.118,.092,.076)*(.8+.4*vn(vec2(q.x*160.,q.y*9.))); a=mix(a,hc*.42+.03,tr*.9); a=mix(a,vec3(.47,.35,.24),.32*smoothstep(.5,1.,q.y)*(.5+.5*vn(P.xz*8.))); vec3 c=lit3(a,n,.85,.05); float b=max(0.,-dot(n,sunDir)); vec2 sd=sunDir.xz/max(length(sunDir.xz),.05); c+=a*sunC*b*.55*sunny(P+vec3(sd.x*.9,.4,sd.y*.9),.3); c+=hc*tr*(.35+1.3*(1.-day))*lit; gl_FragColor=vec4(airy(c,P),1.); }`}));for(let v of[l,p])v.frustumCulled=!1,i.add(v);return{on:s,meshes:[l,p],set(v,m){s.setX(v,m),s.needsUpdate=!0}}}var oe=Math.random;async function Yd(i,t,e){let n=new gl({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:e});n.toneMapping=Yn,n.info.autoReset=!1,n.outputColorSpace=_s;let[s,r,a,o,l,c]=await Promise.all([wd(t),Fd(t),dh(t+"hide.webp"),dh(t+"hidec.webp"),Vd(t),qd(t)]),h=new bi,u=new fn(60,1,.4,5e3),d=new Tl,f=new wl(n,s,d,null),p=Ud(h,r),v=Od(h),m=kd(h,d,a,o),g=Xd(h,d,c),_=Gd(h,f),w=Wd(h,l),T=new Cl(n),b=new ee,y=new Y,x=Array.from({length:8},()=>({S:-1,x:0,z:0,h:0,dy:0})),E=[0,0,0];bt.arena.value=192;let L=0,R=0,D=0,N=[0,0,0],C=H=>{let F=f.stamp;for(let G of H.w){let z=x[G.id];if(!G.alive){z.S=-1;continue}let I=d.head[G.id].off||0,V=G.S-I-2.2;(z.S<0||V-z.S>60||V<z.S-1)&&(z.S=V-1,H.at(G,G.S-z.S,E),z.x=E[0],z.z=E[2],z.h=G.h,z.dy=E[1]);let tt=Math.min(12,Math.ceil((V-z.S)/1.6));if(V-z.S<.12)continue;let xt=z.S;for(let $=1;$<=tt;$++){let nt=xt+(V-xt)*$/tt;H.at(G,G.S-nt,E);let ct=E[0],Mt=E[2],at=E[1];H.at(G,G.S-nt+.8,E);let Ct=Math.atan2(ct-E[0],-(Mt-E[2]));if(F.n<F.max){let Ht=F.n++,Tt=Ai(G.len)*1;F.A.a.setXYZW(Ht,z.x,z.z,z.h,z.dy),F.A.b.setXYZW(Ht,ct,Mt,Ct,at),F.A.c.setXYZW(Ht,z.S,nt,Tt*3.2,Tt)}z.S=nt,z.x=ct,z.z=Mt,z.h=Ct,z.dy=at}}},B=(H,F,G)=>{if(H.t<0)return;D+=F;let z=Math.min(3,Math.floor(D*60));D-=z/60;for(let I=0;I<z;I++)for(let V of H.w){if(!V.alive||V.v<2)continue;let tt=d.head[V.id],xt=Math.hypot(tt.x-G.x,tt.z-G.z);if(xt>190)continue;let $=tt.lift<-.8,nt=(V.rush?1.4:1)*(xt<55?1:xt<110?.42:.16),ct=xt<55?1:1.35,Mt=Math.sin(tt.h),at=-Math.cos(tt.h);if(tt.lift<-5.4){oe()<.4&&w.add(tt.x+(oe()-.5)*2,ne(tt.x,tt.z)+.3,tt.z+(oe()-.5)*2,Mt*4,1.5+oe()*2,at*4,1+oe(),.9+oe(),.5);continue}if(!($||tt.lift>2.6)){for(let Ct=0;Ct<2;Ct++){if(oe()>.52*nt)continue;let Ht=oe()<.5?-1:1,Tt=1.5+oe()*5,jt=tt.x-Mt*Tt-at*Ht*tt.r*.95,de=tt.z-at*Tt+Mt*Ht*tt.r*.95,Yt=.35*V.v;w.add(jt,ne(jt,de)+.35,de,Mt*Yt-at*Ht*(2+3.6*oe())*nt,1.2+2.6*oe()*nt,at*Yt+Mt*Ht*(2+3.6*oe())*nt,1.3+1.4*oe(),(.9+1*oe())*ct,.5)}if(oe()<.55*nt){let Ct=oe()<.5?-1:1,Ht=tt.x+Mt*.5-at*Ct*tt.r*.8,Tt=tt.z+at*.5+Mt*Ct*tt.r*.8;w.add(Ht,ne(Ht,Tt)+.2,Tt,Mt*V.v*.7-at*Ct*(3+6*oe()),2.5+5*oe(),at*V.v*.7+Mt*Ct*(3+6*oe()),.7+.6*oe(),.05+.16*oe()*oe(),1,1)}if(oe()<.3*nt){let Ct=oe()*V.len*.9,Ht=Math.floor(Ct/1.62),Tt=d.at(V.id,Ht,y),jt=oe()<.5?-1:1;w.add(Tt.x+jt*2.2*oe(),ne(Tt.x,Tt.z)+.2,Tt.z+jt*2.2*oe(),(oe()-.5)*2,.5+oe(),(oe()-.5)*2,1.2+1.2*oe(),.7+.8*oe(),.26)}}}};return{renderer:n,scene:h,cam:u,bodies:d,maps:f,sand:p,worms:m,riders:g,glow:_,dust:w,lens:T,flash:N,last:x,get clock(){return R},size(H,F){T.size(H,F)},fresh(H){d.clear(),f.land=H.land,f.clear(),_.clear(),w.clear();for(let F of x)F.S=-1;N.fill(0)},roll(H,F,G){R+=F,bt.time.value=R;for(let z=0;z<3;z++)N[z]*=Math.exp(-F*7);d.update(H,1,F),C(H),f.furrow(F),G&&(B(H,F,u.position),w.update(F,u.position),_.update(H,d,F,u.position,1))},pose(H,F,G){d.update(H,F,G)},draw(H,F,G,z={}){R+=G,bt.time.value=R,Ad(z.day??Math.max(0,H.t)),bt.lit.value=1.32+.43*(1-bt.day.value);let I=u.position;bt.eye.value.copy(I),u.updateMatrixWorld(),G>0&&(C(H),B(H,G,I)),_.update(H,d,G,I,F),w.update(G,I),f.update(G,H.t);let V=u.getWorldDirection(y);p.at(I.x+V.x*14,I.z+V.z*14),m.update(u);for(let nt=0;nt<8;nt++){let ct=H.w[nt];g.set(nt,ct?.alive?1+Mn((ct.v-10)/17,0,1):0)}b.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse).invert(),v.material.uniforms.inv.value.copy(b),y.copy(bt.sunDir.value).multiplyScalar(3e3).add(I).project(u);let tt=bt.sunC.value,xt=y.z<1&&Math.abs(y.x)<1.2&&Math.abs(y.y)<1.2&&bt.day.value>0?Mn(tt.x/6,0,1)*k(I):0;L+=(xt-L)*Math.min(1,G*9+(G===0?1:0));for(let nt=0;nt<3;nt++)N[nt]*=Math.exp(-G*7);n.info.reset();let $=bt.day.value;T.draw(h,u,{blur:z.blur??0,edge:z.edge??0,flash:N,sun:y.set(y.x*.5+.5,y.y*.5+.5,L),seed:(R*60|0)%97,ex:(z.ex??1)*(.168+.24*(1-$)),k:[1.25,(.034+.06*(1-$))*bt.lit.value],cool:bt.star.value})}};function k(H){let F=bt.sunDir.value;for(let G=8;G<300;G*=1.5)if(H.y+F.y*G<ne(H.x+F.x*G,H.z+F.z*G))return 0;return 1}}var ph=(i,t,e)=>i<t?t:i>e?e:i,gr=i=>i-Math.PI*2*Math.round(i/(Math.PI*2)),xv=1023,ua=[0,0,0],vv=[0,.3,-.3,.62,-.62,1.05,-1.05,1.6,-1.6];hi.prototype.room=function(i,t,e){let n=12;for(let s of this.w){if(s===i||!s.alive||Math.hypot(s.x-t,s.z-e)>s.len+14)continue;let a=Ai(s.len);n=Math.min(n,Math.hypot(s.x+Math.sin(s.h)*5-t,s.z-Math.cos(s.h)*5-e)-a);for(let o=0;o<s.len;o+=3){if(this.at(s,o,ua),ca(ua[1])||hh(ua[1]))continue;let l=Math.hypot(ua[0]-t,ua[2]-e)-a;l<n&&(n=l)}}return n};hi.prototype.open=function(i,t,e,n=4){if(!i.out)return null;let s=1e9,r=0,a=0;for(let o=Math.ceil(Math.max(i.outS,i.S-1e3));o<i.S-i.len-1;o+=n){let l=o&xv;if(ca(i.py[l]))continue;let c=(i.px[l]-t)**2+(i.pz[l]-e)**2;c<s&&(s=c,r=i.px[l],a=i.pz[l])}return s<1e9?[r,a,Math.sqrt(s)]:null};hi.prototype.think=function(i){let t=i.ai,e=this.land,n=this.rnd,s=e.at(i.x,i.z)===i.id;t.push=!1,t.dive=!1,t.n=(t.n??0)+1;let r=()=>{let u=e.nearest(i.id,i.x,i.z,3);return i.mode="back",u?(t.x=u[0]+(u[0]-i.x)/(u[2]+1)*5,t.z=u[1]+(u[1]-i.z)/(u[2]+1)*5):(t.x=0,t.z=0),u?u[2]:0};if(s&&(i.mode==="back"||i.mode==="loop"&&!i.out&&t.i>1)&&(i.mode=""),i.mode==="hunt"&&!(t.prey?.alive&&t.prey.out)&&(i.mode=s?"":"back"),t.n%4===0&&i.mode!=="hunt"&&this.t>6)for(let u of this.w){if(u===i||!u.alive||u.fresh>0||u.human&&!u.gone&&(this.t<22||this.w.some(m=>m!==i&&m.mode==="hunt"&&m.ai.prey===u)))continue;let d=this.open(u,i.x,i.z,6);if(!d||d[2]>34+46*t.bold)continue;let f=e.nearest(u.id,u.x,u.z,6),p=d[2]/(i.power>.4?23:16),v=(f?f[2]:60)/16;if(!(p>v*.85+.4||n()>(u.human&&!u.gone?.04:.05)*(.4+t.bold))){i.mode="hunt",t.prey=u,t.until=this.t+5;break}}let a=this.star;if(a?.on&&t.star!==a&&(t.star=a,Math.hypot(a.x-i.x,a.z-i.z)<80+90*t.bold&&n()<.3+.45*t.bold&&(i.mode="star",t.until=this.t+14)),i.mode==="star"&&(!a?.on||this.t>t.until?i.mode=s?"":"back":(t.x=a.x,t.z=a.z,t.push=a.down&&i.power>.3,!a.down&&Math.hypot(a.x-i.x,a.z-i.z)<22&&(t.x+=24*Math.cos(this.t*.7),t.z+=24*Math.sin(this.t*.7)))),i.mode==="hunt"){let u=this.t<t.until&&this.open(t.prey,i.x,i.z,3);u?(t.x=u[0],t.z=u[1],t.push=i.power>.25&&u[2]>9):i.mode=s?"":"back"}if(i.out&&i.mode!=="back"&&i.mode!=="star"){let u=null;for(let f of this.w){if(f===i||!f.alive)continue;let p=this.open(i,f.x,f.z,7);if(!p)continue;u??=e.nearest(i.id,i.x,i.z,4)?.[2]??0;let v=Math.cos(gr(Math.atan2(p[0]-f.x,-(p[1]-f.z))-f.h));if(p[2]/19<u/16*(.65+.5*t.care)&&v>.35&&p[2]<85){r(),t.push=i.power>.2&&u>14,t.flee=this.t+1.5;break}}let d=i.S-i.outS;i.mode!=="back"&&d>(t.max??200)&&r()}if(i.mode==="back"){let u=r();t.flee>this.t&&(t.push=i.power>.2&&u>12)}if(!i.mode){let u=this.order[0],d=(this.humans>1?.88:this.humans?.66:1)*(.8+.5*Math.min(1,this.t/mr)+.5*t.size),f=-1e9;for(let p=0;p<16;p++){let v=i.h+(n()-.5)*(p<8?2.4:6.28),m=Math.sin(v),g=-Math.cos(v),_=0;for(;_<260&&e.at(i.x+m*_,i.z+g*_)===i.id;)_+=4;let w=_+(16+34*n())*d,T=n()<.5?1:-1,b=(16+40*n())*d*T,y=i.x+m*w,x=i.z+g*w,E=y-g*b,L=x+m*b;if(Math.hypot(y,x)>183||Math.hypot(E,L)>183)continue;let R=0,D=0;for(let k=.15;k<1;k+=.17)for(let H=.1;H<1;H+=.2){let F=i.x+m*(_+(w-_)*k)-g*b*H,G=i.z+g*(_+(w-_)*k)+m*b*H,z=e.at(F,G);D++,z!==i.id&&(R+=z<0?1:z===u.id?1.5:1.25)}R*=(w-_)*Math.abs(b)/D;let N=_*.4+2*(w-_)+Math.abs(b)*1.6+14,C=0;for(let k of this.w)k!==i&&k.alive&&Math.hypot(k.x-(y+E)/2,k.z-(x+L)/2)<44&&(C+=.3*t.care);let B=R/N*(1-Math.min(.85,C))+n()*1.2-Math.abs(gr(v-i.h))*.6;B>f&&(f=B,t.way=[[y,x],[E,L]],t.max=(2*(w-_)+Math.abs(b))*1.8+60)}f>-1e9?(i.mode="loop",t.i=0):(t.x=-i.x*.3,t.z=-i.z*.3)}if(i.mode==="loop"){let u=t.way[t.i];u?(t.x=u[0],t.z=u[1],Math.hypot(u[0]-i.x,u[1]-i.z)<11&&t.i++):i.out?r():i.mode=""}if(i.mode!=="hunt"&&!(t.flee>this.t)){let u=17,d=null;for(let f of this.orbs)if(f.on){let p=Math.hypot(f.x-i.x,f.z-i.z);p<u&&p>3&&Math.abs(gr(Math.atan2(f.x-i.x,-(f.z-i.z))-i.h))<.55&&(u=p,d=f)}d&&(t.x=d.x,t.z=d.z)}let o=gr(Math.atan2(t.x-i.x,-(t.z-i.z))-i.h),l=i.v/16,c=1e9,h=12;t.turn=o,t.mild=this.w.filter(u=>u!==i&&u.alive&&u.out&&u.S-u.outS>u.len+3&&Math.hypot(u.x-i.x,u.z-i.z)<260);for(let u of vv){let d=i.h+u,f=0;for(let p of[6,13,21]){let v=i.x+Math.sin(i.h+u*Math.min(1,p/12))*p*l,m=i.z-Math.cos(i.h+u*Math.min(1,p/12))*p*l,g=this.room(i,v,m);if(!u&&p<14&&(h=Math.min(h,g)),g<4.2&&(f+=(4.2-g)*(26-p)*.9),i.mode!=="hunt"&&p<20&&t.mild)for(let _ of t.mild){let w=this.open(_,v,m,5);if(w&&w[2]<4.5){f+=_.human&&!_.gone?this.t<40?34:15:3.2;break}}v*v+m*m>188**2&&(f+=6)}f+=Math.abs(gr(o-u))*3,f<c&&(c=f,t.turn=u,t.clear=f<10)}c<9&&t.clear&&this.room(i,i.x+Math.sin(i.h+ph(o,-.8,.8))*13*l,i.z-Math.cos(i.h+ph(o,-.8,.8))*13*l)>4.2&&(t.turn=o),h<1.6&&!(i.cool>0)&&n()<.35+.4*t.care&&(t.dive=!0)};hi.prototype.pilot=function(i,t){let e=i.ai;e.t=(e.t??0)-t,e.t<=0&&(e.t=(this.humans?.15:.1)+.09*this.rnd(),e.h0=i.h,this.think(i)),i.steer=ph(gr((e.h0??i.h)+(e.turn??0)-i.h)*2.2,-1,1),i.push=!!e.push,e.dive&&(e.dive=!1,this.plungeIn(i))};var ce=i=>document.querySelector(i),_v=i=>String(i).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),fi={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem(i,t)}catch{}}};function $d(i){let t={net:null,info:null,at:"off"},e=ce("#how"),n=e.textContent,s=!1,r=null,a=t.note=g=>{ce("#mpe").textContent=g},o=t.show=g=>{t.at=g,ce("#solo").hidden=g!=="off",ce("#mp").hidden=g==="off",ce("#mpin").hidden=g!=="in",ce("#mprm").hidden=g!=="room",e.textContent=g==="off"?n:i.how,a(""),g==="room"?(c(),l()):(r?.release?.().catch(()=>{}),r=null)};async function l(){try{r??=await navigator.wakeLock?.request("screen"),r?.addEventListener("release",()=>{r=null})}catch{}}document.addEventListener("visibilitychange",()=>{!document.hidden&&t.net&&l()});function c(){let g=t.info;if(!g)return;let _=!!t.net?.host;ce("#rcode").textContent=g.code,ce("#seats").innerHTML=Array.from({length:8},(b,y)=>{let x=g.players[y],E=!x&&g.bots;return`<li class="${x?"":"off"}"><i style="background:${x||E?i.color(y):"transparent"}"></i>${x?_v(x.name):E?"\uCEF4\uD4E8\uD130":"\uBE48\uC790\uB9AC"}<em>${y===g.you?"\uB098":y===0?"\uBC29\uC7A5":""}</em></li>`}).join(""),ce("#botl").hidden=!_,ce("#bots").checked=g.bots;let w=ce("#mgo"),T=!g.bots&&g.players.length<2;w.disabled=!_||T,w.textContent=_?T?"\uCE5C\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911":"\uAC8C\uC784 \uC2DC\uC791":g.busy?"\uACBD\uAE30 \uC911 \xB7 \uB2E4\uC74C \uD310\uC5D0 \uAC19\uC774 \uD574\uC694":"\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uCD9C\uBC1C\uD574\uC694"}let h={...i.on,room(g){t.info=g,c(),i.on.room?.(g)},joined(g){a(""),i.on.joined?.(g)},lost(g){t.net=null,i.on.lost(g)||(o("in"),a(g))}};async function u(g,_,w){if(s)return;s=!0;let T=w.textContent;w.textContent=_,a("");let b=ce("#nick").value.trim();fi.set("mp-name",b);try{let y=await import(i.net);t.net=await g(y,{name:b}),i.racing()||o("room"),t.net.host&&t.net.room()}catch(y){a(y.message||"\uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uD574\uC8FC\uC138\uC694.")}s=!1,w.textContent=T}let d=g=>(String(g??"").match(/\d+/)??[""])[0],f=g=>{let _=i.others.find(w=>w.digits===g.length);return _?(fi.set("mp-name",ce("#nick").value.trim()||(fi.get("mp-name")??"")),location.href=`${_.page}?room=${g}&in=1`,!0):!1};ce("#nick").value=fi.get("mp-name")??"",ce("#mpo").onclick=()=>{t.net||o("in")},ce("#mpx").onclick=()=>o("off"),ce("#mk").onclick=()=>u((g,_)=>g.host(i.game,_,h),"\uBC29\uC744 \uB9CC\uB4DC\uB294 \uC911\u2026",ce("#mk")),ce("#jn").onclick=()=>{let g=d(ce("#code").value);if(g.length!==i.game.digits){f(g)||a(`\uBC29 \uBC88\uD638 ${i.game.digits}\uC790\uB9AC\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694.`);return}u((_,w)=>_.join(i.game,g,w,h),"\uC5F0\uACB0 \uC911\u2026",ce("#jn"))},ce("#code").onkeydown=g=>{g.key==="Enter"&&ce("#jn").click()};let p=t.quit=()=>{t.net?.close(),t.net=null,t.info=null,o("in"),ce("#mk").hidden=!1};ce("#lv").onclick=p,ce("#mgo").onclick=()=>{t.net?.host&&i.start(t.net,t.info)},ce("#bots").onchange=g=>t.net?.host&&t.net.setBots(g.target.checked),ce("#inv").onclick=async()=>{let g=`${location.origin}${location.pathname}?room=${t.info.code}`,_={title:i.title,text:`\uAC19\uC774 \uD574\uC694! \uBC29 \uBC88\uD638 ${t.info.code}`,url:g};try{navigator.share?await navigator.share(_):(await navigator.clipboard.writeText(`${_.text}
${g}`),a("\uCD08\uB300 \uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694. \uCE5C\uAD6C\uC5D0\uAC8C \uBD99\uC5EC\uB123\uC5B4 \uBCF4\uB0B4\uC138\uC694."))}catch(w){w.name!=="AbortError"&&a(`\uB9C1\uD06C: ${g}`)}};let v=new URLSearchParams(location.search),m=d(v.get("room"));return o("off"),m&&!f(m)&&(o("in"),ce("#code").value=m,ce("#mk").hidden=!0,v.has("in")&&setTimeout(()=>ce("#jn").click(),0)),addEventListener("pagehide",()=>t.net?.close()),t}var yv="./net.js?v=1",Mv=33,mh=["\uBAA8\uB798\uBC14\uB78C","\uC804\uAC08","\uC0AC\uB9C9\uC5EC\uC6B0","\uC2E0\uAE30\uB8E8","\uB178\uC744","\uB3C4\uB9C8\uBC40","\uBCC4\uB625\uBCC4"];function Zd(i){let t={on:!1,me:-1,names:[],id:0,at:0,off:0,stat:{sent:0,got:0,words:0,whole:0}},e=[],n=[],s=0,r=0,a=t.room=$d({net:yv,game:{id:"plankswm-r1-",digits:3,v:1},others:[{digits:5,page:"./plinko-3d.html"},{digits:4,page:"./downhill.html"},{digits:6,page:"./rally.html"},{digits:2,page:"./castle.html"}],title:"\uC9C0\uB801\uC774 \uB545\uB530\uBA39\uAE30",color:i.color,racing:()=>t.on,start:(h,u)=>l(h,u),how:"\uCE5C\uAD6C\uB4E4\uACFC \uAC19\uC740 \uC0AC\uB9C9\uC5D0\uC11C \uB545\uC744 \uB113\uD600\uC694. \uCE5C\uAD6C\uAC00 \uB545 \uBC16\uC5D0 \uB0A8\uAE34 \uBE5B\uC904\uC744 \uBA38\uB9AC\uB85C \uB04A\uC73C\uBA74 \uADF8 \uB545\uAE4C\uC9C0 \uB0B4 \uAC83\uC774 \uB3FC\uC694.",on:{start:o,joined(h){t.on&&i.say(`${h} \uB4E4\uC5B4\uC654\uC5B4\uC694`)},places(h,u,d){if(!t.on||u!==t.id)return;let f=i.game();if(t.stat.got++,a.net?.host){let p=f.w[d];if(!p||h.length!==Hi||h[0]!==d||p.gone)return;p.away&&(p.away=!1,p.net=!0,p.T=[]),e[d]=h,n[d]=performance.now(),f.hear(h,0),document.hidden&&t.pump()}else for(let p=0;p+Hi<=h.length;p+=Hi)f.hear(h,p)},word(h,u,d){if(!t.on||u!==t.id||!h||typeof h!="object")return;let f=i.game();if(t.stat.words++,!a.net?.host)return f.act(h);h.k==="whole"?(t.stat.whole++,f.out.push(f.whole())):f.judge(h,d)},left(h,u){if(!t.on)return;let d=i.game(),f=d.w[u];f&&(d.adopt(f),e[u]=null),i.say(`${h} \uB098\uAC14\uC5B4\uC694`)},lobby(){c()},lost(h){if(!t.on)return!1;let u=i.game();u.host=!0;for(let d of u.w)d.net&&u.adopt(d);return u.out.length=0,i.say(t.over()?h:"\uC5F0\uACB0\uC774 \uB04A\uACA8 \uB0A8\uC740 \uC2DC\uAC04\uC740 \uD63C\uC790 \uD574\uC694"),!0}}});Object.defineProperty(t,"net",{get:()=>a.net}),t.time=h=>(a.net&&(t.off=a.net.host?0:a.net.off),((h??performance.now())+t.off-t.at)/1e3);function o(h){t.on=!0,t.me=h.me,t.names=h.names.map(String),t.id=h.id,t.at=h.at,e=[],n=[],s=0,a.show("room"),i.enter({seed:h.seed,n:h.names.length,humans:h.humans,me:h.me,host:!!a.net?.host})}function l(h=a.net,u=a.info){let d=u.players,f=u.bots?8:d.length,p={},v=Array.from({length:f},(g,_)=>{let w=d[_]?.name;return w?(p[w]=(p[w]??0)+1,p[w]>1?w.slice(0,5)+p[w]:w):mh[_-1]}),m={id:1+Math.floor(Math.random()*1e6),seed:Math.floor(Math.random()*1e9),names:v,humans:d.length,at:h.now()+3700};h.start(m),o({...m,me:0})}t.pump=()=>{let h=performance.now(),u=a.net;if(!t.on||!u)return;let d=i.game();for(let p of d.out.splice(0))u.word(t.id,p);if(u.host)for(let p=1;p<d.humans;p++){let v=d.w[p];v.net&&d.t>2&&h-(n[p]??t.at)>2500&&(v.net=!1,v.away=!0,v.idle=99,e[p]=null)}if(h-s<Mv-4)return;if(s=h,t.stat.sent++,!u.host){let p=new Float32Array(Hi);d.tell(d.w[t.me],p,0),u.places(t.id,p);return}let f=d.w.map((p,v)=>{if(p.net)return e[v];let m=new Float32Array(Hi);return d.tell(p,m,0),m});u.cast(t.id,p=>{let v=f.filter((g,_)=>g&&_!==p),m=new Float32Array(v.length*Hi);return v.forEach((g,_)=>m.set(g,_*Hi)),m})},t.over=()=>i.game().done;function c(){t.on=!1,t.me=-1,i.exit(),a.show(a.net?"room":"in")}return t.back=()=>{let h=a.net?.host;if(!t.over()&&a.net&&performance.now()-r>2500){r=performance.now(),i.say(h?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uBAA8\uB450 \uBC29\uC73C\uB85C \uB3CC\uC544\uAC00\uC694":"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uBC29\uC5D0\uC11C \uB098\uAC00\uC694",2.4);return}h?(a.net.lobby(),c()):t.over()&&a.net?c():(c(),a.quit())},t.home=()=>{a.net?.host&&a.net.lobby(),c()},t.again=()=>{a.net?.host?l():a.net||c()},t.words=()=>{let h=a.net?.host;return a.net?h?["\uBC29\uC73C\uB85C","\uD55C \uBC88 \uB354",!0]:["\uBC29\uC73C\uB85C","\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uCD9C\uBC1C",!1]:["\uCC98\uC74C\uC73C\uB85C","\uCE5C\uAD6C \uBC29 \uCC3E\uAE30",!0]},t}function Jd(i,t,e){let n=document.createElement("canvas"),s=512,r=64;n.width=s,n.height=r*8;let a=n.getContext("2d");a.textAlign="center",a.textBaseline="middle";let o=new Gr(n),l=new mn(1,1),c=new Je;o.anisotropy=4,c.index=l.index,c.setAttribute("position",l.attributes.position),c.setAttribute("uv",l.attributes.uv);let h=new ke(new Float32Array(32),4),u=new ke(new Float32Array(32),4);for(let p=0;p<8;p++){let v=new Qt(t[p]);u.setXYZW(p,v.r,v.g,v.b,2)}c.setAttribute("p",h),c.setAttribute("c",u),c.instanceCount=8;let d=p=>{a.clearRect(0,0,s,r*8),a.fillStyle="#fff",a.font='800 37px system-ui,"Noto Sans KR",Arial,sans-serif';for(let v=0;v<8;v++){let m=String(p[v]??"");a.fillText(m,s/2,v*r+33),u.setW(v,Math.min(7.6,Math.max(1.7,a.measureText(m).width/r+.7)))}u.needsUpdate=o.needsUpdate=!0};d(e);let f=new re(c,new se({uniforms:{map:{value:o},k:{value:.03}},transparent:!0,depthWrite:!1,toneMapped:!1,blendSrcAlpha:oi,blendDstAlpha:Oi,blending:xn,vertexShader:"attribute vec4 p,c; uniform float k; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ w=c.w; q=(uv-.5)*vec2(w,1.); u=vec2(.5+q.x/8.,1.-(float(gl_InstanceID)+.5-q.y)/8.); col=c.rgb; float h=step(5.,p.w); a=p.w-h*10.; vec4 m=viewMatrix*vec4(p.xyz,1.); m.xy+=position.xy*vec2(w,1.)*max(.34,-m.z*k)*(1.+.25*h); gl_Position=a>.01?projectionMatrix*m:vec4(2.,2.,2.,1.); }",fragmentShader:"uniform sampler2D map; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ vec2 d=abs(q)-vec2(w*.5-.44,0.); float r=length(max(d,0.))-.36, f=smoothstep(.03,0.,r), b=smoothstep(.03,0.,abs(r+.02)-.022), t=texture2D(map,u).a; gl_FragColor=vec4(mix(col*.45,vec3(.9),max(b*.8,t)),f*a*.90); }"}));return f.frustumCulled=!1,f.renderOrder=30,i.add(f),{mesh:f,names:d,set(p,v,m,g,_,w){h.setXYZW(p,v,m,g,_>.01&&w?_+10:_)},end(p){h.needsUpdate=!0,f.material.uniforms.k.value=p}}}function Kd(){let i=null,t,e={},n=!0,s=0,r=0,a=(f,p)=>{let v=i.createBuffer(1,i.sampleRate*f,i.sampleRate);return p(v.getChannelData(0)),v},o=(f,p,v,m)=>{let g=i.createBufferSource();g.buffer=f,g.loop=!0;let _=i.createBiquadFilter();_.type=p,_.frequency.value=v,_.Q.value=m;let w=i.createGain();return w.gain.value=0,g.connect(_).connect(w).connect(t),g.start(0,Math.random()),{l:_,g:w}},l=(f,p,v=.08)=>f.setTargetAtTime(p,i.currentTime,v);function c(){if(i){i.state!=="running"&&i.resume();return}let f=window.AudioContext||window.webkitAudioContext;if(!f)return;try{i=new f}catch{return}t=i.createGain(),t.gain.value=n?.75:0;let p=i.createDynamicsCompressor();p.threshold.value=-16,p.ratio.value=5;let v=i.createBiquadFilter();v.type="highpass",v.frequency.value=38,t.connect(v).connect(p).connect(i.destination),e.white=a(2.5,_=>{for(let w=0;w<_.length;w++)_[w]=Math.random()*2-1}),e.brown=a(4,_=>{let w=0;for(let y=0;y<_.length;y++)w=(w+(Math.random()*2-1)*.06)*.996,_[y]=w;let T=0;for(let y of _)T+=y*y;T=.25/Math.sqrt(T/_.length);for(let y=0;y<_.length;y++)_[y]*=T;let b=4e3;for(let y=0;y<b;y++)_[y]=_[y]*y/b+_[_.length-b+y]*(1-y/b)}),e.wind=o(e.white,"bandpass",260,.9),e.sand=o(e.white,"bandpass",2400,.7),e.rum=o(e.brown,"lowpass",150,.6),e.grind=o(e.white,"bandpass",420,1.1);let m=i.createGain(),g=i.createBiquadFilter();m.gain.value=0,g.type="lowpass",g.frequency.value=240,g.Q.value=1.2;for(let[_,w]of[[55,.5],[55.35,.5],[82.5,.32],[110.3,.2],[164.6,.09]]){let T=i.createOscillator(),b=i.createGain();T.type="sawtooth",T.frequency.value=_,b.gain.value=w,T.connect(b).connect(g),T.start()}g.connect(m).connect(t),e.dron={g:m,l:g}}let h=(f,{t:p=0,len:v=.4,f0:m=800,f1:g=300,q:_=1,g:w=.5,pan:T=0,type:b="bandpass",att:y=.02})=>{if(!i)return;let x=i.currentTime+p,E=i.createBufferSource(),L=i.createBiquadFilter(),R=i.createGain(),D=i.createStereoPanner?.();E.buffer=f,L.type=b,L.Q.value=_,L.frequency.setValueAtTime(m,x),L.frequency.exponentialRampToValueAtTime(g,x+v),R.gain.setValueAtTime(1e-4,x),R.gain.exponentialRampToValueAtTime(Math.max(2e-4,w),x+y),R.gain.exponentialRampToValueAtTime(1e-4,x+v),E.connect(L).connect(R),D?(D.pan.value=T,R.connect(D).connect(t)):R.connect(t),E.start(x,Math.random()*1.4,v+.05)},u=(f,{t:p=0,len:v=.3,g:m=.2,f1:g=f,type:_="sine",att:w=.005})=>{if(!i)return;let T=i.currentTime+p,b=i.createOscillator(),y=i.createGain();b.type=_,b.frequency.setValueAtTime(f,T),b.frequency.exponentialRampToValueAtTime(g,T+v),y.gain.setValueAtTime(1e-4,T),y.gain.exponentialRampToValueAtTime(Math.max(2e-4,m),T+w),y.gain.exponentialRampToValueAtTime(1e-4,T+v),b.connect(y).connect(t),b.start(T),b.stop(T+v+.05)},d=(f,p=1)=>{if(!i||f<.03)return;let v=i.currentTime,m=i.createOscillator(),g=i.createOscillator(),_=i.createGain(),w=i.createBiquadFilter(),T=i.createGain();m.type="sawtooth",m.frequency.setValueAtTime(62*p,v),m.frequency.exponentialRampToValueAtTime(94*p,v+.25),m.frequency.exponentialRampToValueAtTime(41*p,v+1.1),g.frequency.value=27,_.gain.value=26,g.connect(_).connect(m.frequency),w.type="bandpass",w.frequency.setValueAtTime(260,v),w.frequency.exponentialRampToValueAtTime(620,v+.3),w.frequency.exponentialRampToValueAtTime(180,v+1.1),w.Q.value=1.6,T.gain.setValueAtTime(1e-4,v),T.gain.exponentialRampToValueAtTime(.75*f,v+.12),T.gain.exponentialRampToValueAtTime(1e-4,v+1.15),m.connect(w).connect(T).connect(t),m.start(v),g.start(v),m.stop(v+1.2),g.stop(v+1.2),h(e.brown,{len:1.1,f0:500,f1:90,q:.7,g:1.1*f,att:.1})};return{start:c,get on(){return n},toggle(){return n=!n,i&&l(t.gain,n?.75:0,.05),n},quiet(){if(i)for(let f of["wind","sand","rum","grind","dron"])l(e[f].g.gain,0,.4)},run(f,p,v,m,g,_){if(!i)return;let w=Math.min(1.3,f/22),T=.75+.25*Math.sin(i.currentTime*.7)+.2*Math.sin(i.currentTime*1.9);l(e.wind.g.gain,(.4+.34*v)*T*(1-.8*m)),l(e.wind.l.frequency,230+130*T+260*v),l(e.sand.g.gain,(.085+.1*Math.abs(p)+.15*v)*w*(1-.6*m));let b=.65+.35*Math.sin(i.currentTime*19);l(e.grind.g.gain,(.17+.1*Math.abs(p)+.2*v+.24*m)*w*b,.02),l(e.grind.l.frequency,m>.5?240:380+240*v),l(e.sand.l.frequency,m>.5?500:1900+900*v),l(e.rum.g.gain,(.24+.2*v+.42*m)*w*(.9+.2*Math.random()),.05),l(e.rum.l.frequency,150+90*v+40*m),l(e.dron.g.gain,.026+.034*g+.026*_,.5),l(e.dron.l.frequency,330+330*g+420*_,.4)},eat(){let f=performance.now();s=f-r<900?Math.min(9,s+1):0,r=f;let p=[523,587,659,784,880,1047,1175,1319,1568,1760][s];u(p,{len:.42,g:.24,type:"triangle"}),u(p*2.01,{len:.3,g:.08})},take(f){(f>.55?[262,330,392,523,659,784]:f>.2?[330,392,523,659]:[392,523,659]).forEach((v,m)=>{u(v,{t:m*.045,len:.9+f,g:.13,type:"triangle"}),u(v*2,{t:m*.045+.02,len:.6,g:.035})}),h(e.white,{len:.8+.7*f,f0:300,f1:3200,q:.8,g:.35+.35*f,att:.12}),h(e.brown,{len:.9+.6*f,f0:240,f1:45,q:.6,g:.9+1.1*f,type:"lowpass",att:.01})},leave(){u(294,{len:.4,f1:440,g:.22,type:"triangle"})},warn(){u(880,{len:.09,g:.22,type:"square"}),u(740,{t:.12,len:.12,g:.22,type:"square"})},roar:d,dive(){h(e.white,{len:.8,f0:1500,f1:260,q:.6,g:.7,att:.1}),h(e.brown,{len:.9,f0:400,f1:60,q:.6,g:1.4,type:"lowpass",att:.05})},leap(f){d(f,1.25),h(e.white,{len:.9,f0:380,f1:2100,q:.6,g:.9*f,att:.06})},land(f){h(e.brown,{len:.8,f0:260,f1:40,q:.5,g:2.3*f,type:"lowpass",att:.005}),h(e.white,{len:1.1,f0:1500,f1:300,q:.5,g:.55*f,att:.02})},die(f,p){d(f,p?.8:.95),h(e.brown,{len:1.6,f0:300,f1:36,q:.5,g:2.4*f,type:"lowpass",att:.01});for(let v=0;v<16;v++)h(e.white,{t:.08+1.2*Math.random(),len:.05+.08*Math.random(),f0:900+2200*Math.random(),f1:400,q:1.4,g:.35*f,pan:Math.random()*1.4-.7,att:.004});for(let v=0;v<9;v++)u(700+1700*Math.random(),{t:.2+1.1*Math.random(),len:.4,g:.05*f,type:"triangle"})},win(){[523,784,1047,1568].forEach((f,p)=>u(f,{t:p*.06,len:.7,g:.17,type:"triangle"}))},beep(f){u(f?988:494,{len:f?.7:.18,g:.3,type:"triangle"}),f&&d(.6)},tick(){u(1318,{len:.07,g:.2,type:"square"})},fin(){[392,523,659,784,1047].forEach((f,p)=>u(f,{t:p*.12,len:1.3,g:.15,type:"triangle"})),h(e.brown,{len:2.2,f0:160,f1:40,q:.5,g:1.6,type:"lowpass",att:.02})}}}var Gt=i=>document.querySelector(i),Ri=/[?&]test/.test(location.search),Sv=Ri||location.hostname==="localhost",zs=(i=0,t=0,e=0)=>new Y(i,t,e),vh=i=>i-Math.PI*2*Math.round(i/(Math.PI*2)),te=Math.random,Qe=await Yd(Gt("#c"),"./worm/",Ri),{cam:Me,renderer:jd,lens:Bl,glow:Sn,dust:_r,maps:Mr,bodies:Fn}=Qe,ue=Kd(),Ll=Math.min(devicePixelRatio,2),Un=1,On=1,En=Ll,_h=1024;function br(){Un=innerWidth,On=innerHeight,jd.setPixelRatio(En),jd.setSize(Un,On,!1),Qe.size(Math.round(Un*En),Math.round(On*En)),Me.aspect=Un/On,Me.updateProjectionMatrix(),Mf()}var Eh=["\uB098",...mh],Bn=Eh,ot=null,bn="lobby",Os=0,cs=0,Dl=Jd(Qe.scene,Zn,Bn),bv=i=>{let t=i.charCodeAt(i.length-1)-44032;return i+(t>=0&&t<11172?t%28?"\uC774":"\uAC00":"\uC774(\uAC00)")},fa=i=>i===ot.me,Wt={id:null,x0:0,y0:0,dx:0,dy:0,rush:!1,dive:!1},Tn={},yh=()=>Mn(Math.min(Un,On)*.16,46,110),pa=Gt("#c"),gh=Gt("#knob");pa.addEventListener("pointerdown",i=>{ue.start(),!(bn!=="play"||Wt.id!==null)&&(Wt.id=i.pointerId,Wt.x0=i.clientX,Wt.y0=i.clientY,Wt.dx=Wt.dy=0,pa.setPointerCapture?.(i.pointerId),Gl())});pa.addEventListener("pointermove",i=>{if(i.pointerId!==Wt.id)return;let t=yh(),e=i.clientX-Wt.x0,n=i.clientY-Wt.y0,s=Math.hypot(e,n);s>t&&(Wt.x0+=e*(1-t/s),Wt.y0+=n*(1-t/s),e*=t/s,n*=t/s),Wt.dx=e/t,Wt.dy=n/t,Gl()});var Gl=()=>{gh.hidden=Wt.id===null,Wt.id!==null&&(gh.style.transform=`translate(${Wt.x0}px,${Wt.y0}px)`,gh.firstElementChild.style.transform=`translate(${Wt.dx*yh()}px,${Wt.dy*yh()}px)`)},cf=i=>{i.pointerId===Wt.id&&(Wt.id=null,Wt.dx=Wt.dy=0,Gl())};pa.addEventListener("pointerup",cf);pa.addEventListener("pointercancel",cf);var ga=()=>{for(let i in Tn)Tn[i]=0;Wt.id=null,Wt.dx=Wt.dy=0,Wt.rush=!1,Gl()};addEventListener("blur",ga);addEventListener("keydown",i=>{i.target.tagName!=="INPUT"&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),!i.repeat&&(Tn[i.code]=1,bn==="play"&&(["ShiftLeft","ShiftRight","KeyS","ArrowDown"].includes(i.code)&&!(J.mode===1&&i.code!=="ShiftLeft"&&i.code!=="ShiftRight")&&(Wt.dive=!0),i.code==="KeyV"&&Vl(J.mode+1))))});addEventListener("keyup",i=>{Tn[i.code]=0});var zl=Gt("#rush"),hf=Gt("#dive");zl.addEventListener("pointerdown",i=>{i.preventDefault(),ue.start(),Wt.rush=!0,zl.setPointerCapture?.(i.pointerId)});for(let i of["pointerup","pointercancel","lostpointercapture"])zl.addEventListener(i,()=>{Wt.rush=!1});hf.addEventListener("pointerdown",i=>{i.preventDefault(),ue.start(),Wt.dive=!0});for(let i of[zl,hf])i.addEventListener("contextmenu",t=>t.preventDefault());function uf(){let i=(Tn.ArrowRight||Tn.KeyD?1:0)-(Tn.ArrowLeft||Tn.KeyA?1:0),t=(Tn.ArrowUp||Tn.KeyW?1:0)-(Tn.ArrowDown||Tn.KeyS?1:0),e=ot.w[ot.me],n=null;if(J.mode===1){let r=i||t?i:Wt.dx,a=i||t?t:-Wt.dy;r*r+a*a>.05&&(n=Mn(vh(Math.atan2(r,a)-e.h)*2.4,-1,1))}else i?n=i:Wt.id!==null&&(n=Math.sign(Wt.dx)*Math.pow(Math.abs(Wt.dx),1.25));let s={turn:n,rush:Wt.rush||!!Tn.Space,dive:Wt.dive};return Wt.dive=!1,s}var J={mode:0,first:!0,yaw:0,y:0,x:0,z:0,fov:60,shake:0,far:0,cut:0,lift:0,end:0,ease:0},xe=zs(),cn=zs(),df=zs(),ff=zs(),pf=zs(),mf=zs(),Mh=matchMedia("(prefers-reduced-motion: reduce)").matches?.15:1,Il=i=>Math.sin(i*13.1)*.5+Math.sin(i*23.7+1)*.3+Math.sin(i*41.3+2)*.2,Ev=["\uB4A4\uC5D0\uC11C","\uC704\uC5D0\uC11C","\uAE30\uC218"],Tv=()=>{J.ease=1,df.copy(pf),ff.copy(mf)};function Vl(i){J.mode=(i+3)%3,J.first=!0,Gt("#eye").textContent="\uC2DC\uC810: "+Ev[J.mode],Ri||fi.set("wm-view",J.mode)}var Ns={n:-1,id:0},pi={x:0,y:0};function gf(i){if(Ri&&window.EYE){let o=window.EYE;Me.up.set(0,1,0),Me.position.set(...o.p),Me.lookAt(...o.t),Me.fov=o.f??60,Me.view?.enabled&&Me.clearViewOffset(),Me.updateProjectionMatrix(),Me.updateMatrixWorld();return}let t=Un<On,e=ot.w[ot.me]??null,n=J.first?1:1-Math.exp(-i*3.4),s=60;if(pi.x=pi.y=0,Me.up.set(0,1,0),bn==="lobby"){let o=Math.floor(cs/9),l=ot.w.filter(m=>m.alive&&!(m.dive>0));(o!==Ns.n||!ot.w[Ns.id].alive)&&(Ns={n:o,id:(l.sort((m,g)=>g.len-m.len)[o%3]??ot.w[0]).id,a:o*2.4},J.first=!0);let c=Fn.head[Ns.id],h=o%3,u=cs%9,d=ot.w[Ns.id];J.yaw+=vh(c.h-J.yaw)*(J.first?1:1-Math.exp(-i*1.6));let f=J.first?1:1-Math.exp(-i*3);J.x+=(c.x-J.x)*f,J.z+=(c.z-J.z)*f,J.y+=(ne(c.x,c.z)-J.y)*f;let p=Math.sin(J.yaw),v=-Math.cos(J.yaw);if(h===0)xe.set(J.x-p*19-v*5,J.y+11,J.z-v*19+p*5),cn.set(J.x+p*12,J.y+3,J.z+v*12),s=58;else if(h===1){let m=J.yaw+2.45+u*.03;xe.set(J.x+Math.sin(m)*17,J.y+5.2,J.z-Math.cos(m)*17),cn.set(J.x-p*5,J.y+2.6,J.z-v*5),s=50}else{let m=Ns.a+u*.05;xe.set(J.x+Math.sin(m)*74,J.y+58,J.z+Math.cos(m)*74),cn.set(J.x,J.y,J.z),s=56}t&&(s+=14),xe.y=Math.max(xe.y,ne(xe.x,xe.z)+2.6),t?pi.y=.24:pi.x=-.21}else if(J.end>0){J.end+=i;let o=.6+J.end*.035,l=ln(0,3.2,J.end),c=$n(60,t?190:150,l),h=$n(60,t?300:205,l);xe.set(Math.sin(o)*c,h,Math.cos(o)*c),cn.set(0,0,0),s=t?66:58,t?pi.y=.17:pi.x=.13}else{let o=Fn.head[ot.me],l=e.alive,c=o.h;if(l){let p=J.first?1:1-Math.exp(-i*2.6),v=J.first?1:1-Math.exp(-i*14);J.x+=(o.x-J.x)*v,J.z+=(o.z-J.z)*v,J.y+=(ne(o.x,o.z)-J.y)*p,J.yaw+=vh(c-J.yaw)*(J.first?1:1-Math.exp(-i*2.9))}let h=Math.sin(J.yaw),u=-Math.cos(J.yaw),d=1+.3*(Ai(e.len)-2.05)/.75;J.far+=((e.rush?1:0)-J.far)*(1-Math.exp(-i*3));let f=ln(9,0,Math.max(0,ot.t<0?-ot.t*5:0));if(l)if(J.mode===1){let p=t?172:128;xe.set(J.x,J.y+p,J.z+p*.2),cn.set(J.x,J.y,J.z-p*.02),s=t?58:52,J.lift=0,t&&(pi.y=.05)}else if(J.mode===2){let p=Fn.at(ot.me,2,xe),v=p.x,m=p.y,g=p.z,_=t?8.4:7.2;xe.set(v-h*_,m+5.2,g-u*_),cn.set(v+h*12,m+2.2,g+u*12),s=(t?84:66)+7*J.far,J.lift=0}else{let p=(t?26:22.5)*d+3.5*J.far,v=(t?25:15.5)*d,m=1+1.6*(1-f);xe.set(J.x-h*p*m,J.y+v*m,J.z-u*p*m);let g=t?13:20;cn.set(J.x+h*g,J.y+1.5,J.z+u*g),s=(t?74:60)+7*J.far,J.lift=0}else{J.lift+=i;let p=J.yaw+Math.PI+J.lift*.22,v=34+J.lift*5;xe.set(J.x-Math.sin(p+Math.PI)*v,J.y+22+J.lift*4,J.z+Math.cos(p+Math.PI)*v),cn.set(J.x,J.y+1,J.z),s=t?72:58}xe.y=Math.max(xe.y,ne(xe.x,xe.z)+2.4)}if(J.first&&(J.ease=0),J.ease>0){J.ease=Math.max(0,J.ease-i/.9);let o=J.ease*J.ease*(3-2*J.ease);xe.lerp(df,o),cn.lerp(ff,o),xe.y=Math.max(xe.y,ne(xe.x,xe.z)+2.4)}pf.copy(xe),mf.copy(cn),J.shake=Math.max(0,J.shake-i*1.7);let r=J.shake*J.shake*Mh,a=cs*1.3;xe.x+=Il(a)*r*.7,xe.y+=Il(a+9)*r*.7,cn.x+=Il(a+31)*r*.9,cn.y+=Il(a+47)*r*.9,Me.position.copy(xe),J.mode===1&&bn==="play"&&e?.alive&&!J.end&&Me.up.set(0,0,-1),Me.lookAt(cn),J.fov+=(s-J.fov)*(J.first?1:1-Math.exp(-i*4)),Me.fov=J.fov,pi.x||pi.y?Me.setViewOffset(Un,On,Un*pi.x,On*pi.y,Un,On):Me.view?.enabled&&Me.clearViewOffset(),Me.updateProjectionMatrix(),Me.updateMatrixWorld(),J.first&&(Bl.first=!0),J.first=!1}var Bs=0;function Er(i){let t=Mn(Os/ui,0,1),e=bn==="lobby"?18+74*(.5-.5*Math.cos(cs*.05)):Math.max(0,ot.t);Qe.pose(ot,t,i),gf(i),xf(i);let n=ot.w[ot.me],s=Me.position,r=bn==="play"&&n?.alive?J.far:0;Bs=1-bt.day.value,ot.w.forEach((a,o)=>{let l=Fn.head[o],c=Math.hypot(l.x-s.x,l.y-s.y,l.z-s.z),h=!a.alive||bn==="lobby"||fa(o)&&!J.end||l.lift<-2.4;Dl.set(o,l.x,l.y+5.4+c*.012,l.z,h?0:ln(330,250,c)*ln(8,14,c),Fe.on&&a.human&&!a.gone)});for(let a=ot.w.length;a<8;a++)Dl.set(a,0,0,0,0);Dl.end(Un<On?.019:.015),Qe.worms.open.array.forEach((a,o,l)=>{let c=ot.w[o],h=c?.alive&&ot.orbs.some(u=>u.on&&(u.x-c.x)**2+(u.z-c.z)**2<90)?.6:0;l[o]=a+((c?.rush?1:h)-a)*Math.min(1,i*6)}),Qe.draw(ot,t,i,{day:e,blur:i>0&&bn==="play"?Mn(.0085/i,.2,1.2)*Mh:0,edge:r*.75*Mh})}function xf(i){let t=ot.star;if(!t?.on)return;let e=ne(t.x,t.z);if(t.down){if(i>0&&te()<i*26){let n=te()*6.28,s=3*Math.sqrt(te());Sn.spark(t.x+Math.sin(n)*s,e+.3,t.z+Math.cos(n)*s,0,5+7*te(),0,1.6+te(),.1+.1*te(),[1,.7,.32],1.2,-.6,.3)}}else{let n=Mn((ot.t-(t.t-2.3))/2.3,0,1);if(n>0){let s=1-n,r=t.x+190*s,a=e+250*s,o=t.z-150*s;for(let l=0;l<9;l++){let c=(l+te())*.012;s+c<1.1&&Sn.spark(r+190*c,a+250*c,o-150*c,(te()-.5)*5,(te()-.5)*5,(te()-.5)*5,.3+.5*te(),.9+te()*.7,[1,.66,.3],1.6,0)}Sn.flash(r,a,o,[1,.72,.38],.05,5+9*n,2.2+5*n)}}t.down&&Sn.flash(t.x,e+1.4,t.z,[1,.7,.34],.05,3.2+.4*Math.sin(cs*5),3.4)}var Sh=0,Qd=0,tf=0,Fs=null,Wi=0,ls=99,ef=0,Kn=(i,t=1.6,e=!1)=>{let n=performance.now();if(!e&&n<Sh)return;Sh=e?n+t*750:0;let s=Gt("#say");s.innerHTML="";for(let[r,a]of String(i).split(`
`).entries()){let o=document.createElement(r?"small":"b");o.textContent=a,s.append(o)}s.style.animationDuration=t+"s",s.classList.remove("on"),s.offsetWidth,s.classList.add("on")},vf=i=>{let t=Gt("#hint");i&&(t.textContent=i),t.classList.toggle("off",!i)},nf=(i,t)=>{let e=document.createElement("p");e.innerHTML=i,t&&(e.className="me");let n=Gt("#feed");for(n.append(e);n.children.length>4;)n.firstChild.remove();setTimeout(()=>e.classList.add("off"),4300),setTimeout(()=>e.remove(),4900)},xr=i=>`<i style="color:${Zn[i]}">${Bn[i].replace(/[&<>"]/g,"")}</i>`,Nl=(i,t,e=170)=>Mn(1-Math.hypot(i-Me.position.x,t-Me.position.z)/e,0,1)**1.3,vr=i=>{Ri||navigator.vibrate?.(i)};function _f(){let i=bn==="play",t=ot.w[ot.me];for(let e of ot.events){let n=e.w,s=i&&n===t,r=n&&ki[n.id],a=e.x!==void 0?Nl(e.x,e.z):n?Nl(n.x,n.z):0;if(e.k==="take"&&e.n>0){if(Mr.mark(e.no,e.hx,e.hz,bt.time.value,1),e.n>90){let o=Mn(e.share/.05,.05,1);Fn.wave(n.id,.5+.8*o),Sn.flash(e.hx,ne(e.hx,e.hz)+1.5,e.hz,r,.9,5+7*o,(3+5*o)*(1-.45*Bs));let l=s?60:24;for(let c=0;c<l;c++){let h=te()*6.28,u=5+14*te();Sn.spark(e.hx,ne(e.hx,e.hz)+1,e.hz,Math.sin(h)*u,6+12*te(),Math.cos(h)*u,.7+1.1*te(),.1+.12*te(),r,1.2)}if(wv(n,120*o),s){ue.take(o),J.shake=Math.max(J.shake,.5+.7*o),vr(o>.3?[20,30,45]:18);let c=Object.entries(e.from).filter(([h,u])=>h>0&&u>200&&+h-1!==n.id).sort((h,u)=>u[1]-h[1])[0];Kn(`+${(e.share*100).toFixed(1)}%`+(c?`
${Bn[c[0]-1]} \uB545\uC744 \uBE7C\uC557\uC558\uC5B4\uC694`:""),1.7),Wi=Math.max(Wi,2),fi.set("wm-ok",1)}}}else if(e.k==="grab")Mr.mark(e.no,e.x,e.z,bt.time.value,1.6),Sn.flash(e.x,ne(e.x,e.z)+2,e.z,r,1.4,16,9),Fn.wave(n.id,1.4),i&&(s?(ue.take(1),J.shake=1.3,vr([30,30,60]),Kn(`\uBCC4\uC744 \uC7A1\uC558\uC5B4\uC694!
+${(e.share*100).toFixed(1)}%`,2,!0)):nf(`${xr(n.id)} \u2B50 \uBCC4\uC744 \uCC28\uC9C0`));else if(e.k==="die"){if(Fn.leave(n.id),Mr.mark(e.no,e.x??n.x,e.z??n.z,bt.time.value,1.3),Av(n,e.by),i){if(ue.die(s?1:.75*a,s),s){J.shake=1.7,J.lift=0,J.mode!==1&&Tv(),vr([80,40,120]),Wt.rush=!1;let l=e.by;Kn(e.how==="cut"?`${l?Bn[l.id]:""}\uC5D0\uAC8C \uBE5B\uC904\uC774 \uB04A\uACBC\uC5B4\uC694`:e.how==="body"?"\uB2E4\uB978 \uC9C0\uB801\uC774 \uBAB8\uC5D0 \uBD80\uB52A\uD614\uC5B4\uC694":"\uC815\uBA74\uC73C\uB85C \uBD80\uB52A\uD614\uC5B4\uC694",2.6,!0),ef=0}else e.by===t&&(ef++,ue.win(),J.shake=1.1,vr([25,25,50]),Kn((e.how==="cut"?`${Bn[n.id]} \uBE5B\uC904\uC744 \uB04A\uC5C8\uC5B4\uC694!`:`${bv(Bn[n.id])} \uBD80\uB52A\uD614\uC5B4\uC694!`)+`
\uADF8 \uB545\uAE4C\uC9C0 +${(e.share*100).toFixed(1)}%`,2.2,!0));let o=e.by;nf(e.how==="cut"&&o?`${xr(o.id)} \u2702 ${xr(n.id)}`:o?`${xr(n.id)} \u{1F4A5} ${xr(o.id)}`:`${xr(n.id)} \u{1F4A5}`,s||o===t)}}else if(e.k==="born")Fn.I[n.id].set(0,1.1,0,0),Qe.last[n.id].S=-1,Mr.mark(e.no,n.x,n.z,bt.time.value,.4),_r.burst(n.x,n.z,34,4,9,7,1.6,.8),Sn.flash(n.x,ne(n.x,n.z)+2,n.z,r,.8,6,2.4-1.2*Bs),s&&(J.first=!0,J.cut=1,Kn("\uC0C8 \uB545\uC5D0\uC11C \uB2E4\uC2DC \uC2DC\uC791!",1.6,!0),ga());else if(e.k==="eat")Sn.swallow(n.id,e.x,e.z,e.q.k>1),Fn.I[n.id].y=Math.min(1.3,Fn.I[n.id].y+.35),s&&ue.eat();else if(e.k==="star")i&&(ue.leave(),Kn(`\uBCC4\uB625\uBCC4\uC774 \uB5A8\uC5B4\uC838\uC694!
\uBA3C\uC800 \uB2FF\uC73C\uBA74 \uADF8 \uB458\uB808\uAC00 \uB0B4 \uB545`,2.8,!0));else if(e.k==="impact"){let o=ne(e.x,e.z);Sn.flash(e.x,o+3,e.z,[1,.75,.42],1.5,22,6.5-2*Bs),Qe.flash[0]+=.22,Qe.flash[1]+=.16,Qe.flash[2]+=.09,_r.burst(e.x,e.z,90,9,17,15,3.2,.95);for(let l=0;l<130;l++){let c=te()*6.28,h=8+26*te();Sn.spark(e.x,o+1,e.z,Math.sin(c)*h,10+24*te(),Math.cos(c)*h,1+1.8*te(),.13+.17*te(),[1,.62,.26],1.5)}i&&(ue.land(.5+a),ue.die(.25+.5*a),J.shake=Math.max(J.shake,.5+1.2*a),vr(a>.2?[40,30,70]:25))}else e.k==="dive"?s&&(ue.dive(),n.reflex&&!fi.get("wm-reflex")&&(fi.set("wm-reflex",1),Kn(`\uBD80\uB52A\uD788\uAE30 \uC9C1\uC804\uC5D0
\uC800\uC808\uB85C \uC7A0\uC218\uD588\uC5B4\uC694`,2,!0))):e.k==="in"?Nl(n.x,n.z,220)>0&&_r.burst(n.x,n.z,s?40:24,3,7,8,1.7,.8):e.k==="leap"?(_r.burst(n.x,n.z,s?54:30,3.4,13,8,2,.9),Sn.flash(n.x,ne(n.x,n.z)+2,n.z,r,.6,6,2.2-Bs),i&&ue.leap(s?.8:.5*a),s&&(J.shake=.9)):e.k==="land"?(_r.burst(n.x,n.z,s?40:22,4,6,12,1.9,.85),i&&ue.land(s?.9:.5*a),s&&(J.shake=1.2,vr(25))):e.k==="leave"?s&&(ue.leave(),Wi||(Wi=1)):e.k==="over"&&i&&Pv()}ot.events.length=0}function wv(i,t){let e=ki[i.id],n=ot.land,s=n.no,r=0;for(let a=0;a<1500&&r<t;a++){let o=te()*512*512|0;if(n.w[o]!==s||n.a[o]!==i.id+1)continue;let l=(o%512+.5)*.8-204.8,c=(Math.floor(o/512)+.5)*.8-204.8;r++,Sn.spark(l,ne(l,c)+.2,c,0,2+5*te(),0,1+1.6*te(),.09+.09*te(),e,1.1,-.4,.4)}}function Av(i,t){let e=[0,0,0],n=ki[i.id],s=t?ki[t.id]:As,r=Math.min(26,Math.ceil(i.len/5));for(let a=0;a<r;a++){if(ot.at(i,i.len*a/r,e),Nl(e[0],e[2],300)<=0)continue;let o=ne(e[0],e[2]);_r.burst(e[0],e[2],6,2,5+5*te(),5,2,.7);for(let l=0;l<9;l++){let c=te()*6.28,h=2+10*te();Sn.spark(e[0],o+1.5,e[2],Math.sin(c)*h,4+13*te(),Math.cos(c)*h,.8+1.5*te(),.09+.13*te(),l%3?n:s,1.2)}a%5===0&&Sn.flash(e[0],o+2,e[2],n,.9+.5*te(),7,4)}}var sf=()=>{for(let i of ot.w)i.S0=i.S;ot.step(ui,bn==="play"&&!J.end?uf():null),Fe.on||(ot.out.length=0)};function Th(i,t){if(Fe.on){let n=Fe.time(t);for(let s=0;ot.t+ui<=n&&s<1800;s++)sf();Os=Mn(n-ot.t,0,ui);return}Os+=i;let e=0;for(;Os>=ui&&e++<12;)Os-=ui,sf();e>=12&&(Os=0)}var je={pc:Gt("#pc"),rk:Gt("#rk"),time:Gt("#time"),list:Gt("#ranks"),rush:Gt("#rush"),dive:Gt("#dive"),rr:Gt("#rr"),dr:Gt("#dr"),warn:Gt("#warn"),arrow:Gt("#home2")},qi=Gt("#map"),Pt=qi.getContext("2d"),kl=document.createElement("canvas"),yf=kl.getContext("2d"),ma=171;kl.width=kl.height=ma;var rf=yf.createImageData(ma,ma),Rv=Zn.map(i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16))),Hl=-1,Sr=150,af=0,Fl=!1,Vi=(i,t)=>{i.textContent!==t&&(i.textContent=t)};function Mf(){let i=Math.min(devicePixelRatio,2.5);Sr=qi.clientWidth||150,qi.width=qi.height=Math.round(Sr*i),Hl=-1}function Cv(){let i=ot.land;if(Hl!==i.v){Hl=i.v;let o=rf.data;for(let l=0,c=0;l<ma;l++)for(let h=0;h<ma;h++,c+=4){let u=i.a[l*3*512+h*3+1];if(u===255)o[c+3]=0;else if(u){let d=Rv[u-1];o[c]=d[0]*.8,o[c+1]=d[1]*.8,o[c+2]=d[2]*.8,o[c+3]=u-1===ot.me?255:205}else o[c]=74,o[c+1]=54,o[c+2]=36,o[c+3]=150}yf.putImageData(rf,0,0)}let t=ot.w[ot.me],e=qi.width/Sr,n=(Sr/2-3)/192,s=J.mode===1?0:-J.yaw;Pt.setTransform(1,0,0,1,0,0),Pt.clearRect(0,0,qi.width,qi.height),Pt.setTransform(e,0,0,e,Sr/2*e,Sr/2*e),Pt.rotate(s),Pt.scale(n,n),Pt.imageSmoothingEnabled=!0,Pt.drawImage(kl,-204.8,-204.8,204.8*2,204.8*2),Pt.fillStyle="rgba(255,205,120,.75)";for(let o of ot.orbs)o.on&&o.k>1&&Pt.fillRect(o.x-1.6,o.z-1.6,3.2,3.2);let r=[0,0,0];Pt.lineCap=Pt.lineJoin="round";for(let o of ot.w)if(o.alive){if(o.out){Pt.beginPath();for(let l=Math.max(o.outS,o.S-1e3);l<o.S;l+=7)ot.at(o,o.S-l,r),Pt.lineTo(r[0],r[2]);Pt.lineTo(o.x,o.z),Pt.strokeStyle=fa(o.id)?"#fff":Zn[o.id],Pt.lineWidth=fa(o.id)?3.4:2.6,Pt.stroke()}Pt.beginPath();for(let l=0;l<=o.len;l+=7)ot.at(o,l,r),Pt.lineTo(r[0],r[2]);Pt.strokeStyle="rgba(20,12,6,.65)",Pt.lineWidth=8.5,Pt.stroke(),Pt.strokeStyle=Zn[o.id],Pt.lineWidth=5,Pt.stroke()}let a=ot.star;if(a?.on){let o=9+4*Math.sin(cs*6);Pt.fillStyle="#ffd98a",Pt.beginPath();for(let l=0;l<10;l++){let c=l*Math.PI/5-s,h=l%2?o*.45:o*1.35;Pt.lineTo(a.x+Math.sin(c)*h,a.z-Math.cos(c)*h)}Pt.fill(),Pt.strokeStyle="rgba(255,217,138,.8)",Pt.lineWidth=2,Pt.beginPath(),Pt.arc(a.x,a.z,14+cs*40%34,0,7),Pt.stroke()}for(let o of ot.w)o.alive&&!fa(o.id)&&(Pt.beginPath(),Pt.arc(o.x,o.z,7,0,7),Pt.fillStyle=Zn[o.id],Pt.fill(),Pt.lineWidth=2,Pt.strokeStyle="rgba(20,12,6,.8)",Pt.stroke());t?.alive&&(Pt.save(),Pt.translate(t.x,t.z),Pt.rotate(t.h),Pt.beginPath(),Pt.moveTo(0,-17),Pt.lineTo(11,11),Pt.lineTo(0,5),Pt.lineTo(-11,11),Pt.closePath(),Pt.fillStyle="#fff",Pt.fill(),Pt.lineWidth=3,Pt.strokeStyle=Zn[t.id],Pt.stroke(),Pt.restore())}var xh=[];function Iv(){let i=ot.order;for(;xh.length<i.length;){let t=document.createElement("li");t.innerHTML="<i></i><span></span><b></b>",je.list.append(t),xh.push(t)}xh.forEach((t,e)=>{let n=i[e];t.hidden=!n,n&&(t.className=(fa(n.id)?"me":"")+(n.alive?"":" out"),t.firstChild.style.background=Zn[n.id],Vi(t.children[1],Bn[n.id]),Vi(t.children[2],(ot.land.share(n.id)*100).toFixed(1)))})}var Ul=0;function Us(i){let t=ot.w[ot.me],e=ot.t,n=Math.max(0,Math.ceil(mr-Math.max(0,e))),s=ot.land.share(t.id)*100;Ul+=(s-Ul)*Math.min(1,i*7),Vi(je.pc,Ul.toFixed(1)),Vi(je.time,`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`),je.time.classList.toggle("hot",n<=15),je.rr.style.strokeDasharray=`${t.power*100} 100`,je.rush.classList.toggle("on",t.rush),je.rush.classList.toggle("low",t.power<.12);let r=t.dive>0?1-t.dive/pr:t.cool>0?1-t.cool/ch:1;if(je.dr.style.strokeDasharray=`${Mn(r,0,1)*100} 100`,je.dive.classList.toggle("low",t.cool>0||t.dive>0),(af-=i)<0){af=.12;let l=ot.order.indexOf(t)+1;Vi(je.rk,`${l}\uC704`),Iv()}if(e<0){let l=Math.ceil(-e);l!==ls&&l<4&&(ls=l,Gt("#cd").hidden=!1,Vi(Gt("#cd"),String(l)),ue.beep(!1))}else ls<99&&ls>0&&e<2&&(ls=0,Gt("#cd").hidden=!0,ue.beep(!0),J.shake=.7);if(e>1&&ls!==n&&!ot.done&&(ls=n,n===60?Kn("1\uBD84 \uB0A8\uC558\uC5B4\uC694!",1.8,!0):n===30?Kn("30\uCD08 \uB0A8\uC558\uC5B4\uC694!",1.8,!0):n<=10&&n>0&&(ue.tick(),Kn(String(n),.9,!0))),(Qd-=i)<0){Qd=.2;let l=!1;if(t.alive&&t.out&&!ot.done)for(let c of ot.w){if(c===t||!c.alive)continue;let h=ot.open(t,c.x,c.z,5);h&&h[2]<36&&Math.cos(Math.atan2(h[0]-c.x,-(h[1]-c.z))-c.h)>.45&&(l=!0)}l&&je.warn.hidden&&ue.warn(),je.warn.hidden=!l}(tf-=i)<0&&(tf=.25,Fs=t.alive&&t.out?ot.land.nearest(t.id,t.x,t.z,4):null);let a=je.arrow;if(Fs&&Fs[2]>26&&J.mode!==1&&!ot.done){cn.set(Fn.head[t.id].x,Fn.head[t.id].y,Fn.head[t.id].z).project(Me);let l=Math.atan2(Fs[0]-t.x,-(Fs[1]-t.z))-J.yaw,c=Math.min(Un,On)*.19,h=(cn.x*.5+.5)*Un+Math.sin(l)*c,u=(.5-cn.y*.5)*On-Math.cos(l)*c*.72;a.hidden=!1,a.style.transform=`translate(${h.toFixed(1)}px,${u.toFixed(1)}px)`,a.firstElementChild.style.transform=`rotate(${l.toFixed(3)}rad)`,Vi(a.lastElementChild,Math.round(Fs[2])+"m")}else a.hidden=!0;let o=e<0?Un<On?"\uD654\uBA74\uC744 \uB204\uB978 \uCC44 \uC88C\uC6B0\uB85C \uBC00\uBA74 \uBC29\uD5A5\uC774 \uBC14\uB00C\uC5B4\uC694":"\uC88C\uC6B0\uB85C \uBC00\uAC70\uB098 \uBC29\uD5A5\uD0A4\uB85C \uBC29\uD5A5\uC744 \uBC14\uAFD4\uC694":Wi===0?"\uB0B4 \uB545 \uBC16\uC73C\uB85C \uB098\uAC00 \uBCF4\uC138\uC694":Wi===1&&t.out?"\uD55C \uBC14\uD034 \uB3CC\uC544 \uB0B4 \uB545\uC73C\uB85C \uB3CC\uC544\uC624\uBA74 \uC548\uCABD\uC774 \uBAA8\uB450 \uB0B4 \uB545!":Wi===2&&e<60?"\uB0A8\uC774 \uB0A8\uAE34 \uBE5B\uC904\uC744 \uBA38\uB9AC\uB85C \uB04A\uC73C\uBA74 \uADF8 \uB545\uAE4C\uC9C0 \uB0B4 \uAC83\uC774 \uB3FC\uC694":"";o!==Us.k&&(Us.k=o,Us.t=0),Us.t=(Us.t??0)+i,vf(o&&Us.t<(Wi===2?5:9)&&!(Sf&&e>0)?o:""),(of-=i)<0&&(of=Fl?0:.03,Cv())}var Sf=!1,of=0;function bf(i){ue.start(),ot=new hi(i),Fe.on&&(ot.t=Fe.time()),Ef(),bn="play",document.body.className="play",Sf=!Ri&&!!fi.get("wm-ok"),br()}function Ef(){Qe.fresh(ot),Dl.names(Bn),Os=0,J.first=!0,J.end=J.shake=J.far=J.lift=0,ls=99,Wi=0,Ul=ot.me>=0?ot.land.share(ot.me)*100:0,Fs=null,Hl=-1,Gt("#dot").style.background=Zn[Math.max(0,ot.me)],Gt("#cd").hidden=!0,Gt("#end").hidden=!0,Gt("#feed").textContent="",Gt("#say").classList.remove("on"),Sh=0,je.warn.hidden=!0,je.arrow.hidden=!0,ga();for(let i of ot.w)Mr.mark(ot.land.w[ot.land.cell(i.x,i.z)],i.x,i.z,bt.time.value-3,0)}function wh(){Bn=Eh,bf({seed:Ri?window.SEED??5:te()*1e9|0,me:0,humans:1})}function Tr(){Bn=Eh,ot=new hi({seed:Ri?3:te()*1e9|0,me:-1,humans:0}),bn="lobby",document.body.className="lobby",Ef(),ot.t=0;for(let i=0;i<24/ui;i++){for(let t of ot.w)t.S0=t.S;ot.step(ui,null),ot.events.length=ot.out.length=0,i%7===0&&Qe.roll(ot,ui*7)}ue.quiet(),Ns.n=-1}function Pv(){let i=ot;J.end=.001,J.first=!0,je.warn.hidden=!0,je.arrow.hidden=!0,vf(""),ue.fin(),ue.quiet(),Kn("\uB05D!",1.6,!0),ga(),document.body.classList.add("over"),setTimeout(()=>{ot!==i||bn!=="play"||(Gt("#end").hidden=!1,Tf())},2300)}function Tf(){let i=ot.order,t=ot.w[ot.me],e=i.indexOf(t)+1;Gt("#et").textContent=e===1?"1\uC704! \uC0AC\uB9C9\uC758 \uC8FC\uC778\uC774\uC5D0\uC694":`${e}\uC704\uB85C \uB05D\uB0AC\uC5B4\uC694`,Gt("#list").replaceChildren(...i.map((o,l)=>{let c=document.createElement("li");o===t&&(c.className="me");let h=document.createElement("b"),u=document.createElement("i"),d=document.createElement("span"),f=document.createElement("small"),p=document.createElement("u");return h.textContent=l+1,u.style.background=Zn[o.id],d.textContent=Bn[o.id]+(o===t&&Fe.on?" (\uB098)":""),f.textContent=o.kills?`${o.kills}\uBC88 \uB04A\uC74C`:"",p.textContent=(ot.land.share(o.id)*100).toFixed(1)+"%",c.append(h,u,d,f,p),c}));let[n,s,r]=Fe.on?Fe.words():["\uAC8C\uC784 \uACE0\uB974\uAE30","\uD55C \uBC88 \uB354",!0],a=Gt("#again");Vi(Gt("#home"),n),Vi(a,s),a.disabled=!r}Gt("#go").onclick=wh;Gt("#again").onclick=()=>Fe.on?Fe.again():wh();Gt("#back").onclick=()=>Fe.on?Fe.back():Tr();Gt("#home").onclick=()=>Fe.on?Fe.home():Tr();Gt("#eye").onclick=()=>Vl(J.mode+1);Gt("#snd").onclick=()=>{ue.start(),Gt("#snd").textContent=ue.toggle()?"\uC18C\uB9AC \uB044\uAE30":"\uC18C\uB9AC \uCF1C\uAE30"};qi.onclick=()=>{Fl=!Fl,qi.classList.toggle("big",Fl),Mf()};Vl(Ri?0:+(fi.get("wm-view")??0));var Fe=Zd({game:()=>ot,say:(i,t=2)=>Kn(i,t,!0),color:i=>Zn[i],exit:Tr,enter(i){Bn=Fe.names,bf(i)}}),bh=0,da=0,Pl=0,lf=0;document.addEventListener("visibilitychange",()=>{document.hidden&&(ue.quiet(),ga())});setInterval(()=>{if(document.hidden&&Fe.on){Th(0);let i=ot.events.filter(t=>t.k==="over"||t.k==="die"||t.k==="take"&&t.n>0||t.k==="born"||t.k==="grab");ot.events=i,_f(),Fe.pump()}},250);var Ol=(i,t)=>{if(cs+=i,Th(i,t),_f(),bn==="play"){let e=ot.w[ot.me];J.end?!Gt("#end").hidden&&(lf-=i)<0&&(lf=.5,Tf()):(Us(i),e.alive&&ot.t>-3?ue.run(e.v,e.turn/1.6,J.far,ln(-1,-4,e.dy),Bs,e.out?Mn((e.S-e.outS)/260,0,1):0):ue.run(0,0,0,0,Bs,0))}else ot.t>104&&Tr()};function Ah(i){requestAnimationFrame(Ah);let t=(i-bh)/1e3;if(bh=i,t>.5||t<=0)return;let e=Math.min(t,.05);if(Ol(e,i),Er(e),Fe.pump(),da=t>.0225?da+1:Math.max(0,da-.6),Pl=t<.0125?Pl+1:0,da>40&&En>.7){En=Math.max(.7,En*.86),da=0;let n=En<.95?512:En<Ll*.8?768:1024;n<_h&&Mr.setFine(_h=n),Bl.steps(En<1.05?10:16),br()}else Pl>900&&En<Ll&&(En=Math.min(Ll,En*1.12),Pl=0,br())}function Lv(){let i=[];Qe.scene.traverse(t=>{let e=t.geometry;if(!e)return;let n=t.visible,s=t.frustumCulled,r=e.isInstancedBufferGeometry?e.instanceCount:-1;i.push(()=>{t.visible=n,t.frustumCulled=s,r>=0&&(e.instanceCount=r)}),t.visible=!0,t.frustumCulled=!1,r===0&&(e.instanceCount=1)}),Bl.draw(Qe.scene,Me,{sun:zs()}),i.forEach(t=>t()),Bl.first=!0}Tr();br();addEventListener("resize",br);Er(0);Lv();Er(0);Er(0);Gt("#load").classList.add("off");Sv&&(window.T={S:Qe,U:bt,MP:Fe,Game:hi,TIME:mr,hand:Wt,keys:Tn,view:J,look:Vl,sound:ue,get game(){return ot},get page(){return bn},get names(){return Bn},get fine(){return _h},get pr(){return En},set pr(i){En=i,br()},start:wh,lobby:Tr,input:uf,step:Th,flow:Ol,draw:Er,run(i,t=1/60){for(let e=0;e<i;e+=t)Ol(t),Qe.pose(ot,1,t),gf(t),xf(t),Qe.roll(ot,t,!0)},shot(i=1/60){Ol(i),Er(i)},frame:Ah});Ri||requestAnimationFrame(i=>{bh=i,requestAnimationFrame(Ah)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
