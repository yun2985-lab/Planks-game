var id=0,Dh=1,sd=2;var Ba=1,rd=2,jr=3,Zi=0,$n=1,on=2,xi=0,ta=1,Fh=2,Nh=3,Uh=4,ln=5;var fr=100,ad=101,od=102,ld=103,Pl=104,Yn=200,Fe=201,cd=202,hd=203,Ha=204,ei=205,ud=206,fd=207,dd=208,pd=209,md=210,gd=211,xd=212,vd=213,_d=214,nl=0,il=1,sl=2,Gr=3,rl=4,al=5,Wr=6,ol=7,zh=0,yd=1,Md=2,vi=0,kh=1,Oh=2,Bh=3,Hh=4,Vh=5,Gh=6,Wh=7;var qh=300,xs=301,Bs=302,Va=303,Ga=304,Wi=1e3,jn=1001,ll=1002,Xe=1003,Il=1004;var Xh=1005;var Ce=1006,bd=1007;var Zn=1008;var ci=1009,$h=1010,Yh=1011,ea=1012,Ll=1013,hi=1014,_i=1015,Rn=1016,Dl=1017,Fl=1018,dr=1020,Zh=35902,Jh=35899,Kh=1021,Qh=1022,tn=1023,qi=1026,Ji=1027,jh=1028,Nl=1029,Jn=1030,Ul=1031;var zl=1033,Wa=33776,qa=33777,Xa=33778,$a=33779,kl=35840,Ol=35841,Bl=35842,Hl=35843,Vl=36196,Gl=37492,Wl=37496,ql=37488,Xl=37489,Ya=37490,$l=37491,Yl=37808,Zl=37809,Jl=37810,Kl=37811,Ql=37812,jl=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,ac=37820,oc=37821,lc=36492,cc=36494,hc=36495,uc=36283,fc=36284,Za=36285,dc=36286;var Sa=2300,cl=2301,tl=2302,Th=2303,Ah=2400,Rh=2401,Ch=2402;var Sd=3200;var tu=0,wd=1,vs="",qn="srgb",lr="srgb-linear",wa="linear",Ae="srgb";var el=7680;var Ed=519,Td=512,Ad=513,Rd=514,eu=515,Cd=516,Pd=517,nu=518,iu=519,Id=35044,yi=35048;var Ja="300 es",gi=2e3,Ea=2001;function j0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var tm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tm.Float16Array=Float16Array);function em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){let i=Ta("canvas");return i.style.display="block",i}var If={},qr=null;function su(...i){let t="THREE."+i.shift();qr?qr("log",t,...i):console.log(t,...i)}function Dd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Dd(i);let t="THREE."+i.shift();if(qr)qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=Dd(i);let t="THREE."+i.shift();if(qr)qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gi(...i){let t=i.join(" ");t in If||(If[t]=!0,$t(...i))}function Fd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nd={[nl]:nl,[sl]:Wr,[rl]:rl,[Gr]:al,[il]:il,[Wr]:sl,[ol]:ol,[al]:Gr},Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ih=Math.PI/180,hl=180/Math.PI;function Ka(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function nm(i,t){return(i%t+t)%t}function sh(i,t,e){return(1-e)*i+e*t}function pc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ru(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function im(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function sm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(f!==x||o!==u||c!==p||h!==g){let d=o*u+c*p+h*g+f*x;d<0&&(u=-u,p=-p,g=-g,x=-x,d=-d);let m=1-l;if(d<.9995){let _=Math.acos(d),w=Math.sin(_);m=Math.sin(m*_)/w,l=Math.sin(l*_)/w,o=o*m+u*l,c=c*m+p*l,h=h*m+g*l,f=f*m+x*l}else{o=o*m+u*l,c=c*m+p*l,h=h*m+g*l,f=f*m+x*l;let _=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=_,c*=_,h*=_,f*=_}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=l*g+h*f+o*p-c*u,t[e+1]=o*g+h*u+c*f-l*p,t[e+2]=c*g+h*p+l*u-o*f,t[e+3]=h*g-l*f-o*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),f=l(r/2),u=o(n/2),p=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(h-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),f=2*(r*n-a*e);return this.x=e+o*c+a*f-l*h,this.y=n+o*h+l*c-r*f,this.z=s+o*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new Z,Lf=new Xn,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],x=s[0],d=s[3],m=s[6],_=s[1],w=s[4],b=s[7],E=s[2],S=s[5],v=s[8];return r[0]=a*x+l*_+o*E,r[3]=a*d+l*w+o*S,r[6]=a*m+l*b+o*v,r[1]=c*x+h*_+f*E,r[4]=c*d+h*w+f*S,r[7]=c*m+h*b+f*v,r[2]=u*x+p*_+g*E,r[5]=u*d+p*w+g*S,r[8]=u*m+p*b+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=h*a-l*c,u=l*o-h*r,p=c*r-a*o,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(l*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*o)*x,t[5]=(s*r-l*e)*x,t[6]=p*x,t[7]=(n*o-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ah=new Qt,Df=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:t,whitePoint:n,transfer:wa,toXYZ:Df,fromXYZ:Ff,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Df,fromXYZ:Ff,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),i}var pe=rm();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=Ta("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},am=0,Xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Ka(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(oh(s[a].image)):r.push(oh(s[a]))}else r=oh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var om=0,lh=new Z,An=class i extends Xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=Ce,a=Zn,l=tn,o=ci,c=i.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ka(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=qh;An.DEFAULT_ANISOTROPY=1;var ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],f=o[8],u=o[1],p=o[5],g=o[9],x=o[2],d=o[6],m=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(p+1)/2,E=(m+1)/2,S=(h+u)/4,v=(f+x)/4,M=(g+d)/4;return w>b&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=v/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((d-g)*(d-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends Xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends fl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Aa=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,c,h,f,u,p,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,f,u,p,g,x,d)}set(t,e,n,s,r,a,l,o,c,h,f,u,p,g,x,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Pr.setFromMatrixColumn(t,0).length(),r=1/Pr.setFromMatrixColumn(t,1).length(),a=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,g=l*h,x=l*f;e[0]=o*h,e[4]=-o*f,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-l*o,e[2]=x-u*c,e[6]=g+p*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,p=o*f,g=c*h,x=c*f;e[0]=u+x*l,e[4]=g*l-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=p*l-g,e[6]=x+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,p=o*f,g=c*h,x=c*f;e[0]=u-x*l,e[4]=-a*f,e[8]=g+p*l,e[1]=p+g*l,e[5]=a*h,e[9]=x-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,p=a*f,g=l*h,x=l*f;e[0]=o*h,e[4]=g*c-p,e[8]=u*c+x,e[1]=o*f,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,p=a*c,g=l*o,x=l*c;e[0]=o*h,e[4]=x-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*o,p=a*c,g=l*o,x=l*c;e[0]=o*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=l*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lm,t,cm)}lookAt(t,e,n){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ls.crossVectors(n,ri),Ls.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ls.crossVectors(n,ri)),Ls.normalize(),Co.crossVectors(ri,Ls),s[0]=Ls.x,s[4]=Co.x,s[8]=ri.x,s[1]=Ls.y,s[5]=Co.y,s[9]=ri.y,s[2]=Ls.z,s[6]=Co.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],x=n[6],d=n[10],m=n[14],_=n[3],w=n[7],b=n[11],E=n[15],S=s[0],v=s[4],M=s[8],L=s[12],A=s[1],T=s[5],C=s[9],I=s[13],N=s[2],z=s[6],G=s[10],V=s[14],J=s[3],W=s[7],D=s[11],F=s[15];return r[0]=a*S+l*A+o*N+c*J,r[4]=a*v+l*T+o*z+c*W,r[8]=a*M+l*C+o*G+c*D,r[12]=a*L+l*I+o*V+c*F,r[1]=h*S+f*A+u*N+p*J,r[5]=h*v+f*T+u*z+p*W,r[9]=h*M+f*C+u*G+p*D,r[13]=h*L+f*I+u*V+p*F,r[2]=g*S+x*A+d*N+m*J,r[6]=g*v+x*T+d*z+m*W,r[10]=g*M+x*C+d*G+m*D,r[14]=g*L+x*I+d*V+m*F,r[3]=_*S+w*A+b*N+E*J,r[7]=_*v+w*T+b*z+E*W,r[11]=_*M+w*C+b*G+E*D,r[15]=_*L+w*I+b*V+E*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],x=t[7],d=t[11],m=t[15],_=o*p-c*u,w=l*p-c*f,b=l*u-o*f,E=a*p-c*h,S=a*u-o*h,v=a*f-l*h;return e*(x*_-d*w+m*b)-n*(g*_-d*E+m*S)+s*(g*w-x*E+m*v)-r*(g*b-x*S+d*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],x=t[13],d=t[14],m=t[15],_=e*l-n*a,w=e*o-s*a,b=e*c-r*a,E=n*o-s*l,S=n*c-r*l,v=s*c-r*o,M=h*x-f*g,L=h*d-u*g,A=h*m-p*g,T=f*d-u*x,C=f*m-p*x,I=u*m-p*d,N=_*I-w*C+b*T+E*A-S*L+v*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return t[0]=(l*I-o*C+c*T)*z,t[1]=(s*C-n*I-r*T)*z,t[2]=(x*v-d*S+m*E)*z,t[3]=(u*S-f*v-p*E)*z,t[4]=(o*A-a*I-c*L)*z,t[5]=(e*I-s*A+r*L)*z,t[6]=(d*b-g*v-m*w)*z,t[7]=(h*v-u*b+p*w)*z,t[8]=(a*C-l*A+c*M)*z,t[9]=(n*A-e*C-r*M)*z,t[10]=(g*S-x*b+m*_)*z,t[11]=(f*b-h*S-p*_)*z,t[12]=(l*L-a*T-o*M)*z,t[13]=(e*T-n*L+s*M)*z,t[14]=(x*w-g*E-d*_)*z,t[15]=(h*E-f*w+u*_)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,f=l+l,u=r*c,p=r*h,g=r*f,x=a*h,d=a*f,m=l*f,_=o*c,w=o*h,b=o*f,E=n.x,S=n.y,v=n.z;return s[0]=(1-(x+m))*E,s[1]=(p+b)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(p-b)*S,s[5]=(1-(u+m))*S,s[6]=(d+_)*S,s[7]=0,s[8]=(g+w)*v,s[9]=(d-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Pr.set(s[0],s[1],s[2]).length(),l=Pr.set(s[4],s[5],s[6]).length(),o=Pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ai.copy(this);let c=1/a,h=1/l,f=1/o;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,e.setFromRotationMatrix(Ai),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=gi,o=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(o)g=r/(a-r),x=a*r/(a-r);else if(l===gi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Ea)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=gi,o=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(o)g=1/(a-r),x=a/(a-r);else if(l===gi)g=-2/(a-r),x=-(a+r)/(a-r);else if(l===Ea)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pr=new Z,Ai=new Me,lm=new Z(0,0,0),cm=new Z(1,1,1),Ls=new Z,Co=new Z,ri=new Z,Nf=new Me,Uf=new Xn,$i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hm=0,zf=new Z,Ir=new Xn,cs=new Me,Po=new Z,_a=new Z,um=new Z,fm=new Xn,kf=new Z(1,0,0),Of=new Z(0,1,0),Bf=new Z(0,0,1),Hf={type:"added"},dm={type:"removed"},Lr={type:"childadded",child:null},ch={type:"childremoved",child:null},hh=!0,uh=!0,Yi=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new $i,n=new Xn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Qt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=hh,this.matrixWorldAutoUpdate=uh,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(kf,t)}rotateY(t){return this.rotateOnAxis(Of,t)}rotateZ(t){return this.rotateOnAxis(Bf,t)}translateOnAxis(t,e){return zf.copy(t).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kf,t)}translateY(t){return this.translateOnAxis(Of,t)}translateZ(t){return this.translateOnAxis(Bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(_a,Po,this.up):cs.lookAt(Po,_a,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(cs),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hf),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dm),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hf),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,t,um),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh=t}};Yi.DEFAULT_UP=new Z(0,1,0);var or=class extends Yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},pm={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),m=this._getHandJoint(c,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new or;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},nr={h:0,s:0,l:0};function fh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=nm(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fh(a,r,t+1/3),this.g=fh(a,r,t),this.b=fh(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=qn){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qn){let n=Ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return pe.workingToColorSpace(Nn.copy(this),t),Math.round(ue(Nn.r*255,0,255))*65536+Math.round(ue(Nn.g*255,0,255))*256+Math.round(ue(Nn.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Nn.copy(this),e);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case n:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-n)/f+2;break;case r:o=(n-s)/f+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=qn){pe.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,n=Nn.g,s=Nn.b;return t!==qn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(nr),Ri.s===0&&(Ri.h=nr.h),nr.s===0&&(nr.h=Ri.h);let n=sh(Ri.h,nr.h,e),s=sh(Ri.s,nr.s,e),r=sh(Ri.l,nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new ge;ge.NAMES=Ud;var ti=class extends Yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new Z,hs=new Z,dh=new Z,us=new Z,Dr=new Z,Fr=new Z,Vf=new Z,ph=new Z,mh=new Z,gh=new Z,xh=new ae,vh=new ae,_h=new ae,Ra=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ci.subVectors(s,e),hs.subVectors(n,e),dh.subVectors(t,e);let a=Ci.dot(Ci),l=Ci.dot(hs),o=Ci.dot(dh),c=hs.dot(hs),h=hs.dot(dh),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*o-l*h)*u,g=(a*h-l*o)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,us)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,us.x),o.addScaledVector(a,us.y),o.addScaledVector(l,us.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return xh.setScalar(0),vh.setScalar(0),_h.setScalar(0),xh.fromBufferAttribute(t,e),vh.fromBufferAttribute(t,n),_h.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xh,r.x),a.addScaledVector(vh,r.y),a.addScaledVector(_h,r.z),a}static isFrontFacing(t,e,n,s){return Ci.subVectors(n,e),hs.subVectors(t,e),Ci.cross(hs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Ci.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Dr.subVectors(s,n),Fr.subVectors(r,n),ph.subVectors(t,n);let o=Dr.dot(ph),c=Fr.dot(ph);if(o<=0&&c<=0)return e.copy(n);mh.subVectors(t,s);let h=Dr.dot(mh),f=Fr.dot(mh);if(h>=0&&f<=h)return e.copy(s);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(Dr,a);gh.subVectors(t,r);let p=Dr.dot(gh),g=Fr.dot(gh);if(g>=0&&p<=g)return e.copy(r);let x=p*c-o*g;if(x<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(n).addScaledVector(Fr,l);let d=h*g-p*f;if(d<=0&&f-h>=0&&p-g>=0)return Vf.subVectors(r,s),l=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Vf,l);let m=1/(d+x+u);return a=x*m,l=u*m,e.copy(n).addScaledVector(Dr,a).addScaledVector(Fr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Us=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ya),Lo.subVectors(this.max,ya),Nr.subVectors(t.a,ya),Ur.subVectors(t.b,ya),zr.subVectors(t.c,ya),!yh(mm,Nr,Ur,zr,Lo)))return!1;Ds.subVectors(Ur,Nr),Fs.subVectors(zr,Ur),ir.subVectors(Nr,zr);let e=[0,-Ds.z,Ds.y,0,-Fs.z,Fs.y,0,-ir.z,ir.y,Ds.z,0,-Ds.x,Fs.z,0,-Fs.x,ir.z,0,-ir.x,-Ds.y,Ds.x,0,-Fs.y,Fs.x,0,-ir.y,ir.x,0];return yh(e,Nr,Ur,zr,Lo)?(Do.crossVectors(Ds,Fs),e=[Do.x,Do.y,Do.z],yh(e,Nr,Ur,zr,Lo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Pi=new Z,Io=new Us,Nr=new Z,Ur=new Z,zr=new Z,Ds=new Z,Fs=new Z,ir=new Z,ya=new Z,Lo=new Z,Do=new Z,sr=new Z,mm=[1,0,0,0,1,0,0,0,1];function yh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){sr.fromArray(i,r);let l=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),o=t.dot(sr),c=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var rn=new Z,Fo=new Gt,gm=0,Oe=class extends Xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Id,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?ru(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):im(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sm(t,this.array)}};var Ca=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pa=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Je=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},xm=new Us,Ma=new Z,Mh=new Z,Zr=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let e=Ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ma,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(Mh)),this.expandByPoint(Ma.copy(t.center).sub(Mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vm=0,mi=new Me,bh=new Yi,kr=new Z,ai=new Us,ba=new Us,Hi=new Z,No=new Z,Uo=new Z,Ke=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(j0(t)?Pa:Ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return bh.lookAt(t),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(No.addVectors(this.boundingBox.min,ai.min),Uo.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(No),this.boundingBox.expandByPoint(Uo)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];ba.setFromBufferAttribute(l),this.morphTargetsRelative?(No.addVectors(ai.min,ba.min),Uo.addVectors(ai.max,ba.max),ai.expandByPoint(No),ai.expandByPoint(Uo)):(ai.expandByPoint(ba.min),ai.expandByPoint(ba.max))}ai.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Hi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Hi.fromBufferAttribute(l,c),o&&(kr.fromBufferAttribute(t,c),Hi.add(kr)),s=Math.max(s,n.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new Z,o[L]=new Z;let h=new Z,f=new Z,u=new Z,p=new Gt,g=new Gt,x=new Gt,d=new Z,m=new Z;function _(L,A,T){c[L]=c[A]=c[T]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,T),p.fromBufferAttribute(r,L),g.fromBufferAttribute(r,A),x.fromBufferAttribute(r,T),f.sub(h),u.sub(h),g.sub(p),x.sub(p);let C=1/(g.x*x.y-x.x*g.y);isFinite(C)&&(d.copy(f).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(C),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(C),l[L].add(d),l[A].add(d),l[T].add(d),o[L].add(m),o[A].add(m),o[T].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,A=w.length;L<A;++L){let T=w[L],C=T.start,I=T.count;for(let N=C,z=Math.min(t.count,C+I);N<z;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new Z,E=new Z,S=new Z,v=new Z;function M(L){S.fromBufferAttribute(s,L),v.copy(S);let A=l[L];b.copy(A),b.sub(S.multiplyScalar(S.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),E.crossVectors(v,A);let C=E.dot(o[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,C)}for(let L=0,A=n.count;L<A;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new Z,r=new Z,a=new Z,l=new Z,o=new Z,c=new Z,h=new Z,f=new Z;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,g),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),l.add(h),o.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Hi.fromBufferAttribute(t,e),Hi.normalize(),t.setXYZ(e,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),p=0,g=0;for(let x=0,d=o.length;x<d;x++){l.isInterleavedBufferAttribute?p=o[x]*l.data.stride+l.offset:p=o[x]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new Oe(u,h,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);o.push(p)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sh=new Z,_m=new Z,ym=new Qt,Ii=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sh.subVectors(n,e).cross(_m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ym.getNormalMatrix(t),s=this.coplanarPoint(Sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mm=0,cr=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Ka(),this.name="",this.type="Material",this.blending=ta,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=ei,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=el,this.stencilZFail=el,this.stencilZPass=el,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ds=new Z,wh=new Z,zo=new Z,ko=new Z,Ia=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wh.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),ko.copy(this.origin).sub(wh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zo),l=ko.dot(this.direction),o=-ko.dot(zo),c=ko.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*o-l,u=a*l-o,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,p=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u<=-g?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-o),r),p=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wh).addScaledVector(zo,u),p}intersectSphere(t,e){if(t.radius<0)return null;ds.subVectors(t.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,g=e.x-a.x,x=e.y-a.y,d=e.z-a.z,m=n.x-a.x,_=n.y-a.y,w=n.z-a.z,b=Math.abs(o),E=Math.abs(c),S=Math.abs(h),v,M,L,A,T,C,I,N,z,G,V,J;if(b>=E&&b>=S?(L=o,C=f,z=g,J=m,o>=0?(v=c,M=h,A=u,T=p,I=x,N=d,G=_,V=w):(v=h,M=c,A=p,T=u,I=d,N=x,G=w,V=_)):E>=S?(L=c,C=u,z=x,J=_,c>=0?(v=h,M=o,A=p,T=f,I=d,N=g,G=w,V=m):(v=o,M=h,A=f,T=p,I=g,N=d,G=m,V=w)):(L=h,C=p,z=d,J=w,h>=0?(v=o,M=c,A=f,T=u,I=g,N=x,G=m,V=_):(v=c,M=o,A=u,T=f,I=x,N=g,G=_,V=m)),L===0)return null;let W=v/L,D=M/L,F=1/L,B=A-W*C,nt=T-D*C,y=I-W*z,k=N-D*z,tt=G-W*J,it=V-D*J,X=tt*k-it*y,j=B*it-nt*tt,mt=y*nt-k*B;if(s){if(X<0||j<0||mt<0)return null}else if((X<0||j<0||mt<0)&&(X>0||j>0||mt>0))return null;let ct=X+j+mt;if(ct===0)return null;let Et=F*(X*C+j*z+mt*J);return(ct>0?Et<0:Et>0)?null:this.at(Et/ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pl=class extends cr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gf=new Me,rr=new Ia,Oo=new Zr,Wf=new Z,Bo=new Z,Ho=new Z,Vo=new Z,qf=new Z,Xf=new Z,$f=new Z,Go=new Gt,Wo=new Gt,qo=new Gt,Eh=new ae,Xo=new ae,Yf=new Z,$o=new Z,ie=class extends Yi{constructor(t=new Ke,e=new pl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Xo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(Eh.fromBufferAttribute(a[c],e),l?Xo.addScaledVector(Eh,f):Xo.addScaledVector(Eh.sub(n),f))}n.add(Xo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(Oo.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Oo,Wf)===null||rr.origin.distanceToSquared(Wf)>(t.far-t.near)**2))&&(Gf.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Gf),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let d=u[g],m=a[d.materialIndex],_=Math.max(d.start,p.start),w=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let b=_,E=w;b<E;b+=3){let S=l.getX(b),v=l.getX(b+1),M=l.getX(b+2);s=Yo(this,m,t,n,c,h,f,S,v,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let _=l.getX(d),w=l.getX(d+1),b=l.getX(d+2);s=Yo(this,a,t,n,c,h,f,_,w,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let d=u[g],m=a[d.materialIndex],_=Math.max(d.start,p.start),w=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let b=_,E=w;b<E;b+=3){let S=b,v=b+1,M=b+2;s=Yo(this,m,t,n,c,h,f,S,v,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let _=d,w=d+1,b=d+2;s=Yo(this,a,t,n,c,h,f,_,w,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function bm(i,t,e,n,s,r,a,l){let o;if(t.side===$n?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===Zi,l),o===null)return null;$o.copy(l),$o.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($o);return c<e.near||c>e.far?null:{distance:c,point:$o.clone(),object:i}}function Yo(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Bo),i.getVertexAttribute("position",o,Ho),i.getVertexAttribute("position",c,Vo);let h=bm(i,t,e,n,Bo,Ho,Vo,Yf);if(h){let f=new Z;Ra.getBarycoord(Yf,Bo,Ho,Vo,f),s&&(i.getVertexAttribute("uv",l,Go),i.getVertexAttribute("uv",o,Wo),i.getVertexAttribute("uv",c,qo),h.uv=new Gt().addScaledVector(Go,f.x).addScaledVector(Wo,f.y).addScaledVector(qo,f.z)),r&&(i.getVertexAttribute("uv1",l,Go),i.getVertexAttribute("uv1",o,Wo),i.getVertexAttribute("uv1",c,qo),h.uv1=new Gt().addScaledVector(Go,f.x).addScaledVector(Wo,f.y).addScaledVector(qo,f.z)),a&&(i.getVertexAttribute("normal",l,qf),i.getVertexAttribute("normal",o,Xf),i.getVertexAttribute("normal",c,$f),h.normal=new Z().addScaledVector(qf,f.x).addScaledVector(Xf,f.y).addScaledVector($f,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new Z,materialIndex:0};Ra.getNormal(Bo,Ho,Vo,u.normal),h.face=u,h.barycoord=f}return h}var oi=class extends An{constructor(t=null,e=1,n=1,s,r,a,l,o,c=Xe,h=Xe,f,u){super(null,a,l,o,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ar=new Zr,Sm=new Gt(.5,.5),Zo=new Z,hr=class{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],x=r[9],d=r[10],m=r[11],_=r[12],w=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,p-h,m-g,E-_).normalize(),s[1].setComponents(c+a,p+h,m+g,E+_).normalize(),s[2].setComponents(c+l,p+f,m+x,E+w).normalize(),s[3].setComponents(c-l,p-f,m-x,E-w).normalize(),n)s[4].setComponents(o,u,d,b).normalize(),s[5].setComponents(c-o,p-u,m-d,E-b).normalize();else if(s[4].setComponents(c-o,p-u,m-d,E-b).normalize(),e===gi)s[5].setComponents(c+o,p+u,m+d,E+b).normalize();else if(e===Ea)s[5].setComponents(o,u,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=Sm.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zf=new Me,ml=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hr),n[s].setFromProjectionMatrix(Zf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var La=class extends An{constructor(t=[],e=xs,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Da=class extends An{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends An{constructor(t,e,n=hi,s,r,a,l=Xe,o=Xe,c,h=qi,f=1){if(h!==qi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fa=class extends Li{constructor(t,e=hi,n=xs,s,r,a=Xe,l=Xe,o,c=qi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Na=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Jr=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function g(x,d,m,_,w,b,E,S,v,M,L){let A=b/v,T=E/M,C=b/2,I=E/2,N=S/2,z=v+1,G=M+1,V=0,J=0,W=new Z;for(let D=0;D<G;D++){let F=D*T-I;for(let B=0;B<z;B++){let nt=B*A-C;W[x]=nt*_,W[d]=F*w,W[m]=N,c.push(W.x,W.y,W.z),W[x]=0,W[d]=0,W[m]=S>0?1:-1,h.push(W.x,W.y,W.z),f.push(B/v),f.push(1-D/M),V+=1}}for(let D=0;D<M;D++)for(let F=0;F<v;F++){let B=u+F+z*D,nt=u+F+z*(D+1),y=u+(F+1)+z*(D+1),k=u+(F+1)+z*D;o.push(B,nt,k),o.push(nt,y,k),J+=6}l.addGroup(p,J,L),p+=J,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ua=class i extends Ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,x=[],d=n/2,m=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Je(f,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(p,2));function _(){let b=new Z,E=new Z,S=0,v=(e-t)/n;for(let M=0;M<=r;M++){let L=[],A=M/r,T=A*(e-t)+t;for(let C=0;C<=s;C++){let I=C/s,N=I*o+l,z=Math.sin(N),G=Math.cos(N);E.x=T*z,E.y=-A*n+d,E.z=T*G,f.push(E.x,E.y,E.z),b.set(z,v,G).normalize(),u.push(b.x,b.y,b.z),p.push(I,1-A),L.push(g++)}x.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let A=x[L][M],T=x[L+1][M],C=x[L+1][M+1],I=x[L][M+1];(t>0||L!==0)&&(h.push(A,T,I),S+=3),(e>0||L!==r-1)&&(h.push(T,C,I),S+=3)}c.addGroup(m,S,0),m+=S}function w(b){let E=g,S=new Gt,v=new Z,M=0,L=b===!0?t:e,A=b===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,d*A,0),u.push(0,A,0),p.push(.5,.5),g++;let T=g;for(let C=0;C<=s;C++){let N=C/s*o+l,z=Math.cos(N),G=Math.sin(N);v.x=L*G,v.y=d*A,v.z=L*z,f.push(v.x,v.y,v.z),u.push(0,A,0),S.x=z*.5+.5,S.y=G*.5*A+.5,p.push(S.x,S.y),g++}for(let C=0;C<s;C++){let I=E+C,N=T+C;b===!0?h.push(N,N+1,I):h.push(N+1,N,I),M+=3}c.addGroup(m,M,b===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var We=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,f=t/l,u=e/o,p=[],g=[],x=[],d=[];for(let m=0;m<h;m++){let _=m*u-a;for(let w=0;w<c;w++){let b=w*f-r;g.push(b,-_,0),x.push(0,0,1),d.push(w/l),d.push(1-m/o)}}for(let m=0;m<o;m++)for(let _=0;_<l;_++){let w=_+c*m,b=_+c*(m+1),E=_+1+c*(m+1),S=_+1+c*m;p.push(w,b,S),p.push(b,E,S)}this.setIndex(p),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var za=class i extends Ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],f=new Z,u=new Z,p=[],g=[],x=[],d=[];for(let m=0;m<=n;m++){let _=[],w=m/n,b=a+w*l,E=t*Math.cos(b),S=Math.sqrt(t*t-E*E),v=0;m===0&&a===0?v=.5/e:m===n&&o===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let L=M/e,A=s+L*r;f.x=-S*Math.cos(A),f.y=E,f.z=S*Math.sin(A),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),d.push(L+v,1-w),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let w=h[m][_+1],b=h[m][_],E=h[m+1][_],S=h[m+1][_+1];(m!==0||a>0)&&p.push(w,b,S),(m!==n-1||o<Math.PI)&&p.push(b,E,S)}this.setIndex(p),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function pr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Jf(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Jf(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function zn(i){let t={};for(let e=0;e<i.length;e++){let n=pr(i[e]);for(let s in n)t[s]=n[s]}return t}function Jf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var zd={clone:pr,merge:zn},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends cr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kr=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gl=class extends cr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xl=class extends cr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vl=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,l=2*e-n;break;case Ch:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Rh:a=t,o=2*n-e;break;case Ch:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,d=x*g,m=-u*d+2*u*x-u*g,_=(1+u)*d+(-1.5-2*u)*x+(-.5+u)*g+1,w=(-1-p)*d+(1.5+p)*x+.5*g,b=p*d-p*x;for(let E=0;E!==l;++E)r[E]=m*a[h+E]+_*a[c+E]+w*a[o+E]+b*a[f+E];return r}},_l=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},yl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ml=class extends zs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),x=1-g;for(let d=0;d!==l;++d)r[d]=a[c+d]*x+a[o+d]*g;return r}let u=l*2,p=t-1;for(let g=0;g!==l;++g){let x=a[c+g],d=a[o+g],m=p*u+g*2,_=f[m],w=f[m+1],b=t*u+g*2,E=h[b],S=h[b+1],v=Rm(n,e,_,E,s);r[g]=kd(v,x,w,S,d)}return r}};function kd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Am(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=kd(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Am(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Jo(t.settings)&&(n.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ml(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case cl:e=this.InterpolantFactoryMethodLinear;break;case tl:e=this.InterpolantFactoryMethodSmooth;break;case Th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Jo(this.settings)&&(Kf(this.settings.inTangents,t),Kf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Jo(this.settings)&&(Qf(this.settings.inTangents,t),Qf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Wt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Wt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&em(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tl,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let f=l*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[p+g]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=cl;var ks=class extends li{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Sa;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};bl.prototype.ValueTypeName="color";var Sl=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="number";var wl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Xn.slerpFlat(r,0,a,c-l,a,c,o);return r}},ka=class extends li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends li{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Sa;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};El.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Od=new Tl,Al=class{constructor(t){this.manager=t!==void 0?t:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=new Z,Qo=new Xn,Vi=new Z,gs=class extends Yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ko,Qo,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ko,Qo,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ns=new Z,jf=new Gt,td=new Gt,Un=class extends gs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ih*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z)}getViewSize(t,e){return this.getViewBounds(t,jf,td),e.subVectors(td,jf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ih*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rl=class extends gs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Sn=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Br=-90,Hr=1,Qr=class extends Yi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Br,Hr,t,e);s.layers=this.layers,this.add(s);let r=new Un(Br,Hr,t,e);r.layers=this.layers,this.add(r);let a=new Un(Br,Hr,t,e);a.layers=this.layers,this.add(a);let l=new Un(Br,Hr,t,e);l.layers=this.layers,this.add(l);let o=new Un(Br,Hr,t,e);o.layers=this.layers,this.add(o);let c=new Un(Br,Hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Cl=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ou="\\[\\]\\.:\\/",Cm=new RegExp("["+ou+"]","g"),lu="[^"+ou+"]",Pm="[^"+ou.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",lu),Lm=/(WCOD+)?/.source.replace("WCOD",Pm),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),Fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),Nm=new RegExp("^"+Im+Lm+Dm+Fm+"$"),Um=["material","materials","bones","map"],jo=["__proto__","constructor","prototype"],Ph=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(t){let e=Nm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(jo.includes(n)||jo.includes(e.objectIndex)||jo.includes(s)||jo.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Ph;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ny=new Float32Array(1);var ed=new Me,Oa=class{constructor(t,e,n=0,s=1/0){this.ray=new Ia(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ed.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(t,e=!0,n=[]){return Ih(t,this,n,e),n.sort(nd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ih(t[s],this,n,e);return n.sort(nd),n}};function nd(i,t){return i.distance-t.distance}function Ih(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Ih(r[a],t,e,!0)}}var Lh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ps=zm();function zm(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function km(i){Math.abs(i)>65504&&$t("DataUtils.toHalfFloat(): Value out of range."),i=ue(i,-65504,65504),ps.floatView[0]=i;let t=ps.uint32View[0],e=t>>23&511;return ps.baseTable[e]+((t&8388607)>>ps.shiftTable[e])}function Om(i){let t=i>>10;return ps.uint32View[0]=ps.mantissaTable[ps.offsetTable[t]+(i&1023)]+ps.exponentTable[t],ps.floatView[0]}var ur=class{static toHalfFloat(t){return km(t)}static fromHalfFloat(t){return Om(t)}};function cu(i,t,e,n){let s=Bm(n);switch(e){case Kh:return i*t;case jh:return i*t/s.components*s.byteLength;case Nl:return i*t/s.components*s.byteLength;case Jn:return i*t*2/s.components*s.byteLength;case Ul:return i*t*2/s.components*s.byteLength;case Qh:return i*t*3/s.components*s.byteLength;case tn:return i*t*4/s.components*s.byteLength;case zl:return i*t*4/s.components*s.byteLength;case Wa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:case Hl:return Math.max(i,16)*Math.max(t,8)/4;case kl:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case Vl:case Gl:case ql:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wl:case Ya:case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lc:case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Za:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bm(i){switch(i){case ci:case $h:return{byteLength:1,components:1};case ea:case Yh:case Rn:return{byteLength:2,components:1};case Dl:case Fl:return{byteLength:2,components:4};case hi:case Ll:case _i:return{byteLength:4,components:1};case Zh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function op(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vm(i){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),o.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let x=u[p],d=u[g];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++p,u[p]=d)}u.length=p+1;for(let g=0,x=u.length;g<x;g++){let d=u[g];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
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
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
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
#endif`,Qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ng=`#ifdef USE_IRIDESCENCE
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
#endif`,ig=`#ifdef USE_BUMPMAP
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fg=`#define PI 3.141592653589793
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
} // validated`,dg=`vec3 transformedNormal = objectNormal;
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
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg=`#ifdef USE_GRADIENTMAP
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
}`,Pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fg=`#ifdef USE_ANISOTROPY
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
#endif`,Ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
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
#endif`,Bg=`uniform sampler2D dfgLUT;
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
}`,Hg=`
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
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
#endif`,rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ux=`#ifdef USE_NORMALMAP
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
#endif`,fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ix=`#ifdef USE_SKINNING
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
#endif`,Lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform float backgroundBlurriness;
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`#include <common>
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
}`,Zx=`#if DEPTH_PACKING == 3200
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
}`,Jx=`#define DISTANCE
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
}`,Kx=`#define DISTANCE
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`uniform float scale;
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
}`,e1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define LAMBERT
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
}`,a1=`#define MATCAP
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
}`,o1=`#define MATCAP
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
}`,l1=`#define NORMAL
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
}`,c1=`#define NORMAL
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
}`,h1=`#define PHONG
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
}`,u1=`#define PHONG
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
}`,f1=`#define STANDARD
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
}`,d1=`#define STANDARD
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
}`,p1=`#define TOON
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
}`,m1=`#define TOON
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
}`,g1=`uniform float size;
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
}`,x1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,_1=`uniform vec3 color;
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
}`,y1=`uniform float rotation;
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
}`,M1=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Gm,alphahash_pars_fragment:Wm,alphamap_fragment:qm,alphamap_pars_fragment:Xm,alphatest_fragment:$m,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:Jm,batching_pars_vertex:Km,batching_vertex:Qm,begin_vertex:jm,beginnormal_vertex:tg,bsdfs:eg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:sg,clipping_planes_pars_fragment:rg,clipping_planes_pars_vertex:ag,clipping_planes_vertex:og,color_fragment:lg,color_pars_fragment:cg,color_pars_vertex:hg,color_vertex:ug,common:fg,defaultnormal_vertex:dg,displacementmap_pars_vertex:pg,displacementmap_vertex:mg,emissivemap_fragment:gg,emissivemap_pars_fragment:xg,colorspace_fragment:vg,colorspace_pars_fragment:_g,envmap_fragment:yg,envmap_common_pars_fragment:Mg,envmap_pars_fragment:bg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Fg,envmap_vertex:wg,fog_vertex:Eg,fog_pars_vertex:Tg,fog_fragment:Ag,fog_pars_fragment:Rg,gradientmap_pars_fragment:Cg,lightmap_pars_fragment:Pg,lights_lambert_fragment:Ig,lights_lambert_pars_fragment:Lg,lights_pars_begin:Dg,lights_toon_fragment:Ng,lights_toon_pars_fragment:Ug,lights_phong_fragment:zg,lights_phong_pars_fragment:kg,lights_physical_fragment:Og,lights_physical_pars_fragment:Bg,lights_fragment_begin:Hg,lights_fragment_maps:Vg,lights_fragment_end:Gg,lightprobes_pars_fragment:Wg,logdepthbuf_fragment:qg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Yg,map_fragment:Zg,map_pars_fragment:Jg,map_particle_fragment:Kg,map_particle_pars_fragment:Qg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:tx,morphinstance_vertex:ex,morphcolor_vertex:nx,morphnormal_vertex:ix,morphtarget_pars_vertex:sx,morphtarget_vertex:rx,normal_fragment_begin:ax,normal_fragment_maps:ox,normal_pars_fragment:lx,normal_pars_vertex:cx,normal_vertex:hx,normalmap_pars_fragment:ux,clearcoat_normal_fragment_begin:fx,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:px,iridescence_pars_fragment:mx,opaque_fragment:gx,packing:xx,premultiplied_alpha_fragment:vx,project_vertex:_x,dithering_fragment:yx,dithering_pars_fragment:Mx,roughnessmap_fragment:bx,roughnessmap_pars_fragment:Sx,shadowmap_pars_fragment:wx,shadowmap_pars_vertex:Ex,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ax,skinbase_vertex:Rx,skinning_pars_vertex:Cx,skinning_vertex:Px,skinnormal_vertex:Ix,specularmap_fragment:Lx,specularmap_pars_fragment:Dx,tonemapping_fragment:Fx,tonemapping_pars_fragment:Nx,transmission_fragment:Ux,transmission_pars_fragment:zx,uv_pars_fragment:kx,uv_pars_vertex:Ox,uv_vertex:Bx,worldpos_vertex:Hx,background_vert:Vx,background_frag:Gx,backgroundCube_vert:Wx,backgroundCube_frag:qx,cube_vert:Xx,cube_frag:$x,depth_vert:Yx,depth_frag:Zx,distance_vert:Jx,distance_frag:Kx,equirect_vert:Qx,equirect_frag:jx,linedashed_vert:t1,linedashed_frag:e1,meshbasic_vert:n1,meshbasic_frag:i1,meshlambert_vert:s1,meshlambert_frag:r1,meshmatcap_vert:a1,meshmatcap_frag:o1,meshnormal_vert:l1,meshnormal_frag:c1,meshphong_vert:h1,meshphong_frag:u1,meshphysical_vert:f1,meshphysical_frag:d1,meshtoon_vert:p1,meshtoon_frag:m1,points_vert:g1,points_frag:x1,shadow_vert:v1,shadow_frag:_1,sprite_vert:y1,sprite_frag:M1},to=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new La(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jr(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:xi});r.uniforms.tEquirect.value=e;let a=new ie(s,r),l=e.minFilter;return e.minFilter===Zn&&(e.minFilter=Ce),new Qr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new ie(new Jr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xs||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vc(i,t,e){return new to(i,{minFilter:Zn,generateMipmaps:t,type:Rn,colorSpace:lr,depthBuffer:e})}function ia(i,t,e){return new xe({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:$n,blending:xi,depthTest:!1,depthWrite:!1})}function Bd(i){return ia(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hd(i){return ia(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var b1=256,Vd=256,S1=512,fu=class{constructor(t){this._cubeMapGenerator=new xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pc(6/r),16),b1),l=Math.min(2*a,Vd),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vc(a,!1,!1),n.texture.minFilter=Ce);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=w1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xs||t.mapping===Bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pc(s),Vd),S1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function w1(){return ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Qi={basic:{uniforms:zn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:zn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:zn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:zn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:zn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ge(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:zn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:zn([Pt.points,Pt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:zn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:zn([Pt.common,Pt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:zn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:zn([Pt.sprite,Pt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:zn([Pt.common,Pt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:zn([Pt.lights,Pt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Qi.physical={uniforms:zn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var mc={r:0,b:0,g:0},E1=new Me,lp=new Qt;lp.set(-1,0,0,0,1,0,0,0,1);function T1(i,t,e,n,s,r){let a=new ge(0),l=s===!0?0:1,o,c,h=null,f=0,u=null,p=new WeakMap,g=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let v=S.mapping;(v===xs||v===Bs||v===Va||v===Ga)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(E):S=t.get(S)}return S}function d(E){let S=E.background,v=p.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(E,v));let M=E.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==M){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new fu(i)),v.renderTarget=g.fromTexture(S,M,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function m(E){let S=!1,v=x(E);v===null?w(a,l):v&&v.isColor&&(w(v,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,S){let v=x(S);v&&v.isCubeTexture?(c===void 0&&(c=new ie(new Jr(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:pr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lp),c.material.toneMapped=pe.getTransfer(v.colorSpace)!==Ae,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new ie(new We(2,2),new xe({name:"BackgroundMaterial",uniforms:pr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=pe.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function w(E,S){E.getRGB(mc,au(i)),e.buffers.color.setClear(mc.r,mc.g,mc.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,w(a,l)},render:m,addToRenderList:_,dispose:b}}function A1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(T,C,I,N,z){let G=!1,V=f(T,N,I,C);r!==V&&(r=V,c(r.object)),G=p(T,N,I,z),G&&g(T,N,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(T,C,I,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function o(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function f(T,C,I,N){let z=N.wireframe===!0,G=n[C.id];G===void 0&&(G={},n[C.id]=G);let V=T.isInstancedMesh===!0?T.id:0,J=G[V];J===void 0&&(J={},G[V]=J);let W=J[I.id];W===void 0&&(W={},J[I.id]=W);let D=W[z];return D===void 0&&(D=u(o()),W[z]=D),D}function u(T){let C=[],I=[],N=[];for(let z=0;z<e;z++)C[z]=0,I[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:N,object:T,attributes:{},index:null}}function p(T,C,I,N){let z=r.attributes,G=C.attributes,V=0,J=I.getAttributes();for(let W in J)if(J[W].location>=0){let F=z[W],B=G[W];if(B===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(B=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(B=T.instanceColor)),F===void 0||F.attribute!==B||B&&F.data!==B.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function g(T,C,I,N){let z={},G=C.attributes,V=0,J=I.getAttributes();for(let W in J)if(J[W].location>=0){let F=G[W];F===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(F=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(F=T.instanceColor));let B={};B.attribute=F,F&&F.data&&(B.data=F.data),z[W]=B,V++}r.attributes=z,r.attributesNum=V,r.index=N}function x(){let T=r.newAttributes;for(let C=0,I=T.length;C<I;C++)T[C]=0}function d(T){m(T,0)}function m(T,C){let I=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;I[T]=1,N[T]===0&&(i.enableVertexAttribArray(T),N[T]=1),z[T]!==C&&(i.vertexAttribDivisor(T,C),z[T]=C)}function _(){let T=r.newAttributes,C=r.enabledAttributes;for(let I=0,N=C.length;I<N;I++)C[I]!==T[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function w(T,C,I,N,z,G,V){V===!0?i.vertexAttribIPointer(T,C,I,z,G):i.vertexAttribPointer(T,C,I,N,z,G)}function b(T,C,I,N){x();let z=N.attributes,G=I.getAttributes(),V=C.defaultAttributeValues;for(let J in G){let W=G[J];if(W.location>=0){let D=z[J];if(D===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(D=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(D=T.instanceColor)),D!==void 0){let F=D.normalized,B=D.itemSize,nt=t.get(D);if(nt===void 0)continue;let y=nt.buffer,k=nt.type,tt=nt.bytesPerElement,it=k===i.INT||k===i.UNSIGNED_INT||D.gpuType===Ll;if(D.isInterleavedBufferAttribute){let X=D.data,j=X.isInterleavedBuffer===!0?X.stride:X.itemSize,mt=D.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)m(W.location+ct,X.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ct=0;ct<W.locationSize;ct++)d(W.location+ct);i.bindBuffer(i.ARRAY_BUFFER,y);for(let ct=0;ct<W.locationSize;ct++)w(W.location+ct,B/W.locationSize,k,F,j*tt,(mt+B/W.locationSize*ct)*tt,it)}else{if(D.isInstancedBufferAttribute){for(let X=0;X<W.locationSize;X++)m(W.location+X,D.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let X=0;X<W.locationSize;X++)d(W.location+X);i.bindBuffer(i.ARRAY_BUFFER,y);for(let X=0;X<W.locationSize;X++)w(W.location+X,B/W.locationSize,k,F,B*tt,B/W.locationSize*X*tt,it)}}else if(V!==void 0){let F=V[J];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(W.location,F);break;case 3:i.vertexAttrib3fv(W.location,F);break;case 4:i.vertexAttrib4fv(W.location,F);break;default:i.vertexAttrib1fv(W.location,F)}}}}_()}function E(){L();for(let T in n){let C=n[T];for(let I in C){let N=C[I];for(let z in N){let G=N[z];for(let V in G)h(G[V].object),delete G[V];delete N[z]}}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let C=n[T.id];for(let I in C){let N=C[I];for(let z in N){let G=N[z];for(let V in G)h(G[V].object),delete G[V];delete N[z]}}delete n[T.id]}function v(T){for(let C in n){let I=n[C];for(let N in I){let z=I[N];if(z[T.id]===void 0)continue;let G=z[T.id];for(let V in G)h(G[V].object),delete G[V];delete z[T.id]}}}function M(T){for(let C in n){let I=n[C],N=T.isInstancedMesh===!0?T.id:0,z=I[N];if(z!==void 0){for(let G in z){let V=z[G];for(let J in V)h(V[J].object),delete V[J];delete z[G]}delete I[N],Object.keys(I).length===0&&delete n[C]}}}function L(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function R1(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function C1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==tn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let M=v===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ci&&v!==_i&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:E,samples:S}}function P1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ii,l=new Qt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let _=r?0:n,w=_*4,b=m.clippingState||null;o.value=b,b=h(g,u,w,p);for(let E=0;E!==w;++E)b[E]=e[E];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=o.value,g!==!0||d===null){let m=p+x*4,_=u.matrixWorldInverse;l.getNormalMatrix(_),(d===null||d.length<m)&&(d=new Float32Array(m));for(let w=0,b=p;w!==x;++w,b+=4)a.copy(f[w]).applyMatrix4(_,l),a.normal.toArray(d,b),d[b+3]=a.constant}o.value=d,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var Gd=256,I1=3,L1=20,cp=256,hp=16,D1=3,F1=new Z,N1=new ge,_c=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=F1}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,p=o.autoClearDepth,g=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(N1));let d=new Qr(n,s,h);return d.position.copy(l),d.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=p,o.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gd,pc(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===Bs?this._setSize(t.image.length===0?Gd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=vc(t,!1,!1),n=Math.log2(t)-I1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=U1(),this._integrationMaterial=z1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-D1)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(cp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=k1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function U1(){return ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cp}u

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
	`)}function z1(){return ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hp}},`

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
	`)}function k1(){return ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L1}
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
	`)}function O1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Va||p===Ga)if(t.has(u)){let g=t.get(u).texture;return l(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new to(g.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Va||p===Ga,x=p===xs||p===Bs;if(g||x){let d=e.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new _c(i)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let _=u.image;return g&&_&&_.height>0||x&&_&&o(_)?(n===null&&(n=new _c(i)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function l(u,p){return p===Va?u.mapping=xs:p===Ga&&(u.mapping=Bs),u}function o(u){let p=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function B1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gi("WebGLRenderer: "+n+" extension not supported."),s}}}function H1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){o(g.target)}function o(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let d in x)t.update(x[d],i.ARRAY_BUFFER)}function f(g){let x=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let _=x!==null?x.count:d.count-1,w=d.count>=65535?Pa:Ca,b=new w(Math.ceil(_/3)*6,1),E=b.array;if(x!==null){let v=x.array;m=x.version;for(let M=0,L=0;M<_;M+=3){let A=v[M+0],T=v[M+1],C=v[M+2];E[L++]=A,E[L++]=T,E[L++]=T,E[L++]=C,E[L++]=C,E[L++]=A}}else{m=d.version;for(let v=0,M=0;v<_;v+=3){let L=v+0,A=v+1,T=v+2;E[M++]=L,E[M++]=A,E[M++]=A,E[M++]=T,E[M++]=T,E[M++]=L}}b.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,b)}function u(g){let x=r.get(g);if(x){let d=g.index;d!==null&&x.version<d.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function V1(i,t,e){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let x=0;for(let d=0;d<p;d++)x+=u[d];e.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function G1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function W1(i,t,e){let n=new WeakMap,s=new ae;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let L=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let b=l.attributes.position.count*w,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*E*4*f),v=new Aa(S,b,E,f);v.type=_i,v.needsUpdate=!0;let M=w*4;for(let A=0;A<f;A++){let T=d[A],C=m[A],I=_[A],N=b*E*4*A;for(let z=0;z<T.count;z++){let G=z*M;p===!0&&(s.fromBufferAttribute(T,z),S[N+G+0]=s.x,S[N+G+1]=s.y,S[N+G+2]=s.z,S[N+G+3]=0),g===!0&&(s.fromBufferAttribute(C,z),S[N+G+4]=s.x,S[N+G+5]=s.y,S[N+G+6]=s.z,S[N+G+7]=0),x===!0&&(s.fromBufferAttribute(I,z),S[N+G+8]=s.x,S[N+G+9]=s.y,S[N+G+10]=s.z,S[N+G+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Gt(b,E)},n.set(l,u),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",g),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function q1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var X1={[kh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[Hh]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Wh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function $1(i,t,e,n,s,r){let a=new je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Ke;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let f=new Kr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ie(h,f),p=new Rl(-1,1,1,-1,0,1),g=null,x=null,d=!1,m,_=null,w=[],b=!1,E=performance.now();this.setSize=function(S,v){a.setSize(S,v),l!==null&&l.setSize(S,v),o!==null&&o.setSize(S,v);for(let M=0;M<w.length;M++){let L=w[M];L.setSize&&L.setSize(S,v)}},this.setEffects=function(S){w=S,b=w.length>0&&w[0].isRenderPass===!0;let v=a.width,M=a.height;w.length>0&&l===null&&(l=new je(v,M,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),o=new je(v,M,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(A=>A.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Li(v,M),r===!0&&(c.format=Ji,c.type=dr)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let A=0;A<w.length;A++){let T=w[A];T.setSize&&T.setSize(v,M),L&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,v){if(d||S.toneMapping===vi&&w.length===0)return!1;if(_=v,v!==null){let M=v.width,L=v.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return b===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=vi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=m,d=!0;let v=performance.now(),M=(v-E)/1e3;E=v;let L=a,A=l;for(let T=0;T<w.length;T++){let C=w[T];C.enabled!==!1&&(C.render(S,A,L,M),C.needsSwap!==!1&&(L=A,A=A===l?o:l))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,f.defines={},pe.getTransfer(g)===Ae&&(f.defines.SRGB_TRANSFER="");let T=X1[x];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(_),S.render(u,p),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var up=new An,fp=new Li(1,1),dp=new Fa(1),pp=new Aa,mp=new dl,gp=new La,Wd=[],qd=[],Xd=new Float32Array(16),$d=new Float32Array(9),Yd=new Float32Array(4);function sa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wd[s];if(r===void 0&&(r=new Float32Array(s),Wd[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mc(i,t){let e=qd[t];e===void 0&&(e=new Int32Array(t),qd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function Q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Yd.set(n),i.uniformMatrix2fv(this.addr,!1,Yd),mn(e,n)}}function j1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;$d.set(n),i.uniformMatrix3fv(this.addr,!1,$d),mn(e,n)}}function tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Xd.set(n),i.uniformMatrix4fv(this.addr,!1,Xd),mn(e,n)}}function ev(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function bc(i){return i.version===0&&(i.compareFunction=iu,i.needsUpdate=!0),i}function cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bc(fp):r=up,e.setTexture2D(t||r,s)}function hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mp,s)}function uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bc(dp):r=gp,e.setTextureCube(t||r,s)}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pp,s)}function dv(i){switch(i){case 5126:return Y1;case 35664:return Z1;case 35665:return J1;case 35666:return K1;case 35674:return Q1;case 35675:return j1;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return av;case 36295:return ov;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return fv}}function pv(i,t){i.uniform1fv(this.addr,t)}function mv(i,t){let e=sa(t,this.size,2);i.uniform2fv(this.addr,e)}function gv(i,t){let e=sa(t,this.size,3);i.uniform3fv(this.addr,e)}function xv(i,t){let e=sa(t,this.size,4);i.uniform4fv(this.addr,e)}function vv(i,t){let e=sa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _v(i,t){let e=sa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yv(i,t){let e=sa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mv(i,t){i.uniform1iv(this.addr,t)}function bv(i,t){i.uniform2iv(this.addr,t)}function Sv(i,t){i.uniform3iv(this.addr,t)}function wv(i,t){i.uniform4iv(this.addr,t)}function Ev(i,t){i.uniform1uiv(this.addr,t)}function Tv(i,t){i.uniform2uiv(this.addr,t)}function Av(i,t){i.uniform3uiv(this.addr,t)}function Rv(i,t){i.uniform4uiv(this.addr,t)}function Cv(i,t,e){let n=this.cache,s=t.length,r=Mc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=bc(fp):a=up;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Pv(i,t,e){let n=this.cache,s=t.length,r=Mc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mp,r[a])}function Iv(i,t,e){let n=this.cache,s=t.length,r=Mc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bc(dp):a=gp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Lv(i,t,e){let n=this.cache,s=t.length,r=Mc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pp,r[a])}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return xv;case 35674:return vv;case 35675:return _v;case 35676:return yv;case 5124:case 35670:return Mv;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Lv}}var du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dv(e.type)}},pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dv(e.type)}},mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;function Zd(i,t){i.seq.push(t),i.map[t.id]=t}function Fv(i,t,e){let n=i.name,s=n.length;for(hu.lastIndex=0;;){let r=hu.exec(n),a=hu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Zd(e,c===void 0?new du(l,i,t):new pu(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new mu(l),Zd(e,f)),e=f}}}var na=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);Fv(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Jd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Nv=37297,Uv=0;function zv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Kd=new Qt;function kv(i){pe._getMatrix(Kd,pe.workingColorSpace,i);let t=`mat3( ${Kd.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case wa:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zv(i.getShaderSource(t),l)}else return r}function Ov(i,t){let e=kv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bv={[kh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[Hh]:"ACESFilmic",[Gh]:"AgX",[Wh]:"Neutral",[Vh]:"Custom"};function Hv(i,t){let e=Bv[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new Z;function Vv(){pe.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Wv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function ja(i){return i!==""}function jd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(i){return i.replace(Xv,$v)}function $v(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gu(e)}var Yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(i){return i.replace(Yv,Zv)}function Zv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function np(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Jv={[Ba]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function Kv(i){return Jv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qv={[Bs]:"ENVMAP_MODE_REFRACTION"};function jv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t_={[zh]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[Md]:"ENVMAP_BLENDING_ADD"};function e_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t_[i.combine]||"ENVMAP_BLENDING_NONE"}function n_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=Kv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jv(e),f=e_(e),u=Gv(e),p=Wv(r),g=s.createProgram(),x,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ja).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ja).join(`
`),d.length>0&&(d+=`
`)):(x=[np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),d=[np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?oe.tonemapping_pars_fragment:"",e.toneMapping!==vi?Hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Ov("linearToOutputTexel",e.outputColorSpace),Vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),a=gu(a),a=jd(a,e),a=tp(a,e),l=gu(l),l=jd(l,e),l=tp(l,e),a=ep(a),l=ep(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===Ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=m+x+a,w=m+d+l,b=Jd(s,s.VERTEX_SHADER,_),E=Jd(s,s.FRAGMENT_SHADER,w);s.attachShader(g,b),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(A){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(g)||"",C=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(E)||"",N=T.trim(),z=C.trim(),G=I.trim(),V=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,E);else{let W=Qd(s,b,"vertex"),D=Qd(s,E,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+W+`
`+D)}else N!==""?$t("WebGLProgram: Program Info Log:",N):(z===""||G==="")&&(J=!1);J&&(A.diagnostics={runnable:V,programLog:N,vertexShader:{log:z,prefix:x},fragmentShader:{log:G,prefix:d}})}s.deleteShader(b),s.deleteShader(E),v=new na(s,g),M=qv(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,Nv)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=E,this}var i_=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vu(t),e.set(t,n)),n}},vu=class{constructor(t){this.id=i_++,this.code=t,this.usedTimes=0}};function s_(i){return i===Jn||i===Ya||i===Za}function r_(i,t,e,n,s,r){let a=new $r,l=new xu,o=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return o.add(v),v===0?"uv":`uv${v}`}function g(v,M,L,A,T,C){let I=A.fog,N=T.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=t.get(v.envMap||z,G),J=u[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&$t("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let D=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,F=D!==void 0?D.length:0,B=0;N.morphAttributes.position!==void 0&&(B=1),N.morphAttributes.normal!==void 0&&(B=2),N.morphAttributes.color!==void 0&&(B=3);let nt,y,k,tt;if(J){let Ct=Qi[J];nt=Ct.vertexShader,y=Ct.fragmentShader}else{nt=v.vertexShader,y=v.fragmentShader;let Ct=l.getVertexShaderStage(v),re=l.getFragmentShaderStage(v);l.update(v,Ct,re),k=Ct.id,tt=re.id}let it=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),j=T.isInstancedMesh===!0,mt=T.isBatchedMesh===!0,ct=!!v.map,Et=!!v.matcap,Ht=!!V,Dt=Ht&&V.isPMREMTexture===!0,jt=!!v.aoMap,Jt=!!v.lightMap,Ot=!!v.bumpMap&&v.wireframe===!1,Kt=!!v.normalMap,Ue=!!v.displacementMap,le=!!v.emissiveMap,nn=!!v.metalnessMap,Le=!!v.roughnessMap,un=v.anisotropy>0,q=v.clearcoat>0,pi=v.diffuseRoughness>0,Ve=v.dispersion>0,Ge=v.retroreflectivity>0,yt=v.iridescence>0,fn=v.sheen>0,qt=v.transmission>0,te=un&&!!v.anisotropyMap,U=q&&!!v.clearcoatMap,R=q&&!!v.clearcoatNormalMap,$=q&&!!v.clearcoatRoughnessMap,ut=pi&&!!v.diffuseRoughnessMap,ot=yt&&!!v.iridescenceMap,vt=yt&&!!v.iridescenceThicknessMap,Mt=fn&&!!v.sheenColorMap,rt=fn&&!!v.sheenRoughnessMap,at=!!v.specularMap,_t=!!v.specularColorMap,Ft=!!v.specularIntensityMap,O=qt&&!!v.transmissionMap,st=qt&&!!v.thicknessMap,ft=!!v.gradientMap,xt=!!v.alphaMap,Tt=v.alphaTest>0,Rt=!!v.alphaHash,Xt=!!v.extensions,dt=vi;v.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(dt=i.toneMapping);let ne=Dt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Bt={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:nt,fragmentShader:y,defines:v.defines,customVertexShaderID:k,customFragmentShaderID:tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:mt,batchingColor:mt&&T._colorsTexture!==null,instancing:j,instancingColor:j&&T.instanceColor!==null,instancingMorph:j&&T.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ct,matcap:Et,envMap:Ht,envMapMode:Ht&&V.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?ne.length-1:null,envMapSize:Dt?ne[0].width:null,aoMap:jt,lightMap:Jt,bumpMap:Ot,normalMap:Kt,displacementMap:Ue,emissiveMap:le,normalMapObjectSpace:Kt&&v.normalMapType===wd,normalMapTangentSpace:Kt&&v.normalMapType===tu,packedNormalMap:Kt&&v.normalMapType===tu&&s_(v.normalMap.format),metalnessMap:nn,roughnessMap:Le,anisotropy:un,anisotropyMap:te,clearcoat:q,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:$,diffuseRoughness:pi,diffuseRoughnessMap:ut,dispersion:Ve,retroreflection:Ge,iridescence:yt,iridescenceMap:ot,iridescenceThicknessMap:vt,sheen:fn,sheenColorMap:Mt,sheenRoughnessMap:rt,specularMap:at,specularColorMap:_t,specularIntensityMap:Ft,transmission:qt,transmissionMap:O,thicknessMap:st,gradientMap:ft,opaque:v.transparent===!1&&v.blending===ta&&v.alphaToCoverage===!1,alphaMap:xt,alphaTest:Tt,alphaHash:Rt,combine:v.combine,mapUv:ct&&p(v.map.channel),aoMapUv:jt&&p(v.aoMap.channel),lightMapUv:Jt&&p(v.lightMap.channel),bumpMapUv:Ot&&p(v.bumpMap.channel),normalMapUv:Kt&&p(v.normalMap.channel),displacementMapUv:Ue&&p(v.displacementMap.channel),emissiveMapUv:le&&p(v.emissiveMap.channel),metalnessMapUv:nn&&p(v.metalnessMap.channel),roughnessMapUv:Le&&p(v.roughnessMap.channel),anisotropyMapUv:te&&p(v.anisotropyMap.channel),clearcoatMapUv:U&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(v.sheenRoughnessMap.channel),specularMapUv:at&&p(v.specularMap.channel),specularColorMapUv:_t&&p(v.specularColorMap.channel),specularIntensityMapUv:Ft&&p(v.specularIntensityMap.channel),transmissionMapUv:O&&p(v.transmissionMap.channel),thicknessMapUv:st&&p(v.thicknessMap.channel),alphaMapUv:xt&&p(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Kt||un),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!N.attributes.uv&&(ct||xt),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Kt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:X,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:B,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:ct&&v.map.isVideoTexture===!0&&pe.getTransfer(v.map.colorSpace)===Ae,decodeVideoTextureEmissive:le&&v.emissiveMap.isVideoTexture===!0&&pe.getTransfer(v.emissiveMap.colorSpace)===Ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===on,flipSided:v.side===$n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&v.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Bt.vertexUv1s=o.has(1),Bt.vertexUv2s=o.has(2),Bt.vertexUv3s=o.has(3),o.clear(),Bt}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(d(M,v),m(M,v)),M.push(v.customProgramCacheKey),M.join()}function d(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let M=u[v.type],L;if(M){let A=Qi[M];L=zd.clone(A.uniforms)}else L=v.uniforms;return L}function w(v,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new n_(i,M,v,s),c.push(L),h.set(M,L)),L}function b(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){l.remove(v)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:S}}function a_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function o_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ip(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,g,x,d,m){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:m},i[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=g,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=d,_.group=m),t++,_}function o(u,p,g,x,d,m,_){_.reversedDepth===!0&&(d=-d);let w=l(u,p,g,x,d,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(u,p,g,x,d,m){let _=l(u,p,g,x,d,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,p){e.length>1&&e.sort(u||o_),n.length>1&&n.sort(p||ip),s.length>1&&s.sort(p||ip)}function f(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function l_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new sp,i.set(n,[a])):s>=r.length?(a=new sp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function c_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new ge};break;case"SpotLight":e={position:new Z,direction:new Z,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function h_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var u_=0;function f_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function d_(i){let t=new c_,e=h_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new Me,a=new Me;function l(c){let h=0,f=0,u=0,p=0,g=0,x=0,d=0,m=0,_=0,w=0,b=0,E=0,S=0,v=0,M=0,L=0;c.sort(f_);for(let T=0,C=c.length;T<C;T++){let I=c[T],N=I.color,z=I.intensity,G=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Jn?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*z,f+=N.g*z,u+=N.b*z;else if(I.isSunLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,D=e.get(I);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=D,n.sunShadowMap[g]=V;let F=W.getViewportCount();for(let B=0;B<F;B++)n.sunShadowMatrix[x+B]=W.getMatrix(B),n.sunShadowCascade[x+B]=W._cascadeData[B];x+=F,g++}n.sun[p]=J,p++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,D=e.get(I);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize=W.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=I.shadow.matrix,E++}n.directional[d]=J,d++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(N).multiplyScalar(z),J.distance=G,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[_]=J;let W=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,W.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[_]=W.matrix,I.castShadow){let D=e.get(I);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize=W.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=V,v++}_++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(N).multiplyScalar(z),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=J,w++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let W=I.shadow,D=e.get(I);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize=W.mapSize,D.shadowCameraNear=W.camera.near,D.shadowCameraFar=W.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=J,m++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(z),J.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[b]=J,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==p||A.directionalLength!==d||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==w||A.hemiLength!==b||A.numSunShadows!==g||A.numDirectionalShadows!==E||A.numPointShadows!==S||A.numSpotShadows!==v||A.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=d,n.spot.length=_,n.rectArea.length=w,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,A.sunLength=p,A.directionalLength=d,A.pointLength=m,A.spotLength=_,A.rectAreaLength=w,A.hemiLength=b,A.numSunShadows=g,A.numDirectionalShadows=E,A.numPointShadows=S,A.numSpotShadows=v,A.numSpotMaps=M,n.version=u_++)}function o(c,h){let f=0,u=0,p=0,g=0,x=0,d=0,m=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let b=c[_];if(b.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(b.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(m),d++}}}return{setup:l,setupView:o,state:n}}function rp(i){let t=new d_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){n.push(f)}function o(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function p_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new rp(i),t.set(s,[l])):r>=a.length?(l=new rp(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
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
}`,x_=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],v_=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],ap=new Me,Qa=new Z,uu=new Z;function __(i,t,e){let n=new hr,s=new Gt,r=new Gt,a=new ae,l=new gl,o=new xl,c={},h=e.maxTextureSize,f={[Zi]:$n,[$n]:Zi,[on]:on},u=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ie(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ba;let m=this.type;this.render=function(S,v,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===rd&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ba);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),C=i.state;C.setBlending(xi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=m!==this.type;I&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=S.length;N<z;N++){let G=S[N],V=G.shadow;if(V===void 0){$t("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();s.multiply(J),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===jr){if(G.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new je(s.x,s.y,{format:Jn,type:Rn,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new Li(s.x,s.y,_i),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=qi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Xe,V.map.depthTexture.magFilter=Xe}else G.isPointLight?(V.map=new to(s.x),V.map.depthTexture=new Fa(s.x,hi)):(V.map=new je(s.x,s.y),V.map.depthTexture=new Li(s.x,s.y,hi)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=qi,this.type===Ba?(V.map.depthTexture.compareFunction=W?nu:eu,V.map.depthTexture.minFilter=Ce,V.map.depthTexture.magFilter=Ce):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Xe,V.map.depthTexture.magFilter=Xe);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let D=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();G.isPointLight!==!0&&V.updateMatrices(G,M);let F=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let B=0;B<D;B++){let nt=V.getCamera(B);if(G.isPointLight){let y=V.camera,k=V.matrix,tt=G.distance||y.far;tt!==y.far&&(y.far=tt,y.updateProjectionMatrix()),Qa.setFromMatrixPosition(G.matrixWorld),y.position.copy(Qa),uu.copy(y.position),uu.add(x_[B]),y.up.copy(v_[B]),y.lookAt(uu),y.updateMatrixWorld(),k.makeTranslation(-Qa.x,-Qa.y,-Qa.z),ap.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ap,y.coordinateSystem,y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,B),i.clear();else{B===0&&(i.setRenderTarget(V.map),i.clear());let y=V.getViewport(B);a.set(r.x*y.x,r.y*y.y,r.x*y.z,r.y*y.w),C.viewport(a)}n=V.getFrustum(B),b(v,M,nt,G,F,this.type)}V.isPointLightShadow!==!0&&this.type===jr&&_(V,M),V.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(L,A,T)};function _(S,v){let M=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new je(s.x,s.y,{format:Jn,type:Rn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,M,u,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,M,p,x,null)}function w(S,v,M,L){let A=null,T=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)A=T;else if(A=M.isPointLight===!0?o:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=A.uuid,I=v.uuid,N=c[C];N===void 0&&(N={},c[C]=N);let z=N[I];z===void 0&&(z=A.clone(),N[I]=z,v.addEventListener("dispose",E)),A=z}if(A.visible=v.visible,A.wireframe=v.wireframe,L===jr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:f[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=i.properties.get(A);C.light=M}return A}function b(S,v,M,L,A,T){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===jr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let N=t.update(S),z=S.material;if(Array.isArray(z)){let G=N.groups;for(let V=0,J=G.length;V<J;V++){let W=G[V],D=z[W.materialIndex];if(D&&D.visible){let F=w(S,D,L,T);S.onBeforeShadow(i,S,v,M,N,F,W),i.renderBufferDirect(M,null,N,F,S,W),S.onAfterShadow(i,S,v,M,N,F,W)}}}else if(z.visible){let G=w(S,z,L,T);S.onBeforeShadow(i,S,v,M,N,G,null),i.renderBufferDirect(M,null,N,G,S,null),S.onAfterShadow(i,S,v,M,N,G,null)}}let I=S.children;for(let N=0,z=I.length;N<z;N++)b(I[N],v,M,L,A,T)}function E(S){S.target.removeEventListener("dispose",E);for(let M in c){let L=c[M],A=S.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function y_(i,t){function e(){let O=!1,st=new ae,ft=null,xt=new ae(0,0,0,0);return{setMask:function(Tt){ft!==Tt&&!O&&(i.colorMask(Tt,Tt,Tt,Tt),ft=Tt)},setLocked:function(Tt){O=Tt},setClear:function(Tt,Rt,Xt,dt,ne){ne===!0&&(Tt*=dt,Rt*=dt,Xt*=dt),st.set(Tt,Rt,Xt,dt),xt.equals(st)===!1&&(i.clearColor(Tt,Rt,Xt,dt),xt.copy(st))},reset:function(){O=!1,ft=null,xt.set(-1,0,0,0)}}}function n(){let O=!1,st=!1,ft=null,xt=null,Tt=null;return{setReversed:function(Rt){if(st!==Rt){let Xt=t.get("EXT_clip_control");Rt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),st=Rt;let dt=Tt;Tt=null,this.setClear(dt)}},getReversed:function(){return st},setTest:function(Rt){Rt?X(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(Rt){ft!==Rt&&!O&&(i.depthMask(Rt),ft=Rt)},setFunc:function(Rt){if(st&&(Rt=Nd[Rt]),xt!==Rt){switch(Rt){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case Wr:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Rt}},setLocked:function(Rt){O=Rt},setClear:function(Rt){Tt!==Rt&&(Tt=Rt,st&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){O=!1,ft=null,xt=null,Tt=null,st=!1}}}function s(){let O=!1,st=null,ft=null,xt=null,Tt=null,Rt=null,Xt=null,dt=null,ne=null;return{setTest:function(Bt){O||(Bt?X(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(Bt){st!==Bt&&!O&&(i.stencilMask(Bt),st=Bt)},setFunc:function(Bt,Ct,re){(ft!==Bt||xt!==Ct||Tt!==re)&&(i.stencilFunc(Bt,Ct,re),ft=Bt,xt=Ct,Tt=re)},setOp:function(Bt,Ct,re){(Rt!==Bt||Xt!==Ct||dt!==re)&&(i.stencilOp(Bt,Ct,re),Rt=Bt,Xt=Ct,dt=re)},setLocked:function(Bt){O=Bt},setClear:function(Bt){ne!==Bt&&(i.clearStencil(Bt),ne=Bt)},reset:function(){O=!1,st=null,ft=null,xt=null,Tt=null,Rt=null,Xt=null,dt=null,ne=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],x=null,d=!1,m=null,_=null,w=null,b=null,E=null,S=null,v=null,M=new ge(0,0,0),L=0,A=!1,T=null,C=null,I=null,N=null,z=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=J>=2);let D=null,F={},B=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),y=new ae().fromArray(B),k=new ae().fromArray(nt);function tt(O,st,ft,xt){let Tt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(O,Rt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<ft;Xt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(st+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Rt}let it={};it[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),X(i.DEPTH_TEST),a.setFunc(Gr),Kt(!1),Ue(Dh),X(i.CULL_FACE),Jt(xi);function X(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function j(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function mt(O,st){return O===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===st&&u[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),u[i.DRAW_FRAMEBUFFER]=st,u[i.READ_FRAMEBUFFER]=st,!0):u[O]===st?!1:(i.bindFramebuffer(O,st),u[O]=st,!0)}function ct(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),u[O]||null}function Et(O,st){let ft=g,xt=!1;if(O){ft=p.get(st),ft===void 0&&(ft=[],p.set(st,ft));let Tt=O.textures;if(ft.length!==Tt.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Xt=Tt.length;Rt<Xt;Rt++)ft[Rt]=i.COLOR_ATTACHMENT0+Rt;ft.length=Tt.length,xt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ft)}function Ht(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let Dt={[fr]:i.FUNC_ADD,[ad]:i.FUNC_SUBTRACT,[od]:i.FUNC_REVERSE_SUBTRACT};Dt[ld]=i.MIN,Dt[Pl]=i.MAX;let jt={[Yn]:i.ZERO,[Fe]:i.ONE,[cd]:i.SRC_COLOR,[Ha]:i.SRC_ALPHA,[md]:i.SRC_ALPHA_SATURATE,[dd]:i.DST_COLOR,[ud]:i.DST_ALPHA,[hd]:i.ONE_MINUS_SRC_COLOR,[ei]:i.ONE_MINUS_SRC_ALPHA,[pd]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[gd]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[_d]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(O,st,ft,xt,Tt,Rt,Xt,dt,ne,Bt){if(O===xi){d===!0&&(j(i.BLEND),d=!1);return}if(d===!1&&(X(i.BLEND),d=!0),O!==ln){if(O!==m||Bt!==A){if((_!==fr||E!==fr)&&(i.blendEquation(i.FUNC_ADD),_=fr,E=fr),Bt)switch(O){case ta:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fh:i.blendFunc(i.ONE,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",O);break}else switch(O){case ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nh:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",O);break}w=null,b=null,S=null,v=null,M.set(0,0,0),L=0,m=O,A=Bt}return}Tt=Tt||st,Rt=Rt||ft,Xt=Xt||xt,(st!==_||Tt!==E)&&(i.blendEquationSeparate(Dt[st],Dt[Tt]),_=st,E=Tt),(ft!==w||xt!==b||Rt!==S||Xt!==v)&&(i.blendFuncSeparate(jt[ft],jt[xt],jt[Rt],jt[Xt]),w=ft,b=xt,S=Rt,v=Xt),(dt.equals(M)===!1||ne!==L)&&(i.blendColor(dt.r,dt.g,dt.b,ne),M.copy(dt),L=ne),m=O,A=!1}function Ot(O,st){O.side===on?j(i.CULL_FACE):X(i.CULL_FACE);let ft=O.side===$n;st&&(ft=!ft),Kt(ft),O.blending===ta&&O.transparent===!1?Jt(xi):Jt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let xt=O.stencilWrite;l.setTest(xt),xt&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),nn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(O){T!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),T=O)}function Ue(O){O!==id?(X(i.CULL_FACE),O!==C&&(O===Dh?i.cullFace(i.BACK):O===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),C=O}function le(O){O!==I&&(V&&i.lineWidth(O),I=O)}function nn(O,st,ft){O?(X(i.POLYGON_OFFSET_FILL),(N!==st||z!==ft)&&(N=st,z=ft,a.getReversed()&&(st=-st,ft=-ft),i.polygonOffset(st,ft))):j(i.POLYGON_OFFSET_FILL)}function Le(O){O?X(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function un(O){O===void 0&&(O=i.TEXTURE0+G-1),D!==O&&(i.activeTexture(O),D=O)}function q(O,st,ft){ft===void 0&&(D===null?ft=i.TEXTURE0+G-1:ft=D);let xt=F[ft];xt===void 0&&(xt={type:void 0,texture:void 0},F[ft]=xt),(xt.type!==O||xt.texture!==st)&&(D!==ft&&(i.activeTexture(ft),D=ft),i.bindTexture(O,st||it[O]),xt.type=O,xt.texture=st)}function pi(){let O=F[D];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function Ge(){try{i.compressedTexImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function yt(){try{i.texSubImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function fn(){try{i.texSubImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function U(){try{i.texStorage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function R(){try{i.texStorage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function $(){try{i.texImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function ut(){try{i.texImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function ot(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function vt(O,st){f[O]!==st&&(i.pixelStorei(O,st),f[O]=st)}function Mt(O){y.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),y.copy(O))}function rt(O){k.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),k.copy(O))}function at(O,st){let ft=c.get(st);ft===void 0&&(ft=new WeakMap,c.set(st,ft));let xt=ft.get(O);xt===void 0&&(xt=i.getUniformBlockIndex(st,O.name),i.uniformBlockBinding(st,xt,xt),ft.set(O,xt))}function _t(O,st,ft){let Tt=c.get(st).get(O);o[Tt]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,ft),o[Tt]=ft)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},D=null,F={},u={},o={},p=new WeakMap,g=[],x=null,d=!1,m=null,_=null,w=null,b=null,E=null,S=null,v=null,M=new ge(0,0,0),L=0,A=!1,T=null,C=null,I=null,N=null,z=null,y.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:X,disable:j,bindFramebuffer:mt,getBoundFramebuffer:ct,drawBuffers:Et,useProgram:Ht,setBlending:Jt,setMaterial:Ot,setFlipSided:Kt,setCullFace:Ue,setLineWidth:le,setPolygonOffset:nn,setScissorTest:Le,activeTexture:un,bindTexture:q,unbindTexture:pi,compressedTexImage2D:Ve,compressedTexImage3D:Ge,texImage2D:$,texImage3D:ut,pixelStorei:vt,getParameter:ot,updateUBOMapping:at,uniformBlockBinding:_t,texStorage2D:U,texStorage3D:R,texSubImage2D:yt,texSubImage3D:fn,compressedTexSubImage2D:qt,compressedTexSubImage3D:te,scissor:Mt,viewport:rt,reset:Ft}}function M_(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,x=new FinalizationRegistry(U=>g.delete(U)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,R){return d?new OffscreenCanvas(U,R):Ta("canvas")}function _(U,R,$){let ut=1,ot=te(U);if((ot.width>$||ot.height>$)&&(ut=$/Math.max(ot.width,ot.height)),ut<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let vt=Math.floor(ut*ot.width),Mt=Math.floor(ut*ot.height);u===void 0&&(u=m(vt,Mt));let rt=R?m(vt,Mt):u;return rt.width=vt,rt.height=Mt,rt.getContext("2d").drawImage(U,0,0,vt,Mt),$t("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+vt+"x"+Mt+")."),rt}else return"data"in U&&$t("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),U;return U}function w(U){return U.type===_i&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function b(U){i.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(U,R,$,ut,ot,vt=!1){if(U!==null){if(i[U]!==void 0)return i[U];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Mt;ut&&(Mt=t.get("EXT_texture_norm16"),Mt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=R;if(R===i.RED&&($===i.FLOAT&&(rt=i.R32F),$===i.HALF_FLOAT&&(rt=i.R16F),$===i.UNSIGNED_BYTE&&(rt=i.R8),$===i.UNSIGNED_SHORT&&Mt&&(rt=Mt.R16_EXT),$===i.SHORT&&Mt&&(rt=Mt.R16_SNORM_EXT)),R===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.R8UI),$===i.UNSIGNED_SHORT&&(rt=i.R16UI),$===i.UNSIGNED_INT&&(rt=i.R32UI),$===i.BYTE&&(rt=i.R8I),$===i.SHORT&&(rt=i.R16I),$===i.INT&&(rt=i.R32I)),R===i.RG&&($===i.FLOAT&&(rt=i.RG32F),$===i.HALF_FLOAT&&(rt=i.RG16F),$===i.UNSIGNED_BYTE&&(rt=i.RG8),$===i.UNSIGNED_SHORT&&Mt&&(rt=Mt.RG16_EXT),$===i.SHORT&&Mt&&(rt=Mt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RG8UI),$===i.UNSIGNED_SHORT&&(rt=i.RG16UI),$===i.UNSIGNED_INT&&(rt=i.RG32UI),$===i.BYTE&&(rt=i.RG8I),$===i.SHORT&&(rt=i.RG16I),$===i.INT&&(rt=i.RG32I)),R===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),$===i.UNSIGNED_INT&&(rt=i.RGB32UI),$===i.BYTE&&(rt=i.RGB8I),$===i.SHORT&&(rt=i.RGB16I),$===i.INT&&(rt=i.RGB32I)),R===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),$===i.UNSIGNED_INT&&(rt=i.RGBA32UI),$===i.BYTE&&(rt=i.RGBA8I),$===i.SHORT&&(rt=i.RGBA16I),$===i.INT&&(rt=i.RGBA32I)),R===i.RGB&&($===i.UNSIGNED_SHORT&&Mt&&(rt=Mt.RGB16_EXT),$===i.SHORT&&Mt&&(rt=Mt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),R===i.RGBA){let at=vt?wa:pe.getTransfer(ot);$===i.FLOAT&&(rt=i.RGBA32F),$===i.HALF_FLOAT&&(rt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(rt=at===Ae?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Mt&&(rt=Mt.RGBA16_EXT),$===i.SHORT&&Mt&&(rt=Mt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(U,R){let $;return U?R===null||R===hi||R===dr?$=i.DEPTH24_STENCIL8:R===_i?$=i.DEPTH32F_STENCIL8:R===ea&&($=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===hi||R===dr?$=i.DEPTH_COMPONENT24:R===_i?$=i.DEPTH_COMPONENT32F:R===ea&&($=i.DEPTH_COMPONENT16),$}function M(U,R){return w(U)===!0||U.isFramebufferTexture&&U.minFilter!==Xe&&U.minFilter!==Ce?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function L(U){let R=new WeakRef(U);n.get(U).__ref=R,g.add(R),x.register(U,R,R)}function A(U){let R=n.get(U).__ref;R!==void 0&&(g.delete(R),x.unregister(R))}function T(U){I(U.target)}function C(U){N(U.target)}function I(U){U.removeEventListener("dispose",T),A(U),G(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function N(U){U.removeEventListener("dispose",C),A(U),J(U)}function z(){for(let U of g){let R=U.deref();R!==void 0&&(R.isRenderTarget===!0?N(R):I(R))}g.clear(),f.clear()}function G(U){let R=n.get(U);if(R.__webglInit===void 0)return;let $=U.source,ut=p.get($);if(ut){let ot=ut[R.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&V(U),Object.keys(ut).length===0&&p.delete($)}n.remove(U)}function V(U){let R=n.get(U);i.deleteTexture(R.__webglTexture);let $=U.source,ut=p.get($);delete ut[R.__cacheKey],a.memory.textures--}function J(U){let R=n.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();let $=U.depthTexture;if($&&$.renderTarget===U&&I($),U.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(R.__webglFramebuffer[ot]))for(let vt=0;vt<R.__webglFramebuffer[ot].length;vt++)i.deleteFramebuffer(R.__webglFramebuffer[ot][vt]);else i.deleteFramebuffer(R.__webglFramebuffer[ot]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ot])}else{if(Array.isArray(R.__webglFramebuffer))for(let ot=0;ot<R.__webglFramebuffer.length;ot++)i.deleteFramebuffer(R.__webglFramebuffer[ot]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ot=0;ot<R.__webglColorRenderbuffer.length;ot++)R.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ot]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ut=U.textures;for(let ot=0,vt=ut.length;ot<vt;ot++){let Mt=n.get(ut[ot]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(ut[ot])}n.remove(U)}let W=0;function D(){W=0}function F(){return W}function B(U){W=U}function nt(){let U=W;return U>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,U}function y(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function k(U,R){let $=n.get(U);if(U.isVideoTexture&&fn(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&$.__version!==U.version){let ut=U.image;if(ut===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Jt($,U,R);return}}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+R)}function tt(U,R){let $=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){Jt($,U,R);return}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+R)}function it(U,R){let $=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){Jt($,U,R);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+R)}function X(U,R){let $=n.get(U);if(U.version>0&&$.__version!==U.version){Ot($,U,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+R)}let j={[Wi]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[ll]:i.MIRRORED_REPEAT},mt={[Xe]:i.NEAREST,[Il]:i.NEAREST_MIPMAP_NEAREST,[Xh]:i.NEAREST_MIPMAP_LINEAR,[Ce]:i.LINEAR,[bd]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},ct={[Td]:i.NEVER,[iu]:i.ALWAYS,[Ad]:i.LESS,[eu]:i.LEQUAL,[Rd]:i.EQUAL,[nu]:i.GEQUAL,[Cd]:i.GREATER,[Pd]:i.NOTEQUAL};function Et(U,R){let $=R.magFilter,ut=R.minFilter;if(R.type===_i&&R.format!==qi&&R.format!==Ji&&t.has("OES_texture_float_linear")===!1&&(($!==Xe||ut!==Xe&&ut!==Il)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Xe,ut=ut!==Xe&&ut!==Ce&&R.mipmaps.length>0?Il:Xe),i.texParameteri(U,i.TEXTURE_WRAP_S,j[R.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,j[R.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,j[R.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,mt[$]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,mt[ut]),R.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ct[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Xe||R.minFilter!==Xh&&R.minFilter!==Zn||R.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ht(U,R){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",T),L(R));let ut=R.source,ot=p.get(ut);ot===void 0&&(ot={},p.set(ut,ot));let vt=y(R);if(vt!==U.__cacheKey){ot[vt]===void 0&&(ot[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ot[vt].usedTimes++;let Mt=ot[U.__cacheKey];Mt!==void 0&&(ot[U.__cacheKey].usedTimes--,Mt.usedTimes===0&&V(R)),U.__cacheKey=vt,U.__webglTexture=ot[vt].texture}return $}function Dt(U,R,$){return Math.floor(Math.floor(U/$)/R)}function jt(U,R,$,ut){let vt=U.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,$,ut,R.data);else{vt.sort((Ft,O)=>Ft.start-O.start);let Mt=0;for(let Ft=1;Ft<vt.length;Ft++){let O=vt[Mt],st=vt[Ft],ft=O.start+O.count,xt=Dt(st.start,R.width,4),Tt=Dt(O.start,R.width,4);st.start<=ft+1&&xt===Tt&&Dt(st.start+st.count-1,R.width,4)===xt?O.count=Math.max(O.count,st.start+st.count-O.start):(++Mt,vt[Mt]=st)}vt.length=Mt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ft=0,O=vt.length;Ft<O;Ft++){let st=vt[Ft],ft=Math.floor(st.start/4),xt=Math.ceil(st.count/4),Tt=ft%R.width,Rt=Math.floor(ft/R.width),Xt=xt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Rt,Xt,dt,$,ut,R.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function Jt(U,R,$){let ut=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ut=i.TEXTURE_3D);let ot=Ht(U,R),vt=R.source;e.bindTexture(ut,U.__webglTexture,i.TEXTURE0+$);let Mt=n.get(vt);if(vt.version!==Mt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let dt=pe.getPrimaries(pe.workingColorSpace),ne=R.colorSpace===vs?null:pe.getPrimaries(R.colorSpace),Bt=R.colorSpace===vs||dt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let at=_(R.image,!1,s.maxTextureSize);at=qt(R,at);let _t=r.convert(R.format,R.colorSpace),Ft=r.convert(R.type),O=S(R.internalFormat,_t,Ft,R.normalized,R.colorSpace,R.isVideoTexture);Et(ut,R);let st,ft=R.mipmaps,xt=R.isVideoTexture!==!0,Tt=Mt.__version===void 0||ot===!0,Rt=vt.dataReady,Xt=M(R,at);if(R.isDepthTexture)O=v(R.format===Ji,R.type),Tt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,O,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,O,at.width,at.height,0,_t,Ft,null));else if(R.isDataTexture)if(ft.length>0){xt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Xt,O,ft[0].width,ft[0].height);for(let dt=0,ne=ft.length;dt<ne;dt++)st=ft[dt],xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,_t,Ft,st.data):e.texImage2D(i.TEXTURE_2D,dt,O,st.width,st.height,0,_t,Ft,st.data);R.generateMipmaps=!1}else xt?(Tt&&e.texStorage2D(i.TEXTURE_2D,Xt,O,at.width,at.height),Rt&&jt(R,at,_t,Ft)):e.texImage2D(i.TEXTURE_2D,0,O,at.width,at.height,0,_t,Ft,at.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){xt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,O,ft[0].width,ft[0].height,at.depth);for(let dt=0,ne=ft.length;dt<ne;dt++)if(st=ft[dt],R.format!==tn)if(_t!==null)if(xt){if(Rt)if(R.layerUpdates.size>0){let Bt=cu(st.width,st.height,R.format,R.type);for(let Ct of R.layerUpdates){let re=st.data.subarray(Ct*Bt/st.data.BYTES_PER_ELEMENT,(Ct+1)*Bt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Ct,st.width,st.height,1,_t,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,at.depth,_t,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,O,st.width,st.height,at.depth,0,st.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,at.depth,_t,Ft,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,O,st.width,st.height,at.depth,0,_t,Ft,st.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{xt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Xt,O,ft[0].width,ft[0].height);for(let dt=0,ne=ft.length;dt<ne;dt++)st=ft[dt],R.format!==tn?_t!==null?xt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,_t,st.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,O,st.width,st.height,0,st.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,_t,Ft,st.data):e.texImage2D(i.TEXTURE_2D,dt,O,st.width,st.height,0,_t,Ft,st.data)}else if(R.isDataArrayTexture)if(xt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,O,at.width,at.height,at.depth),Rt)if(R.layerUpdates.size>0){let dt=cu(at.width,at.height,R.format,R.type);for(let ne of R.layerUpdates){let Bt=at.data.subarray(ne*dt/at.data.BYTES_PER_ELEMENT,(ne+1)*dt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,at.width,at.height,1,_t,Ft,Bt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,_t,Ft,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,at.width,at.height,at.depth,0,_t,Ft,at.data);else if(R.isData3DTexture)xt?(Tt&&e.texStorage3D(i.TEXTURE_3D,Xt,O,at.width,at.height,at.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,_t,Ft,at.data)):e.texImage3D(i.TEXTURE_3D,0,O,at.width,at.height,at.depth,0,_t,Ft,at.data);else if(R.isFramebufferTexture){if(Tt)if(xt)e.texStorage2D(i.TEXTURE_2D,Xt,O,at.width,at.height);else{let dt=at.width,ne=at.height;for(let Bt=0;Bt<Xt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,O,dt,ne,0,_t,Ft,null),dt>>=1,ne>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==dt){dt.appendChild(at),f.add(R),dt.onpaint=re=>{let sn=re.changedElements;for(let Ei of f)sn.includes(Ei.image)&&(Ei.needsUpdate=!0)},dt.requestPaint();return}let ne;try{ne=dt.getElementImageDefaultSize(at)}catch(re){if(re.name!=="InvalidStateError")throw re;dt.requestPaint();return}let Bt=Math.ceil(ne.width),Ct=Math.ceil(ne.height);if(Bt===0||Ct===0)return;(Tt||U.__width!==Bt||U.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=Bt,U.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,at,{width:Bt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(xt&&Tt){let dt=te(ft[0]);e.texStorage2D(i.TEXTURE_2D,Xt,O,dt.width,dt.height)}for(let dt=0,ne=ft.length;dt<ne;dt++)st=ft[dt],xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,_t,Ft,st):e.texImage2D(i.TEXTURE_2D,dt,O,_t,Ft,st);R.generateMipmaps=!1}else if(xt){if(Tt){let dt=te(at);e.texStorage2D(i.TEXTURE_2D,Xt,O,dt.width,dt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Ft,at)}else e.texImage2D(i.TEXTURE_2D,0,O,_t,Ft,at);w(R)&&R.mipmapsAutoUpdate===!0&&b(ut),Mt.__version=vt.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Ot(U,R,$){if(R.image.length!==6)return;let ut=Ht(U,R),ot=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+$);let vt=n.get(ot);if(ot.version!==vt.__version||ut===!0){e.activeTexture(i.TEXTURE0+$);let Mt=pe.getPrimaries(pe.workingColorSpace),rt=R.colorSpace===vs?null:pe.getPrimaries(R.colorSpace),at=R.colorSpace===vs||Mt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let _t=R.isCompressedTexture||R.image[0].isCompressedTexture,Ft=R.image[0]&&R.image[0].isDataTexture,O=[];for(let Ct=0;Ct<6;Ct++)!_t&&!Ft?O[Ct]=_(R.image[Ct],!0,s.maxCubemapSize):O[Ct]=Ft?R.image[Ct].image:R.image[Ct],O[Ct]=qt(R,O[Ct]);let st=O[0],ft=r.convert(R.format,R.colorSpace),xt=r.convert(R.type),Tt=S(R.internalFormat,ft,xt,R.normalized,R.colorSpace),Rt=R.isVideoTexture!==!0,Xt=vt.__version===void 0||ut===!0,dt=ot.dataReady,ne=M(R,st);Et(i.TEXTURE_CUBE_MAP,R);let Bt;if(R.isDepthTexture){if(Tt=v(R.format===Ji,R.type),Xt)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,st.width,st.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Tt,st.width,st.height,0,ft,xt,null)}else if(_t){Rt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Tt,st.width,st.height);for(let Ct=0;Ct<6;Ct++){Bt=O[Ct].mipmaps;for(let re=0;re<Bt.length;re++){let sn=Bt[re];R.format!==tn?ft!==null?Rt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re,0,0,sn.width,sn.height,ft,sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re,Tt,sn.width,sn.height,0,sn.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re,0,0,sn.width,sn.height,ft,xt,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re,Tt,sn.width,sn.height,0,ft,xt,sn.data)}}}else{if(Bt=R.mipmaps,Rt&&Xt){Bt.length>0&&ne++;let Ct=te(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Tt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ft){Rt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,O[Ct].width,O[Ct].height,ft,xt,O[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Tt,O[Ct].width,O[Ct].height,0,ft,xt,O[Ct].data);for(let re=0;re<Bt.length;re++){let Ei=Bt[re].image[Ct].image;Rt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re+1,0,0,Ei.width,Ei.height,ft,xt,Ei.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re+1,Tt,Ei.width,Ei.height,0,ft,xt,Ei.data)}}else{Rt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ft,xt,O[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Tt,ft,xt,O[Ct]);for(let re=0;re<Bt.length;re++){let sn=Bt[re];Rt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re+1,0,0,ft,xt,sn.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re+1,Tt,ft,xt,sn.image[Ct])}}}w(R)&&R.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),vt.__version=ot.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Kt(U,R,$,ut,ot,vt){let Mt=r.convert($.format,$.colorSpace),rt=r.convert($.type),at=S($.internalFormat,Mt,rt,$.normalized,$.colorSpace),_t=n.get(R),Ft=n.get($);if(Ft.__renderTarget=R,!_t.__hasExternalTextures){let O=Math.max(1,R.width>>vt),st=Math.max(1,R.height>>vt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,vt,at,O,st,R.depth,0,Mt,rt,null):e.texImage2D(ot,vt,at,O,st,0,Mt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),yt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ot,Ft.__webglTexture,0,Ge(R)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ot,Ft.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(U,R,$){if(i.bindRenderbuffer(i.RENDERBUFFER,U),R.depthBuffer){let ut=R.depthTexture,ot=ut&&ut.isDepthTexture?ut.type:null,vt=v(R.stencilBuffer,ot),Mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(R),vt,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(R),vt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,vt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,U)}else{let ut=R.textures;for(let ot=0;ot<ut.length;ot++){let vt=ut[ot],Mt=r.convert(vt.format,vt.colorSpace),rt=r.convert(vt.type),at=S(vt.internalFormat,Mt,rt,vt.normalized,vt.colorSpace);yt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(R),at,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(R),at,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,at,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(U,R,$){let ut=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(R.depthTexture);ot.__renderTarget=R;let vt=ut?R.depthTexture.image[0]:R.depthTexture.image;(!ot.__webglTexture||vt.width!==R.width||vt.height!==R.height)&&(vt.width=R.width,vt.height=R.height,R.depthTexture.needsUpdate=!0),ut?X(R.depthTexture,0):k(R.depthTexture,0);let Mt=ot.__webglTexture,rt=Ge(R),at=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,_t=R.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===qi)yt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,at,Mt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,at,Mt,0);else if(R.depthTexture.format===Ji)yt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,at,Mt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,at,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(U){let R=n.get(U),$=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let ut=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ut){let ot=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ut.removeEventListener("dispose",ot)};ut.addEventListener("dispose",ot),R.__depthDisposeCallback=ot}R.__boundDepthTexture=ut}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if($)for(let ut=0;ut<6;ut++)le(R.__webglFramebuffer[ut],U,ut);else U.texture.mipmaps.length>0?le(R.__webglFramebuffer[0],U,0):le(R.__webglFramebuffer,U,0);else if($){R.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ut]),R.__webglDepthbuffer[ut]===void 0)R.__webglDepthbuffer[ut]=i.createRenderbuffer(),Ue(R.__webglDepthbuffer[ut],U,!1);else{let ot=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=R.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,vt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Ue(R.__webglDepthbuffer,U,!1);else{let ot=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(U,R,$){let ut=n.get(U);R!==void 0&&Kt(ut.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&nn(U)}function un(U){let R=U.texture,$=n.get(U),ut=n.get(R);U.addEventListener("dispose",C),L(U);let ot=U.textures,vt=U.isWebGLCubeRenderTarget===!0,Mt=ot.length>1;if(Mt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=R.version,a.memory.textures++),vt){$.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(R.mipmaps.length>0){$.__webglFramebuffer[rt]=[];for(let at=0;at<R.mipmaps.length;at++)$.__webglFramebuffer[rt][at]=i.createFramebuffer()}else $.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(R.mipmaps.length>0){$.__webglFramebuffer=[];for(let rt=0;rt<R.mipmaps.length;rt++)$.__webglFramebuffer[rt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let rt=0,at=ot.length;rt<at;rt++){let _t=n.get(ot[rt]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&yt(U)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let rt=0;rt<ot.length;rt++){let at=ot[rt];$.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[rt]);let _t=r.convert(at.format,at.colorSpace),Ft=r.convert(at.type),O=S(at.internalFormat,_t,Ft,at.normalized,at.colorSpace,U.isXRRenderTarget===!0),st=Ge(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,O,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,$.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue($.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),Et(i.TEXTURE_CUBE_MAP,R);for(let rt=0;rt<6;rt++)if(R.mipmaps.length>0)for(let at=0;at<R.mipmaps.length;at++)Kt($.__webglFramebuffer[rt][at],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else Kt($.__webglFramebuffer[rt],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);w(R)?b(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let rt=0,at=ot.length;rt<at;rt++){let _t=ot[rt],Ft=n.get(_t),O=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(O=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Ft.__webglTexture),Et(O,_t),Kt($.__webglFramebuffer,U,_t,i.COLOR_ATTACHMENT0+rt,O,0),w(_t)&&b(O)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(rt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,ut.__webglTexture),Et(rt,R),R.mipmaps.length>0)for(let at=0;at<R.mipmaps.length;at++)Kt($.__webglFramebuffer[at],U,R,i.COLOR_ATTACHMENT0,rt,at);else Kt($.__webglFramebuffer,U,R,i.COLOR_ATTACHMENT0,rt,0);w(R)?b(rt):R.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&nn(U)}function q(U){let R=U.textures;for(let $=0,ut=R.length;$<ut;$++){let ot=R[$];if(w(ot)&&ot.mipmapsAutoUpdate===!0){let vt=E(U),Mt=n.get(ot).__webglTexture;e.bindTexture(vt,Mt),b(vt),e.unbindTexture()}}}let pi=[];function Ve(U){if(U.samples>0){if(yt(U)===!1){let R=U.textures,$=U.width,ut=U.height,ot=i.COLOR_BUFFER_BIT,vt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(U),rt=R.length>1;if(rt)for(let _t=0;_t<R.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let _t=0;_t<R.length;_t++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let Ft=n.get(R[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,$,ut,0,0,$,ut,ot,i.NEAREST),o===!0&&(pi.length=0,pi.push(i.COLOR_ATTACHMENT0+_t),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&pi.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pi))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let _t=0;_t<R.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let Ft=n.get(R[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&o){let R=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Ge(U){return Math.min(s.maxSamples,U.samples)}function yt(U){let R=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function fn(U){let R=a.render.frame;h.get(U)!==R&&(h.set(U,R),U.update())}function qt(U,R){let $=U.colorSpace,ut=U.format,ot=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==lr&&$!==vs&&(pe.getTransfer($)===Ae?(ut!==tn||ot!==ci)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",$)),R}function te(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=D,this.getTextureUnits=F,this.setTextureUnits=B,this.setTexture2D=k,this.setTexture2DArray=tt,this.setTexture3D=it,this.setTextureCube=X,this.rebindTextures=Le,this.setupRenderTarget=un,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=yt,this.dispose=z}function b_(i,t){function e(n,s=vs){let r,a=pe.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$h)return i.BYTE;if(n===Yh)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===tn)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===jh)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===Jn)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===Wa||n===qa||n===Xa||n===$a)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Ol||n===Bl||n===Hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Gl||n===Wl||n===ql||n===Xl||n===Ya||n===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Gl)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ql)return r.COMPRESSED_R11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yl||n===Zl||n===Jl||n===Kl||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ql)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===cc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===fc||n===Za||n===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xe({vertexShader:S_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Xi{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",d=new _u,m={},_=e.getContextAttributes(),w=null,b=null,E=[],S=[],v=new Gt,M=null,L=null,A=new Un;A.viewport=new ae;let T=new Un;T.viewport=new ae;let C=[A,T],I=new Cl,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(y){let k=E[y];return k===void 0&&(k=new Yr,E[y]=k),k.getTargetRaySpace()},this.getControllerGrip=function(y){let k=E[y];return k===void 0&&(k=new Yr,E[y]=k),k.getGripSpace()},this.getHand=function(y){let k=E[y];return k===void 0&&(k=new Yr,E[y]=k),k.getHandSpace()};function G(y){let k=S.indexOf(y.inputSource);if(k===-1)return;let tt=E[k];tt!==void 0&&(tt.update(y.inputSource,y.frame,c||a),tt.dispatchEvent({type:y.type,data:y.inputSource}))}function V(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let y=0;y<E.length;y++){let k=S[y];k!==null&&(S[y]=null,E[y].disconnect(k))}N=null,z=null,d.reset();for(let y in m)delete m[y];if(t.setRenderTarget(w),p=null,u=null,f=null,s=null,b=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),L!==null){let y=L.camera;y.fov=L.fov,y.zoom=L.zoom,y.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(y){r=y,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(y){l=y,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(y){c=y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(y){if(s=y,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,it=null,X=null;_.depth&&(X=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=_.stencil?Ji:qi,it=_.stencil?dr:hi);let j={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(j),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new je(u.textureWidth,u.textureHeight,{format:tn,type:ci,depthTexture:new Li(u.textureWidth,u.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new je(p.framebufferWidth,p.framebufferHeight,{format:tn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J(y){for(let k=0;k<y.removed.length;k++){let tt=y.removed[k],it=S.indexOf(tt);it>=0&&(S[it]=null,E[it].disconnect(tt))}for(let k=0;k<y.added.length;k++){let tt=y.added[k],it=S.indexOf(tt);if(it===-1){for(let j=0;j<E.length;j++)if(j>=S.length){S.push(tt),it=j;break}else if(S[j]===null){S[j]=tt,it=j;break}if(it===-1)break}let X=E[it];X&&X.connect(tt)}}function W(y,k){k===null?y.matrixWorld.copy(y.matrix):y.matrixWorld.multiplyMatrices(k.matrixWorld,y.matrix),y.matrixWorldInverse.copy(y.matrixWorld).invert()}this.updateCamera=function(y){if(s===null)return;let k=y.near,tt=y.far;d.texture!==null&&(d.depthNear>0&&(k=d.depthNear),d.depthFar>0&&(tt=d.depthFar)),I.near=T.near=A.near=k,I.far=T.far=A.far=tt,(N!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,z=I.far),I.layers.mask=y.layers.mask|6,A.layers.mask=I.layers.mask&-5,T.layers.mask=I.layers.mask&-3;let it=y.parent,X=I.cameras;W(I,it);for(let j=0;j<X.length;j++)W(X[j],it);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&y.isPerspectiveCamera&&(L={camera:y,fov:y.fov,zoom:y.zoom}),D(y,I,it)};function D(y,k,tt){tt===null?y.matrix.copy(k.matrixWorld):(y.matrix.copy(tt.matrixWorld),y.matrix.invert(),y.matrix.multiply(k.matrixWorld)),y.matrix.decompose(y.position,y.quaternion,y.scale),y.updateMatrixWorld(!0),y.projectionMatrix.copy(k.projectionMatrix),y.projectionMatrixInverse.copy(k.projectionMatrixInverse),y.isPerspectiveCamera&&(y.fov=hl*2*Math.atan(1/y.projectionMatrix.elements[5]),y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(y){o=y,u!==null&&(u.fixedFoveation=y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(y){return m[y]};let F=null;function B(y,k){if(h=k.getViewerPose(c||a),g=k,h!==null){let tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let it=!1;tt.length!==I.cameras.length&&(I.cameras.length=0,it=!0);for(let ct=0;ct<tt.length;ct++){let Et=tt[ct],Ht=null;if(p!==null)Ht=p.getViewport(Et);else{let jt=f.getViewSubImage(u,Et);Ht=jt.viewport,ct===0&&(t.setRenderTargetTextures(b,jt.colorTexture,jt.depthStencilTexture),t.setRenderTarget(b))}let Dt=C[ct];Dt===void 0&&(Dt=new Un,Dt.layers.enable(ct),Dt.viewport=new ae,C[ct]=Dt),Dt.matrix.fromArray(Et.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Et.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),ct===0&&(I.matrix.copy(Dt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),it===!0&&I.cameras.push(Dt)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ct=f.getDepthInformation(tt[0]);ct&&ct.isValid&&ct.texture&&d.init(ct,s.renderState)}if(X&&X.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let ct=0;ct<tt.length;ct++){let Et=tt[ct].camera;if(Et){let Ht=m[Et];Ht||(Ht=new Na,m[Et]=Ht);let Dt=f.getCameraImage(Et);Ht.sourceTexture=Dt}}}}for(let tt=0;tt<E.length;tt++){let it=S[tt],X=E[tt];it!==null&&X!==void 0&&X.update(it,k,c||a)}F&&F(y,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}let nt=new op;nt.setAnimationLoop(B),this.setAnimationLoop=function(y){F=y},this.dispose=function(){}}},E_=new Me,xp=new Qt;xp.set(-1,0,0,0,1,0,0,0,1);function T_(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,au(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,_,w,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,b)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&l(d,m)):m.isPointsMaterial?o(d,m,_,w):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===$n&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===$n&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let _=t.get(m),w=_.envMap,b=_.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(xp),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function l(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function o(d,m,_,w){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*_,d.scale.value=w*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,_){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$n&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let _=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A_(i,t,e,n){let s={},r={};function a(_,w){let b=w.program;n.uniformBlockBinding(_,b,s[_.id])}function l(_,w){let b=s[_.id];b===void 0&&(g(_),b=o(_),s[_.id]=b,_.addEventListener("dispose",d));let E=w.program;n.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function o(_){let w=i.createBuffer(),b=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],b=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,v=b.length;S<v;S++){let M=b[S];if(Array.isArray(M))for(let L=0,A=M.length;L<A;L++)h(M[L],S,L,E);else h(M,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,b,E){if(u(_,w,b,E)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let M=0;for(let L=0;L<v.length;L++){let A=v[L],T=x(A,!0);f(A,_.__data,M),M+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function f(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function u(_,w,b,E){let S=_.value,v=w+"_"+b;if(Array.isArray(S)){E[v]===void 0&&(E[v]=[]);let M=E[v],L=!1;for(let A=0;A<S.length;A++)p(S[A],M,A)===!0&&(L=!0);return L}return p(S,E,v)}function p(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{let E=w[b];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let w=_.uniforms,b=0,E=16;for(let v=0,M=w.length;v<M;v++){let L=Array.isArray(w[v])?w[v]:[w[v]];for(let A=0,T=L.length;A<T;A++){let C=L[A],I=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(w[v])||Array.isArray(C.value),z=b;for(let V=0,J=I.length;V<J;V++){let W=I[V],D=x(W,N),F=b%E,B=F%D.boundary,nt=F+B;b+=B,nt!==0&&E-nt<D.storage&&(b+=E-nt),V===0&&(z=b),b+=D.storage}let G=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new G((b-z)/Float32Array.BYTES_PER_ELEMENT),C.__offset=z}}let S=b%E;return S>0&&(b+=E-S),_.__size=b,_.__cache={},this}function x(_,w){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(_){let w=_.target;w.removeEventListener("dispose",d),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:m}}var R_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function C_(){return Ki===null&&(Ki=new oi(R_,16,16,Jn,Rn),Ki.name="DFG_LUT",Ki.minFilter=Ce,Ki.magFilter=Ce,Ki.wrapS=jn,Ki.wrapT=jn,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var yc=class{constructor(t={}){let{canvas:e=Ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ci}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=p,d=new Set([zl,Ul,Nl]),m=new Set([ci,hi,ea,dr,Dl,Fl]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,v=[],M=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,T=!1,C=null,I=null,N=null,z=null;this._outputColorSpace=qn;let G=0,V=0,J=null,W=-1,D=null,F=new ae,B=new ae,nt=null,y=new ge(0),k=0,tt=e.width,it=e.height,X=1,j=null,mt=null,ct=new ae(0,0,tt,it),Et=new ae(0,0,tt,it),Ht=!1,Dt=new hr,jt=new ml,Jt=!1,Ot=!1,Kt=new Me,Ue=new Z,le=new ae,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function un(){return J===null?X:1}let q=n;function pi(P,H){return e.getContext(P,H)}let Ve,Ge,yt,fn,qt,te,U,R,$,ut,ot,vt,Mt,rt,at,_t,Ft,O,st,ft,xt,Tt,Rt;try{let P={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),q===null){let H="webgl2";if(q=pi(H,P),q===null)throw pi(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(P){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Wt("WebGLRenderer: "+P.message),P}function Xt(){Ve=new B1(q),Ve.init(),xt=new b_(q,Ve),Ge=new C1(q,Ve,t,xt),yt=new y_(q,Ve),Ge.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),I=q.createFramebuffer(),N=q.createFramebuffer(),z=q.createFramebuffer(),fn=new G1(q),qt=new a_,te=new M_(q,Ve,yt,qt,Ge,xt,fn),U=new O1(A),R=new Vm(q),Tt=new A1(q,R),$=new H1(q,R,fn,Tt),ut=new q1(q,$,R,Tt,fn),O=new W1(q,Ge,te),at=new P1(qt),ot=new r_(A,U,Ve,Ge,Tt,at),vt=new T_(A,qt),Mt=new l_,rt=new p_(Ve),Ft=new T1(A,U,yt,ut,g,o),_t=new __(A,ut,Ge),Rt=new A_(q,fn,Ge,yt),st=new R1(q,Ve,fn),ft=new V1(q,Ve,fn),fn.programs=ot.programs,A.capabilities=Ge,A.extensions=Ve,A.properties=qt,A.renderLists=Mt,A.shadowMap=_t,A.state=yt,A.info=fn}x!==ci&&(L=new $1(x,e.width,e.height,l,s,r));let dt=new yu(A,q);this.xr=dt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let P=Ve.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ve.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(P){P===void 0||P===X||(X=P,this.setSize(tt,it,!1))},this.getSize=function(P){return P.set(tt,it)},this.setSize=function(P,H,et=!0){if(dt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=P,it=H,e.width=Math.floor(P*X),e.height=Math.floor(H*X),et===!0&&(e.style.width=P+"px",e.style.height=H+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(tt*X,it*X).floor()},this.setDrawingBufferSize=function(P,H,et){tt=P,it=H,X=et,e.width=Math.floor(P*et),e.height=Math.floor(H*et),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,H)},this.setEffects=function(P){if(x===ci){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let H=0;H<P.length;H++)if(P[H].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(F)},this.getViewport=function(P){return P.copy(ct)},this.setViewport=function(P,H,et,Y){P.isVector4?ct.set(P.x,P.y,P.z,P.w):ct.set(P,H,et,Y),yt.viewport(F.copy(ct).multiplyScalar(un()).round())},this.getScissor=function(P){return P.copy(Et)},this.setScissor=function(P,H,et,Y){P.isVector4?Et.set(P.x,P.y,P.z,P.w):Et.set(P,H,et,Y),yt.scissor(B.copy(Et).multiplyScalar(un()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(P){yt.setScissorTest(Ht=P)},this.setOpaqueSort=function(P){j=P},this.setTransparentSort=function(P){mt=P},this.getClearColor=function(P){return P.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,et=!0){let Y=0;if(P){let K=!1;if(J!==null){let bt=J.texture.format;K=d.has(bt)}if(K){let bt=J.texture.type,Nt=m.has(bt),St=Ft.getClearColor(),It=Ft.getClearAlpha(),Vt=St.r,Zt=St.g,de=St.b;Nt?(_[0]=Vt,_[1]=Zt,_[2]=de,_[3]=It,q.clearBufferuiv(q.COLOR,0,_)):(w[0]=Vt,w[1]=Zt,w[2]=de,w[3]=It,q.clearBufferiv(q.COLOR,0,w))}else Y|=q.COLOR_BUFFER_BIT}H&&(Y|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Y|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&q.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),L!==null&&L.dispose(),Ft.dispose(),Mt.dispose(),rt.dispose(),te.dispose(),qt.dispose(),U.dispose(),ut.dispose(),$.dispose(),Tt.dispose(),Rt.dispose(),ot.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Mf),dt.removeEventListener("sessionend",bf),js.stop()};function ne(P){P.preventDefault(),su("WebGLRenderer: Context Lost."),T=!0}function Bt(){su("WebGLRenderer: Context Restored."),T=!1;let P=fn.autoReset,H=_t.enabled,et=_t.autoUpdate,Y=_t.needsUpdate,K=_t.type;Xt(),fn.autoReset=P,_t.enabled=H,_t.autoUpdate=et,_t.needsUpdate=Y,_t.type=K}function Ct(P){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function re(P){let H=P.target;H.removeEventListener("dispose",re),sn(H)}function sn(P){Ei(P),qt.remove(P)}function Ei(P){let H=qt.get(P).programs;H!==void 0&&(H.forEach(function(et){ot.releaseProgram(et)}),(P.isShaderMaterial||P.isNodeMaterial)&&ot.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,et,Y,K,bt){H===null&&(H=nn);let Nt=K.isMesh&&K.matrixWorld.determinantAffine()<0,St=J0(P,H,et,Y,K);yt.setMaterial(Y,Nt);let It=et.index,Vt=1;if(Y.wireframe===!0){if(It=$.getWireframeAttribute(et),It===void 0)return;Vt=2}let Zt=et.drawRange,de=et.attributes.position,kt=Zt.start*Vt,he=(Zt.start+Zt.count)*Vt;bt!==null&&(kt=Math.max(kt,bt.start*Vt),he=Math.min(he,(bt.start+bt.count)*Vt)),It!==null?(kt=Math.max(kt,0),he=Math.min(he,It.count)):de!=null&&(kt=Math.max(kt,0),he=Math.min(he,de.count));let Ze=he-kt;if(Ze<0||Ze===1/0)return;Tt.setup(K,Y,St,et,It);let De,Re=st;if(It!==null&&(De=R.get(It),Re=ft,Re.setIndex(De)),K.isMesh)Y.wireframe===!0?(yt.setLineWidth(Y.wireframeLinewidth*un()),Re.setMode(q.LINES)):Re.setMode(q.TRIANGLES);else if(K.isLine){let Ln=Y.linewidth;Ln===void 0&&(Ln=1),yt.setLineWidth(Ln*un()),K.isLineSegments?Re.setMode(q.LINES):K.isLineLoop?Re.setMode(q.LINE_LOOP):Re.setMode(q.LINE_STRIP)}else K.isPoints?Re.setMode(q.POINTS):K.isSprite&&Re.setMode(q.TRIANGLES);if(K.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))Re.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ln=K._multiDrawStarts,Ut=K._multiDrawCounts,Wn=K._multiDrawCount,Se=It?R.get(It).bytesPerElement:1,tr=qt.get(Y).currentProgram.getUniforms();for(let Dn=0;Dn<Wn;Dn++)tr.setValue(q,"_gl_DrawID",Dn),Re.render(Ln[Dn]/Se,Ut[Dn])}else if(K.isInstancedMesh)Re.renderInstances(kt,Ze,K.count);else if(et.isInstancedBufferGeometry){let Ln=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ut=Math.min(et.instanceCount,Ln);Re.renderInstances(kt,Ze,Ut)}else Re.render(kt,Ze)};function yf(P,H,et,Y){C!==null&&P.isNodeMaterial&&C.setObject(Y,P),Jt===!0&&at.setState(P,et,!1),P.transparent===!0&&P.side===on&&P.forceSinglePass===!1?(P.side=$n,P.needsUpdate=!0,va(P,H,Y),P.side=Zi,P.needsUpdate=!0,va(P,H,Y),P.side=on):va(P,H,Y)}this.compile=function(P,H,et=null){et===null&&(et=P),C!==null&&C.renderStart(P,H,et),S=rt.get(et),S.init(H),M.push(S),et.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),P!==et&&P.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),Ot=this.localClippingEnabled,Jt=at.init(this.clippingPlanes,Ot),Jt===!0&&at.setGlobalState(this.clippingPlanes,H),C!==null&&_t.render(S.state.shadowsArray,et,H);let Y=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let bt=K.material;if(bt)if(Array.isArray(bt))for(let Nt=0;Nt<bt.length;Nt++){let St=bt[Nt];yf(St,et,H,K),Y.add(St)}else yf(bt,et,H,K),Y.add(bt)}),S=M.pop(),C!==null&&C.renderEnd(),Y},this.compileAsync=function(P,H,et=null){let Y=this.compile(P,H,et);return new Promise(K=>{function bt(){if(Y.forEach(function(Nt){let It=qt.get(Nt).currentProgram;(It===void 0||It.isReady())&&Y.delete(Nt)}),Y.size===0){K(P);return}setTimeout(bt,10)}Ve.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let eh=null;function Y0(P){eh&&eh(P)}function Mf(){js.stop()}function bf(){js.start()}let js=new op;js.setAnimationLoop(Y0),typeof self<"u"&&js.setContext(self),this.setAnimationLoop=function(P){eh=P,dt.setAnimationLoop(P),P===null?js.stop():js.start()},dt.addEventListener("sessionstart",Mf),dt.addEventListener("sessionend",bf),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C!==null&&C.renderStart(P,H);let et=dt.enabled===!0&&dt.isPresenting===!0,Y=L!==null&&(J===null||et)&&L.begin(A,J);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(H),H=dt.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,H,J),S=rt.get(P,M.length),S.init(H),S.state.textureUnits=te.getTextureUnits(),M.push(S),Kt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?jt.setFromArrayCamera(H):Dt.setFromProjectionMatrix(Kt,gi,H.reversedDepth),Ot=this.localClippingEnabled,Jt=at.init(this.clippingPlanes,Ot),E=Mt.get(P,v.length),E.init(),v.push(E),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Nt=A.xr.getDepthSensingMesh();Nt!==null&&nh(Nt,H,-1/0,A.sortObjects)}nh(P,H,0,A.sortObjects),E.finish(),C!==null&&C.updateLights(S.state.lightsArray),A.sortObjects===!0&&E.sort(j,mt),Le=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Le&&Ft.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),Jt===!0&&at.beginShadows();let K=S.state.shadowsArray;if(_t.render(K,P,H),Jt===!0&&at.endShadows(),(Y&&L.hasRenderPass())===!1){let Nt=E.opaque,St=E.transmissive;if(S.setupLights(),H.isArrayCamera){let It=H.cameras;if(St.length>0)for(let Vt=0,Zt=It.length;Vt<Zt;Vt++){let de=It[Vt];wf(Nt,St,P,de)}Le&&Ft.render(P);for(let Vt=0,Zt=It.length;Vt<Zt;Vt++){let de=It[Vt];Sf(E,P,de,de.viewport)}}else St.length>0&&wf(Nt,St,P,H),Le&&Ft.render(P),Sf(E,P,H)}J!==null&&V===0&&(te.updateMultisampleRenderTarget(J),te.updateRenderTargetMipmap(J)),Y&&L.end(A),P.isScene===!0&&P.onAfterRender(A,P,H),Tt.resetDefaultState(),W=-1,D=null,M.pop(),M.length>0?(S=M[M.length-1],te.setTextureUnits(S.state.textureUnits),Jt===!0&&at.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,C!==null&&C.renderEnd()};function nh(P,H,et,Y){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)et=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)S.pushLight(P),P.castShadow&&S.pushShadow(P);else if(P.isSprite){let Nt=H.isArrayCamera?jt:Dt;if(!P.frustumCulled||P.intersectsFrustum(Nt)){Y&&le.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Kt);let St=ut.update(P),It=P.material;It.visible&&E.push(P,St,It,et,le.z,null,H)}}else if(P.isMesh||P.isLine||P.isPoints){let Nt=H.isArrayCamera?jt:Dt;if(!P.frustumCulled||P.intersectsFrustum(Nt)){let St=ut.update(P),It=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),le.copy(P.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),le.copy(St.boundingSphere.center)),le.applyMatrix4(P.matrixWorld).applyMatrix4(Kt)),Array.isArray(It)){let Vt=St.groups;for(let Zt=0,de=Vt.length;Zt<de;Zt++){let kt=Vt[Zt],he=It[kt.materialIndex];he&&he.visible&&E.push(P,St,he,et,le.z,kt,H)}}else It.visible&&E.push(P,St,It,et,le.z,null,H)}}}let bt=P.children;for(let Nt=0,St=bt.length;Nt<St;Nt++)nh(bt[Nt],H,et,Y)}function Sf(P,H,et,Y){let{opaque:K,transmissive:bt,transparent:Nt}=P;S.setupLightsView(et),Jt===!0&&at.setGlobalState(A.clippingPlanes,et),Y&&yt.viewport(F.copy(Y)),K.length>0&&Ao(K,H,et),bt.length>0&&Ao(bt,H,et),Nt.length>0&&Ao(Nt,H,et),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function wf(P,H,et,Y){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let kt=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new je(1,1,{generateMipmaps:!0,type:kt?Rn:ci,minFilter:Zn,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let bt=S.state.transmissionRenderTarget[Y.id],Nt=Y.viewport||F;bt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);let St=A.getRenderTarget(),It=A.getActiveCubeFace(),Vt=A.getActiveMipmapLevel();A.setRenderTarget(bt),A.getClearColor(y),k=A.getClearAlpha(),k<1&&A.setClearColor(16777215,.5),A.clear(),Le&&Ft.render(et);let Zt=A.toneMapping;A.toneMapping=vi;let de=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),Jt===!0&&at.setGlobalState(A.clippingPlanes,Y),Ao(P,et,Y),te.updateMultisampleRenderTarget(bt),te.updateRenderTargetMipmap(bt),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let he=0,Ze=H.length;he<Ze;he++){let De=H[he],{object:Re,geometry:Ln,material:Ut,group:Wn}=De;if(Ut.side===on&&Re.layers.test(Y.layers)){let Se=Ut.side;Ut.side=$n,Ut.needsUpdate=!0,Ef(Re,et,Y,Ln,Ut,Wn),Ut.side=Se,Ut.needsUpdate=!0,kt=!0}}kt===!0&&(te.updateMultisampleRenderTarget(bt),te.updateRenderTargetMipmap(bt))}A.setRenderTarget(St,It,Vt),A.setClearColor(y,k),de!==void 0&&(Y.viewport=de),A.toneMapping=Zt}function Ao(P,H,et){let Y=H.isScene===!0?H.overrideMaterial:null;for(let K=0,bt=P.length;K<bt;K++){let Nt=P[K],{object:St,geometry:It,group:Vt}=Nt,Zt=Nt.material;Zt.allowOverride===!0&&Y!==null&&(Zt=Y),St.layers.test(et.layers)&&Ef(St,H,et,It,Zt,Vt)}}function Ef(P,H,et,Y,K,bt){C!==null&&K.isNodeMaterial&&C.setObject(P,K),P.onBeforeRender(A,H,et,Y,K,bt),P.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(A,H,et,Y,P,bt),K.transparent===!0&&K.side===on&&K.forceSinglePass===!1?(K.side=$n,K.needsUpdate=!0,A.renderBufferDirect(et,H,Y,K,P,bt),K.side=Zi,K.needsUpdate=!0,A.renderBufferDirect(et,H,Y,K,P,bt),K.side=on):A.renderBufferDirect(et,H,Y,K,P,bt),P.onAfterRender(A,H,et,Y,K,bt)}function Tf(P){let H=0;for(let et of P)et.texture!==null&&H++;return H}function va(P,H,et){H.isScene!==!0&&(H=nn);let Y=qt.get(P),K=S.state.lights,bt=S.state.shadowsArray,Nt=K.state.version,St=ot.getParameters(P,K.state,bt,H,et,S.state.lightProbeGridArray),It=ot.getProgramCacheKey(St),Vt=Y.programs;Y.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let Zt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Y.envMap=U.get(P.envMap||Y.environment,Zt),Y.envMapRotation=Y.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Vt===void 0&&(P.addEventListener("dispose",re),Vt=new Map,Y.programs=Vt,Y.programVariants=new Map);let de=Vt.get(It);if(de!==void 0){if(Y.currentProgram===de&&Y.lightsStateVersion===Nt)return Rf(P,St),de}else St.uniforms=ot.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,et,St),P.onBeforeCompile(St,A),de=ot.acquireProgram(St,It),Vt.set(It,de),Y.uniforms=St.uniforms;let kt=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(kt.clippingPlanes=at.uniform),Rf(P,St),Y.needsLights=Q0(P),Y.lightsStateVersion=Nt,Y.needsLights&&(kt.ambientLightColor.value=K.state.ambient,kt.sunLights.value=K.state.sun,kt.sunLightShadows.value=K.state.sunShadow,kt.directionalLights.value=K.state.directional,kt.directionalLightShadows.value=K.state.directionalShadow,kt.spotLights.value=K.state.spot,kt.spotLightShadows.value=K.state.spotShadow,kt.rectAreaLights.value=K.state.rectArea,kt.ltc_1.value=K.state.rectAreaLTC1,kt.ltc_2.value=K.state.rectAreaLTC2,kt.pointLights.value=K.state.point,kt.pointLightShadows.value=K.state.pointShadow,kt.hemisphereLights.value=K.state.hemi,kt.sunShadowMatrix.value=K.state.sunShadowMatrix,kt.sunShadowCascade.value=K.state.sunShadowCascade,kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,kt.spotLightMatrix.value=K.state.spotLightMatrix,kt.spotLightMap.value=K.state.spotLightMap,kt.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=Tf(S.state.lightProbeGridArray),Y.currentProgram=de,Y.uniformsList=null,de}function Z0(P,H,et,Y,K){let bt=qt.get(P),Nt=bt.currentProgram.id+","+Y+","+K,St=bt.programVariants.get(Nt);return St===void 0?(St=va(P,H,et),bt.programVariants.set(Nt,St)):(bt.currentProgram=St,bt.uniformsList=null,bt.outputColorSpace=Y,bt.toneMapping=K),St}function Af(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=na.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Rf(P,H){let et=qt.get(P);et.outputColorSpace=H.outputColorSpace,et.batching=H.batching,et.batchingColor=H.batchingColor,et.instancing=H.instancing,et.instancingColor=H.instancingColor,et.instancingMorph=H.instancingMorph,et.skinning=H.skinning,et.morphTargets=H.morphTargets,et.morphNormals=H.morphNormals,et.morphColors=H.morphColors,et.morphTargetsCount=H.morphTargetsCount,et.numClippingPlanes=H.numClippingPlanes,et.numIntersection=H.numClipIntersection,et.vertexAlphas=H.vertexAlphas,et.vertexTangents=H.vertexTangents,et.toneMapping=H.toneMapping}function J0(P,H,et,Y,K){H.isScene!==!0&&(H=nn),te.resetTextureUnits();let bt=H.fog,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,St=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:pe.workingColorSpace,It=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Vt=U.get(Y.envMap||Nt,It),Zt=Y.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,de=!!et.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),kt=!!et.morphAttributes.position,he=!!et.morphAttributes.normal,Ze=!!et.morphAttributes.color,De=vi;Y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(De=A.toneMapping);let Re=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ln=Re!==void 0?Re.length:0,Ut=qt.get(Y),Wn=S.state.lights;if(Jt===!0&&(Ot===!0||P!==D)){let ze=P===D&&Y.id===W;at.setState(Y,P,ze)}let Se=!1,tr=!1;Y.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Wn.state.version||K.isBatchedMesh&&Ut.batching===!1||!K.isBatchedMesh&&Ut.batching===!0||K.isBatchedMesh&&Ut.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ut.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ut.instancing===!1||!K.isInstancedMesh&&Ut.instancing===!0||K.isSkinnedMesh&&Ut.skinning===!1||!K.isSkinnedMesh&&Ut.skinning===!0||K.isInstancedMesh&&Ut.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ut.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ut.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ut.instancingMorph===!1&&K.morphTexture!==null||Ut.envMap!==Vt||Y.fog===!0&&Ut.fog!==bt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==Zt||Ut.vertexTangents!==de||Ut.morphTargets!==kt||Ut.morphNormals!==he||Ut.morphColors!==Ze||Ut.morphTargetsCount!==Ln||Ut.numLightProbeGrids!==Tf(S.state.lightProbeGridArray)?Se=!0:(Ut.outputColorSpace!==St||Ut.toneMapping!==De)&&(tr=!0):(Se=!0,Ut.__version=Y.version);let Dn=Ut.currentProgram;(Se===!0||tr===!0)&&(Dn=tr===!0?Z0(Y,H,K,St,De):va(Y,H,K),C&&Y.isNodeMaterial&&C.onUpdateProgram(Y,Dn,Ut));let Ro=!1,Is=!1,er=!1,_e=Dn.getUniforms(),bn=Ut.uniforms;if(yt.useProgram(Dn.program)&&(Ro=!0,Is=!0,er=!0),Y.id!==W&&(W=Y.id,Is=!0),Ro||D!==P){yt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),_e.setValue(q,"projectionMatrix",P.projectionMatrix),_e.setValue(q,"viewMatrix",P.matrixWorldInverse);let dn=_e.map.cameraPosition;dn!==void 0&&dn.setValue(q,Ue.setFromMatrixPosition(P.matrixWorld)),Ge.logarithmicDepthBuffer&&_e.setValue(q,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&_e.setValue(q,"isOrthographic",P.isOrthographicCamera===!0),D!==P&&(D=P,Is=!0,er=!0)}if(Ut.needsLights&&(Wn.state.sunShadowMap.length>0&&_e.setValue(q,"sunShadowMap",Wn.state.sunShadowMap,te),Wn.state.directionalShadowMap.length>0&&_e.setValue(q,"directionalShadowMap",Wn.state.directionalShadowMap,te),Wn.state.spotShadowMap.length>0&&_e.setValue(q,"spotShadowMap",Wn.state.spotShadowMap,te),Wn.state.pointShadowMap.length>0&&_e.setValue(q,"pointShadowMap",Wn.state.pointShadowMap,te)),K.isSkinnedMesh){_e.setOptional(q,K,"bindMatrix"),_e.setOptional(q,K,"bindMatrixInverse");let ze=K.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),_e.setValue(q,"boneTexture",ze.boneTexture,te))}K.isBatchedMesh&&(_e.setOptional(q,K,"batchingTexture"),_e.setValue(q,"batchingTexture",K._matricesTexture,te),_e.setOptional(q,K,"batchingIdTexture"),_e.setValue(q,"batchingIdTexture",K._indirectTexture,te),_e.setOptional(q,K,"batchingColorTexture"),K._colorsTexture!==null&&_e.setValue(q,"batchingColorTexture",K._colorsTexture,te));let Ti=et.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&O.update(K,et,Dn),(Is||Ut.receiveShadow!==K.receiveShadow)&&(Ut.receiveShadow=K.receiveShadow,_e.setValue(q,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(bn.envMapIntensity.value=H.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=C_()),Is){if(_e.setValue(q,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&K0(bn,er),bt&&Y.fog===!0&&vt.refreshFogUniforms(bn,bt),vt.refreshMaterialUniforms(bn,Y,X,it,S.state.transmissionRenderTarget[P.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let ze=b,dn=0;for(let Bi of S.state.lightProbeGridArray)Bi.texture!==null&&(ze.textures[dn]=Bi.texture,ze.min[dn]=Bi.boundingBox.min,ze.max[dn]=Bi.boundingBox.max,ze.resolution[dn]=Bi.resolution,ze.intensity[dn]=Bi.intensity,dn++);for(let Bi in ze)ze[Bi].length=dn;bn.probesSH.value=ze.textures,bn.probesMin.value=ze.min,bn.probesMax.value=ze.max,bn.probesResolution.value=ze.resolution,bn.probesIntensity.value=ze.intensity}na.upload(q,Af(Ut),bn,te)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(na.upload(q,Af(Ut),bn,te),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&_e.setValue(q,"center",K.center),_e.setValue(q,"modelViewMatrix",K.modelViewMatrix),_e.setValue(q,"normalMatrix",K.normalMatrix),_e.setValue(q,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){let ze=Y.uniformsGroups;for(let dn=0,Bi=ze.length;dn<Bi;dn++){let Pf=ze[dn];Rt.update(Pf,Dn),Rt.bind(Pf,Dn)}}return Dn}function K0(P,H){P.ambientLightColor.needsUpdate=H,P.sunLights.needsUpdate=H,P.sunLightShadows.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function Q0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(P,H,et){let Y=qt.get(P);Y.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),qt.get(P.texture).__webglTexture=H,qt.get(P.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:et,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let et=qt.get(P);et.__webglFramebuffer=H,et.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,et=0){J=P,G=H,V=et;let Y=null,K=!1,bt=!1;if(P){let St=qt.get(P);if(St.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(q.FRAMEBUFFER,St.__webglFramebuffer),F.copy(P.viewport),B.copy(P.scissor),nt=P.scissorTest,yt.viewport(F),yt.scissor(B),yt.setScissorTest(nt),W=-1;return}else if(St.__webglFramebuffer===void 0)te.setupRenderTarget(P);else if(St.__hasExternalTextures)te.rebindTextures(P,qt.get(P.texture).__webglTexture,qt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Zt=P.depthTexture;if(St.__boundDepthTexture!==Zt){if(Zt!==null&&qt.has(Zt)&&(P.width!==Zt.image.width||P.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(P)}}let It=P.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(bt=!0);let Vt=qt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Vt[H])?Y=Vt[H][et]:Y=Vt[H],K=!0):P.samples>0&&te.useMultisampledRTT(P)===!1?Y=qt.get(P).__webglMultisampledFramebuffer:Array.isArray(Vt)?Y=Vt[et]:Y=Vt,F.copy(P.viewport),B.copy(P.scissor),nt=P.scissorTest}else F.copy(ct).multiplyScalar(X).round(),B.copy(Et).multiplyScalar(X).round(),nt=Ht;if(et!==0&&(Y=I),yt.bindFramebuffer(q.FRAMEBUFFER,Y)&&yt.drawBuffers(P,Y),yt.viewport(F),yt.scissor(B),yt.setScissorTest(nt),K){let St=qt.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,St.__webglTexture,et)}else if(bt){let St=H;for(let It=0;It<P.textures.length;It++){let Vt=qt.get(P.textures[It]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+It,Vt.__webglTexture,et,St)}}else if(P!==null&&et!==0){let St=qt.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,St.__webglTexture,et)}W=-1};function Cf(P){let H=qt.get(P);return(H.__readFormat!==P.format||H.__readType!==P.type)&&(H.__readFormat=P.format,H.__readType=P.type,H.__formatReadable=Ge.textureFormatReadable(P.format),H.__typeReadable=Ge.textureTypeReadable(P.type)),H}this.readRenderTargetPixels=function(P,H,et,Y,K,bt,Nt,St=0){if(!(P&&P.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=qt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt]),Array.isArray(It)&&(It=It[0]),It){let Vt=yt.getBoundFramebuffer(q.READ_FRAMEBUFFER);yt.bindFramebuffer(q.READ_FRAMEBUFFER,It);try{let Zt=P.textures[St],de=Zt.format,kt=Zt.type;P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+St);let he=Cf(Zt);if(he.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-Y&&et>=0&&et<=P.height-K&&q.readPixels(H,et,Y,K,xt.convert(de),xt.convert(kt),bt)}finally{yt.bindFramebuffer(q.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(P,H,et,Y,K,bt,Nt,St=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=qt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt]),Array.isArray(It)&&(It=It[0]),It)if(H>=0&&H<=P.width-Y&&et>=0&&et<=P.height-K){let Vt=yt.getBoundFramebuffer(q.READ_FRAMEBUFFER);yt.bindFramebuffer(q.READ_FRAMEBUFFER,It);let Zt=P.textures[St],de=Zt.format,kt=Zt.type;P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+St);let he=Cf(Zt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ze),q.bufferData(q.PIXEL_PACK_BUFFER,bt.byteLength,q.STREAM_READ),q.readPixels(H,et,Y,K,xt.convert(de),xt.convert(kt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(q.READ_FRAMEBUFFER,Vt);let De=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Fd(q,De,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ze),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,bt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ze),q.deleteSync(De),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,et=0){let Y=Math.pow(2,-et),K=Math.floor(P.image.width*Y),bt=Math.floor(P.image.height*Y),Nt=H!==null?H.x:0,St=H!==null?H.y:0;te.setTexture2D(P,0),yt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,et,0,0,Nt,St,K,bt),yt.unbindTexture()},this.copyTextureToTexture=function(P,H,et=null,Y=null,K=0,bt=0){let Nt,St,It,Vt,Zt,de,kt,he,Ze,De=P.isCompressedTexture?P.mipmaps[bt]:P.image;if(et!==null)Nt=et.max.x-et.min.x,St=et.max.y-et.min.y,It=et.isBox3?et.max.z-et.min.z:1,Vt=et.min.x,Zt=et.min.y,de=et.isBox3?et.min.z:0;else{let _e=Math.pow(2,-K);Nt=Math.floor(P.width*_e),St=Math.floor(P.height*_e),P.isDataArrayTexture?It=De.depth:P.isData3DTexture?It=Math.floor(De.depth*_e):It=1,Vt=0,Zt=0,de=0}Y!==null?(kt=Y.x,he=Y.y,Ze=Y.z):(kt=0,he=0,Ze=0);let Re=xt.convert(H.format),Ln=xt.convert(H.type),Ut;H.isData3DTexture?(te.setTexture3D(H,0),Ut=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(te.setTexture2DArray(H,0),Ut=q.TEXTURE_2D_ARRAY):(te.setTexture2D(H,0),Ut=q.TEXTURE_2D),yt.activeTexture(q.TEXTURE0),yt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),yt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),yt.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);let Wn=yt.getParameter(q.UNPACK_ROW_LENGTH),Se=yt.getParameter(q.UNPACK_IMAGE_HEIGHT),tr=yt.getParameter(q.UNPACK_SKIP_PIXELS),Dn=yt.getParameter(q.UNPACK_SKIP_ROWS),Ro=yt.getParameter(q.UNPACK_SKIP_IMAGES);yt.pixelStorei(q.UNPACK_ROW_LENGTH,De.width),yt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,De.height),yt.pixelStorei(q.UNPACK_SKIP_PIXELS,Vt),yt.pixelStorei(q.UNPACK_SKIP_ROWS,Zt),yt.pixelStorei(q.UNPACK_SKIP_IMAGES,de);let Is=P.isDataArrayTexture||P.isData3DTexture,er=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let _e=qt.get(P),bn=qt.get(H),Ti=qt.get(_e.__renderTarget),ze=qt.get(bn.__renderTarget);yt.bindFramebuffer(q.READ_FRAMEBUFFER,Ti.__webglFramebuffer),yt.bindFramebuffer(q.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let dn=0;dn<It;dn++)Is&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qt.get(P).__webglTexture,K,de+dn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qt.get(H).__webglTexture,bt,Ze+dn)),q.blitFramebuffer(Vt,Zt,Vt+Nt,Zt+St,kt,he,kt+Nt,he+St,q.DEPTH_BUFFER_BIT,q.NEAREST);yt.bindFramebuffer(q.READ_FRAMEBUFFER,null),yt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||qt.has(P)){let _e=qt.get(P),bn=qt.get(H);yt.bindFramebuffer(q.READ_FRAMEBUFFER,N),yt.bindFramebuffer(q.DRAW_FRAMEBUFFER,z);for(let Ti=0;Ti<It;Ti++)Is?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,_e.__webglTexture,K,de+Ti):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,_e.__webglTexture,K),er?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,bn.__webglTexture,bt,Ze+Ti):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,bn.__webglTexture,bt),K!==0?q.blitFramebuffer(Vt,Zt,Vt+Nt,Zt+St,kt,he,kt+Nt,he+St,q.COLOR_BUFFER_BIT,q.NEAREST):er?q.copyTexSubImage3D(Ut,bt,kt,he,Ze+Ti,Vt,Zt,Nt,St):q.copyTexSubImage2D(Ut,bt,kt,he,Vt,Zt,Nt,St);yt.bindFramebuffer(q.READ_FRAMEBUFFER,null),yt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else er?P.isDataTexture||P.isData3DTexture?q.texSubImage3D(Ut,bt,kt,he,Ze,Nt,St,It,Re,Ln,De.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(Ut,bt,kt,he,Ze,De.width,De.height,It,Re,De.data):q.texSubImage3D(Ut,bt,kt,he,Ze,Nt,St,It,Re,Ln,De):P.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,bt,kt,he,Nt,St,Re,Ln,De.data):P.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,bt,kt,he,De.width,De.height,Re,De.data):q.texSubImage2D(q.TEXTURE_2D,bt,kt,he,Nt,St,Re,Ln,De);yt.pixelStorei(q.UNPACK_ROW_LENGTH,Wn),yt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Se),yt.pixelStorei(q.UNPACK_SKIP_PIXELS,tr),yt.pixelStorei(q.UNPACK_SKIP_ROWS,Dn),yt.pixelStorei(q.UNPACK_SKIP_IMAGES,Ro),bt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(Ut),yt.unbindTexture()},this.initRenderTarget=function(P){qt.get(P).__webglFramebuffer===void 0&&te.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?te.setTextureCube(P,0):P.isData3DTexture?te.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?te.setTexture2DArray(P,0):te.setTexture2D(P,0),yt.unbindTexture()},this.resetState=function(){G=0,V=0,J=null,yt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var fi=.011111111111111112,bu=8,Yt=0,Lt=1.65;var P_=.25,Ec=5,we=[{k:"stone",tab:1,c:3,n:"\uB3CC",w:"\uBB3C\uC0B4\uC744 \uB9C9\uACE0 \uBCBD\uC744 \uC9C0\uCF1C\uC694",r:.24,up:1},{k:"tetra",tab:1,c:5,n:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC",w:"\uD30C\uB3C4\uB97C \uBD80\uC234\uC11C \uD798\uC744 \uBE7C\uC694",r:.28,up:1},{k:"fence",tab:1,c:4,n:"\uB098\uBB34\uD310",w:"\uD070 \uD30C\uB3C4\uB97C \uB9C9\uC544\uC694. \uC624\uB798 \uB9DE\uC73C\uBA74 \uBD80\uB7EC\uC838\uC694",r:.1,up:1},{k:"tower",tab:1,c:3,n:"\uBAA8\uB798\uD0D1",w:"\uC591\uB3D9\uC774\uB85C \uCC0D\uC740 \uB2E8\uB2E8\uD55C \uD0D1\uC774\uC5D0\uC694",r:.26},{k:"coral",tab:1,c:4,n:"\uC0B0\uD638",w:"\uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC790\uB77C\uC11C \uD30C\uB3C4\uB97C \uC57D\uD558\uAC8C \uD574\uC694",r:.3,up:1},{k:"sponge",tab:1,c:4,n:"\uC2A4\uD380\uC9C0",w:"\uACE0\uC778 \uBB3C\uC744 \uCB49\uCB49 \uBE68\uC544\uB4E4\uC5EC\uC694",r:.26,up:1},{k:"duck",tab:1,c:6,n:"\uC624\uB9AC \uD29C\uBE0C",w:"\uBB3C\uC774 \uCC28\uBA74 \uAC19\uC774 \uB5A0\uC62C\uB77C \uB9C9\uC544\uC694",r:.2,up:1},{k:"penguin",tab:2,c:9,n:"\uD3AD\uADC4",w:"\uBC00\uB824\uC628 \uBB3C\uC744 \uC5BC\uB824 \uC5BC\uC74C\uBCBD\uC744 \uB9CC\uB4E4\uC5B4\uC694",r:.24,up:1},{k:"whale",tab:2,c:12,n:"\uC544\uAE30 \uACE0\uB798",w:"\uBC14\uB2E4\uC5D0 \uB450\uBA74 \uD30C\uB3C4\uB97C \uC0BC\uCF30\uB2E4 \uBFDC\uC5B4\uC694",r:.55,up:1,sea:!0},{k:"turtle",tab:2,c:8,n:"\uAC70\uBD81\uC774",w:"\uB3CC\uC544\uB2E4\uB2C8\uBA70 \uB0AE\uC544\uC9C4 \uBCBD\uC744 \uACE0\uCCD0\uC694",r:.3,up:1},{k:"squid",tab:2,c:9,n:"\uBB38\uC5B4",w:"\uB2E4\uB9AC\uB85C \uAC8C\uB97C \uBD99\uC7A1\uC544 \uB358\uC838\uC694",r:.34,up:1},{k:"gull",tab:2,c:8,n:"\uAC08\uB9E4\uAE30",w:"\uD558\uB298\uC5D0\uC11C \uAC8C\uB97C \uB09A\uC544\uCC44\uC694",r:0,free:!0},{k:"pit",tab:3,c:3,n:"\uAD6C\uB369\uC774",w:"\uB9DB\uC788\uB294 \uB0C4\uC0C8\uB85C \uAC8C\uB97C \uBD88\uB7EC \uC3D9 \uBE60\uB728\uB824\uC694",r:.26,up:1},{k:"clam",tab:3,c:6,n:"\uBB3C\uCD1D\uC870\uAC1C",w:"\uB2E4\uAC00\uC624\uB294 \uAC8C\uC5D0\uAC8C \uBB3C\uC744 \uC3F4\uC694",r:.24,up:1},{k:"lamp",tab:3,c:3,n:"\uB4F1\uBD88",w:"\uBC24\uC744 \uBC1D\uD788\uACE0 \uAC8C\uB97C \uB290\uB9AC\uAC8C \uD574\uC694",r:.16,up:1},{k:"pearl",tab:3,c:6,n:"\uC9C4\uC8FC\uC870\uAC1C",w:"6\uCD08\uB9C8\uB2E4 \uC870\uAC1C\uB97C \uB9CC\uB4E4\uC5B4\uC694",r:.24,up:1},{k:"mend",tab:4,c:5,n:"\uC131 \uACE0\uCE58\uAE30",w:"\uC131 \uC804\uCCB4\uB97C \uC870\uAE08\uC529 \uACE0\uCCD0\uC694",r:0,free:!0},{k:"bubble",tab:4,c:8,n:"\uBE44\uB217\uBC29\uC6B8",w:"9\uCD08 \uB3D9\uC548 \uC131\uC744 \uBB3C\uC5D0\uC11C \uC9C0\uCF1C\uC694",r:0,free:!0},{k:"ebb",tab:4,c:10,n:"\uC370\uBB3C",w:"18\uCD08 \uB3D9\uC548 \uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694",r:0,free:!0},{k:"net",tab:0,c:4,n:"\uD574\uCD08 \uADF8\uBB3C",w:"\uBAA8\uB798\uB97C \uAF49 \uBD99\uC7A1\uC544 \uC4F8\uB824 \uAC00\uC9C0 \uC54A\uAC8C \uD574\uC694",r:.3,up:1},{k:"reed",tab:0,c:3,n:"\uAC2F\uD480",w:"\uBFCC\uB9AC\uB85C \uBAA8\uB798\uB97C \uBD99\uC7A1\uACE0 \uC870\uAE08\uC529 \uB2E4\uC2DC \uC313\uC544\uC694",r:.18,up:1},{k:"sun",tab:4,c:7,n:"\uD587\uC0B4",w:"\uBAA8\uB4E0 \uBCBD\uC744 \uD55C \uBC88\uC5D0 \uB2E8\uB2E8\uD558\uAC8C \uAD73\uD600\uC694",r:0,free:!0},{k:"surf",tab:5,c:7,n:"\uD070 \uD30C\uB3C4",w:"\uC0C1\uB300 \uC131\uC5D0 \uD070 \uD30C\uB3C4\uB97C \uBCF4\uB0B4\uC694",r:0,free:!0},{k:"trio",tab:5,c:7,n:"\uC5F0\uC18D \uD30C\uB3C4",w:"\uD30C\uB3C4 \uC138 \uAC1C\uB97C \uC787\uB2EC\uC544 \uBCF4\uB0B4\uC694",r:0,free:!0},{k:"gang",tab:5,c:5,n:"\uAC8C \uB5BC",w:"\uAC8C \uB124 \uB9C8\uB9AC\uAC00 \uC0C1\uB300 \uC131\uC73C\uB85C \uBAB0\uB824\uAC00\uC694",r:0,free:!0},{k:"rain",tab:5,c:6,n:"\uC18C\uB098\uAE30",w:"\uBE44\uB97C \uB0B4\uB824\uC11C \uC0C1\uB300 \uBCBD\uC744 \uBB34\uB974\uAC8C \uD574\uC694",r:0,free:!0},{k:"ink",tab:5,c:4,n:"\uBA39\uBB3C",w:"\uC0C1\uB300 \uD654\uBA74\uC5D0 \uBA39\uBB3C\uC744 \uBFCC\uB824\uC694",r:0,free:!0},{k:"thief",tab:5,c:4,n:"\uAC08\uB9E4\uAE30 \uB3C4\uB451",w:"\uC0C1\uB300 \uC870\uAC1C\uB97C \uD6D4\uCCD0\uC11C \uAC00\uC838\uC640\uC694",r:0,free:!0},{k:"mirror",tab:5,c:5,n:"\uAC70\uC6B8\uC870\uAC1C",w:"\uB2E4\uC74C\uC5D0 \uC624\uB294 \uACF5\uACA9\uC744 \uADF8\uB300\uB85C \uB3CC\uB824\uC918\uC694",r:0,free:!0}],vp=i=>{let t=0;for(let e=0;e+1<i.length;e++)t+=Math.sqrt((i[e+1][0]-i[e][0])*(i[e+1][0]-i[e][0])+(i[e+1][1]-i[e][1])*(i[e+1][1]-i[e][1]));return t},xr=i=>Math.max(1,Math.ceil(vp(i)/.5-.12)),ys=i=>.5+.15*i,no=i=>Math.ceil(we[i.i].c*(.7+.4*i.lv)),_p={small:"\uBCBD\uC744 \uC774\uC5B4 \uB450\uBA74 \uCDA9\uBD84\uD574\uC694",plain:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC\uC640 \uC0B0\uD638\uAC00 \uC88B\uC544\uC694",twin:"\uD3AD\uADC4\uC774 \uC88B\uC544\uC694",left:"\uC624\uB978\uCABD\uC744 \uB192\uAC8C \uC313\uC544\uC694",right:"\uC67C\uCABD\uC744 \uB192\uAC8C \uC313\uC544\uC694",swell:"\uC2A4\uD380\uC9C0\uC640 \uACE0\uB798\uAC00 \uC88B\uC544\uC694",three:"\uD3AD\uADC4\uACFC \uC624\uB9AC \uD29C\uBE0C\uAC00 \uC88B\uC544\uC694",cross:"\uC591\uC606\uC744 \uB192\uAC8C \uC313\uC544\uC694",king:"\uACE0\uB798\uC640 \uBE44\uB217\uBC29\uC6B8\uC774 \uC88B\uC544\uC694",more:"\uBC14\uB2E4\uAC00 \uC810\uC810 \uB192\uC544\uC838\uC694"},Di=Object.fromEntries(we.map((i,t)=>[i.k,t])),wn=(i,t,e)=>i<t?t:i>e?e:i,kn=i=>(i- -4.5)/.0625+.5,On=i=>(i- -8)/.0625+.5,gn=(i,t)=>wn(Math.floor(On(t)+.5),1,192)*146+wn(Math.floor(kn(i)+.5),1,144),io=i=>{let t=()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};return t.at=e=>e===void 0?i:i=e,t},Sc=(i,t,e)=>{let n=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},ji=i=>i*i*(3-2*i),eo=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=ji(i-n),a=ji(t-s);return(Sc(n,s,e)*(1-r)+Sc(n+1,s,e)*r)*(1-a)+(Sc(n,s+1,e)*(1-r)+Sc(n+1,s+1,e)*r)*a},I_=(i,t,e)=>{let n=t<-1.5?-.02+(t+1.5)*.062:t<1.4?-.02+(t+1.5)*.074:t<2.6?.1946+(t-1.4)*.052:.257+(t-2.6)*.125,s=wn((t+3)/3,0,1);return n+=(eo(i*.42+9,t*.2,e)-.5)*.05*s+(eo(i*1.1,t*.8,e+1)-.5)*.022*s+(eo(i*.5,t*.5,e+3)-.5)*.05*(1-s),n},Su=[{k:"keep",x:0,z:.02,r:.4,H:1.45,w:.3,hard:1.9},{k:"tower",x:-.82,z:-.7,r:.25,H:.98,w:.11,hard:1.1},{k:"tower",x:.82,z:-.7,r:.25,H:.98,w:.11,hard:1.1},{k:"tower",x:-.82,z:.72,r:.25,H:.98,w:.1,hard:1.1},{k:"tower",x:.82,z:.72,r:.25,H:.98,w:.1,hard:1.1},{k:"gate",x:0,z:-.72,x1:-.6,x2:.6,t:.22,H:.64,w:.08,hard:.95},{k:"wall",x:-.82,z:.01,z1:-.48,z2:.5,t:.2,H:.56,w:.06,hard:.85},{k:"wall",x:.82,z:.01,z1:-.48,z2:.5,t:.2,H:.56,w:.06,hard:.85},{k:"wall",x:0,z:.7,x1:-.6,x2:.6,t:.2,H:.56,w:.08,hard:.85}],_s=(i,t,e)=>{if(i.r)return Math.sqrt((t-i.x)*(t-i.x)+(e-i.z)*(e-i.z))-i.r;let n=i.x1!==void 0?Math.max(i.x1-t,t-i.x2):Math.abs(t-i.x)-i.t/2,s=i.z1!==void 0?Math.max(i.z1-e,e-i.z2):Math.abs(e-i.z)-i.t/2,r=Math.max(n,0),a=Math.max(s,0);return r||a?Math.sqrt(r*r+a*a):Math.max(n,s)},Mu=i=>(i=1+i*i,1/(i*i)),wu={small:"\uC794\uC794\uD55C \uD30C\uB3C4",plain:"\uBCF4\uD1B5 \uD30C\uB3C4",twin:"\uC5F0\uB2EC\uC544 \uB450 \uBC88",left:"\uC624\uB978\uCABD\uC5D0\uC11C",right:"\uC67C\uCABD\uC5D0\uC11C",swell:"\uAE38\uACE0 \uD070 \uB108\uC6B8",three:"\uC5F0\uB2EC\uC544 \uC138 \uBC88",cross:"\uC591\uCABD\uC5D0\uC11C",king:"\uC655\uD30C\uB3C4",more:"\uC5F0\uC7A5\uC804 \uD30C\uB3C4"};async function yp(i){let t=typeof i=="string"?await(await fetch(i)).arrayBuffer():i,e=await WebAssembly.compile(t);return()=>{let n=new WebAssembly.Instance(e).exports,s=n.memory.buffer,r=a=>new Float32Array(s,n.field(a),28324);return{x:n,b0:r(0),b:r(1),o:r(2),h:r(3),u:r(4),v:r(5),s:r(6),m:r(7),k:r(8),r:r(9),f:r(10),hit:r(11),sp:r(12),Z:r(13),e:r(14),P:r(15),Q:r(16),dr:r(17),ar:r(18),in:new Float32Array(s,n.shore(),146),half:new Uint16Array(s,n.halves(),27648*8)}}}var wc=["b0","b","o","h","u","v","s","m","k","r","f","hit","sp","P","Q","dr","ar"],L_=["peb","grown","n","tide","wave","items","shells","crabs","blocks","gems","no","hp","done","won","fell","high","end","spawn","ebb","dome"],Hs=[{hp:2,v:.46,dig:.005,pay:1,s:1},{hp:5,v:.3,dig:.007,pay:2,s:1.12},{hp:26,v:.25,dig:.02,pay:8,s:2.7}],D_=[.52,.55,1,.85],ra=1.56,mr=3,F_=45,N_=3.4,ts=class{constructor({sea:t,seed:e=1,humans:n=1,bots:s=0,me:r=0,level:a=1,vs:l=!1}){let o=this.s=t(),c=this.r=io(e);this.rs=c.at,Object.assign(this,{seed:e,humans:n,me:r,level:a,n:0,upTo:1/0,events:[],q:[],done:!1,won:!1,quiet:!1,tide:-.04,wave:-1,items:[],shells:[],crabs:[],blocks:[],gems:[],peb:[],spawn:[],ebb:0,dome:0,no:0,hp:1,vs:l,ver:0,rain:0,mirror:0,thief:null,foeT:0,people:l?1:n+s}),o.x.set(0,.94+.06*a);let h=e%9973;for(let f=0;f<194;f++)for(let u=0;u<146;u++){let p=-4.5+(u-.5)*.0625,g=-8+(f-.5)*.0625,x=f*146+u,d=I_(p,g,h),m=Math.sqrt((p-Yt)*(p-Yt)+(g-Lt)*(g-Lt)*1.1),_=ji(wn((1.75-m)/.55,0,1));d+=.1*_,o.b0[x]=o.b[x]=d,o.o[x]=-9,o.h[x]=Math.max(0,this.tide-d);let w=ji(wn((d-.02)/.16,0,1));o.k[x]=.86-.24*w,o.m[x]=1-.9*ji(wn((d+.02)/.17,0,1)),o.r[x]=.08+.8*w}this.parts=Su.map((f,u)=>({...f,i:u,hp:1,base:0,ring:[],in:[],wet:-9,hurt:0}));for(let f of this.parts){let u=[];for(let g=1;g<=192;g++)for(let x=1;x<=144;x++){let d=-4.5+(x-.5)*.0625-Yt,m=-8+(g-.5)*.0625-Lt;if(Math.abs(d)>1.4||Math.abs(m)>1.4)continue;let _=_s(f,d,m);_<.02?f.in.push(g*146+x):_<.085&&u.push(g*146+x)}let p=0;for(let g of f.in)p+=o.b[g];f.base=p/f.in.length,f.ring=u}for(let f of this.parts)f.ring=f.ring.filter(u=>!this.parts.some(p=>p!==f&&p.in.includes(u)));this.stand(),this.p=Array.from({length:bu},(f,u)=>({id:u,on:l?u===r:u<n+s,human:u<n,x:Yt+(u%4-1.5)*.9,z:Lt-1.9-.5*(u>>2),t:0,act:!1,jobs:[],cur:null,shells:7,pay:0,found:0,score:0,built:0,crabs:0,busy:0,tapped:-99,ai:null})),this.plan(),this.lay();for(let f=0;f<6;f++)this.gem()}say(t){this.quiet||this.events.push(t)}get t(){return this.n*fi}at(t,e){return gn(t,e)}plan(){let t=this.r,e=["small","plain","twin",t()<.5?"left":"right","swell","plain",t()<.5?"left":"right","three","cross","king"],n=[.14,.175,.16,.205,.19,.24,.245,.2,.24,.32],s=(1+.05*(this.people-1))*(.92+.08*this.level)*(this.vs?1.08:1),r=[1,2,2,3,4,4,5,6,6,5],a=1+.3*(this.people-1),l=22;if(this.W=e.map((o,c)=>{let h={k:o,H:n[c]*s,t:l,w:o==="swell"?1.7:o==="king"?1.45:.8+.04*c,a:o==="left"?1:o==="right"?-1:0,s:t()*1e3|0,crabs:Math.round(r[c]*a*(.85+.15*this.level))};return h.hit=l+5.2,l+=(o==="three"?28:o==="twin"||o==="swell"?26.5:25)-.2*c,h}),this.end=this.W[9].hit+15,this.vs)for(let o=0;o<10;o++){let c=this.W[9].t+17+11.5*o;this.W.push({k:"more",H:(.27+.028*o)*s,t:c,w:1.15,a:0,s:t()*1e3|0,crabs:2,hit:c+5.2}),this.end=c+20}this.high=.085+.01*(this.people-1)+.018*(this.level-1)+(this.vs?.02:0),this.W.forEach((o,c)=>{for(let h=0;h<o.crabs;h++)this.spawn.push({t:o.hit+1.8+14*(h+t())/o.crabs,k:c>=4&&t()<.18+.03*c?1:0,a:o.a,r:t()})}),this.spawn.push({t:this.W[9].t-14,k:2,a:0,r:.5}),this.spawn.sort((o,c)=>o.t-c.t)}lay(){let t=this.W;this.K=t.flatMap(e=>{let n=[];return e.k==="twin"?n.push([e.t,1],[e.t+3.1,1.08]):e.k==="three"?n.push([e.t,.95],[e.t+2.9,1],[e.t+5.8,1.12]):n.push([e.t,1]),n.map(([s,r])=>({t:s,H:e.H*r,w:e.w,a:e.a,s:e.s,k:e.k}))})}sea(t){let e=this.s,n=e.in,s=t+3;for(let r=0;r<146;r++){let a=-4.5+(r-.5)*.0625,l=s*.2+a*.03,o=s*.31+.3-a*.045,c=h=>(h-=Math.floor(h),h=h<.5?h*2:2-h*2,ji(h)*2-1);n[r]=c(l)*.017+c(o)*.01}for(let r of this.K){if(t<r.t-7||t>r.t+9)continue;let a=r.k==="foe"?ji(wn((t-r.t+3.2)/1.4,0,1)):1,l=r._n??=Float64Array.from({length:146},(c,h)=>eo((-4.5+(h-.5)*.0625)*.45+50,r.s*.37,r.s)),o=r._l??=Float64Array.from(l,(c,h)=>(c-.5)*1.15+(eo((-4.5+(h-.5)*.0625)*1.25+20,r.s*.73+3,r.s+7)-.5)*.55);for(let c=0;c<146;c++){let h=-4.5+(c-.5)*.0625,f=l[c],u=.8+.4*f,p=o[c],g;r.k==="cross"?g=.8*(Mu((t-r.t-(h+4.5)*.24-p)/r.w)+Mu((t-r.t-(4.5-h)*.24-p)/r.w)):g=Mu((t-r.t-(r.a*h+0)*.27-p)/r.w)*(r.a?1.1-.055*r.a*h:1),n[c]+=r.H*u*g*a}}if(this.ebb>0){let r=1-.45*ji(wn(Math.min(this.ebb,18-this.ebb)/2.5,0,1));for(let a=0;a<146;a++)n[a]*=r}}stand(){let t=this.s.o;for(let e of this.parts)if(e.hp>0){let n=e.base+e.H*(.3+.7*e.hp);for(let s of e.in)t[s]=Math.max(t[s],n)}}step(){if(this.n>=this.upTo)return!1;for(;this.q.length&&this.q[0].n<=this.n;)this.act(this.q.shift());let t=this.s,e=this.n++,n=this.t;if(this.done&&!this.won&&n>this.fell+14)return!0;if(e%3===0){let s=n/this.W[9].t,r=this.vs&&s>1?1+(s-1)*5:wn(s,0,1),a=this.won?wn((n-this.end)/12,0,1):0;this.ebb>0&&(this.ebb=Math.max(0,this.ebb-3*fi)),this.tide=-.04+(this.high+.04)*r-a*.2-.13*ji(wn(Math.min(this.ebb,18-this.ebb)/3.5,0,1)),t.x.setTide(this.tide),this.sea(n)}if(t.x.water(fi),e%3===0){let s=3*fi;t.x.sand(s);for(let r of this.p)r.on&&this.work(r,s);for(e%9===0&&this.harm(9*fi),this.life(s,n),this.crawl(s,n),this.guard(s,n),this.stem(s,n),this.vs&&this.evil(s);this.wave+1<this.W.length&&n>this.W[this.wave+1].t-1.2;)this.wave++,this.say({k:"wave",i:this.wave,w:this.W[this.wave]});if(!this.done&&n>this.end){this.done=this.won=!0;for(let r of this.crabs)r.st<3&&this.beat(r,99,null);this.say({k:"over",won:!0})}}return!0}act(t){let e=this.p[t.p];if(!e||t.k!=="gone"&&!Number.isFinite(t.x+t.z))return;let n=wn(t.x/100,-4.5+.2,-4.5+8.8),s=wn(t.z/100,-5,3.9);if(t.k==="l"){if(t.f===0)e.cur={t:t.t,L:[[n,s]],s:0,i:0,on:!1,id:this.no++};else if(e.cur){let r=e.cur.L.at(-1);if((n-r[0])*(n-r[0])+(s-r[1])*(s-r[1])>9e-4&&e.cur.L.length<40&&e.cur.L.push([n,s]),t.f===2){let l=e.cur;if(e.cur=null,l.t===3){if(l.c=xr(l.L),l.c>e.shells){this.say({k:"poor",p:e.id});return}e.shells-=l.c,e.score+=12*l.c}e.jobs.length>3&&this.back(e,e.jobs.pop()),e.jobs.push(l)}}}else if(t.k==="h")this.tap(e,n,s,t.i);else if(t.k==="g"){let r=this.p[t.i];r?.on&&r!==e&&e.shells>=mr&&!this.done&&(e.shells-=mr,r.shells=Math.min(60,r.shells+mr),e.score+=10,this.say({k:"gave",p:e.id,to:r.id,v:mr}))}else if(t.k==="i")this.place(e,t.i,n,s,t.a|0);else if(t.k==="c"){for(let r of e.jobs)this.back(e,r);e.jobs.length=0,e.cur=null}else t.k==="gone"&&(e.on=!1,e.act=!1)}back(t,e){if(e.c){let n=vp(e.L);t.shells=Math.min(60,t.shells+(e.on?n>0?Math.floor(e.c*Math.max(0,1-e.w/n)+.2):0:e.c))}}tap(t,e,n,s){if(s===1){let l=this.thief;l&&l.st<2&&(l.st=3,l.t=0,t.shells=Math.min(60,t.shells+l.got),this.say({k:"chased",p:t.id,x:l.x,z:l.z,v:l.got,from:l.from}));return}let r=.36,a=null;for(let l of this.crabs){if(l.st>3)continue;let o=(l.x-e)*(l.x-e)+(l.z-n)*(l.z-n),c=l.k===2?o*.4:o;c<r&&(r=c,a=l)}if(a){if(this.n-t.tapped<14)return;t.tapped=this.n,this.beat(a,1,t),this.say({k:"tap",x:a.x,z:a.z,c:a,p:t.id});return}for(let l=this.shells.length;l--;){let o=this.shells[l];(o.x-e)*(o.x-e)+(o.z-n)*(o.z-n)<.16&&this.pick(t,l)}}pick(t,e){let n=this.shells.splice(e,1)[0];this.pay(t,n.v),t.score+=6*n.v,this.say({k:"shell",p:t.id,x:n.x,z:n.z,v:n.v})}pay(t,e){t.shells=Math.min(60,t.shells+e),t.found+=e}beat(t,e,n){if(!(t.st>3)&&(t.hp-=e,t.hurt=this.n,!(t.hp>0))){if(t.st=5,t.t=0,n){let s=Hs[t.k].pay;if(t.k===2)for(let r of this.p)r.on&&this.pay(r,s);else this.pay(n,s);n.crabs++,n.score+=20*s}this.say({k:"beaten",x:t.x,z:t.z,c:t,p:n?n.id:-1,v:n?Hs[t.k].pay:0})}}work(t,e){let n=this.s.x;(t.pay+=e)>=Ec&&!this.done&&(t.pay-=Ec,this.pay(t,1),this.say({k:"gift",p:t.id})),t.busy=0;let s=t.jobs[0];if(!s||this.done&&!this.won){t.act=t.team=!1;return}if(this.people>1){let a=!1;if(t.act)for(let l of this.p)l!==t&&l.on&&l.act&&(l.x-t.x)*(l.x-t.x)+(l.z-t.z)*(l.z-t.z)<.72&&(a=!0);a&&!t.team&&this.say({k:"team",p:t.id,x:t.x,z:t.z}),t.team=a,a&&(e*=1.6)}if(!s.on){let[a,l]=s.L[0],o=a-t.x,c=l-t.z,h=Math.sqrt(o*o+c*c),f=(2.6+3*h)*e;if(t.t=s.t,h>f){t.x+=o/h*f,t.z+=c/h*f,t.act=!1;return}t.x=a,t.z=l,s.on=!0,s.w=0,this.say({k:"start",p:t.id,t:s.t})}if(t.act=!0,t.busy=1,s.L.length===1){s.s+=e;let a=Math.sqrt(t.x*t.x+(t.z-Lt)*(t.z-Lt))+1e-6;this.dab(t,s,e,-(t.z-Lt)/a,t.x/a,s.s<.05),s.s>.85&&this.next(t);return}let r=D_[s.t]*e;for(;r>0;){let a=s.L[s.i],l=s.L[s.i+1];if(!l){this.next(t);return}let o=l[0]-t.x,c=l[1]-t.z,h=Math.sqrt(o*o+c*c),f=l[0]-a[0],u=l[1]-a[1],p=Math.sqrt(f*f+u*u)+1e-9;s.dx=f/p,s.dz=u/p,h<=r?(t.x=l[0],t.z=l[1],s.i++,r-=h,s.w+=h):(t.x+=o/h*r,t.z+=c/h*r,s.w+=r,r=0)}this.dab(t,s,e,s.dx,s.dz,!1)}next(t){let e=t.jobs.shift();t.act=!1,this.say({k:"ready",p:t.id,t:e.t})}dab(t,e,n,s,r,a){let l=this.s.x,o=kn(t.x),c=On(t.z),h=t.x-Yt,f=t.z-Lt;for(let u=this.shells.length;u--;){let p=this.shells[u];(p.x-t.x)*(p.x-t.x)+(p.z-t.z)*(p.z-t.z)<.12&&this.pick(t,u)}if(e.t===0){let u=this.parts.filter(d=>d.hp>0&&d.hp<1&&_s(d,h,f)<.13).sort((d,m)=>d.hp-m.hp)[0];if(u){let d=.03*n;u.hp=Math.min(1,u.hp+d*2.4/u.hard),t.score+=d*1400,t.built+=d;return}if(this.parts.some(d=>d.hp>0&&_s(d,h,f)<.05))return;let p=-r,g=s;p*h+g*f<0&&(p=-p,g=-g),l.dig(o+p*7.4,c+g*7.4,3,.017*n,.24);let x=l.pile(o,c,3.3,.034*n,.5);l.pat(o-s*3,c-r*3,3.2,n*1.5),t.built+=x,t.score+=x*1e3,(a||e.w>=(e.nb??.1))&&(e.nb=(e.nb??.1)+.262,this.block(t,t.x,t.z,s,r))}else if(e.t===1){let u=l.dig(o,c,3.4,.052*n,.34);t.score+=u*250;for(let p=this.gems.length;p--;){let g=this.gems[p];(g.x-t.x)*(g.x-t.x)+(g.z-t.z)*(g.z-t.z)<.14&&(g.dug+=u,g.dug>.012&&(this.gems.splice(p,1),this.pay(t,g.v),t.score+=15*g.v,this.say({k:"gem",p:t.id,x:g.x,z:g.z,v:g.v}),this.regem=this.n+1440))}}else if(e.t===2){let u=l.pat(o,c,3.7,n*3.4);t.score+=u*.22;for(let p of this.blocks)(p.x-t.x)*(p.x-t.x)+(p.z-t.z)*(p.z-t.z)<.06&&p.firm<2&&(p.firm=Math.min(2,p.firm+n*4.5),p.firm===2&&this.say({k:"firm",x:p.x,z:p.z,hard:!0}))}else l.pat(o,c,3.4,n*2),(a||e.w>=(e.nb??.05))&&(e.nb=(e.nb??.05)+.15,this.stud(t,t.x,t.z))}block(t,e,n,s,r){if(!this.parts.some(a=>a.hp>0&&_s(a,e-Yt,n-Lt)<.12)){for(let a of this.blocks)if((a.x-e)*(a.x-e)+(a.z-n)*(a.z-n)<.034){a.n=this.n,a.low=0,a.id2=this.no++;return}this.blocks.length>109||(this.blocks.push({id:this.no++,x:e,z:n,dx:s,dz:r,n:this.n,p:t.id,firm:0,low:0,top:0}),this.say({k:"block",p:t.id,x:e,z:n}))}}stud(t,e,n){for(let s of this.peb)if((s.x-e)*(s.x-e)+(s.z-n)*(s.z-n)<.008){s.hp=1,s.n=this.n;return}this.peb.length>139&&this.peb.shift(),this.peb.push({id:this.no++,x:e,z:n,hp:1,n:this.n,p:t.id}),this.held=!0,this.say({k:"stud",p:t.id,x:e,z:n})}hold(){let t=this.s.ar;t.fill(0);let e=(n,s,r,a)=>{for(let l=Math.max(1,Math.floor(On(s-r)));l<=Math.min(192,Math.floor(On(s+r))+1);l++)for(let o=Math.max(1,Math.floor(kn(n-r)));o<=Math.min(144,Math.floor(kn(n+r))+1);o++){let c=-4.5+(o-.5)*.0625-n,h=-8+(l-.5)*.0625-s,f=1-(c*c+h*h)/(r*r);if(f>0){let u=l*146+o;t[u]=Math.max(t[u],a*Math.min(1,f*2.5))}}};for(let n of this.blocks)n.firm>1&&e(n.x,n.z,.23,.55*(n.firm-1));for(let n of this.peb)e(n.x,n.z,.21,.96*Math.min(1,n.hp*1.6));for(let n of this.items)n.gone||(n.k==="net"?e(n.x,n.z,ys(n.lv),.92*Math.min(1,n.hp*2)):n.k==="reed"&&e(n.x,n.z,.28+.3*n.full+.08*n.lv,.25+.55*n.full));this.held=!1}gem(){let t=this.r;for(let e=0;e<20;e++){let n=-3.6+t()*7.2,s=-1.4+t()*4.4;if(this.parts.some(a=>_s(a,n-Yt,s-Lt)<.45)||this.gems.some(a=>(a.x-n)*(a.x-n)+(a.z-s)*(a.z-s)<.6))continue;let r=t();this.gems.push({id:this.no++,x:n,z:s,v:r<.6?4:r<.9?6:10,dug:0});return}}place(t,e,n,s,r){let a=we[e];if(!a||this.done)return;let l=this.s,o=l.b[gn(n,s)],c=a.up&&this.over(e,n,s);if(c){let f=no(c);if(f>t.shells)return;if(t.shells-=f,t.score+=12*f,c.lv++,c.n2=this.n,a.k==="stone")for(let u of c.cells)u[1]*=1.28;else if(a.k==="fence"){c.hp=Math.min(1,c.hp)+.9;for(let u of c.cells)u[1]*=1.12}else a.k==="net"&&(c.hp=1);this.held=!0,this.slow(),this.redo(),this.say({k:"grow",it:c,p:t.id});return}if(a.c>t.shells)return;if(a.k==="bubble"){if(this.dome>0)return;this.dome=9,t.shells-=a.c,t.score+=90;for(let f=1;f<=192;f++)for(let u=1;u<=144;u++){let p=-4.5+(u-.5)*.0625-Yt,g=-8+(f-.5)*.0625-Lt;p*p+g*g<ra*ra&&(l.h[f*146+u]=0)}this.redo(),this.say({k:"dome",p:t.id});return}if(a.k==="ebb"){if(this.ebb>0)return;this.ebb=18,t.shells-=a.c,t.score+=100,this.say({k:"ebb",p:t.id});return}if(a.k==="mend"){let f=0;for(let u of this.parts)u.hp>0&&u.hp<1&&(u.hp=Math.min(1,u.hp+.22),f++);if(!f)return;t.shells-=a.c,t.score+=60,this.say({k:"heal",p:t.id}),this.redo();return}if(a.k==="sun"){if(!this.blocks.length)return;t.shells-=a.c,t.score+=80;for(let f of this.blocks)f.firm=2,l.x.cure(kn(f.x),On(f.z),3.9,.9,1);this.hold(),this.say({k:"sun",p:t.id});return}if(a.tab===5){if(!this.vs||a.k==="mirror"&&this.mirror>0)return;t.shells-=a.c,t.score+=8*a.c,a.k==="mirror"?(this.mirror=F_,this.say({k:"shield",p:t.id})):this.say({k:"send",w:a.k,p:t.id});return}if(a.k==="gull"&&this.items.filter(f=>f.i===e).length>=3||this.items.length>59||!a.free&&!this.free(e,n,s))return;t.shells-=a.c,t.score+=12*a.c;let h={id:this.no++,i:e,k:a.k,x:n,z:s,a:(r%16+16)%16,y:o,p:t.id,hp:1,n:this.n,cells:[],cd:1.2,st:0,t:0,lv:1,full:0};if(a.k==="tower"){for(let f=1;f<=192;f++)for(let u=1;u<=144;u++){let p=-4.5+(u-.5)*.0625-n,g=-8+(f-.5)*.0625-s,x=Math.sqrt(p*p+g*g);if(x>.3)continue;let d=f*146+u,m=ji(wn((.265-x)/.09,0,1));m<=0||(l.b[d]=Math.max(l.b[d],o+.5*m),l.k[d]=Math.max(l.k[d],m),l.m[d]=.5,l.r[d]=.12)}t.built+=.07}else if(a.k==="stone")for(let f=1;f<=192;f++)for(let u=1;u<=144;u++){let p=-4.5+(u-.5)*.0625-n,g=-8+(f-.5)*.0625-s,x=(p*p+g*g)/.0484;x<1&&h.cells.push([f*146+u,.36*Math.sqrt(1-x*x)])}else if(a.k==="fence"){let f=gr[h.a],u=gr[(h.a+12)%16],p=.52;for(let g=-p;g<=p;g+=.02)for(let x of[-.022,.022]){let d=gn(n+f*g-u*x,s+u*g+f*x);h.cells.some(m=>m[0]===d)||h.cells.push([d,.46])}}else if(a.k==="tetra")for(let[f,u]of[[0,0],[.15,.04],[-.11,.12],[-.05,-.15]])for(let p=1;p<=192;p++)for(let g=1;g<=144;g++){let x=-4.5+(g-.5)*.0625-n-f,d=-8+(p-.5)*.0625-s-u;(x*x+d*d)/.0064<1&&!h.cells.some(_=>_[0]===p*146+g)&&h.cells.push([p*146+g,f||u?.2:.34])}else if(a.k==="duck")for(let f=1;f<=192;f++)for(let u=1;u<=144;u++){let p=-4.5+(u-.5)*.0625-n,g=-8+(f-.5)*.0625-s;p*p+g*g<.066&&h.cells.push([f*146+u,.22])}else a.k==="gull"?(h.x=Yt,h.z=Lt,h.cd=2):a.k==="pearl"&&(h.cd=6);this.items.push(h),(a.k==="tetra"||a.k==="coral")&&this.slow(),(a.k==="net"||a.k==="reed")&&(this.held=!0),this.redo(),this.say({k:"place",it:h,p:t.id})}free(t,e,n){let s=we[t];return(s.sea?n>-4.6&&n<-1.9:n>-4.4&&n<3.7)&&!this.parts.some(r=>r.hp>0&&_s(r,e-Yt,n-Lt)<s.r)&&!this.items.some(r=>{if(r.gone||we[r.i].free||r.k==="net"!=(s.k==="net"))return!1;let a=r.k==="fence"||s.k==="fence"?.12:.55*(we[r.i].r+s.r);return(r.x-e)*(r.x-e)+(r.z-n)*(r.z-n)<a*a})}over(t,e,n){let s=Math.max(.22,we[t].r*.9);return this.items.find(r=>r.i===t&&!r.gone&&r.lv<3&&(r.x-e)*(r.x-e)+(r.z-n)*(r.z-n)<s*s)}redo(){let t=this.s.o;t.fill(-9),this.stand();for(let e of this.items)if(!e.gone){for(let[n,s]of e.cells)t[n]=Math.max(t[n],e.y+s);if(e.ice)for(let[n,s]of e.ice)t[n]=Math.max(t[n],s)}if(this.dome>0){let e=this.s.b;for(let n=60;n<=192;n++)for(let s=1;s<=144;s++){let r=-4.5+(s-.5)*.0625-Yt,a=-8+(n-.5)*.0625-Lt,l=Math.sqrt(r*r+a*a);if(l>ra-.07&&l<ra+.07){let o=n*146+s;t[o]=Math.max(t[o],e[o]+1.2)}}}}slow(){let t=this.s.dr;t.fill(0);for(let e of this.items){if(e.gone||e.k!=="coral"&&e.k!=="tetra")continue;let n=e.k==="coral"?.3+.34*e.full+.12*(e.lv-1):.5+.1*(e.lv-1),s=e.k==="coral"?(.1+.55*e.full)*(.7+.3*e.lv):.42*(.7+.3*e.lv);for(let r=Math.max(1,Math.floor(On(e.z-n)));r<=Math.min(192,Math.floor(On(e.z+n))+1);r++)for(let a=Math.max(1,Math.floor(kn(e.x-n)));a<=Math.min(144,Math.floor(kn(e.x+n))+1);a++){let l=-4.5+(a-.5)*.0625-e.x,o=-8+(r-.5)*.0625-e.z,c=1-(l*l+o*o)/(n*n);c>0&&(t[r*146+a]=Math.min(1.4,t[r*146+a]+s*Math.min(1,c*2)))}}}stem(t,e){let n=this.s,s=n.h,r=n.o,a=n.b,l=!1;this.dome>0&&(this.dome=Math.max(0,this.dome-t),this.dome===0&&(l=!0,this.say({k:"burst"}))),this.grown=(this.grown??0)+t;let o=this.grown>1;o&&(this.grown=0);let c=!1;for(let h of this.items){if(h.gone)continue;let f=h.lv,u=gn(h.x,h.z);if(h.k==="coral")h.full<1&&(h.full=Math.min(1,h.full+t/38*(.8+.2*f)),c=!0);else if(h.k==="reed")h.full=Math.min(1,h.full+t/32),s[u]<.02&&(this.n-1)%9===0&&n.x.pile(kn(h.x),On(h.z),4.6+3.4*h.full+f,(4e-4+5e-4*h.full)*(.7+.3*f)*.1,.36);else if(h.k==="sponge"){let p=.055+.045*f;if(s[u]>.006||s[u+3]>.006||s[u-3]>.006||s[u+438]>.006||s[u-438]>.006){if(h.full<p){let g=n.x.suck(kn(h.x),On(h.z),11+2.5*f,(.022+.014*f)*t,.35);h.full+=g,h.drink=g>2e-5?this.n:h.drink??-99}}else h.full=Math.max(0,h.full-t*p/7)}else if(h.k==="duck"){let p=-9;for(let[x]of h.cells){let d=Math.max(s[x+146]>.02?a[x+146]+s[x+146]:-9,s[x-146]>.02?a[x-146]+s[x-146]:-9,s[x+1]>.02?a[x+1]+s[x+1]:-9,s[x-1]>.02?a[x-1]+s[x-1]:-9);d>p&&(p=d)}let g=Math.max(a[u],p>-9?p-.05:-9);h.y+=(g-h.y)*Math.min(1,t*(g>h.y?9:3));for(let x of h.cells)x[1]=.2+.05*f,r[x[0]]=Math.max(a[x[0]],h.y+x[1])}else if(h.k==="penguin"){if(h.st===0)if(h.cd<=0){let p=.62+.14*f,g=0;h.cd=.1;for(let x=0;x<12;x++){let d=gn(h.x+gr[x*4%16]*p*(.5+.04*x),h.z+gr[(x*4+12)%16]*p*(.5+.04*x));s[d]>.05&&g++}g>2&&(h.st=1,h.cd=.45,h.n1=this.n,this.say({k:"breath",it:h}))}else h.cd-=t;else if(h.st===1){if(h.cd-=t,h.cd<=0){let p=.62+.14*f;h.ice=[];for(let g=Math.floor(On(h.z-p));g<=On(h.z+p)+1;g++)for(let x=Math.floor(kn(h.x-p));x<=kn(h.x+p)+1;x++){if(x<1||g<12||x>144||g>192)continue;let d=-4.5+(x-.5)*.0625-h.x,m=-8+(g-.5)*.0625-h.z,_=d*d+m*m,w=g*146+x;_>p*p||_<.03||s[w]<.02||r[w]>a[w]||(h.ice.push([w,a[w]+s[w]+.05+.02*f,s[w]]),s[w]=0)}h.st=2,h.cd=3.6+1.2*f,l=!0,this.say({k:"ice",it:h})}}else if(h.cd-=t,h.cd<=0){for(let[p,,g]of h.ice)s[p]=Math.min(s[p]+g*.8,.8),n.m[p]=1;this.say({k:"thaw",it:h,ice:h.ice.length}),h.ice=null,h.st=0,h.cd=6.5-f,l=!0}}else if(h.k==="whale"){h.cd-=t;let p=a[u]+s[u];h.st===0?h.cd<=0&&p>this.tide+.055&&(h.st=1,h.cd=1.9+.3*f,h.got=0,this.say({k:"gulp",it:h})):h.st===1?(h.got+=n.x.suck(kn(h.x),On(h.z)+3,15+3*f,(.16+.09*f)*t,.2),h.cd<=0&&(h.st=2,h.cd=2.6,h.n1=this.n,this.say({k:"spout",it:h,got:h.got}))):h.cd<=0&&(h.st=0,h.cd=3.2)}}c&&o&&this.slow(),l&&this.redo()}harm(t){let e=this.s,n=0,s=!1,r=!1;for(let l of this.parts){if(l.hp>0){let o=0,c=-9;for(let h of l.ring){let f=e.h[h];f>.012&&(o+=Math.min(f,.26)*(.12+2.7*Math.min(e.sp[h],1)),c=Math.max(c,e.e[h]))}if(o=o/l.ring.length,c>l.wet&&(l.wet=Math.min(c+.05,l.base+l.H)),o>0&&!(this.done&&this.won)&&(l.hp-=o*t*.88/l.hard,l.hurt=1),l.pinch&&(l.hp-=l.pinch/l.hard,l.pinch=0,l.hurt=1),l.hurt===1&&(s=!0),l.hp<=0){l.hp=0;let h=l.H*.16;for(let f of l.in)e.b[f]=Math.max(e.b[f],l.base+h),e.k[f]=.2,e.m[f]=.8,e.r[f]=1;this.say({k:"part",i:l.i,x:Yt+l.x,z:Lt+l.z}),l.k==="keep"&&(r=!0)}}l.hurt=Math.max(0,l.hurt-t),n+=l.w*l.hp}this.hp=n,(r||n<P_)&&!this.done&&(this.done=!0,this.fell=this.t,this.say({k:"over",won:!1}));for(let l of this.items)if(l.k==="fence"&&!l.gone){let o=0;for(let[c]of l.cells){let h=Math.max(e.h[c+146],e.h[c-146],e.h[c+1],e.h[c-1]),f=Math.max(e.sp[c+146],e.sp[c-146],e.sp[c+1],e.sp[c-1]);o+=h*(.25+f)}l.hp-=o/l.cells.length*t*.42,l.hp<=0&&(l.gone=this.n,s=!0,this.say({k:"snap",it:l}))}s&&this.redo();for(let l=this.blocks.length;l--;){let o=this.blocks[l],c=gn(o.x,o.z),h=Math.max(e.b[c],e.b[c+1],e.b[c-1],e.b[c+146],e.b[c-146])-e.b0[c];o.top=Math.max(o.top*(this.n-o.n<60?1:.9995),h),this.n-o.n>70&&h<Math.max(.1,o.top*.5)&&(this.blocks.splice(l,1),this.say({k:"crumble",x:o.x,z:o.z}))}let a=(l,o)=>{let c=gn(l,o),h=e.sp[c];return Math.min(e.h[c],.3)*(.15+h)};for(let l=this.peb.length;l--;){let o=this.peb[l];o.hp-=a(o.x,o.z)*t*.3,o.hp<=0&&(this.peb.splice(l,1),this.held=!0,this.say({k:"shed",x:o.x,z:o.z}))}for(let l of this.items)if(l.k==="net"&&!l.gone){let o=ys(l.lv)*.6;l.hp-=(a(l.x,l.z)+a(l.x+o,l.z)+a(l.x-o,l.z)+a(l.x,l.z-o))*t*.055/(.7+.3*l.lv),l.hp<=0&&(l.gone=this.n,this.held=!0,this.say({k:"torn",it:l}))}(this.held||(this.n-1)%45===0)&&this.hold();for(let l of this.blocks)e.h[gn(l.x,l.z)]<.02&&l.firm<1&&(l.firm=Math.min(1,l.firm+t/20),l.firm===1&&this.say({k:"firm",x:l.x,z:l.z})),e.x.cure(kn(l.x),On(l.z),3.7,t*.5,.5+.45*Math.min(1,l.firm));this.regem&&this.n>this.regem&&(this.regem=0,this.gems.length<6&&this.gem()),this.items=this.items.filter(l=>!l.gone||this.n-l.gone<270)}life(t,e){let n=this.s,s=this.r;for(let r=0;r<this.W.length;r++){let a=this.W[r];if(a.h0===void 0&&e>a.t-1&&(a.h0=this.hp),!a.left&&e>a.hit+3.6){if(a.left=!0,this.hp>a.h0-(this.vs?.022:.003)&&!this.done){for(let o of this.p)o.on&&(this.pay(o,2),o.score+=40);this.say({k:"kept",i:r,w:a})}else this.done||this.say({k:"leak",i:r});let l=3+Math.round(this.people*1.2)+(r>4?1:0);for(let o=0;o<l;o++)for(let c=0;c<9;c++){let h=-3.3+s()*6.6,f=-1.9+s()*2.5,u=gn(h,f);if(n.h[u]>.05||n.b[u]-n.b0[u]>.12||Math.abs(h)<1.2&&f>.7)continue;let p=s();this.shells.push({id:this.no++,x:h,z:f,v:p<.72?1:p<.93?2:4,a:s(),t:e});break}}}for(let r=this.shells.length;r--;){let a=this.shells[r];e-a.t>1.5&&n.h[gn(a.x,a.z)]>.05&&(this.shells.splice(r,1),this.say({k:"lost",x:a.x,z:a.z}))}}crawl(t,e){let n=this.s,s=this.r;for(;this.spawn.length&&this.spawn[0].t<e;){let r=this.spawn.shift();if(this.done)continue;let a=Hs[r.k],l=r.x!==void 0?r.x:r.a?-r.a*(1.2+2.6*r.r):(r.r-.5)*6.4;this.crabs.push({id:this.no++,k:r.k,x:l,z:-3.1,tx:l,tz:0,st:0,t:0,dug:0,c:0,d:1,foe:r.foe??-1,hp:r.hp?r.hp:r.k===2?a.hp*(.75+.25*this.people)*(.9+.1*this.level):a.hp,max:0,hurt:-999,by:0});let o=this.crabs.at(-1);o.max=o.hp,this.say({k:"crab",c:o})}for(let r=this.crabs.length;r--;){let a=this.crabs[r],l=Hs[a.k],o=gn(a.x,a.z),c=n.h[o];if(a.t+=t,a.st>3){a.t>(a.st===6?1.7:1.1)&&this.crabs.splice(r,1);continue}if(a.st===3){a.by||(a.st=0);continue}if(c>.1&&a.k!==2&&(a.x=wn(a.x+.45*t*.5*(n.u[o]+n.u[o-1]),-4.5+.3,-4.5+8.7),a.z=wn(a.z+.45*t*.5*(n.v[o]+n.v[o-146]),-4.6,3.4),a.st===2&&(a.st=0)),a.st===0){let x=1e9,d=Yt,m=Lt-.95;for(let _ of this.blocks){let w=(_.x-a.x)*(_.x-a.x)+(_.z-a.z)*(_.z-a.z)*.7+s()*.5;w<x&&(x=w,d=_.x,m=_.z)}if(x>9||s()<.22){let _=1e9;for(let w of this.parts){if(w.hp<=0)continue;let b=w.x1!==void 0?wn(a.x-Yt,w.x1,w.x2):w.x,E=w.z1!==void 0?wn(a.z-Lt,w.z1,w.z2):w.z,S=(b+Yt-a.x)*(b+Yt-a.x)+(E+Lt-a.z)*(E+Lt-a.z);S<_&&(_=S,d=Yt+b,m=Lt+E)}}if(a.k!==2){for(let _ of this.items)if(_.k==="pit"&&_.st===0&&(_.x-a.x)*(_.x-a.x)+(_.z-a.z)*(_.z-a.z)<11&&s()<.34+.08*_.lv){d=_.x,m=_.z;break}}a.tx=d,a.tz=m,a.st=1,a.t=0}let h=a.tx-a.x,f=a.tz-a.z,u=Math.sqrt(h*h+f*f)+1e-9,p=l.v*t*(c>.05?.6:1);for(let x of this.items)x.k==="lamp"&&(x.x-a.x)*(x.x-a.x)+(x.z-a.z)*(x.z-a.z)<1.1+.4*x.lv&&(p*=.45);this.done&&(p=0);let g=this.parts.find(x=>x.hp>0&&_s(x,a.x+h/u*.1*l.s-Yt,a.z+f/u*.1*l.s-Lt)<.03);if(a.st===1)g?(a.st=2,a.at=g.i,a.t=0):u<.05?(a.st=2,a.at=-1,a.t=0):(a.x+=h/u*Math.min(u,p),a.z+=f/u*Math.min(u,p),a.c=h/u,a.d=f/u,a.t>14&&(a.st=0));else if(a.st===2)if(a.at>=0){let x=this.parts[a.at];if(x.hp<=0){a.st=0;continue}x.pinch=(x.pinch??0)+l.dig*t*1.5,a.t>9&&(a.st=0)}else{let x=n.x.dig(kn(a.x),On(a.z),2.6*(a.k===2?1.6:1),l.dig*t,.1);a.dug+=x,(a.t>6||x<=0)&&(a.st=0,a.dug=0)}}}evil(t){if(this.K.length>24&&(this.K=this.K.filter(s=>s.k!=="foe"||s.t>this.t-12)),this.mirror>0&&(this.mirror=Math.max(0,this.mirror-t)),this.rain>0){this.rain=Math.max(0,this.rain-t),this.s.x.rain(t,Math.min(1,this.rain*1.5));for(let s of this.blocks)s.firm>0&&(s.firm=Math.max(0,s.firm-t/6.5));this.rain===0&&this.say({k:"dry"})}let e=this.thief,n=this.p[this.me];e&&(e.t+=t,e.st===0?e.t>2.2&&(e.st=1,e.t=0,this.say({k:"sits",x:e.x,z:e.z,from:e.from})):e.st===1?e.t>.6&&(e.t-=.6,e.n++,n.shells>0&&e.got<e.max&&(n.shells--,e.got++,this.say({k:"took",x:e.x,z:e.z,p:n.id})),(e.n>7||e.got>=e.max)&&(e.st=2,e.t=0,this.say({k:"stolen",x:e.x,z:e.z,v:e.got,from:e.from}))):e.t>2.4&&(this.thief=null))}foe(t){if(this.done)return 0;if(this.mirror>0&&!t.back&&t.w!=="shells")return this.mirror=0,this.say({k:"mirror",a:t}),-1;let e=this.t,n=this.r;if(t.w==="wave"){let s=Math.max(e+N_,this.foeT+2.8),r=t.n??1,a=s;for(let l=0;l<r;l++,s+=2.7)this.K.push({t:s,H:t.v,w:.92,a:0,s:n()*1e3|0,k:"foe",from:t.from,x:(n()-.5)*1.8});return this.foeT=s-2.7,this.ver++,a+5.2-e}if(t.w==="crabs"){for(let s=0;s<t.v;s++)this.spawn.push({t:e+1.4+.45*s,k:0,a:0,r:n(),foe:t.from});return this.spawn.sort((s,r)=>s.t-r.t),1.6}return t.w==="king"?(this.spawn.push({t:e+1.6,k:2,a:0,r:n(),foe:t.from,hp:t.v}),this.spawn.sort((s,r)=>s.t-r.t),1.8):t.w==="rain"?(this.rain=Math.min(16,this.rain+9),.1):t.w==="thief"?this.thief?0:(this.thief={x:n()<.5?-1.25:1.25,z:Lt-1.05,st:0,t:0,n:0,got:0,max:6,from:t.from},2.2):(t.w==="shells"&&this.pay(this.p[this.me],t.v),0)}guard(t,e){if(this.done)return;let n=this.s,s=this.crabs,r=(a,l,o)=>{let c=l*l,h=null;for(let f of s){if(f.st>2||o&&!o(f))continue;let u=(f.x-a.x)*(f.x-a.x)+(f.z-a.z)*(f.z-a.z);u<c&&(c=u,h=f)}return h};for(let a of this.items){if(a.gone)continue;a.cd-=t;let l=this.p[a.p];if(a.k==="pit")if(a.st===0&&a.cd<=0){let o=r(a,.22+.05*a.lv);o&&(o.k===2?(this.beat(o,4+3*a.lv,l),a.st=2,a.cd=14):(a.st=1,a.c=o.id,a.cd=1.6,o.st=3,o.by=a.id,o.x=a.x,o.z=a.z),this.say({k:"trap",it:a}))}else if(a.st===1&&a.cd<=0){let o=s.find(c=>c.id===a.c);o&&(o.by=0,o.st=1,this.beat(o,99,l)),a.st=2,a.cd=8.5-2*a.lv}else a.st===2&&a.cd<=0&&(a.st=0,a.cd=0);else if(a.k==="clam"){if(a.cd<=0){let o=r(a,1.95+.25*a.lv);if(o&&n.h[gn(a.x,a.z)]<.14){a.cd=1.55-.3*a.lv,a.n1=this.n,a.tx=o.x,a.tz=o.z;let c=Math.sqrt((o.x-a.x)*(o.x-a.x)+(o.z-a.z)*(o.z-a.z))+1e-6,h=o.k===2?.02:.13;o.x+=(o.x-a.x)/c*h,o.z+=(o.z-a.z)/c*h,this.beat(o,1,l),this.say({k:"squirt",it:a,x:o.x,z:o.z})}else a.cd=.15}}else if(a.k==="gull")if(a.t+=t,a.st===0&&a.cd<=0){let o=r({x:Yt,z:Lt-.6},3.6);o?(a.st=1,a.t=0,a.c=o.id,a.cd=1):a.cd=.4}else if(a.st===1&&a.cd<=0){let o=s.find(c=>c.id===a.c&&c.st<4);a.st=2,a.t=0,a.cd=1.7,o?(a.tx=o.x,a.tz=o.z,o.k===2?(this.beat(o,4,l),a.c=-1):(o.by=0,o.st=1,this.beat(o,99,l),o.st=6,o.t=0,o.by=a.id),this.say({k:"swoop",it:a,x:a.tx,z:a.tz})):(a.c=-1,a.tx=a.x,a.tz=a.z)}else a.st===2&&a.cd<=0&&(a.st=0,a.cd=4.6,a.t=0);else if(a.k==="squid"){if(a.st===0&&a.cd<=0){let o=r(a,.95+.12*a.lv);o?(a.st=1,a.c=o.id,a.cd=1.5-.25*a.lv,a.t=0,a.tx=o.x,a.tz=o.z,o.k!==2&&(o.st=3,o.by=a.id),this.say({k:"grab",it:a})):a.cd=.2}else if(a.st===1){a.t+=t;let o=s.find(c=>c.id===a.c);o&&o.k===2&&(this.beat(o,(2+1.3*a.lv)*t,l),a.tx=o.x,a.tz=o.z),(a.cd<=0||!o||o.st>3)&&(o&&o.k!==2&&o.st===3&&(o.by=0,o.st=1,this.beat(o,99,l),this.say({k:"throw",it:a,x:o.x,z:o.z})),a.st=0,a.cd=1.9-.4*a.lv)}}else if(a.k==="turtle"){if(a.st===0){let o=.3,c=null;for(let h of this.blocks){let f=gn(h.x,h.z),u=Math.max(n.b[f],n.b[f+1],n.b[f-1])-n.b0[f],p=Math.sqrt((h.x-a.x)*(h.x-a.x)+(h.z-a.z)*(h.z-a.z)),g=u+.03*p;g<o&&(o=g,c=h)}c&&a.cd<=0?(a.st=1,a.tx=c.x,a.tz=c.z,a.t=0):a.cd<=-2&&(a.cd=0)}if(a.st===1){let o=a.tx-a.x,c=a.tz-a.z,h=Math.sqrt(o*o+c*c);if(a.t+=t,a.c1=o/(h+1e-9),a.c2=c/(h+1e-9),h>.27){let f=(.34+.09*a.lv)*t;a.x+=a.c1*f,a.z+=a.c2*f,a.t>12&&(a.st=0,a.cd=.5)}else a.st=2,a.t=0}else if(a.st===2){a.t+=t;let o=n.x.pile(kn(a.tx),On(a.tz),3.3,(.011+.007*a.lv)*t,.46);n.x.pat(kn(a.tx),On(a.tz),3.3,t*1.6),l.built+=o;for(let c of this.blocks)(c.x-a.tx)*(c.x-a.tx)+(c.z-a.tz)*(c.z-a.tz)<.03&&(c.top=Math.min(c.top,.3));a.t>1.7&&(a.st=0,a.cd=.3)}}else a.k==="pearl"&&a.cd<=0&&(a.cd=6,a.n1=this.n,this.pay(l,a.lv),this.say({k:"pearl",it:a,p:a.p}))}}stop(t){if(!this.done){this.done=this.won=!0,this.first=!!t,this.end=this.t,this.rain=0;for(let e of this.crabs)e.st<3&&this.beat(e,99,null)}}get stars(){return this.won?this.hp>=.8?3:this.hp>=.5?2:1:0}save(){let t=this.s,e=new Float32Array(wc.length*t.b.length),n={};wc.forEach((s,r)=>e.set(t[s],r*t.b.length));for(let s of L_)n[s]=this[s];return{a:e.buffer,j:JSON.stringify({...n,regem:this.regem,r:this.rs(),p:this.p.map(({ai:s,...r})=>r),parts:this.parts.map(({hp:s,wet:r,hurt:a,pinch:l=0})=>({hp:s,wet:r,hurt:a,pinch:l})),W:this.W,K:this.K},(s,r)=>s[0]==="_"?void 0:r)}}load({a:t,j:e}){let n=this.s,s=new Float32Array(t),r=JSON.parse(e),a=n.b.length;if(s.length!==wc.length*a)return;wc.forEach((f,u)=>n[f].set(s.subarray(u*a,(u+1)*a)));let{p:l,parts:o,r:c,...h}=r;Object.assign(this,h),this.rs(c),l.forEach((f,u)=>Object.assign(this.p[u],f)),o.forEach((f,u)=>Object.assign(this.parts[u],f)),this.q=this.q.filter(f=>f.n>=this.n),n.x.setTide(this.tide),this.held=!1}sum(){let t=this.s.x.sum()>>>0,e=n=>{t=Math.imul(t^Math.floor(n*4096),16777619)>>>0};for(let n of this.p)e(n.x),e(n.z),e(n.shells),e(n.jobs.length);for(let n of this.parts)e(n.hp);e(this.items.length),e(this.shells.length),e(this.blocks.length),e(this.peb.length);for(let n of this.crabs)e(n.x+n.z+n.hp);for(let n of this.items)e(n.x+n.st);return t}get order(){return this.p.filter(t=>t.on||t.score>0).sort((t,e)=>e.score-t.score||t.id-e.id)}},gr=[1,.9238795325112867,.7071067811865476,.3826834323650898,0,-.3826834323650898,-.7071067811865476,-.9238795325112867,-1,-.9238795325112867,-.7071067811865476,-.3826834323650898,0,.3826834323650898,.7071067811865476,.9238795325112867];var Vs=(i=0,t=0,e=0)=>new Z(i,t,e),Be=i=>({value:i}),so=(i,t,e)=>i+(t-i)*e,He=(i,t,e)=>i<t?t:i>e?e:i,Ms=(i,t,e)=>{let n=He((e-i)/(t-i),0,1);return n*n*(3-2*n)};var Fi=globalThis.location?.search.includes("test")?"":"?v=4",di=[[.9,.055,.035],[.02,.2,.78],[.96,.52,.015],[.035,.46,.1],[.8,.07,.36],[.015,.5,.58],[.34,.09,.62],[.95,.23,.02]],vr=["#ff5a4d","#5aa2ff","#ffcf3a","#5fd97a","#ff7ac0","#3fd9e6","#b58aff","#ff9a4a"],wt={eye:Be(Vs()),sunDir:Be(Vs(0,1,0)),sunC:Be(Vs()),skyC:Be(Vs()),gndC:Be(Vs()),horC:Be(Vs()),zenC:Be(Vs()),glC:Be(Vs()),time:Be(0),tide:Be(0),eve:Be(0),star:Be(0),warm:Be(0),night:Be(0),litK:Be(0),fL:Be(null),fG:Be(null),fA:Be(null),fB:Be(null),fF:Be(null),fW:Be(null),fS:Be(null),fI:Be(null),inT:Be(new ae),gul:Be([new ae,new ae])},Ee=`precision highp float; precision highp sampler2D;
uniform vec3 eye,sunDir,sunC,skyC,gndC,horC,zenC,glC; uniform float time,tide,eve,star,warm,night;
const vec2 F0=vec2(${(-4.5).toFixed(1)},${(-8).toFixed(1)}), FS=vec2(${(144*.0625).toFixed(1)},${(192*.0625).toFixed(1)});
vec2 fuv(vec2 p){ return clamp((p-F0)/FS,.0035,.9965); }
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y); }
float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(k*sqrt(k)); }
/* clear sky; what the air sends from far away is its lowest part */
vec3 clear(vec3 d){ float y=max(d.y,0.), c=dot(d,sunDir), k=1.-exp(-y*4.6); vec3 a=mix(horC,zenC,k)+glC*(hg(c,.55)*.20+hg(c,.86)*.035)*(1.-.55*k); return a; }
vec3 airy(vec3 c,vec3 p){ vec3 r=p-eye; float L=length(r), T=exp(-L*.0011-max(0.,L-60.)*.0010); return c*T+clear(normalize(vec3(r.x,max(r.y,.0),r.z)))*(1.-T); }
vec3 agr(vec3 c){ return c; }`,Tc=[[0,40,52,[4.1,3.62,2.95],[.44,.52,.66],[.38,.31,.23],[.74,.82,.92],[.15,.3,.6],[.34,.3,.22]],[.34,32,66,[4.45,3.66,2.66],[.44,.48,.6],[.38,.29,.21],[.88,.84,.82],[.15,.28,.54],[.56,.45,.3]],[.57,21,88,[4.95,3.55,2.1],[.43,.42,.52],[.36,.26,.18],[1.02,.84,.68],[.165,.235,.44],[.84,.58,.32]],[.7,11.5,112,[5.4,3.1,1.36],[.42,.36,.45],[.31,.2,.14],[1.08,.7,.48],[.175,.19,.36],[1.08,.58,.24]],[.79,5.6,131,[5,2.25,.74],[.37,.28,.4],[.25,.145,.11],[.98,.48,.34],[.145,.14,.31],[1.15,.45,.16]],[.835,2.6,140,[1.9,.62,.18],[.27,.225,.37],[.14,.09,.09],[.66,.31,.3],[.085,.092,.24],[.78,.27,.11]],[.865,1.6,145,[0,0,0],[.175,.18,.33],[.075,.065,.08],[.34,.2,.265],[.038,.05,.15],[.36,.14,.09]],[.93,38,-46,[.5,.7,1.16],[.13,.165,.31],[.045,.05,.075],[.135,.15,.265],[.016,.026,.08],[.09,.1,.15]],[1.1,44,-54,[.62,.84,1.36],[.125,.165,.315],[.04,.048,.075],[.095,.13,.25],[.011,.02,.066],[.07,.1,.17]],[3,50,-60,[.64,.88,1.42],[.125,.165,.315],[.04,.048,.075],[.085,.125,.245],[.01,.019,.064],[.07,.1,.17]]],aa=(i,t,e,n)=>i.value.set(so(t[0],e[0],n),so(t[1],e[1],n),so(t[2],e[2],n));function Tu(i){let t=0;for(;t<Tc.length-2&&Tc[t+1][0]<=i;)t++;let e=Tc[t],n=Tc[t+1],s=He((i-e[0])/(n[0]-e[0]),0,1),r=i>=.865,a=(r&&e[1]<10?n[1]-5*(1-s):so(e[1],n[1],s))*Math.PI/180,l=(r&&e[1]<10?n[2]:so(e[2],n[2],s))*Math.PI/180;wt.sunDir.value.set(Math.sin(l)*Math.cos(a),Math.sin(a),-Math.cos(l)*Math.cos(a)),aa(wt.sunC,e[3],n[3],s),aa(wt.skyC,e[4],n[4],s),aa(wt.gndC,e[5],n[5],s),aa(wt.horC,e[6],n[6],s),aa(wt.zenC,e[7],n[7],s),aa(wt.glC,e[8],n[8],s),wt.eve.value=Ms(.4,.78,i)*(1-.6*Ms(.84,.93,i)),wt.night.value=wt.star.value=Ms(.835,.93,i),wt.warm.value=Ms(.74,.87,i)}var U_="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",ns=i=>({value:i}),Mp=Rn,oa=64,Ws=256,ro={W:oa,H:Ws,dt:1/14},Gs=(i,t,e={})=>{let{mips:n=!1,...s}=e;return new je(i,t,{type:Mp,format:tn,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:n,minFilter:n?Zn:Ce,magFilter:Ce,wrapS:jn,wrapT:jn,...s})},ao=class{constructor(t,e,n=null,s=4){this.r=t;let r=new Ke;r.setAttribute("position",new Je([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new ie(r),this.quad.frustumCulled=!1,this.sc=new ti,this.sc.add(this.quad),this.cam=new gs;let a=(h,f,u={})=>new xe({uniforms:h,vertexShader:U_,fragmentShader:"precision highp float; precision highp sampler2D; varying vec2 u;"+f,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:xi,...u}),l=(h,f)=>{let u=new oi(new Uint16Array(h*f*4),h,f,tn,Mp);return u.minFilter=u.magFilter=Ce,u.wrapS=u.wrapT=jn,u.needsUpdate=!0,u};this.A=l(144,192),this.B=l(144,192),this.I=l(oa,Ws),this.I.wrapT=Wi,this.line=new Float32Array(146);let o=144*s,c=192*s;this.F=Gs(o,c,{count:2});for(let h of this.F.textures)h.minFilter=h.magFilter=Ce;if(this.H=[Gs(o,c,{format:Jn}),Gs(o,c,{format:Jn}),Gs(o,c,{format:Jn})],this.T=Gs(o,c,{format:Jn}),this.C=Gs(144,192,{format:Jn,mips:!0}),this.soft=a({...wt,tn:ns(e.sandn),rub:ns(e.rub),px:ns(new Gt)},`${Ee} uniform sampler2D fA,fB,tn,rub; layout(location=1) out highp vec4 o2; float ht(vec2 p){ return texture2D(tn,p/3.).b*.0630-.0393; }
			void main(){ vec2 q=u*vec2(${144}.,${192}.)-.5, i=floor(q), f=q-i; vec4 a=vec4(1.-f.x,2.-f.x,1.+f.x,f.x), X=vec4(a.x*a.x*a.x,(4.-6.*f.x*f.x+3.*f.x*f.x*f.x),(4.-6.*(1.-f.x)*(1.-f.x)+3.*(1.-f.x)*(1.-f.x)*(1.-f.x)),f.x*f.x*f.x)/6., Y=vec4((1.-f.y)*(1.-f.y)*(1.-f.y),(4.-6.*f.y*f.y+3.*f.y*f.y*f.y),(4.-6.*(1.-f.y)*(1.-f.y)+3.*(1.-f.y)*(1.-f.y)*(1.-f.y)),f.y*f.y*f.y)/6.;
			vec4 dX=vec4(-.5*(1.-f.x)*(1.-f.x),-2.*f.x+1.5*f.x*f.x,2.*(1.-f.x)-1.5*(1.-f.x)*(1.-f.x),.5*f.x*f.x), dY=vec4(-.5*(1.-f.y)*(1.-f.y),-2.*f.y+1.5*f.y*f.y,2.*(1.-f.y)-1.5*(1.-f.y)*(1.-f.y),.5*f.y*f.y);
			vec3 b=vec3(0.), e=vec3(0.), w=vec3(0.); float fo=0., r=0., k=0., m=0.; for(int y=0;y<4;y++) for(int x=0;x<4;x++){ ivec2 p=clamp(ivec2(i)+ivec2(x-1,y-1),ivec2(0),ivec2(${143},${191})); vec4 s=texelFetch(fA,p,0), t=texelFetch(fB,p,0); float W=X[x]*Y[y]; vec3 g=vec3(W,dX[x]*Y[y],X[x]*dY[y]); b+=s.r*g; float wt=smoothstep(.0008,.004,t.r); e+=(s.r+t.r)*wt*g; w+=wt*g; fo+=t.a*W; r+=s.a*W; k+=max(s.b,0.)*W; m+=s.g*W; }
			vec2 P=F0+u*FS; float fr=1.-smoothstep(.22,.56,k), am=r*(1.-.85*smoothstep(.62,.95,m)), dn=ht(P)*am*(1.-fr*.75)+(texture2D(rub,P*.62).b-.42)*.050*am*fr+(texture2D(rub,P.yx*1.9).b-.42)*.014*am;
			gl_FragColor=vec4(b.x,b.yz/${.0625},b.x+dn); float E=w.x>.004?e.x/w.x:-9.; vec2 s=w.x>.004?(e.yz-E*w.yz)/w.x/${.0625}:vec2(0.); float d=w.x>.004?E-b.x-smoothstep(.35,.0,w.x)*.05:-1.; o2=vec4(d,s,fo); }`.replace(`precision highp float; precision highp sampler2D;
`,`
`),{glslVersion:null}),this.copy=a({t:ns(this.F.textures[0])},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).a,0.,0.,1.); }"),this.none=a({},"void main(){ gl_FragColor=vec4(-9.,0.,0.,1.); }"),this.tone=a({t:ns(null)},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).r,0.,0.,1.); }"),this.jump=a({t:ns(null),d:ns(new Gt),k:ns(0),l:ns(0)},"uniform sampler2D t; uniform vec2 d; uniform float k,l; void main(){ vec2 m=texture2D(t,u).xy; for(int j=1;j<4;j++){ float f=float(j); vec2 q=u+d*f; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) break; vec2 a=texture2D(t,q).xy; a.x-=k*f; a.y+=l*f; if(a.x>m.x) m=a; } gl_FragColor=vec4(m,0.,1.); }"),this.other=n,this.L=Gs(144,192,{mips:!0}),this.emit=a({...wt},`${Ee} uniform sampler2D fW,fB; void main(){ vec4 B=texture2D(fW,u), V=texture2D(fB,u); float f=clamp(B.w,0.,1.2), s=min(length(V.yz),1.6); gl_FragColor=vec4(vec3(.03,.46,1.)*night*f*(.22+.85*s)*smoothstep(-.02,.01,B.x),1.); }`),!n){let h=new We(2,2),f=this.sg=new Sn;f.index=h.index,f.setAttribute("position",h.attributes.position),this.sa=new an(new Float32Array(256),4).setUsage(yi),this.sc4=new an(new Float32Array(256),4).setUsage(yi),f.setAttribute("a",this.sa),f.setAttribute("c",this.sc4),f.instanceCount=0;let u=new ie(f,new xe({uniforms:{},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:on,blending:ln,blendSrc:Fe,blendDst:Fe,vertexShader:`${Ee} attribute vec4 a,c; varying vec2 q; varying vec4 k; void main(){ float R=a.z*5.; q=position.xy*R; k=vec4(c.rgb,a.z); gl_Position=vec4((a.xy+q-F0)/FS*2.-1.,0.,1.); }`,fragmentShader:"precision highp float; varying vec2 q; varying vec4 k; void main(){ float h=k.a, d=dot(q,q)+h*h; gl_FragColor=vec4(k.rgb*h*h*h/(d*sqrt(d))*max(0.,1.-dot(q,q)/(h*h*25.)),1.); }"}));u.frustumCulled=!1,this.ss=new ti,this.ss.add(u)}this.nl=0,this.tops=n?.tops??new ti,this.still=Gs(o,c,{format:Jn}),this.old=!0,this.tick=0,this.fresh=!0,wt.fC??=ns(null),this.sh=this.H[0].texture,this.bind(),this.max={blending:ln,blendEquation:Pl,blendSrc:Fe,blendDst:Fe,depthTest:!1,depthWrite:!1,toneMapped:!1,side:on}}bind(){wt.fA.value=this.A,wt.fB.value=this.B,wt.fF.value=this.F.textures[0],wt.fW.value=this.F.textures[1],wt.fS.value=this.sh,wt.fI.value=this.I,wt.fC.value=this.C.texture,wt.fL.value=this.L.texture}light(t,e,n,s,r,a){if(this.nl>63)return;let l=this.nl++;this.sa.setXYZW(l,t,e,n,0),this.sc4.setXYZW(l,s,r,a,1)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}load(t){let e=t.s;e.x.pack();let n=27648*4;this.A.image.data.set(e.half.subarray(0,n)),this.B.image.data.set(e.half.subarray(n,2*n)),this.A.needsUpdate=this.B.needsUpdate=!0,this.coming(t)}coming(t){let e=t.t,n=Math.floor((e+Ws*ro.dt*.92)/ro.dt),s=t._in??={row:-1,ver:0,d:new Uint16Array(oa*Ws*4)};(s.row<0||s.ver!==t.ver||s.row>n+9)&&(s.ver=t.ver,s.row=Math.floor(e/ro.dt)-8);let r=this.I.image.data!==s.d;if(r&&(this.I.image.data=s.d),s.row<n){let a=this.line,l=t.s.in,o=s.d;a.set(l);let c=0;for(;s.row<n&&c++<300;){s.row++,t.sea(s.row*ro.dt);let h=(s.row%Ws+Ws)%Ws;for(let f=0;f<oa;f++){let u=l[1+Math.round(f/(oa-1)*143)];o[(h*oa+f)*4]=ur.toHalfFloat(u)}}l.set(a),this.I.needsUpdate=!0}else r&&(this.I.needsUpdate=!0);wt.inT.value.set(e,1/(Ws*ro.dt),0,0)}update(){let t=this.r,e=this.other??this,n=this.other?this.other.quick:this.quick,s=t.autoClear;t.autoClear=!1,this.pass(this.soft,this.F),this.old&&(this.old=!1,this.pass(this.none,this.still),t.render(this.tops,this.cam));let[r,a,l]=this.H;this.pass(this.copy,r),this.tone.uniforms.t.value=this.still.texture,Object.assign(this.tone,this.max),this.pass(this.tone,r),this.tone.blending=xi,n?.children.length&&(t.setRenderTarget(r),t.render(n,this.cam)),this.tone.uniforms.t.value=r.texture,this.pass(this.tone,this.C);let o=e.nl>0||wt.night.value>0;if(wt.litK.value=o?1:0,o&&(this.L.texture.generateMipmaps=!e.nl,this.pass(this.emit,this.L)),e.nl&&(e.sg.instanceCount=e.nl,e.sa.needsUpdate=e.sc4.needsUpdate=!0,this.L.texture.generateMipmaps=!0,t.setRenderTarget(this.L),t.render(e.ss,this.cam)),e.nl=0,this.tick++&1&&!this.fresh){t.setRenderTarget(null),t.autoClear=s;return}this.fresh=!1;let c=wt.sunDir.value,h=Math.hypot(c.x,c.z),f=c.y/h,u=this.jump.uniforms,p=144*.0625/r.width*1.15,g=r,x=a,d=p;for(let m=0;m<5;m++)u.t.value=g.texture,u.d.value.set(c.x/h*d/(144*.0625),c.z/h*d/(192*.0625)),u.k.value=f*d,u.l.value=d,this.pass(this.jump,x),g=x,x=x===a?l:a,d*=m===0?3.4:3.6;wt.fS.value=this.sh=g.texture,t.setRenderTarget(null),t.autoClear=s}setFine(t){let e=144*t,n=192*t;if(this.F.width!==e){for(let s of[this.F,...this.H,this.still])s.setSize(e,n);this.old=!0}}},Au={VS:"varying float hy; vec4 onto(vec3 p){ hy=p.y; return vec4((p.xz-F0)/FS*2.-1.,0.,1.); }",FS:"precision highp float; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"},qs="uniform sampler2D fS,fC,fF,fL; uniform float litK; vec3 lamps(vec2 p){ if(litK<.5) return vec3(0.); vec2 q=(p-F0)/FS, o=max(abs(q-.5)-.5,0.)*FS; return (texture2D(fL,q).rgb+textureLod(fL,q,2.3).rgb*.75+textureLod(fL,q,4.).rgb*.5)*exp(-dot(o,o)*.42-length(o)*.25); } float sunny(vec3 p,float soft){ vec2 d=sunDir.xz/max(length(sunDir.xz),.01), a=(p.xz-F0-FS)/min(d,-.001)*-1., b=(F0-p.xz)/max(d,.001); float t=max(max(max(a.x*step(d.x,0.),a.y*step(d.y,0.)),max(b.x*step(0.,d.x),b.y*step(0.,d.y))),0.); vec2 q=(p.xz+d*(t+.02*step(.0001,t))-F0)/FS; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return 1.; vec2 s=texture2D(fS,q).xy; s.x-=t*sunDir.y/max(length(sunDir.xz),.01); s.y+=t; return 1.-smoothstep(.004,.018+.055*s.y*1.+soft,s.x-p.y); }";var oo=async(i,t=!1,e=2)=>{let n=await createImageBitmap(await(await fetch(i+Fi)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new An(n);return s.flipY=!1,s.wrapS=s.wrapT=Wi,s.minFilter=Zn,s.generateMipmaps=!0,s.anisotropy=e,t&&(s.colorSpace=qn),s.needsUpdate=!0,s};function bp(i=512){let t=11,e=()=>(t=t*16807%2147483647)/2147483647,n=new Float32Array(i*i);for(let c=10,h=1;c<200;c*=2,h*=.56){let f=new Float32Array(c*c);for(let x=0;x<c*c;x++){let d=e();f[x]=d*d*(.4+d)}let u=new Float32Array(i),p=new Int32Array(i),g=new Int32Array(i);for(let x=0;x<i;x++){let d=x*c/i,m=Math.floor(d),_=d-m;p[x]=m,g[x]=(m+1)%c,u[x]=_*_*(3-2*_)}for(let x=0,d=0;x<i;x++){let m=p[x]*c,_=g[x]*c,w=u[x];for(let b=0;b<i;b++,d++){let E=u[b],S=p[b],v=g[b];n[d]+=h*((f[m+S]*(1-E)+f[m+v]*E)*(1-w)+(f[_+S]*(1-E)+f[_+v]*E)*w)}}}let s=new Uint8Array(i*i*4),r=i-1,a=(c,h)=>n[(h&r)*i+(c&r)],l=c=>Math.max(0,Math.min(255,c));for(let c=0,h=0;c<i;c++)for(let f=0;f<i;f++)s[h++]=l(127.5+(a(f+1,c)-a(f-1,c))*300),s[h++]=l(127.5+(a(f,c+1)-a(f,c-1))*300),s[h++]=l(a(f,c)*118),s[h++]=255*e();let o=new oi(s,i,i,tn);return o.wrapS=o.wrapT=Wi,o.magFilter=Ce,o.minFilter=Zn,o.generateMipmaps=!0,o.anisotropy=2,o.needsUpdate=!0,o}function Sp(i=256){let t=23,e=()=>(t=t*16807%2147483647)/2147483647,n=new Uint8Array(i*i*4),s=new Float32Array(i*i);for(let a=0;a<4;a++){s.fill(0);for(let l=8,o=.62;l<100;l*=2,o*=.45){let c=new Float32Array(l*l);for(let h=0;h<l*l;h++)c[h]=e();for(let h=0,f=0;h<i;h++){let u=h*l/i,p=Math.floor(u),g=u-p,x=g*g*(3-2*g),d=p*l,m=(p+1)%l*l;for(let _=0;_<i;_++,f++){let w=_*l/i,b=Math.floor(w),E=(b+1)%l,S=w-b,v=S*S*(3-2*S);s[f]+=o*((c[d+b]*(1-v)+c[d+E]*v)*(1-x)+(c[m+b]*(1-v)+c[m+E]*v)*x)}}}for(let l=0;l<i*i;l++)n[l*4+a]=Math.max(0,Math.min(255,(s[l]/1.08-.5)*1.35*255+127.5))}let r=new oi(n,i,i,tn);return r.wrapS=r.wrapT=Wi,r.magFilter=Ce,r.minFilter=Zn,r.generateMipmaps=!0,r.anisotropy=1,r.needsUpdate=!0,r}async function Ac(i,t){let e=await(await fetch(i+Fi)).blob(),n=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),s=new DataView(n),r=s.getUint32(0,!0),a={},l=4,o=[];for(let h=0;h<r;h++)o.push([s.getUint32(l,!0),s.getUint32(l+4,!0),s.getFloat32(l+8,!0)]),l+=12;let c=()=>{l+=(4-l%4)%4};return o.forEach(([h,f,u],p)=>{let g=new Ke,x=new Int16Array(n,l,h*3);l+=h*6,c();let d=new Int8Array(n,l,h*4);l+=h*4;let m=new Uint8Array(n,l,h);l+=h,c();let _=new Uint16Array(n,l,f*3);l+=f*6,c();let w=new Int8Array(h*4),b=new Uint8Array(h*4),E=new Uint8Array(d.buffer,d.byteOffset,h*4);for(let S=0;S<h;S++)w[S*4]=d[S*4],w[S*4+1]=d[S*4+1],w[S*4+2]=d[S*4+2],b[S*4]=E[S*4+3],b[S*4+1]=m[S];g.setAttribute("position",new Oe(x,3,!0)),g.setAttribute("nor",new Oe(w,4,!0)),g.setAttribute("ak",new Oe(b,4,!1)),g.setIndex(new Oe(_,1)),g.userData.s=u,a[t[p]]=g}),a}var Rc=i=>{let t=a=>a-Math.floor(a),e=t(i[0]*.1031),n=t(i[1]*.1031),s=e,r=e*(n+33.33)+n*(s+33.33)+s*(e+33.33);return e+=r,n+=r,s+=r,t((e+n)*s)},Cc=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=l=>l*l*(3-2*l),r=s(i-e),a=s(t-n);return(Rc([e,n])*(1-r)+Rc([e+1,n])*r)*(1-a)+(Rc([e,n+1])*(1-r)+Rc([e+1,n+1])*r)*a},lo=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},co=(i,t)=>{let e=Math.hypot(Math.max(0,Math.abs(i)-4.5)/5.4,Math.max(0,t-4)/6.4);return e+(Cc(i*.33+5,t*.33+5)-.5)*.34*lo(0,.35,e)},Xs=(i,t)=>{let e=co(i,t),n=Math.max(0,t-4);return lo(0,.42,n/6.4)*(.16+.62*Cc(i*.42+3,t*.42+3)+.12*Cc(i*1.3,t*1.3))*(1-lo(.45,.92,e))+(Cc(i*.7,t*.7)-.5)*.1*lo(0,.3,e)-2.3*lo(.46,1.3,e)};var is=i=>({value:i}),wp=`uniform sampler2D fI; uniform vec4 inT; const float AL=.055;
float dep(float s){ return .36+tide+.04+AL*min(s,90.); }
/* what the wave looks like s metres before the field: height, slope towards the land */
vec2 swell(float x,float s,float lag){ float D0=dep(0.), dp=dep(s), T=(2./(AL*3.132))*(sqrt(dp)-sqrt(D0)), u=(x+4.5)/9.; float a=smoothstep(16.6,12.,T); vec2 q=vec2(clamp(u,.01,.99),(inT.x+T-lag)*inT.y); float h=texture2D(fI,q).r, g=texture2D(fI,q+vec2(0.,.12*inT.y)).r, k=pow(D0/dp,.25)*a; return vec2(h,-(g-h)/.12/(3.132*sqrt(dp)))*k; }
/* how the ground goes on outside: low dunes, then down into the sea; r: 0 at the field, 1 where the water begins */
uniform sampler2D fG; vec4 island(vec2 p){ return textureLod(fG,(p-vec2(-16.,-8.))/vec2(32.,28.),0.); }
/* how much of the field's own water still counts here */
float own(vec2 p){ return 1.-smoothstep(0.,1.,max(max(0.,abs(p.x)-4.5)/mix(5.,.8,smoothstep(-1.8,.8,p.y)),max(0.,p.y-4.)/.8)); }`;function z_(){let e=new Uint16Array(229376),n=ur.toHalfFloat,s=.06;for(let a=0,l=0;a<224;a++)for(let o=0;o<256;o++){let c=-16+(o+.5)/256*32,h=-8+(a+.5)/224*28,f=Xs(c,h);e[l++]=n(f),e[l++]=n((Xs(c+s,h)-Xs(c-s,h))/(2*s)),e[l++]=n((Xs(c,h+s)-Xs(c,h-s))/(2*s)),e[l++]=n(co(c,h))}let r=new oi(e,256,224,tn,Rn);return r.magFilter=r.minFilter=Ce,r.needsUpdate=!0,r}function Ep(i,t){wt.fG.value=z_();let e=[],n=[],s=[60,40,28,21,17,14.5];for(let u=13;u>4.6;u-=.42)s.push(u);for(let u of s)e.push(-u);for(let u=0;u<=144;u++)e.push(-4.5+u*.0625);for(let u of s.reverse())e.push(u);for(let u of[4e3,1800,800,420,240,150,105,84,70,60,52,46,41,37,33.6,30.6])n.push(-u);for(let u=28;u>14;u-=.75)n.push(-u);for(let u=14;u>8.05;u-=.3)n.push(-u);for(let u=0;u<=192;u++)n.push(-8+u*.0625);for(let u=4.28;u<14.5;u+=.34)n.push(u);for(let u of[15.5,17,19,22,26,32,40,52,70,95,140,220,400,800,1800,4e3])n.push(u);let r=e.length,a=n.length,l=new Float32Array(r*a*3),o=new Uint32Array((r-1)*(a-1)*6);for(let u=0,p=0;u<a;u++)for(let g=0;g<r;g++)l[p++]=Math.abs(n[u])>60?e[g]*(1+(Math.abs(n[u])-60)/40):e[g],l[p++]=n[u],l[p++]=0;for(let u=0,p=0;u<a-1;u++)for(let g=0;g<r-1;g++){let x=u*r+g,d=x+1,m=x+r,_=m+1;g+u&1?(o[p++]=x,o[p++]=m,o[p++]=d,o[p++]=d,o[p++]=m,o[p++]=_):(o[p++]=x,o[p++]=m,o[p++]=_,o[p++]=x,o[p++]=_,o[p++]=d)}let c=new Ke;c.setAttribute("position",new Oe(l,3)),c.setIndex(new Oe(o,1));let h=new xe({uniforms:{...wt,tn:is(t.sandn),tc:is(t.sandc),rub:is(t.rub),lace:is(t.foam),rip:is(t.rip),noi:is(t.noi),gui:is(0),br:is(new ae(0,0,.22,0)),brc:is(new Z(1,1,1))},defines:{FINE:1},vertexShader:`${Ee} uniform sampler2D fF,fW; ${wp} varying vec3 P; varying float sf; void main(){ vec2 p=position.xy, q=fuv(p); vec4 A=textureLod(fF,q,0.), B=textureLod(fW,q,0.); float s=-8.-p.y, w=smoothstep(-.006,.006,B.x), y; y=mix(A.a,A.r+B.x+B.w*.020*(vn(p*17.+time*3.)-.2),w); float o=own(p); if(o<1.&&s<0.){ float g=A.a+island(p).r, e=tide+.012*sin(p.x*1.1+time*.8)+.010*sin(p.y*.9-time*.6); y=mix(max(g,e),y,o); } sf=y; if(s>0.){ float e=tide+swell(p.x,s,0.).x+(vn(p*.35+vec2(0.,time*.5))-.5)*.05*smoothstep(0.,6.,s); y=mix(e,y,smoothstep(1.1,0.,s)); } P=vec3(p.x,y,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Ee} ${qs} ${wp} uniform sampler2D fW,fA,fB,tn,tc,rub,lace,rip,noi; uniform float gui; uniform vec4 br,gul[2]; uniform vec3 brc; float wing(vec2 p,vec4 g){ if(g.w<=0.) return 0.; vec2 q=p-g.xy, d=normalize(vec2(1.,g.z)); q=vec2(dot(q,d),dot(q,vec2(-d.y,d.x))); float w=smoothstep(.72,.30,abs(q.y))*smoothstep(.13,.03,abs(q.x+abs(q.y)*.12)-.02), b=smoothstep(.30,.10,abs(q.x))*smoothstep(.10,.03,abs(q.y)); return max(w,b); } varying vec3 P; varying float sf;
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
			gl_FragColor=vec4(airy(c,P),1.); }`}),f=new ie(c,h);return f.frustumCulled=!1,i.add(f),{me:f,mat:h}}function Tp(i){let t=new ie(new We(2,2),new xe({uniforms:{...wt,inv:is(new Me)},depthWrite:!1,toneMapped:!1,vertexShader:"uniform mat4 inv; varying vec3 d; void main(){ vec4 a=inv*vec4(position.xy,1.,1.); d=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`${Ee} varying vec3 d; float fb(vec2 p){ float a=0., k=.5; for(int i=0;i<5;i++){ a+=k*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; k*=.5; } return a; }
		void main(){ vec3 v=normalize(d); float y=v.y; vec3 c=clear(vec3(v.x,max(y,0.),v.z)); vec2 q=v.xz/(max(y,0.)+.13); float w=fb(q*vec2(.5,.9)+vec2(time*.004,0.)), a=fb(q*vec2(.8,1.9)+w*1.4+vec2(time*.006,2.)); float cl=smoothstep(.46,.80,a)*smoothstep(.0,.10,y); float s=max(dot(v,sunDir),0.); vec3 lit=sunC*(.21+.22*pow(s,6.)+.16*pow(s,40.))+skyC*.80+horC*.32; float dk=smoothstep(.5,.95,a); c=mix(c,lit*(1.-.38*dk),cl*.80); float cu=smoothstep(.50,.62,fb(vec2(atan(v.x,-v.z)*7.,y*26.)+vec2(time*.004,0.))-.9*abs(y-.055)*7.)*step(0.,y); c=mix(c,(sunC*(.24+.35*pow(s,5.))+skyC*.85+horC*.35)*.98,cu*.80);
			if(y<.17){ float an=atan(v.x,v.z); vec3 hz=clear(normalize(vec3(v.x,.03,v.z))), li=sunC*.055+skyC*.62; float n1=fb(vec2(an*2.1+1.7,4.2)), n2=fb(vec2(an*11.+3.,1.)), h1=.105*smoothstep(.40,.86,n1)*(.72+.5*n2)+.004; c=mix(c,mix(hz,vec3(.62,.50,.52)*li,.40+.22*smoothstep(0.,h1,y)*(1.-n2*.7)),smoothstep(h1+.0016,h1-.0016,y)*step(.42,n1)); float n3=fb(vec2(an*3.7+9.3,7.7)), h2=.052*smoothstep(.50,.80,n3)*(.6+.8*fb(vec2(an*21.,5.))); vec3 gc=mix(vec3(.60,.46,.40),vec3(.20,.27,.15),smoothstep(.35,.7,fb(vec2(an*34.,y*160.))+y*9.-.1)); c=mix(c,mix(hz,gc*li*1.15,.62),smoothstep(h2+.0012,h2-.0012,y)*step(.52,n3)); }
			float dd=dot(v,sunDir); float mo=night*step(.001,sunC.b); c+=sunC*(smoothstep(.99955,.99985,dd)*mix(30.,7.,mo)*(1.-mo*.35*vn(v.xy*260.))+pow(max(dd,0.),1400.)*mix(2.2,.8,mo)+pow(max(dd,0.),120.)*mix(.10,.05,mo))*smoothstep(-.004,.006,y);
			if(star>0.){ vec3 g=v*150., i=floor(g), p=fract(g)-.5; float t=h12(i.xy+i.z*17.3); vec3 of=vec3(h12(i.yz+t),h12(i.zx+t*3.),h12(i.xy+t*5.))-.5; c+=star*vec3(.85,.92,1.1)*smoothstep(.20,.0,length(p-of*.6))*smoothstep(.968,1.,t)*(1.+3.*fract(t*91.))*smoothstep(.04,.35,y)*(.8+.2*sin(time*3.+t*90.))*(1.-cl); }
			gl_FragColor=vec4(c,1.); }`}));return t.frustumCulled=!1,t.renderOrder=5,i.add(t),t}var Ap=[[.8,.76,.68],[.4,.41,.42],[.3,.36,.41],[.45,.31,.21],[.74,.5,.41],[.2,.2,.22],[.66,.6,.5]],Rp={x:0,y:0,z:0,w:1},Pc=i=>i-Math.floor(i),$e=i=>({value:i}),yr=(i=0,t=0,e=0)=>new Z(i,t,e),ho=`${qs} uniform sampler2D fW,fA,tc,rub,noi; const float skip=.075; vec3 skyr(vec3 r){ vec3 c=clear(vec3(r.x,abs(r.y)*.9+.02,r.z)); return mix(vec3(.40,.31,.22)*(sunC*.12+skyC*.8),c,smoothstep(-.12,.10,r.y)); }
vec3 lit(vec3 P,vec3 a,vec3 n,float ao,float gl,float ro,float so){ vec3 v=normalize(P-eye); vec4 A=texture2D(fF,fuv(P.xz)); float nl=dot(n,sunDir); vec3 sd=sunDir/max(length(sunDir.xz),.02); float sh=sunny(P+n*(.006+so)+sd*skip,so); float lo=clamp((P.y-A.a)*3.2+.32,.3,1.); vec3 c=a*(lamps(P.xz)*exp(-max(0.,P.y-A.a)*1.0)*(.55+.30*n.y)*ao*1.4+sunC*sh*max(nl,0.)+(skyC*(.58+.42*n.y)+gndC*(.60-.50*n.y)*(1.-.35*sh*0.))*ao*lo); if(gl>.001){ vec3 h=normalize(sunDir-v); float F=.04+.96*pow(1.-max(dot(n,-v),0.),5.); c=c*(1.-F*gl)+skyr(reflect(v,n))*F*gl*ao+sunC*sh*step(0.,nl)*pow(max(dot(n,h),0.),ro)*(ro+8.)*.040*(.04+.96*pow(1.-max(dot(h,-v),0.),5.))*gl*6.; } return c; }
/* sand on all sides of a thing */
int side(vec3 n){ vec3 a=abs(n); return a.y>max(a.x,a.z)*1.15?1:a.x>a.z?0:2; } vec2 flat2(vec3 p,int s){ return s==1?p.xz:s==0?p.zy:p.xy; }
vec3 grain(vec3 p,vec3 n){ return texture2D(tc,flat2(p,side(n))/2.1).rgb; }
vec3 bump(vec3 p,vec3 n,float s,float k){ int i=side(n); vec2 a=(texture2D(rub,flat2(p,i)*s).xy-.5)*k; return normalize(n-(i==1?vec3(a.x,0.,a.y):i==0?vec3(0.,a.y,a.x):vec3(a.x,a.y,0.))); }`,Ru=`${Ee} attribute vec3 position; attribute vec4 nor,ak; uniform float sc;`,_r=i=>new Kr({glslVersion:Ja,toneMapped:!1,...i,vertexShader:`#define attribute in
#define varying out
#define texture2D texture
#define textureLod textureLod
uniform mat4 viewMatrix,projectionMatrix;
`+i.vertexShader,fragmentShader:`#define varying in
#define texture2D texture
`+i.fragmentShader.replace("precision highp float; precision highp sampler2D;","precision highp float; precision highp sampler2D; layout(location=0) out highp vec4 oCol;").replaceAll("gl_FragColor","oCol")});function Np(i,t,e,n){let s={keep:[6,.26,.44,.12,.075,.4],tower:[5,.3,.42,.1,.058,.25],wall:[0,0,0,0,0,0],gate:[0,0,0,0,0,0]},r="uniform vec4 pos,st,sz; vec3 shape(vec3 q,inout vec3 nn,out float e0){ float e=1.-st.x, c=e<.002?0.:vn(q.xz*4.3+st.w)*.62+vn(q.xz*12.+st.w)*.38; e0=e; if(e<.002){ q.y-=st.z; return q; } float k=clamp(e*(.30+1.30*c)-.02*0.,0.,.94), y=max(q.y,0.); q.y=q.y<0.?q.y:y*(1.-k); float mo=smoothstep(.42,.93,e), rr=sz.z>0.?length(q.xz)/sz.z:abs(q.z)/.16; q.y=mix(q.y,min(y,sz.y*(sz.z>0.?.20:.26)*max(0.,1.15-rr*rr*.8)*(.75+.5*c)),q.y<0.?0.:mo); nn=normalize(mix(nn,normalize(vec3(q.x*2.2,.9,q.z*2.2)),mo*.8)); y=max(q.y,0.); float lo=smoothstep(.30,.0,y/sz.y); q.xz+=nn.xz*(e*.11*lo-.055*e*smoothstep(.1,.5,y/sz.y)*(.3+1.4*vn(vec2(atan(q.z,q.x)*3.+st.w,y*9.)))); q.y-=st.z; return q; } vec3 world(vec3 q){ float c=cos(pos.w), s=sin(pos.w); return vec3(q.x*c+q.z*s,q.y,-q.x*s+q.z*c)+pos.xyz; }",a=Su.map((f,u)=>{let p=n[f.k],g=f.k==="wall"&&f.z1!==void 0?f.x<0?-Math.PI/2:Math.PI/2:f.k==="gate"?Math.PI:f.k==="wall"?0:f.k==="tower"?u*1.3:.35,x=f.z1!==void 0?(f.z2-f.z1)/1.2:1,d={...wt,sc:$e(p.userData.s),pos:$e(new ae(Yt+f.x,0,Lt+f.z,g)),st:$e(new ae(1,-9,0,u*3.7)),sz:$e(new ae(x,f.H,f.r??0,0)),win:$e(new ae(...s[f.k].slice(0,4))),wi2:$e(new Gt(...s[f.k].slice(4))),tc:$e(e.sandc),rub:$e(e.rub),noi:$e(e.noi)},m=new ie(p,_r({uniforms:d,vertexShader:`${Ru} ${r} varying vec3 Q,P,N; varying vec2 E; void main(){ float e; vec3 a=position*sc; a.x*=sz.x; Q=a; vec3 nn=nor.xyz; vec3 q=shape(a,nn,e); float c=cos(pos.w), s=sin(pos.w); N=vec3(nn.x*c+nn.z*s,nn.y,-nn.x*s+nn.z*c); P=world(q); E=vec2(ak.x/255.,e); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Ee} ${ho} uniform vec4 pos,st,sz,win; uniform vec2 wi2; varying vec3 Q,P,N; varying vec2 E; void main(){ vec3 n=normalize(N); float e=E.y; vec4 M=texture2D(noi,vec2(P.x+P.z*.83,P.y)*.52+st.w*.13); float nz=M.r, er=clamp(e*1.5*(.4+1.2*nz),0.,1.); n=bump(P,n,1.7,.30+1.5*er); n=bump(P+.37,n,6.3,.22+.35*er); vec3 a=grain(P,n); a*=.93+.10*texture2D(noi,vec2((Q.x+Q.z)*.06,P.y*7.2)).g+.12*(M.b-.5); float dry=smoothstep(.35,.95,E.x)*(.55+.45*smoothstep(0.,.5,Q.y/sz.y)); a=mix(pow(a,vec3(1.16))*vec3(.87,.765,.65),a*vec3(1.01,.925,.82),dry);
				float wl=st.y+.055*(M.a-.35), wt=smoothstep(wl+.025,wl-.02,P.y); wt=max(wt,smoothstep(.10,.0,Q.y)*.55); a=mix(a,pow(a,vec3(1.30))*vec3(.62,.58,.545),wt); float ao=E.x*mix(1.,.75,er); vec3 c=lit(P,a,n,ao,wt*.55*smoothstep(-9.,-1.,st.y),38.,.006);
				if(warm>0.&&win.x>0.){ float s=6.28319/win.x, an=atan(Q.z,Q.x)+win.y, r=length(Q.xz); an=mod(an+s*.5,s)-s*.5; float x=r*sin(an), y=Q.y-win.z; float d=y>0.?length(vec2(x,y))-wi2.x*.5:max(abs(x)-wi2.x*.5,-y-win.w); float fl=.86+.14*sin(time*7.+st.w*3.+floor((an+3.)/s))*sin(time*11.3+st.w); c+=vec3(3.4,1.45,.36)*warm*st.x*fl*(smoothstep(.004,-.006,d)*2.2+.10*exp(-max(d,0.)*22.))*step(r,wi2.y); }
				gl_FragColor=vec4(airy(c,P),1.); }`}));m.frustumCulled=!1,m.renderOrder=-2,i.add(m);let _=new ie(p,_r({uniforms:d,...t.max,vertexShader:`${Ru} ${r} ${Au.VS} void main(){ float e; vec3 nn=nor.xyz, a=position*sc; a.x*=sz.x; gl_Position=onto(world(shape(a,nn,e))); }`,fragmentShader:"precision highp float; precision highp sampler2D; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"}));return _.frustumCulled=!1,t.tops.add(_),{m,t:_,u:d,sink:0}}),l=new We(1,1,14,5);l.translate(.5,0,0);let o=new ie(l,_r({uniforms:{...wt,at:$e(yr()),tc:$e(e.sandc),rub:$e(e.rub),noi:$e(e.noi)},side:on,vertexShader:`${Ee} attribute vec3 position; uniform vec3 at; varying vec3 P,N; varying vec2 k; void main(){ float x=position.x, w=time*5.2-x*7.5; vec3 q=vec3(x*.46,position.y*.24*(1.-x*.86)-.05*x*x,.055*x*sin(w)+.02*x*sin(w*1.7+1.)); vec3 d=normalize(vec3(.86,0.,.42)); P=at+d*q.x+vec3(0.,q.y,0.)+vec3(-d.z,0.,d.x)*q.z; float g=.055*x*cos(w)*-7.5*2.1; N=normalize(vec3(-d.z,0.,d.x)-d*g*.8+vec3(0.,.12,0.)); k=vec2(x,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Ee} ${ho} varying vec3 P,N; varying vec2 k; void main(){ vec3 n=normalize(N), v=normalize(P-eye); if(dot(n,v)>0.) n=-n; vec3 a=vec3(.74,.035,.030); a=mix(a,vec3(.86,.80,.70),smoothstep(.05,.035,abs(k.y/(1.-k.x*.86)*.9)-.02)*0.); a*=.9+.2*vn(k*vec2(90.,60.)); float th=max(dot(-n,sunDir),0.); vec3 c=lit(P,a,n,1.,.12,24.,.02)+a*sunC*th*.42; gl_FragColor=vec4(airy(c,P),1.); }`}));o.frustumCulled=!1,i.add(o);let c=new Ua(.0085,.011,.62,7),h=new ie(c,_r({uniforms:{...wt,at:$e(yr()),tc:$e(e.sandc),rub:$e(e.rub),noi:$e(e.noi)},vertexShader:`${Ee} attribute vec3 position,normal; uniform vec3 at; varying vec3 P,N; void main(){ P=at+position; N=normal; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Ee} ${ho} varying vec3 P,N; void main(){ vec3 c=lit(P,vec3(.50,.36,.21)*(.8+.4*vn(vec2(P.y*70.,P.x*200.))),normalize(N),1.,.2,20.,.02); gl_FragColor=vec4(airy(c,P),1.); }`}));return h.frustumCulled=!1,i.add(h),{P:a,pose(f,u){let p=!1,g=f._c??=a.map(()=>({sink:0})),x=g[0];f.parts.forEach((_,w)=>{let b=a[w],E=b.u.st.value,S=g[w];S.hp=S.hp===void 0||u===0&&!S.on?_.hp:S.hp+(_.hp-S.hp)*Math.min(1,u*5);let v=_.hp<=0;S.sink=v?Math.min(2,S.sink+u*1.4):0;let M=Math.max(v?0:.03,S.hp);(Math.abs(M-E.x)>.0015||b.u.pos.value.y!==_.base-.015||S.sink!==E.z)&&(p=!0,E.x=M),E.y=_.wet,E.z=S.sink,b.u.pos.value.y=_.base-.015,b.m.visible=b.t.visible=S.sink<1.4,S.on=!0}),p&&(t.old=!0);let d={u:a[0].u,sink:x.sink},m=f.parts[0].base+1.45*(1-(1-d.u.st.value.x)*.75)-d.sink;o.material.uniforms.at.value.set(Yt+0,m+.42,Lt+.02),h.material.uniforms.at.value.set(Yt,m+.24,Lt+.02),o.visible=h.visible=d.sink<1.2},fresh(){t.old=!0}}}function Kn(i,t,e,n,{bend:s="",look:r,tex:a,shadow:l=!0,more:o={},wet:c=!1,two:h=!1,head:f=""}){let u=new Sn;u.index=e.index;for(let w of["position","nor","ak"])u.setAttribute(w,e.attributes[w]);let p={};for(let[w,b]of[["a",4],["r",4],["c",4]])p[w]=new an(new Float32Array(n*b),b).setUsage(yi),u.setAttribute(w,p[w]);u.instanceCount=0;let g={...wt,sc:$e(e.userData.s),tc:$e(a.sandc),rub:$e(a.rub),noi:$e(a.noi),...o},x=`${Ru} ${f} attribute vec4 a,r,c; vec3 turn(vec3 v){ return v+2.*cross(r.xyz,cross(r.xyz,v)+r.w*v); } vec3 form(vec3 q,float k,inout vec3 n){ ${s} return turn(q*abs(a.w))+a.xyz; }`,d=[],m=new ie(u,_r({uniforms:g,vertexShader:`${x} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec3 n=nor.xyz; Q=position*sc; M=n; P=form(Q,ak.y,n); N=turn(n); C=c; E=vec2(ak.x/255.,ak.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Ee} ${ho} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec3 n=normalize(N), a=C.rgb, em=vec3(0.); float ao=E.x, gl=.1, ro=30., so=.006; ${h?"if(dot(n,P-eye)>0.) n=-n;":""} ${r} gl_FragColor=vec4(airy(lit(P,a,n,ao,gl,ro,so)+em,P),1.); }`,side:h?on:Zi}));if(m.frustumCulled=!1,m.renderOrder=-1,i.add(m),c){let w=new ie(u,_r({uniforms:g,vertexShader:m.material.vertexShader.replace(/^[^]*?uniform mat4 viewMatrix,projectionMatrix;\n/,""),transparent:!0,depthWrite:!1,depthFunc:Wr,blending:ln,blendSrc:Ha,blendDst:ei,blendSrcAlpha:Yn,blendDstAlpha:Fe,fragmentShader:`${Ee} ${ho} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec4 B=texture2D(fW,fuv(P.xz)); float e=texture2D(fF,fuv(P.xz)).r+B.x; if(B.x<.012||P.y>e) discard; vec3 r=eye-P; for(int i=1;i<4;i++){ vec3 q=P+r*(float(i)*.045); if(texture2D(fF,fuv(q.xz)).r>q.y+.02) discard; } vec3 n=normalize(N), a=C.rgb, em=vec3(0.); float ao=E.x, gl=.1, ro=30., so=.006; ${r} float t=(e-P.y)*(1.+length(r)/max(r.y,.4)); vec3 c=lit(P,a,n,ao,0.,ro,so)*exp(-vec3(3.2,.7,.4)*t)+em; gl_FragColor=vec4(c,exp(-t*1.5)*.80*(1.-smoothstep(.15,.75,B.w))); }`}));w.frustumCulled=!1,w.renderOrder=2,i.add(w),d[0]=w}if(l){let w=new ie(u,_r({uniforms:g,...t.max,vertexShader:`${x} ${Au.VS} void main(){ vec3 n=nor.xyz; gl_Position=onto(form(position*sc,ak.y,n)); if(a.w<0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; precision highp sampler2D; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"}));w.frustumCulled=!1,(t.quick??=new ti).add(w),d[1]=w}let _=0;return{m,begin(){_=0},add(w,b,E,S,v,M,L,A,T=0){if(_>=n)return;let C=_++*4;p.a.array.set([w,b,E,S],C),p.r.array.set([v.x,v.y,v.z,v.w],C),p.c.array.set([M,L,A,T],C)},end(){u.instanceCount=_;let w=_>0;if(m.visible=w,d[0]&&(d[0].visible=w),d[1]&&(d[1].visible=w),w)for(let b in p)p[b].clearUpdateRanges(),p[b].addUpdateRange(0,_*4),p[b].needsUpdate=!0}}}var Up=new $i,Cu=new Xn,k_=new Xn,Cp=yr(0,1,0),Pp=yr(),ce=(i,t,e,n="YXZ")=>Cu.setFromEuler(Up.set(i,t,e,n)),zp=(i,t,e,n)=>{let s=i.s,r=i.at(t,e),a=(s.b[r+1]-s.b[r-1])/.125,l=(s.b[r+146]-s.b[r-146])/.125;return Pp.set(-a,1,-l).normalize(),Cu.setFromUnitVectors(Cp,Pp),Cu.multiply(k_.setFromAxisAngle(Cp,n))},Pn=i=>i<=0?0:i>1.6?1:1-Math.exp(-5.2*i)*Math.cos(10.5*i);function kp(i,t,e,n,s,r){let a={...W_(i,t,e,r),stone0:Kn(i,t,n.stone0,16,{tex:e,look:Lp}),stone1:Kn(i,t,n.stone1,16,{tex:e,look:Lp}),fence:Kn(i,t,n.fence,24,{tex:e,look:H_,bend:"if(c.x<1.){ float i=clamp(floor(q.y/.118+.18),0.,4.), f=clamp(c.x*5.5-i,0.,1.); q.y+=(1.-f)*(1.-f)*.75; q.x+=(1.-f)*.14*sin(i*2.); q*=step(.001,f); } if(c.w>0.){ float e=c.w; q.y-=e*.30*(q.y+.2); q.z+=e*(q.y+.2)*.9; }"}),pot:Kn(i,t,s.tower,24,{tex:e,bend:"q=vec3(q.x*1.02,q.y*.52,q.z*1.02); q.y*=clamp(c.w,.02,1.); float w=vn(q.xz*9.+a.xz*7.); q.y-=(1.-c.w)*.16*w*smoothstep(.0,.3,q.y); q.xz*=1.+(1.-c.w)*.22;",look:"a=grain(P,n); n=bump(P,n,1.9,.35+1.2*(1.-C.w)); n=bump(P+.37,n,6.3,.22); a=mix(pow(a,vec3(1.18))*vec3(.82,.765,.70),a,.45*smoothstep(.4,1.,E.x)); a=mix(a,pow(a,vec3(1.3))*.60,smoothstep(.14,.02,Q.y*.52)*.8); gl=.05;"}),scallop:Kn(i,t,n.scallop,40,{tex:e,look:Dp,shadow:!1}),snail:Kn(i,t,n.snail,50,{tex:e,look:Dp,shadow:!1}),star:Kn(i,t,n.star,16,{tex:e,look:"a=mix(vec3(.80,.26,.075),vec3(.88,.50,.22),smoothstep(.45,.9,vn(Q.xz*420.)))*(.85+.2*E.x); n=normalize(n+.35*(vec3(vn(Q.xz*600.),.5,vn(Q.zx*600.))-.5)); gl=.25; ro=26.;",shadow:!1}),ice:Kn(i,t,r.ice,420,{tex:e,shadow:!1,look:"float f=pow(1.-max(dot(n,-normalize(P-eye)),0.),2.); n=normalize(n+.25*(texture2D(noi,Q.xy*9.+C.x).rgb-.5)); a=mix(vec3(.38,.66,.82),vec3(.86,.95,1.),f*.7+.3*texture2D(noi,Q.xy*5.+C.x).r); gl=1.; ro=150.; em=vec3(.10,.24,.34)*(skyC*1.4+sunC*.05)+vec3(.05,.30,.62)*night*.6; em+=vec3(.8,.95,1.)*sunC*.10*step(.93,texture2D(rub,Q.xy*3.+C.x*7.+floor(time*3.)*.13).a);"}),crab:Kn(i,t,n.crab,40,{tex:e,bend:"if(k>1.5){ float i=k-2., sd=i<3.5?-1.:1., j=mod(i,4.), ph=c.w*9.+j*2.2+(sd>0.?1.57:0.); vec3 h=vec3(sd*.05,.044,.018-.020*j); vec3 d=q-h; float o=smoothstep(0.,.05,abs(d.x)); float sw=sin(ph)*.55*o*step(.001,c.w), li=max(0.,cos(ph))*.022*o*step(.001,c.w); float cs=cos(sw*.5), sn=sin(sw*.5); d.xz=vec2(d.x*cs-d.z*sn,d.x*sn+d.z*cs); q=h+d+vec3(0.,li,0.); }",look:"if(E.y>.5&&E.y<1.5){ a=vec3(.012); gl=1.; ro=160.; } else { float s=vn(Q.xz*160.)*.6+vn(Q.xz*60.)*.4; vec3 k0=C.x<.5?vec3(.70,.10,.028):C.x<1.5?vec3(.10,.17,.30):vec3(.36,.022,.045), k1=C.x<.5?vec3(.86,.30,.09):C.x<1.5?vec3(.34,.44,.58):vec3(.78,.16,.10); a=mix(k0,k1,smoothstep(.35,.8,s)); em=vec3(1.,.8,.6)*C.y*.7; a=mix(a,vec3(.93,.72,.50),smoothstep(.2,-.6,M.y)*.75); if(E.y>1.5) a*=vec3(1.02,1.1,1.1); gl=.55; ro=34.; n=normalize(n+.22*(vec3(vn(Q.xz*300.),.5,vn(Q.zx*300.))-.5)); }"}),shovel:Kn(i,t,n.shovel,8,{tex:e,look:Fp}),gull:Kn(i,t,n.gull,8,{tex:e,bend:"float al=max(0.,abs(q.x)-.04), f=sin(c.w)*c.r, h=sin(c.w-1.)*c.r; q.y+=f*.62*al+h*.9*pow(max(0.,al-.22),1.35)+.10*al; q.x*=1.-.12*abs(f); if(k>1.5) n=normalize(n-vec3(sign(q.x)*(f*.6+.1),0.,0.));",look:"a=vec3(.90,.90,.89); if(E.y>.5&&E.y<1.5) a=vec3(.90,.50,.06); else if(E.y>1.5){ a=mix(a,vec3(.50,.54,.59),smoothstep(-.1,.25,M.y)); a=mix(a,vec3(.045),smoothstep(.45,.50,abs(Q.x)+Q.z*.25)); a=mix(a,vec3(.9),smoothstep(.555,.57,abs(Q.x))*step(abs(Q.x),.59)); } a*=.92+.12*vn(Q.xz*vec2(140.,30.)); gl=.03; so=.05;",shadow:!1}),bucket:Kn(i,t,n.bucket,48,{tex:e,look:`if(E.y>.5) a=vec3(.86,.85,.82); ${Fp}`})},l=[],o=b=>{let E=Math.random()<.5?-1:1;l.push({t:b,d:E,z:4.5+4*Math.random(),y:2.3+1.2*Math.random(),v:2.5+.8*Math.random(),b:(Math.random()-.5)*.1,ph:Math.random()*6})},c=5,h=[1,1.24,1.5],f=[[1,.36,.42],[1,.56,.18],[.66,.36,.95]],u=new Set(["palm","grass"]),p=b=>{for(let E in a)u.has(E)||a[E][b]()},g=new Xn,x=B_(i),d=null,m=b=>{let E=5,S=()=>(E=E*16807%2147483647)/2147483647,v=b.s,M=(A,T)=>v.b0[b.at(Math.min(4.4,Math.max(-4.4,A)),Math.min(3.9,T))]+Xs(A,T);a.palm.begin(),a.grass.begin();for(let[A,T,C,I]of[[-4.9,6.9,1.05,.4],[-6.1,6.3,.86,2.2],[5.6,7.6,1.12,3.4],[6.7,6.6,.9,5],[2.2,8.6,.95,1.3],[-1.6,9.2,.8,4.1]])a.palm.add(A,M(A,T)-.06,T,C,ce(0,I,0),1,1,1,0);let L=0;for(let A=0;A<900&&L<88;A++){let T=(S()-.5)*15,C=4.6+6.5*S(),I=M(T,C),N=co(T,C);I<.5||N>.85||S()>.25+(I-.5)*1.6||(a.grass.add(T,I-.02,C,.8+.9*S(),ce(0,S()*6.3,0),S(),S(),S(),0),L++)}a.palm.end(),a.grass.end()},_=(b,E,S,v,M)=>(b[E]=b[E]===void 0||v===0&&b[E]===void 0?S:b[E]+(S-b[E])*Math.min(1,v*M),b[E]),w=(b,E,S,v,M)=>{if(b[E]===void 0)return b[E]=S;let L=S-b[E];return L-=Math.PI*2*Math.round(L/(Math.PI*2)),b[E]+=L*Math.min(1,v*M)};return{f:a,plant:m,bird:o,dome:x,pose(b,E,S,v,M,L=!1){p("begin");let A=b.s,T=b.t,C=y=>(b.n-y)/90,I=(y,k)=>A.b[b.at(y,k)],N=146,z=(y,k)=>{let tt=b.at(y,k),it=A.b;return it[tt]*.44+.14*(it[tt+1]+it[tt-1]+it[tt+N]+it[tt-N])},G=wt.night.value,V=.22+.78*Math.max(G,.55*wt.eve.value),J=y=>{let k=y.n2?C(y.n2):9,tt=h[Math.max(0,y.lv-2)],it=h[y.lv-1];return tt+(it-tt)*Pn(k*1.7)};for(let y of b.blocks){let k=C(y.n),tt=_(y,"_y",z(y.x,y.z),E,9),it=y.top>.05?Math.min(1,(tt-A.b0[b.at(y.x,y.z)])/(y.top*.8)):1,X=y._p=Math.max(y._p??0,1),j=y.id2?Pn(k*1.5+.3):Pn(k*1.5),mt=(1-it)*.9;a.block.add(y.x,tt-.262-.24*(1-j),y.z,.98*(.7+.3*j),ce(.05*Math.sin(y.id*1.9)+mt*Math.sin(y.id),Math.atan2(-y.dz,y.dx),.05*Math.sin(y.id*2.7)+mt*Math.cos(y.id)),_(y,"_f",Math.min(1,y.firm),E,3),Math.max(0,y.firm-1),1,0)}for(let y of b.peb){let k=C(y.n),tt=y.x-Yt,it=y.z-Lt,X=Math.hypot(tt,it)||1,j=tt/X,mt=it/X;for(let ct=0;ct<8;ct++){let Et=y.id*8+ct,Ht=Pc(Et*.7549),Dt=Pc(Et*.5698),jt=Pc(Et*.8191),Jt=ct<7?.065+.205*(ct+Ht)/7:-.09-.09*Ht,Ot=(Dt-.5)*.19,Kt=y.x+j*Jt-mt*Ot,Ue=y.z+mt*Jt+j*Ot,le=Math.min(1,Math.max(0,(k-ct*.04)/.2));if(le<=0)continue;let nn=Ap[(Et*5+y.id)%Ap.length];a.peb.add(Kt,z(Kt,Ue)-.002+.45*(1-le*le),Ue,(.72+.62*jt)*Math.min(1,.45+y.hp)*(le<1?-1:1),ce(Ht*6,Dt*6,jt*6),nn[0],nn[1],nn[2],Et%13)}}let W=(y,k)=>y<.32?k*(1-(y/.32)**2):y<.52?k*.1*Math.sin((y-.32)/.2*Math.PI):0;for(let y of b.items){let k=C(y.n),tt=J(y),it=I(y.x,y.z),X=y.id;if(y.k==="stone")a[X%2?"stone1":"stone0"].add(y.x,y.y+.1*tt+W(k,1.1),y.z,(.86+X*37%10*.012)*tt*(k<.3?-1:1),ce(X*1.7,X*2.3,X),1,.9+X*13%7*.03,1,X%97);else if(y.k==="tetra")a.tetra.add(y.x,it-.03+W(k,1.3),y.z,tt*(k<.3?-.98:.98),ce(.06*Math.sin(X),X*2.1,.05),1,1,1,X%97);else if(y.k==="fence"){let j=y.gone?C(y.gone):0;if(j>2.5)continue;a.fence.add(y.x,y.y+.02-j*.3,y.z,1+.1*(y.lv-1),ce(j*.6,-Math.acos(gr[y.a])*(y.a>8?-1:1),(1-Math.min(1,y.hp))*.1*(X%2?1:-1)),Math.min(1,k/.9),1,1,y.gone?Math.min(1,j):0)}else if(y.k==="tower"){let j=Math.min(1,Math.max(0,(it-y.y)/.49));if(j>.12&&k>.36&&a.pot.add(y.x,y.y-.01,y.z,1,ce(0,X*2.1,0),1,1,1,j),k<1.5){let mt=di[y.p],ct=k<.36?W(k,1.2):k<.72?-.02*Math.sin((k-.36)*17):(k-.72)**2*1.9,Et=k<1.1?1:1-(k-1.1)/.4;a.bucket.add(y.x,y.y+.53+ct,y.z,2.45*Et*(k<.32||k>.8?-1:1),ce(Math.PI+(k>.72?(k-.72)*1.2:0),X,0),mt[0],mt[1],mt[2],0)}}else if(y.k==="coral"){let j=f[X%3],mt=(.3+.75*y.full)*tt*Pn(k*1.4);a.coral.add(y.x,it-.02,y.z,mt,ce(0,X*1.7,0),j[0],j[1],j[2],0),G>.02&&t.light(y.x,y.z,.22,j[0]*.5*G,j[1]*.5*G,j[2]*.5*G)}else if(y.k==="net"){let j=y.gone?C(y.gone):0,mt=Math.min(1,k/.55);j<2.6&&a.net.add(y.x,it,y.z,(ys(y.lv)+(y.n2?(ys(y.lv-1)-ys(y.lv))*Math.exp(-6*C(y.n2)):0))*(.5+.5*mt)*1.06,Rp,y.gone?Math.max(0,.35-j*.3):Math.min(1,.35+y.hp),y.gone?j*.25:(1-mt)*(1-mt),0,X%11)}else if(y.k==="reed"){let j=Math.round(1+4.4*y.full+1.5*y.lv),mt=Pn(k*1.4)*(.55+.45*y.full)*(.92+.1*y.lv);for(let ct=0;ct<j;ct++){let Et=ct*2.4+X,Ht=ct?.06+.045*ct*(.6+.4*y.full):0,Dt=y.x+Math.sin(Et)*Ht,jt=y.z+Math.cos(Et)*Ht;a.reed.add(Dt,z(Dt,jt)-.02,jt,mt*(1-.05*ct),ce(0,Et*3,0),Pc(ct*.618+X*.3),1,1,0)}}else if(y.k==="sponge"){let j=.055+.045*y.lv,mt=C(y.drink??-999)<.2?1:0;a.sponge.add(y.x,it-.02,y.z,.92*tt*Pn(k*1.4)*(1+.025*mt*Math.sin(v*17)),ce(0,X*1.3,.03*mt*Math.sin(v*11)),1,1,1,_(y,"_f",y.full/j,E,5))}else if(y.k==="duck"){let j=y.y>it+.03?1:0;a.duck.add(y.x,y.y-.02+.012*j*Math.sin(v*3+X),y.z,(.94+.1*y.lv)*Pn(k*1.3),ce(j*.1*Math.sin(v*2.3+X),Math.PI+.35*Math.sin(X*2.1)+j*.2*Math.sin(v*.8),j*.1*Math.sin(v*2.9+X)),1,1,1,0)}else if(y.k==="penguin"){let j=y.st===1?1:0,mt=_(y,"_u",j,E,12);if(a.penguin.add(y.x,it-.005+Math.abs(Math.sin(v*3.1+X))*.012*(1-mt),y.z,.98*tt*Pn(k*1.3),ce(0,Math.PI+.5*Math.sin(v*.45+X),.055*Math.sin(v*3.1+X)*(1-mt)),mt,1,1,mt*(.6+.4*Math.sin(v*34))+.06+.05*Math.sin(v*1.7)),y.ice){let ct=y.st===2?Math.max(0,Math.min(1,(3.6+1.2*y.lv-y.cd)*5)):0,Et=Math.min(1,y.cd*4),Ht=y.ice,Dt=Math.max(1,Math.round(Ht.length/130));for(let jt=0;jt<Ht.length;jt+=Dt){let[Jt,Ot]=Ht[jt],Kt=-4.5+(Jt%146-.5)*.0625,Ue=-8+(Math.floor(Jt/146)-.5)*.0625,le=jt*7919%97/97;a.ice.add(Kt+(le-.5)*.05,Ot-.15+.07*le,Ue,(.85+.75*le)*ct*(.4+.6*Et)*(Dt>1?1.15:.9),ce((le-.5)*.7,le*40,(jt*31%89/89-.5)*.7),le,1,1,1-Et)}t.light(y.x,y.z,.5,.08,.22+.2*G,.4+.5*G)}}else if(y.k==="whale"){let j=b.at(y.x,y.z),mt=_(y,"_y",A.b[j]+A.h[j],E,5),ct=y.st===1?1:y.st===2?y.cd/2.6:0,Et=_(y,"_u",ct,E,4),Ht=(.94+.12*y.lv)*(1+.16*Et);a.whale.add(y.x+.05*Math.sin(v*.5+X),mt-.015+.02*Math.sin(v*1.5+X)-.05*(y.st===1?1:0),y.z,Ht*Pn(k*1.1),ce(.1*Math.sin(v*1.2+X)+(y.st===1?.22:0),Math.PI+.45*Math.sin(v*.23+X),.06*Math.sin(v*.9)),1,1,1,v+X)}else if(y.k==="turtle"){let j=y.st===1||y.st===2;y._w=(y._w??0)+E*(j?y.st===2?11:7.5:.8),a.turtle.add(y.x,_(y,"_y",z(y.x,y.z),E,9)+(y.st===2?.012*Math.abs(Math.sin(y._w)):0),y.z,.92*tt*Pn(k*1.3),Ip(b,y.x,y.z,w(y,"_a",Math.atan2(y.c1??0,y.c2??-1),E,4)),1,1,1,y._w)}else if(y.k==="squid"){let j=X*1.3,mt=(y.tx??y.x)-y.x,ct=(y.tz??y.z)-y.z,Et=_(y,"_e",y.st===1?1:0,E,9);a.squid.add(y.x,it-.01,y.z,.96*tt*Pn(k*1.3),ce(0,j,0),(mt*Math.cos(j)-ct*Math.sin(j))/tt,(mt*Math.sin(j)+ct*Math.cos(j))/tt,Et,0)}else if(y.k==="pit"){let j=y.st===1?1:y.st===2?Math.min(1,y.cd):0;a.pit.add(y.x,it+.004,y.z,(.92+.1*y.lv)*Pn(k*1.5),Ip(b,y.x,y.z,X),X*7%10/10,1,1,_(y,"_o",j,E,16))}else if(y.k==="clam"){let j=C(y.n1??-999),mt=y.n1?Math.atan2(y.tx-y.x,y.tz-y.z):Math.PI;a.clam.add(y.x,it-.03,y.z,.98*tt*Pn(k*1.3)*(1+.1*Math.exp(-j*9)*Math.sin(j*30)),ce(-.1,w(y,"_a",mt,E,9),0),1,1,1,.05*Math.sin(v*1.7+X)+(j<.6?-.34*Math.exp(-j*7):0)),G>.02&&t.light(y.x,y.z,.24,.05*G,.3*G,.75*G)}else if(y.k==="pearl"){let j=Math.exp(-2.2*C(y.n1??-999));a.pearl.add(y.x,it-.02,y.z,.96*tt*Pn(k*1.3),ce(-.08,Math.PI+.4*Math.sin(X),0),1,1,1,j),t.light(y.x,y.z,.26,.9*(.12+.6*G+j),.7*(.12+.6*G+j),.62*(.12+.6*G+j))}else if(y.k==="lamp"){let j=V*(.93+.07*Math.sin(v*9+X)*Math.sin(v*5.3+X*2))*Math.min(1,Math.max(0,k*2-.8)),mt=X*2.4,ct=tt*1;a.lamp.add(y.x,it-.03,y.z,ct*Pn(k*1.4),ce(.03*Math.sin(X),mt,.03*Math.cos(X)),1,1,1,j),t.light(y.x-.12*ct*Math.cos(mt),y.z+.12*ct*Math.sin(mt),.42*ct,2.9*j,1.42*j,.42*j)}else if(y.k==="gull"){let j=v*.62+X*2.1,mt=Yt+2.1*Math.cos(j),ct=Lt-.2+1.7*Math.sin(j),Et=2.45+.18*Math.sin(v*.9+X),Ht=mt,Dt=Et,jt=ct,Jt=2.6;if(y.st===1){let Le=b.crabs.find(q=>q.id===y.c),un=Math.min(1,y.t/1);Le&&(Ht=Le.x,jt=Le.z,Dt=I(Le.x,Le.z)+.28+(1-un)*1.6,Jt=3+6*un)}else if(y.st===2){let Le=Math.min(1,y.t/1.7);Ht=y.tx*(1+.5*Le),jt=y.tz-Le*6.5,Dt=.5+2.4*Le,Jt=6}y._p??=[mt,Et+3,ct];let Ot=y._p,Kt=Ot[0],Ue=Ot[2],le=Math.min(1,E*Jt);if(Ot[0]+=(Ht-Ot[0])*le,Ot[1]+=(Dt-Ot[1])*le,Ot[2]+=(jt-Ot[2])*le,E>0){let Le=(Ot[0]-Kt)/E,un=(Ot[2]-Ue)/E;Le*Le+un*un>.02&&w(y,"_a",Math.atan2(Le,un),E,6)}let nn=y.st?1:Math.sin(v*.7+X)>0?.9:.12;y._w=(y._w??0)+E*(6+6*nn),a.gull.add(Ot[0],Ot[1],Ot[2],1.05,ce(y.st===1?.5:-.05,y._a??0,.25),nn,1,1,y._w)}}if(M){let y=Math.max(I(M.x,M.z),A.b[b.at(M.x,M.z)]+A.h[b.at(M.x,M.z)])+.14+.02*Math.sin(v*5),k=M.x,tt=M.z,it=M.k;if(it==="stone")a.stone0.add(k,y+.1,tt,.9,ce(1,2,0),1,1,1,1);else if(it==="fence")a.fence.add(k,y,tt,1,ce(0,-Math.acos(gr[M.a])*(M.a>8?-1:1),0),1,1,1,0);else if(it==="tower")a.pot.add(k,y-.02,tt,1,ce(0,1,0),1,1,1,1);else if(it==="net")a.net.add(k,I(k,tt),tt,ys(1)*1.06,Rp,1,.1,0,1);else if(it==="reed")for(let X=0;X<3;X++)a.reed.add(k+Math.sin(X*2.1)*.07,y-.12,tt+Math.cos(X*2.1)*.07,.75,ce(0,X*2,0),X*.3,1,1,0);else it==="squid"?a.squid.add(k,y,tt,.96,ce(0,0,0),0,0,0,0):it==="coral"?a.coral.add(k,y,tt,.6,ce(0,1,0),1,.4,.42,0):it==="lamp"?a.lamp.add(k,y,tt,1,ce(0,1,0),1,1,1,V):a[it]&&a[it].add(k,y,tt,.96,ce(0,Math.PI,0),0,1,1,it==="whale"?v:0)}for(let y of b.shells){let k=I(y.x,y.z),tt=y.v>2?"star":y.v>1?"snail":"scallop",it=Math.min(1,(T-y.t)*2),X=y.a*6.283,j=y.a*7%1;a[tt].add(y.x,k+.012,y.z,(tt==="star"?2.3:2.5)*(.92+.18*j)*it*(1+.05*Math.sin(v*3+y.id)),zp(b,y.x,y.z,X),j,y.a*13%1,y.a*29%1,0)}for(let y of b.crabs){let k=b.at(y.x,y.z),tt=y.st===1,it=2.9*Hs[y.k].s,X=y.k===2,j=y.x,mt=y.z,ct=_(y,"_y",z(j,mt)+Math.min(X?.02:.06,A.h[k]),E,10),Et=0,Ht=0,Dt=1;y.w=(y.w??0)+(tt?E*(X?.8:1.1):0),w(y,"_a",Math.atan2(y.d,y.c),E,6);let jt=0;if(y.st===2&&(jt=Math.sin(v*(X?13:21))*.1,Et=.2+jt*.5),y.st===3){let Ot=b.items.find(Kt=>Kt.id===y.by);if(Ot?.k==="pit")ct-=Math.min(.24,y.t*1.4)*.8,Dt=1-Math.min(.25,y.t*.5),Ht=Math.sin(v*24)*.2;else if(Ot){let Kt=Ot._e??0;j+=(Ot.x-j)*.35*Kt,mt+=(Ot.z-mt)*.35*Kt,ct+=.3*Kt,Ht=Math.sin(v*20)*.3}}else if(y.st===5){let Ot=y.t;Et=Math.min(1,Ot*3.2)*Math.PI,ct+=.9*Ot*(1.1-Ot)*1.4+.1,j+=(y._vx??=(Math.random()-.5)*.9)*Ot,mt-=.9*Ot,Dt=Ot>.75?1-(Ot-.75)/.35:1}else if(y.st===6){let Ot=b.items.find(Kt=>Kt.id===y.by);Ot?._p&&(j=Ot._p[0],ct=Ot._p[1]-.3,mt=Ot._p[2]),Et=.6,Ht=Math.sin(v*22)*.35,Dt=y.t>1.3?Math.max(0,1-(y.t-1.3)/.4):1}let Jt=Math.max(0,1-C(y.hurt)*6);if(a.crab.add(j,ct+.004,mt,it*Dt*(1+.12*Jt),ce(Et,-y._a+Math.PI/2*0+jt,Ht),y.k,Jt,1,tt?y.w+.01:y.st===3||y.st===6?v*3:0),y.foe>=0&&y.st<7){let Ot=di[y.foe]??di[0],Kt=y.k===2?2.5:1;a.bucket.add(j,ct+(.338*Kt+.012*Math.sin((y.w??0)*9))*Dt,mt,.66*Kt*Dt,ce(Et+Math.PI+.1,-y._a+jt,Ht+.08),Ot[0],Ot[1],Ot[2],0)}y.k===1&&y.st<7&&a.snail.add(j,ct+.13*Dt,mt,6.2*Dt,ce(Et-.5,-y._a+1.6,Ht+.2),.3,.6,.9,0)}for(let y of S){let k=I(y.x,y.z),tt=di[y.id],it=y.k,X=k,j=0,mt=0;if(y.t===0){let ct=.5+.5*Math.sin(it*9);X+=.13+.05*ct,j=.95+.42*ct,mt=.12}else if(y.t===1){let ct=.5+.5*Math.sin(it*10);X+=-.075+.085*ct,j=.42+.5*ct}else{let ct=Math.abs(Math.sin(it*9.5));X+=.035+.16*ct,j=1.36-.1*ct}y.act||(X=k+.1+.02*Math.sin(v*2+y.id),j=.55,mt=.15),_(y,"lift",X,E,26),_(y,"rx",j,E,24),_(y,"rz",mt,E,12),g.setFromEuler(Up.set(y.rx,y.turn,y.rz,"YXZ")),a.shovel.add(y.x,y.lift,y.z,y.act?1.55:-1.55,g,tt[0],tt[1],tt[2],0)}for(let y of b.K){if(y.k!=="foe"||T<y.t-3.4||T>y.t+14)continue;let k=di[y.from]??di[0],tt=y.t-T,it=Math.min(1,(T-y.t+3.4)/.9),X=y.x,j,mt,ct=0,Et=it;if(tt>0){let jt=.4+b.tide,Jt=Math.sqrt(jt)+tt*.0861;mt=-8-(Jt*Jt-jt)/.055,j=b.tide+y.H*.95}else{if(y._z??=Math.min(-1.2,-8+1.4*-tt),A.h[b.at(X,y._z)]>.035&&y._st===void 0){let Ot=-9,Kt=y._z;for(let Ue=-.15;Ue<.95;Ue+=.0625){let le=b.at(X,y._z+Ue);A.h[le]>.04&&A.b[le]+A.h[le]-Ue*.05>Ot&&(Ot=A.b[le]+A.h[le]-Ue*.05,Kt=y._z+Ue)}Kt>y._z&&(y._z+=Math.min((Kt-y._z)*Math.min(1,E*7),E*2.6))}else-tt>3&&E>0&&(y._st??=T);mt=y._z;let Jt=b.at(X,mt);j=A.b[Jt]+A.h[Jt],y._st!==void 0&&(Et=Math.max(0,1-Math.max(0,T-y._st-2.2)*1.6),ct=.3)}if(Et<=0)continue;let Ht=_(y,"_y",j,E,9),Dt=-(_(y,"_v",j,E,3)-Ht);a.boat.add(X+.05*Math.sin(v*1.1+y.s),Ht-.035+.015*Math.sin(v*3+y.s),mt,1.45*Et,ce(ct+.1*Math.sin(v*2.2+y.s)-Math.min(.5,Math.max(-.5,Dt*2.4)),.35*Math.sin(y.s),.12*Math.sin(v*1.7+y.s)),k[0],k[1],k[2],y.s%7)}let D=b.thief;if(D){let y=Math.max(I(D.x,D.z),A.b[b.at(D.x,D.z)]+A.h[b.at(D.x,D.z)])+.92,k=D.x<0?-1:1,tt=D.st===0?Math.min(1,D.t/2.2):D.st===1?1:1-Math.min(1,D.t/2.4),it=1-(1-tt)*(1-tt),X=D.x+k*3.6*(1-it),j=D.z-6.5*(1-it),mt=y+2.6*(1-it)+.06*Math.sin(v*2.3),ct=di[D.from]??di[0],Et=D.st===0?Math.atan2(-k*3.6,6.5):D.st===1?Math.PI:Math.atan2(k*3.6,-6.5);w(D,"_a",Et,E,5),D._w=(D._w??0)+E*(D.st===1?15:11),D.at=[X,mt,j],a.gull.add(X,mt,j,1.3,ce(D.st===1?-.42:-.05,D._a,.05*Math.sin(v*3)),1,1,1,D._w),a.bucket.add(X,mt-.4-(D.st===1?.05*Math.abs(Math.sin(v*5.2)):0),j+(D.st===1?-.1:0),.95,ce(.12*Math.sin(v*4),v*.6,.12*Math.cos(v*3.3)),ct[0],ct[1],ct[2],0),(D.st>1&&D.got!==0||D.st===1&&D.t<.3)&&a.scallop.add(X,mt-.24,j,2.2,ce(.6,v*2,.4),.3,.4,.2,0)}if(b.mirror>0){let y=Math.min(1,(45-b.mirror)*2.5),k=I(Yt,Lt-1.35)+.52+.04*Math.sin(v*1.9),tt=4.6*Pn(y)*(b.mirror<4?.85+.15*Math.sin(v*12):1);a.scallop.add(Yt,k,Lt-1.35,tt,ce(-1.35,Math.PI+.7*Math.sin(v*.9),0),.05,.9,.95,0),t.light(Yt,Lt-1.35,.6,.55,.85,1)}if(b.p.filter(y=>y.on).forEach((y,k)=>{let tt=k%2?-1:1,it=tt*(2.15+.42*(k>>1)+.1*Math.sin(y.id*5)),X=2.35+.25*Math.sin(y.id*3+1),j=b.at(it,X),mt=A.h[j],ct=Math.max(A.b[j],A.b[j]+mt-.05),Et=di[y.id],Ht=mt>.06?1:0;a.bucket.add(it,ct-.012,X,1.25,ce(Ht*.13*Math.sin(v*1.9+k),y.id*2.2+Ht*.2*Math.sin(v*.7),Ht*.13*Math.sin(v*2.3+k*2)),Et[0],Et[1],Et[2],0)}),wt.warm.value>.01){for(let y of b.parts)if(y.r&&y.hp>.05){let k=wt.warm.value*(.5+.5*y.hp)*(.94+.06*Math.sin(v*7+y.i*3));t.light(Yt+y.x*1.18,Lt+y.z*1.18-.12,.42,1.9*k,.85*k,.22*k)}}x.pose(b.dome>0?Math.min(1,(9-b.dome)*2.2):0,b.dome,v,E,b._d??={left:0});let B=wt.gul.value;B[0].w=B[1].w=0;let nt=0;v>c&&E>0&&!L&&(c=v+14+16*Math.random(),o(v),Math.random()<.4&&(o(v+.7),l.at(-1).d=l.at(-2).d,l.at(-1).z=l.at(-2).z+.9));for(let y=l.length;y--;){let k=l[y],tt=v-k.t;if(tt<0)continue;if(tt*k.v>24){l.splice(y,1);continue}let it=tt*k.v-12,X=Math.sin(tt*.8+k.ph)>-.15?1:.12,j=k.z+k.b*it*it*.25+.4*Math.sin(tt*.7),mt=(k.b*it*.5+.28*Math.cos(tt*.7)/k.v)*k.d;_(k,"a",X,E,3),k.w=(k.w??0)+E*(5+5*k.a),a.gull.add(it*k.d,k.y+.12*Math.sin(tt*1.1)-.05*Math.sin(k.w)*k.a,j,1,ce(-.05,Math.PI/2*k.d-Math.atan(mt)*k.d,Math.atan(mt)*.8),k.a,1,1,k.w)}for(let y of b.items)if(y.k==="gull"&&y._p&&nt<2){let k=wt.sunDir.value,tt=(y._p[1]-.1)/Math.max(.12,k.y);B[nt++].set(y._p[0]-k.x*tt,y._p[2]-k.z*tt,Math.tan((y._a??0)+1.57)||0,1)}p("end")}}}var O_=new Xn,Ip=(i,t,e,n)=>O_.copy(zp(i,t,e,n));function B_(i){let t=new za(ra,48,28),e={...wt,k:$e(0),pop_:$e(0)},n=new ie(t,new xe({uniforms:e,transparent:!0,depthWrite:!1,toneMapped:!1,blending:ln,blendSrc:Fe,blendDst:ei,blendSrcAlpha:Yn,blendDstAlpha:Fe,vertexShader:"uniform float k,time; varying vec3 P,N; void main(){ N=normal; vec3 q=position*(k+.012*sin(position.y*5.+time*4.)*k+.010*sin(position.x*6.-time*3.)); P=q+vec3(0.,.12,1.65); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",fragmentShader:`${Ee} varying vec3 P,N; void main(){ vec3 v=normalize(P-eye), n=normalize(N); float c=abs(dot(n,v)), F=pow(1.-c,2.6), th=n.y*1.4+vn(n.xz*2.6+time*.25)*.9+vn(n.xy*5.-time*.2)*.35+time*.05; vec3 film=.5+.5*cos(6.2832*(vec3(0.,.33,.67)+th)); vec3 r=reflect(v,n); vec3 sk=clear(vec3(r.x,abs(r.y),r.z)); vec3 h=normalize(sunDir-v); float sp=pow(max(dot(n,h),0.),260.)*9.+pow(max(dot(-n,h),0.),200.)*3.; vec3 col=(film*.85+.35)*(sk*1.3+sunC*.10+vec3(.05,.10,.16)*night*3.)*(F*1.15+.045)+sunC*min(sp,1.6)*.35*(1.-.80*night); gl_FragColor=vec4(col,F*.35+.02); }`}));return n.frustumCulled=!1,n.renderOrder=16,n.visible=!1,i.add(n),{m:n,pose(s,r,a,l,o){r>0?(o.left=.22,e.k.value=Pn(s*1)*(r<.4?1+.05*Math.sin(a*40):1),n.visible=!0):o.left>0?(o.left-=l,e.k.value=1+(.22-o.left)*.5,n.visible=o.left>.11):n.visible=!1}}}var Lp="float s=vn(Q.xy*23.+C.w*3.)*.5+vn(Q.yz*47.)*.3+vn(Q.zx*110.)*.2; a=mix(vec3(.20,.195,.19),vec3(.46,.43,.39),s)*vec3(1.,C.g,C.g*.97); a*=mix(.62,1.,smoothstep(.30,.55,vn(Q.xz*14.+C.w))); a=mix(a,vec3(.62,.60,.56),smoothstep(.72,.80,vn(Q.yx*8.+vec2(Q.z*9.,C.w)))*.5); n=bump(Q,n,3.1,.55); n=bump(Q.yzx,n,9.,.30); float wl=smoothstep(.10,.0,P.y-texture2D(fF,fuv(P.xz)).a); a*=mix(1.,.50,wl); gl=.10+.6*wl; ro=30.;",H_="float g=vn(vec2(Q.x*7.,Q.y*160.+Q.z*90.))*.55+vn(vec2(Q.x*19.,Q.y*420.))*.45; a=mix(vec3(.235,.185,.145),vec3(.58,.50,.41),g)*(.82+.36*vn(vec2(floor(Q.y/.118+.18)*7.3,1.))); if(abs(Q.z-.032)<.03&&abs(M.y)<.5&&Q.z>.0165) a*=vec3(.92,.86,.78); if(E.y>.5){ a=vec3(.62,.50,.33)*(.65+.6*vn(vec2(Q.x*150.+Q.y*260.,Q.z*150.))); } n=bump(Q*vec3(.3,2.,1.),n,3.,.55); float wl=smoothstep(.22,.02,P.y-texture2D(fF,fuv(P.xz)).r); a=mix(a,pow(a,vec3(1.35))*.62,wl); gl=.04+.35*wl; ro=22.;",Dp="float r=length(Q.xz+vec2(0.,.040)), b=.5+.5*sin(r*330.+C.r*6.); vec3 t=mix(vec3(.86,.44,.30),vec3(.90,.72,.50),C.g); t=mix(t,vec3(.70,.50,.62),step(.8,C.b)); a=mix(vec3(.93,.88,.80),t,(.30+.45*b)*(.55+.45*C.r)); a*=.80+.25*vn(Q.xz*500.); gl=.5; ro=70.;",Fp="a*=.92+.16*vn(Q.xy*240.); float sd=smoothstep(.13,.03,Q.y)*smoothstep(.35,.62,vn(Q.xy*70.)*.6+vn(Q.xy*24.)*.4); a=mix(a,vec3(.50,.40,.28),sd*.8); gl=1.-.85*sd; ro=95.;";function V_(i=26){let t=new We(2,2,i,i).rotateX(-Math.PI/2),e=t.attributes.position.count,n=new Ke,s=new Float32Array(e*4),r=new Float32Array(e*2);for(let a=0;a<e;a++)s.set([0,1,0,1],a*4),r.set([255,0],a*2);return n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("nor",new Oe(s,4)),n.setAttribute("ak",new Oe(r,2)),n.userData.s=1,n}function G_(){let i=[-.29,.15,0],t=[.29,.15,0],e=[0,.27,0],n=[-.13,0,0],s=[.13,0,0],r=[];for(let p of[1,-1]){let g=[0,.082,.098*p],x=[0,.03,.03*p];r.push([i,n,g,0,p],[n,s,g,0,p],[s,t,g,0,p],[i,g,x,0,-p],[g,t,x,0,-p],[[-.135,.05,.012*p],[.135,.05,.012*p],e,1,p])}let a=r.length*3,l=new Float32Array(a*3),o=new Float32Array(a*4),c=new Float32Array(a*2),h=yr(),f=yr();r.forEach(([p,g,x,d,m],_)=>{h.set(...g).sub(f.set(...p));let w=yr(...x).sub(f);h.cross(w).normalize(),h.z*m<0&&(h.negate(),[g,x]=[x,g]),[p,g,x].forEach((b,E)=>{l.set(b,(_*3+E)*3),o.set([h.x,h.y,h.z,1],(_*3+E)*4),c.set([255*(b[1]<.06&&d===0?.72:1),d],(_*3+E)*2)})});let u=new Ke;return u.setAttribute("position",new Oe(l,3)),u.setAttribute("nor",new Oe(o,4)),u.setAttribute("ak",new Oe(c,2)),u.setIndex(Array.from({length:a},(p,g)=>g)),u.userData.s=1,u}function W_(i,t,e,n){let s=(c,h,f)=>Kn(i,t,n[c],h,{tex:e,...f}),r="vec3 spin(vec3 q,vec3 o,int ax,float w){ q-=o; float s=sin(w), c=cos(w); if(ax==0) q.yz=vec2(c*q.y-s*q.z,s*q.y+c*q.z); else if(ax==1) q.xz=vec2(c*q.x+s*q.z,-s*q.x+c*q.z); else q.xy=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return q+o; }",a=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.yz=vec2(c_*q.y-s_*q.z,s_*q.y+c_*q.z); q+=o_; n.yz=vec2(c_*n.y-s_*n.z,s_*n.y+c_*n.z); }`,l=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.xz=vec2(c_*q.x+s_*q.z,-s_*q.x+c_*q.z); q+=o_; n.xz=vec2(c_*n.x+s_*n.z,-s_*n.x+c_*n.z); }`,o=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.xy=vec2(c_*q.x-s_*q.y,s_*q.x+c_*q.y); q+=o_; n.xy=vec2(c_*n.x-s_*n.y,s_*n.x+c_*n.y); }`;return{block:s("block",110,{look:"vec3 g0=grain(P,n); a=g0; n=bump(P,n,1.9,.40); n=bump(P+.37,n,6.3,.22); a=mix(pow(a,vec3(1.16))*vec3(.86,.76,.65),a*vec3(1.0,.92,.82),.6*smoothstep(.35,.95,ao)); float sk=smoothstep(.17,.06,Q.y), dr=1.-smoothstep(.22,.66,texture2D(fA,fuv(P.xz)).g); a=mix(a,mix(pow(g0,vec3(1.27))*vec3(.70,.665,.62),g0*vec3(1.10,1.02,.925),dr),sk); ao=mix(ao,1.,sk*.7); float wl=smoothstep(.05,.0,P.y-texture2D(fF,fuv(P.xz)).r-max(0.,texture2D(fW,fuv(P.xz)).x)); a=mix(a,pow(a,vec3(1.3))*.62,wl*.8*(1.-sk*.8)); a*=mix(vec3(1.),mix(vec3(.76,.73,.70),vec3(1.10,1.08,1.05),C.x),1.-sk); gl=.04+.16*C.y*(1.-sk); ro=18.; so=.02;"}),peb:s("peb",1e3,{look:"float s=texture2D(noi,Q.xz*5.+C.w).r; a*=.70+.55*s; a=mix(a,a*1.5+.05,smoothstep(.62,.68,texture2D(noi,Q.xy*3.3+C.w*1.7).g)*.5); float w=smoothstep(.03,.0,texture2D(fW,fuv(P.xz)).x-.004); gl=mix(.75,.12,w); a*=mix(.62,1.,w); ro=60.; so=.03;"}),net:Kn(i,t,V_(),14,{tex:e,shadow:!1,two:!0,head:"uniform sampler2D fF;",bend:"vec2 w=q.xz*abs(a.w)+a.xz; vec4 F0_=textureLod(fF,fuv(w),0.), F1=textureLod(fF,fuv(w+vec2(.06,0.)),0.), F2=textureLod(fF,fuv(w+vec2(0.,.06)),0.); float y=max(F0_.r,F0_.a), dr=c.y*(.75+.25*sin(q.x*5.+q.z*4.+time*9.)); q.y=(y-a.y+dr*.8)/abs(a.w)+.030; n=normalize(vec3(y-max(F1.r,F1.a),.06,y-max(F2.r,F2.a)));",look:"float r=length(Q.xz)+.045*sin(atan(Q.x,Q.z)*5.+C.w*3.); vec2 p=vec2(Q.x+Q.z,Q.x-Q.z)*4.6+C.w*.31, g=abs(fract(p)-.5); float l=min(g.x,g.y), kn=length(g), t=texture2D(noi,Q.xz*1.35+C.w*.37).r+.10*texture2D(noi,Q.xz*6.).g, lf=smoothstep(.66,.69,t), rim=smoothstep(.050,.030,abs(r-.94)), hole=texture2D(noi,Q.xz*.9+C.w*.7).g-(1.-C.x)*.62; if(r>.985||hole<.0||(l>.090&&kn>.17&&lf<.5&&rim<.5)) discard; a=mix(vec3(.22,.225,.09),vec3(.10,.125,.04),smoothstep(.02,.095,l)); vec3 kelp=mix(vec3(.050,.135,.030),vec3(.20,.31,.055),texture2D(noi,Q.xz*5.+.3).g); a=mix(a,kelp,lf); a=mix(a,vec3(.44,.35,.20),rim*(1.-lf)); n=bump(P,n,5.,.35); em=kelp*sunC*.03*lf; gl=mix(.25,.9,lf); ro=34.; so=.03;"}),reed:s("grass",110,{shadow:!1,two:!0,bend:"float w=sin(time*1.6+a.x*1.7+a.z)*.6+sin(time*3.1+a.x*3.)*.3; q.x+=(w*.07+.04)*q.y*q.y*3.;",look:"a=mix(vec3(.075,.17,.035),mix(vec3(.24,.44,.09),vec3(.56,.62,.20),C.x*.6),smoothstep(.3,1.,E.x)); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.30,.44,.08)*sunC*th*.16*E.x; gl=.10;"}),boat:Kn(i,t,G_(),8,{tex:e,two:!0,look:"float w=texture2D(noi,Q.xy*3.+C.w).r; a=mix(vec3(.88,.87,.83),vec3(.95,.95,.93),w); float rim=smoothstep(.030,.012,abs(Q.y-(.082+abs(Q.x)*.235))); if(E.y>.5) a=mix(C.rgb,C.rgb*.72,smoothstep(.02,.0,abs(Q.x)-.002)*.6); else a=mix(a,C.rgb,rim); float wl=smoothstep(.05,.0,Q.y); a*=mix(vec3(1.),vec3(.66,.74,.78),wl); gl=.10; ro=20.; so=.05; em=a*sunC*max(dot(-n,sunDir),0.)*.10;"}),tetra:s("tetra",14,{wet:!0,look:"float s=texture2D(noi,Q.xz*1.4+Q.y+C.w).r; a=mix(vec3(.36,.355,.34),vec3(.56,.545,.51),s); a*=.82+.3*texture2D(noi,Q.xy*5.+C.w).g; float y=P.y-texture2D(fF,fuv(P.xz)).r; a=mix(a,vec3(.10,.15,.055),smoothstep(.16,.02,y+.10*(s-.5))*.75); n=bump(Q,n,2.6,.30); gl=.06+.5*smoothstep(.10,.0,y); ro=26.; so=.05;"}),coral:s("coral",14,{wet:!0,bend:"q.xz+=sin(time*1.3+a.x*3.+q.y*5.)*.010*q.y;",look:"float h=smoothstep(.12,.44,Q.y); a=mix(C.rgb*.62,C.rgb*1.05,smoothstep(.3,1.,ao)); a=mix(a,vec3(1.,.90,.84),h*h*.65); if(E.y>1.5) a=mix(vec3(.36,.50,.12),vec3(.78,.80,.32),smoothstep(.4,.9,ao)); n=bump(Q,n,6.,.35); gl=.30; ro=22.; em=C.rgb*night*(.10+.25*h);"}),sponge:s("sponge",14,{bend:"float f=c.w; q.xz*=1.+f*.30*sin(clamp(q.y/.30,0.,1.)*3.14); q.y*=1.+.12*f;",look:"a=mix(vec3(.95,.70,.20),vec3(.70,.42,.075),C.w*.75)*mix(.42,1.05,smoothstep(.2,.9,ao)); a*=.88+.24*texture2D(noi,Q.xy*6.).r; n=bump(Q,n,7.,.35); gl=.10+.45*C.w; ro=24.;"}),duck:s("duck",10,{look:"a=E.y>1.5?vec3(1.,.30,.03):vec3(1.,.74,.045); so=.045; gl=1.; ro=130.; ao=mix(ao,1.,.3); a*=.97+.06*smoothstep(-.2,.6,n.y); vec3 e_=(Q-vec3(sign(Q.x)*.046,.268,.236))/vec3(.0185,.0215,.030); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.010),eg); em=vec3(.85)*eg*smoothstep(.42,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x);"}),penguin:s("penguin",10,{bend:`if(k>1.5&&k<2.5){ float e=sign(q.x); ${o("vec3(e*.105,.27,0.)","e*(.10+c.w*1.25)")} } if(k<2.5&&c.r>.01){ ${a("vec3(0.,.02,0.)","c.r*.34*smoothstep(.05,.35,q.y)")} }`,look:"if(E.y<.5){ float be=smoothstep(.0,.022,Q.z-.030-.9*max(0.,abs(Q.x)-.052)-.10*smoothstep(.28,.42,Q.y)), ck=smoothstep(.028,.012,length((Q-vec3(sign(Q.x)*.060,.318,.036))*vec3(1.,.7,1.))-.012); a=mix(vec3(.022,.028,.045),vec3(.90,.91,.92),be); a=mix(a,vec3(1.,.66,.10),ck); a=mix(a,vec3(1.,.80,.30),be*smoothstep(.20,.29,Q.y)*smoothstep(.34,.28,Q.y)*.55); gl=.22; ro=22.; float fc=smoothstep(.052,.040,length((Q-vec3(sign(Q.x)*.030,.362,.072))*vec3(1.,.88,.9)))*step(.02,Q.z); a=mix(a,vec3(.93,.93,.92),fc); vec3 e_=(Q-vec3(sign(Q.x)*.034,.366,.082))/vec3(.0140,.0165,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.008),eg); em=vec3(.85)*eg*smoothstep(.45,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else if(E.y<1.5){ vec3 e_=(Q-vec3(sign(Q.x)*.034,.366,.082))/vec3(.0140,.0165,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(vec3(.93),vec3(.008),eg); gl=1.; ro=200.; em=vec3(.85)*eg*smoothstep(.45,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else if(E.y<2.5){ a=mix(vec3(.03,.035,.055),vec3(.85),smoothstep(.2,-.4,M.x*sign(Q.x))); gl=.2; } else { a=vec3(1.,.40,.05); gl=.3; } so=.03;"}),whale:s("whale",5,{wet:!0,bend:`if(q.z<-.12){ float w=sin(c.w*2.4)*.30*smoothstep(-.12,-.55,q.z); ${a("vec3(0.,.02,-.12)","w")} } if(k>2.5){ ${o("vec3(sign(q.x)*.19,-.06,.16)","sign(q.x)*sin(c.w*1.7)*.28")} }`,look:"float be=smoothstep(.02,-.05,Q.y+.03*sin(Q.z*7.)); a=mix(vec3(.075,.165,.27),vec3(.13,.27,.40),texture2D(noi,Q.xz*2.).r); a=mix(a,vec3(.86,.90,.92),be); a*=1.-.35*be*smoothstep(.75,.98,sin(Q.x*105.))*smoothstep(.0,.2,Q.z); a=mix(a,vec3(.70,.80,.86),smoothstep(.62,.70,texture2D(noi,Q.zy*3.7+.3).g)*.35*(1.-be)); vec3 e_=(Q-vec3(sign(Q.x)*.202,.035,.300))/vec3(.030,.024,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); eg*=step(.15,abs(Q.x)); a=mix(a,vec3(.95),smoothstep(1.45,1.32,ey)*step(.15,abs(Q.x))); a=mix(a,vec3(.008),eg); em=vec3(.9)*eg*smoothstep(.45,.30,length(e_.yz-vec2(.35,.25)))*(.25+sunC.x*.10+skyC.x); so=.045; gl=.95; ro=70.;"}),turtle:s("turtle",8,{bend:`if(k>2.5){ float e=sign(q.x), f=q.z>0.?1.:-1.; ${l("vec3(e*.15,.045,.16*f)","e*sin(c.w+(e*f>0.?0.:3.1))*.42")} q.y+=max(0.,sin(c.w+(e*f>0.?1.57:4.7)))*.035*smoothstep(.12,.3,abs(q.x)); }`,look:"if(E.y<.5){ vec2 h=Q.xz*vec2(8.2,7.4)+vec2(.0,.35); h.x+=.5*mod(floor(h.y),2.); vec2 g=fract(h)-.5; float e=max(abs(g.x)*1.05,abs(g.y)); float ed=smoothstep(.40,.48,e); a=mix(mix(vec3(.30,.22,.085),vec3(.50,.40,.15),smoothstep(.42,.0,e)),vec3(.11,.095,.045),ed); a=mix(a,vec3(.62,.58,.34),smoothstep(.055,.035,Q.y)); n=normalize(n+vec3(g.x,0.,g.y)*ed*.5); gl=.45; ro=40.; } else if(E.y<1.5){ a=vec3(.01); gl=1.; ro=160.; } else { a=mix(vec3(.30,.40,.17),vec3(.62,.66,.38),smoothstep(.45,.62,texture2D(noi,Q.xz*6.).r)); gl=.2; }"}),squid:s("squid",8,{wet:!0,bend:"if(k>2.5){ float i=k-3., w=i*.7854+.39, r=length(q.xz); vec2 d=vec2(sin(w),cos(w)); float L=length(c.xy), m=L>.01?pow(max(0.,dot(d,c.xy/L)),10.)*c.z:0., s=clamp((r-.06)/.36,0.,1.); q.y+=sin(time*2.2+i*1.9+r*9.)*.016*s; q.xz+=vec2(d.y,-d.x)*sin(time*1.6+i*2.3+r*7.)*.030*s; vec2 t=c.xy*s; q=mix(q,vec3(t.x+q.x*.10,.05+.26*sin(s*2.6)*L+.02,t.y+q.z*.10),m); } else { q.y+=.010*sin(time*2.+a.x); q.xz*=1.+.03*sin(time*2.+a.x)*smoothstep(.1,.3,q.y); }",look:"if(E.y>.5&&E.y<1.5){ a=vec3(.96,.93,.84); gl=1.; ro=160.; vec3 e_=(Q-vec3(sign(Q.x)*.068,.176,.146))/vec3(.0165,.0190,.022); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.01),eg); em=vec3(.9)*eg*smoothstep(.55,.35,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else { float s=texture2D(noi,Q.xz*3.+Q.y*2.).r; a=mix(vec3(.62,.12,.13),vec3(.92,.34,.22),s); a=mix(a,vec3(1.,.72,.52),smoothstep(.66,.74,texture2D(noi,Q.xy*7.+Q.z*5.).g)*.6); if(E.y>2.5) a=mix(a,vec3(1.,.74,.62),smoothstep(.1,-.6,M.y)*.9); so=.045; gl=.55; ro=36.; }"}),pit:s("pit",14,{bend:"if(k>1.5){ float r=length(q.xz); q.y-=c.w*max(0.,.275-r)*1.15; q.xz*=1.+c.w*.10*(1.-r*3.); }",look:"if(E.y<.5){ a=grain(P,n)*vec3(.95,.86,.76); n=bump(P,n,3.,.4); } else if(E.y<1.5){ a=vec3(.012,.009,.006); ao=.2; } else { float v=abs(fract(atan(Q.x,Q.z)*1.432+.5)-.5); a=mix(vec3(.16,.22,.055),vec3(.38,.44,.14),smoothstep(.0,.3,v)); a=mix(a,vec3(.44,.32,.14),smoothstep(.4,.7,texture2D(noi,Q.xz*4.+C.x).r)*.7); gl=.12; }",two:!0}),clam:s("clam",14,{bend:`if(k>1.5){ ${a("vec3(0.,.115,-.135)","c.w")} }`,look:"if(E.y>.5&&E.y<1.5){ float s=texture2D(noi,Q.xz*7.).r; a=mix(vec3(.05,.12,.55),vec3(.10,.62,.80),smoothstep(.45,.7,s)); a=mix(a,vec3(.75,.35,.95),smoothstep(.10,.16,length(Q.xz))*.6); gl=.8; ro=60.; em=vec3(.08,.42,1.)*(.05+.65*night)*smoothstep(.5,.8,s); } else { float r=length(Q.xz+vec2(0.,.14)); a=mix(vec3(.80,.66,.55),vec3(.95,.90,.84),.5+.5*sin(r*120.)); a=mix(a,vec3(.86,.45,.42),smoothstep(.55,.9,texture2D(noi,Q.xz*3.+.4).g)*.35); a*=mix(.55,1.,ao); gl=.30; ro=36.; }"}),pearl:s("pearl",12,{bend:`if(k>1.5){ ${a("vec3(0.,.085,-.135)","c.w*.16")} }`,look:"if(E.y>.5&&E.y<1.5){ float f=pow(1.-max(dot(n,-normalize(P-eye)),0.),2.); a=mix(vec3(.95,.90,.88),vec3(.80,.72,.98),f); gl=1.; ro=140.; em=vec3(1.,.82,.70)*(.10+.55*night+.9*C.w*C.w); } else { float in_=smoothstep(.1,-.1,dot(normalize(vec3(Q.x,Q.y-.09,Q.z)),M)); a=mix(vec3(.23,.20,.19)*(.7+.7*texture2D(noi,Q.xz*5.).r),mix(vec3(.86,.80,.84),vec3(.66,.80,.86),texture2D(noi,Q.xz*2.4).g),in_); gl=.2+.6*in_; ro=40.; }"}),lamp:s("lamp",16,{bend:"if(k>.5&&k<2.5) q.x+=sin(time*1.9+a.x*5.)*.10*(q.y-.60);",look:"if(E.y<.5){ a=mix(vec3(.27,.20,.14),vec3(.58,.48,.36),texture2D(noi,vec2(Q.x*6.+Q.z*6.,Q.y*.9)).r); n=bump(Q,n,5.,.4); gl=.05; } else if(E.y<1.5){ float f=pow(max(dot(n,-normalize(P-eye)),0.),1.2); a=vec3(.9,.7,.4); gl=.6; ro=120.; em=vec3(3.6,1.75,.48)*C.w*(.35+.9*f); } else if(E.y<2.5){ a=vec3(.055,.06,.075); gl=.7; ro=50.; } else { a=vec3(.40,.38,.35)*(.7+.6*texture2D(noi,Q.xz*5.).g); }"}),palm:s("palm",8,{shadow:!1,two:!0,bend:"float w=sin(time*1.1+a.x)*.5+sin(time*2.3+a.z)*.25; q.x+=w*.035*q.y*q.y*.3; if(k>.5&&k<1.5){ float r=length(q.xz-vec2(.34,.08)); q.y+=sin(time*2.1+q.x*3.+q.z*4.+a.x)*.045*r; q.x+=w*.05*r; }",look:"if(E.y<.5){ a=mix(vec3(.28,.21,.15),vec3(.50,.40,.30),.5+.5*sin(Q.y*52.)); a*=.8+.4*texture2D(noi,Q.xy*2.).r; } else if(E.y<1.5){ a=mix(vec3(.045,.115,.022),vec3(.20,.31,.060),E.x); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.26,.40,.05)*sunC*th*.16; gl=.18; ro=20.; } else a=vec3(.30,.18,.07);"}),grass:s("grass",90,{shadow:!1,two:!0,bend:"float w=sin(time*1.6+a.x*1.7+a.z)*.6+sin(time*3.1+a.x*3.)*.3; q.x+=(w*.07+.05)*q.y*q.y*3.;",look:"a=mix(vec3(.10,.15,.035),mix(vec3(.30,.38,.10),vec3(.62,.58,.27),C.x),smoothstep(.3,1.,E.x)); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.36,.40,.09)*sunC*th*.14*E.x; gl=.05;"})}}var q_="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",uo=class{constructor(t){this.r=t;let e=new Ke;e.setAttribute("position",new Je([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new ie(e),this.quad.frustumCulled=!1,this.sc=new ti,this.sc.add(this.quad),this.cam=new gs;let n=l=>({value:l}),s=(l,o)=>new xe({uniforms:l,vertexShader:q_,fragmentShader:o,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:xi}),r=Rn;this.rt=new je(4,4,{type:r,samples:4,depthTexture:new Li(4,4,hi)}),this.b=Array.from({length:6},()=>new je(4,4,{type:r,depthBuffer:!1})),this.h=[0,1].map(()=>new je(4,4,{type:r,depthBuffer:!1})),this.prev=new Me,this.inv=new Me,this.vp=new Me,this.first=!0,this.down=s({t:n(null),px:n(new Gt),k:n(0)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.5+(texture2D(t,u+px*vec2(1.2,1.2)).rgb+texture2D(t,u+px*vec2(-1.2,1.2)).rgb+texture2D(t,u+px*vec2(1.2,-1.2)).rgb+texture2D(t,u-px*1.2).rgb)*.125; if(!(dot(c,vec3(1.))<1e5)) c=vec3(0.); if(k>0.){ c=min(c,vec3(26.)); float m=max(c.r,max(c.g,c.b)); c*=smoothstep(1.8,5.5,m)*.90+.10; } gl_FragColor=vec4(c,1.); }"),this.up=s({t:n(null),px:n(new Gt),k:n(1)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.25+(texture2D(t,u+px*vec2(1.,0.)).rgb+texture2D(t,u-px*vec2(1.,0.)).rgb+texture2D(t,u+px*vec2(0.,1.)).rgb+texture2D(t,u-px*vec2(0.,1.)).rgb)*.125+(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb)*.0625; gl_FragColor=vec4(c*k,1.); }"),this.up.blending=ln,this.up.blendSrc=this.up.blendDst=Fe,this.up.transparent=!0;let a="uniform vec2 nf; uniform vec4 fo; float coc(float z){ z=2.*nf.x*nf.y/(nf.y+nf.x-(z*2.-1.)*(nf.y-nf.x)); return z<fo.x?-min(1.,(fo.x-z)/fo.x*fo.z):z>fo.y?min(1.,(z-fo.y)/z*fo.w):0.; }";this.foc={nf:n(new Gt(.1,1e3)),fo:n(new ae(6,12,2,2))},this.half=s({t:n(null),d:n(null),px:n(new Gt),...this.foc},`precision highp float; precision highp sampler2D; uniform sampler2D t,d; uniform vec2 px; varying vec2 u; ${a} void main(){ vec3 c=vec3(0.); float w=0., k=coc(texture2D(d,u).r); for(int i=0;i<4;i++){ vec2 q=u+px*(vec2(float(i&1),float(i>>1))-.5); vec3 a=min(texture2D(t,q).rgb,vec3(40.)); float e=1./(1.+max(a.r,max(a.g,a.b))*.35); c+=a*e; w+=e; } gl_FragColor=vec4(c/w,k); }`),this.disc=s({t:n(null),px:n(new Gt),R:n(9)},"precision highp float; precision highp sampler2D; uniform sampler2D t; uniform vec2 px; uniform float R; varying vec2 u; void main(){ vec4 c=texture2D(t,u); float cr=abs(c.a), W=1., N=c.a<0.?-c.a:0.; vec3 s=c.rgb; float ig=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); for(int i=1;i<TAPS;i++){ float f=sqrt(float(i)/float(TAPS)), a=float(i)*2.399963+ig*.12; vec4 q=texture2D(t,u+px*R*f*vec2(cos(a),sin(a))); float qr=abs(q.a); if(q.a>0.) qr=min(qr,max(cr,q.a*.0+cr)); float w=smoothstep(f-.14,f+.05,max(qr,.0))*(1.+dot(q.rgb,vec3(.22))*.55); s+=q.rgb*w; W+=w; N+=q.a<0.?-q.a*w*.12:0.; } gl_FragColor=vec4(s/W,clamp(max(c.a>0.?c.a:0.,min(1.,N)),0.,1.)); }"),this.disc.defines={TAPS:26},this.even=s({t:n(null),px:n(new Gt),R:n(9)},"uniform sampler2D t; uniform vec2 px; uniform float R; varying vec2 u; void main(){ vec4 c=texture2D(t,u); vec2 q=px*(.45+R*.135*min(1.,c.a*1.25)); vec3 s=c.rgb*.20+(texture2D(t,u+q).rgb+texture2D(t,u-q).rgb+texture2D(t,u+q*vec2(1.,-1.)).rgb+texture2D(t,u+q*vec2(-1.,1.)).rgb)*.125+(texture2D(t,u+q*vec2(1.7,0.)).rgb+texture2D(t,u-q*vec2(1.7,0.)).rgb+texture2D(t,u+q*vec2(0.,1.7)).rgb+texture2D(t,u-q*vec2(0.,1.7)).rgb)*.075; gl_FragColor=vec4(s,c.a); }"),this.last=s({hb:n(null),hk:n(0),t:n(null),d:n(null),b:n(null),re:n(new Me),amt:n(0),seed:n(0),flash:n(new Z),asp:n(1),ex:n(1),sun:n(new Z),eve:n(0),dull:n(0)},`precision highp float; uniform sampler2D t,d,b,hb; uniform mat4 re; uniform float amt,seed,asp,ex,eve,dull,hk; uniform vec3 sun,flash; varying vec2 u;
			vec3 agx(vec3 c){ const mat3 A=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956), I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859), O=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405), B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
				c=I*(A*(c*1.5)); c=clamp((log2(max(c,1e-10))+12.47393)/16.499999,0.,1.); vec3 x=c*c, y=x*x; c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232; c=pow(max(O*c,vec3(0.)),vec3(2.2)); return clamp(B*c,0.,1.); }
			void main(){ vec3 c=texture2D(t,u).rgb; if(!(dot(c,vec3(1.))<1e5)) c=vec3(.1); if(hk>.5){ vec4 hq=texture2D(hb,u); if(hq.a<=1.) c=mix(c,hq.rgb,smoothstep(.03,.30,hq.a)); } float z=texture2D(d,u).r; float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy+seed*7.,vec2(.06711056,.00583715))));
				if(amt>0.){ vec4 q=re*vec4(vec3(u,z)*2.-1.,1.); vec2 v=(u-(q.xy/q.w*.5+.5))*amt; v.x*=asp; float L=length(v), M=.05; v*=min(1.,M/max(L,1e-5)); L=min(L,M); v.x/=asp; if(L>.0016){ vec3 s=c; float w=1.; int n=int(clamp(L*150.,3.,8.)); for(int i=0;i<n;i++){ float f=(float(i)+ig)/float(n)-.5; s+=min(texture2D(t,u+v*f).rgb,vec3(30.)); w+=1.; } c=s/w; } }
				vec2 r=(u-.5)*vec2(min(asp,1.),min(1./asp,1.))*2.; float rr=dot(r,r); c+=texture2D(b,u).rgb*.105; c*=ex; if(sun.z>0.){ vec2 q=(u-sun.xy)*vec2(asp,1.); float a=atan(q.y,q.x), l=length(q); c+=mix(vec3(1.,.90,.74),vec3(1.,.58,.26),eve)*sun.z*(.085/(1.+l*l*22.)+.035*exp(-l*4.)*(.6+.4*sin(a*7.+1.))*(.7+.3*sin(a*13.))); vec2 g=u-.5, h=sun.xy-.5; for(int i=0;i<3;i++){ float f=i==0?-.55:i==1?-.95:.42; vec2 e=(u-(.5+h*f))*vec2(asp,1.); float n=smoothstep(i==1?.085:.045,i==1?.070:.028,length(e)); c+=(i==1?vec3(.10,.15,.20):vec3(.22,.13,.06))*n*sun.z*.055; } }
				c+=flash; float n=max(c.r,max(c.g,c.b)); if(n>1.6) c*=(1.6+(1.-exp(-(n-1.6)/3.4))*3.0)/n; c*=1.-smoothstep(.75,2.8,rr)*.26;
				c=agx(c); c=mix(c*12.92,1.055*pow(max(c,vec3(1e-9)),vec3(1./2.4))-.055,step(.0031308,c)); float l=dot(c,vec3(.2126,.7152,.0722)); c=l+(c-l)*(1.20-.02*eve); c=mix(c,smoothstep(.0,.975,c),.40); float k=smoothstep(.1,.8,l); c*=mix(mix(vec3(.985,1.,1.02),vec3(1.0,.995,1.0),eve),vec3(1.015,1.,.97),k); c=c*.965+mix(vec3(.026,.028,.034),vec3(.036,.024,.032),eve); c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(.92,.96,1.02)*.80,dull);
				float gr=fract(sin(dot(gl_FragCoord.xy+seed*13.7,vec2(12.9898,78.233)))*43758.5453)-.5; c+=gr*.017*(1.-l*.6); gl_FragColor=vec4(c,1.); }`)}size(t,e){if(!(this.rt.width===t&&this.rt.height===e)){this.rt.setSize(t,e),this.b.forEach((n,s)=>n.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1)));for(let n of this.h)n.setSize(Math.max(2,t>>1),Math.max(2,e>>1))}}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}draw(t,e,{blur:n=0,flash:s,sun:r,seed:a=0,ex:l=1,eve:o=0,dull:c=0,focus:h=null,to:f=null}){let u=this.r,p=this.rt;if(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.inv.copy(this.vp).invert(),u.autoClear=!0,u.setRenderTarget(p),u.render(t,e),u.autoClear=!1,h){let[_,w]=this.h,b=this.half.uniforms,E=this.disc.uniforms;this.foc.nf.value.set(e.near,e.far),this.foc.fo.value.set(...h),b.t.value=p.texture,b.d.value=p.depthTexture,b.px.value.set(1/p.width,1/p.height),this.pass(this.half,_),E.t.value=_.texture,E.px.value.set(1/_.width,1/_.height),E.R.value=Math.min(_.width,_.height)*.034,this.pass(this.disc,w),this.even.uniforms.t.value=w.texture,this.even.uniforms.R.value=E.R.value,this.even.uniforms.px.value.set(1/w.width,1/w.height),this.pass(this.even,_)}let g=p.texture,x=p.width,d=p.height;this.b.forEach((_,w)=>{this.down.uniforms.t.value=g,this.down.uniforms.px.value.set(1/x,1/d),this.down.uniforms.k.value=w?0:1,this.pass(this.down,_),g=_.texture,x=_.width,d=_.height});for(let _=5;_>0;_--){let w=this.b[_];this.up.uniforms.t.value=w.texture,this.up.uniforms.px.value.set(1/w.width,1/w.height),this.pass(this.up,this.b[_-1])}let m=this.last.uniforms;this.first&&(this.prev.copy(this.vp),this.first=!1),m.re.value.multiplyMatrices(this.prev,this.inv),this.prev.copy(this.vp),m.hb.value=this.h[0].texture,m.hk.value=h?1:0,m.t.value=p.texture,m.d.value=p.depthTexture,m.b.value=this.b[0].texture,m.amt.value=n,s?m.flash.value.set(...s):m.flash.value.set(0,0,0),m.ex.value=l,m.seed.value=a,m.asp.value=p.width/p.height,m.eve.value=o,m.dull.value=c,r&&m.sun.value.copy(r),this.pass(this.last,f),u.autoClear=!0}};async function Bp(i){let t=await createImageBitmap(await(await fetch(i+Fi)).blob(),{colorSpaceConversion:"none"}),e=document.createElement("canvas");e.width=2048,e.height=1024;let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(t,0,0);let s=n.getImageData(0,0,2048,1024).data,r=a=>{let l=new Uint8Array(1048576);for(let c=0;c<512;c++)for(let h=0;h<512;h++)for(let f=0;f<4;f++)l[(c*512+h)*4+f]=s[((a*512+c)*2048+f*512+h)*4];let o=new oi(l,512,512,tn);return o.magFilter=Ce,o.minFilter=Zn,o.generateMipmaps=!0,o.needsUpdate=!0,o};return[r(0),r(1)]}var fo=0,Pu=1,Ic=2,Op=3,se=Math.random;function Hp(i,[t,e],n=2200){let s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n),l=new Float32Array(n),o=new Float32Array(n),c=new Float32Array(n),h=new Uint8Array(n),f=new Float32Array(n),u=0,p=0,g=new We(2,2),x=new Sn;x.index=g.index,x.setAttribute("position",g.attributes.position);let d=E=>new an(new Float32Array(n*E),E).setUsage(yi),m=d(4),_=d(4);x.setAttribute("a",m),x.setAttribute("b",_),x.instanceCount=0;let w=new ie(x,new xe({uniforms:{...wt,pA:{value:t},pB:{value:e}},transparent:!0,depthWrite:!1,toneMapped:!1,side:on,blending:ln,blendSrc:Fe,blendDst:ei,blendSrcAlpha:Yn,blendDstAlpha:Fe,vertexShader:`${Ee} ${qs} attribute vec4 a,b; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am; varying float kd,sh; void main(){ u=position.xy; kd=floor(b.w); float sd=fract(b.w); vec4 m=viewMatrix*vec4(a.xyz,1.); float z=-m.z; sh=sunny(a.xyz+vec3(0.,.03,0.),.05); vec3 v=normalize(a.xyz-eye); float ph=dot(v,sunDir);
			if(kd<.5){ vec3 w=mat3(viewMatrix)*vec3(b.y,b.z,0.); vec2 d=w.xy; float l=length(d), R=max(a.w,z*.0011); d=l>.01?d/l:vec2(0.,1.); float st=1.+min(l*.32,2.6); m.xy+=(vec2(-d.y,d.x)*position.x+d*position.y*st)*R; float al=b.x*min(1.,a.w/R); c=vec4(sunC*sh*(.10+hg(ph,.70)*.30)+skyC*1.05,al*.85); }
			else if(kd>1.5&&kd<2.5){ float R=max(a.w,z*.0009); float r=sd*6.28+time*6.*(sd-.5); m.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*R*vec2(1.,.75+.25*sd); c=vec4(vec3(.52,.40,.265)*(.75+.5*sd)*(sunC*sh*.42+skyC*.9),b.x); }
			else { float r=sd*6.2832, cs=cos(r), sn=sin(r); m.xy+=mat2(cs,sn,-sn,cs)*position.xy*a.w; m.z+=a.w*.35; float f=floor(sd*3.999); qv=(position.xy*vec2(.5,-.5)+.5+vec2(mod(f,2.),floor(f/2.)))*.5; vec3 S=mat3(viewMatrix)*sunDir, s=vec3(transpose(mat2(cs,sn,-sn,cs))*S.xy,S.z), w=mat3(viewMatrix)*vec3(0.,1.,0.); w.xy=transpose(mat2(cs,sn,-sn,cs))*w.xy; vec3 p1=max(s,0.), p2=max(-s,0.); l1=vec3(p1.x*p1.x,p1.y*p1.y,p2.z*p2.z*1.15); l2=vec3(p2.x*p2.x,p2.y*p2.y,p1.z*p1.z); am=w; c=vec4(kd<1.5?vec3(.95,.97,1.):vec3(.62,.49,.34),b.x*smoothstep(.1,.8,z)); }
			gl_Position=b.x>.004?projectionMatrix*m:vec4(2.,2.,2.,1.); }`,fragmentShader:`${Ee} uniform sampler2D pA,pB; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am; varying float kd,sh; void main(){ if(kd<.5||kd>1.5&&kd<2.5){ float r=length(u), k=c.a*smoothstep(1.,kd<.5?.25:.7,r); if(k<.004) discard; gl_FragColor=vec4(c.rgb*(kd<.5?.75+.5*(1.-r):.8+.3*u.y)*k,k); return; } vec4 A=texture2D(pA,qv); vec3 B=texture2D(pB,qv).rgb; float a=smoothstep((1.-c.a)*.40,1.05,A.a)*c.a; if(a<.003) discard; float s=dot(A.rgb,l1)+dot(B,l2); vec3 up=max(am,0.), dn=max(-am,0.); float sk=dot(A.rgb,up*up)+dot(B,dn*dn); gl_FragColor=vec4(c.rgb*(sunC*sh*(.62*s+.10)+skyC*(.45+.70*sk)+gndC*.15)*a,a); }`}));w.frustumCulled=!1,w.renderOrder=20,i.add(w);let b=(E,S,v,M,L,A,T,C,I,N)=>{let z=u;u=(u+1)%n;let G=z*3;s[G]=S,s[G+1]=v,s[G+2]=M,r[G]=L,r[G+1]=A,r[G+2]=T,a[z]=l[z]=C,o[z]=I,c[z]=N,h[z]=E,f[z]=se()};return{mesh:w,add:b,clear(){a.fill(0)},strike(E,S,v,M,L,A){let T=Math.ceil(3+9*A);for(let C=0;C<T;C++){let I=se()*6.28,N=.25+.5*se(),z=se();b(fo,E+(se()-.5)*.1,S+.02,v+(se()-.5)*.1,-M*.18+Math.sin(I)*N*A,(.9+2.3*z*z+.6*se())*Math.sqrt(A),-L*.18+Math.cos(I)*N*A,.45+.45*se(),.007+.02*se()*se(),.95)}se()<.42*A&&b(Pu,E,S+.05,v,-M*.1+(se()-.5)*.35,.55+1.1*A*se(),-L*.1+(se()-.5)*.35,.5+.4*se(),.09+.12*A*se(),.16+.18*A)},crumbs(E,S,v,M,L,A){for(let T=0;T<M;T++){let C=se()*6.28,I=A*se();b(Ic,E+Math.sin(C)*.07*se(),S,v+Math.cos(C)*.07*se(),Math.sin(C)*I,L*(.4+.8*se()),Math.cos(C)*I,.5+.4*se(),.004+.012*se()*se(),1)}},dust(E,S,v,M,L,A,T){for(let C=0;C<M;C++){let I=se()*6.28,N=L*Math.sqrt(se());b(Op,E+Math.sin(I)*N,S+.05+.25*se(),v+Math.cos(I)*N,Math.sin(I)*.35,.15+.4*se(),Math.cos(I)*.35,.8+.8*se(),A*(.6+.7*se()),T*(.6+.4*se()))}},burst(E,S,v,M,L,A){for(let T=0;T<M;T++){let C=se()*6.28,I=L*Math.sqrt(se()),N=.3+1.2*se();b(T%3?Ic:fo,E+Math.sin(C)*I,S+se()*.4,v+Math.cos(C)*I,Math.sin(C)*N,A*(.3+se()),Math.cos(C)*N,.6+.7*se(),T%3?.006+.02*se()*se():.004+.009*se(),1)}},sea(E,S,v){let M=E.s,L=M.hit;p^=1;let A=0;for(let T=14;T<=192;T++)for(let C=1+(T+p&1);C<=144;C+=2){let I=T*146+C,N=L[I];if(N<.1||se()>N*S*26)continue;let z=-4.5+(C-.5)*.0625,G=-8+(T-.5)*.0625;if(A++>26)return;this.strike(z,M.e[I],G,M.u[I],M.v[I],Math.min(1.25,.35+N*.9))}},update(E,S){let v=0,M=E.s,L=m.array,A=_.array;for(let T=0;T<n;T++){if(a[T]<=0||(a[T]-=S,a[T]<=0))continue;let C=T*3,I=h[T];if(I===fo||I===Ic)r[C+1]-=9.2*S*(I===fo?.72:.9);else{let V=Math.exp(-S*1.6);r[C]*=V,r[C+2]*=V,r[C+1]=r[C+1]*V-(I===Pu?.25:.1)*S}if(s[C]+=r[C]*S,s[C+1]+=r[C+1]*S,s[C+2]+=r[C+2]*S,I===fo||I===Ic){let V=E.at(s[C],s[C+2]);if(r[C+1]<0&&s[C+1]<M.b[V]+M.h[V]){a[T]=0;continue}}let N=a[T]/l[T],z=v++*4,G=I===Pu||I===Op;L[z]=s[C],L[z+1]=s[C+1],L[z+2]=s[C+2],L[z+3]=G?o[T]*(1+1.9*(1-N)):o[T],A[z]=c[T]*(G?Math.min(1,(1-N)*7)*N:Math.min(1,N*4)),A[z+1]=Math.hypot(r[C],r[C+2])*Math.sign(r[C]||1),A[z+2]=r[C+1],A[z+3]=I+f[T]*.999}return x.instanceCount=v,m.needsUpdate=_.needsUpdate=!0,v}}}var _n=Math.random,Vp=()=>{let i=new We(2,2),t=new Sn;return t.index=i.index,t.setAttribute("position",i.attributes.position),t},Gp={transparent:!0,depthWrite:!1,toneMapped:!1,blending:ln,blendSrc:Fe,blendDst:Fe,blendSrcAlpha:Yn,blendDstAlpha:Fe};function Wp(i,t,e=1500){let s=Vp(),r=new Float32Array(600);for(let w=0;w<150;w++)r.set([_n(),_n(),_n(),w/150],w*4);s.setAttribute("a",new an(r,4)),s.instanceCount=150;let a=new ie(s,new xe({uniforms:{...wt},...Gp,vertexShader:`${Ee} attribute vec4 a; varying vec2 u; varying vec3 k; void main(){ u=position.xy; float w=a.w, t=time*(.05+.07*a.y); bool sea=w>.62; vec3 p; if(sea) p=vec3(-5.5+11.*fract(a.x+t*.12),.03+tide+.05*sin(time*.7+a.z*40.)+.55*a.z*a.z,-6.6+5.2*a.y); else p=vec3(-4.6+9.2*fract(a.x+.05*sin(t*3.+a.y*9.)),.18+1.9*a.z*a.z+.12*sin(time*.6+a.x*30.),-1.8+7.6*fract(a.y+.03*sin(t*4.+a.x*7.)));
			p.x+=.30*sin(time*.31+a.y*50.)+.10*sin(time*.9+a.z*20.); p.z+=.30*cos(time*.27+a.x*50.); float bl=.5+.5*sin(time*(1.1+1.6*a.y)+a.x*60.); bl*=bl; float day=(1.-night)*(.35+.65*eve); vec3 v=normalize(p-eye); float sc=pow(max(dot(v,sunDir),0.),3.); k=sea?vec3(.10,.62,1.)*night*1.7*bl+sunC*.02*day*bl:vec3(1.,.72,.20)*(night+.45*warm)*2.1*bl*step(w,.40)+(sunC*.055*(.35+2.2*sc)+vec3(1.,.75,.45)*eve*.05)*day; float R=(sea?.016:.018)*(.6+.8*a.x)*(1.+1.2*max(night,warm*.7)); vec4 q=viewMatrix*vec4(p,1.); R=max(R,-q.z*.0016); q.xy+=position.xy*R*2.4; gl_Position=dot(k,k)>.0001?projectionMatrix*q:vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; varying vec2 u; varying vec3 k; void main(){ float r=length(u); gl_FragColor=vec4(k*(smoothstep(.38,.0,r)*1.2+.30*pow(max(0.,1.-r),2.5)),1.); }"}));a.frustumCulled=!1,a.renderOrder=22,i.add(a);let l=Vp(),o=()=>{let w=new an(new Float32Array(e*4),4).setUsage(yi);return w.array.fill(-99),w},c=o(),h=o(),f=o();l.setAttribute("a",c),l.setAttribute("b",h),l.setAttribute("c",f),l.instanceCount=e;let u=0,p=!1,g=[],x=[],d=new ie(l,new xe({uniforms:{...wt},...Gp,vertexShader:`${Ee} attribute vec4 a,b,c; varying vec2 u; varying vec3 k; varying float st; void main(){ u=position.xy; float t=time-a.w, L=abs(b.w), f=t/L; if(f<0.||f>1.){ gl_Position=vec4(2.,2.,2.,1.); return; } bool big=b.w<0.; float dr=big?1.9:3.2, gr=big?.55:.12; vec3 p=a.xyz+b.xyz*(1.-exp(-dr*t))/dr-vec3(0.,gr*t*t*.5,0.); float fl=.55+.45*sin(t*31.+a.x*99.); float e=big?(1.-f)*(1.-f)*mix(1.,fl,smoothstep(.35,.8,f)):sin(min(1.,f*1.02)*3.1416)*mix(.7,1.,fl); k=c.rgb*e; if(big) k+=vec3(1.)*exp(-t*7.)*2.; st=big?0.:1.; vec4 q=viewMatrix*vec4(p,1.); float R=max(c.w*(big?1.:.55+.45*e),-q.z*.0016); vec2 o=position.xy; if(!big){ float w_=a.x*7.+t*1.2, cs=cos(w_), sn=sin(w_); o=mat2(cs,sn,-sn,cs)*o; } else { vec2 ve=(viewMatrix*vec4(b.xyz*exp(-dr*t)-vec3(0.,gr*t,0.),0.)).xy; float l=length(ve); if(l>.02){ ve/=l; l=min(l*2.6,3.6); o=vec2(-ve.y,ve.x)*position.x+ve*(position.y*(1.+l)-l*.85); } } q.xy+=o*R*2.6; gl_Position=projectionMatrix*q; }`,fragmentShader:"precision highp float; varying vec2 u; varying vec3 k; varying float st; void main(){ float r=length(u); vec2 q=abs(u); float s=max(0.,1.-r)*(.012/(q.x*q.y+.012))*st; gl_FragColor=vec4(k*(smoothstep(.34,.0,r)*1.3+.28*pow(max(0.,1.-r),2.5)+s*.8),1.); }"}));d.frustumCulled=!1,d.renderOrder=23,i.add(d);let m=(w,b,E,S,v,M,L,A,T,C,I,N)=>{let z=u*4;u=(u+1)%e,c.array.set([w,b,E,N],z),h.array.set([S,v,M,L],z),f.array.set([A,T,C,I],z),p=!0},_={sparks:d,spark(w,b,E,S,v,M,L=.028,A=.5,T=.9){let C=wt.time.value;for(let I=0;I<S;I++){let N=_n()*6.283,z=v*Math.sqrt(_n()),G=.25+.5*_n();m(w+Math.sin(N)*z,b+.1*_n(),E+Math.cos(N)*z,Math.sin(N)*G,A*(.4+_n()),Math.cos(N)*G,T*(.6+.8*_n()),M[0],M[1],M[2],L*(.6+.8*_n()),C+.12*_n())}},glint(w,b,E,S=[2.2,1.8,1],v=.05){m(w,b,E,0,.05,0,.9,S[0],S[1],S[2],v,wt.time.value)},rocket(w,b,E,S=0,v=1){let M=[[3.2,.9,.35],[.5,1.6,3.4],[3.2,.5,1.7],[.6,3,1.2],[3,2.1,.6],[1.9,.9,3.4]],L=M[_n()*M.length|0];x.push({x:w,y:b,z:E,t:wt.time.value+S,k:v,c:L,d:M[_n()*M.length|0],up:.9,at:b+2.6*v})},update(w){let b=wt.time.value;for(let E=x.length;E--;){let S=x[E],v=b-S.t;if(v<0)continue;if(v<S.up){let A=v/S.up,T=S.y+(1-(1-A)*(1-A))*2.6*S.k;w>0&&m(S.x+(_n()-.5)*.03,T,S.z,0,-.4,0,.45,2.2,1.3,.5,.02,b),S.at=T;continue}let M=95,L=_n()<.5;for(let A=0;A<M;A++){let T=_n()*2-1,C=_n()*6.283,I=Math.sqrt(1-T*T),N=(L&&A%3===0?1.1:2.3)*S.k*(.86+.2*_n()),z=L&&A%3===0?S.d:S.c;m(S.x,S.at,S.z,I*Math.cos(C)*N,T*N,I*Math.sin(C)*N,-(1.5+.8*_n()),z[0],z[1],z[2],.032*S.k,b)}g.push({x:S.x,z:S.z,y:S.at,c:S.c,t:b}),_.bang?.(S),x.splice(E,1)}for(let E=g.length;E--;){let S=g[E],v=(b-S.t)/1.1;if(v>1){g.splice(E,1);continue}let M=(1-v)*(1-v)*.62;t.light(S.x,S.z,1.9,S.c[0]*M,S.c[1]*M,S.c[2]*M)}p&&(c.needsUpdate=h.needsUpdate=f.needsUpdate=!0,p=!1)},clear(){c.array.fill(-99),x.length=g.length=0,p=!0}};return _}var qp={transparent:!0,depthWrite:!1,toneMapped:!1,blending:ln,blendSrc:Fe,blendDst:ei,blendSrcAlpha:Yn,blendDstAlpha:Fe},X_=.262,$_=.1;function Iu(i,t=0){let e=[],n=0,s=$_;for(let r=0;r+1<i.length;r++){let[a,l]=i[r],[o,c]=i[r+1],h=Math.hypot(o-a,c-l);if(h<1e-5)continue;let f=(o-a)/h,u=(c-l)/h;for(;s<=n+h;){let p=s-n;s>t&&e.push([a+f*p,l+u*p,f,u,s]),s+=X_}n+=h}return e}var Lu=i=>{let t=0;for(let e=0;e+1<i.length;e++)t+=Math.hypot(i[e+1][0]-i[e][0],i[e+1][1]-i[e][1]);return t};function Xp(i,t,e=480,n=90){let s=new We(2,2),r=new Sn;r.index=s.index,r.setAttribute("position",s.attributes.position);let a=m=>new an(new Float32Array(m*4),4).setUsage(yi),l=a(e),o=a(e),c=a(e);r.setAttribute("a",l),r.setAttribute("b",o),r.setAttribute("c",c),r.instanceCount=0;let h=new ie(r,new xe({uniforms:{...wt},...qp,side:on,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`${Ee} ${qs} uniform sampler2D fW; attribute vec4 a,b,c; varying vec2 u; varying vec4 k; varying float w; void main(){ vec2 d=a.zw-a.xy; float L=max(length(d),1e-4); d/=L; w=b.z; float e=position.x*(L*.5+.004)+L*.5; vec2 p=a.xy+d*e+vec2(-d.y,d.x)*position.y*w*1.9; u=vec2(b.x+e,position.y*1.9); k=vec4(c.rgb,b.w); vec4 F=textureLod(fF,fuv(p),0.); float y=max(F.r,F.a)+max(textureLod(fW,fuv(p),0.).x,0.)+.035; gl_Position=projectionMatrix*viewMatrix*vec4(p.x,y,p.y,1.); }`,fragmentShader:"precision highp float; uniform float time; varying vec2 u; varying vec4 k; varying float w; void main(){ float q=fract(u.x*5.2-time*1.1)-.5, r=length(vec2(max(abs(q)/5.2-.055,0.),u.y*w))/w, a=smoothstep(1.,.62,r), h=exp(-r*r*.9)*.34; float s=(a+h*(1.-a))*k.a; gl_FragColor=vec4(k.rgb*(a*3.1+h*1.2)*k.a,s*.95); }".replace("uniform float time;","uniform float time;")}));h.frustumCulled=!1,h.renderOrder=14,i.add(h);let f=new Sn;f.index=t.index;for(let m of["position","nor"])f.setAttribute(m,t.attributes[m]);let u=a(n),p=a(n);f.setAttribute("a",u),f.setAttribute("c",p),f.instanceCount=0;let g=new ie(f,new xe({uniforms:{...wt,sc:{value:t.userData.s}},...qp,vertexShader:`${Ee} attribute vec4 nor,a,c; uniform float sc; varying vec3 P,N; varying vec4 k; void main(){ float s=sin(a.w), o=cos(a.w); vec3 q=position*sc, n=nor.xyz; q=vec3(q.x*o+q.z*s,q.y,-q.x*s+q.z*o); N=vec3(n.x*o+n.z*s,n.y,-n.x*s+n.z*o); P=q+a.xyz; k=c; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Ee} varying vec3 P,N; varying vec4 k; void main(){ vec3 v=normalize(P-eye); float f=pow(1.-abs(dot(normalize(N),v)),1.6), y=.5+.5*sin(P.y*46.-time*5.); float a=(.27+.50*f+.12*y*y)*k.a; gl_FragColor=vec4(k.rgb*(1.25+1.1*f+.45*y*y)*a*(1.+.7*(1.-night)),a); }`}));g.frustumCulled=!1,g.renderOrder=13,i.add(g);let x=0,d=0;return{meshes:[h,g],begin(){x=d=0},path(m,_,w=1,b=.02,E=0){let S=0;for(let v=0;v+1<m.length&&x<e;v++){let[M,L]=m[v],[A,T]=m[v+1],C=Math.hypot(A-M,T-L);if(C<1e-4)continue;let I=S;if(S+=C,S<=E)continue;if(I<E){let z=(E-I)/C;M+=(A-M)*z,L+=(T-L)*z,I=E}let N=x++*4;l.array.set([M,L,A,T],N),o.array.set([I,S,b,w],N),c.array.set([_[0],_[1],_[2],0],N)}},block(m,_,w,b,E,S,v){if(d>=n)return;let M=d++*4;u.array.set([m,_,w,Math.atan2(-E,b)],M),p.array.set([S[0],S[1],S[2],v],M)},end(){r.instanceCount=x,f.instanceCount=d,h.visible=x>0,g.visible=d>0,x&&(l.needsUpdate=o.needsUpdate=c.needsUpdate=!0),d&&(u.needsUpdate=p.needsUpdate=!0)}}}function $p(i,t=1150){let e=new We(2,2),n=new Sn,s=new Float32Array(t*4);n.index=e.index,n.setAttribute("position",e.attributes.position);for(let l=0;l<t*4;l++)s[l]=Math.random();n.setAttribute("a",new an(s,4)),n.instanceCount=t;let r={...wt,k:{value:0},wd:{value:.00105}},a=new ie(n,new xe({uniforms:r,transparent:!0,depthWrite:!1,toneMapped:!1,blending:ln,blendSrc:Fe,blendDst:ei,blendSrcAlpha:Yn,blendDstAlpha:Fe,vertexShader:`${Ee} attribute vec4 a; uniform float k,wd; varying vec2 u; varying float al; void main(){ u=position.xy; float v=1.25+.45*a.w, f=fract(a.y+time*v), y=4.8*(1.-f)-.1; vec3 p=vec3(-6.+12.*fract(a.x+floor(a.y+time*v)*.37),y,-6.5+11.*fract(a.z+floor(a.y+time*v)*.61)); p.x+=.16*y; vec4 q=viewMatrix*vec4(p,1.); vec3 up=mat3(viewMatrix)*normalize(vec3(.16,1.,0.)); float L=.17+.14*a.w, w=max(.0052,-q.z*wd); vec2 d=normalize(up.xy+vec2(0.,1e-4)); q.xyz+=up*position.y*L; q.xy+=vec2(d.y,-d.x)*position.x*w; al=k*step(a.w*.98,k*1.05)*smoothstep(1.2,3.,-q.z)*(.30+.34*a.w); gl_Position=al>.001?projectionMatrix*q:vec4(2.,2.,2.,1.); }`,fragmentShader:`${Ee} varying vec2 u; varying float al; void main(){ float a=al*max(0.,1.-u.x*u.x)*smoothstep(1.,.3,abs(u.y)); gl_FragColor=vec4((skyC*1.7+horC*.45+sunC*.04)*a,a*.8); }`}));return a.frustumCulled=!1,a.renderOrder=24,a.visible=!1,i.add(a),{mesh:a,set(l,o=!1){r.k.value=o?l*.85:l,r.wd.value=o?.0021:.00105,a.visible=l>.01}}}async function Yp(i,t,e){let n=new yc({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:e});n.toneMapping=vi,n.info.autoReset=!1,n.outputColorSpace=lr;let[s,r,a,l,o,c,h,f,u]=await Promise.all([Bp(t+"puff.webp"),yp(t+"sea.wasm"+Fi),oo(t+"sandn.webp",!1,4),oo(t+"sandc.webp",!0,4),oo(t+"foam.webp"),oo(t+"rip.webp"),Ac(t+"castle.bin",["keep","tower","wall","gate"]),Ac(t+"props.bin",["stone0","stone1","scallop","snail","star","crab","shovel","bucket","fence","gull"]),Ac(t+"pals.bin",["block","tetra","coral","sponge","duck","penguin","whale","turtle","squid","pit","clam","pearl","lamp","palm","grass","peb","ice"])]),p={sandn:a,sandc:l,foam:o,rip:c,rub:bp(),noi:Sp()},g=new ti,x=new Un(50,1,.15,6e3),d=new ao(n,p),m=Np(g,d,p,h),_=kp(g,d,p,f,h,u),w=Ep(g,p),b=Tp(g),E=Hp(g,s),S=Wp(g,d),v=Xp(g,u.block),M=$p(g),L=new uo(n),A=new Me,T=F=>{A.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse).invert(),b.material.uniforms.inv.value.copy(A)},C=new Z,I=[0,0,0],N=[],z=0,G=0,V=null,J=new ti,W=new ie(new We(1,1).translate(.5,.5,0),new xe({uniforms:{t:{value:null},box:{value:new ae},s:{value:new Z},a:{value:new Gt(1,0)}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"uniform vec4 box; varying vec2 u; void main(){ u=uv; gl_Position=vec4(box.xy+uv*box.zw,0.,1.); }",fragmentShader:"uniform sampler2D t; uniform vec3 s; uniform vec2 a; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb; float l=dot(c,vec3(.3,.6,.1)); c=mix(clamp((l+(c-l)*1.22-.5)*1.14+.52,0.,1.),vec3(l)*.62,a.y); vec2 q=abs(u-.5)*s.xy-s.xy*.5+s.z; float r=length(max(q,0.))-s.z; gl_FragColor=vec4(c,a.x*smoothstep(.6,-.6,r)); }"}));W.frustumCulled=!1,J.add(W);let D=F=>{let B=Math.min(1,(F??0)*.7)*.75;if(B<=0)return;let nt=y=>{let k=y.x*.3+y.y*.5+y.z*.2;y.x+=(k*.86-y.x)*B,y.y+=(k*.93-y.y)*B,y.z+=(k*1.04-y.z)*B};for(let y of["skyC","horC","zenC"])nt(wt[y].value);wt.horC.value.multiplyScalar(1-.38*B),wt.zenC.value.multiplyScalar(1-.1*B),wt.skyC.value.multiplyScalar(1-.1*B),wt.sunC.value.multiplyScalar(1-.8*B),wt.glC.value.multiplyScalar(1-.85*B)};return{renderer:n,scene:g,cam:x,sea:r,maps:d,spray:E,castle:m,things:_,ground:w,lens:L,flash:I,glow:S,lines:v,get clock(){return z},size(F,B){L.size(F,B)},get pics(){return N},fresh(F){m.fresh(),_.plant(F),E.clear(),S.clear(),F._in&&(F._in.row=-1),I.fill(0)},draw(F,B,nt={}){z+=B,wt.time.value=z,Tu(nt.day??0),D(F.rain),M.set(Math.min(1,F.rain*.7)),wt.tide.value=F.tide;let y=x.position;wt.eye.value.copy(y),x.updateMatrixWorld(),m.pose(F,B),_.pose(F,B,nt.hands??[],z,nt.carry,nt.guest),B>0&&E.sea(F,B,y),E.update(F,B),S.update(B),d.load(F),d.update(),T(x),C.copy(wt.sunDir.value).multiplyScalar(3e3).add(y).project(x);let k=wt.sunC.value,tt=C.z<1&&Math.abs(C.x)<1.25&&Math.abs(C.y)<1.25?He(k.x/4,0,1):0;G+=(tt-G)*Math.min(1,B*9+(B===0?1:0));for(let it=0;it<3;it++)I[it]*=Math.exp(-B*7);n.info.reset(),L.draw(g,x,{blur:nt.blur??0,flash:I,sun:C.set(C.x*.5+.5,C.y*.5+.5,G),seed:(z*60|0)%97,ex:(nt.ex??1)*(.3+.05*wt.eve.value+.17*wt.night.value),eve:wt.eve.value,dull:nt.dull??0,focus:nt.focus??null})},mini(F,B,nt,y,k,tt){V||(V={maps:new ao(n,p,d,2),lens:new uo(n),cam:new Un(42,4/3,.15,6e3),at:new Z},V.lens.disc.defines={TAPS:14});let it=V.maps,X=V.cam,j=w.mat.uniforms,mt=j.br.value.w,ct=j.gui.value,Et=[E.mesh,S.sparks,...v.meshes,...k.hide??[]],Ht=Et.map(Jt=>Jt.visible),Dt=N[B]??=new je(4,4,{depthBuffer:!1});(Dt.width!==nt||Dt.height!==y)&&Dt.setSize(nt,y),X.aspect=nt/y,X.fov=tt.fov,X.position.set(...tt.p),X.lookAt(...tt.t),X.updateProjectionMatrix(),X.updateMatrixWorld(),it.bind(),Tu(k.day??0),D(F.rain),M.set(Math.min(1,F.rain*.7),!0),wt.tide.value=F.tide,wt.eye.value.copy(X.position),j.br.value.w=j.gui.value=0,Et.forEach(Jt=>{Jt.visible=!1}),d.nl=0,m.pose(F,k.dt??.1),_.pose(F,k.dt??.1,k.hands??[],z,null,!0),it.load(F),it.old=it.fresh=!0,it.update(),T(X);let jt=X.position.distanceTo(V.at.set(...tt.t));V.lens.size(nt,y),V.lens.first=!0,V.lens.draw(g,X,{ex:.3+.05*wt.eve.value+.17*wt.night.value,eve:wt.eve.value,dull:k.dull??0,focus:[jt-2.4,jt+2.6,2.6,1.3],to:Dt}),d.bind(),j.br.value.w=mt,j.gui.value=ct,Et.forEach((Jt,Ot)=>{Jt.visible=Ht[Ot]}),d.old=!0,d.nl=0},cards(F,B,nt){if(!F.length)return;let y=n.autoClear;n.autoClear=!1,n.setRenderTarget(null);for(let k of F){let tt=N[k.i];if(!tt)continue;let it=W.material.uniforms;it.t.value=tt.texture,it.box.value.set(k.x/B*2-1,1-(k.y+k.h)/nt*2,k.w/B*2,k.h/nt*2),it.s.value.set(k.w,k.h,k.r??10),it.a.value.set(k.a??1,k.grey??0),n.render(J,V.cam)}n.autoClear=y}}}var la=[];for(let i=0;i<=34;i++){let t=i/34*2-1,e=Math.abs(t),n=t<-.62?-1.8:t>.62?1.8:t/.62*1.8,s=e>.62?Lt-1.52+(e-.62)/.38*2.1:Lt-1.66+(n/1.8)**4*.14;la.push({x:Yt+n,z:s})}var Y_=[["pearl",1.35,2.75],["clam",.75,.42],["coral",-.6,-1.5],["turtle",-1.35,.5],["tetra",.7,-.75],["penguin",.05,-.28],["pit",.1,-1],["net",0,-.05],["clam",-.8,.42],["reed",1.05,.12],["sponge",1.3,.35],["gull"],["whale",.3,-3],["coral",.9,-1.6],["pearl",-1.35,2.75],["squid",1.15,-.62],["net",-1.25,.12],["reed",-.72,.02],["duck",-.55,-.45],["lamp",0,.36],["sponge",-1.3,.9],["tetra",-.9,-.8],["pit",-1.3,-.85],["clam",1.45,.95],["stone",1.2,-.45],["lamp",-1.45,-.2],["squid",-1.2,-.62],["turtle",1.35,1.6],["gull"],["fence",-1,-.5],["tower",1.72,-.2],["tower",-1.72,-.2],["clam",-1.45,.95]];function ca(i,t,e,n){let s=t.ai??={t:0};if(i.t<s.t||i.done)return null;s.t=i.t+(.35+.5*n())*(1.7-e);let r=i.s,a=(_,w)=>({x:Math.round(_*100),z:Math.round(w*100)}),l=_=>{let w=gn(_.x,_.z);return Math.max(r.b[w],r.b[w+146],r.b[w-146],r.b[w+1],r.b[w-1])-r.b0[w]};if(i.blocks.length>13&&t.shells>=13&&n()<.05*e&&i.blocks.filter(_=>_.firm<1.5).length>12)return[{k:"i",p:t.id,i:Di.sun,x:0,z:0,a:0}];let o=i.crabs.filter(_=>_.st<3&&_.z>-2.4);if(o.length&&n()<.15+.5*e){let _=o[Math.floor(n()*o.length)];return[{k:"h",p:t.id,...a(_.x,_.z)}]}if(i.shells.length&&n()<.2+.4*e){let _=i.shells[Math.floor(n()*i.shells.length)];return[{k:"h",p:t.id,...a(_.x,_.z)}]}if(i.hp<.72&&t.shells>=5&&n()<.5)return[{k:"i",p:t.id,i:Di.mend,x:0,z:0,a:0}];if(n()<.3+.5*e){let _={};for(let[w,b,E]of Y_){let S=Di[w],v=_[w]=(_[w]??0)+1;if(!(i.items.filter(M=>M.k===w&&!M.gone).length>=v)){if(t.shells<we[S].c)break;if(b===void 0)return[{k:"i",p:t.id,i:S,x:0,z:0,a:0}];for(let M=0;M<5;M++){let L=b+(n()-.5)*.16*M,A=E+(n()-.5)*.16*M;if(i.free(S,L,A))return[{k:"i",p:t.id,i:S,...a(L,A),a:0}]}}}}if(t.shells>15&&n()<.1+.25*e){let _=i.items.filter(w=>we[w.i].up&&!w.gone&&w.lv<3&&no(w)<=t.shells);if(_.length){let w=_[Math.floor(n()*_.length)];return[{k:"i",p:t.id,i:w.i,...a(w.x,w.z),a:0}]}}if(t.jobs.length>0||t.cur)return null;let c=(_,w)=>w.map((b,E)=>({k:"l",p:t.id,t:_,f:E===0?0:E===w.length-1?2:1,...a(b.x+(n()-.5)*.08*(1.3-e),b.z+(n()-.5)*.08*(1.3-e))})),h=i.W[Math.min(i.W.length-1,i.wave+1)],f=.22+.62*(h?.H??.2),u=i.p.filter(_=>_.on).length,p=9,g=0;for(let _=0;_+7<la.length;_++){let w=0;for(let b=0;b<8;b++)w+=l(la[_+b])/8;w+=Math.abs(_+3.5-17)*.004+(u>1?.1*Math.abs((_+3.5)/34-(t.id+.5)/u):0)+.02*Math.hypot(la[_+3].x-t.x,la[_+3].z-t.z),w<p&&(p=w,g=_)}let x=la.slice(g,g+8);n()<.5&&x.reverse();let d=i.parts.filter(_=>_.hp>0&&_.hp<.7).sort((_,w)=>_.hp/_.w-w.hp/w.w)[0];if(d&&n()<.25){let _=Yt+d.x,w=Lt+d.z-(d.r??.1)-.02;return c(0,[{x:_-.12,z:w},{x:_+.12,z:w}])}if(p<f)return c(0,x);let m=i.gems.filter(_=>_.dug<.012);if(m.length&&n()<.5*e){let _=m[Math.floor(n()*m.length)];return c(1,[{x:_.x,z:_.z},{x:_.x+.1,z:_.z}])}return c(t.shells>10&&n()<.55&&!i.peb.some(_=>Math.hypot(_.x-x[4].x,_.z-x[4].z)<.35)?3:n()<.5?2:0,x)}var be=i=>document.querySelector(i),Z_=i=>String(i).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),En={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem(i,t)}catch{}}};function Zp(i){let t={net:null,info:null,at:"off"},e=be("#how"),n=e.textContent,s=!1,r=null,a=t.opt=w=>w.bots&&typeof w.bots=="object"?w.bots:{b:!!w.bots,m:0},l=w=>t.net?.host&&t.net.setBots({...a(t.info),...w}),o=t.note=w=>{be("#mpe").textContent=w},c=t.show=w=>{t.at=w,be("#solo").hidden=w!=="off",be("#mp").hidden=w==="off",be("#mpin").hidden=w!=="in",be("#mprm").hidden=w!=="room",e.textContent=w==="off"?n:i.how,o(""),w==="room"?(f(),h()):(r?.release?.().catch(()=>{}),r=null)};async function h(){try{r??=await navigator.wakeLock?.request("screen"),r?.addEventListener("release",()=>{r=null})}catch{}}document.addEventListener("visibilitychange",()=>{!document.hidden&&t.net&&h()});function f(){let w=t.info;if(!w)return;let b=!!t.net?.host,{b:E,m:S}=a(w);be("#rcode").textContent=w.code,be("#seats").innerHTML=Array.from({length:8},(L,A)=>{let T=w.players[A],C=!T&&E&&A<Math.max(w.players.length+3,0);return`<li class="${T?"":"off"}"><i style="background:${T||C?i.color(A):"transparent"}"></i>${T?Z_(T.name):C?"\uCEF4\uD4E8\uD130":"\uBE48\uC790\uB9AC"}<em>${A===w.you?"\uB098":A===0?"\uBC29\uC7A5":""}</em></li>`}).join(""),be("#botl").hidden=!b,be("#bots").checked=E,be("#botw").textContent=S===0?"\uCEF4\uD4E8\uD130 \uC0C1\uB300 3\uBA85 \uBD80\uB974\uAE30":"\uCEF4\uD4E8\uD130 \uB3C4\uC6B0\uBBF8 3\uBA85 \uBD80\uB974\uAE30",document.querySelectorAll("#modes button").forEach((L,A)=>{L.classList.toggle("on",A===S),L.setAttribute("aria-checked",A===S),L.disabled=!b});let v=be("#mgo"),M=!E&&w.players.length<2;v.disabled=!b||M,v.textContent=b?M?"\uCE5C\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911":"\uAC8C\uC784 \uC2DC\uC791":w.busy?"\uACBD\uAE30 \uC911 \xB7 \uB2E4\uC74C \uD310\uC5D0 \uAC19\uC774 \uD574\uC694":"\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uCD9C\uBC1C\uD574\uC694"}let u={...i.on,room(w){t.info=w,f(),i.on.room?.(w)},joined(w){o(""),i.on.joined?.(w)},lost(w){t.net=null,i.on.lost(w)||(c("in"),o(w))}};async function p(w,b,E){if(s)return;s=!0;let S=E.textContent;E.textContent=b,o("");let v=be("#nick").value.trim();En.set("mp-name",v);try{let M=await import(i.net);t.net=await w(M,{name:v}),i.racing()||c("room"),t.net.host&&t.net.setBots({b:!1,m:+(En.get("cs-mode")??0)||0})}catch(M){o(M.message||"\uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uD574\uC8FC\uC138\uC694.")}s=!1,E.textContent=S}let g=w=>(String(w??"").match(/\d+/)??[""])[0],x=w=>{let b=i.others.find(E=>E.digits===w.length);return b?(En.set("mp-name",be("#nick").value.trim()||(En.get("mp-name")??"")),location.href=`${b.page}?room=${w}&in=1`,!0):!1};be("#nick").value=En.get("mp-name")??"",be("#mpo").onclick=()=>{t.net||c("in")},be("#mpx").onclick=()=>c("off"),be("#mk").onclick=()=>p((w,b)=>w.host(i.game,b,u),"\uBC29\uC744 \uB9CC\uB4DC\uB294 \uC911\u2026",be("#mk")),be("#jn").onclick=()=>{let w=g(be("#code").value);if(w.length!==i.game.digits){x(w)||o(`\uBC29 \uBC88\uD638 ${i.game.digits}\uC790\uB9AC\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694.`);return}p((b,E)=>b.join(i.game,w,E,u),"\uC5F0\uACB0 \uC911\u2026",be("#jn"))},be("#code").onkeydown=w=>{w.key==="Enter"&&be("#jn").click()};let d=t.quit=()=>{t.net?.close(),t.net=null,t.info=null,c("in"),be("#mk").hidden=!1};be("#lv").onclick=d,be("#mgo").onclick=()=>{t.net?.host&&i.start(t.net,t.info)},be("#bots").onchange=w=>l({b:w.target.checked}),document.querySelectorAll("#modes button").forEach((w,b)=>{w.onclick=()=>{En.set("cs-mode",b),l({m:b})}}),be("#inv").onclick=async()=>{let w=`${location.origin}${location.pathname}?room=${t.info.code}`,b={title:i.title,text:`\uAC19\uC774 \uD574\uC694! \uBC29 \uBC88\uD638 ${t.info.code}`,url:w};try{navigator.share?await navigator.share(b):(await navigator.clipboard.writeText(`${b.text}
${w}`),o("\uCD08\uB300 \uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694. \uCE5C\uAD6C\uC5D0\uAC8C \uBD99\uC5EC\uB123\uC5B4 \uBCF4\uB0B4\uC138\uC694."))}catch(E){E.name!=="AbortError"&&o(`\uB9C1\uD06C: ${w}`)}};let m=new URLSearchParams(location.search),_=g(m.get("room"));return c("off"),_&&!x(_)&&(c("in"),be("#code").value=_,be("#mk").hidden=!0,m.has("in")&&setTimeout(()=>be("#jn").click(),0)),addEventListener("pagehide",()=>t.net?.close()),t}var J_="./net.js?v=1",K_=33,Q_=270,Du=["\uAF2C\uB9C8\uAC8C","\uAC08\uB9E4\uAE30","\uB3CC\uACE0\uB798","\uC18C\uB77C","\uBD88\uAC00\uC0AC\uB9AC","\uD3AD\uADC4","\uAC70\uBD81\uC774"],Qp=["l","h","i","c","gone","g"],Jp=i=>i.p|Qp.indexOf(i.k)<<3|(i.t??0)<<6|(i.f??0)<<8|(i.i??0)<<10|((i.a??0)&15)<<15,Kp=(i,t,e,n)=>({n:i,k:Qp[t>>3&7],p:t&7,t:t>>6&3,f:t>>8&3,i:t>>10&31,a:t>>15&15,x:e,z:n});function jp(i){let t={on:!1,vs:null,me:-1,names:[],id:0,at:0,off:0,bots:new Set,stat:{orders:0,got:0,gaps:0,whole:0,wait:0,lag:0}},e=io(Math.random()*1e9|0),n=[],s=0,r=0,a=0,l=0,o=0,c=[],h=new Map,f=0,u=6,p=0,g=0,x=0,d=t.room=Zp({net:J_,game:{id:"plankssd-r1-",digits:2,v:4},others:[{digits:5,page:"./plinko-3d.html"},{digits:4,page:"./downhill.html"},{digits:6,page:"./rally.html"},{digits:3,page:"./worm.html"}],title:"\uBAA8\uB798\uC131 \uC9C0\uD0A4\uAE30",color:i.color,racing:()=>t.on,start:(M,L)=>S(M,L),how:"\uCE5C\uAD6C\uB4E4\uACFC \uC11C\uB85C \uD30C\uB3C4\uB97C \uBCF4\uB0B4\uBA70 \uACA8\uB8E8\uAC70\uB098, \uC131 \uD558\uB098\uB97C \uD568\uAED8 \uC9C0\uCF1C\uC694.",modes:2,on:{start:E,joined(M){t.on&&i.say(`${M} \uB4E4\uC5B4\uC654\uC5B4\uC694`)},places(M,L,A){if(!(!t.on||L!==t.id)){if(t.vs)return t.vs.places(M,A);d.net?.host?document.hidden&&t.pump():d.net&&M.length>=2&&b(M[0],M[1],M,2)}},word(M,L,A){if(!t.on||L!==t.id||!M||typeof M!="object")return;if(t.vs)return t.vs.word(M,A);let T=i.game();if(d.net){if(M.k==="e"){if(d.net.host){if(M.p!==A)return;d.net.word(t.id,M,A)}return i.emoji(M)}d.net.host?M.k==="o"?(w(A,M.s,M.d),document.hidden&&t.pump()):M.k==="sum"&&(t.stat.heard=(t.stat.heard??0)+1)&&h.has(M.n)&&h.get(M.n)!==M.v&&(t.stat.whole++,d.net.word(t.id,{k:"whole",to:A,s:T.save(),i:n.length-T.q.length})):M.k==="r"&&Array.isArray(M.d)?b(M.a,M.u,M.d,0):M.k==="whole"&&M.to===t.me&&(t.stat.whole++,T.load(M.s),T.q.length=0,l=M.i,h.clear())}},left(M,L){if(t.on){if(t.vs)return t.vs.left(L);t.bots.add(L),i.say(`${M} \uB098\uAC14\uC5B4\uC694
\uCEF4\uD4E8\uD130\uAC00 \uC774\uC5B4\uC11C \uB3C4\uC640\uC694`)}},lobby(){v()},lost(M){if(!t.on)return!1;if(t.vs){let A=t.vs.over;return t.vs.lost(),A||i.say(`\uC5F0\uACB0\uC774 \uB04A\uACA8\uC11C
\uC5EC\uAE30\uC11C \uB05D\uB0AC\uC5B4\uC694`,2.4),!0}let L=i.game();L.upTo=1/0;for(let A of L.p)A.on&&A.id!==t.me&&t.bots.add(A.id);return i.say(t.over()?M:`\uC5F0\uACB0\uC774 \uB04A\uACA8 \uB0A8\uC740 \uC2DC\uAC04\uC740
\uCEF4\uD4E8\uD130\uC640 \uD568\uAED8 \uC9C0\uCF1C\uC694`),!0}}});Object.defineProperty(t,"net",{get:()=>d.net});let m=()=>!d.net||d.net.host,_=M=>{let L=i.game();M.n=L.n,L.q.push(M),n.push([M.n,Jp(M),M.x??0,M.z??0]),t.stat.orders++},w=(M,L,A)=>{if(!(!(L>(c[M]??-1))||!Array.isArray(A)||A.length>135)){c[M]=L;for(let T=0;T+2<A.length;T+=3){if(!Number.isFinite(A[T]+A[T+1]+A[T+2]))return;let C=Kp(0,A[T],Math.round(A[T+1]),Math.round(A[T+2]));if(C.p!==M||!C.k||C.k==="gone")return;_(C)}}},b=(M,L,A,T)=>{let C=i.game(),I=(A.length-T)/4;if(t.stat.got++,M>l){t.stat.gaps++;return}for(let z=l-M;z<I;z++){let G=T+z*4;C.q.push(Kp(A[G],A[G+1],A[G+2],A[G+3])),l++}L>C.upTo&&(C.upTo=L);let N=L-f;Math.abs(N)>60?f=L:f+=N*.1,u=Math.max(u*.996,Math.min(60,f-L))};t.order=M=>{let L=[].concat(M);if(!t.on||!d.net){let A=i.game();for(let T of L)A.act(T)}else d.net.host?L.forEach(_):d.net.word(t.id,{k:"o",s:++o,d:L.flatMap(A=>[Jp(A),A.x??0,A.z??0])})},t.time=M=>(d.net&&(t.off=d.net.host?0:d.net.off),((M??performance.now())+t.off-t.at)/1e3),t.emoji=M=>{let L={k:"e",p:t.me,i:M};d.net&&t.on&&d.net.word(t.id,L),i.emoji(L)};function E(M){if(t.on=!0,t.vs=null,t.me=M.me,t.names=M.names.map(String),t.id=M.id,t.at=M.at,t.level=M.level,n=[],s=l=o=0,c=[],h=new Map,f=0,u=6,g=0,p=performance.now(),t.bots=new Set(M.names.map((L,A)=>A).filter(L=>L>=M.humans)),d.show("room"),M.vs){t.vs=i.duel({id:M.id,seed:M.seed,level:M.level,me:M.me,names:t.names,humans:M.humans,net:d.net,time:t.time});return}i.enter({seed:M.seed,humans:M.humans,bots:M.names.length-M.humans,me:M.me,level:M.level}),m()||(i.game().upTo=0)}function S(M=d.net,L=d.info){let A=L.players,{b:T,m:C}=d.opt(L),I=T?Math.max(A.length,Math.min(8,A.length+3)):A.length,N={},z=Array.from({length:I},(V,J)=>{let W=A[J]?.name;return W?(N[W]=(N[W]??0)+1,N[W]>1?W.slice(0,5)+N[W]:W):Du[(J-1)%7]}),G={id:1+Math.floor(Math.random()*1e6),seed:Math.floor(Math.random()*1e9),names:z,humans:A.length,vs:C===0?1:0,level:i.level(),at:M.now()+3600};M.start(G),E({...G,me:0})}t.steps=M=>{let L=i.game(),A=Math.min(1.5,Math.max(0,(M-p)/1e3));p=M;let T=t.time(M);if(m()){if(d.net===null&&t.on){f+=A*90;let z=Math.min(24,Math.floor(f-L.n));return f-L.n>24&&(f=L.n+24),Math.max(0,z)}if(T<0)return f=0,0;f+=A*90;let N=Math.floor(f-L.n);return N>90?(f=L.n+90,90):Math.max(0,N)}if(L.upTo<=0)return 0;f+=A*90;let C=Math.min(L.upTo,Math.floor(f-u-2)),I=Math.max(0,C-L.n);return t.stat.wait=L.upTo-L.n,t.stat.lag=f-L.n,Math.min(I,30+(I>200?60:0))},t.stepped=()=>{let M=i.game();if(M.n%Q_)return;let L=M.sum();h.set(M.n,L),h.size>8&&h.delete(h.keys().next().value),d.net&&!d.net.host&&M.n>g&&(g=M.n,d.net.word(t.id,{k:"sum",n:M.n,v:L}))},t.help=()=>{if(!t.on||!m())return;let M=i.game();if(!M.done)for(let L of t.bots){let A=M.p[L];if(!A?.on)continue;let T=ca(M,A,.45,e);if(T)for(let C of T)d.net?_(C):M.act(C)}},t.pump=()=>{let M=performance.now(),L=d.net,A=i.game();if(!(!t.on||!L)&&(document.hidden&&i.run?.(),!!L.host)){if(M-a>=K_-4){a=M;let T=n.length;for(;T>0&&n[T-1][0]>A.n-42&&n.length-T<120;)T--;let C=new Float32Array(2+(n.length-T)*4);C[0]=T,C[1]=A.n;for(let I=T,N=2;I<n.length;I++)for(let z of n[I])C[N++]=z;L.cast(t.id,()=>C)}M-r>220&&(r=M,L.word(t.id,{k:"r",a:s,u:A.n,d:n.slice(s).flat()}),s=n.length)}},t.over=()=>t.vs?t.vs.over:i.game().done;function v(){t.on=!1,t.vs=null,t.me=-1,i.exit(),d.show(d.net?"room":"in")}return t.back=()=>{let M=d.net?.host;if(!t.over()&&d.net&&performance.now()-x>2500){x=performance.now(),i.say(M?`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74
\uBAA8\uB450 \uBC29\uC73C\uB85C \uB3CC\uC544\uAC00\uC694`:`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74
\uBC29\uC5D0\uC11C \uB098\uAC00\uC694`,2.4);return}M?(d.net.lobby(),v()):t.over()&&d.net?v():(v(),d.quit())},t.home=()=>{d.net?.host&&d.net.lobby(),v()},t.again=()=>{d.net?.host?S():d.net||v()},t.words=M=>{let L=d.net?.host;return d.net?L?["\uBC29\uC73C\uB85C",M?"\uB2E4\uC74C \uB2E8\uACC4":"\uB2E4\uC2DC \uD558\uAE30",!0]:["\uBC29\uC73C\uB85C","\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uACC4\uC18D",!1]:["\uCC98\uC74C\uC73C\uB85C","\uCE5C\uAD6C \uBC29 \uCC3E\uAE30",!0]},t}var Qn={back:{n:"\uD295\uAE34 \uD30C\uB3C4",i:33},spit:{n:"\uACE0\uB798 \uD30C\uB3C4",i:11},rage:{n:"\uBCF5\uC218\uC758 \uD30C\uB3C4",i:33},surf:{n:"\uD070 \uD30C\uB3C4",i:33},trio:{n:"\uC5F0\uC18D \uD30C\uB3C4",i:34},gang:{n:"\uAC8C \uB5BC",i:35},king:{n:"\uB300\uC655\uAC8C",i:23},rain:{n:"\uC18C\uB098\uAE30",i:36},ink:{n:"\uBA39\uBB3C",i:37},thief:{n:"\uAC08\uB9E4\uAE30 \uB3C4\uB451",i:38},fairy:{n:"\uC694\uC815 \uD30C\uB3C4",i:33},loot:{n:"\uD6D4\uCE5C \uC870\uAC1C",i:22},gift:{n:"\uC751\uC6D0 \uC870\uAC1C",i:22}},po=new Set(["back","spit","rage","surf","trio","fairy"]),Dc=5,Fu=i=>.195+.145*Math.min(1.3,Math.max(0,i-20)/225),Lc=class{constructor(t,e){this.id=t.id,this.out=e,this.g=new ts({sea:t.sea,seed:t.seed,me:t.id,humans:8,level:t.level,vs:!0}),this.combo=0,this.best=0,this.basket=0,this.falls=0,this.last=-1,this.lastT=-99,this.dead=!1,this.sent=this.got=this.held=0,this.no=0,this.spat=-99}get p(){return this.g.p[this.id]}send(t,e=-1,n=0){let s=this.g.t,r=Fu(s),a={k:"a",f:this.id,t:e,w:t,v:n,n:1,id:this.id*1e3+this.no++%1e3};return t==="surf"?a.v=r*1.16:t==="trio"?(a.v=r*.74,a.n=3):t==="rage"?a.v=r*1.1:t==="fairy"?a.v=r*.62:t==="gang"?a.v||=4:t==="king"?a.v=14:t==="gift"&&(a.v=3),this.post(a),a}post(t){this.sent++,this.out(t)}read(t){let e=[];for(let n of t)switch(n.k){case"kept":{let s=++this.combo;this.best=Math.max(this.best,s),this.held++;let r={k:"a",f:this.id,t:-1,w:"back",v:Math.max(.175,n.w.H*(.86+.09*Math.min(4,s-1))),n:s>3?3:s>1?2:1,id:this.id*1e3+this.no++%1e3};r.n>1&&(r.v*=r.n>2?.88:.94),(n.w.k==="twin"||n.w.k==="three")&&(r.v*=1.1),this.post(r),e.push({k:"back",c:s,a:r});break}case"leak":this.combo=0;break;case"beaten":if(this.g.done||n.p<0)break;n.c.k===2?n.c.foe<0&&e.push({k:"king",a:this.send("king")}):n.c.foe<0&&++this.basket>=Dc&&(this.basket=0,e.push({k:"gang",a:this.send("gang",-1,3)}));break;case"spout":this.g.t-this.spat>18&&(this.spat=this.g.t,e.push({k:"spit",a:this.send("spit",-1,Fu(this.g.t)*(.48+.1*n.it.lv))}));break;case"part":!this.g.done&&n.i>0&&this.falls++<3&&e.push({k:"rage",a:this.send("rage",this.last)});break;case"send":e.push({k:"sent",a:this.send(n.w)});break;case"mirror":{let s={...n.a.raw,f:this.id,t:n.a.from,back:1};this.post(s),e.push({k:"mirror",a:s});break}case"stolen":n.v>0&&this.out({k:"a",f:this.id,t:n.from,w:"loot",v:n.v,n:1,id:this.id*1e3+this.no++%1e3,back:1});break;case"over":!n.won&&!this.dead&&(this.dead=!0,this.out({k:"o",p:this.id,s:Math.round(this.g.t*10)/10}));break}return e}hit(t){let e=t.w,n=po.has(e)?"wave":e==="gang"?"crabs":e==="loot"||e==="gift"?"shells":e,s=this.g.foe({w:n,v:t.v,n:t.n,from:t.f,back:t.back,raw:t});return s>=0&&n!=="shells"&&(this.got++,this.last=t.f,this.lastT=this.g.t),s}};var bs=(i,t,e)=>i<t?t:i>e?e:i,Es=Math.round,zu=class{constructor(){this.low=0,this.range=4294967295,this.cache=0,this.size=1,this.o=[]}shift(){if(this.low<4278190080||this.low>4294967295){let t=this.low>4294967295?1:0,e=this.cache;do this.o.push(e+t&255),e=255;while(--this.size);this.cache=Math.floor(this.low/16777216)&255}this.size++,this.low=this.low%16777216*256}bit(t,e,n){let s=t[e],r=Math.floor(this.range/2048)*s;for(n?(this.low+=r,this.range-=r,t[e]=s-(s>>5)):(this.range=r,t[e]=s+(2048-s>>5));this.range<16777216;)this.range*=256,this.shift();return n}raw(t,e){for(let n=e-1;n>=0;n--)for(this.range=Math.floor(this.range/2),t>>n&1&&(this.low+=this.range);this.range<16777216;)this.range*=256,this.shift();return t}end(){for(let t=0;t<5;t++)this.shift();return this.o}},ku=class{constructor(t,e){this.b=t,this.i=e+1,this.range=4294967295,this.code=0;for(let n=0;n<4;n++)this.code=this.code*256+(t[this.i++]??0)}more(){for(;this.range<16777216;)this.range*=256,this.code=this.code*256+(this.b[this.i++]??0)}bit(t,e){let n=t[e],s=Math.floor(this.range/2048)*n,r=0;return this.code<s?(this.range=s,t[e]=n+(2048-n>>5)):(this.code-=s,this.range-=s,t[e]=n-(n>>5),r=1),this.more(),r}raw(t,e){let n=0;for(let s=0;s<e;s++){this.range=Math.floor(this.range/2);let r=this.code>=this.range?1:0;r&&(this.code-=this.range),n=n*2+r,this.more()}return n}},Nu=(i,t,e,n,s)=>{let r=Math.abs(s);if(!i.bit(t,e+n,r?1:0))return;i.bit(t,e+3,s<0?1:0);let a=1;for(;a<12;){let l=r>a?1:0;if(i.bit(t,e+3+a,l),!l)return;a++}i.raw(Math.min(255,r-12),8)},Uu=(i,t,e,n)=>{if(!i.bit(t,e+n))return 0;let s=i.bit(t,e+3),r=1;for(;r<12&&i.bit(t,e+3+r);)r++;return r===12&&(r+=i.raw(0,8)),s?-r:r},ws=72,mo=68,Ou=57,Mi=36,ha=48,rs=72,Bu=96,t0=.008,e0=.006,Ni=-999,Ts=new Int16Array(ws*mo),Ss=new Int16Array(Mi*ha),Er=new Uint8Array(Mi*ha),ss=new Uint8Array(rs*Bu);function n0(i,t){let e=new Uint16Array(120).fill(1024),n=0,s=0;for(let r=0,a=0;r<mo;r++)for(let l=0;l<ws;l++,a++){let o=l?Ts[a-1]:0,c=r?Ts[a-ws]:0,h=o+c>>1,f=o===0&&c===0?0:Math.abs(o-c)<3?1:2;t?Nu(i,e,f*16,0,Ts[a]-h):Ts[a]=h+Uu(i,e,f*16,0)}for(let r=0,a=0;r<Bu;r++)for(let l=0;l<rs;l++,a++){let o=50+(l?ss[a-1]:1)+2*(r?ss[a-rs]:1)+4*(r&&l<rs-1?ss[a-rs+1]:1)+8*(r&&l?ss[a-rs-1]:1);ss[a]=t?i.bit(e,o,ss[a]):i.bit(e,o)}for(let r=0,a=0;r<ha;r++)for(let l=0;l<Mi;l++,a++){let o=0;for(let d=0;d<4;d++)o|=ss[(r*2+(d>>1))*rs+l*2+(d&1)];if(!o){t||(Ss[a]=Ni,Er[a]=0);continue}let c=l?Ss[a-1]:Ni,h=r?Ss[a-Mi]:Ni,f=l&&r?Ss[a-Mi-1]:Ni,u=c>Ni&&h>Ni?f>Ni&&Math.abs(c-f)<6?c+h-f:c+h>>1:c>Ni?c:h>Ni?h:0;t?Nu(i,e,68,0,Ss[a]-u):Ss[a]=u+Uu(i,e,68,0);let p=l?Er[a-1]:0,g=r?Er[a-Mi]:0,x=p+g>>1;t?Nu(i,e,88,p+g===0?0:p===g?1:2,Er[a]-x):Er[a]=x+Uu(i,e,88,p+g===0?0:p===g?1:2)}}var Mr=i=>bs(Es((i- -4.5)/9*1023),0,1023),br=i=>bs(Es((i+5)/9*1023),0,1023),Sr=i=>-4.5+i/1023*9,wr=i=>i/1023*9-5,i0=Math.PI*2;function s0(i,t={}){let e=i.s,n=e.b,s=e.b0,r=e.h,a=e.f,l=new zu,o=(b,E)=>l.raw(bs(Es(b),0,2**E-1),E),c=i.me,h=i.p[c];o(c,3),o(i.done?i.won?2:1:0,2),o(i.n>>16,8),o(i.n&65535,16),o((i.tide+.4)*1e4,14),o(i.dome*28,8),o(i.ebb*14,8),o(i.rain*15,8),o(i.mirror*5,8),o(h.shells,6),o((t.aim??-1)+1,4),o(t.combo??0,4);for(let b of i.parts)o(b.hp*255,8),o((b.wet+.5)*200,8);o(Mr(h.x),10),o(br(h.z),10),o(h.t,2),o(h.act?1:0,1);let f=i.thief;o(f?1:0,1),f&&(o(Mr(f.x),10),o(br(f.z),10),o(f.st,2),o(f.t*20,7),o(f.from,3));let u=i.K.filter(b=>b.k==="foe"&&b.t>i.t-8).slice(-7);o(u.length,3);for(let b of u)o(b.t*20,14),o(b.H*120,6),o((b.x+1)*15,5),o(b.from,3);let p=i.blocks;o(p.length,7);for(let b of p)o(b.id&2047,11),o(Mr(b.x),10),o(br(b.z),10),o((Math.atan2(b.dz,b.dx)/i0+1)%1*64%64,6),o(b.firm*1.5,2),o(b.top*100,6);let g=i.items.filter(b=>!b.gone);o(g.length,6);for(let b of g)o(b.id&2047,11),o(b.i,5),o(Mr(b.x),10),o(br(b.z),10),o(b.lv,2),o(b.a,4),o(b.k==="sponge"?b.full/(.055+.045*b.lv)*7:b.full*7,3),o(b.st,2),o(b.hp*3.5,3);let x=i.peb;o(x.length,8);for(let b of x)o(b.id&63,6),o(Mr(b.x)>>1,9),o(br(b.z)>>1,9),o(b.hp*3,2);let d=i.crabs.slice(0,31);o(d.length,5);for(let b of d)o(b.id&2047,11),o(b.k,2),o(Mr(b.x),10),o(br(b.z),10),o(b.st,3),o(b.foe+1,4),o(b.hp/b.max*7,3);let m=i.shells.slice(-15);o(m.length,4);for(let b of m)o(b.id&63,6),o(Mr(b.x)>>2,8),o(br(b.z)>>2,8),o(b.v>2?2:b.v-1,2);for(let b=0,E=0;b<mo;b++)for(let S=0;S<ws;S++){let v=(Ou+b*2)*146+1+S*2;Ts[E++]=Es((n[v]-s[v]+n[v+1]-s[v+1]+n[v+146]-s[v+146]+n[v+146+1]-s[v+146+1])/4/t0)}for(let b=0,E=0;b<Bu;b++)for(let S=0;S<rs;S++){let v=(1+b*2)*146+1+S*2;ss[E++]=(r[v]>.004)+(r[v+1]>.004)+(r[v+146]>.004)+(r[v+146+1]>.004)>1?1:0}for(let b=0,E=0;b<ha;b++)for(let S=0;S<Mi;S++,E++){let v=0,M=0,L=0,A=(1+b*4)*146+1+S*4;for(let T=0;T<4;T++)for(let C=0;C<4;C++){let I=A+T*146+C;r[I]>.002&&(v+=n[I]+r[I],M++),L+=a[I]}if(Ss[E]=M?Es(v/M/e0):Ni,Er[E]=Math.min(9,Es(L/16*7)),!M){let T=0;for(let C=0;C<4;C++)T|=ss[(b*2+(C>>1))*rs+S*2+(C&1)];T&&(Ss[E]=0)}}n0(l,!0);let _=l.end(),w=new Uint8Array(Math.ceil((_.length+1)/4)*4);return w[0]=c,w.set(_,1),w}var Fc=class{constructor(t,e,n,s){let r=this.g=new ts({sea:t,seed:e,level:n,me:s,humans:8,vs:!0}),a=r.s.b.length;r.quiet=!0,this.id=s,this.h0=new Float32Array(a),this.h1=Float32Array.from(r.s.h),this.b0=Float32Array.from(r.s.b),this.b1=Float32Array.from(r.s.b),this.f0=new Float32Array(a),this.f1=new Float32Array(a),this.t0=this.t1=0,this.at0=this.at1=-1,this.heard=-99,this.aim=-1,this.combo=0,this.run=0,this.hand={id:s,x:0,z:0,t:0,act:!1,k:0,turn:Math.PI+.35},this.tx=0,this.tz=0,r.items=[],r.gems=[],r.spawn=[],this.news=!1}take(t,e){let n=new ku(t,1),s=this.g,r=g=>n.raw(0,g),a=r(3),l=r(2),o=r(8)*65536+r(16);if(a!==this.id||o<this.t1*90-200&&o)return!1;s.done=l>0,s.won=l===2,s.tide=r(14)/1e4-.4,s.dome=r(8)/28,s.ebb=r(8)/14,s.rain=r(8)/15,s.mirror=r(8)/5;let c=s.p[a];c.shells=r(6),this.aim=r(4)-1,this.combo=r(4);let h=0;for(let g of s.parts){let x=r(8)/255;g.hurt=x<g.hp-.002?1:0,g.hp=x,g.wet=r(8)/200-.5,h+=g.w*g.hp}if(s.hp=h,this.tx=Sr(r(10)),this.tz=wr(r(10)),this.hand.t=r(2),this.hand.act=!!r(1),r(1)){let g=Sr(r(10)),x=wr(r(10)),d=r(2),m=r(7)/20,_=r(3);s.thief=Object.assign(s.thief??{},{x:g,z:x,st:d,t:m,from:_})}else s.thief=null;let f=[];for(let g=r(3);g>0;g--){let x=r(14)/20,d=r(6)/120,m=r(5)/15-1;f.push({t:x,H:d,x:m,w:.92,a:0,s:7,k:"foe",from:r(3)})}(f.length!==this.foes||f.at(-1)?.t!==this.foeT)&&(this.foes=f.length,this.foeT=f.at(-1)?.t,s.K=s.K.filter(g=>g.k!=="foe").concat(f),s.ver++);let u=(g,x)=>{let d=new Map;for(let m of g)d.set(m[x],m);return d},p=u(s.blocks,"id");if(s.blocks=Array.from({length:r(7)},()=>{let g=r(11),x=Sr(r(10)),d=wr(r(10)),m=r(6)/64*i0,_=r(2)/1.5,w=r(6)/100,b=p.get(g)??{id:g,n:this.heard<0?-900:o,p:a,low:0};return Object.assign(b,{x,z:d,dx:Math.cos(m),dz:Math.sin(m),firm:_,top:w})}),p=u(s.items,"id"),s.items=Array.from({length:r(6)},()=>{let g=r(11),x=r(5),d=Sr(r(10)),m=wr(r(10)),_=r(2)||1,w=r(4),b=r(3)/7,E=r(2),S=r(3)/3.5,v=we[x]??we[0],M=p.get(g)??{id:g,n:this.heard<0?-900:o,p:a,lv:_,y:s.s.b[gn(d,m)],cells:[],cd:1,t:0};return M.lv!==_&&(M.n2=o),M.st!==E&&(M.n1=o,M.t=0,M.cd=v.k==="whale"?E===2?2.6:1.9:v.k==="penguin"?E===2?3.6+1.2*_:.45:1,M.fresh=!0),Object.assign(M,{i:x,k:v.k,x:d,z:m,lv:_,a:w,full:v.k==="sponge"?b*(.055+.045*_):b,st:E,hp:S})}),p=u(s.peb,"id"),s.peb=Array.from({length:r(8)},()=>{let g=r(6),x=Sr(r(9)*2),d=wr(r(9)*2),m=Math.max(.2,r(2)/3),_=p.get(g);return _&&Math.abs(_.x-x)+Math.abs(_.z-d)<.05?Object.assign(_,{hp:m}):{id:g,x,z:d,hp:m,n:this.heard<0?-900:o,p:a}}),p=u(s.crabs,"id"),s.crabs=Array.from({length:r(5)},()=>{let g=r(11),x=Math.min(2,r(2)),d=Sr(r(10)),m=wr(r(10)),_=r(3),w=r(4)-1,b=r(3)/7,E=p.get(g)??{id:g,x:d,z:m,c:0,d:1,hurt:-999,by:0,max:1};_!==E.st&&(E.t=0),b<E.hp-.05&&(E.hurt=o);let S=d-E.x,v=m-E.z,M=Math.hypot(S,v);return M>.03&&(E.c=S/M,E.d=v/M),Object.assign(E,{k:x,x1:d,z1:m,st:_,foe:w,hp:b})}),p=u(s.shells,"id"),s.shells=Array.from({length:r(4)},()=>{let g=r(6),x=Sr(r(8)*4),d=wr(r(8)*4),m=[1,2,4][r(2)]??1;return p.get(g)??{id:g,x,z:d,v:m,a:g*.618%1,t:o*fi}}),n0(n,!1),this.fill(),this.t0=this.t1,this.t1=o*fi,this.at0=this.at1,this.at1=e,this.heard<0){this.t0=this.t1-.2,this.at0=e-.2,this.h0.set(this.h1),this.b0.set(this.b1),this.f0.set(this.f1),this.hand.x=this.tx,this.hand.z=this.tz;for(let g of s.crabs)g.x=g.x1,g.z=g.z1}return this.heard=e,this.news=!0,!0}fill(){let t=this.g.s,e=t.b0,n=this.b1,s=this.h1,r=this.f1;this.h0.set(t.h),this.b0.set(t.b),this.f0.set(t.f),n.set(e);for(let a=Ou;a<=192;a++){let l=bs((a-Ou-.5)/2,0,mo-1),o=Math.min(mo-2,Math.floor(l)),c=l-o;for(let h=1;h<=144;h++){let f=bs((h-1.5)/2,0,ws-1),u=Math.min(ws-2,Math.floor(f)),p=f-u,g=o*ws+u,x=(Ts[g]*(1-p)+Ts[g+1]*p)*(1-c)+(Ts[g+ws]*(1-p)+Ts[g+ws+1]*p)*c;n[a*146+h]=e[a*146+h]+x*t0}}for(let a=1;a<=192;a++){let l=bs((a-2.5)/4,0,ha-1),o=Math.min(ha-2,Math.floor(l)),c=l-o,h=a-1>>1;for(let f=1;f<=144;f++){let u=a*146+f,p=ss[h*rs+(f-1>>1)],g=bs((f-2.5)/4,0,Mi-1),x=Math.min(Mi-2,Math.floor(g)),d=g-x,m=o*Mi+x,_=[(1-d)*(1-c),d*(1-c),(1-d)*c,d*c],w=[m,m+1,m+Mi,m+Mi+1],b=0,E=0,S=0;for(let v=0;v<4;v++){let M=Ss[w[v]];M>Ni&&(b+=M*_[v],E+=_[v]),S+=Er[w[v]]*_[v]}r[u]=S/7,s[u]=p&&E>.01?Math.max(.005,b/E*e0-n[u]):0}}}pose(t,e,n){if(this.heard<0)return;let s=this.g,r=s.s,a=r.b.length,l=bs(this.at1-this.at0,.05,1.2),o=bs((t-this.at1)/l,0,1),c=r.h,h=r.b,f=r.m,u=r.f;if(s.n=Es((this.t1+Math.min(1.5,t-this.at1))*90),n&&e>0){let _=r.x;if(this.news){this.news=!1;for(let w=0;w<a;w++){let b=this.h1[w];c[w]=b===0?this.run>0&&c[w]>.004?c[w]*.35:0:c[w]+(b-c[w])*(this.run>0?.55:1),u[w]+=(this.f1[w]-u[w])*.6}}this.run<=0&&(r.u.fill(0),r.v.fill(0)),this.run=.5;for(let w=0;w<a;w++)h[w]+=(this.b1[w]-h[w])*Math.min(1,e*5);_.setTide(s.tide),s.sea(s.t);for(let w=Math.min(6,Es(e*90+(this.rest??0)));w-- >0;)_.water(fi);this.rest=e*90-Es(e*90),_.froth(e)}else{this.run=0,this.news=!1;for(let _=0;_<a;_++)c[_]=this.h0[_]+(this.h1[_]-this.h0[_])*o,h[_]=this.b0[_]+(this.b1[_]-this.b0[_])*o,u[_]=this.f0[_]+(this.f1[_]-this.f0[_])*o;r.u.fill(0),r.v.fill(0)}let p=1-Math.exp(-e*6),g=1-Math.exp(-e*.05),x=r.b0;for(let _=0;_<a;_++)c[_]>.003?f[_]+=(1-f[_])*p:f[_]+=(.55-f[_])*(f[_]>.55?p*.05:0),h[_]-x[_]>.02&&(r.k[_]=.72);if(s.rain>0)for(let _=0;_<a;_++)f[_]+=(.9-f[_])*Math.min(1,e*.5)*(f[_]<.9);let d=Math.min(1,e*8),m=this.hand;m.x+=(this.tx-m.x)*d,m.z+=(this.tz-m.z)*d,m.k+=m.act?e:0,s.p[this.id].x=m.x,s.p[this.id].z=m.z;for(let _ of s.crabs)_.x+=(_.x1-_.x)*d,_.z+=(_.z1-_.z)*d,_.t+=e;s.thief&&(s.thief.t+=e),s.dome>0&&(s.dome=Math.max(0,s.dome-e)),s.rain>0&&(s.rain=Math.max(0,s.rain-e));for(let _ of s.items){_.t+=e,_.cd=Math.max(0,_.cd-e);let w=gn(_.x,_.z);if(_.k==="duck"){let b=h[w];for(let E of[3,-3,438,-438])c[w+E]>.02&&(b=Math.max(b,h[w+E]+c[w+E]-.05));_.y+=(b-_.y)*d}else _.k!=="fence"&&_.k!=="stone"&&_.k!=="tower"?_.y=h[w]:_.fresh!==!1&&_.y0===void 0&&(_.y0=1,_.y=_.k==="tower"?h[w]-.48:x[w]+Math.max(0,h[w]-x[w])*.9);if(_.k==="penguin")if(_.st===2&&!_.ice){let b=.62+.14*_.lv;_.ice=[];for(let E=-b;E<b;E+=.0625)for(let S=-b;S<b;S+=.0625){let v=gn(_.x+S,_.z+E);S*S+E*E<b*b&&S*S+E*E>.03&&c[v]>.015&&_.ice.push([v,h[v]+c[v]+.05+.02*_.lv,c[v]])}}else _.st!==2&&(_.ice=null);_.fresh=!1}}};var j_=[.34,.34,.34,.34,.42,.55,.7,.85,1],ty=8;function r0(i){let{me:t,names:e,humans:n,net:s,on:r}=i,a=e.length,l=!s||s.host,o=j_[a],c=e.map((D,F)=>({id:F,name:D,bot:F>=n,alive:!0,left:!1,place:0,hp:1,secs:0,sent:0,got:0,ghost:null,aim:-1,foes:0})),h=()=>performance.now()/1e3,f=null,u=0,p=performance.now(),g=0,x=-1,d=-1,m=0,_=!1,w=0,b=0,E=new Lc({sea:i.sea,seed:i.seed,id:t,level:i.level},D=>N(D)),S={seat:E,F:c,me:t,host:l,get over(){return _},get alive(){return c.filter(D=>D.alive).length},get lock(){return x},get aim(){return d},get fairy(){return w},stat:{snaps:0,bytes:0,late:0}},v=E.g.end+.6,M=D=>D>=0&&D!==t&&c[D]?.alive,L=()=>{if(M(x))return x;if(M(E.last)&&E.g.t-E.lastT<25)return E.last;let D=-1,F=-1;for(let B of c)if(M(B.id)){let nt=B.hp+(B.id===d?.04:0)+(B.id-t+a)%a*-.001;nt>F&&(F=nt,D=B.id)}return D};S.target=D=>(x=x===D?-1:M(D)?D:x,d=L(),x);let A=[],T=c.map(()=>[]),C=D=>{let F=h();return T[D]=T[D].filter(B=>F-B<10),T[D].length},I=D=>{let F=c.filter(nt=>nt.alive&&nt.id!==D);if(!F.length)return-1;let B=Math.random();return B<.28&&c[A[D]]?.alive&&C(A[D])<2?A[D]:B<.5?F.map(nt=>[nt.hp+.08*Math.random()-.15*C(nt.id),nt.id]).sort((nt,y)=>y[0]-nt[0])[0][1]:F.map(nt=>[Math.random()/(1+1.5*C(nt.id)),nt.id]).sort((nt,y)=>y[0]-nt[0])[0][1]};function N(D){_&&D.k!=="e"||D.k==="a"&&!(D.t>=0&&c[D.t].alive)&&(D.back||(D.t=D.f===t?L():I(D.f),D.t<0))||(l?z(D,-1):(s.word(i.id,D),D.k!=="o"&&G(D)))}function z(D,F){if(D.k==="o"){if(!c[D.p]?.alive||_)return;D={...D,place:S.alive},F=-1}s&&s.word(i.id,D,F),G(D)}function G(D){if(D.k==="a"){let F=c[D.f],B=c[D.t];if(!F||!B||!Qn[D.w])return;if(D.w!=="loot"&&D.w!=="gift"&&(F.sent++,B.got++,A[D.t]=D.f,T[D.t].push(h())),r("fly",D),D.t===t){if(E.dead)return;let nt=E.hit(D);nt>=0&&D.w!=="loot"&&D.w!=="gift"&&(r("warn",{m:D,s:nt}),N({k:"h",f:t,t:D.f,id:D.id,w:D.w,s:Math.round(nt*10)/10}))}else f&&B.bot&&(f.postMessage({k:"a",m:D}),Math.random()<.13&&setTimeout(()=>{!_&&B.alive&&N({k:"e",p:B.id,i:[1,2,3,4][Math.floor(Math.random()*4)]})},900+1500*Math.random()))}else if(D.k==="h")D.t===t&&r("eta",D);else if(D.k==="e")r("emoji",D);else if(D.k==="o"){let F=c[D.p];if(!F||!F.alive)return;F.alive=!1,F.place=D.place,F.secs=D.s,F.hp=0,F.left=!!D.left,D.p===t&&(w=0),d=L(),r("out",F),l&&S.alive<=1&&(b=h()+(a>2?.8:1.2))}else D.k==="end"&&(D.S?.forEach?.(([F,B],nt)=>{c[nt]&&(c[nt].sent=F,c[nt].got=B)}),J(D.L))}function V(){c[t].alive&&(c[t].hp=E.g.hp);let F={k:"end",L:c.filter(B=>B.alive).sort((B,nt)=>nt.hp-B.hp).map((B,nt)=>[B.id,nt+1,Math.round(B.hp*100)]),S:c.map(B=>[B.sent,B.got])};s&&s.word(i.id,F),J(F.L)}function J(D){if(_)return;for(let[B,nt,y]of D){let k=c[B];k&&(k.place=nt,k.hp=y/100,k.secs=Math.round(E.g.t))}_=!0;let F=c.find(B=>B.place===1)??c[t];S.winner=F.id,E.dead||E.g.stop(F.id===t),f?.postMessage({k:"win",p:F.id}),r("end",F)}S.word=(D,F)=>{if(!(!D||typeof D!="object")){if(!l)return G(D);(D.k==="a"?D.f!==F||!c[F].alive&&D.w!=="fairy"&&D.w!=="gift":D.k==="h"?D.f!==F:(D.p??-1)!==F)||D.k==="a"&&(!Qn[D.w]||!(D.v<60))||D.k==="a"&&!c[D.t]?.alive||z(D,F)}},S.places=(D,F)=>{if(!D.length)return;let B=new Uint8Array(D.buffer,D.byteOffset,D.byteLength),nt=B[0];l&&nt!==F||(l&&s&&s.cast(i.id,y=>y===nt?null:D),W(B))};let W=D=>{let F=c[D[0]];!F||F.id===t||!F.ghost||(S.stat.snaps++,S.stat.bytes+=D.length,F.ghost.take(D,h())&&(F.alive&&!_&&(F.hp=F.ghost.g.hp),F.aim=F.ghost.aim))};if(S.left=D=>{l&&c[D]?.alive&&!_&&z({k:"o",p:D,s:Math.round(E.g.t),left:1},-1)},S.lost=()=>{if(_)return;S.cut=!0;let D=c.filter(F=>F.alive).sort((F,B)=>B.hp-F.hp||(B.id===t)-(F.id===t));J(D.map((F,B)=>[F.id,B+1,Math.round(F.hp*100)]))},S.emoji=D=>N({k:"e",p:t,i:D}),S.magic=(D,F)=>w<1||_||!M(F)?!1:(w=0,E.send(D,F),!0),S.steps=D=>{let F=E.g,B=Math.min(1.5,Math.max(0,(D-p)/1e3)),nt=i.time(D);if(p=D,E.dead&&!_&&(w=Math.min(1,w+B/ty)),nt<0)return u=0,0;Math.abs(u-nt*90)>60&&Math.abs(u-nt*90)<360&&(u+=(nt*90-u)*Math.min(1,B)),u+=B*90;let y=Math.floor(u-F.n);return y>90?(u=F.n+90,90):Math.max(0,y)},S.read=D=>{let F=E.read(D);for(let B of D)B.k==="over"&&B.won&&l&&!_&&(b=h());return F},S.pump=()=>{let D=h();if(!_&&c[t].alive&&(c[t].hp=E.g.hp),D>m){m=D+.4,d=L();for(let y of c)y.foes=0;for(let y of c)y.alive&&M(y.aim)&&c[y.aim].foes++}l&&!b&&!_&&i.time()>v&&(b=D),b&&D>=b&&!_&&V();let F=c.findIndex(y=>y.id!==t&&!y.ghost);if(F>=0&&D>(S.made??0)&&(S.made=D+.12,c[F].ghost=new Fc(i.sea,i.seed,i.level,F)),!s||D<g||E.g.n===0||(g=Math.max(D,g+o),E.dead&&E.g.t>E.g.fell+9))return;let B=s0(E.g,{aim:d,combo:E.combo}),nt=new Float32Array(B.buffer);l?s.cast(i.id,()=>nt):s.places(i.id,nt)},S.stop=()=>{_=!0,f?.postMessage({k:"stop"}),f?.terminate(),f=null},l&&n<a){f=new Worker(new URL(`./castle/bots.js${Fi}`,location.href)),f.onmessage=({data:F})=>{if(F.k==="s"){if(W(F.b),s){let B=new Float32Array(F.b.buffer);s.cast(i.id,()=>B)}}else F.k==="m"&&(F.m.k==="a"||F.m.k==="h"||F.m.k==="o")&&N(F.m)},f.onerror=F=>{console.warn("bots",F.message)};let D=i.skills??[.34,.44,.28,.48,.38,.42,.32];f.postMessage({k:"start",sea:new URL(`./castle/sea.wasm${Fi}`,location.href).href,seats:c.filter(F=>F.bot).map((F,B)=>({id:F.id,skill:Math.min(.9,D[B%7]+.07*(i.level-1))})),seed:i.seed,dice:Math.random()*1e9|0,level:i.level,gap:o,in:-i.time()})}return d=L(),S}var as=i=>document.querySelector(i);var Hu=i=>i*i*(3-2*i),$s=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Bn=Math.random,Nc=["\u{1F44F}","\u{1F606}","\u{1F631}","\u{1F62D}","\u{1F624}","\u2764\uFE0F"],ey='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.500"/><path d="M12 1.500v6M12 16.500v6M1.500 12h6M16.500 12h6"/></svg>',As=(i,t,e)=>{let n=i.charCodeAt(i.length-1)-44032,s=n>=0&&n<11172?n%28:/[013678lmnr]$/i.test(i)?1:0;return i+(s&&!(t==="\uC73C\uB85C"&&s===8)?t:e)};function a0(i){let t=as("#foes"),e=as("#warn"),n=as("#fly"),s=as("#ink"),r=s.getContext("2d"),a={on:!1,get peek(){return f}},l=null,o=[],c=1,h=1,f=null,u=[],p=0,g=2,x=0,d=[],m=0,_=0;a.open=T=>{l=T,a.on=!0,o=[],u=[],f=null,d=[],p=0,t.textContent=e.textContent=n.textContent="",r.clearRect(0,0,s.width,s.height),s.style.opacity=0;let C=T.F.length;for(let I=1;I<C;I++){let N=T.F[(T.me+I)%C],z=document.createElement("button");z.className="foe",z.style.setProperty("--c",i.css[N.id]),z.innerHTML=`<span class="tt"></span><em class="aim">${ey}</em><span class="nm"></span><b></b><i><u></u></i><strong></strong><div class="bl">${i.icon(37).repeat(3)}</div>`,$s(z.children[2],N.name),z.setAttribute("aria-label",`${N.name} \uB178\uB9AC\uAE30`),z.onclick=()=>S(N),t.append(z),o.push({f:N,e:z,g:0,x:0,y:0,w:1,h:1,due:.2*I,last:0,hp:1,flash:0,shown:-1,face:0})}a.size()},a.close=()=>{a.on=!1,l=null,o=[],u=[],f=null,t.textContent=e.textContent=n.textContent="",s.style.opacity=0,p=0,as("#duo").hidden=!0},a.size=()=>{({W:c,H:h}=i.page()),s.width=Math.ceil(c/g),s.height=Math.ceil(h/g),w()};function w(){let T=o.length;if(!T)return;let C=c<h,I=Math.max(0,as("#back").getBoundingClientRect().top-12),N,z;if(C){let G=I+(c<375?92:101),V=c-66-11,J=T<4?T:4,W=Math.ceil(T/J);N=Math.floor(Math.min([0,142,122,104,86][J],(V-9*(J-1))/J)),z=Math.round(N*(J>3?.74:.7)),o.forEach((D,F)=>{let B=Math.floor(F/J),nt=Math.min(J,T-B*J);D.X=c-11-N-(nt-1-F%J)*(N+9),D.Y=G+B*(z+10),D.w0=N,D.h0=z}),e.style.top=(T>1?G+W*(z+10)+1:G-4)+"px"}else{e.style.top="";let G=c-212,V=G-232,J=T>4?2:1,W=Math.ceil(T/J);N=Math.floor(Math.min(T<3?128:112,V/W-8)),z=Math.round(N*(J>1?.6:.68)),o.forEach((D,F)=>{let B=Math.floor(F/W),nt=Math.min(W,T-B*W);D.X=G-(nt-F%W)*(N+8),D.Y=I+11+B*(z+9),D.w0=N,D.h0=z})}}let b=T=>o.find(C=>C.f.id===T),E=T=>{let C=b(T);return C?[C.x+C.w/2,C.y+C.h/2]:i.castle()};function S(T){if(!l)return;if(i.sound.start(),l.seat.dead||l.over){(T.alive||l.over)&&(i.sound.tap(),i.watch(T.id));return}if(!T.alive)return;i.sound.tap(),i.buzz(10);let C=l.target(T.id);f={i:T.id,t:2.6,w:""},i.say(C===T.id?`\uC774\uC81C ${T.name}\uB9CC \uB178\uB824\uC694
\uB2E4\uC2DC \uB204\uB974\uBA74 \uC790\uB3D9\uC73C\uB85C \uACE8\uB77C\uC694`:"\uC0C1\uB300\uB97C \uC790\uB3D9\uC73C\uB85C \uACE8\uB77C\uC694",1.5),En.set("cs-aim",1)}a.fly=T=>{if(document.hidden)return;let C=T.f===l.me,I=T.t===l.me,N=C||I,z=E(T.f),G=E(T.t),V=document.createElement("div");V.className="fl",V.innerHTML=i.icon(Qn[T.w].i);let J=N?62:34;V.style.width=J+"px",n.append(V);let W=G[0]-z[0],D=G[1]-z[1],F=-Math.min(110,40+Math.hypot(W,D)*.22),B=[];for(let y=0;y<=8;y++){let k=y/8;B.push({transform:`translate(${(z[0]+W*k-J/2).toFixed(1)}px,${(z[1]+D*k+F*4*k*(1-k)-J/2).toFixed(1)}px) rotate(${((C?1:-1)*40*(k-.5)).toFixed(0)}deg) scale(${(.6+.6*Math.sin(k*Math.PI)+(I?.3*k:0)).toFixed(2)})`,opacity:k<.1?.2:k>.95?.3:N?1:.85})}let nt=V.animate(B,{duration:N?760:900,easing:"cubic-bezier(.4,.05,.55,1)"});nt.onfinish=()=>{V.remove();let y=b(T.t);y&&(y.flash=1)},setTimeout(()=>V.remove(),1400)},a.warn=({m:T,s:C})=>{let I=T.w,N=document.createElement("div"),z=I==="rain"?9:I==="ink"?7:I==="thief"?7.5:I==="gang"||I==="king"?3.5:C;for(N.className="wc",N.style.setProperty("--c",i.css[T.f]),N.innerHTML=`${i.icon(Qn[I].i)}<span><b></b><small></small></span><u></u>`,$s(N.querySelector("b"),l.F[T.f].name),(I==="thief"||I==="ink")&&N.classList.add("no"),$s(N.querySelector("small"),I==="thief"?"\uB3C4\uB451 \uAC08\uB9E4\uAE30!":T.back&&I!=="loot"?`\uB418\uB3CC\uC544\uC628 ${Qn[I].n}`:Qn[I].n+(T.n>1&&I!=="trio"?` ${T.n}\uAC1C`:"")),e.prepend(N),u.unshift({e:N,t:z,w:I,m:T,n:""});u.length>3;)u.pop().e.remove();I==="ink"&&A()},a.eta=T=>{if(!(T.w==="loot"||T.w==="gift")){if(T.w==="ink"){let C=b(T.f);C&&(C.ink=7.3)}T.w==="gang"||T.w==="king"?d.push({i:T.f,t:T.s+.4,d:3.6,w:T.w}):T.w==="rain"?d.push({i:T.f,t:.4,d:3.4,w:T.w}):T.w==="thief"?d.push({i:T.f,t:1.2,d:4.2,w:T.w}):T.w==="ink"?d.push({i:T.f,t:.3,d:1.8,w:T.w}):d.push({i:T.f,t:Math.max(0,T.s-1.5),d:4.4,w:T.w})}},a.emoji=T=>{let C=b(T.p),[I,N]=C?[C.x+C.w*.36,C.y+C.h*.42]:i.face(T.p);v(I,N,Nc[T.i]??Nc[0],!!C)};let v=a.face=(T,C,I,N)=>{let z=document.createElement("div");z.className="fc",z.textContent=I,z.style.left=T+"px",z.style.top=C+"px",N||(z.style.fontSize="34px"),n.append(z),setTimeout(()=>z.remove(),2100)};a.calm=()=>{p=Math.min(p,.7),d=[],f=null;for(let T of u)T.t=0},a.lost=T=>{let C=b(T.id);C&&(C.flash=1,f={i:T.id,t:3.4,w:"\uBB34\uB108\uC84C\uC5B4\uC694"}),d=d.filter(I=>I.i!==T.id)};let M=(T,C,I)=>{r.beginPath(),r.arc(T,C,I,0,6.3),r.fill()},L=(T,C,I)=>{M(T,C,I*.8);let N=9+(Bn()*3|0),z=Bn()*6;for(let G=0;G<N;G++){let V=z+G/N*6.283+.3*Bn(),J=I*(.2+.17*Bn()),W=I*(.7+.2*Bn());if(M(T+Math.cos(V)*W,C+Math.sin(V)*W,J),G%2)continue;let D=I*(1.15+.55*Bn()),F=I*(.05+.04*Bn()),B=Math.cos(V),nt=Math.sin(V);r.beginPath(),r.moveTo(T+B*W-nt*J*.8,C+nt*W+B*J*.8),r.quadraticCurveTo(T+B*I*1.05,C+nt*I*1.05,T+B*D-nt*F*.6,C+nt*D+B*F*.6),r.lineTo(T+B*D+nt*F*.6,C+nt*D-B*F*.6),r.quadraticCurveTo(T+B*I*1.05,C+nt*I*1.05,T+B*W+nt*J*.8,C+nt*W-B*J*.8),r.fill(),M(T+B*D,C+nt*D,F*1.7)}for(let G=0;G<8;G++){let V=Bn()*6.283,J=I*(1.2+.7*Bn());M(T+Math.cos(V)*J,C+Math.sin(V)*J,I*(.03+.07*Bn()))}for(let G=0;G<3;G++){let V=T+(G-1+.5*(Bn()-.5))*I*.5,J=I*(.9+.8*Bn()),W=I*(.045+.03*Bn());r.beginPath(),r.moveTo(V-W*3.2,C+I*.55),r.quadraticCurveTo(V-W,C+I*.85,V-W,C+J),r.lineTo(V+W,C+J),r.quadraticCurveTo(V+W,C+I*.85,V+W*3.2,C+I*.55),r.fill(),M(V,C+J,W*1.6)}};function A(){p=7.5;let T=c<h,C=T?h-260:h-30,I=90;r.setTransform(1,0,0,1,0,0),r.globalCompositeOperation="source-over",r.clearRect(0,0,s.width,s.height),r.scale(1/g,1/g),r.fillStyle="#17102e";let N=[[.3,.3],[.7,.22],[.5,.58],[.2,.8],[.8,.76]],z=Math.min(c,C-I);for(let[G,V]of N){let J=c*(G+(Bn()-.5)*.1),W=I+(C-I)*(V+(Bn()-.5)*.1),D=z*(.15+.045*Bn());L(J,W,D),r.save(),r.globalCompositeOperation="source-atop";let F=r.createRadialGradient(J-D*.3,W-D*.35,D*.05,J,W,D*1.1);F.addColorStop(0,"rgba(150,130,255,.55)"),F.addColorStop(.22,"rgba(80,62,170,.30)"),F.addColorStop(.7,"rgba(20,14,46,0)"),r.fillStyle=F,r.fillRect(J-D*1.5,W-D*1.5,D*3,D*3),r.fillStyle="rgba(255,255,255,.78)",r.beginPath(),r.ellipse(J-D*.36,W-D*.4,D*.17,D*.08,-.7,0,6.3),r.fill(),r.restore(),r.fillStyle="#17102e"}s.classList.remove("go"),s.offsetWidth,s.classList.add("go"),s.style.opacity=.95}return a.wipe=(T,C,I=T,N=C)=>{p<=0||(r.save(),r.globalCompositeOperation="destination-out",r.lineCap="round",r.lineWidth=58,r.beginPath(),r.moveTo(I,N),r.lineTo(T,C+.1),r.stroke(),r.restore())},Object.defineProperty(a,"inked",{get:()=>p>0}),a.frame=T=>{if(!a.on)return[];let C=l.seat,I=C.g,N=C.dead,z=[];p>0&&(p-=T,p<1.6&&(s.style.opacity=Math.max(0,p/1.6*.95).toFixed(2)));for(let F=d.length;F--;){let B=d[F];B.t-=T,B.t<=0&&(d.splice(F,1),l.F[B.i].alive&&!N&&(f={i:B.i,t:B.d,w:`\uB0B4 ${Qn[B.w].n} \uB3C4\uCC29!`,hp:l.F[B.i].hp}))}if(f&&(f.t-=T)<=0){let F=l.F[f.i],B=Math.round(((f.hp??F.hp)-F.hp)*100),nt=b(f.i);if(B>0&&nt&&F.alive){let y=document.createElement("b");y.className="pop dmg",y.textContent=`\u2212${B}%`,y.style.left=nt.x+nt.w-40+"px",y.style.top=nt.y+nt.h/2+"px",n.append(y),setTimeout(()=>y.remove(),1e3)}f=null}let G=c<h,V=G?Math.min(c-64-84-14,300):Math.min(c*.34,320),J=V*.72,W=o.reduce((F,B)=>B.g>(F?.g??.02)?B:F,null);for(let F of o){let B=F.f,nt=f?.i===B.id&&!N?1:0;F.g+=(nt-F.g)*Math.min(1,T*9),Math.abs(nt-F.g)<.004&&(F.g=nt);let y=Hu(F.g),k=F.w0+(V-F.w0)*y,tt=F.h0+(J-F.h0)*y;F.w=k,F.h=tt,F.x=G?F.X+F.w0-k+(c-11-F.w0-F.X)*y:F.X+F.w0-k+(c-220-F.w0-F.X)*y,F.y=F.Y+(o[0].Y-F.Y)*y,F.flash=Math.max(0,F.flash-T*2.2);let it=F.e.style;B.alive&&B.hp<(F.seen??1)-.012?(F.flash=Math.max(F.flash,.8),F.seen=B.hp):B.hp>(F.seen??1)&&(F.seen=B.hp),F.hp+=(B.hp-F.hp)*Math.min(1,T*5);let j=`${F.x.toFixed(1)},${F.y.toFixed(1)},${k.toFixed(1)}`;j!==F.key&&(F.key=j,it.transform=`translate(${F.x.toFixed(1)}px,${F.y.toFixed(1)}px)`,it.width=k.toFixed(1)+"px",it.height=tt.toFixed(1)+"px",it.zIndex=F===W?3:1);let mt=W&&F!==W&&F.x<W.x+W.w&&F.x+F.w>W.x&&F.y<W.y+W.h+6&&F.y+F.h>W.y?1-Hu(W.g):1;mt!==F.cov&&(F.cov=mt,it.opacity=mt.toFixed(2));let ct="foe"+(B.alive?"":" out")+(B.alive&&!l.over&&!N&&l.aim===B.id?l.lock===B.id?" lock":" next":"")+(B.alive&&!N&&B.aim===l.me?" at":"")+(F.flash>.02?" hit":"")+(y>.5?" big":"")+(k<96?k<82?" tiny mini":" tiny":"")+((F.ink=Math.max(0,(F.ink??0)-T))>0&&F.ink<7&&B.alive?" inky":"")+(N&&i.watched()===B.id?" see":"");ct!==F.cn&&(F.e.className=F.cn=ct);let Et=Math.round(F.hp*100);Et!==F.v&&(F.v=Et,$s(F.e.children[3],B.alive?F.w0<96?String(Et):Et+"%":""),F.e.children[4].firstChild.style.transform=`scaleX(${F.hp.toFixed(3)})`,F.e.children[4].className=Et<40?"bad":Et<65?"mid":""),$s(F.e.children[0],y>.5&&f?.w?f.w:""),$s(F.e.children[5],B.alive?"":B.left?"\uB098\uAC14\uC5B4\uC694":`${B.place}\uB4F1`),z.push({i:B.id,x:F.x,y:F.y,w:k,h:tt,r:10+4*y,a:B.ghost?.heard>=0&&F.shot?mt:0,grey:B.alive||l.over&&B.place===1?0:.85})}e.classList.toggle("slim",G&&!!W),z.sort((F,B)=>F.w-B.w);for(let F=u.length;F--;){let B=u[F];if(B.t-=T,B.w==="thief"&&!(I.thief&&I.thief.st<2)&&B.t<6.5&&(B.t=0),B.t<=-.3||N){B.e.remove(),u.splice(F,1);continue}let nt=String(Math.max(0,Math.ceil(B.t)));nt!==B.n&&(B.n=nt,$s(B.e.lastChild,nt),B.e.classList.toggle("soon",B.t<3.2))}let D=as("#duo");if(D.hidden=N||l.over,!D.hidden){$s(as("#cmb"),C.combo>0?`\uC5F0\uC18D \uBC29\uC5B4 ${C.combo}`:""),as("#cmb").hidden=C.combo<1;let F=C.basket;F!==a.bk&&(a.bk=F,as("#bsk").innerHTML=i.icon(23)+Array.from({length:Dc},(B,nt)=>`<i class="${nt<F?"on":""}"></i>`).join(""))}return _-=T,z},a.shoot=(T,C,I)=>{if(!a.on)return;let N=null,z=0;for(let nt of o){let y=nt.f,k=y.ghost;if(!k||k.heard<0||l.seat.dead&&i.watched()===y.id||!y.alive&&T-(nt.end??=T)>9&&nt.shot)continue;let tt=nt.g>.3?I?.14:.066:(I?.32:.15)*Math.max(1,o.length),it=(T-nt.last)/tt;it>1&&it>z&&(z=it,N=nt)}if(!N)return;let G=N.f.ghost,V=Math.min(.5,T-N.last),J=Math.min(devicePixelRatio,2),W=N.g>.3;N.last=T,G.pose(T,V,W);let D=Math.round((N.g>.3&&o.length,Math.max(N.w,N.w0)*J*(W?.75:1)/8))*8,F=Math.round(D*(N.h/N.w)/8)*8,B=1-.5*Hu(N.g);i.S.mini(G.g,N.f.id,Math.max(64,D),Math.max(48,F),{day:i.day(),dt:V,hands:N.f.alive?[G.hand]:[],hide:i.hide},{p:[0,3.05+.5*(1-B),-6.2-1.2*(1-B)],t:[0,.44,.5-.4*(1-B)],fov:33+5*(1-B)}),N.shot=!0,x++},a.tell=(T,C=1.7)=>{let I=performance.now();if(I>=m)m=I+C*800,i.say(T,C,!0);else{let N=m-I;if(N>2600)return;m+=C*800,setTimeout(()=>a.on&&i.say(T,C,!0),N)}},a}function o0(i,t,e,n){let s=i.t;if(i.done||s<(t.next??=34+20*n()))return null;t.next=s+(5+9*n())*(1.6-e);let r=t.p,a=r.id,l=h=>r.shells>=we[Di[h]].c?[{k:"i",p:a,i:Di[h],x:0,z:0,a:0}]:null;if(i.thief&&i.thief.st<2&&n()<.3+.5*e)return[{k:"h",p:a,i:1,x:0,z:0}];if(i.hp<.5&&n()<.55)return null;if(i.mirror<=0&&s-t.lastT<12&&n()<.18*e)return l("mirror");let o=n(),c=o<.3?"surf":o<.48?"trio":o<.66?"gang":o<.8?"rain":o<.9?"thief":"ink";return l(c)}function l0(i,t,e){let n=document.createElement("canvas"),s=512,r=64;n.width=s,n.height=r*8;let a=n.getContext("2d");a.textAlign="center",a.textBaseline="middle";let l=new Da(n),o=new We(1,1),c=new Sn;l.anisotropy=4,c.index=o.index,c.setAttribute("position",o.attributes.position),c.setAttribute("uv",o.attributes.uv);let h=new an(new Float32Array(32),4),f=new an(new Float32Array(32),4);for(let g=0;g<8;g++){let x=new ge(t[g]);f.setXYZW(g,x.r,x.g,x.b,2)}c.setAttribute("p",h),c.setAttribute("c",f),c.instanceCount=8;let u=g=>{a.clearRect(0,0,s,r*8),a.fillStyle="#fff",a.font='800 37px system-ui,"Noto Sans KR",Arial,sans-serif';for(let x=0;x<8;x++){let d=String(g[x]??"");a.fillText(d,s/2,x*r+33),f.setW(x,Math.min(7.6,Math.max(1.7,a.measureText(d).width/r+.7)))}f.needsUpdate=l.needsUpdate=!0};u(e);let p=new ie(c,new xe({uniforms:{map:{value:l},k:{value:.03}},transparent:!0,depthWrite:!1,toneMapped:!1,blendSrcAlpha:Yn,blendDstAlpha:ei,blending:ln,vertexShader:"attribute vec4 p,c; uniform float k; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ w=c.w; q=(uv-.5)*vec2(w,1.); u=vec2(.5+q.x/8.,1.-(float(gl_InstanceID)+.5-q.y)/8.); col=c.rgb; float h=step(5.,p.w); a=p.w-h*10.; vec4 m=viewMatrix*vec4(p.xyz,1.); m.xy+=position.xy*vec2(w,1.)*max(.34,-m.z*k)*(1.+.25*h); gl_Position=a>.01?projectionMatrix*m:vec4(2.,2.,2.,1.); }",fragmentShader:"uniform sampler2D map; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ vec2 d=abs(q)-vec2(w*.5-.44,0.); float r=length(max(d,0.))-.36, f=smoothstep(.03,0.,r), b=smoothstep(.03,0.,abs(r+.02)-.022), t=texture2D(map,u).a; gl_FragColor=vec4(mix(col*.45,vec3(.9),max(b*.8,t)),f*a*.90); }"}));return p.frustumCulled=!1,p.renderOrder=30,i.add(p),{mesh:p,names:u,set(g,x,d,m,_,w){h.setXYZW(g,x,d,m,_>.01&&w?_+10:_)},end(g){h.needsUpdate=!0,p.material.uniforms.k.value=g}}}function c0(){let i=null,t,e={},n=!0,s=0,r=0,a=0,l=(x,d)=>{let m=i.createBuffer(1,i.sampleRate*x,i.sampleRate);return d(m.getChannelData(0)),m},o=(x,d,m,_,w=0)=>{let b=i.createBufferSource();b.buffer=x,b.loop=!0;let E=i.createBiquadFilter();E.type=d,E.frequency.value=m,E.Q.value=_;let S=i.createGain(),v=i.createStereoPanner?.();return S.gain.value=0,b.connect(E).connect(S),v?(v.pan.value=w,S.connect(v).connect(t)):S.connect(t),b.start(0,Math.random()*2),{l:E,g:S,p:v}},c=(x,d,m=.08)=>x.setTargetAtTime(d,i.currentTime,m),h=Math.random;function f(){if(i){i.state!=="running"&&i.resume();return}let x=window.AudioContext||window.webkitAudioContext;if(!x)return;try{i=new x}catch{return}t=i.createGain(),t.gain.value=n?.8:0;let d=i.createDynamicsCompressor();d.threshold.value=-15,d.ratio.value=4;let m=i.createBiquadFilter();m.type="highpass",m.frequency.value=45,t.connect(m).connect(d).connect(i.destination),e.white=l(3,_=>{for(let w=0;w<_.length;w++)_[w]=h()*2-1}),e.pink=l(5,_=>{let w=0,b=0,E=0,S=0;for(let M=0;M<_.length;M++){let L=h()*2-1;w=.997*w+L*.03,b=.963*b+L*.093,E=.57*E+L*.3,_[M]=w+b+E+L*.12,S+=_[M]*_[M]}S=.28/Math.sqrt(S/_.length);let v=5e3;for(let M=0;M<_.length;M++)_[M]*=S;for(let M=0;M<v;M++)_[M]=_[M]*M/v+_[_.length-v+M]*(1-M/v)}),e.brown=l(4,_=>{let w=0;for(let S=0;S<_.length;S++)w=(w+(h()*2-1)*.06)*.996,_[S]=w;let b=0;for(let S of _)b+=S*S;b=.25/Math.sqrt(b/_.length);for(let S=0;S<_.length;S++)_[S]*=b;let E=4e3;for(let S=0;S<E;S++)_[S]=_[S]*S/E+_[_.length-E+S]*(1-S/E)}),e.far=o(e.pink,"lowpass",520,.3),e.wash=o(e.pink,"bandpass",900,.4,.2),e.hiss=o(e.white,"bandpass",4200,.5,-.2),e.deep=o(e.brown,"lowpass",140,.6),e.dig=o(e.white,"bandpass",1500,.8),e.rain=o(e.white,"bandpass",3e3,.35),e.drum=o(e.pink,"lowpass",900,.4)}let u=(x,{t:d=0,len:m=.4,f0:_=800,f1:w=300,q:b=1,g:E=.5,pan:S=0,type:v="bandpass",att:M=.02})=>{if(!i)return;let L=i.currentTime+d,A=i.createBufferSource(),T=i.createBiquadFilter(),C=i.createGain(),I=i.createStereoPanner?.();A.buffer=x,T.type=v,T.Q.value=b,T.frequency.setValueAtTime(_,L),T.frequency.exponentialRampToValueAtTime(w,L+m),C.gain.setValueAtTime(1e-4,L),C.gain.exponentialRampToValueAtTime(Math.max(2e-4,E),L+M),C.gain.exponentialRampToValueAtTime(1e-4,L+m),A.connect(T).connect(C),I?(I.pan.value=S,C.connect(I).connect(t)):C.connect(t),A.start(L,h()*1.4,m+.05)},p=(x,{t:d=0,len:m=.3,g:_=.2,f1:w=x,type:b="sine",att:E=.005})=>{if(!i)return;x=Math.min(x,17e3),w=Math.min(w,17e3);let S=i.currentTime+d,v=i.createOscillator(),M=i.createGain();v.type=b,v.frequency.setValueAtTime(x,S),v.frequency.exponentialRampToValueAtTime(w,S+m),M.gain.setValueAtTime(1e-4,S),M.gain.exponentialRampToValueAtTime(Math.max(2e-4,_),S+E),M.gain.exponentialRampToValueAtTime(1e-4,S+m),v.connect(M).connect(t),v.start(S),v.stop(S+m+.05)},g=(x,d=0,m=.2,_=.5)=>{p(x,{t:d,len:_,g:m,type:"sine",att:.003}),p(x*3.93,{t:d,len:_*.28,g:m*.28,att:.002}),p(x*9.2,{t:d,len:_*.1,g:m*.08,att:.001})};return{start:f,get on(){return n},toggle(){return n=!n,i&&c(t.gain,n?.8:0,.05),n},quiet(){if(i)for(let x of["far","wash","hiss","deep","dig","rain","drum"])c(e[x].g.gain,0,.4)},sea(x,d,m,_){if(!i)return;let w=.8+.2*Math.sin(i.currentTime*.53)+.12*Math.sin(i.currentTime*1.3);c(e.far.g.gain,.3*w+.46*x,.15),c(e.far.l.frequency,900+900*x,.15),c(e.wash.g.gain,.12*w+.95*x+.62*d,.12),c(e.wash.l.frequency,780+900*d+300*x,.12),c(e.hiss.g.gain,.022+.2*d+.2*m+.05*x,.15),c(e.hiss.l.frequency,3400+2600*m,.2),c(e.deep.g.gain,.06+.8*x,.1),e.wash.p&&c(e.wash.p.pan,_*.6,.2)},rain(x){!i||x<=0&&!e.wet||(e.wet=x>0,c(e.rain.g.gain,.15*x,.3),c(e.drum.g.gain,.42*x,.3))},work(x,d,m){if(i){if(a+=m,!d){c(e.dig.g.gain,0,.05);return}if(x>1)c(e.dig.g.gain,0,.03),a>.33&&(a=0,u(e.brown,{len:.12,f0:420,f1:120,q:.8,g:1.5,type:"lowpass",att:.003}),u(e.white,{len:.07,f0:1500,f1:700,q:.8,g:.75,att:.002}));else{let _=x?.62:.7,w=Math.max(0,Math.sin(i.currentTime%_/_*Math.PI));c(e.dig.g.gain,(x?.62:.42)*w*w*(.8+.4*h()),.02),c(e.dig.l.frequency,(x?1150:2300)+900*w,.03)}}},shell(x){let d=performance.now();s=d-r<1200?Math.min(7,s+1):0,r=d;let m=[659,740,831,988,1109,1319,1480,1661][s];g(m,0,.26,.6),g(m*1.5,.07,.2,.7),x>1&&g(m*2,.14,.16,.8)},block(x=0,d=0,m=1){let _=[392,440,494,587,659,784,880,988],w=_[Math.min(7,x%14<8?x%14:14-x%14)];u(e.brown,{len:.12,f0:380,f1:110,q:.8,g:1.5*m,type:"lowpass",att:.003,pan:d}),u(e.white,{len:.05,f0:1900,f1:900,q:.9,g:.4*m,att:.002,pan:d}),g(w,.01,.17*m,.3)},crumble(x){for(let d=0;d<5;d++)u(e.white,{t:d*.05*h(),len:.09,f0:900+900*h(),f1:350,q:1,g:.22,pan:x,att:.004})},stud(x){for(let d=0;d<3;d++){let m=d*.045+.02*h();g(1050+900*h(),m,.11,.06),u(e.white,{t:m,len:.03,f0:3200,f1:1500,q:1.6,g:.36,att:.001,pan:x})}u(e.brown,{t:.05,len:.08,f0:420,f1:150,q:.8,g:.9,type:"lowpass",att:.003,pan:x})},sun(){[523,659,784,988,1175,1568].forEach((x,d)=>{p(x,{t:d*.1,len:1.3-d*.12,g:.09,att:.1}),g(x*2,.05+d*.1,.07,.9)}),u(e.white,{len:1.5,f0:1800,f1:5200,q:.7,g:.16,att:.7})},hit(x){u(e.brown,{len:.09,f0:700,f1:180,q:.9,g:2.4,type:"lowpass",att:.002,pan:x}),u(e.white,{len:.035,f0:3200,f1:1600,q:2,g:.5,att:.001,pan:x}),g(523,0,.13,.12)},gem(x){[659,831,988,1319,1661].slice(0,x>5?5:4).forEach((d,m)=>{g(d,m*.075,.24,.9),p(d*2,{t:m*.075,len:.6,g:.05})})},place(x){let d=(m=1.4)=>u(e.brown,{len:.16,f0:300,f1:90,q:.7,g:m,type:"lowpass",att:.004});if(x==="stone"||x==="tetra")u(e.white,{len:.28,f0:500,f1:1400,q:.8,g:.14,att:.2}),u(e.brown,{t:.29,len:.42,f0:220,f1:50,q:.7,g:3,type:"lowpass",att:.003}),u(e.white,{t:.29,len:.16,f0:900,f1:300,q:.7,g:.45,att:.003});else if(x==="fence")[196,185,208,174,196].forEach((m,_)=>{g(m,.1+_*.15,.42,.22),u(e.white,{t:.1+_*.15,len:.05,f0:1500,f1:600,q:1,g:.3,att:.002})});else if(x==="tower"){u(e.white,{len:.3,f0:700,f1:1900,q:.8,g:.24,att:.1});for(let m of[.34,.5,.66])u(e.brown,{t:m,len:.14,f0:420,f1:110,q:.7,g:2.2,type:"lowpass",att:.003});u(e.white,{t:.78,len:.5,f0:1300,f1:2800,q:.7,g:.2,att:.16}),g(784,1,.18,.5)}else if(x==="coral")[523,622,784,932].forEach((m,_)=>p(m,{t:_*.06,len:.16,g:.16,f1:m*1.35,att:.01}));else if(x==="sponge")u(e.pink,{len:.3,f0:380,f1:900,q:1.6,g:2.3,att:.06}),u(e.pink,{t:.22,len:.2,f0:800,f1:340,q:1.6,g:1.9,att:.03});else if(x==="duck")p(720,{len:.12,g:.2,f1:1150,type:"triangle"}),p(1150,{t:.13,len:.16,g:.16,f1:640,type:"triangle"}),d();else if(x==="penguin"){for(let[m,_]of[[0,520],[.16,590]])p(_,{t:m,len:.13,g:.1,f1:_*.82,type:"sawtooth",att:.012}),p(_*1.5,{t:m,len:.11,g:.05,f1:_*1.2,type:"square",att:.012});d()}else if(x==="whale")p(210,{len:1.1,g:.3,f1:330,att:.18}),p(422,{t:.05,len:.9,g:.07,f1:655,att:.2}),p(330,{t:1,len:.9,g:.24,f1:180,att:.12}),u(e.white,{len:.5,f0:900,f1:400,q:.6,g:.4,att:.02});else if(x==="turtle")g(294,0,.3,.3),g(262,.14,.3,.35),d();else if(x==="squid")[300,380,330].forEach((m,_)=>p(m,{t:_*.09,len:.12,g:.2,f1:m*1.6,att:.02}));else if(x==="pit"){for(let m=0;m<6;m++)u(e.white,{t:m*.05,len:.07,f0:2200+900*h(),f1:900,q:1.2,g:.28,att:.004});d(1.8)}else if(x==="net")u(e.pink,{len:.34,f0:900,f1:300,q:.9,g:1.5,att:.1}),u(e.brown,{t:.3,len:.2,f0:380,f1:120,q:.7,g:2,type:"lowpass",att:.006});else if(x==="reed"){for(let m=0;m<7;m++)u(e.white,{t:m*.05,len:.09,f0:3200+1500*h(),f1:1800,q:1.4,g:.26,att:.012});g(659,.08,.16,.4),d(1)}else x==="lamp"?(g(1047,.05,.16,.9),g(1568,.16,.13,1.1),d(1)):(g(622,0,.24,.3),g(932,.08,.2,.6),d(1))},grow(x){(x>2?[523,659,784,1047,1319]:[523,659,784,1047]).forEach((m,_)=>{g(m,_*.07,.24,.7),p(m,{t:_*.07,len:.35,g:.06,type:"triangle"})}),u(e.white,{len:.5,f0:700,f1:3e3,q:1,g:.16,att:.2})},heal(){[523,659,784,1047].forEach((x,d)=>g(x,d*.07,.24,.8)),u(e.white,{len:.7,f0:900,f1:3e3,q:.9,g:.22,att:.2})},dome(){[440,554,659,880,1109].forEach((x,d)=>p(x,{t:d*.05,len:1.5-d*.1,g:.1,f1:x*1.02,att:.12})),p(180,{len:.7,g:.24,f1:520,att:.05})},burst(){u(e.white,{len:.1,f0:3400,f1:1600,q:.8,g:.6,att:.001}),p(1300,{len:.12,g:.12,f1:420});for(let x=0;x<6;x++)g(1200+900*h(),.06+.4*h(),.06,.3)},ebb(){u(e.pink,{len:3.2,f0:1500,f1:260,q:.6,g:1,att:.5}),[880,784,659,587,494].forEach((x,d)=>p(x,{t:.1+d*.16,len:.9,g:.08,att:.03}))},trap(x){for(let d=0;d<5;d++)u(e.white,{t:d*.03,len:.06,f0:2400,f1:900,q:1.2,g:.32,att:.003,pan:x});p(520,{len:.3,g:.16,f1:130,type:"triangle"}),u(e.brown,{t:.26,len:.16,f0:260,f1:80,q:.7,g:1.9,type:"lowpass",att:.003,pan:x})},squirt(x){u(e.white,{len:.24,f0:1500,f1:3800,q:1.4,g:.95,att:.02,pan:x}),u(e.white,{t:.26,len:.14,f0:2600,f1:900,q:.8,g:.75,att:.004,pan:x}),p(420,{len:.1,g:.1,f1:900})},grab(x){p(240,{len:.16,g:.24,f1:560,att:.02}),u(e.pink,{len:.16,f0:500,f1:1100,q:2,g:.7,att:.02,pan:x})},throw_(x){u(e.white,{len:.34,f0:600,f1:2400,q:1.2,g:.66,att:.12,pan:x}),p(560,{len:.3,g:.14,f1:1200,type:"triangle"}),u(e.white,{t:.55,len:.3,f0:1500,f1:500,q:.6,g:.4,att:.01,pan:x})},pearl(){g(1319,0,.13,.7),g(1976,.07,.1,.8)},breath(x){u(e.white,{len:.55,f0:2600,f1:5200,q:.8,g:.66,att:.2,pan:x})},ice(x){for(let d=0;d<9;d++)g(1568+1400*h(),d*.035,.09,.5);u(e.white,{len:.22,f0:5200,f1:2600,q:1.5,g:.34,att:.003,pan:x})},crack(x){for(let d=0;d<7;d++)u(e.white,{t:.25*h(),len:.04,f0:3600+1500*h(),f1:2e3,q:2.5,g:.42,att:.001,pan:x});g(1245,.05,.1,.3),u(e.white,{t:.2,len:.35,f0:1500,f1:600,q:.6,g:.35,att:.02,pan:x})},gulp(x){p(130,{len:.9,g:.38,f1:320,att:.1}),u(e.pink,{len:1.6,f0:300,f1:900,q:.9,g:1.1,att:.4,pan:x})},spout(x){u(e.white,{len:1.9,f0:1400,f1:3e3,q:.6,g:.62,att:.08,pan:x}),p(260,{len:.8,g:.2,f1:420,att:.08})},bang(x,d=1){u(e.brown,{t:.05,len:.9,f0:260,f1:45,q:.6,g:2.4*d,type:"lowpass",att:.004,pan:x});for(let m=0;m<14;m++)u(e.white,{t:.3+.9*h(),len:.03,f0:3e3+2500*h(),f1:2e3,q:2,g:.16,att:.001,pan:x})},send(x){if(x==="rain"){u(e.white,{len:.7,f0:1200,f1:4200,q:.8,g:.34,att:.25}),[784,659,523].forEach((d,m)=>g(d,m*.07,.16,.4));return}if(x==="ink"){u(e.pink,{len:.22,f0:300,f1:900,q:1.4,g:2.1,att:.03}),p(300,{len:.22,g:.26,f1:760,type:"triangle"}),[523,440].forEach((d,m)=>g(d,.1+m*.07,.16,.4));return}u(e.white,{len:.55,f0:500,f1:2600,q:.8,g:.66,att:.22}),u(e.brown,{len:.5,f0:120,f1:320,q:.6,g:1.5,type:"lowpass",att:.2}),[392,523,784].forEach((d,m)=>g(d,.06+m*.07,.2,.5))},warn(x){if([[659,494],[587,440],[523,392],[698,523]][x].forEach((d,m)=>{p(d,{t:m*.15,len:.24,g:.3,type:"triangle",att:.01}),p(d,{t:.34+m*.15,len:.24,g:.26,type:"triangle",att:.01})}),x===1)for(let d=0;d<26;d++)u(e.white,{t:.3+2.4*h(),len:.05,f0:2600+2200*h(),f1:1500,q:1.4,g:.2,att:.002,pan:h()*1.6-.8});x===2&&(u(e.pink,{t:.1,len:.28,f0:900,f1:180,q:.9,g:2.6,att:.004}),p(420,{t:.1,len:.25,g:.2,f1:120})),x===0&&u(e.brown,{len:1.6,f0:60,f1:170,q:.6,g:1.7,type:"lowpass",att:.9})},shield(){[784,988,1319,1568].forEach((x,d)=>{p(x,{t:d*.06,len:1,g:.08,att:.02}),g(x,d*.06,.12,.8)})},mirror(){u(e.white,{len:.14,f0:5200,f1:3e3,q:1.2,g:.6,att:.001}),[1568,2093,2637].forEach((x,d)=>p(x,{t:d*.03,len:1.2,g:.09,att:.003})),u(e.white,{t:.1,len:.6,f0:700,f1:3200,q:.8,g:.6,att:.2})},took(){g(523,0,.26,.16),g(415,.05,.26,.2)},pop(){p(620,{len:.13,g:.24,f1:1100,att:.004})},team(){[659,831,988].forEach((x,d)=>g(x,d*.05,.18,.5))},kept(){[784,988,1175].forEach((x,d)=>g(x,d*.08,.26,.7))},no(){g(233,0,.3,.2),g(208,.09,.3,.2)},tap(){g(880,0,.12,.12)},crab(x=0){for(let d=0;d<7;d++)u(e.white,{t:d*.055+.02*h(),len:.03,f0:2600+800*h(),f1:1700,q:3,g:.5,pan:x,att:.002})},shoo(x){if(x){u(e.brown,{len:.7,f0:300,f1:50,q:.6,g:3,type:"lowpass",att:.004}),[523,784,1047,1319].forEach((d,m)=>g(d,.12+m*.08,.26,.9));return}for(let d=0;d<9;d++)u(e.white,{t:d*.032,len:.025,f0:3e3,f1:1800,q:3,g:.42,att:.002});g(784,.05,.22),g(1175,.13,.22)},wave(x){x?([147,147,196].forEach((d,m)=>{p(d,{t:m*.34,len:.9,g:.34,type:"triangle",att:.03}),p(d*2.01,{t:m*.34,len:.6,g:.1,type:"sawtooth",att:.03})}),u(e.brown,{len:2.4,f0:60,f1:190,q:.6,g:2.4,type:"lowpass",att:1.2})):(g(392,0,.26,.9),g(523,.16,.26,1))},splash(x,d){u(e.white,{len:.35+.4*x,f0:1800,f1:600,q:.5,g:.85*x,pan:d,att:.02}),u(e.brown,{len:.4,f0:240,f1:60,q:.6,g:1.7*x,type:"lowpass",att:.01,pan:d})},fall(x){u(e.brown,{len:1.5,f0:260,f1:38,q:.5,g:3.2*x,type:"lowpass",att:.02});for(let d=0;d<22;d++)u(e.white,{t:.02+1.1*h()*h(),len:.05+.1*h(),f0:600+1900*h(),f1:300,q:1.2,g:.42*x,pan:h()*1.4-.7,att:.004})},snap(){for(let x of[0,.05,.13])u(e.white,{t:x,len:.06,f0:2200,f1:700,q:1.6,g:.9,att:.001}),g(150+60*h(),x,.4,.14)},gull(x=1,d=0){if(!i)return;let m=i.currentTime,_=2+(h()*3|0),w=1150+250*h();for(let b=0;b<_;b++){let E=m+b*(.3+.05*h()),S=i.createOscillator(),v=i.createOscillator(),M=i.createGain(),L=i.createBiquadFilter(),A=i.createGain(),T=i.createStereoPanner?.(),C=.2+.07*h(),I=w*(1-.03*b);S.type="sawtooth",S.frequency.setValueAtTime(I*.78,E),S.frequency.exponentialRampToValueAtTime(I*1.12,E+.05),S.frequency.exponentialRampToValueAtTime(I*.7,E+C),v.frequency.value=62,M.gain.value=60,v.connect(M).connect(S.frequency),L.type="bandpass",L.frequency.value=I*2.1,L.Q.value=1.7,A.gain.setValueAtTime(1e-4,E),A.gain.exponentialRampToValueAtTime(.36*x,E+.03),A.gain.exponentialRampToValueAtTime(1e-4,E+C+.03),S.connect(L).connect(A),T?(T.pan.value=d,A.connect(T).connect(t)):A.connect(t),S.start(E),v.start(E),S.stop(E+C+.08),v.stop(E+C+.08)}},beep(x){g(x?1047:523,0,.34,x?.9:.25)},tick(){g(988,0,.18,.1)},win(){[392,523,659,784,659,784,1047].forEach((x,d)=>{g(x,d*.13,.34,1.1),p(x/2,{t:d*.13,len:.5,g:.07,type:"triangle"})}),[523,659,784].forEach(x=>p(x,{t:.95,len:2.4,g:.07,type:"triangle",att:.1}))},lose(){[392,370,330,247].forEach((x,d)=>g(x,d*.26,.34,1)),p(98,{t:.8,len:1.8,g:.2,type:"triangle",att:.1})}}}var ht=i=>document.querySelector(i),ki=/[?&]test/.test(location.search),ny=ki||location.hostname==="localhost",ls=(i=0,t=0,e=0)=>new Z(i,t,e),zt=Math.random,Mn=await Yp(ht("#c"),"./castle/",ki),{cam:Qe,renderer:Gc,lens:Yu,maps:Rs,spray:fe,ground:iy,glow:Ne,lines:Uc}=Mn,pt=c0(),yo=Math.min(devicePixelRatio,2),In=1,Gn=1,ii=yo,Zu=4;function ua(){In=innerWidth,Gn=innerHeight,Gc.setPixelRatio(ii),Gc.setSize(In,Gn,!1),Mn.size(Math.round(In*ii),Math.round(Gn*ii)),Qe.aspect=In/Gn,Qe.updateProjectionMatrix(),gt.first=!0}var Kc=["\uB098",...Du],Oi=Kc,lt=null,ve="lobby",vo=0,Ju=0,Vn=1,Cs=Math.max(1,+(En.get("cs-best")??1)||1),Wc=l0(Mn.scene,vr,Oi),Js=i=>i===lt.me,Tn=()=>lt.p[lt.me],ye=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Ie=i=>{ki||navigator.vibrate?.(i)},Ks=ht("#c"),zi=new Map,Q={tab:0,tool:0,item:-1,id:null,x:Yt,z:0,L:null,ghost:!1,sent:null,seen:!1},Vu=new Oa,h0=new Gt,E0=ls(),Gu=ls(),bi=null,Ps=1,At=null,qe=-1,Qc=()=>{let i=qe>=0?At?.F[qe]?.ghost:null;return i&&i.heard>=0?i:null},Qs=()=>Qc()?.g??lt;function sy(i,t,e=E0){h0.set(i/In*2-1,1-t/Gn*2),Vu.setFromCamera(h0,Qe);let n=Vu.ray.origin,s=Vu.ray.direction,r=lt.s;if(s.y>-.03)return null;let a=.2;for(let l=0;l<7;l++){let o=(a-n.y)/s.y,c=n.x+s.x*o,h=n.z+s.z*o,f=lt.at(c,h);a+=(Math.max(r.b[f],0)-a)*.7,e.set(c,a,h)}return e}var ry=58,qc=(i,t)=>sy(i.clientX,i.clientY-(t&&i.pointerType==="touch"?ry:0)),Zs=(i,t,e)=>(Gu.set(i,t,e).project(Qe),[(Gu.x*.5+.5)*In,(.5-Gu.y*.5)*Gn]),u0=(i,t,e,n,s=.08)=>{let r=n*n,a=null;for(let l of i){let[o,c]=Zs(l.x,lt.s.b[lt.at(l.x,l.z)]+s,l.z),h=l.k===2?.35:1,f=((o-t)**2+(c-e)**2)*h;f<r&&(r=f,a=l)}return a},Si=i=>{if(!At)return me.order(i);if(!lt.done)for(let t of[].concat(i))lt.act(t)},wi=i=>Math.round(i*100),Xc=i=>{Q.x=He(i.x,-4.5+.25,-4.5+8.75),Q.z=He(i.z,Q.item>=0&&we[Q.item].sea?-4.55:-4.2,3.7)},pa=()=>Q.item>=0?we[Q.item]:null,jc=()=>Q.item>=0&&we[Q.item].up?lt.over(Q.item,Q.x,Q.z):null,Mo=()=>{let i=jc();return i?no(i):pa()?.c??0},$c=()=>{let i=pa();return!!i&&!i.free&&Tn().shells>=Mo()&&(!!jc()||lt.free(Q.item,Q.x,Q.z))},T0=()=>{let i=Math.atan2(Q.z-Lt,Q.x-Yt)+Math.PI/2;return(Math.round(i/(Math.PI/8))%16+16)%16};Ks.addEventListener("pointerdown",i=>{if(pt.start(),ve!=="play"||gt.end||qe>=0)return;ht("#faces").hidden=!0,zi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Pe.wipe(i.clientX,i.clientY);try{Ks.setPointerCapture(i.pointerId)}catch{}if(zi.size===2){R0(!1);let[r,a]=[...zi.values()];bi={d:Math.hypot(r.x-a.x,r.y-a.y),x:(r.x+a.x)/2,y:(r.y+a.y)/2,far:Ps,vx:gt.x,vz:gt.z};return}if(zi.size>2||Q.id!==null)return;Q.id=i.pointerId,Q.x0=i.clientX,Q.y0=i.clientY,Q.wait=!1;let t=i.pointerType==="touch"?40:28,e=lt.thief;if(e&&e.st<2){let[r,a]=Zs(...e.at??[e.x,Ui(e.x,e.z)+.92,e.z]);if(Math.hypot(r-i.clientX,a+8-i.clientY)<t+26){Si({k:"h",p:lt.me,i:1,x:0,z:0}),Q.wait=!0,Ie([10,30,20]);return}}let n=u0(lt.crabs.filter(r=>r.st<4),i.clientX,i.clientY,t),s=n?null:u0(lt.shells,i.clientX,i.clientY,t*.8,.03);if(n||s){let r=n??s;Si({k:"h",p:lt.me,x:wi(r.x),z:wi(r.z)}),Q.wait=!0,Ie(8);return}A0(i)});function A0(i){if(Q.item>=0){if(pa().free)return;let e=qc(i,!0);if(!e)return;Xc(e),Q.ghost=!0;return}let t=qc(i);t&&(Xc(t),Q.L=[[Q.x,Q.z]],Q.way=0,Ie(6))}Ks.addEventListener("pointermove",i=>{let t=zi.get(i.pointerId);if(!t){if(i.pointerType==="mouse"&&ve==="play"&&!gt.end){Q.mouse=!0;let n=qc(i);n&&Xc(n)}return}if(Pe.wipe(i.clientX,i.clientY,t.x,t.y),t.x=i.clientX,t.y=i.clientY,bi&&zi.size>=2){let[n,s]=[...zi.values()],r=Math.hypot(n.x-s.x,n.y-s.y),a=2*Math.tan(gt.fov*Math.PI/360)*gt.d/Gn,l=gt.mode===2?1:-1;Ps=He(bi.far*bi.d/Math.max(40,r),.36,1.25),gt.x=He(bi.vx-l*((n.x+s.x)/2-bi.x)*a,-3.2,3.2),gt.z=He(bi.vz-l*((n.y+s.y)/2-bi.y)*a*1.3,-3.2,3.2);return}if(i.pointerId!==Q.id)return;if(Q.wait){if(Math.hypot(i.clientX-Q.x0,i.clientY-Q.y0)<20)return;Q.wait=!1,A0({clientX:Q.x0,clientY:Q.y0,pointerType:i.pointerType})}let e=qc(i,Q.item>=0);if(e&&(Xc(e),Q.L)){let n=Q.L.at(-1),s=Math.hypot(Q.x-n[0],Q.z-n[1]);s>.05&&Q.way<5&&(Q.L.push([Q.x,Q.z]),Q.way+=s)}});function Ku(i){let t=i;for(let l=0;l<2&&t.length>3;l++)t=t.map((o,c)=>c&&c<t.length-1?[(t[c-1][0]+2*o[0]+t[c+1][0])/4,(t[c-1][1]+2*o[1]+t[c+1][1])/4]:o);let e=Lu(t),n=Math.round(He(e/.14,1,38)),s=[t[0]],r=0,a=0;for(let l=1;l<=n;l++){let o=e*l/n;for(;r+2<t.length&&a+Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1])<o;)a+=Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1]),r++;let c=Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1])||1,h=He((o-a)/c,0,1);s.push([t[r][0]+(t[r+1][0]-t[r][0])*h,t[r][1]+(t[r+1][1]-t[r][1])*h])}return s}function R0(i){let t=Q.L;Q.L=null;let e=t&&i&&Q.tool===3?xr(t.length>1?Ku(t):t)-Tn().shells:0;if(e>0)pt.no(),Ie([12,40,12]),ee(`\uC870\uAC1C\uAC00 ${e}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);else if(t&&i){let n=Lu(t),s=n<.12?[t[0]]:Ku(t),r=Q.tool,a=s.map(([l,o],c)=>({k:"l",p:lt.me,t:r,f:c===0?0:c===s.length-1?2:1,x:wi(l),z:wi(o)}));s.length===1&&a.push({...a[0],f:2}),Si(a),Q.sent={P:s,t:r,at:performance.now(),n:Tn().jobs.length},Q.seen=!0,pt.tap(),Ie(12),ef=0}if(Q.ghost&&i){let n=pa(),s=Mo(),r=Tn();$c()?(Si({k:"i",p:lt.me,i:Q.item,x:wi(Q.x),z:wi(Q.z),a:n.k==="fence"?T0():0}),Q.put=(Q.put??0)+1,r.shells-(me.on&&!me.net?.host?s:0)<n.c&&setTimeout(()=>{Q.item>=0&&ve==="play"&&Tn().shells<we[Q.item].c&&fa(0)},700)):(pt.no(),Ie([12,40,12]),r.shells<s?ee(`\uC870\uAC1C\uAC00 ${s-r.shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2):n.sea?ee("\uBC14\uB2E4 \uC704\uC5D0 \uB193\uC544 \uC8FC\uC138\uC694",1.2):ee("\uC5EC\uAE30\uB294 \uC790\uB9AC\uAC00 \uC5C6\uC5B4\uC694",1.1))}Q.ghost=!1,Q.id=null}var C0=i=>{if(zi.delete(i.pointerId)){if(bi){zi.size||(bi=null);return}i.pointerId===Q.id&&(Q.wait?(Q.wait=!1,Q.id=null):R0(i.type==="pointerup"))}};Ks.addEventListener("pointerup",C0);Ks.addEventListener("pointercancel",C0);Ks.addEventListener("contextmenu",i=>i.preventDefault());Ks.addEventListener("wheel",i=>{ve==="play"&&(i.preventDefault(),Ps=He(Ps*Math.exp(i.deltaY*.0012),.36,1.25))},{passive:!1});var ma=()=>{zi.clear(),bi=null,Q.ghost=!1,Q.L=null,Q.wait=!1,Q.id=null};addEventListener("blur",ma);var P0=["\uBAA8\uB798","\uBB3C\uB9C9\uC774","\uB3D9\uBB3C","\uB3C4\uAD6C","\uB9C8\uBC95","\uACF5\uACA9"],f0=()=>At?6:5,Bc=[["\uC313\uAE30","\uAE0B\uACE0 \uB5BC\uBA74 \uADF8 \uC790\uB9AC\uC5D0 \uBCBD\uC774 \uC313\uC5EC\uC694","\uAE4E\uC778 \uC131\uBCBD\uC5D0 \uADF8\uC73C\uBA74 \uB2E4\uC2DC \uACE0\uCCD0\uC694"],["\uD30C\uAE30","\uBAA8\uB798\uB97C \uD30C\uC694. \uBC18\uC9DD\uC774\uB294 \uACF3\uC5D4 \uC870\uAC1C\uAC00 \uC788\uC5B4\uC694","\uBCBD \uC55E\uC744 \uD30C\uBA74 \uBB3C\uC774 \uB35C \uC62C\uB77C\uC640\uC694"],["\uB2E4\uC9C0\uAE30","\uBCBD\uC744 \uB450\uB4DC\uB824\uC11C \uC544\uC8FC \uB2E8\uB2E8\uD558\uAC8C \uB9CC\uB4E4\uC5B4\uC694","\uADF8\uB0E5 \uB46C\uB3C4 \uBCBD\uC740 20\uCD08\uCBE4 \uC9C0\uB098\uBA74 \uAD73\uC5B4\uC694"],["\uC870\uC57D\uB3CC","\uBCBD\uC5D0 \uBD99\uC774\uBA74 \uD30C\uB3C4\uB97C \uB300\uC2E0 \uB9DE\uC544 \uC918\uC694","\uBCBD\uC744 \uB530\uB77C \uADF8\uC5B4\uC694 \xB7 50cm\uC5D0 \uC870\uAC1C 1\uAC1C",29]],ay={net:30,reed:31,sun:32,surf:33,trio:34,gang:35,rain:36,ink:37,thief:38,mirror:39},Eo=i=>`<i class="ic" style="--x:${(i%8*100/7).toFixed(2)}%;--y:${((i>>3)*100/5).toFixed(2)}%"></i>`,Qu=ht("#info"),Wu=ht("#ops"),wo=[];ht("#tabs").innerHTML=P0.map((i,t)=>`<button class="tab" aria-label="${i}">${Eo(t>4?40:24+t)}<span>${i}</span></button>`).join("");ht("#purse").insertAdjacentHTML("afterbegin",Eo(22));var I0=[...document.querySelectorAll(".tab")];document.querySelectorAll("[data-ic]").forEach(i=>{i.outerHTML=Eo(+i.dataset.ic)});function fa(i,t){Q.tab=i;let e=we.map((n,s)=>({...n,i:s,ic:ay[n.k]??s+3})).filter(n=>n.tab===i);i||e.unshift(...Bc.map(([n,,,s],r)=>({n,i:r,sand:!0,ic:s??r,c:s?1:0}))),Wu.innerHTML=e.map(n=>`<button class="op" aria-label="${n.n}${n.c?`, \uC870\uAC1C ${n.c}\uAC1C`:""}">${Eo(n.ic)}${n.c?`<u>${n.c}</u>`:`<em>${n.n}</em>`}</button>`).join(""),wo=[...Wu.children].map((n,s)=>{let r=e[s];return n.onclick=()=>ve==="play"&&(r.sand?ju(r.i):L0(r.i)),{e:n,q:r}}),Wu.style.setProperty("--n",e.length),I0.forEach((n,s)=>n.classList.toggle("on",s===i)),t||(pt.start(),pt.tap()),i===0?ju(Q.tool,!0):(Q.item=-1,af())}I0.forEach((i,t)=>{i.onclick=()=>ve==="play"&&fa(t)});function ju(i,t){t||(pt.start(),pt.tap()),Q.tool=i,Q.item=-1,af()}var d0=0;function L0(i){pt.start();let t=we[i],e=Tn();if(t.free&&Q.item===i){if(e.shells<t.c){pt.no(),ee(`\uC870\uAC1C\uAC00 ${t.c-e.shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);return}if(t.k==="mend"&&!lt.parts.some(n=>n.hp>0&&n.hp<1)){ee("\uC131\uC774 \uC544\uC9C1 \uBA40\uCA61\uD574\uC694",1.2),pt.no();return}if(t.k==="gull"&&lt.items.filter(n=>n.i===i).length>2){ee("\uAC08\uB9E4\uAE30\uB294 \uC138 \uB9C8\uB9AC\uAE4C\uC9C0\uC608\uC694",1.2),pt.no();return}if(t.k==="sun"&&!lt.blocks.length){ee("\uBA3C\uC800 \uBCBD\uC744 \uC313\uC544 \uC8FC\uC138\uC694",1.2),pt.no();return}if(t.k==="mirror"&&lt.mirror>0){ee("\uAC70\uC6B8\uC774 \uC774\uBBF8 \uC11C \uC788\uC5B4\uC694",1.2),pt.no();return}if(t.k==="ebb"&&lt.ebb>0||t.k==="bubble"&&lt.dome>0){ee("\uC544\uC9C1 \uD798\uC774 \uB0A8\uC544 \uC788\uC5B4\uC694",1.2),pt.no();return}Si({k:"i",p:lt.me,i,x:0,z:0,a:0}),Q.put=(Q.put??0)+1,Ie(18);return}pt.tap(),Q.item=i,af()}function af(){let i=-1;wo.forEach(({e:r,q:a},l)=>{let o=a.sand?Q.item<0&&Q.tab===0&&Q.tool===a.i:Q.item===a.i;r.classList.toggle("on",o),r.setAttribute("aria-pressed",o),o&&(i=l)});let t=wo[i]?.q,[e,n,s]=Qu.children;t?t.sand?(ye(e,Bc[t.i][0]),ye(n,Bc[t.i][1]),ye(s,Bc[t.i][2])):(ye(e,t.n),ye(n,t.w),ye(s,t.tab===5&&t.k!=="mirror"?D0():t.free?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uBC14\uB85C \uC368\uC694":t.sea?"\uBC14\uB2E4 \uC704\uC5D0 \uB193\uC544\uC694 \xB7 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uCEE4\uC838\uC694":t.up?"\uC6D0\uD558\uB294 \uACF3\uC744 \uB20C\uB7EC \uB193\uC544\uC694 \xB7 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uCEE4\uC838\uC694":"\uC6D0\uD558\uB294 \uACF3\uC744 \uB20C\uB7EC \uB193\uC544\uC694")):(ye(e,P0[Q.tab]),ye(n,"\uBB34\uC5C7\uC744 \uB193\uC744\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694"),ye(s,"")),d0=0}var D0=()=>{let i=At?.F[At.aim];return i?`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 ${i.name}\uC5D0\uAC8C \uBCF4\uB0B4\uC694`:""};addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"||ve!=="play"||i.repeat)return;let t=i.code;/^(Digit|Numpad)[1-9]$/.test(t)?wo[+t.at(-1)-1]?.e.click():t==="Tab"?(i.preventDefault(),fa((Q.tab+(i.shiftKey?f0()-1:1))%f0())):t==="KeyV"?uf(gt.mode+1):t==="KeyZ"||t==="Backspace"?F0():t==="Escape"&&(Q.L||Q.ghost?ma():fa(0))});var F0=()=>{!Tn().jobs.length&&!Q.sent||(Si({k:"c",p:lt.me,x:0,z:0}),Q.sent=null,pt.tap())};ht("#undo").onclick=F0;ht("#play").addEventListener("pointerup",i=>{if(i.pointerType!=="touch")return;let t=i.target.closest?.("button");if(!t||t.disabled)return;let e=t.getBoundingClientRect();i.clientX<e.left-8||i.clientX>e.right+8||i.clientY<e.top-8||i.clientY>e.bottom+8||(t.up=performance.now(),t.click())});document.addEventListener("click",i=>{let t=i.target.closest?.("button");t?.up&&i.isTrusted&&(performance.now()-t.up<700&&(i.stopImmediatePropagation(),i.preventDefault()),t.up=0)},!0);var gt={mode:0,first:!0,x:0,z:0,d:10,fov:58,shake:0,end:0,ease:0},hn=ls(),cn=ls(),of=ls(),lf=ls(),cf=ls(),hf=ls(),N0=matchMedia("(prefers-reduced-motion: reduce)").matches?.15:1,zc=i=>Math.sin(i*13.1)*.5+Math.sin(i*23.7+1)*.3+Math.sin(i*41.3+2)*.2,oy=["\uAE30\uBCF8 \uC2DC\uC810","\uC704\uC5D0\uC11C \uBCF4\uAE30","\uC12C\uC5D0\uC11C \uBCF4\uAE30"],Hn={x:0,y:0},U0=ls(),go=[6,14,2,1.4],Yc=null,ga=()=>{gt.ease=1,of.copy(cf),lf.copy(hf)},z0=()=>{Ps=1,gt.x=0,gt.z=0},ly=(i,t,e)=>E0.set(i,t,e).sub(hn).dot(U0);function uf(i,t){t||(ga(),ee(oy[(i+3)%3],1)),gt.mode=(i+3)%3,z0()}var cy=(i,t,e,n)=>{go[0]=Math.max(.4,i),go[1]=t,go[2]=e,go[3]=n,Yc=go};function ff(i){if(ki&&window.EYE){let a=window.EYE;Qe.position.set(...a.p),Qe.lookAt(...a.t),Qe.fov=a.f??60,Yc=a.fo??null,Qe.view?.enabled&&Qe.clearViewOffset(),Qe.updateProjectionMatrix(),Qe.updateMatrixWorld();return}let t=In<Gn,e,n=0;if(Hn.x=Hn.y=0,ve==="lobby"){let a=Ju,l=Math.floor(a/13)%3,o=a%13/13;if(l!==gt.shot&&(gt.shot=l,gt.first=!0),l===0){let c=-.5+.34*o;hn.set(Math.sin(c)*6.4,2+.5*o,Lt-Math.cos(c)*6.6),cn.set(0,.55,Lt-.5),e=t?60:44,n=[1.9,1.5]}else if(l===1){let c=.16-.3*o;hn.set(Math.sin(c)*10.4,4.9-.4*o,Lt-Math.cos(c)*11.6),cn.set(0,.8,Lt-.6),e=t?58:40,n=[3,2.2]}else{let c=.62-.3*o;hn.set(Math.sin(c)*4.3,1.05+.2*o,Lt-Math.cos(c)*4.4),cn.set(.05,.42,Lt-.9),e=t?58:42,n=[1.2,1.5]}t?Hn.y=.21:Hn.x=-.22}else if(gt.end>0){gt.end+=i;let a=gt.end;if(At?At.over:lt.won){let l=-.42+a*.02,o=6.9-.7*Ms(0,20,a);hn.set(Math.sin(l)*o,1.75+.01*a,Lt-Math.cos(l)*o),cn.set(0,1.12,Lt),e=t?60:46,n=[2.4,3.4,2.4,.12]}else{let l=-.3+a*.018;hn.set(Math.sin(l)*8.4,4.4+.05*a,Lt-Math.cos(l)*8.4),cn.set(0,.35,Lt-.4),e=t?58:44,n=[2.6,2.4]}t?Hn.y=.17:Hn.x=.16}else if(gt.mode===2){let a=1.2*(.45+.55*Ps);hn.set(gt.x*.9+1.2*a,1.35+1.55*a,Lt+4.3*a+gt.z*.4),cn.set(gt.x,.25,Lt-2+gt.z*.5),e=t?66:50,n=[2.6,5],t?Hn.y=.09:Hn.x=.1}else if(gt.mode===1){let a=78*Math.PI/180,l=gt.z-.15;gt.d=(t?11.4:9.6)*Ps,e=t?60:46,hn.set(gt.x,gt.d*Math.sin(a),l-gt.d*Math.cos(a)),cn.set(gt.x,.05,l),t?Hn.y=.085:Hn.x=.1}else{let a=gt.z,l=Ps,o=Ms(1,.45,Ps)*0;e=t?58:42,cn.set(gt.x,.62-.35*(1-Math.min(1,l)),(t?.3:.2)+a+o),hn.set(gt.x*.96,cn.y+(t?4.25:3.55)*l,cn.z-(t?9.35:8)*l),n=[2.75*Math.max(.55,l),2.3],t?Hn.y=.075:Hn.x=.115}if(gt.d=hn.distanceTo(cn),ve!=="lobby"){let a=Qs(),l=a.at(hn.x,hn.z);hn.y=Math.max(hn.y,a.s.b[l]+a.s.h[l]+.4)}if(gt.first&&(gt.ease=0),gt.ease>0){gt.ease=Math.max(0,gt.ease-i/(gt.end?2.6:.9));let a=gt.ease*gt.ease*(3-2*gt.ease);hn.lerp(of,a),cn.lerp(lf,a)}if(cf.copy(hn),hf.copy(cn),U0.copy(cn).sub(hn).normalize(),n){let a=ly(cn.x,cn.y,cn.z);cy(a-n[0],a+n[1],n[2]??2.9,n[3]??1.35)}else Yc=null;gt.shake=Math.max(0,gt.shake-i*1.8);let s=gt.shake*gt.shake*N0*.045,r=Ju*1.3;hn.x+=zc(r)*s,hn.y+=zc(r+9)*s,cn.x+=zc(r+31)*s*1.3,cn.y+=zc(r+47)*s*1.3,Qe.position.copy(hn),Qe.lookAt(cn),gt.fov+=(e-gt.fov)*(gt.first?1:1-Math.exp(-i*4)),Qe.fov=gt.fov,Hn.x||Hn.y?Qe.setViewOffset(In,Gn,In*Hn.x,Gn*Hn.y,In,Gn):Qe.view?.enabled&&Qe.clearViewOffset(),Qe.updateProjectionMatrix(),Qe.updateMatrixWorld(),gt.first&&(Yu.first=!0),gt.first=!1}var k0=[[1,.9,.62],[.6,.88,1],[.76,1,.7],[1,.72,.52]],hy=[.62,1,.62],uy=[1,.34,.24],To=Array.from({length:bu},(i,t)=>({id:t,x:0,z:0,t:0,act:!1,k:0,turn:0}));function O0(i){let t=Qc();if(t)return[t.hand];let e=[],n=ve==="play",s=lt.s;for(let r of lt.p){if(!r.on||n&&gt.end>2)continue;let a=To[r.id];if(a.x+=(r.x-a.x)*Math.min(1,i*18||1),a.z+=(r.z-a.z)*Math.min(1,i*18||1),a.t=r.t,a.act=r.act,a.k+=r.act?i:0,r.team&&i>0&&zt()<i*7&&Ne.spark(a.x,s.b[lt.at(a.x,a.z)]+.25,a.z,2,.12,[1.4,2.8,1.6],.045,.9,.7),a.turn=Math.PI+.35+r.id%4*.12,e.push(a),!r.act||i<=0)continue;let l=lt.at(a.x,a.z),o=s.b[l]+s.h[l];(a.t<2||a.t===3)&&zt()<i*(a.t?20:30)&&fe.crumbs(a.x,o+(a.t?.06:.24),a.z,a.t?4:5,a.t?1.3:.2,a.t?.7:.25),a.t<2&&s.h[l]<.02&&s.m[l]<.3&&zt()<i*5&&fe.dust(a.x,o,a.z,1,.1,.1,.22),a.t>1&&Math.abs(Math.sin(a.k*9.5))<.1&&zt()<.6&&fe.crumbs(a.x,o+.03,a.z,4,.7,.6)}return e}function fy(){let i=lt.s,t=ve==="play",e=(n,s,r,a,l)=>{let o=di[r],c=[o[0]*.55+.45,o[1]*.55+.45,o[2]*.55+.45],h=Js(r)||l,f=h?k0[s]:c,u=l?1:h?.72:.42;if(s===0)for(let[p,g,x,d]of Iu(n,a)){if(lt.parts.some(_=>_.hp>0&&_s(_,p-Yt,g-Lt)<.12))continue;let m=lt.at(p,g);Uc.block(p,Math.max(i.b[m]-.02-Math.min(.12,(i.b[m]-i.b0[m])*.5),i.b[m]+i.h[m]-.1),g,x,d,f,u)}Uc.path(n,f,u,l?.021:.015,a)};if(Uc.begin(),t&&!gt.end&&qe<0){for(let n of lt.p)n.on&&n.jobs.forEach((s,r)=>{s.L.length>1&&e(s.L,s.t,n.id,r?0:s.w??0,!1)});Q.sent&&(performance.now()-Q.sent.at>900||Tn().jobs.length>Q.sent.n||Tn().act&&Q.sent.n===0?Q.sent=null:Q.sent.P.length>1&&e(Q.sent.P,Q.sent.t,lt.me,0,!1)),Q.L&&Q.L.length>1&&e(Ku([...Q.L,[Q.x,Q.z]]),Q.tool,lt.me,0,!0)}Uc.end()}var p0=0;function dy(i){let t=Qs(),e=t.s;if(!(i<=0)){if(t.rain>0){for(let n=0;n<7;n++)if(zt()<Math.min(1,t.rain)*i*55){let s=(zt()-.5)*7.5,r=-3.2+6.6*zt(),a=t.at(s,r);for(let l=0;l<3;l++)fe.add(0,s,Math.max(e.b[a],t.s.o[a])+e.h[a]+.02,r,(zt()-.5)*.7,.5+.7*zt(),(zt()-.5)*.7,.28,.006+.006*zt(),.8)}}if(t.mirror>0&&zt()<i*9&&Ne.glint(Yt+(zt()-.5)*.7,Ui(Yt,Lt-1.35)+.4+.5*zt(),Lt-1.45,[1.2,2.2,2.9],.06),Vc>0){Vc-=i;let n=1-Vc/1.7,s=Math.sin(Math.min(1,n)*Math.PI)*5.5;if(s>0)for(let r of[-1.2,0,1.2])Rs.light(-3.2+6.4*n+r,.2,1.4,1.5*s,1.1*s,.55*s)}for(let n of t.items)if(!n.gone){if(n.k==="whale"&&n.st===2){let s=e.b[lt.at(n.x,n.z)]+e.h[lt.at(n.x,n.z)]+.2*(.94+.12*n.lv),r=.7+.25*n.lv;for(let a=0;a<5;a++)zt()<i*48&&fe.add(0,n.x+(zt()-.5)*.04,s,n.z-.1,(zt()-.5)*.9*r,(3+.8*zt())*r,(zt()-.5)*.9*r,.9+.3*zt(),.01+.015*zt(),.95);zt()<i*16&&fe.add(1,n.x,s+.75*r,n.z-.1,(zt()-.5)*.4,.4,(zt()-.5)*.4,.7,.1,.2)}else if(n.k==="whale"&&n.st===1&&zt()<i*26)fe.add(0,n.x+(zt()-.5)*.7,e.b[lt.at(n.x,n.z)]+e.h[lt.at(n.x,n.z)]+.03,n.z+.2+(zt()-.5)*.5,0,.6+.6*zt(),-.6,.4,.008,.9);else if(n.k==="penguin"&&n.st===1){for(let s=0;s<3;s++)if(zt()<i*50){let r=zt()*6.28;fe.add(1,n.x+Math.sin(r)*.1,e.b[lt.at(n.x,n.z)]+.36,n.z+Math.cos(r)*.1,Math.sin(r)*1.7,-.15,Math.cos(r)*1.7,.45,.07,.3)}}else if(n.k==="penguin"&&n.st===2&&zt()<i*5){let s=n.ice?.[zt()*n.ice.length|0];s&&Ne.glint(-4.5+(s[0]%146-.5)*.0625,s[1]+.04,-8+(Math.floor(s[0]/146)-.5)*.0625,[1.2,2,2.6],.045)}}if((p0-=i)<0){p0=.28;for(let n of t.gems)zt()<.16&&e.h[lt.at(n.x,n.z)]<.02&&Ne.glint(n.x+(zt()-.5)*.12,e.b[lt.at(n.x,n.z)]+.03,n.z+(zt()-.5)*.12,n.v>9?[2.6,1.3,2.4]:[2.8,2.2,1],.055)}(At?At.over:lt.won)&&gt.end>.5&&gt.end<24&&zt()<i*1.5&&Ne.rocket((zt()-.5)*6.5,.6,3.2+3.5*zt(),0,.85+.4*zt())}}function da(i){let t=lt.W[9].hit,e=Math.max(0,lt.t),n=At?At.over:lt.won,s=Math.min(1,Hc/t),r=Qs(),a=Qc();Zc=n?s+(1.235-s)*Ms(0,13,e-Hc):ve==="lobby"?He(.4+.62*e/80,0,1.05):He(e/t,0,1),n||(Hc=e),ff(i),a&&a.pose(performance.now()/1e3,i,!0),At&&Pe.shoot(performance.now()/1e3,i,ii<yo*.8);let l=ve==="play",o=O0(i),c=iy.mat.uniforms,h=pa(),f=h?jc():null,u=Q.mouse&&Q.id===null&&!Q.wait,p=l&&!gt.end&&qe<0&&!window.EYE&&!h?.free&&(Q.L||Q.ghost||u);c.br.value.set(f?f.x:Q.x,f?f.z:Q.z,h?h.k==="fence"?.52:h.k==="whale"?.5:h.k==="net"?ys(f?f.lv+1:1):h.r+.06:.17,p?1:0),c.brc.value.set(...h?$c()?hy:uy:k0[Q.tool]),c.gui.value+=((l&&si===0&&!df&&!gt.end?1:0)-c.gui.value)*Math.min(1,i*3),Mn.carry=Q.ghost&&h&&!f?{k:h.k,x:Q.x,z:Q.z,a:T0()}:null;for(let g of lt.p){let x=To[g.id],d=lt.at(x.x,x.z),m=lt.s.b[d],_=!g.on||!l||Js(g.id)||gt.end>0||qe>=0;Wc.set(g.id,x.x,m+.86,x.z,_?0:1,me.on&&g.human&&!me.bots.has(g.id))}Wc.end(In<Gn?.03:.022),fy(),dy(i),Mn.draw(r,i,{guest:r!==lt,day:Zc,hands:o,carry:Mn.carry,focus:Yc,blur:i>0&&gt.ease>0?.7*N0:0,dull:l&&qe<0&&lt.done&&!lt.won?Ms(0,3,e-lt.fell)*.38:0}),Rr.length&&Mn.cards(Rr,In,Gn)}var Zc=0,Hc=0,Rr=[],tf=0,ef=0,Vc=0,ee=(i,t=1.6,e=!1)=>{let n=performance.now();if(!e&&n<tf)return;tf=e?n+t*750:0;let s=ht("#say");s.innerHTML="";for(let[r,a]of String(i).split(`
`).entries()){let l=document.createElement(r?"small":"b");l.textContent=a,s.append(l)}s.style.animationDuration=t+"s",s.classList.remove("on"),s.offsetWidth,s.classList.add("on")},Ye=i=>{let t=ht("#hint");i&&ye(t,i),t.classList.toggle("off",!i)},py=["\uAC00\uC6B4\uB370 \uD070 \uD0D1","\uC624\uB978\uCABD \uC55E \uD0D1","\uC67C\uCABD \uC55E \uD0D1","\uC624\uB978\uCABD \uB4A4 \uD0D1","\uC67C\uCABD \uB4A4 \uD0D1","\uC131\uBB38","\uC624\uB978\uCABD \uC131\uBCBD","\uC67C\uCABD \uC131\uBCBD","\uB4A4\uCABD \uC131\uBCBD"],B0=i=>He((Qe.position.x-i)/5*(gt.mode===2?-1:1),-.8,.8),my=i=>{let t=i.charCodeAt(i.length-1)-44032;return i+(t>=0&&t<11172&&t%28?"\uC774":"\uAC00")},Ui=(i,t)=>{let e=Qs();return e.s.b[e.at(i,t)]},m0=Ui,os=[2.8,2,.8],qu=[.9,1.9,2.8],g0=[.4,1.5,2.6],x0=[2.6,1.2,1.9];function H0(){let i=ve==="play";if(qe>=0){lt.events.length=0;return}for(let t of lt.events){let e=i&&t.p===lt.me,n=t.it,s=t.x??n?.x,r=t.z??n?.z,a=s!==void 0?Ui(s,r):0,l=s!==void 0?B0(s):0;switch(t.k){case"wave":if(i){let o=t.w.k==="king";if(pt.wave(o),At&&!o){t.i===10&&Pe.tell(`\uC5F0\uC7A5\uC804\uC774\uC5D0\uC694!
\uBC14\uB2E4\uAC00 \uC810\uC810 \uB192\uC544\uC838\uC694`,2);break}ee(o?`\uC655\uD30C\uB3C4\uAC00 \uC640\uC694!
\uB9C8\uC9C0\uB9C9\uC774\uC5D0\uC694, \uC131\uC744 \uC9C0\uCF1C\uC694`:`${wu[t.w.k]}
${t.i+1}\uBC88\uC9F8 \uD30C\uB3C4`,o?2.8:1.7,!0),o&&Ie([60,60,60,60,140])}break;case"part":fe.dust(s,a+.2,r,22,.35,.26,.5),fe.burst(s,a+.2,r,90,.3,2),i&&(pt.fall(1),gt.shake=1.5,Ie([70,40,90]),(!At||t.i===0)&&ee(`${my(py[t.i])} \uBB34\uB108\uC84C\uC5B4\uC694!`,2,!0));break;case"kept":i&&(pt.kept(),At||ee(`\uC644\uBCBD\uD558\uAC8C \uB9C9\uC558\uC5B4\uC694!
\uC870\uAC1C +2`,1.7,!0),Ie([15,40,15]));for(let o of lt.parts)o.r&&Ne.spark(Yt+o.x,o.base+o.H,Lt+o.z,7,.2,os,.05,.7);break;case"block":ef++,fe.crumbs(s,a+.06,r,10,.7,.7),fe.dust(s,a,r,1,.1,.1,.2),i&&pt.block(e?ef:0,l,e?1:.35);break;case"stud":i&&pt.stud(l);break;case"shed":for(let o=0;o<3;o++)fe.crumbs(s,a+.05,r,4,.9,.7);break;case"torn":fe.burst(s,a+.05,r,26,.5,.9),i&&(pt.snap(),ee("\uD574\uCD08 \uADF8\uBB3C\uC774 \uB04A\uC5B4\uC84C\uC5B4\uC694",1.3));break;case"poor":e&&(pt.no(),ee("\uC870\uAC1C\uAC00 \uBAA8\uC790\uB77C\uC694",1.2));break;case"firm":Ne.spark(s,a+.1,r,t.hard?5:2,.1,os,.034,.35,.8);break;case"sun":{let o=[...lt.blocks].sort((h,f)=>h.x-f.x),c=lt;o.forEach((h,f)=>setTimeout(()=>{lt===c&&Ne.spark(h.x,Ui(h.x,h.z)+.1,h.z,7,.1,f%3?os:[3,2.6,1.6],.055,.8,1.1)},26*f)),Vc=1.7,i&&(pt.sun(),ee(`\uBCBD\uC774 \uB2E8\uB2E8\uD574\uC84C\uC5B4\uC694!
\uB530\uB73B\uD55C \uD587\uC0B4 \uB355\uBD84\uC774\uC5D0\uC694`,1.8,!0));break}case"crumble":fe.crumbs(s,a+.12,r,18,.8,.8),i&&pt.crumble(l);break;case"gift":e&&(ht("#purse").classList.remove("hop"),ht("#purse").offsetWidth,ht("#purse").classList.add("hop"));break;case"shell":e&&(pt.shell(t.v),Ie(10),Tr(s,a+.2,r,"+"+t.v,"sh")),fe.crumbs(s,a+.02,r,7,.9,.5),Ne.spark(s,a+.05,r,5,.05,os,.03);break;case"gem":Ne.spark(s,a+.08,r,26,.1,t.v>9?x0:os,.055,1.1,1.1),fe.crumbs(s,a+.03,r,22,1.3,.8),e&&(pt.gem(t.v),Ie([15,30,25]),Tr(s,a+.3,r,"+"+t.v,"sh big"),ee(`\uBAA8\uB798 \uC18D \uBCF4\uBB3C!
\uC870\uAC1C +${t.v}`,1.4));break;case"tap":fe.crumbs(s,a+.06,r,9,1,.8),Ne.spark(s,a+.1,r,4,.05,[2.6,1.8,1],.035,.4,.4),i&&pt.hit(l);break;case"beaten":Ne.spark(s,a+.12,r,t.c.k===2?50:10,t.c.k===2?.4:.08,os,t.c.k===2?.08:.04,.9),i&&(pt.shoo(t.c.k===2),t.c.k===2&&((!At||t.c.foe>=0)&&ee(At?`\uB300\uC655\uAC8C\uB97C \uBB3C\uB9AC\uCCE4\uC5B4\uC694!
\uC870\uAC1C +8`:`\uB300\uC655\uAC8C\uB97C \uBB3C\uB9AC\uCCE4\uC5B4\uC694!
\uBAA8\uB450\uC5D0\uAC8C \uC870\uAC1C +8`,2,!0),gt.shake=.8),(e||t.c.k===2)&&t.v&&Tr(s,a+.3,r,"+"+t.v,"sh"));break;case"crab":i&&(pt.crab(l),t.c.k===2&&(ee(At&&t.c.foe>=0?`${At.F[t.c.foe].name}\uC758 \uB300\uC655\uAC8C!
\uC5EC\uB7EC \uBC88 \uB20C\uB7EC \uBB3C\uB9AC\uCCD0\uC694`:`\uB300\uC655\uAC8C\uAC00 \uC62C\uB77C\uC640\uC694!
\uC5EC\uB7EC \uBC88 \uB20C\uB7EC \uBB3C\uB9AC\uCCD0\uC694`,2.4,!0),Ie([90,60,90]),gt.shake=1)),fe.burst(s,a+.1,r,t.c.k===2?60:12,.15*(t.c.k+1),1.4);break;case"place":{let o=n.k;o==="stone"||o==="tetra"?setTimeout(()=>{fe.burst(s,a,r,34,.22,1.2),fe.dust(s,a,r,6,.25,.18,.35),i&&(gt.shake=Math.max(gt.shake,.45))},300):o==="tower"?setTimeout(()=>{fe.dust(s,a+.1,r,8,.28,.18,.34),fe.crumbs(s,a+.4,r,24,.6,.8)},700):(fe.crumbs(s,a+.08,r,20,.9,1),Ne.spark(s,a+.15,r,12,.15,os,.042,.7)),i&&(pt.place(o),e&&(Tr(s,a+.5,r,"\u2212"+we[n.i].c,"pay"),Ie(20)));break}case"grow":Ne.spark(s,a+.2,r,30,.22,os,.055,1.1,1.2),fe.dust(s,a,r,5,.25,.15,.25),i&&(pt.grow(n.lv),e&&(ee(`${we[n.i].n} ${"\u2605".repeat(n.lv)}
\uB354 \uD06C\uACE0 \uC138\uC84C\uC5B4\uC694`,1.4),Ie([12,25,12,25,30])));break;case"heal":for(let o of lt.parts)o.hp>0&&(Ne.spark(Yt+o.x,o.base+o.H*.35,Lt+o.z,12,o.r??.3,[1.1,2.7,1.3],.05,1.2,1.1),fe.dust(Yt+o.x,o.base+o.H*.5,Lt+o.z,3,.3,.2,.25));i&&(pt.heal(),ee("\uC131\uC774 \uB2E4\uC2DC \uD2BC\uD2BC\uD574\uC84C\uC5B4\uC694",1.4));break;case"dome":for(let o=0;o<40;o++){let c=zt()*6.28,h=zt();Ne.spark(Yt+Math.sin(c)*1.5*Math.sqrt(1-h*h),.2+1.5*h,Lt+Math.cos(c)*1.5*Math.sqrt(1-h*h),1,.02,o%2?x0:qu,.05,.4,1.3)}i&&(pt.dome(),ee(`\uBE44\uB217\uBC29\uC6B8\uC774 \uC131\uC744 \uAC10\uC2F8\uC694
9\uCD08 \uB3D9\uC548 \uC548\uC804\uD574\uC694`,1.8,!0));break;case"burst":for(let o=0;o<46;o++){let c=zt()*6.28,h=zt(),f=Math.sqrt(1-h*h);fe.add(0,Yt+Math.sin(c)*1.5*f,.25+1.45*h,Lt+Math.cos(c)*1.5*f,Math.sin(c)*f*.7,.3,Math.cos(c)*f*.7,.7,.012,.8)}i&&pt.burst();break;case"ebb":for(let o=0;o<30;o++)Ne.spark((zt()-.5)*7,.08,-3.4+1.6*zt(),1,.1,g0,.07,.6,1.5);i&&(pt.ebb(),ee(`\uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694
18\uCD08 \uB3D9\uC548 \uC595\uC544\uC838\uC694`,1.8,!0));break;case"trap":fe.burst(s,a,r,18,.2,1.1),i&&pt.trap(l);break;case"squirt":{let o=Math.hypot(t.x-n.x,t.z-n.z),c=Ui(n.x,n.z)+.2,h=.22+o*.1;for(let f=0;f<26;f++){let u=.9+.18*zt();fe.add(0,n.x,c,n.z,(t.x-n.x)/h*u+(zt()-.5)*.25,3.3*h+(a+.05-c)/h+.2*zt(),(t.z-n.z)/h*u+(zt()-.5)*.25,.7,.008+.012*zt(),.95)}setTimeout(()=>{fe.burst(t.x,a+.05,t.z,14,.06,.9)},h*1e3),i&&pt.squirt(l);break}case"swoop":fe.crumbs(s,a+.05,r,20,1.2,.9),i&&pt.gull(.8,l);break;case"grab":i&&pt.grab(l);break;case"throw":fe.burst(s,a+.1,r,16,.1,1.2),i&&pt.throw_(l);break;case"pearl":Ne.spark(s,a+.14,r,7,.04,[2.4,2,2.2],.045,.9,1),e&&(pt.pearl(l),Tr(s,a+.35,r,"+"+n.lv,"sh"));break;case"breath":i&&pt.breath(l);break;case"ice":Ne.spark(s,a+.2,r,34,.6,qu,.055,.6,1.2),i&&pt.ice(l);break;case"thaw":for(let o=0;o<24;o++){let c=zt()*6.28,h=.6*Math.sqrt(zt());fe.add(0,s+Math.sin(c)*h,a+.2,r+Math.cos(c)*h,(zt()-.5)*.7,.5+.7*zt(),(zt()-.5)*.7,.6,.012,.9)}i&&pt.crack(l);break;case"gulp":i&&pt.gulp(l);break;case"spout":Ne.spark(s,a+.5,r,10,.1,g0,.05,1.8,1),i&&pt.spout(l);break;case"snap":fe.burst(s,n.y+.3,r,30,.4,1.4),i&&(pt.snap(),ee("\uB098\uBB34\uD310\uC774 \uBD80\uB7EC\uC84C\uC5B4\uC694",1.3));break;case"over":i&&!(At&&t.won)&&W0();break;case"shield":i&&(pt.shield(),ee(`\uAC70\uC6B8\uC870\uAC1C\uAC00 \uC9C0\uCF1C \uC918\uC694
\uB2E4\uC74C \uACF5\uACA9\uC744 \uB3CC\uB824\uBCF4\uB0B4\uC694`,1.7,!0)),Ne.spark(Yt,m0(Yt,Lt-1.35)+.5,Lt-1.4,26,.3,qu,.06,.9,1.1);break;case"mirror":i&&(pt.mirror(),gt.shake=Math.max(gt.shake,.5),Ie([20,40,60])),Ne.spark(Yt,m0(Yt,Lt-1.35)+.55,Lt-1.5,60,.35,[1.6,2.6,3],.075,1.2,1.1);break;case"sits":i&&pt.gull(1,l);break;case"took":if(i){pt.took(),ht("#purse").classList.remove("hop"),ht("#purse").offsetWidth,ht("#purse").classList.add("hop");let o=ht("#purse").getBoundingClientRect();V0(o.left+33,o.top-6,"\u22121","pay")}break;case"chased":i&&(pt.gull(1,l),pt.hit(l),ee(t.v?`\uB3C4\uB451\uC744 \uCAD3\uC558\uC5B4\uC694!
\uC870\uAC1C ${t.v}\uAC1C\uB97C \uB418\uCC3E\uC558\uC5B4\uC694`:"\uB3C4\uB451\uC744 \uCAD3\uC558\uC5B4\uC694!",1.5)),fe.crumbs(s,a+1.1,r,14,.8,.8),Ne.spark(s,a+1.1,r,14,.2,os,.05,.6);break;case"stolen":i&&t.v&&ee(`${At?.F[t.from]?.name??""}\uC5D0\uAC8C
\uC870\uAC1C ${t.v}\uAC1C\uB97C \uBE7C\uC557\uACBC\uC5B4\uC694`,1.6);break;case"dry":i&&ee(`\uBE44\uAC00 \uADF8\uCCE4\uC5B4\uC694
\uBCBD\uC740 \uB2E4\uC2DC \uAD73\uC5B4\uC694`,1.4);break;case"gave":if(i){let o=t.to===lt.me,c=To[t.to];Ne.spark(c.x,Ui(c.x,c.z)+.3,c.z,14,.12,os,.05,.9),Tr(c.x,Ui(c.x,c.z)+.5,c.z,"+"+t.v,"sh"),o?(pt.shell(2),Ie([10,30,10]),ee(`${As(Oi[t.p],"\uC774","\uAC00")} \uC870\uAC1C\uB97C \uC92C\uC5B4\uC694
\uC870\uAC1C +${t.v}`,1.5,!0)):e&&(pt.shell(1),ee(`${Oi[t.to]}\uC5D0\uAC8C \uC870\uAC1C ${t.v}\uAC1C\uB97C \uC92C\uC5B4\uC694`,1.3))}break;case"team":Ne.spark(s,a+.25,r,18,.2,[1.4,2.8,1.6],.05,1,.9),i&&(e||lt.p.some(o=>Js(o.id)&&o.team))&&(pt.team(),Tr(s,a+.5,r,"\uD798 \uD569\uCE58\uAE30!","team"));break}}lt.events.length=0}Ne.bang=i=>{ve==="play"&&pt.bang(B0(i.x),i.k)};var Tr=(i,t,e,n,s="")=>{let[r,a]=Zs(i,t,e);V0(r,a,n,s)},V0=(i,t,e,n="")=>{let s=document.createElement("b");s.className="pop "+n,s.textContent=e,s.style.left=i+"px",s.style.top=t+"px",ht("#pops").append(s),setTimeout(()=>s.remove(),1e3)},Jc=io(77);function v0(){if(ve==="lobby"){for(let i of lt.p)if(i.on){let t=ca(lt,i,.8,Jc);if(t)for(let e of t)lt.act(e)}}return lt.step()}function th(i,t){if(At){let n=At.steps(t);for(let s=0;s<n&&lt.step();s++);Ay(At.read(lt.events));return}if(me.on){me.help();let n=me.steps(t);for(let s=0;s<n&&v0();s++)me.stepped();return}vo+=i;let e=0;for(;vo>=fi&&e++<14;)vo-=fi,v0();e>=14&&(vo=0)}var Te={pc:ht("#pc"),bar:ht("#hpb"),nx:ht("#nx"),nk:ht("#nk"),nh:ht("#nh"),ns:ht("#ns"),dir:ht("#dir"),sh:ht("#shn"),list:ht("#ranks"),ring:ht("#pay"),sun:ht("#sun"),dial:ht("#dial"),next:ht("#next"),undo:ht("#undo"),len:ht("#len"),king:ht("#king")},gy=Array.from({length:9},()=>{let i=document.createElement("i");return i.className="hp",i.style.display="none",i.innerHTML="<u></u>",ht("#hps").append(i),i}),Ys=document.createElement("i");Ys.className="hp kb";Ys.style.display="none";Ys.innerHTML="<u></u>";ht("#hps").append(Ys);var _0=0,y0=0,_o=99,Ar=1,si=0,yn=0,df=!1,kc=0,Xu=0,nf=0;ht("#dots").innerHTML=Array.from({length:10},(i,t)=>{let e=(-90+36*t)*Math.PI/180;return`<circle cx="${(44+35.5*Math.cos(e)).toFixed(1)}" cy="${(44+35.5*Math.sin(e)).toFixed(1)}" r="3.6"/>`}).join("");var xy=[...ht("#dots").children],$u=[];function vy(){let i=lt.order,t=lt.people>1;if(Te.list.hidden=!t,!!t){for(;$u.length<i.length;){let e=document.createElement("li");e.innerHTML="<i></i><span></span><b></b>",e.onclick=()=>_y(e.who),Te.list.append(e),$u.push(e)}$u.forEach((e,n)=>{let s=i[n];e.hidden=!s,s&&(e.who=s.id,e.className=Js(s.id)?"me":"",e.firstChild.style.background=vr[s.id],ye(e.children[1],Oi[s.id]),ye(e.children[2],String(Math.round(s.score))))})}}function _y(i){if(!(i===void 0||Js(i)||!me.on||lt.done)){if(pt.start(),Tn().shells<mr){pt.no(),ee(`\uC870\uAC1C\uAC00 ${mr-Tn().shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);return}lt.p[i]?.on&&(Si({k:"g",p:lt.me,i,x:0,z:0}),Ie(14),En.set("cs-gift",1))}}var yy={left:"M20 20 6 6M6 15V6h9",right:"M4 20 18 6M9 6h9v9",cross:"M3 19l7-7M4 12h6v6M21 19l-7-7M20 12h-6v6",twin:"M12 21V9M6 14l6-6 6 6M7 6l5-4 5 4",three:"M6 15l6-5 6 5M6 9.500l6-5 6 5M6 20.500l6-5 6 5",king:"M12 22V4M4 12l8-9 8 9"},M0="M12 21V5M5 12l7-7 7 7";function My(i){let t=lt,e=Tn(),n=t.t,s=t.W;if(Ar+=(t.hp-Ar)*Math.min(1,i*6),(_0-=i)<0){_0=.1;let a=Math.round(Ar*100);ye(Te.pc,String(a)),Te.bar.style.transform=`scaleX(${Ar.toFixed(3)})`,Te.pc.parentNode.className="st"+(Ar<.4?" bad":Ar<.62?" mid":"");let l=s.findIndex(o=>o.hit>n);if(xy.forEach((o,c)=>o.setAttribute("class",l<0||c<l?"did":c===l?"now":"")),vy(),Te.sun.style.transform=`rotate(${(He(n/s[9].hit,0,1)*324).toFixed(1)}deg)`,Te.dial.classList.toggle("night",n>s[9].hit*.86),At&&(ye(ht("#lvn"),`${At.alive}\uBA85 \uB0A8\uC74C`),Q.item>=0&&we[Q.item].tab===5&&we[Q.item].k!=="mirror"&&ye(Qu.children[2],D0())),l<0)ye(Te.nx,"\uB9C8\uC9C0\uB9C9 \uD30C\uB3C4\uC608\uC694"),ye(Te.nk,"\uB05D\uAE4C\uC9C0 \uBC84\uD168\uC694"),ye(Te.nh,""),ye(Te.ns,""),Te.dir.setAttribute("d",M0);else{let o=s[l],c=Math.max(0,Math.ceil(o.hit-n));ye(Te.nx,l>9?"\uC5F0\uC7A5\uC804":`${l+1}\uBC88\uC9F8 \uD30C\uB3C4`),ye(Te.nk,wu[o.k]),ye(Te.nh,_p[o.k]),ye(Te.ns,String(c)),Te.dir.setAttribute("d",yy[o.k]??M0),Te.next.classList.toggle("soon",c<=5),Te.next.classList.toggle("king",o.k==="king")}ye(Te.sh,String(e.shells)),wo.forEach(({e:o,q:c})=>{c.c&&o.classList.toggle("no",e.shells<c.c)}),Te.undo.hidden=!e.jobs.length,Q.item>=0&&Qu.classList.toggle("poor",e.shells<we[Q.item].c),by(.1)}Te.ring.style.strokeDasharray=`${(He(e.pay/Ec,0,1)*100).toFixed(1)} 100`,t.parts.forEach((a,l)=>{let o=gy[l],c=a.hp>0&&a.hp<.9&&a.hurt>0;if(a.show=Math.max(0,Math.min(1.6,(a.show??0)+(c?i*8:-i))),a.show<=0){o.style.display="none";return}let[h,f]=Zs(Yt+a.x,a.base+a.H*(.35+.65*a.hp)+.12,Lt+a.z);o.style.display="",o.style.opacity=Math.min(1,a.show),o.style.transform=`translate(${h.toFixed(1)}px,${f.toFixed(1)}px)`,o.firstChild.style.transform=`scaleX(${a.hp.toFixed(2)})`,o.className="hp"+(a.hp<.4?" bad":"")});let r=t.crabs.find(a=>a.k===2&&a.st<5);if(r){let[a,l]=Zs(r.x,Ui(r.x,r.z)+.62,r.z);Ys.style.display="",Ys.style.transform=`translate(${a.toFixed(1)}px,${l.toFixed(1)}px)`,Ys.firstChild.style.transform=`scaleX(${He(r.hp/r.max,0,1).toFixed(3)})`}else Ys.style.display="none";if(Q.L&&Q.way>.08||Q.ghost){let[a,l]=Zs(Q.x,Ui(Q.x,Q.z)+.1,Q.z),o=Q.ghost?jc():null;Te.len.hidden=!1,Te.len.style.transform=`translate(${He(a,84,In-84).toFixed(0)}px,${Math.max(110,l-(Q.ghost?74:58)).toFixed(0)}px) translate(-50%,-50%)`;let c=Q.L?`${Q.way.toFixed(1)} m`:o?`${we[Q.item].n} ${"\u2605".repeat(o.lv+1)}`:we[Q.item].n,h=Q.L?Q.tool===3?e.shells<xr(Q.L)?`\uC870\uAC1C ${xr(Q.L)-e.shells}\uAC1C \uBD80\uC871`:`\uC190\uC744 \uB5BC\uBA74 \uBD99\uC5EC\uC694 \xB7 \uC870\uAC1C ${xr(Q.L)}`:["\uC190\uC744 \uB5BC\uBA74 \uC313\uC544\uC694","\uC190\uC744 \uB5BC\uBA74 \uD30C\uC694","\uC190\uC744 \uB5BC\uBA74 \uB2E4\uC838\uC694"][Q.tool]:e.shells<Mo()?`\uC870\uAC1C ${Mo()-e.shells}\uAC1C \uBD80\uC871`:$c()?o?`\uC190\uC744 \uB5BC\uBA74 \uD0A4\uC6CC\uC694 \xB7 \uC870\uAC1C ${Mo()}`:"\uC190\uC744 \uB5BC\uBA74 \uB193\uC544\uC694":we[Q.item].sea?"\uBC14\uB2E4 \uC704\uB85C \uC62E\uACA8\uC694":"\uB2E4\uB978 \uC790\uB9AC\uB85C \uC62E\uACA8\uC694";ye(Te.len.firstChild,c),ye(Te.len.lastChild,h),Te.len.classList.toggle("no",Q.ghost?!$c():Q.tool===3&&e.shells<xr(Q.L))}else Te.len.hidden=!0;if(n<0||(me.on||At)&&t.n===0){let a=Math.ceil(-(At?At.time():me.on?me.time():n));a!==_o&&a>0&&a<4&&(_o=a,ht("#cd").hidden=!1,ye(ht("#cd"),String(a)),pt.beep(!1))}else _o<99&&(_o=99,ht("#cd").hidden=!0,pt.beep(!0))}function by(i){if(At)return Iy(i);let t=lt,e=Tn(),n=t.wave<0||t.t>t.W[t.wave].hit+1.5;if(yn+=i,t.crabs.some(a=>a.st===2)&&e.crabs<3){Ye("\uAC8C\uB97C \uD1A1\uD1A1 \uB20C\uB7EC \uCAD3\uC544\uB0B4\uC138\uC694!");return}if(me.on&&!En.get("cs-gift")&&t.t>37&&t.t<58){Ye(t.t<47?"\uCE5C\uAD6C\uC640 \uBD99\uC5B4\uC11C \uC313\uC73C\uBA74 \uB354 \uBE68\uB77C\uC694":"\uC21C\uC704\uC5D0\uC11C \uC774\uB984\uC744 \uB204\uB974\uBA74 \uC870\uAC1C\uB97C \uC120\uBB3C\uD574\uC694");return}if(df){Ye("");return}let r=()=>{si++,yn=0,nf=Q.put??0};if(si===0)Ye(Q.L?"\uC190\uC744 \uB5BC\uBA74 \uBCBD\uC774 \uC313\uC5EC\uC694":"\uC810\uC120\uC744 \uB530\uB77C \uC190\uAC00\uB77D\uC73C\uB85C \uADF8\uC5B4 \uBCF4\uC138\uC694"),(e.built>.05||e.jobs.length||yn>24)&&r();else if(si===1&&yn<5)Ye(e.jobs.length?"":yn>1?"\uC313\uC740 \uBCBD\uC740 \uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC810\uC810 \uB2E8\uB2E8\uD574\uC838\uC694":"");else if(si===1)Ye(yn>5.4?Q.tab===0?"\uC870\uAC1C\uB85C \u2018\uBB3C\uB9C9\uC774\u2019\uC5D0\uC11C \uD558\uB098 \uACE8\uB77C \uBCF4\uC138\uC694":Q.item<0?"\uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uAC78 \uD558\uB098 \uB204\uB974\uC138\uC694":pa().free?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uC368\uC694":"\uB193\uACE0 \uC2F6\uC740 \uACF3\uC744 \uB204\uB974\uC138\uC694":""),((Q.put??0)>nf||yn>31)&&r();else if(si===2)Ye(n&&yn>1.5?t.shells.length&&yn>6?"\uB5A0\uBC00\uB824 \uC628 \uC870\uAC1C\uB294 \uB20C\uB7EC\uC11C \uC8FC\uC6B0\uC138\uC694":"\uC870\uAC1C\uB294 \uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC800\uC808\uB85C \uBAA8\uC5EC\uC694":""),yn>11&&r();else if(si===3)Ye(n&&yn>2?"\uBC18\uC9DD\uC774\uB294 \uBAA8\uB798\uB97C \u2018\uD30C\uAE30\u2019\uB85C \uD30C\uBA74 \uC870\uAC1C\uAC00 \uB098\uC640\uC694":""),yn>12&&r();else if(si===4)Ye(n&&yn>5?"\uAC19\uC740 \uAC78 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uB354 \uD06C\uACE0 \uC138\uC838\uC694":""),yn>13&&r();else if(si===5){let a=t.parts.some(l=>l.hp>0&&l.hp<.8);Ye(a?"\uAE4E\uC778 \uC131\uBCBD\uC5D0 \uC120\uC744 \uADF8\uC73C\uBA74 \uB2E4\uC2DC \uACE0\uCCD0\uC838\uC694":""),a?yn>7&&(r(),En.set("cs-ok2",1)):yn=0}else Ye("")}function Sy(i){let t=Qs(),e=t.s,n=ve==="play";if((y0-=i)>0)return;y0=.07;let s=0,r=0,a=0,l=0,o=0;for(let h=60;h<176;h+=5)for(let f=4;f<142;f+=6){let u=h*146+f,p=e.h[u];if(p<.004)continue;let g=.5*(e.v[u]+e.v[u-146]),x=Math.min(p,.2)*Math.abs(g);g>.25?(r+=x,l-=x*(f-72)/72,o+=x):g<-.2&&(a+=x),s+=e.hit[u]}r=He(r/9,0,1),a=He(a/9,0,1);let c=0;for(let h of t.K){let f=(t.t-h.t-3.6)/(h.w+.7);c=Math.max(c,h.H/.32*Math.exp(-f*f))}if(kc+=(He(c,0,1)-kc)*.3,ve==="play"&&(pt.sea(kc*.85,r,a,o>0?l/o:0),pt.rain(Math.min(1,t.rain))),Xu-=.07,n&&s>.9&&Xu<0){Xu=.5+.4*zt();let h=He(s/7,.15,1);pt.splash(h,o>0?l/o:0),gt.shake=Math.max(gt.shake,.3+.62*h*(.5+kc))}}function pf(i){pt.start(),qe=-1,Rr=[],lt=At?At.seat.g:new ts({sea:Mn.sea,...i}),ve="play",document.body.className="play"+(At?" vs":me.on?" team":""),ht("#faces").hidden=!0,df=!ki&&!!En.get("cs-ok2"),G0(),wy(),ua(),gt.first=!1}var wy=()=>{gt.first=!0,ff(0);let i=cf.clone(),t=hf.clone();of.set(i.x+1.8,i.y*.55,i.z+3.4),lf.set(t.x,t.y+.2,t.z+.8),gt.ease=1};function G0(){Mn.fresh(lt),Wc.names(Oi),vo=0,gt.first=!0,gt.end=gt.shake=0,z0(),Q.tool=0,Q.ghost=!1,Q.L=Q.sent=null,Q.put=nf=0,Q.x=.4,Q.z=.1,fa(0,!0),_o=99,si=yn=0,Ar=lt.hp,ht("#cd").hidden=!0,ht("#end").hidden=!0,ht("#say").classList.remove("on"),tf=0,ht("#pops").textContent="";for(let i of To){i.lift=void 0;let t=lt.p[i.id];i.x=t.x,i.z=t.z}ht("#lvn").textContent=At?`${At.alive}\uBA85 \uB0A8\uC74C`:`${lt.level}\uB2E8\uACC4`,Hc=0,zi.clear(),bi=null}function mf(){Oi=Kc,pf({seed:ki?window.SEED??5:zt()*1e9|0,me:0,humans:1,level:Vn})}function xa(){At?.stop(),At=null,qe=-1,Rr=[],Pe.close(),Oi=Kc,lt=new ts({sea:Mn.sea,seed:ki?3:zt()*1e9|0,me:-1,humans:3,level:1}),Ey(lt),lt.n=Math.round(16.8/fi),ve="lobby",document.body.className="lobby",G0(),pt.quiet(),gt.shot=-1,vf()}function Ey(i){let t=i.s.x,e=(r,a)=>[(r- -4.5)*16+.5,(a+8)*16+.5],n=[];for(let r=0;r<=64;r++){let a=r/64*2-1,l=Math.abs(a);n.push([l>.62?Math.sign(a)*(1.72+.1*Math.sin((l-.62)*6)):a/.62*1.72,l>.62?Lt-1.66+(l-.62)/.38*1.6:Lt-1.86+(a/.62)**4*.2])}for(let r=0;r<3;r++)for(let[a,l]of n){let[o,c]=e(a,l);t.pile(o,c,3.3,.0062,.4),r===2&&t.pat(o,c,3.6,.35)}for(let[r,a,l,o]of Iu(n)){let c=i.at(r,a);i.blocks.push({id:i.no++,x:r,z:a,dx:l,dz:o,n:-900,p:0,firm:1,low:0,top:i.s.b[c]-i.s.b0[c]})}i.n=5400;let s=i.p[0];for(let[r,a,l]of[["penguin",.18,-.02],["lamp",-1.36,-.02],["lamp",1.3,.02],["squid",-.75,.1],["pearl",.98,.22],["duck",.98,-.95],["tetra",-.52,-.92],["tetra",.3,-1.02],["coral",-1.45,-1.25],["coral",1.72,-1.15],["turtle",-2.05,.9],["whale",-.6,-2.9],["clam",1.62,.95],["net",.62,-.32],["reed",-1.02,-.22]])s.shells=60,i.act({k:"i",p:0,i:Di[r],x:wi(a),z:wi(l),a:0});for(let r of i.items)r.n=-900,(r.k==="coral"||r.k==="reed")&&(r.full=.95);n.forEach(([r,a],l)=>{l>4&&l<20&&l%2===0&&i.peb.push({id:i.no++,x:r,z:a,hp:1,n:-900,p:0})});for(let r of i.blocks)r.firm=1;i.held=!0,i.slow();for(let r of i.p)r.on&&(r.shells=9);i.events.length=0}function W0(){if(At)return Cy();let i=lt;ma(),ga(),gt.end=.001,Ye(""),Te.len.hidden=!0,document.body.classList.add("over"),i.won?(pt.win(),ee("\uC131\uC744 \uC9C0\uCF1C \uB0C8\uC5B4\uC694!",2.4,!0),Ie([40,60,40,60,120]),i.level+1>Cs&&i.level<=30&&(Cs=i.level+1,En.set("cs-best",Cs)),Vn=Math.min(Cs,i.level+1)):(pt.lose(),pt.fall(1),gt.shake=1.4,ee("\uD30C\uB3C4\uAC00 \uC131\uC744 \uC0BC\uCF30\uC5B4\uC694",2.6,!0),Ie([140,60,200]),Vn=i.level),setTimeout(()=>{lt!==i||ve!=="play"||(ht("#end").hidden=!1,gf())},3200)}function gf(){if(At)return Ly();let i=lt,t=Tn(),e=i.order,n=i.people>1,s=c=>`\uBCBD ${(c.built*13).toFixed(1)} m`;ht("#et").textContent=i.won?"\uC131\uC744 \uC9C0\uCF1C \uB0C8\uC5B4\uC694!":`${i.wave+1}\uBC88\uC9F8 \uD30C\uB3C4\uC5D0 \uBB34\uB108\uC84C\uC5B4\uC694`,ht("#stars").hidden=!i.won,[...ht("#stars").children].forEach((c,h)=>c.classList.toggle("on",h<i.stars)),ht("#es").textContent=i.won?`${i.level}\uB2E8\uACC4 \xB7 \uC131 ${Math.round(i.hp*100)}% \uB0A8\uC74C`:`${i.level}\uB2E8\uACC4 \xB7 \uC655\uD30C\uB3C4\uAE4C\uC9C0 ${10-i.wave-1||"\uD55C \uAC78\uC74C"}${10-i.wave-1?"\uBC88 \uB0A8\uC558\uC5B4\uC694":" \uB0A8\uC558\uC5B4\uC694"}`,ht("#list").hidden=!n,ht("#facts").hidden=n,ht("#facts").innerHTML=[["\uC313\uC740 \uBCBD",`${(t.built*13).toFixed(1)} m`],["\uBAA8\uC740 \uC870\uAC1C",`${t.found}\uAC1C`],["\uBB3C\uB9AC\uCE5C \uAC8C",`${t.crabs}\uB9C8\uB9AC`]].map(([c,h])=>`<li><b>${h}</b>${c}</li>`).join(""),n&&ht("#list").replaceChildren(...e.map((c,h)=>{let f=document.createElement("li");Js(c.id)&&(f.className="me");let u=document.createElement("b"),p=document.createElement("i"),g=document.createElement("span"),x=document.createElement("small"),d=document.createElement("u");return u.textContent=h+1,p.style.background=vr[c.id],g.textContent=Oi[c.id]+(Js(c.id)&&me.on?" (\uB098)":""),x.textContent=s(c),d.textContent=Math.round(c.score)+"\uC810",f.append(u,p,g,x,d),f}));let[r,a,l]=me.on?me.words(i.won):["\uAC8C\uC784 \uACE0\uB974\uAE30",i.won?"\uB2E4\uC74C \uB2E8\uACC4":"\uB2E4\uC2DC \uD558\uAE30",!0],o=ht("#again");ye(ht("#home"),r),ye(o,a),o.disabled=!l}function q0(i){return At?.stop(),Oi=i.names,Vn=i.level,qe=-1,At=r0({sea:Mn.sea,...i,on:(t,e)=>Ry[t]?.(e)}),At.time=i.time,pf({}),Pe.open(At),Pe.size(),sf=X0=0,bo=!1,At}function xf(){pt.start();let i=performance.now()+3600;q0({id:0,seed:ki?window.SEED??5:zt()*1e9|0,level:Vn,me:0,names:Kc.slice(0,ki?window.FOES??4:4),humans:1,net:null,time:t=>((t??performance.now())-i)/1e3})}var ni=i=>At.F[i]?.name??"",Ty={back:i=>i.a.n>1?`\uC5F0\uC18D \uBC29\uC5B4 ${i.c}\uBC88!
\uD30C\uB3C4 ${i.a.n}\uAC1C\uAC00 ${ni(i.a.t)}\uC5D0\uAC8C \uD295\uACA8 \uAC00\uC694`:i.c>1?`\uC5F0\uC18D \uBC29\uC5B4 ${i.c}\uBC88!
\uB354 \uC13C \uD30C\uB3C4\uAC00 ${ni(i.a.t)}\uC5D0\uAC8C \uAC00\uC694`:`\uC644\uBCBD\uD558\uAC8C \uB9C9\uC558\uC5B4\uC694!
\uD30C\uB3C4\uAC00 ${ni(i.a.t)}\uC5D0\uAC8C \uD295\uACA8 \uAC00\uC694`,gang:i=>`\uAC8C \uB2E4\uC12F \uB9C8\uB9AC\uB97C \uC7A1\uC558\uC5B4\uC694!
\uAC8C \uB5BC\uB97C ${ni(i.a.t)}\uC5D0\uAC8C \uB358\uC838\uC694`,king:i=>`\uB300\uC655\uAC8C\uB97C \uBB3C\uB9AC\uCCE4\uC5B4\uC694!
\uC774\uC81C ${ni(i.a.t)}\uC5D0\uAC8C \uAC00\uC694`,spit:i=>`\uACE0\uB798\uAC00 \uC0BC\uD0A8 \uD30C\uB3C4\uB97C
${ni(i.a.t)}\uC5D0\uAC8C \uBFDC\uC5B4\uC694`,rage:i=>`\uC131\uC774 \uBB34\uB108\uC9C0\uACE0 \uC788\uC5B4\uC694!
\uBCF5\uC218\uC758 \uD30C\uB3C4\uAC00 ${ni(i.a.t)}\uC5D0\uAC8C \uAC00\uC694`,sent:i=>`${ni(i.a.t)}\uC5D0\uAC8C
${Qn[i.a.w].n}!`,mirror:i=>`\uAC70\uC6B8\uC774 \uD295\uACA8 \uB0C8\uC5B4\uC694!
${Qn[i.a.w].n}, ${ni(i.a.t)}\uC5D0\uAC8C \uB418\uB3CC\uC544\uAC00\uC694`},bo=!1,sf=0,X0=0;function Ay(i){if(!(ve!=="play"||!At))for(let t of i)t.a.t<0||t.a.t===lt.me||(t.k==="sent"&&(bo=!0),Pe.tell(Ty[t.k](t),t.k==="sent"?1.1:1.8),t.k==="back"&&t.c>2&&Ie([15,30,15,30,50]))}var Ry={fly(i){Pe.fly(i);let t=i.f===lt.me,e=i.t===lt.me;t&&i.w!=="loot"&&pt.send(i.w),e&&i.w==="loot"?setTimeout(()=>{pt.shell(3),ee(`\uAC08\uB9E4\uAE30\uAC00 \uD6D4\uCCD0 \uC654\uC5B4\uC694!
\uC870\uAC1C +${i.v}`,1.5,!0)},700):e&&i.w==="gift"&&setTimeout(()=>{pt.shell(3),ee(`${As(ni(i.f),"\uC774","\uAC00")} \uC751\uC6D0 \uC870\uAC1C\uB97C \uC92C\uC5B4\uC694
\uC870\uAC1C +${i.v}`,1.6,!0)},700)},warn(i){let t=i.m.w;ve!=="play"||lt.done||(Pe.warn(i),pt.warn(po.has(t)?0:t==="rain"?1:t==="ink"?2:3),Ie(t==="ink"?[40,30,40]:[30,40,30]),t==="ink"?Pe.tell(`${ni(i.m.f)}\uC758 \uBA39\uBB3C \uACF5\uACA9!
\uBB38\uC9C0\uB974\uBA74 \uC9C0\uC6CC\uC838\uC694`,1.6):t==="rain"?Pe.tell(`${As(ni(i.m.f),"\uC774","\uAC00")} \uBE44\uB97C \uB0B4\uB824\uC694
\uBCBD\uC774 \uBB3C\uB7EC\uC838\uC694`,1.6):t==="thief"?Pe.tell(`${ni(i.m.f)}\uC758 \uB3C4\uB451 \uAC08\uB9E4\uAE30!
\uB20C\uB7EC\uC11C \uCAD3\uC73C\uC138\uC694`,1.7):i.m.back?Pe.tell(`${As(Qn[t].n,"\uC774","\uAC00")} \uAC70\uC6B8\uC5D0 \uD295\uACA8
\uB418\uB3CC\uC544\uC640\uC694!`,1.6):performance.now()>sf&&(sf=performance.now()+6e3,Pe.tell(`${As(ni(i.m.f),"\uC774","\uAC00")} ${As(Qn[t].n,"\uC744","\uB97C")} \uBCF4\uB0C8\uC5B4\uC694!`,1.4)))},eta(i){Pe.eta(i)},emoji(i){ve==="play"&&(Pe.emoji(i),pt.pop())},out(i){i.id===lt.me||ve!=="play"||(Pe.lost(i),pt.fall(.5),At.over||Pe.tell(i.left?`${As(i.name,"\uC774","\uAC00")} \uB098\uAC14\uC5B4\uC694
${At.alive}\uBA85 \uB0A8\uC558\uC5B4\uC694`:`${i.name}\uC758 \uC131\uC774 \uBB34\uB108\uC84C\uC5B4\uC694!
${At.alive}\uBA85 \uB0A8\uC558\uC5B4\uC694`,1.9),qe===i.id&&setTimeout(()=>{At&&qe===i.id&&!At.over&&$0()},3200))},end(i){if(ve!=="play")return;let t=At,e=i.id===lt.me,n=()=>{At!==t||ve!=="play"||(ma(),Pe.calm(),Ye(""),Te.len.hidden=!0,document.body.classList.remove("elf"),ht("#fairy").hidden=!0,document.body.classList.add("over"),qe=e?-1:i.id,Qc()||(qe=-1),Mn.fresh(Qs()),ga(),gt.end=.001,t.cut?pt.lose():e?(pt.win(),ee("\uC6B0\uC2B9\uD588\uC5B4\uC694!",2.6,!0),Ie([40,60,40,60,120])):(pt.lose(),ee(`${As(i.name,"\uC774","\uAC00")} \uC774\uACBC\uC5B4\uC694!`,2.6,!0)),setTimeout(()=>{At!==t||ve!=="play"||(ht("#end").hidden=!1,gf())},3e3))};e||t.F.length>2&&lt.t>lt.fell+3?n():setTimeout(n,1900)}};function Cy(){let i=At;ma(),Pe.calm(),ga(),gt.end=.001,Ye(""),Te.len.hidden=!0,document.body.classList.add("over"),pt.lose(),pt.fall(1),gt.shake=1.4,Ie([140,60,200]),ee("\uB0B4 \uC131\uC774 \uBB34\uB108\uC84C\uC5B4\uC694",2.4,!0),i.F.length>2&&setTimeout(()=>{At!==i||ve!=="play"||i.over||(gt.end=0,document.body.classList.remove("over"),document.body.classList.add("elf"),ht("#fairy").hidden=!1,$0(),Pe.tell(`\uD30C\uB3C4 \uC694\uC815\uC774 \uB410\uC5B4\uC694
\uCE5C\uAD6C\uB4E4 \uC131\uC744 \uAD6C\uACBD\uD558\uC138\uC694`,2.2))},3600)}var $0=()=>{let i=-1,t=-1;for(let e of At.F)e.alive&&e.hp>t&&e.ghost?.heard>=0&&(t=e.hp,i=e.id);i>=0&&(qe=i,Mn.fresh(Qs()),ga())};function Py(i){if(ht("#fairy").hidden)return;let e=At.F[qe],n=At.fairy,s=n>=1&&e?.alive;ht("#fb").firstChild.style.transform=`scaleX(${n.toFixed(3)})`,ye(ht("#fyt"),e?`${e.name}\uC758 \uC131`:"\uD30C\uB3C4 \uC694\uC815"),ye(ht("#fys"),n<1?"\uC694\uC815\uC758 \uD798\uC744 \uBAA8\uC73C\uB294 \uC911\uC774\uC5D0\uC694":"\uBC29\uD574\uD560\uAE4C\uC694, \uB3C4\uC640\uC904\uAE4C\uC694?"),ht("#fw").disabled=ht("#fg").disabled=!s}ht("#fw").onclick=()=>{At?.magic("fairy",qe)&&(pt.send("fairy"),Ie(18))};ht("#fg").onclick=()=>{At?.magic("gift",qe)&&(pt.shell(2),Ie(18))};function Iy(i){let t=lt,e=Tn(),n=t.t;if(yn+=i,si===0&&(e.built>.05||e.jobs.length||n>20)&&(si=1),t.thief&&t.thief.st<2)return Ye("\uAC08\uB9E4\uAE30\uB97C \uB20C\uB7EC\uC11C \uCAD3\uC73C\uC138\uC694!");if(t.crabs.some(s=>s.st===2)&&e.crabs<3)return Ye("\uAC8C\uB97C \uD1A1\uD1A1 \uB20C\uB7EC \uCAD3\uC544\uB0B4\uC138\uC694!");if(En.get("cs-vs"))return Ye("");n<14?Ye(e.built>.05||e.jobs.length?"":"\uC810\uC120\uC744 \uB530\uB77C \uADF8\uC5B4\uC11C \uBCBD\uC744 \uC313\uC73C\uC138\uC694"):n<21?Ye("\uD30C\uB3C4\uB97C \uC644\uBCBD\uD558\uAC8C \uB9C9\uC73C\uBA74 \uC0C1\uB300\uC5D0\uAC8C \uD295\uACA8 \uAC00\uC694"):n>33&&!bo&&n<95?Ye(Q.tab===5?Q.item<0?"\uBCF4\uB0BC \uACF5\uACA9\uC744 \uACE0\uB974\uC138\uC694":"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uBCF4\uB0B4\uC694":e.shells>6?"\u2018\uACF5\uACA9\u2019\uC744 \uB20C\uB7EC \uC0C1\uB300\uB97C \uACF5\uACA9\uD574 \uBCF4\uC138\uC694":""):n>40&&bo&&!En.get("cs-aim")&&(X0+=i)<9?Ye("\uC0C1\uB300 \uC131\uC744 \uB204\uB974\uBA74 \uADF8 \uC0AC\uB78C\uB9CC \uB178\uB824\uC694"):(Ye(""),n>60&&bo&&En.set("cs-vs",1))}function Ly(){let i=At,t=[...i.F].sort((o,c)=>(o.place||99)-(c.place||99)),e=i.F[i.me],n=o=>o>=60?`${Math.floor(o/60)}\uBD84 ${o%60|0}\uCD08`:`${o|0}\uCD08`;ht("#et").textContent=i.cut?"\uC5EC\uAE30\uC11C \uB05D\uB0AC\uC5B4\uC694":e.place===1?"\uC6B0\uC2B9\uD588\uC5B4\uC694!":`${e.place}\uB4F1\uC774\uC5D0\uC694`,ht("#stars").hidden=!0,ht("#es").textContent=i.cut?"\uBC29\uC7A5\uACFC \uC5F0\uACB0\uC774 \uB04A\uACBC\uC5B4\uC694. \uC9C0\uAE08\uAE4C\uC9C0\uC758 \uC21C\uC704\uC608\uC694.":`\uB0B4 \uACF5\uACA9 ${e.sent}\uBC88 \xB7 \uBC1B\uC740 \uACF5\uACA9 ${e.got}\uBC88 \xB7 \uAC00\uC7A5 \uAE34 \uC5F0\uC18D \uBC29\uC5B4 ${i.seat.best}\uBC88`,ht("#facts").hidden=!0,ht("#list").hidden=!1,ht("#list").replaceChildren(...t.map(o=>{let c=document.createElement("li");o.id===i.me&&(c.className="me");let h=document.createElement("b"),f=document.createElement("i"),u=document.createElement("span"),p=document.createElement("small"),g=document.createElement("u");return h.textContent=o.place===1?"\u{1F451}":o.place||"-",f.style.background=vr[o.id],u.textContent=o.name+(o.id===i.me&&me.on?" (\uB098)":""),p.textContent=`\uACF5\uACA9 ${o.sent}\uBC88`,g.textContent=o.left?"\uB098\uAC10":o.place===1||o.alive?`\uC131 ${Math.round(o.hp*100)}%`:n(o.secs),c.append(h,f,u,p,g),c}));let[s,r,a]=me.on?me.words(!1):["\uAC8C\uC784 \uACE0\uB974\uAE30","\uD55C \uD310 \uB354",!0],l=ht("#again");ye(ht("#home"),s),ye(l,r),l.disabled=!a}ht("#faces").innerHTML=Nc.map((i,t)=>`<button aria-label="\uD45C\uC815 ${t+1}">${i}</button>`).join("");var b0=0;[...ht("#faces").children].forEach((i,t)=>{i.onclick=()=>{let e=performance.now();e<b0||(b0=e+900,ht("#faces").hidden=!0,At?At.emoji(t):me.emoji(t))}});ht("#smile").onclick=()=>{pt.start(),pt.tap(),ht("#faces").hidden=!ht("#faces").hidden};var vf=()=>{Vn=He(Vn,1,Cs),ht("#lvt").textContent=`${Vn}\uB2E8\uACC4`,ht("#lvd").disabled=Vn<=1,ht("#lvu").disabled=Vn>=Cs,ht("#lvl").hidden=Cs<2};ht("#lvd").onclick=()=>{Vn--,vf(),pt.start(),pt.tap()};ht("#lvu").onclick=()=>{Vn++,vf(),pt.start(),pt.tap()};ht("#go").onclick=mf;ht("#again").onclick=()=>me.on?me.again():At?xf():mf();ht("#vs").onclick=xf;ht("#back").onclick=()=>me.on?me.back():xa();ht("#home").onclick=()=>me.on?me.home():xa();ht("#eye").onclick=()=>{pt.start(),pt.tap(),uf(gt.mode+1)};ht("#snd").onclick=()=>{pt.start();let i=pt.toggle();ht("#snd").classList.toggle("mute",!i),ht("#snd").setAttribute("aria-label",i?"\uC18C\uB9AC \uB044\uAE30":"\uC18C\uB9AC \uCF1C\uAE30")};ht("#photo").onclick=async()=>{da(0);let i=await new Promise(n=>Ks.toBlob(n,"image/jpeg",.93));if(!i)return;let t=new File([i],"\uB0B4 \uBAA8\uB798\uC131.jpg",{type:"image/jpeg"});try{if(navigator.canShare?.({files:[t]})){await navigator.share({files:[t],title:"\uBAA8\uB798\uC131 \uC9C0\uD0A4\uAE30"});return}}catch(n){if(n.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="\uB0B4 \uBAA8\uB798\uC131.jpg",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),9e3)};var me=jp({game:()=>lt,say:(i,t=2)=>ee(i,t,!0),color:i=>vr[i],level:()=>Vn,exit:xa,run:()=>{th(0,performance.now())},enter(i){At?.stop(),At=null,Pe.close(),Oi=me.names,Vn=i.level,pf(i)},duel:i=>q0(i),emoji:i=>Pe.emoji(i)}),rf=0,xo=0,Oc=0,S0=0,w0=6;document.addEventListener("visibilitychange",()=>{document.hidden&&(pt.quiet(),ma())});setInterval(()=>{document.hidden&&(me.on||At)&&(th(0,performance.now()),lt.events=lt.events.filter(i=>i.k==="over"||i.k==="part"),H0(),At?At.pump():me.pump())},250);var So=(i,t)=>{if(Ju+=i,th(i,t),H0(),At&&(At.pump(),Rr=Pe.frame(i),gt.end>0&&(Rr=[]),Py(i)),ve==="play")if(Sy(i),gt.end)pt.work(0,!1,i),!ht("#end").hidden&&me.on&&(S0-=i)<0&&(S0=.6,gf());else{My(i);let e=Tn();pt.work(e.t,e.act,i),(w0-=i)<0&&(w0=14+18*zt(),pt.gull(.4+.4*zt(),zt()*1.6-.8))}else(lt.done&&lt.t>(lt.won?lt.end+6:lt.fell+5)||ve==="lobby"&&lt.t>190)&&xa()};function _f(i){requestAnimationFrame(_f);let t=(i-rf)/1e3;if(rf=i,t>.5||t<=0){(me.on||At)&&So(.016,i);return}let e=Math.min(t,.05);if(So(e,i),da(e),At||me.pump(),xo=t>.0225?xo+1:Math.max(0,xo-.6),Oc=t<.0125?Oc+1:0,xo>40&&ii>.7){ii=Math.max(.7,ii*.86),xo=0;let n=ii<.95?2:ii<yo*.8?3:4;n<Zu&&Rs.setFine(Zu=n),ua()}else Oc>900&&ii<yo&&(ii=Math.min(yo,ii*1.12),Oc=0,ua())}function Dy(){let i=[];for(let t of[Mn.scene,Rs.quick,Rs.tops])t?.traverse(e=>{let n=e.geometry;if(!n)return;let s=e.visible,r=e.frustumCulled,a=n.isInstancedBufferGeometry?n.instanceCount:-1;i.push(()=>{e.visible=s,e.frustumCulled=r,a>=0&&(n.instanceCount=a)}),e.visible=!0,e.frustumCulled=!1,a===0&&(n.instanceCount=1)});Rs.old=!0,Rs.update(),Yu.draw(Mn.scene,Qe,{sun:ls(),focus:[1,9,1,1]}),i.forEach(t=>t()),Rs.old=!0,Yu.first=!0}var Pe=a0({S:Mn,css:vr,icon:Eo,say:ee,sound:pt,buzz:Ie,castle:()=>[In/2+In*(In<Gn?0:-.1),Gn*.46],face:i=>{if(At||gt.end){let e=ht("#smile").getBoundingClientRect();return[e.left+76,e.top+21]}let t=To[i];return Zs(t.x,Ui(t.x,t.z)+1.15,t.z)},day:()=>Zc,page:()=>({W:In,H:Gn}),hide:[Wc.mesh],watch:i=>{qe!==i&&(qe=i===lt.me?-1:i,Mn.fresh(Qs()),ga())},watched:()=>qe});xa();ua();addEventListener("resize",()=>{ua(),Pe.size()});!ki&&Gc.extensions.has("KHR_parallel_shader_compile")&&await Promise.race([Promise.all([Mn.scene,Rs.quick,Rs.tops].map(i=>Gc.compileAsync(i,Qe))),new Promise(i=>setTimeout(i,12e3))]).catch(()=>{});da(0);Dy();da(0);ht("#load").classList.add("off");var Fy=(i=.7)=>{let t=Tn();if(ve!=="play"||!t?.on||gt.end)return;let e=ca(lt,t,i,Jc)??(At?o0(lt,At.seat,i,Jc):null);e&&Si(e)};ny&&(window.T={auto:Fy,alone:xf,arena:Pe,get duel(){return At},get watch(){return qe},set watch(i){qe=i},get cards(){return Rr},get day(){return Zc},S:Mn,U:wt,MP:me,Game:ts,SHOP:we,KIND_OF:Di,hand:Q,view:gt,look:uf,sound:pt,tab:fa,tool:ju,take:L0,order:Si,HUES:di,say:ee,tip:Ye,get game(){return lt},get page(){return ve},get names(){return Oi},get fine(){return Zu},get pr(){return ii},set pr(i){ii=i,ua()},get level(){return Vn},set level(i){Vn=i,Cs=Math.max(Cs,i)},get lesson(){return si},set lesson(i){si=i,yn=0},start:mf,lobby:xa,step:th,flow:So,draw:da,finish:W0,buy(i,t=0,e=0,n=0){Tn().shells=60,Si({k:"i",p:lt.me,i:Di[i],x:wi(t),z:wi(e),a:n})},line(i,t){Si(t.map(([e,n],s)=>({k:"l",p:lt.me,t:i,f:s===0?0:s===t.length-1?2:1,x:wi(e),z:wi(n)})))},spot:Zs,run(i,t=1/60,e=0){for(let n=0;n<i;n+=t){if(e&&ve==="play"){for(let s of lt.p)if(s.on&&(!me.on||Js(s.id))){let r=ca(lt,s,e,Jc);r&&Si(r)}}So(t,performance.now()),ff(t),O0(t),fe.sea(lt,t),fe.update(lt,t)}},shot(i=1/60){So(i,performance.now()),da(i)},frame:_f});ki||requestAnimationFrame(i=>{rf=i,requestAnimationFrame(_f)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
