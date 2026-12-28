var yd=0,Yh=1,Md=2;var Za=1,bd=2,aa=3,Ji=0,Zn=1,cn=2,_i=0,oa=1,Zh=2,Jh=3,Kh=4,hn=5;var gr=100,wd=101,Sd=102,Ed=103,Hl=104,Jn=200,Fe=201,Td=202,Ad=203,Ja=204,ni=205,Rd=206,Cd=207,Pd=208,Id=209,Ld=210,Dd=211,Fd=212,Nd=213,Ud=214,dl=0,pl=1,ml=2,Jr=3,gl=4,xl=5,Kr=6,vl=7,Qh=0,zd=1,kd=2,yi=0,jh=1,tu=2,eu=3,nu=4,iu=5,su=6,ru=7;var au=300,Ms=301,Vs=302,Ka=303,Qa=304,qi=1e3,ti=1001,_l=1002,$e=1003,Vl=1004;var ou=1005;var Ce=1006,Od=1007;var Kn=1008;var ci=1009,lu=1010,cu=1011,la=1012,Gl=1013,hi=1014,Mi=1015,Pn=1016,Wl=1017,ql=1018,xr=1020,hu=35902,uu=35899,fu=1021,du=1022,tn=1023,Xi=1026,Ki=1027,pu=1028,Xl=1029,Qn=1030,$l=1031;var Yl=1033,ja=33776,to=33777,eo=33778,no=33779,Zl=35840,Jl=35841,Kl=35842,Ql=35843,jl=36196,tc=37492,ec=37496,nc=37488,ic=37489,io=37490,sc=37491,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,hc=37813,uc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,xc=37820,vc=37821,_c=36492,yc=36494,Mc=36495,bc=36283,wc=36284,so=36285,Sc=36286;var La=2300,yl=2301,ul=2302,Hh=2303,Vh=2400,Gh=2401,Wh=2402;var Bd=3200;var mu=0,Hd=1,bs="",$n="srgb",fr="srgb-linear",Da="linear",Ae="srgb";var fl=7680;var Vd=519,Gd=512,Wd=513,qd=514,gu=515,Xd=516,$d=517,xu=518,vu=519,Yd=35044,bi=35048;var ro="300 es",vi=2e3,Fa=2001;function Am(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Rm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rm.Float16Array=Float16Array);function Cm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zd(){let n=Na("canvas");return n.style.display="block",n}var Yf={},Qr=null;function _u(...n){let t="THREE."+n.shift();Qr?Qr("log",t,...n):console.log(t,...n)}function Jd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=Jd(n);let t="THREE."+n.shift();if(Qr)Qr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=Jd(n);let t="THREE."+n.shift();if(Qr)Qr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Wi(...n){let t=n.join(" ");t in Yf||(Yf[t]=!0,Yt(...n))}function Kd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Qd={[dl]:dl,[ml]:Kr,[gl]:gl,[Jr]:xl,[pl]:pl,[Kr]:ml,[vl]:vl,[xl]:Jr},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vh=Math.PI/180,Ml=180/Math.PI;function ao(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function Pm(n,t){return(n%t+t)%t}function _h(n,t,e){return(1-e)*n+e*t}function Ec(n){return Math.pow(2,Math.floor(Math.log2(n)))}function yu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Im(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Lm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let o=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(f!==x||o!==u||c!==m||h!==g){let d=o*u+c*m+h*g+f*x;d<0&&(u=-u,m=-m,g=-g,x=-x,d=-d);let p=1-l;if(d<.9995){let _=Math.acos(d),w=Math.sin(_);p=Math.sin(p*_)/w,l=Math.sin(l*_)/w,o=o*p+u*l,c=c*p+m*l,h=h*p+g*l,f=f*p+x*l}else{o=o*p+u*l,c=c*p+m*l,h=h*p+g*l,f=f*p+x*l;let _=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=_,c*=_,h*=_,f*=_}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],m=r[a+2],g=r[a+3];return t[e]=l*g+h*f+o*m-c*u,t[e+1]=o*g+h*u+c*f-l*m,t[e+2]=c*g+h*m+l*u-o*f,t[e+3]=h*g-l*f-o*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(s/2),f=l(r/2),u=o(i/2),m=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f+u*m*g;break;case"YZX":this._x=u*h*f+c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f-u*m*g;break;case"XZY":this._x=u*h*f-c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f+u*m*g;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],f=e[10],u=i+l+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-o)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>l&&i>f){let m=2*Math.sqrt(1+i-l-f);this._w=(h-o)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(l>f){let m=2*Math.sqrt(1+l-i-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(o+h)/m}else{let m=2*Math.sqrt(1+f-i-l);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(o+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=i*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-i*c,this._z=r*h+a*c+i*o-s*l,this._w=a*h-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*i),h=2*(l*e-r*s),f=2*(r*i-a*e);return this.x=e+o*c+a*f-l*h,this.y=i+o*h+l*c-r*f,this.z=s+o*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new j,Zf=new Yn,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c)}set(t,e,i,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],f=i[7],u=i[2],m=i[5],g=i[8],x=s[0],d=s[3],p=s[6],_=s[1],w=s[4],M=s[7],E=s[2],S=s[5],v=s[8];return r[0]=a*x+l*_+o*E,r[3]=a*d+l*w+o*S,r[6]=a*p+l*M+o*v,r[1]=c*x+h*_+f*E,r[4]=c*d+h*w+f*S,r[7]=c*p+h*M+f*v,r[2]=u*x+m*_+g*E,r[5]=u*d+m*w+g*S,r[8]=u*p+m*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-i*r*h+i*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=h*a-l*c,u=l*o-h*r,m=c*r-a*o,g=e*f+i*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(l*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*o)*x,t[5]=(s*r-l*e)*x,t[6]=m*x,t[7]=(i*o-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(t,e)),this}rotate(t){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-t)),this}translate(t,e){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mh=new jt,Jf=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dm(){let n={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fr]:{primaries:t,whitePoint:i,transfer:Da,toXYZ:Jf,fromXYZ:Kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:Jf,fromXYZ:Kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),n}var ge=Dm();function _s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ur,bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ur===void 0&&(Ur=Na("canvas")),Ur.width=t.width,Ur.height=t.height;let s=Ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ur}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Na("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_s(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_s(e[i]/255)*255):e[i]=_s(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fm=0,jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=ao(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(bh(s[a].image)):r.push(bh(s[a]))}else r=bh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function bh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Nm=0,wh=new j,Cn=class n extends $i{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ti,s=ti,r=Ce,a=Kn,l=tn,o=ci,c=n.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=ao(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qi:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qi:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=au;Cn.DEFAULT_ANISOTROPY=1;var ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,o=t.elements,c=o[0],h=o[4],f=o[8],u=o[1],m=o[5],g=o[9],x=o[2],d=o[6],p=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(m+1)/2,E=(p+1)/2,S=(h+u)/4,v=(f+x)/4,b=(g+d)/4;return w>M&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=S/i,r=v/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=v/r,s=b/r),this.set(i,s,r,e),this}let _=Math.sqrt((d-g)*(d-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends $i{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends wl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ua=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Me=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,l,o,c,h,f,u,m,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c,h,f,u,m,g,x,d)}set(t,e,i,s,r,a,l,o,c,h,f,u,m,g,x,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=o,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=g,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),a=1/zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,g=l*h,x=l*f;e[0]=o*h,e[4]=-o*f,e[8]=c,e[1]=m+g*c,e[5]=u-x*c,e[9]=-l*o,e[2]=x-u*c,e[6]=g+m*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,m=o*f,g=c*h,x=c*f;e[0]=u+x*l,e[4]=g*l-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=m*l-g,e[6]=x+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,m=o*f,g=c*h,x=c*f;e[0]=u-x*l,e[4]=-a*f,e[8]=g+m*l,e[1]=m+g*l,e[5]=a*h,e[9]=x-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,m=a*f,g=l*h,x=l*f;e[0]=o*h,e[4]=g*c-m,e[8]=u*c+x,e[1]=o*f,e[5]=x*c+u,e[9]=m*c-g,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,m=a*c,g=l*o,x=l*c;e[0]=o*h,e[4]=x-u*f,e[8]=g*f+m,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=m*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*o,m=a*c,g=l*o,x=l*c;e[0]=o*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=l*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Um,t,zm)}lookAt(t,e,i){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Fs.crossVectors(i,ri),Fs.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Fs.crossVectors(i,ri)),Fs.normalize(),Bo.crossVectors(ri,Fs),s[0]=Fs.x,s[4]=Bo.x,s[8]=ri.x,s[1]=Fs.y,s[5]=Bo.y,s[9]=ri.y,s[2]=Fs.z,s[6]=Bo.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],f=i[5],u=i[9],m=i[13],g=i[2],x=i[6],d=i[10],p=i[14],_=i[3],w=i[7],M=i[11],E=i[15],S=s[0],v=s[4],b=s[8],P=s[12],T=s[1],I=s[5],L=s[9],D=s[13],H=s[2],q=s[6],Y=s[10],J=s[14],ot=s[3],z=s[7],R=s[11],N=s[15];return r[0]=a*S+l*T+o*H+c*ot,r[4]=a*v+l*I+o*q+c*z,r[8]=a*b+l*L+o*Y+c*R,r[12]=a*P+l*D+o*J+c*N,r[1]=h*S+f*T+u*H+m*ot,r[5]=h*v+f*I+u*q+m*z,r[9]=h*b+f*L+u*Y+m*R,r[13]=h*P+f*D+u*J+m*N,r[2]=g*S+x*T+d*H+p*ot,r[6]=g*v+x*I+d*q+p*z,r[10]=g*b+x*L+d*Y+p*R,r[14]=g*P+x*D+d*J+p*N,r[3]=_*S+w*T+M*H+E*ot,r[7]=_*v+w*I+M*q+E*z,r[11]=_*b+w*L+M*Y+E*R,r[15]=_*P+w*D+M*J+E*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],g=t[3],x=t[7],d=t[11],p=t[15],_=o*m-c*u,w=l*m-c*f,M=l*u-o*f,E=a*m-c*h,S=a*u-o*h,v=a*f-l*h;return e*(x*_-d*w+p*M)-i*(g*_-d*E+p*S)+s*(g*w-x*E+p*v)-r*(g*M-x*S+d*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-i*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],g=t[12],x=t[13],d=t[14],p=t[15],_=e*l-i*a,w=e*o-s*a,M=e*c-r*a,E=i*o-s*l,S=i*c-r*l,v=s*c-r*o,b=h*x-f*g,P=h*d-u*g,T=h*p-m*g,I=f*d-u*x,L=f*p-m*x,D=u*p-m*d,H=_*D-w*L+M*I+E*T-S*P+v*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/H;return t[0]=(l*D-o*L+c*I)*q,t[1]=(s*L-i*D-r*I)*q,t[2]=(x*v-d*S+p*E)*q,t[3]=(u*S-f*v-m*E)*q,t[4]=(o*T-a*D-c*P)*q,t[5]=(e*D-s*T+r*P)*q,t[6]=(d*M-g*v-p*w)*q,t[7]=(h*v-u*M+m*w)*q,t[8]=(a*L-l*T+c*b)*q,t[9]=(i*T-e*L-r*b)*q,t[10]=(g*S-x*M+p*_)*q,t[11]=(f*M-h*S-m*_)*q,t[12]=(l*P-a*I-o*b)*q,t[13]=(e*I-i*P+s*b)*q,t[14]=(x*w-g*E-d*_)*q,t[15]=(h*E-f*w+u*_)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+i,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,f=l+l,u=r*c,m=r*h,g=r*f,x=a*h,d=a*f,p=l*f,_=o*c,w=o*h,M=o*f,E=i.x,S=i.y,v=i.z;return s[0]=(1-(x+p))*E,s[1]=(m+M)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(m-M)*S,s[5]=(1-(u+p))*S,s[6]=(d+_)*S,s[7]=0,s[8]=(g+w)*v,s[9]=(d-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=zr.set(s[0],s[1],s[2]).length(),l=zr.set(s[4],s[5],s[6]).length(),o=zr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pi.copy(this);let c=1/a,h=1/l,f=1/o;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=f,Pi.elements[9]*=f,Pi.elements[10]*=f,e.setFromRotationMatrix(Pi),i.x=a,i.y=l,i.z=o,this}makePerspective(t,e,i,s,r,a,l=vi,o=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),m=(i+s)/(i-s),g,x;if(o)g=r/(a-r),x=a*r/(a-r);else if(l===vi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Fa)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=vi,o=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),m=-(i+s)/(i-s),g,x;if(o)g=1/(a-r),x=a/(a-r);else if(l===vi)g=-2/(a-r),x=-(a+r)/(a-r);else if(l===Fa)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zr=new j,Pi=new Me,Um=new j(0,0,0),zm=new j(1,1,1),Fs=new j,Bo=new j,ri=new j,Qf=new Me,jf=new Yn,Yi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jf.setFromEuler(this),this.setFromQuaternion(jf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},km=0,td=new j,kr=new Yn,ds=new Me,Ho=new j,Ra=new j,Om=new j,Bm=new Yn,ed=new j(1,0,0),nd=new j(0,1,0),id=new j(0,0,1),sd={type:"added"},Hm={type:"removed"},Or={type:"childadded",child:null},Sh={type:"childremoved",child:null},Eh=!0,Th=!0,Zi=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new j,e=new Yi,i=new Yn,s=new j(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new jt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Eh,this.matrixWorldAutoUpdate=Th,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ho.copy(t):Ho.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Ra,Ho,this.up):ds.lookAt(Ho,Ra,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(ds),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),Or.child=t,this.dispatchEvent(Or),Or.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hm),Sh.child=t,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),Or.child=t,this.dispatchEvent(Or),Or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,Om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,Bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),g=a(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th=t}};Zi.DEFAULT_UP=new j(0,1,0);var ur=class extends Zi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vm={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ur,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ur,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ur,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,i),p=this._getHandJoint(c,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ur;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Ah(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var xe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=Pm(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ah(a,r,t+1/3),this.g=Ah(a,r,t),this.b=Ah(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=$n){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$n){let i=jd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$n){return ge.workingToColorSpace(kn.copy(this),t),Math.round(de(kn.r*255,0,255))*65536+Math.round(de(kn.g*255,0,255))*256+Math.round(de(kn.b*255,0,255))}getHexString(t=$n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(kn.copy(this),e);let i=kn.r,s=kn.g,r=kn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case i:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-i)/f+2;break;case r:o=(i-s)/f+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=$n){ge.workingToColorSpace(kn.copy(this),t);let e=kn.r,i=kn.g,s=kn.b;return t!==$n?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(ar),Ii.s===0&&(Ii.h=ar.h),ar.s===0&&(ar.h=Ii.h);let i=_h(Ii.h,ar.h,e),s=_h(Ii.s,ar.s,e),r=_h(Ii.l,ar.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new xe;xe.NAMES=jd;var ei=class extends Zi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Li=new j,ps=new j,Rh=new j,ms=new j,Br=new j,Hr=new j,rd=new j,Ch=new j,Ph=new j,Ih=new j,Lh=new ie,Dh=new ie,Fh=new ie,za=class n{constructor(t=new j,e=new j,i=new j){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Li.subVectors(s,e),ps.subVectors(i,e),Rh.subVectors(t,e);let a=Li.dot(Li),l=Li.dot(ps),o=Li.dot(Rh),c=ps.dot(ps),h=ps.dot(Rh),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*o-l*h)*u,g=(a*h-l*o)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,i,s,r,a,l,o){return this.getBarycoord(t,e,i,s,ms)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ms.x),o.addScaledVector(a,ms.y),o.addScaledVector(l,ms.z),o)}static getInterpolatedAttribute(t,e,i,s,r,a){return Lh.setScalar(0),Dh.setScalar(0),Fh.setScalar(0),Lh.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,i),Fh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lh,r.x),a.addScaledVector(Dh,r.y),a.addScaledVector(Fh,r.z),a}static isFrontFacing(t,e,i,s){return Li.subVectors(i,e),ps.subVectors(t,e),Li.cross(ps).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Li.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,l;Br.subVectors(s,i),Hr.subVectors(r,i),Ch.subVectors(t,i);let o=Br.dot(Ch),c=Hr.dot(Ch);if(o<=0&&c<=0)return e.copy(i);Ph.subVectors(t,s);let h=Br.dot(Ph),f=Hr.dot(Ph);if(h>=0&&f<=h)return e.copy(s);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(i).addScaledVector(Br,a);Ih.subVectors(t,r);let m=Br.dot(Ih),g=Hr.dot(Ih);if(g>=0&&m<=g)return e.copy(r);let x=m*c-o*g;if(x<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(i).addScaledVector(Hr,l);let d=h*g-m*f;if(d<=0&&f-h>=0&&m-g>=0)return rd.subVectors(r,s),l=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(rd,l);let p=1/(d+x+u);return a=x*p,l=u*p,e.copy(i).addScaledVector(Br,a).addScaledVector(Hr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ks=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Di):Di.fromBufferAttribute(r,a),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vo.copy(i.boundingBox)),Vo.applyMatrix4(t.matrixWorld),this.union(Vo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ca),Go.subVectors(this.max,Ca),Vr.subVectors(t.a,Ca),Gr.subVectors(t.b,Ca),Wr.subVectors(t.c,Ca),!Nh(Gm,Vr,Gr,Wr,Go)))return!1;Ns.subVectors(Gr,Vr),Us.subVectors(Wr,Gr),or.subVectors(Vr,Wr);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-or.z,or.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,or.z,0,-or.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-or.y,or.x,0];return Nh(e,Vr,Gr,Wr,Go)?(Wo.crossVectors(Ns,Us),e=[Wo.x,Wo.y,Wo.z],Nh(e,Vr,Gr,Wr,Go)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new j,new j,new j,new j,new j,new j,new j,new j],Di=new j,Vo=new ks,Vr=new j,Gr=new j,Wr=new j,Ns=new j,Us=new j,or=new j,Ca=new j,Go=new j,Wo=new j,lr=new j,Gm=[1,0,0,0,1,0,0,0,1];function Nh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){lr.fromArray(n,r);let l=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),o=t.dot(lr),c=e.dot(lr),h=i.dot(lr);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var on=new j,qo=new Wt,Wm=0,Oe=class extends $i{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yd,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=t!==void 0?yu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Im(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lm(t,this.array)}};var ka=class extends Oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Oa=class extends Oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Je=class extends Oe{constructor(t,e,i){super(new Float32Array(t),e,i)}},qm=new ks,Pa=new j,Uh=new j,na=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pa.subVectors(t,this.center);let e=Pa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Pa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pa.copy(t.center).add(Uh)),this.expandByPoint(Pa.copy(t.center).sub(Uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xm=0,xi=new Me,zh=new Zi,qr=new j,ai=new ks,Ia=new ks,Vi=new j,Xo=new j,$o=new j,Ke=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Am(t)?Oa:ka)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Xo.addVectors(this.boundingBox.min,ai.min),$o.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Xo),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new na);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ia.setFromBufferAttribute(l),this.morphTargetsRelative?(Xo.addVectors(ai.min,Ia.min),$o.addVectors(ai.max,Ia.max),ai.expandByPoint(Xo),ai.expandByPoint($o)):(ai.expandByPoint(Ia.min),ai.expandByPoint(Ia.max))}ai.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Vi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Vi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Vi.fromBufferAttribute(l,c),o&&(qr.fromBufferAttribute(t,c),Vi.add(qr)),s=Math.max(s,i.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Oe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)l[P]=new j,o[P]=new j;let h=new j,f=new j,u=new j,m=new Wt,g=new Wt,x=new Wt,d=new j,p=new j;function _(P,T,I){c[P]=c[T]=c[I]=1,h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,I),m.fromBufferAttribute(r,P),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,I),f.sub(h),u.sub(h),g.sub(m),x.sub(m);let L=1/(g.x*x.y-x.x*g.y);isFinite(L)&&(d.copy(f).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(L),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(L),l[P].add(d),l[T].add(d),l[I].add(d),o[P].add(p),o[T].add(p),o[I].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,T=w.length;P<T;++P){let I=w[P],L=I.start,D=I.count;for(let H=L,q=Math.min(t.count,L+D);H<q;H+=3)_(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let M=new j,E=new j,S=new j,v=new j;function b(P){S.fromBufferAttribute(s,P),v.copy(S);let T=l[P];M.copy(T),M.sub(S.multiplyScalar(S.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),E.crossVectors(v,T);let L=E.dot(o[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,T=i.count;P<T;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new j,r=new j,a=new j,l=new j,o=new j,c=new j,h=new j,f=new j;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),x=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(i,g),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),l.add(h),o.add(h),c.add(h),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Vi.fromBufferAttribute(t,e),Vi.normalize(),t.setXYZ(e,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),m=0,g=0;for(let x=0,d=o.length;x<d;x++){l.isInterleavedBufferAttribute?m=o[x]*l.data.stride+l.offset:m=o[x]*h;for(let p=0;p<h;p++)u[g++]=c[m++]}return new Oe(u,h,f)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,i);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,i);o.push(m)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let c=i[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kh=new j,$m=new j,Ym=new jt,Fi=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=kh.subVectors(i,e).cross($m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ym.getNormalMatrix(t),s=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zm=0,dr=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ao(),this.name="",this.type="Material",this.blending=oa,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=ni,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Fi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xs=new j,Oh=new j,Yo=new j,Zo=new j,Ba=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Oh.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),Zo.copy(this.origin).sub(Oh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yo),l=Zo.dot(this.direction),o=-Zo.dot(Yo),c=Zo.lengthSq(),h=Math.abs(1-a*a),f,u,m,g;if(h>0)if(f=a*o-l,u=a*l-o,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,m=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),m=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),m=-f*f+u*(u+2*o)+c;else u<=-g?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),m=-f*f+u*(u+2*o)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-o),r),m=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),m=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),m=-f*f+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Oh).addScaledVector(Yo,u),m}intersectSphere(t,e){if(t.radius<0)return null;xs.subVectors(t.center,this.origin);let i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,g=e.x-a.x,x=e.y-a.y,d=e.z-a.z,p=i.x-a.x,_=i.y-a.y,w=i.z-a.z,M=Math.abs(o),E=Math.abs(c),S=Math.abs(h),v,b,P,T,I,L,D,H,q,Y,J,ot;if(M>=E&&M>=S?(P=o,L=f,q=g,ot=p,o>=0?(v=c,b=h,T=u,I=m,D=x,H=d,Y=_,J=w):(v=h,b=c,T=m,I=u,D=d,H=x,Y=w,J=_)):E>=S?(P=c,L=u,q=x,ot=_,c>=0?(v=h,b=o,T=m,I=f,D=d,H=g,Y=w,J=p):(v=o,b=h,T=f,I=m,D=g,H=d,Y=p,J=w)):(P=h,L=m,q=d,ot=w,h>=0?(v=o,b=c,T=f,I=u,D=g,H=x,Y=p,J=_):(v=c,b=o,T=u,I=f,D=x,H=g,Y=_,J=p)),P===0)return null;let z=v/P,R=b/P,N=1/P,G=T-z*L,nt=I-R*L,y=D-z*q,k=H-R*q,U=Y-z*ot,O=J-R*ot,V=U*k-O*y,$=G*O-nt*U,lt=y*nt-k*G;if(s){if(V<0||$<0||lt<0)return null}else if((V<0||$<0||lt<0)&&(V>0||$>0||lt>0))return null;let st=V+$+lt;if(st===0)return null;let xt=N*(V*L+$*q+lt*ot);return(st>0?xt<0:xt>0)?null:this.at(xt/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},El=class extends dr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ad=new Me,cr=new Ba,Jo=new na,od=new j,Ko=new j,Qo=new j,jo=new j,ld=new j,cd=new j,hd=new j,tl=new Wt,el=new Wt,nl=new Wt,Bh=new ie,il=new ie,ud=new j,sl=new j,se=class extends Zi{constructor(t=new Ke,e=new El){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){il.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(Bh.fromBufferAttribute(a[c],e),l?il.addScaledVector(Bh,f):il.addScaledVector(Bh.sub(i),f))}i.add(il)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),cr.copy(t.ray).recast(t.near),!(Jo.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Jo,od)===null||cr.origin.distanceToSquared(od)>(t.far-t.near)**2))&&(ad.copy(r).invert(),cr.copy(t.ray).applyMatrix4(ad),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let d=u[g],p=a[d.materialIndex],_=Math.max(d.start,m.start),w=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let M=_,E=w;M<E;M+=3){let S=l.getX(M),v=l.getX(M+1),b=l.getX(M+2);s=rl(this,p,t,i,c,h,f,S,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let d=g,p=x;d<p;d+=3){let _=l.getX(d),w=l.getX(d+1),M=l.getX(d+2);s=rl(this,a,t,i,c,h,f,_,w,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let d=u[g],p=a[d.materialIndex],_=Math.max(d.start,m.start),w=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let M=_,E=w;M<E;M+=3){let S=M,v=M+1,b=M+2;s=rl(this,p,t,i,c,h,f,S,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let d=g,p=x;d<p;d+=3){let _=d,w=d+1,M=d+2;s=rl(this,a,t,i,c,h,f,_,w,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Jm(n,t,e,i,s,r,a,l){let o;if(t.side===Zn?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,t.side===Ji,l),o===null)return null;sl.copy(l),sl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(sl);return c<e.near||c>e.far?null:{distance:c,point:sl.clone(),object:n}}function rl(n,t,e,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,Ko),n.getVertexAttribute("position",o,Qo),n.getVertexAttribute("position",c,jo);let h=Jm(n,t,e,i,Ko,Qo,jo,ud);if(h){let f=new j;za.getBarycoord(ud,Ko,Qo,jo,f),s&&(n.getVertexAttribute("uv",l,tl),n.getVertexAttribute("uv",o,el),n.getVertexAttribute("uv",c,nl),h.uv=new Wt().addScaledVector(tl,f.x).addScaledVector(el,f.y).addScaledVector(nl,f.z)),r&&(n.getVertexAttribute("uv1",l,tl),n.getVertexAttribute("uv1",o,el),n.getVertexAttribute("uv1",c,nl),h.uv1=new Wt().addScaledVector(tl,f.x).addScaledVector(el,f.y).addScaledVector(nl,f.z)),a&&(n.getVertexAttribute("normal",l,ld),n.getVertexAttribute("normal",o,cd),n.getVertexAttribute("normal",c,hd),h.normal=new j().addScaledVector(ld,f.x).addScaledVector(cd,f.y).addScaledVector(hd,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new j,materialIndex:0};za.getNormal(Ko,Qo,jo,u.normal),h.face=u,h.barycoord=f}return h}var oi=class extends Cn{constructor(t=null,e=1,i=1,s,r,a,l,o,c=$e,h=$e,f,u){super(null,a,l,o,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class extends Oe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var hr=new na,Km=new Wt(.5,.5),al=new j,pr=class{constructor(t=new Fi,e=new Fi,i=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],g=r[8],x=r[9],d=r[10],p=r[11],_=r[12],w=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,m-h,p-g,E-_).normalize(),s[1].setComponents(c+a,m+h,p+g,E+_).normalize(),s[2].setComponents(c+l,m+f,p+x,E+w).normalize(),s[3].setComponents(c-l,m-f,p-x,E-w).normalize(),i)s[4].setComponents(o,u,d,M).normalize(),s[5].setComponents(c-o,m-u,p-d,E-M).normalize();else if(s[4].setComponents(c-o,m-u,p-d,E-M).normalize(),e===vi)s[5].setComponents(c+o,m+u,p+d,E+M).normalize();else if(e===Fa)s[5].setComponents(o,u,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){hr.center.set(0,0,0);let e=Km.distanceTo(t.center);return hr.radius=.7071067811865476+e,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=new Me,Tl=class n{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new pr),i[s].setFromProjectionMatrix(fd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new pr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ha=class extends Cn{constructor(t=[],e=Ms,i,s,r,a,l,o,c,h){super(t,e,i,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Va=class extends Cn{constructor(t,e,i,s,r,a,l,o,c){super(t,e,i,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Cn{constructor(t,e,i=hi,s,r,a,l=$e,o=$e,c,h=Xi,f=1){if(h!==Xi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ga=class extends Ni{constructor(t,e=hi,i=Ms,s,r,a=$e,l=$e,o,c=Xi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wa=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ia=class n extends Ke{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function g(x,d,p,_,w,M,E,S,v,b,P){let T=M/v,I=E/b,L=M/2,D=E/2,H=S/2,q=v+1,Y=b+1,J=0,ot=0,z=new j;for(let R=0;R<Y;R++){let N=R*I-D;for(let G=0;G<q;G++){let nt=G*T-L;z[x]=nt*_,z[d]=N*w,z[p]=H,c.push(z.x,z.y,z.z),z[x]=0,z[d]=0,z[p]=S>0?1:-1,h.push(z.x,z.y,z.z),f.push(G/v),f.push(1-R/b),J+=1}}for(let R=0;R<b;R++)for(let N=0;N<v;N++){let G=u+N+q*R,nt=u+N+q*(R+1),y=u+(N+1)+q*(R+1),k=u+(N+1)+q*R;o.push(G,nt,k),o.push(nt,y,k),ot+=6}l.addGroup(m,ot,P),m+=ot,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qa=class n extends Ke{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],g=0,x=[],d=i/2,p=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Je(f,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(m,2));function _(){let M=new j,E=new j,S=0,v=(e-t)/i;for(let b=0;b<=r;b++){let P=[],T=b/r,I=T*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,H=D*o+l,q=Math.sin(H),Y=Math.cos(H);E.x=I*q,E.y=-T*i+d,E.z=I*Y,f.push(E.x,E.y,E.z),M.set(q,v,Y).normalize(),u.push(M.x,M.y,M.z),m.push(D,1-T),P.push(g++)}x.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let T=x[P][b],I=x[P+1][b],L=x[P+1][b+1],D=x[P][b+1];(t>0||P!==0)&&(h.push(T,I,D),S+=3),(e>0||P!==r-1)&&(h.push(I,L,D),S+=3)}c.addGroup(p,S,0),p+=S}function w(M){let E=g,S=new Wt,v=new j,b=0,P=M===!0?t:e,T=M===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,d*T,0),u.push(0,T,0),m.push(.5,.5),g++;let I=g;for(let L=0;L<=s;L++){let H=L/s*o+l,q=Math.cos(H),Y=Math.sin(H);v.x=P*Y,v.y=d*T,v.z=P*q,f.push(v.x,v.y,v.z),u.push(0,T,0),S.x=q*.5+.5,S.y=Y*.5*T+.5,m.push(S.x,S.y),g++}for(let L=0;L<s;L++){let D=E+L,H=I+L;M===!0?h.push(H,H+1,D):h.push(H+1,H,D),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var We=class n extends Ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(i),o=Math.floor(s),c=l+1,h=o+1,f=t/l,u=e/o,m=[],g=[],x=[],d=[];for(let p=0;p<h;p++){let _=p*u-a;for(let w=0;w<c;w++){let M=w*f-r;g.push(M,-_,0),x.push(0,0,1),d.push(w/l),d.push(1-p/o)}}for(let p=0;p<o;p++)for(let _=0;_<l;_++){let w=_+c*p,M=_+c*(p+1),E=_+1+c*(p+1),S=_+1+c*p;m.push(w,M,S),m.push(M,E,S)}this.setIndex(m),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xa=class n extends Ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,h=[],f=new j,u=new j,m=[],g=[],x=[],d=[];for(let p=0;p<=i;p++){let _=[],w=p/i,M=a+w*l,E=t*Math.cos(M),S=Math.sqrt(t*t-E*E),v=0;p===0&&a===0?v=.5/e:p===i&&o===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let P=b/e,T=s+P*r;f.x=-S*Math.cos(T),f.y=E,f.z=S*Math.sin(T),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),d.push(P+v,1-w),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let w=h[p][_+1],M=h[p][_],E=h[p+1][_],S=h[p+1][_+1];(p!==0||a>0)&&m.push(w,M,S),(p!==i-1||o<Math.PI)&&m.push(M,E,S)}this.setIndex(m),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(dd(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Bn(n){let t={};for(let e=0;e<n.length;e++){let i=vr(n[e]);for(let s in i)t[s]=i[s]}return t}function dd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Mu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var tp={clone:vr,merge:Bn},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ve=class extends dr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=Qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new xe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new j().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sa=class extends ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Al=class extends dr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends dr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ol(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Os=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends Os{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,l=2*e-i;break;case Wh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Gh:a=t,o=2*i-e;break;case Wh:a=1,o=i+s[1]-s[0];break;default:a=t-1,o=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),x=g*g,d=x*g,p=-u*d+2*u*x-u*g,_=(1+u)*d+(-1.5-2*u)*x+(-.5+u)*g+1,w=(-1-m)*d+(1.5+m)*x+.5*g,M=m*d-m*x;for(let E=0;E!==l;++E)r[E]=p*a[h+E]+_*a[c+E]+w*a[o+E]+M*a[f+E];return r}},Pl=class extends Os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},Il=class extends Os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ll=class extends Os{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),x=1-g;for(let d=0;d!==l;++d)r[d]=a[c+d]*x+a[o+d]*g;return r}let u=l*2,m=t-1;for(let g=0;g!==l;++g){let x=a[c+g],d=a[o+g],p=m*u+g*2,_=f[p],w=f[p+1],M=t*u+g*2,E=h[M],S=h[M+1],v=ng(i,e,_,E,s);r[g]=ep(v,x,w,S,d)}return r}};function ep(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function eg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ng(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let l=ep(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let o=eg(r,t,e,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ol(t.settings)&&(i.settings={inTangents:Xr(t.settings.inTangents,Array),outTangents:Xr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case La:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case ul:e=this.InterpolantFactoryMethodSmooth;break;case Hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ul;case this.InterpolantFactoryMethodBezier:return Hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ol(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ol(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){qt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){qt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Cm(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ul,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let f=l*i,u=f-i,m=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[m+g]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*i,u=a*i;for(let m=0;m!==i;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ol(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function md(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=yl;var Bs=class extends li{constructor(t,e,i){super(t,e,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=La;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};Dl.prototype.ValueTypeName="color";var Fl=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};Fl.prototype.ValueTypeName="number";var Nl=class extends Os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-l,a,c,o);return r}},$a=class extends li{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends li{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=La;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};Ul.prototype.ValueTypeName="vector";var zl=class{constructor(t,e,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new zl,kl=class{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ll=new j,cl=new Yn,Gi=new j,ys=class extends Zi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ll,cl,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ll,cl,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zs=new j,gd=new Wt,xd=new Wt,On=class extends ys{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,e){return this.getViewBounds(t,gd,xd),e.subVectors(xd,gd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ol=class extends ys{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Tn=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var $r=-90,Yr=1,ra=class extends Zi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On($r,Yr,t,e);s.layers=this.layers,this.add(s);let r=new On($r,Yr,t,e);r.layers=this.layers,this.add(r);let a=new On($r,Yr,t,e);a.layers=this.layers,this.add(a);let l=new On($r,Yr,t,e);l.layers=this.layers,this.add(l);let o=new On($r,Yr,t,e);o.layers=this.layers,this.add(o);let c=new On($r,Yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Bl=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bu="\\[\\]\\.:\\/",ig=new RegExp("["+bu+"]","g"),wu="[^"+bu+"]",sg="[^"+bu.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",wu),ag=/(WCOD+)?/.source.replace("WCOD",sg),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),cg=new RegExp("^"+rg+ag+og+lg+"$"),hg=["material","materials","bones","map"],hl=["__proto__","constructor","prototype"],qh=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(t){let e=cg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);hg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=i(l.children);if(o)return o}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(hl.includes(i)||hl.includes(e.objectIndex)||hl.includes(s)||hl.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=qh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gM=new Float32Array(1);var vd=new Me,Ya=class{constructor(t,e,i=0,s=1/0){this.ray=new Ba(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(t,e=!0,i=[]){return Xh(t,this,i,e),i.sort(_d),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Xh(t[s],this,i,e);return i.sort(_d),i}};function _d(n,t){return n.distance-t.distance}function Xh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,l=r.length;a<l;a++)Xh(r[a],t,e,!0)}}var $h=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var vs=ug();function ug(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(i[o]=0,i[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(i[o]=1024>>-c-14,i[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(i[o]=c+15<<10,i[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(i[o]=31744,i[o|256]=64512,s[o]=24,s[o|256]=24):(i[o]=31744,i[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function fg(n){Math.abs(n)>65504&&Yt("DataUtils.toHalfFloat(): Value out of range."),n=de(n,-65504,65504),vs.floatView[0]=n;let t=vs.uint32View[0],e=t>>23&511;return vs.baseTable[e]+((t&8388607)>>vs.shiftTable[e])}function dg(n){let t=n>>10;return vs.uint32View[0]=vs.mantissaTable[vs.offsetTable[t]+(n&1023)]+vs.exponentTable[t],vs.floatView[0]}var mr=class{static toHalfFloat(t){return fg(t)}static fromHalfFloat(t){return dg(t)}};function Su(n,t,e,i){let s=pg(i);switch(e){case fu:return n*t;case pu:return n*t/s.components*s.byteLength;case Xl:return n*t/s.components*s.byteLength;case Qn:return n*t*2/s.components*s.byteLength;case $l:return n*t*2/s.components*s.byteLength;case du:return n*t*3/s.components*s.byteLength;case tn:return n*t*4/s.components*s.byteLength;case Yl:return n*t*4/s.components*s.byteLength;case ja:case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:case Ql:return Math.max(n,16)*Math.max(t,8)/4;case Zl:case Kl:return Math.max(n,8)*Math.max(t,8)/2;case jl:case tc:case nc:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ec:case io:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _c:case yc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case bc:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case so:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pg(n){switch(n){case ci:case lu:return{byteLength:1,components:1};case la:case cu:case Pn:return{byteLength:2,components:1};case Wl:case ql:return{byteLength:2,components:4};case hi:case Gl:case Mi:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function gg(n){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,u=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,f),o.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let g=1;g<u.length;g++){let x=u[m],d=u[g];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++m,u[m]=d)}u.length=m+1;for(let g=0,x=u.length;g<x;g++){let d=u[g];n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vg=`#ifdef USE_ALPHAHASH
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
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wg=`#ifdef USE_AOMAP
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
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eg=`#ifdef USE_BATCHING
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
#endif`,Tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ig=`#ifdef USE_BUMPMAP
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,Hg=`vec3 transformedNormal = objectNormal;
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
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",$g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ix=`#ifdef USE_GRADIENTMAP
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
}`,sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lx=`#ifdef USE_ANISOTROPY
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
#endif`,cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dx=`PhysicalMaterial material;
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
#endif`,px=`uniform sampler2D dfgLUT;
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
}`,mx=`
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tx=`#if defined( USE_POINTS_UV )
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
#endif`,Ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`#ifdef USE_MORPHTARGETS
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
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ox=`#ifdef USE_NORMALMAP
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
#endif`,Bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e1=`float getShadowMask() {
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
}`,n1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,s1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,a1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x1=`uniform sampler2D t2D;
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform float backgroundBlurriness;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`#include <common>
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
}`,w1=`#if DEPTH_PACKING == 3200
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
}`,S1=`#define DISTANCE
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
}`,E1=`#define DISTANCE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`uniform float scale;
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,I1=`uniform vec3 diffuse;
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define LAMBERT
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
}`,F1=`#define MATCAP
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
}`,N1=`#define MATCAP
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
}`,U1=`#define NORMAL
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
}`,z1=`#define NORMAL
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
}`,k1=`#define PHONG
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
}`,O1=`#define PHONG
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
}`,B1=`#define STANDARD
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
}`,H1=`#define STANDARD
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
}`,V1=`#define TOON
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
}`,G1=`#define TOON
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
}`,W1=`uniform float size;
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
}`,q1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,$1=`uniform vec3 color;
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
}`,Y1=`uniform float rotation;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:xg,alphahash_pars_fragment:vg,alphamap_fragment:_g,alphamap_pars_fragment:yg,alphatest_fragment:Mg,alphatest_pars_fragment:bg,aomap_fragment:wg,aomap_pars_fragment:Sg,batching_pars_vertex:Eg,batching_vertex:Tg,begin_vertex:Ag,beginnormal_vertex:Rg,bsdfs:Cg,iridescence_fragment:Pg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Lg,clipping_planes_pars_fragment:Dg,clipping_planes_pars_vertex:Fg,clipping_planes_vertex:Ng,color_fragment:Ug,color_pars_fragment:zg,color_pars_vertex:kg,color_vertex:Og,common:Bg,defaultnormal_vertex:Hg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Gg,emissivemap_fragment:Wg,emissivemap_pars_fragment:qg,colorspace_fragment:Xg,colorspace_pars_fragment:$g,envmap_fragment:Yg,envmap_common_pars_fragment:Zg,envmap_pars_fragment:Jg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:lx,envmap_vertex:Qg,fog_vertex:jg,fog_pars_vertex:tx,fog_fragment:ex,fog_pars_fragment:nx,gradientmap_pars_fragment:ix,lightmap_pars_fragment:sx,lights_lambert_fragment:rx,lights_lambert_pars_fragment:ax,lights_pars_begin:ox,lights_toon_fragment:cx,lights_toon_pars_fragment:hx,lights_phong_fragment:ux,lights_phong_pars_fragment:fx,lights_physical_fragment:dx,lights_physical_pars_fragment:px,lights_fragment_begin:mx,lights_fragment_maps:gx,lights_fragment_end:xx,lightprobes_pars_fragment:vx,logdepthbuf_fragment:_x,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:Mx,logdepthbuf_vertex:bx,map_fragment:wx,map_pars_fragment:Sx,map_particle_fragment:Ex,map_particle_pars_fragment:Tx,metalnessmap_fragment:Ax,metalnessmap_pars_fragment:Rx,morphinstance_vertex:Cx,morphcolor_vertex:Px,morphnormal_vertex:Ix,morphtarget_pars_vertex:Lx,morphtarget_vertex:Dx,normal_fragment_begin:Fx,normal_fragment_maps:Nx,normal_pars_fragment:Ux,normal_pars_vertex:zx,normal_vertex:kx,normalmap_pars_fragment:Ox,clearcoat_normal_fragment_begin:Bx,clearcoat_normal_fragment_maps:Hx,clearcoat_pars_fragment:Vx,iridescence_pars_fragment:Gx,opaque_fragment:Wx,packing:qx,premultiplied_alpha_fragment:Xx,project_vertex:$x,dithering_fragment:Yx,dithering_pars_fragment:Zx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:Qx,shadowmap_pars_vertex:jx,shadowmap_vertex:t1,shadowmask_pars_fragment:e1,skinbase_vertex:n1,skinning_pars_vertex:i1,skinning_vertex:s1,skinnormal_vertex:r1,specularmap_fragment:a1,specularmap_pars_fragment:o1,tonemapping_fragment:l1,tonemapping_pars_fragment:c1,transmission_fragment:h1,transmission_pars_fragment:u1,uv_pars_fragment:f1,uv_pars_vertex:d1,uv_vertex:p1,worldpos_vertex:m1,background_vert:g1,background_frag:x1,backgroundCube_vert:v1,backgroundCube_frag:_1,cube_vert:y1,cube_frag:M1,depth_vert:b1,depth_frag:w1,distance_vert:S1,distance_frag:E1,equirect_vert:T1,equirect_frag:A1,linedashed_vert:R1,linedashed_frag:C1,meshbasic_vert:P1,meshbasic_frag:I1,meshlambert_vert:L1,meshlambert_frag:D1,meshmatcap_vert:F1,meshmatcap_frag:N1,meshnormal_vert:U1,meshnormal_frag:z1,meshphong_vert:k1,meshphong_frag:O1,meshphysical_vert:B1,meshphysical_frag:H1,meshtoon_vert:V1,meshtoon_frag:G1,points_vert:W1,points_frag:q1,shadow_vert:X1,shadow_frag:$1,sprite_vert:Y1,sprite_frag:Z1},co=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ia(5,5,5),r=new ve({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:_i});r.uniforms.tEquirect.value=e;let a=new se(s,r),l=e.minFilter;return e.minFilter===Kn&&(e.minFilter=Ce),new ra(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Rc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ra(1,10,null),this._boxMesh=new se(new ia(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ms||t.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cc(n,t,e){return new co(n,{minFilter:Kn,generateMipmaps:t,type:Pn,colorSpace:fr,depthBuffer:e})}function ha(n,t,e){return new ve({name:n,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Zn,blending:_i,depthTest:!1,depthWrite:!1})}function ip(n){return ha(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sp(n){return ha(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var J1=256,rp=256,K1=512,Au=class{constructor(t){this._cubeMapGenerator=new Rc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ec(6/r),16),J1),l=Math.min(2*a,rp),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Cc(a,!1,!1),i.texture.minFilter=Ce);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Q1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ms||t.mapping===Vs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ec(s),rp),K1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Q1(){return ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ji={basic:{uniforms:Bn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Bn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Bn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Bn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Bn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new xe(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Bn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Bn([Pt.points,Pt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Bn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Bn([Pt.common,Pt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Bn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Bn([Pt.sprite,Pt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Bn([Pt.common,Pt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Bn([Pt.lights,Pt.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ji.physical={uniforms:Bn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Tc={r:0,b:0,g:0},j1=new Me,Ep=new jt;Ep.set(-1,0,0,0,1,0,0,0,1);function tv(n,t,e,i,s,r){let a=new xe(0),l=s===!0?0:1,o,c,h=null,f=0,u=null,m=new WeakMap,g=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Ms||v===Vs||v===Ka||v===Qa)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(E):S=t.get(S)}return S}function d(E){let S=E.background,v=m.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},m.set(E,v));let b=E.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==b){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Au(n)),v.renderTarget=g.fromTexture(S,b,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function p(E){let S=!1,v=x(E);v===null?w(a,l):v&&v.isColor&&(w(v,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,S){let v=x(S);v&&v.isCubeTexture?(c===void 0&&(c=new se(new ia(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:vr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j1.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ep),c.material.toneMapped=ge.getTransfer(v.colorSpace)!==Ae,(h!==v||f!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new se(new We(2,2),new ve({name:"BackgroundMaterial",uniforms:vr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=ge.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function w(E,S){E.getRGB(Tc,Mu(n)),e.buffers.color.setClear(Tc.r,Tc.g,Tc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,w(a,l)},render:p,addToRenderList:_,dispose:M}}function ev(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function l(I,L,D,H,q){let Y=!1,J=f(I,H,D,L);r!==J&&(r=J,c(r.object)),Y=m(I,H,D,q),Y&&g(I,H,D,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(I,L,D,H),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function o(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,L,D,H){let q=H.wireframe===!0,Y=i[L.id];Y===void 0&&(Y={},i[L.id]=Y);let J=I.isInstancedMesh===!0?I.id:0,ot=Y[J];ot===void 0&&(ot={},Y[J]=ot);let z=ot[D.id];z===void 0&&(z={},ot[D.id]=z);let R=z[q];return R===void 0&&(R=u(o()),z[q]=R),R}function u(I){let L=[],D=[],H=[];for(let q=0;q<e;q++)L[q]=0,D[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:H,object:I,attributes:{},index:null}}function m(I,L,D,H){let q=r.attributes,Y=L.attributes,J=0,ot=D.getAttributes();for(let z in ot)if(ot[z].location>=0){let N=q[z],G=Y[z];if(G===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(G=I.instanceColor)),N===void 0||N.attribute!==G||G&&N.data!==G.data)return!0;J++}return r.attributesNum!==J||r.index!==H}function g(I,L,D,H){let q={},Y=L.attributes,J=0,ot=D.getAttributes();for(let z in ot)if(ot[z].location>=0){let N=Y[z];N===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(N=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(N=I.instanceColor));let G={};G.attribute=N,N&&N.data&&(G.data=N.data),q[z]=G,J++}r.attributes=q,r.attributesNum=J,r.index=H}function x(){let I=r.newAttributes;for(let L=0,D=I.length;L<D;L++)I[L]=0}function d(I){p(I,0)}function p(I,L){let D=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;D[I]=1,H[I]===0&&(n.enableVertexAttribArray(I),H[I]=1),q[I]!==L&&(n.vertexAttribDivisor(I,L),q[I]=L)}function _(){let I=r.newAttributes,L=r.enabledAttributes;for(let D=0,H=L.length;D<H;D++)L[D]!==I[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function w(I,L,D,H,q,Y,J){J===!0?n.vertexAttribIPointer(I,L,D,q,Y):n.vertexAttribPointer(I,L,D,H,q,Y)}function M(I,L,D,H){x();let q=H.attributes,Y=D.getAttributes(),J=L.defaultAttributeValues;for(let ot in Y){let z=Y[ot];if(z.location>=0){let R=q[ot];if(R===void 0&&(ot==="instanceMatrix"&&I.instanceMatrix&&(R=I.instanceMatrix),ot==="instanceColor"&&I.instanceColor&&(R=I.instanceColor)),R!==void 0){let N=R.normalized,G=R.itemSize,nt=t.get(R);if(nt===void 0)continue;let y=nt.buffer,k=nt.type,U=nt.bytesPerElement,O=k===n.INT||k===n.UNSIGNED_INT||R.gpuType===Gl;if(R.isInterleavedBufferAttribute){let V=R.data,$=V.isInterleavedBuffer===!0?V.stride:V.itemSize,lt=R.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let st=0;st<z.locationSize;st++)p(z.location+st,V.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let st=0;st<z.locationSize;st++)d(z.location+st);n.bindBuffer(n.ARRAY_BUFFER,y);for(let st=0;st<z.locationSize;st++)w(z.location+st,G/z.locationSize,k,N,$*U,(lt+G/z.locationSize*st)*U,O)}else{if(R.isInstancedBufferAttribute){for(let V=0;V<z.locationSize;V++)p(z.location+V,R.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let V=0;V<z.locationSize;V++)d(z.location+V);n.bindBuffer(n.ARRAY_BUFFER,y);for(let V=0;V<z.locationSize;V++)w(z.location+V,G/z.locationSize,k,N,G*U,G/z.locationSize*V*U,O)}}else if(J!==void 0){let N=J[ot];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(z.location,N);break;case 3:n.vertexAttrib3fv(z.location,N);break;case 4:n.vertexAttrib4fv(z.location,N);break;default:n.vertexAttrib1fv(z.location,N)}}}}_()}function E(){P();for(let I in i){let L=i[I];for(let D in L){let H=L[D];for(let q in H){let Y=H[q];for(let J in Y)h(Y[J].object),delete Y[J];delete H[q]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let D in L){let H=L[D];for(let q in H){let Y=H[q];for(let J in Y)h(Y[J].object),delete Y[J];delete H[q]}}delete i[I.id]}function v(I){for(let L in i){let D=i[L];for(let H in D){let q=D[H];if(q[I.id]===void 0)continue;let Y=q[I.id];for(let J in Y)h(Y[J].object),delete Y[J];delete q[I.id]}}}function b(I){for(let L in i){let D=i[L],H=I.isInstancedMesh===!0?I.id:0,q=D[H];if(q!==void 0){for(let Y in q){let J=q[Y];for(let ot in J)h(J[ot].object),delete J[ot];delete q[Y]}delete D[H],Object.keys(D).length===0&&delete i[L]}}}function P(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function nv(n,t,e){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),e.update(c,i,1)}function a(o,c,h){h!==0&&(n.drawArraysInstanced(i,o,c,h),e.update(c,i,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function iv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==tn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let b=v===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ci&&v!==Mi&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:E,samples:S}}function sv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Fi,l=new jt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let _=r?0:i,w=_*4,M=p.clippingState||null;o.value=M,M=h(g,u,w,m);for(let E=0;E!==w;++E)M[E]=e[E];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,m,g){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=o.value,g!==!0||d===null){let p=m+x*4,_=u.matrixWorldInverse;l.getNormalMatrix(_),(d===null||d.length<p)&&(d=new Float32Array(p));for(let w=0,M=m;w!==x;++w,M+=4)a.copy(f[w]).applyMatrix4(_,l),a.normal.toArray(d,M),d[M+3]=a.constant}o.value=d,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var ap=256,rv=3,av=20,Tp=256,Ap=16,ov=3,lv=new j,cv=new xe,Pc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:l=lv}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,m=o.autoClearDepth,g=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(cv));let d=new ra(i,s,h);return d.position.copy(l),d.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=m,o.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ap,Ec(t))}_fromTexture(t,e){t.mapping===Ms||t.mapping===Vs?this._setSize(t.image.length===0?ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Cc(t,!1,!1),i=Math.log2(t)-rv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hv(),this._integrationMaterial=uv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ap);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-ov)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Tp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function hv(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tp}u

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
	`)}function uv(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ap}},`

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
	`)}function fv(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${av}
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
	`)}function dv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ka||m===Qa)if(t.has(u)){let g=t.get(u).texture;return l(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new co(g.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===Ka||m===Qa,x=m===Ms||m===Vs;if(g||x){let d=e.get(u),p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Pc(n)),d=g?i.fromEquirectangular(u,d):i.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let _=u.image;return g&&_&&_.height>0||x&&_&&o(_)?(i===null&&(i=new Pc(n)),d=g?i.fromEquirectangular(u):i.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function l(u,m){return m===Ka?u.mapping=Ms:m===Qa&&(u.mapping=Vs),u}function o(u){let m=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function pv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Wi("WebGLRenderer: "+i+" extension not supported."),s}}}function mv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){o(g.target)}function o(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let d in x)t.update(x[d],n.ARRAY_BUFFER)}function f(g){let x=g.index,d=g.attributes.position,p=0;if(d===void 0)return;let _=x!==null?x.count:d.count-1,w=d.count>=65535?Oa:ka,M=new w(Math.ceil(_/3)*6,1),E=M.array;if(x!==null){let v=x.array;p=x.version;for(let b=0,P=0;b<_;b+=3){let T=v[b+0],I=v[b+1],L=v[b+2];E[P++]=T,E[P++]=I,E[P++]=I,E[P++]=L,E[P++]=L,E[P++]=T}}else{p=d.version;for(let v=0,b=0;v<_;v+=3){let P=v+0,T=v+1,I=v+2;E[b++]=P,E[b++]=T,E[b++]=T,E[b++]=I,E[b++]=I,E[b++]=P}}M.version=p;let S=r.get(g);S&&t.remove(S),r.set(g,M)}function u(g){let x=r.get(g);if(x){let d=g.index;d!==null&&x.version<d.version&&f(g)}else f(g);return r.get(g)}function m(){for(let g in s){let x=s[g].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function gv(n,t,e){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,f*a,m),e.update(u,i,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let x=0;for(let d=0;d<m;d++)x+=u[d];e.update(x,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function xv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function vv(n,t,e){let i=new WeakMap,s=new ie;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(l);if(u===void 0||u.count!==f){let P=function(){v.dispose(),i.delete(l),l.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let m=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],w=0;m===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let M=l.attributes.position.count*w,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*E*4*f),v=new Ua(S,M,E,f);v.type=Mi,v.needsUpdate=!0;let b=w*4;for(let T=0;T<f;T++){let I=d[T],L=p[T],D=_[T],H=M*E*4*T;for(let q=0;q<I.count;q++){let Y=q*b;m===!0&&(s.fromBufferAttribute(I,q),S[H+Y+0]=s.x,S[H+Y+1]=s.y,S[H+Y+2]=s.z,S[H+Y+3]=0),g===!0&&(s.fromBufferAttribute(L,q),S[H+Y+4]=s.x,S[H+Y+5]=s.y,S[H+Y+6]=s.z,S[H+Y+7]=0),x===!0&&(s.fromBufferAttribute(D,q),S[H+Y+8]=s.x,S[H+Y+9]=s.y,S[H+Y+10]=s.z,S[H+Y+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Wt(M,E)},i.set(l,u),l.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=l.morphTargetsRelative?1:1-m;o.getUniforms().setValue(n,"morphTargetBaseInfluence",g),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function _v(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var yv={[jh]:"LINEAR_TONE_MAPPING",[tu]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[nu]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function Mv(n,t,e,i,s,r){let a=new je(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Ke;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let f=new sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,f),m=new Ol(-1,1,1,-1,0,1),g=null,x=null,d=!1,p,_=null,w=[],M=!1,E=performance.now();this.setSize=function(S,v){a.setSize(S,v),l!==null&&l.setSize(S,v),o!==null&&o.setSize(S,v);for(let b=0;b<w.length;b++){let P=w[b];P.setSize&&P.setSize(S,v)}},this.setEffects=function(S){w=S,M=w.length>0&&w[0].isRenderPass===!0;let v=a.width,b=a.height;w.length>0&&l===null&&(l=new je(v,b,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),o=new je(v,b,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(T=>T.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ni(v,b),r===!0&&(c.format=Ki,c.type=xr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let T=0;T<w.length;T++){let I=w[T];I.setSize&&I.setSize(v,b),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,v){if(d||S.toneMapping===yi&&w.length===0)return!1;if(_=v,v!==null){let b=v.width,P=v.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return M===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=yi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=p,d=!0;let v=performance.now(),b=(v-E)/1e3;E=v;let P=a,T=l;for(let I=0;I<w.length;I++){let L=w[I];L.enabled!==!1&&(L.render(S,T,P,b),L.needsSwap!==!1&&(P=T,T=T===l?o:l))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,f.defines={},ge.getTransfer(g)===Ae&&(f.defines.SRGB_TRANSFER="");let I=yv[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(_),S.render(u,m),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Rp=new Cn,Cp=new Ni(1,1),Pp=new Ga(1),Ip=new Ua,Lp=new Sl,Dp=new Ha,op=[],lp=[],cp=new Float32Array(16),hp=new Float32Array(9),up=new Float32Array(4);function ua(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function xn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function vn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Lc(n,t){let e=lp[t];e===void 0&&(e=new Int32Array(t),lp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function bv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2fv(this.addr,t),vn(e,t)}}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;n.uniform3fv(this.addr,t),vn(e,t)}}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4fv(this.addr,t),vn(e,t)}}function Tv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,i))return;up.set(i),n.uniformMatrix2fv(this.addr,!1,up),vn(e,i)}}function Av(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,i))return;hp.set(i),n.uniformMatrix3fv(this.addr,!1,hp),vn(e,i)}}function Rv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,i))return;cp.set(i),n.uniformMatrix4fv(this.addr,!1,cp),vn(e,i)}}function Cv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2iv(this.addr,t),vn(e,t)}}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;n.uniform3iv(this.addr,t),vn(e,t)}}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4iv(this.addr,t),vn(e,t)}}function Dv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2uiv(this.addr,t),vn(e,t)}}function Nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;n.uniform3uiv(this.addr,t),vn(e,t)}}function Uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4uiv(this.addr,t),vn(e,t)}}function Dc(n){return n.version===0&&(n.compareFunction=vu,n.needsUpdate=!0),n}function zv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Dc(Cp):r=Rp,e.setTexture2D(t||r,s)}function kv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Lp,s)}function Ov(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Dc(Pp):r=Dp,e.setTextureCube(t||r,s)}function Bv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ip,s)}function Hv(n){switch(n){case 5126:return bv;case 35664:return wv;case 35665:return Sv;case 35666:return Ev;case 35674:return Tv;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Pv;case 35668:case 35672:return Iv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Fv;case 36295:return Nv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Bv}}function Vv(n,t){n.uniform1fv(this.addr,t)}function Gv(n,t){let e=ua(t,this.size,2);n.uniform2fv(this.addr,e)}function Wv(n,t){let e=ua(t,this.size,3);n.uniform3fv(this.addr,e)}function qv(n,t){let e=ua(t,this.size,4);n.uniform4fv(this.addr,e)}function Xv(n,t){let e=ua(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function $v(n,t){let e=ua(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Yv(n,t){let e=ua(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Zv(n,t){n.uniform1iv(this.addr,t)}function Jv(n,t){n.uniform2iv(this.addr,t)}function Kv(n,t){n.uniform3iv(this.addr,t)}function Qv(n,t){n.uniform4iv(this.addr,t)}function jv(n,t){n.uniform1uiv(this.addr,t)}function t_(n,t){n.uniform2uiv(this.addr,t)}function e_(n,t){n.uniform3uiv(this.addr,t)}function n_(n,t){n.uniform4uiv(this.addr,t)}function i_(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Dc(Cp):a=Rp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function s_(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lp,r[a])}function r_(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Dc(Pp):a=Dp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function a_(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ip,r[a])}function o_(n){switch(n){case 5126:return Vv;case 35664:return Gv;case 35665:return Wv;case 35666:return qv;case 35674:return Xv;case 35675:return $v;case 35676:return Yv;case 5124:case 35670:return Zv;case 35667:case 35671:return Jv;case 35668:case 35672:return Kv;case 35669:case 35673:return Qv;case 5125:return jv;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}var Ru=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hv(e.type)}},Cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o_(e.type)}},Pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function fp(n,t){n.seq.push(t),n.map[t.id]=t}function l_(n,t,e){let i=n.name,s=i.length;for(Eu.lastIndex=0;;){let r=Eu.exec(i),a=Eu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){fp(e,c===void 0?new Ru(l,n,t):new Cu(l,n,t));break}else{let f=e.map[l];f===void 0&&(f=new Pu(l),fp(e,f)),e=f}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);l_(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function dp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var c_=37297,h_=0;function u_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var pp=new jt;function f_(n){ge._getMatrix(pp,ge.workingColorSpace,n);let t=`mat3( ${pp.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case Da:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function mp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+u_(n.getShaderSource(t),l)}else return r}function d_(n,t){let e=f_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p_={[jh]:"Linear",[tu]:"Reinhard",[eu]:"Cineon",[nu]:"ACESFilmic",[su]:"AgX",[ru]:"Neutral",[iu]:"Custom"};function m_(n,t){let e=p_[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ac=new j;function g_(){ge.getLuminanceCoefficients(Ac);let n=Ac.x.toFixed(4),t=Ac.y.toFixed(4),e=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function v_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function __(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function lo(n){return n!==""}function gp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(n){return n.replace(y_,M_)}function M_(n,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Iu(e)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vp(n){return n.replace(b_,w_)}function w_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _p(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var S_={[Za]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};function E_(n){return S_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T_={[Vs]:"ENVMAP_MODE_REFRACTION"};function A_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":T_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R_={[Qh]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};function C_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":R_[n.combine]||"ENVMAP_BLENDING_NONE"}function P_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=E_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A_(e),f=C_(e),u=x_(e),m=v_(r),g=s.createProgram(),x,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(lo).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(lo).join(`
`),d.length>0&&(d+=`
`)):(x=[_p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),d=[_p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?le.tonemapping_pars_fragment:"",e.toneMapping!==yi?m_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,d_("linearToOutputTexel",e.outputColorSpace),g_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),a=Iu(a),a=gp(a,e),a=xp(a,e),l=Iu(l),l=gp(l,e),l=xp(l,e),a=vp(a),l=vp(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===ro?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ro?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=p+x+a,w=p+d+l,M=dp(s,s.VERTEX_SHADER,_),E=dp(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(E)||"",H=I.trim(),q=L.trim(),Y=D.trim(),J=!0,ot=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,E);else{let z=mp(s,M,"vertex"),R=mp(s,E,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+z+`
`+R)}else H!==""?Yt("WebGLProgram: Program Info Log:",H):(q===""||Y==="")&&(ot=!1);ot&&(T.diagnostics={runnable:J,programLog:H,vertexShader:{log:q,prefix:x},fragmentShader:{log:Y,prefix:d}})}s.deleteShader(M),s.deleteShader(E),v=new ca(s,g),b=__(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,c_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}var I_=0,Lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Du(t),e.set(t,i)),i}},Du=class{constructor(t){this.id=I_++,this.code=t,this.usedTimes=0}};function L_(n){return n===Qn||n===io||n===so}function D_(n,t,e,i,s,r){let a=new ta,l=new Lu,o=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return o.add(v),v===0?"uv":`uv${v}`}function g(v,b,P,T,I,L){let D=T.fog,H=I.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,J=t.get(v.envMap||q,Y),ot=u[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&Yt("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let R=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,N=R!==void 0?R.length:0,G=0;H.morphAttributes.position!==void 0&&(G=1),H.morphAttributes.normal!==void 0&&(G=2),H.morphAttributes.color!==void 0&&(G=3);let nt,y,k,U;if(ot){let Ct=ji[ot];nt=Ct.vertexShader,y=Ct.fragmentShader}else{nt=v.vertexShader,y=v.fragmentShader;let Ct=l.getVertexShaderStage(v),oe=l.getFragmentShaderStage(v);l.update(v,Ct,oe),k=Ct.id,U=oe.id}let O=n.getRenderTarget(),V=n.state.buffers.depth.getReversed(),$=I.isInstancedMesh===!0,lt=I.isBatchedMesh===!0,st=!!v.map,xt=!!v.matcap,Lt=!!J,Dt=Lt&&J.isPMREMTexture===!0,Gt=!!v.aoMap,Kt=!!v.lightMap,Nt=!!v.bumpMap&&v.wireframe===!1,Qt=!!v.normalMap,Ue=!!v.displacementMap,ce=!!v.emissiveMap,rn=!!v.metalnessMap,Le=!!v.roughnessMap,pn=v.anisotropy>0,X=v.clearcoat>0,gi=v.diffuseRoughness>0,Ve=v.dispersion>0,Ge=v.retroreflectivity>0,Mt=v.iridescence>0,mn=v.sheen>0,Xt=v.transmission>0,te=pn&&!!v.anisotropyMap,F=X&&!!v.clearcoatMap,A=X&&!!v.clearcoatNormalMap,K=X&&!!v.clearcoatRoughnessMap,ft=gi&&!!v.diffuseRoughnessMap,ht=Mt&&!!v.iridescenceMap,_t=Mt&&!!v.iridescenceThicknessMap,bt=mn&&!!v.sheenColorMap,rt=mn&&!!v.sheenRoughnessMap,at=!!v.specularMap,yt=!!v.specularColorMap,Ut=!!v.specularIntensityMap,B=Xt&&!!v.transmissionMap,it=Xt&&!!v.thicknessMap,dt=!!v.gradientMap,vt=!!v.alphaMap,Tt=v.alphaTest>0,Rt=!!v.alphaHash,$t=!!v.extensions,pt=yi;v.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(pt=n.toneMapping);let ne=Dt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Ht={shaderID:ot,shaderType:v.type,shaderName:v.name,vertexShader:nt,fragmentShader:y,defines:v.defines,customVertexShaderID:k,customFragmentShaderID:U,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:lt,batchingColor:lt&&I._colorsTexture!==null,instancing:$,instancingColor:$&&I.instanceColor!==null,instancingMorph:$&&I.morphTexture!==null,outputColorSpace:O===null?n.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:st,matcap:xt,envMap:Lt,envMapMode:Lt&&J.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?ne.length-1:null,envMapSize:Dt?ne[0].width:null,aoMap:Gt,lightMap:Kt,bumpMap:Nt,normalMap:Qt,displacementMap:Ue,emissiveMap:ce,normalMapObjectSpace:Qt&&v.normalMapType===Hd,normalMapTangentSpace:Qt&&v.normalMapType===mu,packedNormalMap:Qt&&v.normalMapType===mu&&L_(v.normalMap.format),metalnessMap:rn,roughnessMap:Le,anisotropy:pn,anisotropyMap:te,clearcoat:X,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:gi,diffuseRoughnessMap:ft,dispersion:Ve,retroreflection:Ge,iridescence:Mt,iridescenceMap:ht,iridescenceThicknessMap:_t,sheen:mn,sheenColorMap:bt,sheenRoughnessMap:rt,specularMap:at,specularColorMap:yt,specularIntensityMap:Ut,transmission:Xt,transmissionMap:B,thicknessMap:it,gradientMap:dt,opaque:v.transparent===!1&&v.blending===oa&&v.alphaToCoverage===!1,alphaMap:vt,alphaTest:Tt,alphaHash:Rt,combine:v.combine,mapUv:st&&m(v.map.channel),aoMapUv:Gt&&m(v.aoMap.channel),lightMapUv:Kt&&m(v.lightMap.channel),bumpMapUv:Nt&&m(v.bumpMap.channel),normalMapUv:Qt&&m(v.normalMap.channel),displacementMapUv:Ue&&m(v.displacementMap.channel),emissiveMapUv:ce&&m(v.emissiveMap.channel),metalnessMapUv:rn&&m(v.metalnessMap.channel),roughnessMapUv:Le&&m(v.roughnessMap.channel),anisotropyMapUv:te&&m(v.anisotropyMap.channel),clearcoatMapUv:F&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:rt&&m(v.sheenRoughnessMap.channel),specularMapUv:at&&m(v.specularMap.channel),specularColorMapUv:yt&&m(v.specularColorMap.channel),specularIntensityMapUv:Ut&&m(v.specularIntensityMap.channel),transmissionMapUv:B&&m(v.transmissionMap.channel),thicknessMapUv:it&&m(v.thicknessMap.channel),alphaMapUv:vt&&m(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Qt||pn),vertexNormals:!!H.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(st||vt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&Qt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:V,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:G,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:st&&v.map.isVideoTexture===!0&&ge.getTransfer(v.map.colorSpace)===Ae,decodeVideoTextureEmissive:ce&&v.emissiveMap.isVideoTexture===!0&&ge.getTransfer(v.emissiveMap.colorSpace)===Ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===cn,flipSided:v.side===Zn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=o.has(1),Ht.vertexUv2s=o.has(2),Ht.vertexUv3s=o.has(3),o.clear(),Ht}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)b.push(P),b.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(d(b,v),p(b,v)),b.push(v.customProgramCacheKey),b.join()}function d(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function p(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let b=u[v.type],P;if(b){let T=ji[b];P=tp.clone(T.uniforms)}else P=v.uniforms;return P}function w(v,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new P_(n,b,v,s),c.push(P),h.set(b,P)),P}function M(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){l.remove(v)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function F_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function N_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function yp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Mp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function l(u,m,g,x,d,p){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:m,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:p},n[t]=_):(_.id=u.id,_.object=u,_.geometry=m,_.material=g,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=d,_.group=p),t++,_}function o(u,m,g,x,d,p,_){_.reversedDepth===!0&&(d=-d);let w=l(u,m,g,x,d,p);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(u,m,g,x,d,p){let _=l(u,m,g,x,d,p);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,m){e.length>1&&e.sort(u||N_),i.length>1&&i.sort(m||yp),s.length>1&&s.sort(m||yp)}function f(){for(let u=t,m=n.length;u<m;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function U_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Mp,n.set(i,[a])):s>=r.length?(a=new Mp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function z_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new xe};break;case"SpotLight":e={position:new j,direction:new j,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function k_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var O_=0;function B_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function H_(n){let t=new z_,e=k_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,r=new Me,a=new Me;function l(c){let h=0,f=0,u=0,m=0,g=0,x=0,d=0,p=0,_=0,w=0,M=0,E=0,S=0,v=0,b=0,P=0;c.sort(B_);for(let I=0,L=c.length;I<L;I++){let D=c[I],H=D.color,q=D.intensity,Y=D.distance,J=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Qn?J=D.shadow.map.texture:J=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*q,f+=H.g*q,u+=H.b*q;else if(D.isSunLight){let ot=t.get(D);if(ot.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,R=e.get(D);R.shadowIntensity=z.intensity,R.shadowBias=z.bias,R.shadowNormalBias=z.normalBias,R.shadowRadius=z.radius,R.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[g]=R,i.sunShadowMap[g]=J;let N=z.getViewportCount();for(let G=0;G<N;G++)i.sunShadowMatrix[x+G]=z.getMatrix(G),i.sunShadowCascade[x+G]=z._cascadeData[G];x+=N,g++}i.sun[m]=ot,m++}else if(D.isDirectionalLight){let ot=t.get(D);if(ot.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,R=e.get(D);R.shadowIntensity=z.intensity,R.shadowBias=z.bias,R.shadowNormalBias=z.normalBias,R.shadowRadius=z.radius,R.shadowMapSize=z.mapSize,i.directionalShadow[d]=R,i.directionalShadowMap[d]=J,i.directionalShadowMatrix[d]=D.shadow.matrix,E++}i.directional[d]=ot,d++}else if(D.isSpotLight){let ot=t.get(D);ot.position.setFromMatrixPosition(D.matrixWorld),ot.color.copy(H).multiplyScalar(q),ot.distance=Y,ot.coneCos=Math.cos(D.angle),ot.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ot.decay=D.decay,i.spot[_]=ot;let z=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,z.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[_]=z.matrix,D.castShadow){let R=e.get(D);R.shadowIntensity=z.intensity,R.shadowBias=z.bias,R.shadowNormalBias=z.normalBias,R.shadowRadius=z.radius,R.shadowMapSize=z.mapSize,i.spotShadow[_]=R,i.spotShadowMap[_]=J,v++}_++}else if(D.isRectAreaLight){let ot=t.get(D);ot.color.copy(H).multiplyScalar(q),ot.halfWidth.set(D.width*.5,0,0),ot.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=ot,w++}else if(D.isPointLight){let ot=t.get(D);if(ot.color.copy(D.color).multiplyScalar(D.intensity),ot.distance=D.distance,ot.decay=D.decay,D.castShadow){let z=D.shadow,R=e.get(D);R.shadowIntensity=z.intensity,R.shadowBias=z.bias,R.shadowNormalBias=z.normalBias,R.shadowRadius=z.radius,R.shadowMapSize=z.mapSize,R.shadowCameraNear=z.camera.near,R.shadowCameraFar=z.camera.far,i.pointShadow[p]=R,i.pointShadowMap[p]=J,i.pointShadowMatrix[p]=D.shadow.matrix,S++}i.point[p]=ot,p++}else if(D.isHemisphereLight){let ot=t.get(D);ot.skyColor.copy(D.color).multiplyScalar(q),ot.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[M]=ot,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let T=i.hash;(T.sunLength!==m||T.directionalLength!==d||T.pointLength!==p||T.spotLength!==_||T.rectAreaLength!==w||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==E||T.numPointShadows!==S||T.numSpotShadows!==v||T.numSpotMaps!==b)&&(i.sun.length=m,i.directional.length=d,i.spot.length=_,i.rectArea.length=w,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,T.sunLength=m,T.directionalLength=d,T.pointLength=p,T.spotLength=_,T.rectAreaLength=w,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=E,T.numPointShadows=S,T.numSpotShadows=v,T.numSpotMaps=b,i.version=O_++)}function o(c,h){let f=0,u=0,m=0,g=0,x=0,d=0,p=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let M=c[_];if(M.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),f++}else if(M.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(M.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=i.point[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let E=i.hemi[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),d++}}}return{setup:l,setupView:o,state:i}}function bp(n){let t=new H_(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){i.push(f)}function o(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function V_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new bp(n),t.set(s,[l])):r>=a.length?(l=new bp(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`,q_=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],X_=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],wp=new Me,oo=new j,Tu=new j;function $_(n,t,e){let i=new pr,s=new Wt,r=new Wt,a=new ie,l=new Al,o=new Rl,c={},h=e.maxTextureSize,f={[Ji]:Zn,[Zn]:Ji,[cn]:cn},u=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:G_,fragmentShader:W_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Za;let p=this.type;this.render=function(S,v,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===bd&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Za);let P=n.getRenderTarget(),T=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(_i),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==this.type;D&&v.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=S.length;H<q;H++){let Y=S[H],J=Y.shadow;if(J===void 0){Yt("WebGLShadowMap:",Y,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ot=J.getFrameExtents();s.multiply(ot),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,J.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(J.camera._reversedDepth=z,J.map===null||D===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===aa){if(Y.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new je(s.x,s.y,{format:Qn,type:Pn,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),J.map.texture.name=Y.name+".shadowMap",J.map.depthTexture=new Ni(s.x,s.y,Mi),J.map.depthTexture.name=Y.name+".shadowMapDepth",J.map.depthTexture.format=Xi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=$e,J.map.depthTexture.magFilter=$e}else Y.isPointLight?(J.map=new co(s.x),J.map.depthTexture=new Ga(s.x,hi)):(J.map=new je(s.x,s.y),J.map.depthTexture=new Ni(s.x,s.y,hi)),J.map.depthTexture.name=Y.name+".shadowMap",J.map.depthTexture.format=Xi,this.type===Za?(J.map.depthTexture.compareFunction=z?xu:gu,J.map.depthTexture.minFilter=Ce,J.map.depthTexture.magFilter=Ce):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=$e,J.map.depthTexture.magFilter=$e);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let R=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Y.isPointLight!==!0&&J.updateMatrices(Y,b);let N=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:b.layers;for(let G=0;G<R;G++){let nt=J.getCamera(G);if(Y.isPointLight){let y=J.camera,k=J.matrix,U=Y.distance||y.far;U!==y.far&&(y.far=U,y.updateProjectionMatrix()),oo.setFromMatrixPosition(Y.matrixWorld),y.position.copy(oo),Tu.copy(y.position),Tu.add(q_[G]),y.up.copy(X_[G]),y.lookAt(Tu),y.updateMatrixWorld(),k.makeTranslation(-oo.x,-oo.y,-oo.z),wp.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),J._frustum.setFromProjectionMatrix(wp,y.coordinateSystem,y.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)n.setRenderTarget(J.map,G),n.clear();else{G===0&&(n.setRenderTarget(J.map),n.clear());let y=J.getViewport(G);a.set(r.x*y.x,r.y*y.y,r.x*y.z,r.y*y.w),L.viewport(a)}i=J.getFrustum(G),M(v,b,nt,Y,N,this.type)}J.isPointLightShadow!==!0&&this.type===aa&&_(J,b),J.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(P,T,I)};function _(S,v){let b=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new je(s.x,s.y,{format:Qn,type:Pn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,b,u,x,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,b,m,x,null)}function w(S,v,b,P){let T=null,I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=b.isPointLight===!0?o:l,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=T.uuid,D=v.uuid,H=c[L];H===void 0&&(H={},c[L]=H);let q=H[D];q===void 0&&(q=T.clone(),H[D]=q,v.addEventListener("dispose",E)),T=q}if(T.visible=v.visible,T.wireframe=v.wireframe,P===aa?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:f[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=n.properties.get(T);L.light=b}return T}function M(S,v,b,P,T,I){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===aa)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let H=t.update(S),q=S.material;if(Array.isArray(q)){let Y=H.groups;for(let J=0,ot=Y.length;J<ot;J++){let z=Y[J],R=q[z.materialIndex];if(R&&R.visible){let N=w(S,R,P,I);S.onBeforeShadow(n,S,v,b,H,N,z),n.renderBufferDirect(b,null,H,N,S,z),S.onAfterShadow(n,S,v,b,H,N,z)}}}else if(q.visible){let Y=w(S,q,P,I);S.onBeforeShadow(n,S,v,b,H,Y,null),n.renderBufferDirect(b,null,H,Y,S,null),S.onAfterShadow(n,S,v,b,H,Y,null)}}let D=S.children;for(let H=0,q=D.length;H<q;H++)M(D[H],v,b,P,T,I)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let P=c[b],T=S.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function Y_(n,t){function e(){let B=!1,it=new ie,dt=null,vt=new ie(0,0,0,0);return{setMask:function(Tt){dt!==Tt&&!B&&(n.colorMask(Tt,Tt,Tt,Tt),dt=Tt)},setLocked:function(Tt){B=Tt},setClear:function(Tt,Rt,$t,pt,ne){ne===!0&&(Tt*=pt,Rt*=pt,$t*=pt),it.set(Tt,Rt,$t,pt),vt.equals(it)===!1&&(n.clearColor(Tt,Rt,$t,pt),vt.copy(it))},reset:function(){B=!1,dt=null,vt.set(-1,0,0,0)}}}function i(){let B=!1,it=!1,dt=null,vt=null,Tt=null;return{setReversed:function(Rt){if(it!==Rt){let $t=t.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),it=Rt;let pt=Tt;Tt=null,this.setClear(pt)}},getReversed:function(){return it},setTest:function(Rt){Rt?V(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(Rt){dt!==Rt&&!B&&(n.depthMask(Rt),dt=Rt)},setFunc:function(Rt){if(it&&(Rt=Qd[Rt]),vt!==Rt){switch(Rt){case dl:n.depthFunc(n.NEVER);break;case pl:n.depthFunc(n.ALWAYS);break;case ml:n.depthFunc(n.LESS);break;case Jr:n.depthFunc(n.LEQUAL);break;case gl:n.depthFunc(n.EQUAL);break;case xl:n.depthFunc(n.GEQUAL);break;case Kr:n.depthFunc(n.GREATER);break;case vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}vt=Rt}},setLocked:function(Rt){B=Rt},setClear:function(Rt){Tt!==Rt&&(Tt=Rt,it&&(Rt=1-Rt),n.clearDepth(Rt))},reset:function(){B=!1,dt=null,vt=null,Tt=null,it=!1}}}function s(){let B=!1,it=null,dt=null,vt=null,Tt=null,Rt=null,$t=null,pt=null,ne=null;return{setTest:function(Ht){B||(Ht?V(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(Ht){it!==Ht&&!B&&(n.stencilMask(Ht),it=Ht)},setFunc:function(Ht,Ct,oe){(dt!==Ht||vt!==Ct||Tt!==oe)&&(n.stencilFunc(Ht,Ct,oe),dt=Ht,vt=Ct,Tt=oe)},setOp:function(Ht,Ct,oe){(Rt!==Ht||$t!==Ct||pt!==oe)&&(n.stencilOp(Ht,Ct,oe),Rt=Ht,$t=Ct,pt=oe)},setLocked:function(Ht){B=Ht},setClear:function(Ht){ne!==Ht&&(n.clearStencil(Ht),ne=Ht)},reset:function(){B=!1,it=null,dt=null,vt=null,Tt=null,Rt=null,$t=null,pt=null,ne=null}}}let r=new e,a=new i,l=new s,o={},c=new WeakMap,h={},f={},u={},m=new WeakMap,g=[],x=null,d=!1,p=null,_=null,w=null,M=null,E=null,S=null,v=null,b=new xe(0,0,0),P=0,T=!1,I=null,L=null,D=null,H=null,q=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ot=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(z)[1]),J=ot>=1):z.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),J=ot>=2);let R=null,N={},G=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),y=new ie().fromArray(G),k=new ie().fromArray(nt);function U(B,it,dt,vt){let Tt=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(B,Rt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<dt;$t++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,vt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(it+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Rt}let O={};O[n.TEXTURE_2D]=U(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=U(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=U(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=U(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),V(n.DEPTH_TEST),a.setFunc(Jr),Qt(!1),Ue(Yh),V(n.CULL_FACE),Kt(_i);function V(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function $(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function lt(B,it){return B===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===it&&u[n.READ_FRAMEBUFFER]===it?!1:(n.bindFramebuffer(n.FRAMEBUFFER,it),u[n.DRAW_FRAMEBUFFER]=it,u[n.READ_FRAMEBUFFER]=it,!0):u[B]===it?!1:(n.bindFramebuffer(B,it),u[B]=it,!0)}function st(B){return B===n.FRAMEBUFFER&&(B=n.DRAW_FRAMEBUFFER),u[B]||null}function xt(B,it){let dt=g,vt=!1;if(B){dt=m.get(it),dt===void 0&&(dt=[],m.set(it,dt));let Tt=B.textures;if(dt.length!==Tt.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,$t=Tt.length;Rt<$t;Rt++)dt[Rt]=n.COLOR_ATTACHMENT0+Rt;dt.length=Tt.length,vt=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,vt=!0);vt&&n.drawBuffers(dt)}function Lt(B){return x!==B?(n.useProgram(B),x=B,!0):!1}let Dt={[gr]:n.FUNC_ADD,[wd]:n.FUNC_SUBTRACT,[Sd]:n.FUNC_REVERSE_SUBTRACT};Dt[Ed]=n.MIN,Dt[Hl]=n.MAX;let Gt={[Jn]:n.ZERO,[Fe]:n.ONE,[Td]:n.SRC_COLOR,[Ja]:n.SRC_ALPHA,[Ld]:n.SRC_ALPHA_SATURATE,[Pd]:n.DST_COLOR,[Rd]:n.DST_ALPHA,[Ad]:n.ONE_MINUS_SRC_COLOR,[ni]:n.ONE_MINUS_SRC_ALPHA,[Id]:n.ONE_MINUS_DST_COLOR,[Cd]:n.ONE_MINUS_DST_ALPHA,[Dd]:n.CONSTANT_COLOR,[Fd]:n.ONE_MINUS_CONSTANT_COLOR,[Nd]:n.CONSTANT_ALPHA,[Ud]:n.ONE_MINUS_CONSTANT_ALPHA};function Kt(B,it,dt,vt,Tt,Rt,$t,pt,ne,Ht){if(B===_i){d===!0&&($(n.BLEND),d=!1);return}if(d===!1&&(V(n.BLEND),d=!0),B!==hn){if(B!==p||Ht!==T){if((_!==gr||E!==gr)&&(n.blendEquation(n.FUNC_ADD),_=gr,E=gr),Ht)switch(B){case oa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zh:n.blendFunc(n.ONE,n.ONE);break;case Jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",B);break}else switch(B){case oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jh:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",B);break}w=null,M=null,S=null,v=null,b.set(0,0,0),P=0,p=B,T=Ht}return}Tt=Tt||it,Rt=Rt||dt,$t=$t||vt,(it!==_||Tt!==E)&&(n.blendEquationSeparate(Dt[it],Dt[Tt]),_=it,E=Tt),(dt!==w||vt!==M||Rt!==S||$t!==v)&&(n.blendFuncSeparate(Gt[dt],Gt[vt],Gt[Rt],Gt[$t]),w=dt,M=vt,S=Rt,v=$t),(pt.equals(b)===!1||ne!==P)&&(n.blendColor(pt.r,pt.g,pt.b,ne),b.copy(pt),P=ne),p=B,T=!1}function Nt(B,it){B.side===cn?$(n.CULL_FACE):V(n.CULL_FACE);let dt=B.side===Zn;it&&(dt=!dt),Qt(dt),B.blending===oa&&B.transparent===!1?Kt(_i):Kt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let vt=B.stencilWrite;l.setTest(vt),vt&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),rn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(B){I!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),I=B)}function Ue(B){B!==yd?(V(n.CULL_FACE),B!==L&&(B===Yh?n.cullFace(n.BACK):B===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),L=B}function ce(B){B!==D&&(J&&n.lineWidth(B),D=B)}function rn(B,it,dt){B?(V(n.POLYGON_OFFSET_FILL),(H!==it||q!==dt)&&(H=it,q=dt,a.getReversed()&&(it=-it,dt=-dt),n.polygonOffset(it,dt))):$(n.POLYGON_OFFSET_FILL)}function Le(B){B?V(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function pn(B){B===void 0&&(B=n.TEXTURE0+Y-1),R!==B&&(n.activeTexture(B),R=B)}function X(B,it,dt){dt===void 0&&(R===null?dt=n.TEXTURE0+Y-1:dt=R);let vt=N[dt];vt===void 0&&(vt={type:void 0,texture:void 0},N[dt]=vt),(vt.type!==B||vt.texture!==it)&&(R!==dt&&(n.activeTexture(dt),R=dt),n.bindTexture(B,it||O[B]),vt.type=B,vt.texture=it)}function gi(){let B=N[R];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ve(){try{n.compressedTexImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function Ge(){try{n.compressedTexImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function Mt(){try{n.texSubImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function mn(){try{n.texSubImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function F(){try{n.texStorage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function A(){try{n.texStorage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function K(){try{n.texImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function ft(){try{n.texImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function ht(B){return f[B]!==void 0?f[B]:n.getParameter(B)}function _t(B,it){f[B]!==it&&(n.pixelStorei(B,it),f[B]=it)}function bt(B){y.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),y.copy(B))}function rt(B){k.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),k.copy(B))}function at(B,it){let dt=c.get(it);dt===void 0&&(dt=new WeakMap,c.set(it,dt));let vt=dt.get(B);vt===void 0&&(vt=n.getUniformBlockIndex(it,B.name),n.uniformBlockBinding(it,vt,vt),dt.set(B,vt))}function yt(B,it,dt){let Tt=c.get(it).get(B);o[Tt]!==dt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,dt),o[Tt]=dt)}function Ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},R=null,N={},u={},o={},m=new WeakMap,g=[],x=null,d=!1,p=null,_=null,w=null,M=null,E=null,S=null,v=null,b=new xe(0,0,0),P=0,T=!1,I=null,L=null,D=null,H=null,q=null,y.set(0,0,n.canvas.width,n.canvas.height),k.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:V,disable:$,bindFramebuffer:lt,getBoundFramebuffer:st,drawBuffers:xt,useProgram:Lt,setBlending:Kt,setMaterial:Nt,setFlipSided:Qt,setCullFace:Ue,setLineWidth:ce,setPolygonOffset:rn,setScissorTest:Le,activeTexture:pn,bindTexture:X,unbindTexture:gi,compressedTexImage2D:Ve,compressedTexImage3D:Ge,texImage2D:K,texImage3D:ft,pixelStorei:_t,getParameter:ht,updateUBOMapping:at,uniformBlockBinding:yt,texStorage2D:F,texStorage3D:A,texSubImage2D:Mt,texSubImage3D:mn,compressedTexSubImage2D:Xt,compressedTexSubImage3D:te,scissor:bt,viewport:rt,reset:Ut}}function Z_(n,t,e,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,f=new Set,u,m=new WeakMap,g=new Set,x=new FinalizationRegistry(F=>g.delete(F)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,A){return d?new OffscreenCanvas(F,A):Na("canvas")}function _(F,A,K){let ft=1,ht=te(F);if((ht.width>K||ht.height>K)&&(ft=K/Math.max(ht.width,ht.height)),ft<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let _t=Math.floor(ft*ht.width),bt=Math.floor(ft*ht.height);u===void 0&&(u=p(_t,bt));let rt=A?p(_t,bt):u;return rt.width=_t,rt.height=bt,rt.getContext("2d").drawImage(F,0,0,_t,bt),Yt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+_t+"x"+bt+")."),rt}else return"data"in F&&Yt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),F;return F}function w(F){return F.type===Mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function M(F){n.generateMipmap(F)}function E(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(F,A,K,ft,ht,_t=!1){if(F!==null){if(n[F]!==void 0)return n[F];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let bt;ft&&(bt=t.get("EXT_texture_norm16"),bt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=A;if(A===n.RED&&(K===n.FLOAT&&(rt=n.R32F),K===n.HALF_FLOAT&&(rt=n.R16F),K===n.UNSIGNED_BYTE&&(rt=n.R8),K===n.UNSIGNED_SHORT&&bt&&(rt=bt.R16_EXT),K===n.SHORT&&bt&&(rt=bt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(rt=n.R8UI),K===n.UNSIGNED_SHORT&&(rt=n.R16UI),K===n.UNSIGNED_INT&&(rt=n.R32UI),K===n.BYTE&&(rt=n.R8I),K===n.SHORT&&(rt=n.R16I),K===n.INT&&(rt=n.R32I)),A===n.RG&&(K===n.FLOAT&&(rt=n.RG32F),K===n.HALF_FLOAT&&(rt=n.RG16F),K===n.UNSIGNED_BYTE&&(rt=n.RG8),K===n.UNSIGNED_SHORT&&bt&&(rt=bt.RG16_EXT),K===n.SHORT&&bt&&(rt=bt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(rt=n.RG8UI),K===n.UNSIGNED_SHORT&&(rt=n.RG16UI),K===n.UNSIGNED_INT&&(rt=n.RG32UI),K===n.BYTE&&(rt=n.RG8I),K===n.SHORT&&(rt=n.RG16I),K===n.INT&&(rt=n.RG32I)),A===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),K===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),K===n.UNSIGNED_INT&&(rt=n.RGB32UI),K===n.BYTE&&(rt=n.RGB8I),K===n.SHORT&&(rt=n.RGB16I),K===n.INT&&(rt=n.RGB32I)),A===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),K===n.UNSIGNED_INT&&(rt=n.RGBA32UI),K===n.BYTE&&(rt=n.RGBA8I),K===n.SHORT&&(rt=n.RGBA16I),K===n.INT&&(rt=n.RGBA32I)),A===n.RGB&&(K===n.UNSIGNED_SHORT&&bt&&(rt=bt.RGB16_EXT),K===n.SHORT&&bt&&(rt=bt.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),A===n.RGBA){let at=_t?Da:ge.getTransfer(ht);K===n.FLOAT&&(rt=n.RGBA32F),K===n.HALF_FLOAT&&(rt=n.RGBA16F),K===n.UNSIGNED_BYTE&&(rt=at===Ae?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&bt&&(rt=bt.RGBA16_EXT),K===n.SHORT&&bt&&(rt=bt.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(F,A){let K;return F?A===null||A===hi||A===xr?K=n.DEPTH24_STENCIL8:A===Mi?K=n.DEPTH32F_STENCIL8:A===la&&(K=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hi||A===xr?K=n.DEPTH_COMPONENT24:A===Mi?K=n.DEPTH_COMPONENT32F:A===la&&(K=n.DEPTH_COMPONENT16),K}function b(F,A){return w(F)===!0||F.isFramebufferTexture&&F.minFilter!==$e&&F.minFilter!==Ce?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function P(F){let A=new WeakRef(F);i.get(F).__ref=A,g.add(A),x.register(F,A,A)}function T(F){let A=i.get(F).__ref;A!==void 0&&(g.delete(A),x.unregister(A))}function I(F){D(F.target)}function L(F){H(F.target)}function D(F){F.removeEventListener("dispose",I),T(F),Y(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function H(F){F.removeEventListener("dispose",L),T(F),ot(F)}function q(){for(let F of g){let A=F.deref();A!==void 0&&(A.isRenderTarget===!0?H(A):D(A))}g.clear(),f.clear()}function Y(F){let A=i.get(F);if(A.__webglInit===void 0)return;let K=F.source,ft=m.get(K);if(ft){let ht=ft[A.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&J(F),Object.keys(ft).length===0&&m.delete(K)}i.remove(F)}function J(F){let A=i.get(F);n.deleteTexture(A.__webglTexture);let K=F.source,ft=m.get(K);delete ft[A.__cacheKey],a.memory.textures--}function ot(F){let A=i.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();let K=F.depthTexture;if(K&&K.renderTarget===F&&D(K),F.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(A.__webglFramebuffer[ht]))for(let _t=0;_t<A.__webglFramebuffer[ht].length;_t++)n.deleteFramebuffer(A.__webglFramebuffer[ht][_t]);else n.deleteFramebuffer(A.__webglFramebuffer[ht]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ht])}else{if(Array.isArray(A.__webglFramebuffer))for(let ht=0;ht<A.__webglFramebuffer.length;ht++)n.deleteFramebuffer(A.__webglFramebuffer[ht]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ht=0;ht<A.__webglColorRenderbuffer.length;ht++)A.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ht]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ft=F.textures;for(let ht=0,_t=ft.length;ht<_t;ht++){let bt=i.get(ft[ht]);bt.__webglTexture&&(n.deleteTexture(bt.__webglTexture),a.memory.textures--),i.remove(ft[ht])}i.remove(F)}let z=0;function R(){z=0}function N(){return z}function G(F){z=F}function nt(){let F=z;return F>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,F}function y(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function k(F,A){let K=i.get(F);if(F.isVideoTexture&&mn(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&K.__version!==F.version){let ft=F.image;if(ft===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(K,F,A);return}}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+A)}function U(F,A){let K=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){Kt(K,F,A);return}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+A)}function O(F,A){let K=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){Kt(K,F,A);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+A)}function V(F,A){let K=i.get(F);if(F.version>0&&K.__version!==F.version){Nt(K,F,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+A)}let $={[qi]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[_l]:n.MIRRORED_REPEAT},lt={[$e]:n.NEAREST,[Vl]:n.NEAREST_MIPMAP_NEAREST,[ou]:n.NEAREST_MIPMAP_LINEAR,[Ce]:n.LINEAR,[Od]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},st={[Gd]:n.NEVER,[vu]:n.ALWAYS,[Wd]:n.LESS,[gu]:n.LEQUAL,[qd]:n.EQUAL,[xu]:n.GEQUAL,[Xd]:n.GREATER,[$d]:n.NOTEQUAL};function xt(F,A){let K=A.magFilter,ft=A.minFilter;if(A.type===Mi&&A.format!==Xi&&A.format!==Ki&&t.has("OES_texture_float_linear")===!1&&((K!==$e||ft!==$e&&ft!==Vl)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=$e,ft=ft!==$e&&ft!==Ce&&A.mipmaps.length>0?Vl:$e),n.texParameteri(F,n.TEXTURE_WRAP_S,$[A.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,$[A.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,$[A.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,lt[K]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,lt[ft]),A.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,st[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$e||A.minFilter!==ou&&A.minFilter!==Kn||A.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Lt(F,A){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",I),P(A));let ft=A.source,ht=m.get(ft);ht===void 0&&(ht={},m.set(ft,ht));let _t=y(A);if(_t!==F.__cacheKey){ht[_t]===void 0&&(ht[_t]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ht[_t].usedTimes++;let bt=ht[F.__cacheKey];bt!==void 0&&(ht[F.__cacheKey].usedTimes--,bt.usedTimes===0&&J(A)),F.__cacheKey=_t,F.__webglTexture=ht[_t].texture}return K}function Dt(F,A,K){return Math.floor(Math.floor(F/K)/A)}function Gt(F,A,K,ft){let _t=F.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,K,ft,A.data);else{_t.sort((Ut,B)=>Ut.start-B.start);let bt=0;for(let Ut=1;Ut<_t.length;Ut++){let B=_t[bt],it=_t[Ut],dt=B.start+B.count,vt=Dt(it.start,A.width,4),Tt=Dt(B.start,A.width,4);it.start<=dt+1&&vt===Tt&&Dt(it.start+it.count-1,A.width,4)===vt?B.count=Math.max(B.count,it.start+it.count-B.start):(++bt,_t[bt]=it)}_t.length=bt+1;let rt=e.getParameter(n.UNPACK_ROW_LENGTH),at=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Ut=0,B=_t.length;Ut<B;Ut++){let it=_t[Ut],dt=Math.floor(it.start/4),vt=Math.ceil(it.count/4),Tt=dt%A.width,Rt=Math.floor(dt/A.width),$t=vt,pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(n.TEXTURE_2D,0,Tt,Rt,$t,pt,K,ft,A.data)}F.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,rt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,at),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function Kt(F,A,K){let ft=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ft=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ft=n.TEXTURE_3D);let ht=Lt(F,A),_t=A.source;e.bindTexture(ft,F.__webglTexture,n.TEXTURE0+K);let bt=i.get(_t);if(_t.version!==bt.__version||ht===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let pt=ge.getPrimaries(ge.workingColorSpace),ne=A.colorSpace===bs?null:ge.getPrimaries(A.colorSpace),Ht=A.colorSpace===bs||pt===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let at=_(A.image,!1,s.maxTextureSize);at=Xt(A,at);let yt=r.convert(A.format,A.colorSpace),Ut=r.convert(A.type),B=S(A.internalFormat,yt,Ut,A.normalized,A.colorSpace,A.isVideoTexture);xt(ft,A);let it,dt=A.mipmaps,vt=A.isVideoTexture!==!0,Tt=bt.__version===void 0||ht===!0,Rt=_t.dataReady,$t=b(A,at);if(A.isDepthTexture)B=v(A.format===Ki,A.type),Tt&&(vt?e.texStorage2D(n.TEXTURE_2D,1,B,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,B,at.width,at.height,0,yt,Ut,null));else if(A.isDataTexture)if(dt.length>0){vt&&Tt&&e.texStorage2D(n.TEXTURE_2D,$t,B,dt[0].width,dt[0].height);for(let pt=0,ne=dt.length;pt<ne;pt++)it=dt[pt],vt?Rt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,it.width,it.height,yt,Ut,it.data):e.texImage2D(n.TEXTURE_2D,pt,B,it.width,it.height,0,yt,Ut,it.data);A.generateMipmaps=!1}else vt?(Tt&&e.texStorage2D(n.TEXTURE_2D,$t,B,at.width,at.height),Rt&&Gt(A,at,yt,Ut)):e.texImage2D(n.TEXTURE_2D,0,B,at.width,at.height,0,yt,Ut,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){vt&&Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,B,dt[0].width,dt[0].height,at.depth);for(let pt=0,ne=dt.length;pt<ne;pt++)if(it=dt[pt],A.format!==tn)if(yt!==null)if(vt){if(Rt)if(A.layerUpdates.size>0){let Ht=Su(it.width,it.height,A.format,A.type);for(let Ct of A.layerUpdates){let oe=it.data.subarray(Ct*Ht/it.data.BYTES_PER_ELEMENT,(Ct+1)*Ht/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Ct,it.width,it.height,1,yt,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,it.width,it.height,at.depth,yt,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,B,it.width,it.height,at.depth,0,it.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,it.width,it.height,at.depth,yt,Ut,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,B,it.width,it.height,at.depth,0,yt,Ut,it.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{vt&&Tt&&e.texStorage2D(n.TEXTURE_2D,$t,B,dt[0].width,dt[0].height);for(let pt=0,ne=dt.length;pt<ne;pt++)it=dt[pt],A.format!==tn?yt!==null?vt?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,it.width,it.height,yt,it.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,B,it.width,it.height,0,it.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Rt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,it.width,it.height,yt,Ut,it.data):e.texImage2D(n.TEXTURE_2D,pt,B,it.width,it.height,0,yt,Ut,it.data)}else if(A.isDataArrayTexture)if(vt){if(Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,B,at.width,at.height,at.depth),Rt)if(A.layerUpdates.size>0){let pt=Su(at.width,at.height,A.format,A.type);for(let ne of A.layerUpdates){let Ht=at.data.subarray(ne*pt/at.data.BYTES_PER_ELEMENT,(ne+1)*pt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,at.width,at.height,1,yt,Ut,Ht)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,yt,Ut,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,B,at.width,at.height,at.depth,0,yt,Ut,at.data);else if(A.isData3DTexture)vt?(Tt&&e.texStorage3D(n.TEXTURE_3D,$t,B,at.width,at.height,at.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,yt,Ut,at.data)):e.texImage3D(n.TEXTURE_3D,0,B,at.width,at.height,at.depth,0,yt,Ut,at.data);else if(A.isFramebufferTexture){if(Tt)if(vt)e.texStorage2D(n.TEXTURE_2D,$t,B,at.width,at.height);else{let pt=at.width,ne=at.height;for(let Ht=0;Ht<$t;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,B,pt,ne,0,yt,Ut,null),pt>>=1,ne>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let pt=n.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==pt){pt.appendChild(at),f.add(A),pt.onpaint=oe=>{let an=oe.changedElements;for(let Ri of f)an.includes(Ri.image)&&(Ri.needsUpdate=!0)},pt.requestPaint();return}let ne;try{ne=pt.getElementImageDefaultSize(at)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;pt.requestPaint();return}let Ht=Math.ceil(ne.width),Ct=Math.ceil(ne.height);if(Ht===0||Ct===0)return;(Tt||F.__width!==Ht||F.__height!==Ct)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ht,Ct,0,n.RGBA,n.UNSIGNED_BYTE,null),F.__width=Ht,F.__height=Ct),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,at,{width:Ht,height:Ct}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(dt.length>0){if(vt&&Tt){let pt=te(dt[0]);e.texStorage2D(n.TEXTURE_2D,$t,B,pt.width,pt.height)}for(let pt=0,ne=dt.length;pt<ne;pt++)it=dt[pt],vt?Rt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,yt,Ut,it):e.texImage2D(n.TEXTURE_2D,pt,B,yt,Ut,it);A.generateMipmaps=!1}else if(vt){if(Tt){let pt=te(at);e.texStorage2D(n.TEXTURE_2D,$t,B,pt.width,pt.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Ut,at)}else e.texImage2D(n.TEXTURE_2D,0,B,yt,Ut,at);w(A)&&A.mipmapsAutoUpdate===!0&&M(ft),bt.__version=_t.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Nt(F,A,K){if(A.image.length!==6)return;let ft=Lt(F,A),ht=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+K);let _t=i.get(ht);if(ht.version!==_t.__version||ft===!0){e.activeTexture(n.TEXTURE0+K);let bt=ge.getPrimaries(ge.workingColorSpace),rt=A.colorSpace===bs?null:ge.getPrimaries(A.colorSpace),at=A.colorSpace===bs||bt===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let yt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ut=A.image[0]&&A.image[0].isDataTexture,B=[];for(let Ct=0;Ct<6;Ct++)!yt&&!Ut?B[Ct]=_(A.image[Ct],!0,s.maxCubemapSize):B[Ct]=Ut?A.image[Ct].image:A.image[Ct],B[Ct]=Xt(A,B[Ct]);let it=B[0],dt=r.convert(A.format,A.colorSpace),vt=r.convert(A.type),Tt=S(A.internalFormat,dt,vt,A.normalized,A.colorSpace),Rt=A.isVideoTexture!==!0,$t=_t.__version===void 0||ft===!0,pt=ht.dataReady,ne=b(A,it);xt(n.TEXTURE_CUBE_MAP,A);let Ht;if(A.isDepthTexture){if(Tt=v(A.format===Ki,A.type),$t)if(Rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Tt,it.width,it.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Tt,it.width,it.height,0,dt,vt,null)}else if(yt){Rt&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,Tt,it.width,it.height);for(let Ct=0;Ct<6;Ct++){Ht=B[Ct].mipmaps;for(let oe=0;oe<Ht.length;oe++){let an=Ht[oe];A.format!==tn?dt!==null?Rt?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,0,0,an.width,an.height,dt,an.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,Tt,an.width,an.height,0,an.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,0,0,an.width,an.height,dt,vt,an.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,Tt,an.width,an.height,0,dt,vt,an.data)}}}else{if(Ht=A.mipmaps,Rt&&$t){Ht.length>0&&ne++;let Ct=te(B[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,Tt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ut){Rt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,B[Ct].width,B[Ct].height,dt,vt,B[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Tt,B[Ct].width,B[Ct].height,0,dt,vt,B[Ct].data);for(let oe=0;oe<Ht.length;oe++){let Ri=Ht[oe].image[Ct].image;Rt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,0,0,Ri.width,Ri.height,dt,vt,Ri.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,Tt,Ri.width,Ri.height,0,dt,vt,Ri.data)}}else{Rt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,dt,vt,B[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Tt,dt,vt,B[Ct]);for(let oe=0;oe<Ht.length;oe++){let an=Ht[oe];Rt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,0,0,dt,vt,an.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,Tt,dt,vt,an.image[Ct])}}}w(A)&&A.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),_t.__version=ht.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Qt(F,A,K,ft,ht,_t){let bt=r.convert(K.format,K.colorSpace),rt=r.convert(K.type),at=S(K.internalFormat,bt,rt,K.normalized,K.colorSpace),yt=i.get(A),Ut=i.get(K);if(Ut.__renderTarget=A,!yt.__hasExternalTextures){let B=Math.max(1,A.width>>_t),it=Math.max(1,A.height>>_t);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,_t,at,B,it,A.depth,0,bt,rt,null):e.texImage2D(ht,_t,at,B,it,0,bt,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),Mt(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,ht,Ut.__webglTexture,0,Ge(A)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ft,ht,Ut.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(F,A,K){if(n.bindRenderbuffer(n.RENDERBUFFER,F),A.depthBuffer){let ft=A.depthTexture,ht=ft&&ft.isDepthTexture?ft.type:null,_t=v(A.stencilBuffer,ht),bt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Mt(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(A),_t,A.width,A.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(A),_t,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,_t,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,F)}else{let ft=A.textures;for(let ht=0;ht<ft.length;ht++){let _t=ft[ht],bt=r.convert(_t.format,_t.colorSpace),rt=r.convert(_t.type),at=S(_t.internalFormat,bt,rt,_t.normalized,_t.colorSpace);Mt(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(A),at,A.width,A.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(A),at,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,at,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(F,A,K){let ft=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=i.get(A.depthTexture);ht.__renderTarget=A;let _t=ft?A.depthTexture.image[0]:A.depthTexture.image;(!ht.__webglTexture||_t.width!==A.width||_t.height!==A.height)&&(_t.width=A.width,_t.height=A.height,A.depthTexture.needsUpdate=!0),ft?V(A.depthTexture,0):k(A.depthTexture,0);let bt=ht.__webglTexture,rt=Ge(A),at=ft?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,yt=A.depthTexture.format===Ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Xi)Mt(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,at,bt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,at,bt,0);else if(A.depthTexture.format===Ki)Mt(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,at,bt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,at,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rn(F){let A=i.get(F),K=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let ft=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ft){let ht=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ft.removeEventListener("dispose",ht)};ft.addEventListener("dispose",ht),A.__depthDisposeCallback=ht}A.__boundDepthTexture=ft}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let ft=0;ft<6;ft++)ce(A.__webglFramebuffer[ft],F,ft);else F.texture.mipmaps.length>0?ce(A.__webglFramebuffer[0],F,0):ce(A.__webglFramebuffer,F,0);else if(K){A.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ft]),A.__webglDepthbuffer[ft]===void 0)A.__webglDepthbuffer[ft]=n.createRenderbuffer(),Ue(A.__webglDepthbuffer[ft],F,!1);else{let ht=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer[ft];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,_t)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Ue(A.__webglDepthbuffer,F,!1);else{let ht=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,_t)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(F,A,K){let ft=i.get(F);A!==void 0&&Qt(ft.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&rn(F)}function pn(F){let A=F.texture,K=i.get(F),ft=i.get(A);F.addEventListener("dispose",L),P(F);let ht=F.textures,_t=F.isWebGLCubeRenderTarget===!0,bt=ht.length>1;if(bt||(ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture()),ft.__version=A.version,a.memory.textures++),_t){K.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(A.mipmaps.length>0){K.__webglFramebuffer[rt]=[];for(let at=0;at<A.mipmaps.length;at++)K.__webglFramebuffer[rt][at]=n.createFramebuffer()}else K.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let rt=0;rt<A.mipmaps.length;rt++)K.__webglFramebuffer[rt]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(bt)for(let rt=0,at=ht.length;rt<at;rt++){let yt=i.get(ht[rt]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&Mt(F)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let rt=0;rt<ht.length;rt++){let at=ht[rt];K.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[rt]);let yt=r.convert(at.format,at.colorSpace),Ut=r.convert(at.type),B=S(at.internalFormat,yt,Ut,at.normalized,at.colorSpace,F.isXRRenderTarget===!0),it=Ge(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,B,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,K.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(K.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),xt(n.TEXTURE_CUBE_MAP,A);for(let rt=0;rt<6;rt++)if(A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)Qt(K.__webglFramebuffer[rt][at],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else Qt(K.__webglFramebuffer[rt],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);w(A)?M(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let rt=0,at=ht.length;rt<at;rt++){let yt=ht[rt],Ut=i.get(yt),B=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(B=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(B,Ut.__webglTexture),xt(B,yt),Qt(K.__webglFramebuffer,F,yt,n.COLOR_ATTACHMENT0+rt,B,0),w(yt)&&M(B)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(rt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,ft.__webglTexture),xt(rt,A),A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)Qt(K.__webglFramebuffer[at],F,A,n.COLOR_ATTACHMENT0,rt,at);else Qt(K.__webglFramebuffer,F,A,n.COLOR_ATTACHMENT0,rt,0);w(A)?M(rt):A.mipmaps.length>0&&n.texParameteri(rt,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&rn(F)}function X(F){let A=F.textures;for(let K=0,ft=A.length;K<ft;K++){let ht=A[K];if(w(ht)&&ht.mipmapsAutoUpdate===!0){let _t=E(F),bt=i.get(ht).__webglTexture;e.bindTexture(_t,bt),M(_t),e.unbindTexture()}}}let gi=[];function Ve(F){if(F.samples>0){if(Mt(F)===!1){let A=F.textures,K=F.width,ft=F.height,ht=n.COLOR_BUFFER_BIT,_t=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(F),rt=A.length>1;if(rt)for(let yt=0;yt<A.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let yt=0;yt<A.length;yt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let Ut=i.get(A[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ut,0)}n.blitFramebuffer(0,0,K,ft,0,0,K,ft,ht,n.NEAREST),o===!0&&(gi.length=0,gi.push(n.COLOR_ATTACHMENT0+yt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&gi.push(_t),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let yt=0;yt<A.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let Ut=i.get(A[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&o){let A=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ge(F){return Math.min(s.maxSamples,F.samples)}function Mt(F){let A=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function mn(F){let A=a.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function Xt(F,A){let K=F.colorSpace,ft=F.format,ht=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==fr&&K!==bs&&(ge.getTransfer(K)===Ae?(ft!==tn||ht!==ci)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",K)),A}function te(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=R,this.getTextureUnits=N,this.setTextureUnits=G,this.setTexture2D=k,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=V,this.rebindTextures=Le,this.setupRenderTarget=pn,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=rn,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=Mt,this.dispose=q}function J_(n,t){function e(i,s=bs){let r,a=ge.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lu)return n.BYTE;if(i===cu)return n.SHORT;if(i===la)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===Pn)return n.HALF_FLOAT;if(i===fu)return n.ALPHA;if(i===du)return n.RGB;if(i===tn)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===pu)return n.RED;if(i===Xl)return n.RED_INTEGER;if(i===Qn)return n.RG;if(i===$l)return n.RG_INTEGER;if(i===Yl)return n.RGBA_INTEGER;if(i===ja||i===to||i===eo||i===no)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===Jl||i===Kl||i===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===tc||i===ec||i===nc||i===ic||i===io||i===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===tc)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nc)return r.COMPRESSED_R11_EAC;if(i===ic)return r.COMPRESSED_SIGNED_R11_EAC;if(i===io)return r.COMPRESSED_RG11_EAC;if(i===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_c||i===yc||i===Mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_c)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bc||i===wc||i===so||i===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,Fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ve({vertexShader:K_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new We(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends $i{constructor(t,e){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,m=null,g=null,x=typeof XRWebGLBinding<"u",d=new Fu,p={},_=e.getContextAttributes(),w=null,M=null,E=[],S=[],v=new Wt,b=null,P=null,T=new On;T.viewport=new ie;let I=new On;I.viewport=new ie;let L=[T,I],D=new Bl,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(y){let k=E[y];return k===void 0&&(k=new ea,E[y]=k),k.getTargetRaySpace()},this.getControllerGrip=function(y){let k=E[y];return k===void 0&&(k=new ea,E[y]=k),k.getGripSpace()},this.getHand=function(y){let k=E[y];return k===void 0&&(k=new ea,E[y]=k),k.getHandSpace()};function Y(y){let k=S.indexOf(y.inputSource);if(k===-1)return;let U=E[k];U!==void 0&&(U.update(y.inputSource,y.frame,c||a),U.dispatchEvent({type:y.type,data:y.inputSource}))}function J(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ot);for(let y=0;y<E.length;y++){let k=S[y];k!==null&&(S[y]=null,E[y].disconnect(k))}H=null,q=null,d.reset();for(let y in p)delete p[y];if(t.setRenderTarget(w),m=null,u=null,f=null,s=null,M=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),P!==null){let y=P.camera;y.fov=P.fov,y.zoom=P.zoom,y.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(y){r=y,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(y){l=y,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(y){c=y},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(y){if(s=y,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ot),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,O=null,V=null;_.depth&&(V=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,U=_.stencil?Ki:Xi,O=_.stencil?xr:hi);let $={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer($),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new je(u.textureWidth,u.textureHeight,{format:tn,type:ci,depthTexture:new Ni(u.textureWidth,u.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let U={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,U),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new je(m.framebufferWidth,m.framebufferHeight,{format:tn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ot(y){for(let k=0;k<y.removed.length;k++){let U=y.removed[k],O=S.indexOf(U);O>=0&&(S[O]=null,E[O].disconnect(U))}for(let k=0;k<y.added.length;k++){let U=y.added[k],O=S.indexOf(U);if(O===-1){for(let $=0;$<E.length;$++)if($>=S.length){S.push(U),O=$;break}else if(S[$]===null){S[$]=U,O=$;break}if(O===-1)break}let V=E[O];V&&V.connect(U)}}function z(y,k){k===null?y.matrixWorld.copy(y.matrix):y.matrixWorld.multiplyMatrices(k.matrixWorld,y.matrix),y.matrixWorldInverse.copy(y.matrixWorld).invert()}this.updateCamera=function(y){if(s===null)return;let k=y.near,U=y.far;d.texture!==null&&(d.depthNear>0&&(k=d.depthNear),d.depthFar>0&&(U=d.depthFar)),D.near=I.near=T.near=k,D.far=I.far=T.far=U,(H!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,q=D.far),D.layers.mask=y.layers.mask|6,T.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let O=y.parent,V=D.cameras;z(D,O);for(let $=0;$<V.length;$++)z(V[$],O);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&y.isPerspectiveCamera&&(P={camera:y,fov:y.fov,zoom:y.zoom}),R(y,D,O)};function R(y,k,U){U===null?y.matrix.copy(k.matrixWorld):(y.matrix.copy(U.matrixWorld),y.matrix.invert(),y.matrix.multiply(k.matrixWorld)),y.matrix.decompose(y.position,y.quaternion,y.scale),y.updateMatrixWorld(!0),y.projectionMatrix.copy(k.projectionMatrix),y.projectionMatrixInverse.copy(k.projectionMatrixInverse),y.isPerspectiveCamera&&(y.fov=Ml*2*Math.atan(1/y.projectionMatrix.elements[5]),y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return o},this.setFoveation=function(y){o=y,u!==null&&(u.fixedFoveation=y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(y){return p[y]};let N=null;function G(y,k){if(h=k.getViewerPose(c||a),g=k,h!==null){let U=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let O=!1;U.length!==D.cameras.length&&(D.cameras.length=0,O=!0);for(let st=0;st<U.length;st++){let xt=U[st],Lt=null;if(m!==null)Lt=m.getViewport(xt);else{let Gt=f.getViewSubImage(u,xt);Lt=Gt.viewport,st===0&&(t.setRenderTargetTextures(M,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(M))}let Dt=L[st];Dt===void 0&&(Dt=new On,Dt.layers.enable(st),Dt.viewport=new ie,L[st]=Dt),Dt.matrix.fromArray(xt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(xt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),st===0&&(D.matrix.copy(Dt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),O===!0&&D.cameras.push(Dt)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let st=f.getDepthInformation(U[0]);st&&st.isValid&&st.texture&&d.init(st,s.renderState)}if(V&&V.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let st=0;st<U.length;st++){let xt=U[st].camera;if(xt){let Lt=p[xt];Lt||(Lt=new Wa,p[xt]=Lt);let Dt=f.getCameraImage(xt);Lt.sourceTexture=Dt}}}}for(let U=0;U<E.length;U++){let O=S[U],V=E[U];O!==null&&V!==void 0&&V.update(O,k,c||a)}N&&N(y,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),g=null}let nt=new Sp;nt.setAnimationLoop(G),this.setAnimationLoop=function(y){N=y},this.dispose=function(){}}},j_=new Me,Fp=new jt;Fp.set(-1,0,0,0,1,0,0,0,1);function ty(n,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,Mu(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,_,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&m(d,p,M)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),x(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&l(d,p)):p.isPointsMaterial?o(d,p,_,w):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Zn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Zn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let _=t.get(p),w=_.envMap,M=_.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Fp),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function l(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function o(d,p,_,w){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*_,d.scale.value=w*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,_){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){let _=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ey(n,t,e,i){let s={},r={};function a(_,w){let M=w.program;i.uniformBlockBinding(_,M,s[_.id])}function l(_,w){let M=s[_.id];M===void 0&&(g(_),M=o(_),s[_.id]=M,_.addEventListener("dispose",d));let E=w.program;i.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function o(_){let w=n.createBuffer(),M=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],M=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,v=M.length;S<v;S++){let b=M[S];if(Array.isArray(b))for(let P=0,T=b.length;P<T;P++)h(b[P],S,P,E);else h(b,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,M,E){if(u(_,w,M,E)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let P=0;P<v.length;P++){let T=v[P],I=x(T,!0);f(T,_.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function f(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function u(_,w,M,E){let S=_.value,v=w+"_"+M;if(Array.isArray(S)){E[v]===void 0&&(E[v]=[]);let b=E[v],P=!1;for(let T=0;T<S.length;T++)m(S[T],b,T)===!0&&(P=!0);return P}return m(S,E,v)}function m(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{let E=w[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let w=_.uniforms,M=0,E=16;for(let v=0,b=w.length;v<b;v++){let P=Array.isArray(w[v])?w[v]:[w[v]];for(let T=0,I=P.length;T<I;T++){let L=P[T],D=Array.isArray(L.value)?L.value:[L.value],H=Array.isArray(w[v])||Array.isArray(L.value),q=M;for(let J=0,ot=D.length;J<ot;J++){let z=D[J],R=x(z,H),N=M%E,G=N%R.boundary,nt=N+G;M+=G,nt!==0&&E-nt<R.storage&&(M+=E-nt),J===0&&(q=M),M+=R.storage}let Y=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new Y((M-q)/Float32Array.BYTES_PER_ELEMENT),L.__offset=q}}let S=M%E;return S>0&&(M+=E-S),_.__size=M,_.__cache={},this}function x(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(_){let w=_.target;w.removeEventListener("dispose",d),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:p}}var ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function iy(){return Qi===null&&(Qi=new oi(ny,16,16,Qn,Pn),Qi.name="DFG_LUT",Qi.minFilter=Ce,Qi.magFilter=Ce,Qi.wrapS=ti,Qi.wrapT=ti,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var Ic=class{constructor(t={}){let{canvas:e=Zd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=ci}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=m,d=new Set([Yl,$l,Xl]),p=new Set([ci,hi,la,xr,Wl,ql]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,v=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,L=null,D=null,H=null,q=null;this._outputColorSpace=$n;let Y=0,J=0,ot=null,z=-1,R=null,N=new ie,G=new ie,nt=null,y=new xe(0),k=0,U=e.width,O=e.height,V=1,$=null,lt=null,st=new ie(0,0,U,O),xt=new ie(0,0,U,O),Lt=!1,Dt=new pr,Gt=new Tl,Kt=!1,Nt=!1,Qt=new Me,Ue=new j,ce=new ie,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function pn(){return ot===null?V:1}let X=i;function gi(C,W){return e.getContext(C,W)}let Ve,Ge,Mt,mn,Xt,te,F,A,K,ft,ht,_t,bt,rt,at,yt,Ut,B,it,dt,vt,Tt,Rt;try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),X===null){let W="webgl2";if(X=gi(W,C),X===null)throw gi(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(C){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),qt("WebGLRenderer: "+C.message),C}function $t(){Ve=new pv(X),Ve.init(),vt=new J_(X,Ve),Ge=new iv(X,Ve,t,vt),Mt=new Y_(X,Ve),Ge.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),D=X.createFramebuffer(),H=X.createFramebuffer(),q=X.createFramebuffer(),mn=new xv(X),Xt=new F_,te=new Z_(X,Ve,Mt,Xt,Ge,vt,mn),F=new dv(T),A=new gg(X),Tt=new ev(X,A),K=new mv(X,A,mn,Tt),ft=new _v(X,K,A,Tt,mn),B=new vv(X,Ge,te),at=new sv(Xt),ht=new D_(T,F,Ve,Ge,Tt,at),_t=new ty(T,Xt),bt=new U_,rt=new V_(Ve),Ut=new tv(T,F,Mt,ft,g,o),yt=new $_(T,ft,Ge),Rt=new ey(X,mn,Ge,Mt),it=new nv(X,Ve,mn),dt=new gv(X,Ve,mn),mn.programs=ht.programs,T.capabilities=Ge,T.extensions=Ve,T.properties=Xt,T.renderLists=bt,T.shadowMap=yt,T.state=Mt,T.info=mn}x!==ci&&(P=new Mv(x,e.width,e.height,l,s,r));let pt=new Nu(T,X);this.xr=pt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let C=Ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C===void 0||C===V||(V=C,this.setSize(U,O,!1))},this.getSize=function(C){return C.set(U,O)},this.setSize=function(C,W,et=!0){if(pt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,O=W,e.width=Math.floor(C*V),e.height=Math.floor(W*V),et===!0&&(e.style.width=C+"px",e.style.height=W+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(U*V,O*V).floor()},this.setDrawingBufferSize=function(C,W,et){U=C,O=W,V=et,e.width=Math.floor(C*et),e.height=Math.floor(W*et),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(x===ci){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(N)},this.getViewport=function(C){return C.copy(st)},this.setViewport=function(C,W,et,Q){C.isVector4?st.set(C.x,C.y,C.z,C.w):st.set(C,W,et,Q),Mt.viewport(N.copy(st).multiplyScalar(pn()).round())},this.getScissor=function(C){return C.copy(xt)},this.setScissor=function(C,W,et,Q){C.isVector4?xt.set(C.x,C.y,C.z,C.w):xt.set(C,W,et,Q),Mt.scissor(G.copy(xt).multiplyScalar(pn()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(C){Mt.setScissorTest(Lt=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){lt=C},this.getClearColor=function(C){return C.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,et=!0){let Q=0;if(C){let tt=!1;if(ot!==null){let wt=ot.texture.format;tt=d.has(wt)}if(tt){let wt=ot.texture.type,zt=p.has(wt),St=Ut.getClearColor(),It=Ut.getClearAlpha(),Vt=St.r,Jt=St.g,me=St.b;zt?(_[0]=Vt,_[1]=Jt,_[2]=me,_[3]=It,X.clearBufferuiv(X.COLOR,0,_)):(w[0]=Vt,w[1]=Jt,w[2]=me,w[3]=It,X.clearBufferiv(X.COLOR,0,w))}else Q|=X.COLOR_BUFFER_BIT}W&&(Q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&X.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),P!==null&&P.dispose(),Ut.dispose(),bt.dispose(),rt.dispose(),te.dispose(),Xt.dispose(),F.dispose(),ft.dispose(),K.dispose(),Tt.dispose(),Rt.dispose(),ht.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",kf),pt.removeEventListener("sessionend",Of),ir.stop()};function ne(C){C.preventDefault(),_u("WebGLRenderer: Context Lost."),I=!0}function Ht(){_u("WebGLRenderer: Context Restored."),I=!1;let C=mn.autoReset,W=yt.enabled,et=yt.autoUpdate,Q=yt.needsUpdate,tt=yt.type;$t(),mn.autoReset=C,yt.enabled=W,yt.autoUpdate=et,yt.needsUpdate=Q,yt.type=tt}function Ct(C){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function oe(C){let W=C.target;W.removeEventListener("dispose",oe),an(W)}function an(C){Ri(C),Xt.remove(C)}function Ri(C){let W=Xt.get(C).programs;W!==void 0&&(W.forEach(function(et){ht.releaseProgram(et)}),(C.isShaderMaterial||C.isNodeMaterial)&&ht.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,et,Q,tt,wt){W===null&&(W=rn);let zt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,St=Sm(C,W,et,Q,tt);Mt.setMaterial(Q,zt);let It=et.index,Vt=1;if(Q.wireframe===!0){if(It=K.getWireframeAttribute(et),It===void 0)return;Vt=2}let Jt=et.drawRange,me=et.attributes.position,Bt=Jt.start*Vt,fe=(Jt.start+Jt.count)*Vt;wt!==null&&(Bt=Math.max(Bt,wt.start*Vt),fe=Math.min(fe,(wt.start+wt.count)*Vt)),It!==null?(Bt=Math.max(Bt,0),fe=Math.min(fe,It.count)):me!=null&&(Bt=Math.max(Bt,0),fe=Math.min(fe,me.count));let Ze=fe-Bt;if(Ze<0||Ze===1/0)return;Tt.setup(tt,Q,St,et,It);let De,Re=it;if(It!==null&&(De=A.get(It),Re=dt,Re.setIndex(De)),tt.isMesh)Q.wireframe===!0?(Mt.setLineWidth(Q.wireframeLinewidth*pn()),Re.setMode(X.LINES)):Re.setMode(X.TRIANGLES);else if(tt.isLine){let Nn=Q.linewidth;Nn===void 0&&(Nn=1),Mt.setLineWidth(Nn*pn()),tt.isLineSegments?Re.setMode(X.LINES):tt.isLineLoop?Re.setMode(X.LINE_LOOP):Re.setMode(X.LINE_STRIP)}else tt.isPoints?Re.setMode(X.POINTS):tt.isSprite&&Re.setMode(X.TRIANGLES);if(tt.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))Re.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Nn=tt._multiDrawStarts,kt=tt._multiDrawCounts,Xn=tt._multiDrawCount,we=It?A.get(It).bytesPerElement:1,sr=Xt.get(Q).currentProgram.getUniforms();for(let Un=0;Un<Xn;Un++)sr.setValue(X,"_gl_DrawID",Un),Re.render(Nn[Un]/we,kt[Un])}else if(tt.isInstancedMesh)Re.renderInstances(Bt,Ze,tt.count);else if(et.isInstancedBufferGeometry){let Nn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,kt=Math.min(et.instanceCount,Nn);Re.renderInstances(Bt,Ze,kt)}else Re.render(Bt,Ze)};function zf(C,W,et,Q){L!==null&&C.isNodeMaterial&&L.setObject(Q,C),Kt===!0&&at.setState(C,et,!1),C.transparent===!0&&C.side===cn&&C.forceSinglePass===!1?(C.side=Zn,C.needsUpdate=!0,Aa(C,W,Q),C.side=Ji,C.needsUpdate=!0,Aa(C,W,Q),C.side=cn):Aa(C,W,Q)}this.compile=function(C,W,et=null){et===null&&(et=C),L!==null&&L.renderStart(C,W,et),S=rt.get(et),S.init(W),b.push(S),et.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),C!==et&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Nt=this.localClippingEnabled,Kt=at.init(this.clippingPlanes,Nt),Kt===!0&&at.setGlobalState(this.clippingPlanes,W),L!==null&&yt.render(S.state.shadowsArray,et,W);let Q=new Set;return C.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let wt=tt.material;if(wt)if(Array.isArray(wt))for(let zt=0;zt<wt.length;zt++){let St=wt[zt];zf(St,et,W,tt),Q.add(St)}else zf(wt,et,W,tt),Q.add(wt)}),S=b.pop(),L!==null&&L.renderEnd(),Q},this.compileAsync=function(C,W,et=null){let Q=this.compile(C,W,et);return new Promise(tt=>{function wt(){if(Q.forEach(function(zt){let It=Xt.get(zt).currentProgram;(It===void 0||It.isReady())&&Q.delete(zt)}),Q.size===0){tt(C);return}setTimeout(wt,10)}Ve.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let gh=null;function bm(C){gh&&gh(C)}function kf(){ir.stop()}function Of(){ir.start()}let ir=new Sp;ir.setAnimationLoop(bm),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(C){gh=C,pt.setAnimationLoop(C),C===null?ir.stop():ir.start()},pt.addEventListener("sessionstart",kf),pt.addEventListener("sessionend",Of),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(C,W);let et=pt.enabled===!0&&pt.isPresenting===!0,Q=P!==null&&(ot===null||et)&&P.begin(T,ot);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(W),W=pt.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,W,ot),S=rt.get(C,b.length),S.init(W),S.state.textureUnits=te.getTextureUnits(),b.push(S),Qt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Gt.setFromArrayCamera(W):Dt.setFromProjectionMatrix(Qt,vi,W.reversedDepth),Nt=this.localClippingEnabled,Kt=at.init(this.clippingPlanes,Nt),E=bt.get(C,v.length),E.init(),v.push(E),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let zt=T.xr.getDepthSensingMesh();zt!==null&&xh(zt,W,-1/0,T.sortObjects)}xh(C,W,0,T.sortObjects),E.finish(),L!==null&&L.updateLights(S.state.lightsArray),T.sortObjects===!0&&E.sort($,lt),Le=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Le&&Ut.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&at.beginShadows();let tt=S.state.shadowsArray;if(yt.render(tt,C,W),Kt===!0&&at.endShadows(),(Q&&P.hasRenderPass())===!1){let zt=E.opaque,St=E.transmissive;if(S.setupLights(),W.isArrayCamera){let It=W.cameras;if(St.length>0)for(let Vt=0,Jt=It.length;Vt<Jt;Vt++){let me=It[Vt];Hf(zt,St,C,me)}Le&&Ut.render(C);for(let Vt=0,Jt=It.length;Vt<Jt;Vt++){let me=It[Vt];Bf(E,C,me,me.viewport)}}else St.length>0&&Hf(zt,St,C,W),Le&&Ut.render(C),Bf(E,C,W)}ot!==null&&J===0&&(te.updateMultisampleRenderTarget(ot),te.updateRenderTargetMipmap(ot)),Q&&P.end(T),C.isScene===!0&&C.onAfterRender(T,C,W),Tt.resetDefaultState(),z=-1,R=null,b.pop(),b.length>0?(S=b[b.length-1],te.setTextureUnits(S.state.textureUnits),Kt===!0&&at.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,L!==null&&L.renderEnd()};function xh(C,W,et,Q){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let zt=W.isArrayCamera?Gt:Dt;if(!C.frustumCulled||C.intersectsFrustum(zt)){Q&&ce.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Qt);let St=ft.update(C),It=C.material;It.visible&&E.push(C,St,It,et,ce.z,null,W)}}else if(C.isMesh||C.isLine||C.isPoints){let zt=W.isArrayCamera?Gt:Dt;if(!C.frustumCulled||C.intersectsFrustum(zt)){let St=ft.update(C),It=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ce.copy(C.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ce.copy(St.boundingSphere.center)),ce.applyMatrix4(C.matrixWorld).applyMatrix4(Qt)),Array.isArray(It)){let Vt=St.groups;for(let Jt=0,me=Vt.length;Jt<me;Jt++){let Bt=Vt[Jt],fe=It[Bt.materialIndex];fe&&fe.visible&&E.push(C,St,fe,et,ce.z,Bt,W)}}else It.visible&&E.push(C,St,It,et,ce.z,null,W)}}}let wt=C.children;for(let zt=0,St=wt.length;zt<St;zt++)xh(wt[zt],W,et,Q)}function Bf(C,W,et,Q){let{opaque:tt,transmissive:wt,transparent:zt}=C;S.setupLightsView(et),Kt===!0&&at.setGlobalState(T.clippingPlanes,et),Q&&Mt.viewport(N.copy(Q)),tt.length>0&&ko(tt,W,et),wt.length>0&&ko(wt,W,et),zt.length>0&&ko(zt,W,et),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Hf(C,W,et,Q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let Bt=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new je(1,1,{generateMipmaps:!0,type:Bt?Pn:ci,minFilter:Kn,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let wt=S.state.transmissionRenderTarget[Q.id],zt=Q.viewport||N;wt.setSize(zt.z*T.transmissionResolutionScale,zt.w*T.transmissionResolutionScale);let St=T.getRenderTarget(),It=T.getActiveCubeFace(),Vt=T.getActiveMipmapLevel();T.setRenderTarget(wt),T.getClearColor(y),k=T.getClearAlpha(),k<1&&T.setClearColor(16777215,.5),T.clear(),Le&&Ut.render(et);let Jt=T.toneMapping;T.toneMapping=yi;let me=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),Kt===!0&&at.setGlobalState(T.clippingPlanes,Q),ko(C,et,Q),te.updateMultisampleRenderTarget(wt),te.updateRenderTargetMipmap(wt),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let fe=0,Ze=W.length;fe<Ze;fe++){let De=W[fe],{object:Re,geometry:Nn,material:kt,group:Xn}=De;if(kt.side===cn&&Re.layers.test(Q.layers)){let we=kt.side;kt.side=Zn,kt.needsUpdate=!0,Vf(Re,et,Q,Nn,kt,Xn),kt.side=we,kt.needsUpdate=!0,Bt=!0}}Bt===!0&&(te.updateMultisampleRenderTarget(wt),te.updateRenderTargetMipmap(wt))}T.setRenderTarget(St,It,Vt),T.setClearColor(y,k),me!==void 0&&(Q.viewport=me),T.toneMapping=Jt}function ko(C,W,et){let Q=W.isScene===!0?W.overrideMaterial:null;for(let tt=0,wt=C.length;tt<wt;tt++){let zt=C[tt],{object:St,geometry:It,group:Vt}=zt,Jt=zt.material;Jt.allowOverride===!0&&Q!==null&&(Jt=Q),St.layers.test(et.layers)&&Vf(St,W,et,It,Jt,Vt)}}function Vf(C,W,et,Q,tt,wt){L!==null&&tt.isNodeMaterial&&L.setObject(C,tt),C.onBeforeRender(T,W,et,Q,tt,wt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(T,W,et,Q,C,wt),tt.transparent===!0&&tt.side===cn&&tt.forceSinglePass===!1?(tt.side=Zn,tt.needsUpdate=!0,T.renderBufferDirect(et,W,Q,tt,C,wt),tt.side=Ji,tt.needsUpdate=!0,T.renderBufferDirect(et,W,Q,tt,C,wt),tt.side=cn):T.renderBufferDirect(et,W,Q,tt,C,wt),C.onAfterRender(T,W,et,Q,tt,wt)}function Gf(C){let W=0;for(let et of C)et.texture!==null&&W++;return W}function Aa(C,W,et){W.isScene!==!0&&(W=rn);let Q=Xt.get(C),tt=S.state.lights,wt=S.state.shadowsArray,zt=tt.state.version,St=ht.getParameters(C,tt.state,wt,W,et,S.state.lightProbeGridArray),It=ht.getProgramCacheKey(St),Vt=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;let Jt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=F.get(C.envMap||Q.environment,Jt),Q.envMapRotation=Q.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",oe),Vt=new Map,Q.programs=Vt,Q.programVariants=new Map);let me=Vt.get(It);if(me!==void 0){if(Q.currentProgram===me&&Q.lightsStateVersion===zt)return qf(C,St),me}else St.uniforms=ht.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,et,St),C.onBeforeCompile(St,T),me=ht.acquireProgram(St,It),Vt.set(It,me),Q.uniforms=St.uniforms;let Bt=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=at.uniform),qf(C,St),Q.needsLights=Tm(C),Q.lightsStateVersion=zt,Q.needsLights&&(Bt.ambientLightColor.value=tt.state.ambient,Bt.sunLights.value=tt.state.sun,Bt.sunLightShadows.value=tt.state.sunShadow,Bt.directionalLights.value=tt.state.directional,Bt.directionalLightShadows.value=tt.state.directionalShadow,Bt.spotLights.value=tt.state.spot,Bt.spotLightShadows.value=tt.state.spotShadow,Bt.rectAreaLights.value=tt.state.rectArea,Bt.ltc_1.value=tt.state.rectAreaLTC1,Bt.ltc_2.value=tt.state.rectAreaLTC2,Bt.pointLights.value=tt.state.point,Bt.pointLightShadows.value=tt.state.pointShadow,Bt.hemisphereLights.value=tt.state.hemi,Bt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Bt.sunShadowCascade.value=tt.state.sunShadowCascade,Bt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Bt.spotLightMatrix.value=tt.state.spotLightMatrix,Bt.spotLightMap.value=tt.state.spotLightMap,Bt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Gf(S.state.lightProbeGridArray),Q.currentProgram=me,Q.uniformsList=null,me}function wm(C,W,et,Q,tt){let wt=Xt.get(C),zt=wt.currentProgram.id+","+Q+","+tt,St=wt.programVariants.get(zt);return St===void 0?(St=Aa(C,W,et),wt.programVariants.set(zt,St)):(wt.currentProgram=St,wt.uniformsList=null,wt.outputColorSpace=Q,wt.toneMapping=tt),St}function Wf(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=ca.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function qf(C,W){let et=Xt.get(C);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function Sm(C,W,et,Q,tt){W.isScene!==!0&&(W=rn),te.resetTextureUnits();let wt=W.fog,zt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,St=ot===null?T.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ge.workingColorSpace,It=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Vt=F.get(Q.envMap||zt,It),Jt=Q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,me=!!et.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Bt=!!et.morphAttributes.position,fe=!!et.morphAttributes.normal,Ze=!!et.morphAttributes.color,De=yi;Q.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(De=T.toneMapping);let Re=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Nn=Re!==void 0?Re.length:0,kt=Xt.get(Q),Xn=S.state.lights;if(Kt===!0&&(Nt===!0||C!==R)){let ze=C===R&&Q.id===z;at.setState(Q,C,ze)}let we=!1,sr=!1;Q.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Xn.state.version||tt.isBatchedMesh&&kt.batching===!1||!tt.isBatchedMesh&&kt.batching===!0||tt.isBatchedMesh&&kt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&kt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&kt.instancing===!1||!tt.isInstancedMesh&&kt.instancing===!0||tt.isSkinnedMesh&&kt.skinning===!1||!tt.isSkinnedMesh&&kt.skinning===!0||tt.isInstancedMesh&&kt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&kt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&kt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&kt.instancingMorph===!1&&tt.morphTexture!==null||kt.envMap!==Vt||Q.fog===!0&&kt.fog!==wt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==at.numPlanes||kt.numIntersection!==at.numIntersection)||kt.vertexAlphas!==Jt||kt.vertexTangents!==me||kt.morphTargets!==Bt||kt.morphNormals!==fe||kt.morphColors!==Ze||kt.morphTargetsCount!==Nn||kt.numLightProbeGrids!==Gf(S.state.lightProbeGridArray)?we=!0:(kt.outputColorSpace!==St||kt.toneMapping!==De)&&(sr=!0):(we=!0,kt.__version=Q.version);let Un=kt.currentProgram;(we===!0||sr===!0)&&(Un=sr===!0?wm(Q,W,tt,St,De):Aa(Q,W,tt),L&&Q.isNodeMaterial&&L.onUpdateProgram(Q,Un,kt));let Oo=!1,Ds=!1,rr=!1,ye=Un.getUniforms(),En=kt.uniforms;if(Mt.useProgram(Un.program)&&(Oo=!0,Ds=!0,rr=!0),Q.id!==z&&(z=Q.id,Ds=!0),Oo||R!==C){Mt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ye.setValue(X,"projectionMatrix",C.projectionMatrix),ye.setValue(X,"viewMatrix",C.matrixWorldInverse);let gn=ye.map.cameraPosition;gn!==void 0&&gn.setValue(X,Ue.setFromMatrixPosition(C.matrixWorld)),Ge.logarithmicDepthBuffer&&ye.setValue(X,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ye.setValue(X,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,Ds=!0,rr=!0)}if(kt.needsLights&&(Xn.state.sunShadowMap.length>0&&ye.setValue(X,"sunShadowMap",Xn.state.sunShadowMap,te),Xn.state.directionalShadowMap.length>0&&ye.setValue(X,"directionalShadowMap",Xn.state.directionalShadowMap,te),Xn.state.spotShadowMap.length>0&&ye.setValue(X,"spotShadowMap",Xn.state.spotShadowMap,te),Xn.state.pointShadowMap.length>0&&ye.setValue(X,"pointShadowMap",Xn.state.pointShadowMap,te)),tt.isSkinnedMesh){ye.setOptional(X,tt,"bindMatrix"),ye.setOptional(X,tt,"bindMatrixInverse");let ze=tt.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),ye.setValue(X,"boneTexture",ze.boneTexture,te))}tt.isBatchedMesh&&(ye.setOptional(X,tt,"batchingTexture"),ye.setValue(X,"batchingTexture",tt._matricesTexture,te),ye.setOptional(X,tt,"batchingIdTexture"),ye.setValue(X,"batchingIdTexture",tt._indirectTexture,te),ye.setOptional(X,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ye.setValue(X,"batchingColorTexture",tt._colorsTexture,te));let Ci=et.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&B.update(tt,et,Un),(Ds||kt.receiveShadow!==tt.receiveShadow)&&(kt.receiveShadow=tt.receiveShadow,ye.setValue(X,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(En.envMapIntensity.value=W.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=iy()),Ds){if(ye.setValue(X,"toneMappingExposure",T.toneMappingExposure),kt.needsLights&&Em(En,rr),wt&&Q.fog===!0&&_t.refreshFogUniforms(En,wt),_t.refreshMaterialUniforms(En,Q,V,O,S.state.transmissionRenderTarget[C.id]),kt.needsLights&&kt.numLightProbeGrids>0){let ze=M,gn=0;for(let Hi of S.state.lightProbeGridArray)Hi.texture!==null&&(ze.textures[gn]=Hi.texture,ze.min[gn]=Hi.boundingBox.min,ze.max[gn]=Hi.boundingBox.max,ze.resolution[gn]=Hi.resolution,ze.intensity[gn]=Hi.intensity,gn++);for(let Hi in ze)ze[Hi].length=gn;En.probesSH.value=ze.textures,En.probesMin.value=ze.min,En.probesMax.value=ze.max,En.probesResolution.value=ze.resolution,En.probesIntensity.value=ze.intensity}ca.upload(X,Wf(kt),En,te)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ca.upload(X,Wf(kt),En,te),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ye.setValue(X,"center",tt.center),ye.setValue(X,"modelViewMatrix",tt.modelViewMatrix),ye.setValue(X,"normalMatrix",tt.normalMatrix),ye.setValue(X,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let ze=Q.uniformsGroups;for(let gn=0,Hi=ze.length;gn<Hi;gn++){let $f=ze[gn];Rt.update($f,Un),Rt.bind($f,Un)}}return Un}function Em(C,W){C.ambientLightColor.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Tm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(C,W,et){let Q=Xt.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Xt.get(C.texture).__webglTexture=W,Xt.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:et,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){let et=Xt.get(C);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,et=0){ot=C,Y=W,J=et;let Q=null,tt=!1,wt=!1;if(C){let St=Xt.get(C);if(St.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(X.FRAMEBUFFER,St.__webglFramebuffer),N.copy(C.viewport),G.copy(C.scissor),nt=C.scissorTest,Mt.viewport(N),Mt.scissor(G),Mt.setScissorTest(nt),z=-1;return}else if(St.__webglFramebuffer===void 0)te.setupRenderTarget(C);else if(St.__hasExternalTextures)te.rebindTextures(C,Xt.get(C.texture).__webglTexture,Xt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Jt=C.depthTexture;if(St.__boundDepthTexture!==Jt){if(Jt!==null&&Xt.has(Jt)&&(C.width!==Jt.image.width||C.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(C)}}let It=C.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(wt=!0);let Vt=Xt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Vt[W])?Q=Vt[W][et]:Q=Vt[W],tt=!0):C.samples>0&&te.useMultisampledRTT(C)===!1?Q=Xt.get(C).__webglMultisampledFramebuffer:Array.isArray(Vt)?Q=Vt[et]:Q=Vt,N.copy(C.viewport),G.copy(C.scissor),nt=C.scissorTest}else N.copy(st).multiplyScalar(V).round(),G.copy(xt).multiplyScalar(V).round(),nt=Lt;if(et!==0&&(Q=D),Mt.bindFramebuffer(X.FRAMEBUFFER,Q)&&Mt.drawBuffers(C,Q),Mt.viewport(N),Mt.scissor(G),Mt.setScissorTest(nt),tt){let St=Xt.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,St.__webglTexture,et)}else if(wt){let St=W;for(let It=0;It<C.textures.length;It++){let Vt=Xt.get(C.textures[It]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+It,Vt.__webglTexture,et,St)}}else if(C!==null&&et!==0){let St=Xt.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,St.__webglTexture,et)}z=-1};function Xf(C){let W=Xt.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=Ge.textureFormatReadable(C.format),W.__typeReadable=Ge.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,et,Q,tt,wt,zt,St=0){if(!(C&&C.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Xt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(It=It[zt]),Array.isArray(It)&&(It=It[0]),It){let Vt=Mt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,It);try{let Jt=C.textures[St],me=Jt.format,Bt=Jt.type;C.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+St);let fe=Xf(Jt);if(fe.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-Q&&et>=0&&et<=C.height-tt&&X.readPixels(W,et,Q,tt,vt.convert(me),vt.convert(Bt),wt)}finally{Mt.bindFramebuffer(X.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(C,W,et,Q,tt,wt,zt,St=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Xt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(It=It[zt]),Array.isArray(It)&&(It=It[0]),It)if(W>=0&&W<=C.width-Q&&et>=0&&et<=C.height-tt){let Vt=Mt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,It);let Jt=C.textures[St],me=Jt.format,Bt=Jt.type;C.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+St);let fe=Xf(Jt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ze),X.bufferData(X.PIXEL_PACK_BUFFER,wt.byteLength,X.STREAM_READ),X.readPixels(W,et,Q,tt,vt.convert(me),vt.convert(Bt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(X.READ_FRAMEBUFFER,Vt);let De=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Kd(X,De,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ze),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,wt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ze),X.deleteSync(De),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,et=0){let Q=Math.pow(2,-et),tt=Math.floor(C.image.width*Q),wt=Math.floor(C.image.height*Q),zt=W!==null?W.x:0,St=W!==null?W.y:0;te.setTexture2D(C,0),Mt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,et,0,0,zt,St,tt,wt),Mt.unbindTexture()},this.copyTextureToTexture=function(C,W,et=null,Q=null,tt=0,wt=0){let zt,St,It,Vt,Jt,me,Bt,fe,Ze,De=C.isCompressedTexture?C.mipmaps[wt]:C.image;if(et!==null)zt=et.max.x-et.min.x,St=et.max.y-et.min.y,It=et.isBox3?et.max.z-et.min.z:1,Vt=et.min.x,Jt=et.min.y,me=et.isBox3?et.min.z:0;else{let ye=Math.pow(2,-tt);zt=Math.floor(C.width*ye),St=Math.floor(C.height*ye),C.isDataArrayTexture?It=De.depth:C.isData3DTexture?It=Math.floor(De.depth*ye):It=1,Vt=0,Jt=0,me=0}Q!==null?(Bt=Q.x,fe=Q.y,Ze=Q.z):(Bt=0,fe=0,Ze=0);let Re=vt.convert(W.format),Nn=vt.convert(W.type),kt;W.isData3DTexture?(te.setTexture3D(W,0),kt=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(te.setTexture2DArray(W,0),kt=X.TEXTURE_2D_ARRAY):(te.setTexture2D(W,0),kt=X.TEXTURE_2D),Mt.activeTexture(X.TEXTURE0),Mt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),Mt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Mt.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let Xn=Mt.getParameter(X.UNPACK_ROW_LENGTH),we=Mt.getParameter(X.UNPACK_IMAGE_HEIGHT),sr=Mt.getParameter(X.UNPACK_SKIP_PIXELS),Un=Mt.getParameter(X.UNPACK_SKIP_ROWS),Oo=Mt.getParameter(X.UNPACK_SKIP_IMAGES);Mt.pixelStorei(X.UNPACK_ROW_LENGTH,De.width),Mt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,De.height),Mt.pixelStorei(X.UNPACK_SKIP_PIXELS,Vt),Mt.pixelStorei(X.UNPACK_SKIP_ROWS,Jt),Mt.pixelStorei(X.UNPACK_SKIP_IMAGES,me);let Ds=C.isDataArrayTexture||C.isData3DTexture,rr=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let ye=Xt.get(C),En=Xt.get(W),Ci=Xt.get(ye.__renderTarget),ze=Xt.get(En.__renderTarget);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,Ci.__webglFramebuffer),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let gn=0;gn<It;gn++)Ds&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xt.get(C).__webglTexture,tt,me+gn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xt.get(W).__webglTexture,wt,Ze+gn)),X.blitFramebuffer(Vt,Jt,Vt+zt,Jt+St,Bt,fe,Bt+zt,fe+St,X.DEPTH_BUFFER_BIT,X.NEAREST);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(tt!==0||C.isRenderTargetTexture||Xt.has(C)){let ye=Xt.get(C),En=Xt.get(W);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,H),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,q);for(let Ci=0;Ci<It;Ci++)Ds?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ye.__webglTexture,tt,me+Ci):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ye.__webglTexture,tt),rr?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,En.__webglTexture,wt,Ze+Ci):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,En.__webglTexture,wt),tt!==0?X.blitFramebuffer(Vt,Jt,Vt+zt,Jt+St,Bt,fe,Bt+zt,fe+St,X.COLOR_BUFFER_BIT,X.NEAREST):rr?X.copyTexSubImage3D(kt,wt,Bt,fe,Ze+Ci,Vt,Jt,zt,St):X.copyTexSubImage2D(kt,wt,Bt,fe,Vt,Jt,zt,St);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else rr?C.isDataTexture||C.isData3DTexture?X.texSubImage3D(kt,wt,Bt,fe,Ze,zt,St,It,Re,Nn,De.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(kt,wt,Bt,fe,Ze,De.width,De.height,It,Re,De.data):X.texSubImage3D(kt,wt,Bt,fe,Ze,zt,St,It,Re,Nn,De):C.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,wt,Bt,fe,zt,St,Re,Nn,De.data):C.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,wt,Bt,fe,De.width,De.height,Re,De.data):X.texSubImage2D(X.TEXTURE_2D,wt,Bt,fe,zt,St,Re,Nn,De);Mt.pixelStorei(X.UNPACK_ROW_LENGTH,Xn),Mt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,we),Mt.pixelStorei(X.UNPACK_SKIP_PIXELS,sr),Mt.pixelStorei(X.UNPACK_SKIP_ROWS,Un),Mt.pixelStorei(X.UNPACK_SKIP_IMAGES,Oo),wt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(kt),Mt.unbindTexture()},this.initRenderTarget=function(C){Xt.get(C).__webglFramebuffer===void 0&&te.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?te.setTextureCube(C,0):C.isData3DTexture?te.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?te.setTexture2DArray(C,0):te.setTexture2D(C,0),Mt.unbindTexture()},this.resetState=function(){Y=0,J=0,ot=null,Mt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var fi=.011111111111111112,In=.7,Ui=90*In,sy=1.3,zu=8,Zt=0,Ft=1.65;var ry=.25,Uc=5,Se=[{k:"stone",tab:1,c:3,n:"\uB3CC",w:"\uBB3C\uC0B4\uC744 \uB9C9\uACE0 \uBCBD\uC744 \uC9C0\uCF1C\uC694",r:.24,up:1},{k:"tetra",tab:1,c:5,n:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC",w:"\uD30C\uB3C4\uB97C \uBD80\uC234\uC11C \uD798\uC744 \uBE7C\uC694",r:.28,up:1},{k:"fence",tab:1,c:4,n:"\uB098\uBB34\uD310",w:"\uD070 \uD30C\uB3C4\uB97C \uB9C9\uC544\uC694. \uC624\uB798 \uB9DE\uC73C\uBA74 \uBD80\uB7EC\uC838\uC694",r:.1,up:1},{k:"tower",tab:1,c:3,n:"\uBAA8\uB798\uD0D1",w:"\uC591\uB3D9\uC774\uB85C \uCC0D\uC740 \uB2E8\uB2E8\uD55C \uD0D1\uC774\uC5D0\uC694",r:.26},{k:"coral",tab:1,c:4,n:"\uC0B0\uD638",w:"\uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC790\uB77C\uC11C \uD30C\uB3C4\uB97C \uC57D\uD558\uAC8C \uD574\uC694",r:.3,up:1},{k:"sponge",tab:1,c:4,n:"\uC2A4\uD380\uC9C0",w:"\uACE0\uC778 \uBB3C\uC744 \uCB49\uCB49 \uBE68\uC544\uB4E4\uC5EC\uC694",r:.26,up:1},{k:"duck",tab:1,c:6,n:"\uC624\uB9AC \uD29C\uBE0C",w:"\uBB3C\uC774 \uCC28\uBA74 \uAC19\uC774 \uB5A0\uC62C\uB77C \uB9C9\uC544\uC694",r:.2,up:1},{k:"penguin",tab:2,c:9,n:"\uD3AD\uADC4",w:"\uBC00\uB824\uC628 \uBB3C\uC744 \uC5BC\uB824 \uC5BC\uC74C\uBCBD\uC744 \uB9CC\uB4E4\uC5B4\uC694",r:.24,up:1},{k:"whale",tab:2,c:12,n:"\uC544\uAE30 \uACE0\uB798",w:"\uBC14\uB2E4\uC5D0 \uB450\uBA74 \uD30C\uB3C4\uB97C \uC0BC\uCF30\uB2E4 \uBFDC\uC5B4\uC694",r:.55,up:1,sea:!0},{k:"turtle",tab:2,c:8,n:"\uAC70\uBD81\uC774",w:"\uB3CC\uC544\uB2E4\uB2C8\uBA70 \uB0AE\uC544\uC9C4 \uBCBD\uC744 \uACE0\uCCD0\uC694",r:.3,up:1},{k:"squid",tab:2,c:9,n:"\uBB38\uC5B4",w:"\uB2E4\uB9AC\uB85C \uAC8C\uB97C \uBD99\uC7A1\uC544 \uB358\uC838\uC694",r:.34,up:1},{k:"gull",tab:2,c:8,n:"\uAC08\uB9E4\uAE30",w:"\uD558\uB298\uC5D0\uC11C \uAC8C\uB97C \uB09A\uC544\uCC44\uC694",r:0,free:!0},{k:"pit",tab:3,c:3,n:"\uAD6C\uB369\uC774",w:"\uB9DB\uC788\uB294 \uB0C4\uC0C8\uB85C \uAC8C\uB97C \uBD88\uB7EC \uC3D9 \uBE60\uB728\uB824\uC694",r:.26,up:1},{k:"clam",tab:3,c:6,n:"\uBB3C\uCD1D\uC870\uAC1C",w:"\uB2E4\uAC00\uC624\uB294 \uAC8C\uC5D0\uAC8C \uBB3C\uC744 \uC3F4\uC694",r:.24,up:1},{k:"lamp",tab:3,c:3,n:"\uB4F1\uBD88",w:"\uBC24\uC744 \uBC1D\uD788\uACE0 \uAC8C\uB97C \uB290\uB9AC\uAC8C \uD574\uC694",r:.16,up:1},{k:"pearl",tab:3,c:6,n:"\uC9C4\uC8FC\uC870\uAC1C",w:"9\uCD08\uB9C8\uB2E4 \uC870\uAC1C\uB97C \uB9CC\uB4E4\uC5B4\uC694",r:.24,up:1},{k:"mend",tab:4,c:5,n:"\uC131 \uACE0\uCE58\uAE30",w:"\uC131 \uC804\uCCB4\uB97C \uC870\uAE08\uC529 \uACE0\uCCD0\uC694",r:0,free:!0},{k:"bubble",tab:4,c:8,n:"\uBE44\uB217\uBC29\uC6B8",w:"13\uCD08 \uB3D9\uC548 \uC131\uC744 \uBB3C\uC5D0\uC11C \uC9C0\uCF1C\uC694",r:0,free:!0},{k:"ebb",tab:4,c:10,n:"\uC370\uBB3C",w:"25\uCD08 \uB3D9\uC548 \uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694",r:0,free:!0},{k:"net",tab:0,c:4,n:"\uD574\uCD08 \uADF8\uBB3C",w:"\uBAA8\uB798\uB97C \uAF49 \uBD99\uC7A1\uC544 \uC4F8\uB824 \uAC00\uC9C0 \uC54A\uAC8C \uD574\uC694",r:.3,up:1},{k:"reed",tab:0,c:3,n:"\uAC2F\uD480",w:"\uBFCC\uB9AC\uB85C \uBAA8\uB798\uB97C \uBD99\uC7A1\uACE0 \uC870\uAE08\uC529 \uB2E4\uC2DC \uC313\uC544\uC694",r:.18,up:1},{k:"sun",tab:4,c:7,n:"\uD587\uC0B4",w:"\uBAA8\uB4E0 \uBCBD\uC744 \uD55C \uBC88\uC5D0 \uB2E8\uB2E8\uD558\uAC8C \uAD73\uD600\uC694",r:0,free:!0},{k:"surf",tab:5,c:7,n:"\uD070 \uD30C\uB3C4",w:"\uC0C1\uB300 \uC131\uC5D0 \uD070 \uD30C\uB3C4\uB97C \uBCF4\uB0B4\uC694",r:0,free:!0},{k:"trio",tab:5,c:7,n:"\uC5F0\uC18D \uD30C\uB3C4",w:"\uD30C\uB3C4 \uC138 \uAC1C\uB97C \uC787\uB2EC\uC544 \uBCF4\uB0B4\uC694",r:0,free:!0},{k:"gang",tab:5,c:5,n:"\uAC8C \uB5BC",w:"\uAC8C \uB124 \uB9C8\uB9AC\uAC00 \uC0C1\uB300 \uC131\uC73C\uB85C \uBAB0\uB824\uAC00\uC694",r:0,free:!0},{k:"rain",tab:5,c:6,n:"\uC18C\uB098\uAE30",w:"\uBE44\uB97C \uB0B4\uB824\uC11C \uC0C1\uB300 \uBCBD\uC744 \uBB34\uB974\uAC8C \uD574\uC694",r:0,free:!0},{k:"ink",tab:5,c:4,n:"\uBA39\uBB3C",w:"\uC0C1\uB300 \uD654\uBA74\uC5D0 \uBA39\uBB3C\uC744 \uBFCC\uB824\uC694",r:0,free:!0},{k:"thief",tab:5,c:4,n:"\uAC08\uB9E4\uAE30 \uB3C4\uB451",w:"\uC0C1\uB300 \uC870\uAC1C\uB97C \uD6D4\uCCD0\uC11C \uAC00\uC838\uC640\uC694",r:0,free:!0},{k:"mirror",tab:5,c:5,n:"\uAC70\uC6B8\uC870\uAC1C",w:"\uB2E4\uC74C\uC5D0 \uC624\uB294 \uACF5\uACA9\uC744 \uADF8\uB300\uB85C \uB3CC\uB824\uC918\uC694",r:0,free:!0}],Np=n=>{let t=0;for(let e=0;e+1<n.length;e++)t+=Math.sqrt((n[e+1][0]-n[e][0])*(n[e+1][0]-n[e][0])+(n[e+1][1]-n[e][1])*(n[e+1][1]-n[e][1]));return t},Mr=n=>Math.max(1,Math.ceil(Np(n)/.5-.12)),Ss=n=>.5+.15*n,uo=n=>Math.ceil(Se[n.i].c*(.7+.4*n.lv)),Up={small:"\uBCBD\uC744 \uC774\uC5B4 \uB450\uBA74 \uCDA9\uBD84\uD574\uC694",plain:"\uD14C\uD2B8\uB77C\uD3EC\uB4DC\uC640 \uC0B0\uD638\uAC00 \uC88B\uC544\uC694",twin:"\uD3AD\uADC4\uC774 \uC88B\uC544\uC694",left:"\uC624\uB978\uCABD\uC744 \uB192\uAC8C \uC313\uC544\uC694",right:"\uC67C\uCABD\uC744 \uB192\uAC8C \uC313\uC544\uC694",swell:"\uC2A4\uD380\uC9C0\uC640 \uACE0\uB798\uAC00 \uC88B\uC544\uC694",three:"\uD3AD\uADC4\uACFC \uC624\uB9AC \uD29C\uBE0C\uAC00 \uC88B\uC544\uC694",cross:"\uC591\uC606\uC744 \uB192\uAC8C \uC313\uC544\uC694",king:"\uACE0\uB798\uC640 \uBE44\uB217\uBC29\uC6B8\uC774 \uC88B\uC544\uC694",more:"\uBC14\uB2E4\uAC00 \uC810\uC810 \uB192\uC544\uC838\uC694"},zi=Object.fromEntries(Se.map((n,t)=>[n.k,t])),An=(n,t,e)=>n<t?t:n>e?e:n,Hn=n=>(n- -4.5)/.0625+.5,Vn=n=>(n- -8)/.0625+.5,_n=(n,t)=>An(Math.floor(Vn(t)+.5),1,192)*146+An(Math.floor(Hn(n)+.5),1,144),fo=n=>{let t=()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};return t.at=e=>e===void 0?n:n=e,t},Fc=(n,t,e)=>{let i=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1274126177)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},ts=n=>n*n*(3-2*n),ho=(n,t,e)=>{let i=Math.floor(n),s=Math.floor(t),r=ts(n-i),a=ts(t-s);return(Fc(i,s,e)*(1-r)+Fc(i+1,s,e)*r)*(1-a)+(Fc(i,s+1,e)*(1-r)+Fc(i+1,s+1,e)*r)*a},ay=(n,t,e)=>{let i=t<-1.5?-.02+(t+1.5)*.062:t<1.4?-.02+(t+1.5)*.074:t<2.6?.1946+(t-1.4)*.052:.257+(t-2.6)*.125,s=An((t+3)/3,0,1);return i+=(ho(n*.42+9,t*.2,e)-.5)*.05*s+(ho(n*1.1,t*.8,e+1)-.5)*.022*s+(ho(n*.5,t*.5,e+3)-.5)*.05*(1-s),i},ku=[{k:"keep",x:0,z:.02,r:.4,H:1.45,w:.3,hard:1.9},{k:"tower",x:-.82,z:-.7,r:.25,H:.98,w:.11,hard:1.1},{k:"tower",x:.82,z:-.7,r:.25,H:.98,w:.11,hard:1.1},{k:"tower",x:-.82,z:.72,r:.25,H:.98,w:.1,hard:1.1},{k:"tower",x:.82,z:.72,r:.25,H:.98,w:.1,hard:1.1},{k:"gate",x:0,z:-.72,x1:-.6,x2:.6,t:.22,H:.64,w:.08,hard:.95},{k:"wall",x:-.82,z:.01,z1:-.48,z2:.5,t:.2,H:.56,w:.06,hard:.85},{k:"wall",x:.82,z:.01,z1:-.48,z2:.5,t:.2,H:.56,w:.06,hard:.85},{k:"wall",x:0,z:.7,x1:-.6,x2:.6,t:.2,H:.56,w:.08,hard:.85}],ws=(n,t,e)=>{if(n.r)return Math.sqrt((t-n.x)*(t-n.x)+(e-n.z)*(e-n.z))-n.r;let i=n.x1!==void 0?Math.max(n.x1-t,t-n.x2):Math.abs(t-n.x)-n.t/2,s=n.z1!==void 0?Math.max(n.z1-e,e-n.z2):Math.abs(e-n.z)-n.t/2,r=Math.max(i,0),a=Math.max(s,0);return r||a?Math.sqrt(r*r+a*a):Math.max(i,s)},Uu=n=>(n=1+n*n,1/(n*n)),Ou={small:"\uC794\uC794\uD55C \uD30C\uB3C4",plain:"\uBCF4\uD1B5 \uD30C\uB3C4",twin:"\uC5F0\uB2EC\uC544 \uB450 \uBC88",left:"\uC624\uB978\uCABD\uC5D0\uC11C",right:"\uC67C\uCABD\uC5D0\uC11C",swell:"\uAE38\uACE0 \uD070 \uB108\uC6B8",three:"\uC5F0\uB2EC\uC544 \uC138 \uBC88",cross:"\uC591\uCABD\uC5D0\uC11C",king:"\uC655\uD30C\uB3C4",more:"\uC5F0\uC7A5\uC804 \uD30C\uB3C4"};async function zp(n){let t=typeof n=="string"?await(await fetch(n)).arrayBuffer():n,e=await WebAssembly.compile(t);return()=>{let i=new WebAssembly.Instance(e).exports,s=i.memory.buffer,r=a=>new Float32Array(s,i.field(a),28324);return{x:i,b0:r(0),b:r(1),o:r(2),h:r(3),u:r(4),v:r(5),s:r(6),m:r(7),k:r(8),r:r(9),f:r(10),hit:r(11),sp:r(12),Z:r(13),e:r(14),P:r(15),Q:r(16),dr:r(17),ar:r(18),in:new Float32Array(s,i.shore(),146),half:new Uint16Array(s,i.halves(),27648*8)}}}var Nc=["b0","b","o","h","u","v","s","m","k","r","f","hit","sp","P","Q","dr","ar"],oy=["peb","grown","n","tide","wave","items","shells","crabs","blocks","gems","no","hp","done","won","fell","high","end","spawn","ebb","dome"],Gs=[{hp:2,v:.46,dig:.005,pay:1,s:1},{hp:5,v:.3,dig:.007,pay:2,s:1.12},{hp:26,v:.25,dig:.02,pay:8,s:2.7}],ly=[.52,.55,1,.85],fa=1.56,_r=3,cy=45,hy=3.4,es=class{constructor({sea:t,seed:e=1,humans:i=1,bots:s=0,me:r=0,level:a=1,vs:l=!1}){let o=this.s=t(),c=this.r=fo(e);this.rs=c.at,Object.assign(this,{seed:e,humans:i,me:r,level:a,n:0,upTo:1/0,events:[],q:[],done:!1,won:!1,quiet:!1,tide:-.04,wave:-1,items:[],shells:[],crabs:[],blocks:[],gems:[],peb:[],spawn:[],ebb:0,dome:0,no:0,hp:1,vs:l,ver:0,rain:0,mirror:0,thief:null,foeT:0,people:l?1:i+s}),o.x.set(0,.94+.06*a);let h=e%9973;for(let f=0;f<194;f++)for(let u=0;u<146;u++){let m=-4.5+(u-.5)*.0625,g=-8+(f-.5)*.0625,x=f*146+u,d=ay(m,g,h),p=Math.sqrt((m-Zt)*(m-Zt)+(g-Ft)*(g-Ft)*1.1),_=ts(An((1.75-p)/.55,0,1));d+=.1*_,o.b0[x]=o.b[x]=d,o.o[x]=-9,o.h[x]=Math.max(0,this.tide-d);let w=ts(An((d-.02)/.16,0,1));o.k[x]=.86-.24*w,o.m[x]=1-.9*ts(An((d+.02)/.17,0,1)),o.r[x]=.08+.8*w}this.parts=ku.map((f,u)=>({...f,i:u,hp:1,base:0,ring:[],in:[],wet:-9,hurt:0}));for(let f of this.parts){let u=[];for(let g=1;g<=192;g++)for(let x=1;x<=144;x++){let d=-4.5+(x-.5)*.0625-Zt,p=-8+(g-.5)*.0625-Ft;if(Math.abs(d)>1.4||Math.abs(p)>1.4)continue;let _=ws(f,d,p);_<.02?f.in.push(g*146+x):_<.085&&u.push(g*146+x)}let m=0;for(let g of f.in)m+=o.b[g];f.base=m/f.in.length,f.ring=u}for(let f of this.parts)f.ring=f.ring.filter(u=>!this.parts.some(m=>m!==f&&m.in.includes(u)));this.stand(),this.p=Array.from({length:zu},(f,u)=>({id:u,on:l?u===r:u<i+s,human:u<i,x:Zt+(u%4-1.5)*.9,z:Ft-1.9-.5*(u>>2),t:0,act:!1,jobs:[],cur:null,shells:7,pay:0,found:0,score:0,built:0,crabs:0,busy:0,tapped:-99,ai:null})),this.plan(),this.lay();for(let f=0;f<6;f++)this.gem()}say(t){this.quiet||this.events.push(t)}get t(){return this.n*fi}at(t,e){return _n(t,e)}plan(){let t=this.r,e=["small","plain","twin",t()<.5?"left":"right","swell","plain",t()<.5?"left":"right","three","cross","king"],i=[.14,.175,.16,.205,.19,.24,.245,.2,.24,.32],s=(1+.05*(this.people-1))*(.92+.08*this.level)*(this.vs?1.08:1),r=[1,2,2,3,4,4,5,6,6,5],a=1+.3*(this.people-1),l=22;if(this.W=e.map((o,c)=>{let h={k:o,H:i[c]*s,t:l,w:o==="swell"?1.7:o==="king"?1.45:.8+.04*c,a:o==="left"?1:o==="right"?-1:0,s:t()*1e3|0,crabs:Math.round(r[c]*a*(.85+.15*this.level))};return h.hit=l+5.2,l+=(o==="three"?28:o==="twin"||o==="swell"?26.5:25)-.2*c,h}),this.end=this.W[9].hit+15,this.vs)for(let o=0;o<10;o++){let c=this.W[9].t+17+11.5*o;this.W.push({k:"more",H:(.27+.028*o)*s,t:c,w:1.15,a:0,s:t()*1e3|0,crabs:2,hit:c+5.2}),this.end=c+20}this.high=.085+.01*(this.people-1)+.018*(this.level-1)+(this.vs?.02:0),this.W.forEach((o,c)=>{for(let h=0;h<o.crabs;h++)this.spawn.push({t:o.hit+1.8+14*(h+t())/o.crabs,k:c>=4&&t()<.18+.03*c?1:0,a:o.a,r:t()})}),this.spawn.push({t:this.W[9].t-14,k:2,a:0,r:.5}),this.spawn.sort((o,c)=>o.t-c.t)}lay(){let t=this.W;this.K=t.flatMap(e=>{let i=[];return e.k==="twin"?i.push([e.t,1],[e.t+3.1,1.08]):e.k==="three"?i.push([e.t,.95],[e.t+2.9,1],[e.t+5.8,1.12]):i.push([e.t,1]),i.map(([s,r])=>({t:s,H:e.H*r,w:e.w,a:e.a,s:e.s,k:e.k}))})}sea(t){let e=this.s,i=e.in,s=t+3;for(let r=0;r<146;r++){let a=-4.5+(r-.5)*.0625,l=s*.2+a*.03,o=s*.31+.3-a*.045,c=h=>(h-=Math.floor(h),h=h<.5?h*2:2-h*2,ts(h)*2-1);i[r]=c(l)*.017+c(o)*.01}for(let r of this.K){if(t<r.t-7||t>r.t+9)continue;let a=r.k==="foe"?ts(An((t-r.t+3.2)/1.4,0,1)):1,l=r._n??=Float64Array.from({length:146},(c,h)=>ho((-4.5+(h-.5)*.0625)*.45+50,r.s*.37,r.s)),o=r._l??=Float64Array.from(l,(c,h)=>(c-.5)*1.15+(ho((-4.5+(h-.5)*.0625)*1.25+20,r.s*.73+3,r.s+7)-.5)*.55);for(let c=0;c<146;c++){let h=-4.5+(c-.5)*.0625,f=l[c],u=.8+.4*f,m=o[c],g;r.k==="cross"?g=.8*(Uu((t-r.t-(h+4.5)*.24-m)/r.w)+Uu((t-r.t-(4.5-h)*.24-m)/r.w)):g=Uu((t-r.t-(r.a*h+0)*.27-m)/r.w)*(r.a?1.1-.055*r.a*h:1),i[c]+=r.H*u*g*a}}if(this.ebb>0){let r=1-.45*ts(An(Math.min(this.ebb,18-this.ebb)/2.5,0,1));for(let a=0;a<146;a++)i[a]*=r}}stand(){let t=this.s.o;for(let e of this.parts)if(e.hp>0){let i=e.base+e.H*(.3+.7*e.hp);for(let s of e.in)t[s]=Math.max(t[s],i)}}step(){if(this.n>=this.upTo)return!1;for(;this.q.length&&this.q[0].n<=this.n;)this.act(this.q.shift());let t=this.s,e=this.n++,i=this.t;if(this.done&&!this.won&&i>this.fell+14)return!0;if(e%3===0){let s=i/this.W[9].t,r=this.vs&&s>1?1+(s-1)*5:An(s,0,1),a=this.won?An((i-this.end)/12,0,1):0;this.ebb>0&&(this.ebb=Math.max(0,this.ebb-3*fi)),this.tide=-.04+(this.high+.04)*r-a*.2-.13*ts(An(Math.min(this.ebb,18-this.ebb)/3.5,0,1)),t.x.setTide(this.tide),this.sea(i)}if(t.x.water(fi),e%3===0){let s=3*fi;t.x.sand(s);for(let r of this.p)r.on&&this.work(r,s);for(e%9===0&&this.harm(9*fi),this.life(s,i),this.crawl(s,i),this.guard(s,i),this.stem(s,i),this.vs&&this.evil(s);this.wave+1<this.W.length&&i>this.W[this.wave+1].t-1.2;)this.wave++,this.say({k:"wave",i:this.wave,w:this.W[this.wave]});if(!this.done&&i>this.end){this.done=this.won=!0;for(let r of this.crabs)r.st<3&&this.beat(r,99,null);this.say({k:"over",won:!0})}}return!0}act(t){let e=this.p[t.p];if(!e||t.k!=="gone"&&!Number.isFinite(t.x+t.z))return;let i=An(t.x/100,-4.5+.2,-4.5+8.8),s=An(t.z/100,-5,3.9);if(t.k==="l"){if(t.f===0)e.cur={t:t.t,L:[[i,s]],s:0,i:0,on:!1,id:this.no++};else if(e.cur){let r=e.cur.L.at(-1);if((i-r[0])*(i-r[0])+(s-r[1])*(s-r[1])>9e-4&&e.cur.L.length<40&&e.cur.L.push([i,s]),t.f===2){let l=e.cur;if(e.cur=null,l.t===3){if(l.c=Mr(l.L),l.c>e.shells){this.say({k:"poor",p:e.id});return}e.shells-=l.c,e.score+=12*l.c}e.jobs.length>3&&this.back(e,e.jobs.pop()),e.jobs.push(l)}}}else if(t.k==="h")this.tap(e,i,s,t.i);else if(t.k==="g"){let r=this.p[t.i];r?.on&&r!==e&&e.shells>=_r&&!this.done&&(e.shells-=_r,r.shells=Math.min(60,r.shells+_r),e.score+=10,this.say({k:"gave",p:e.id,to:r.id,v:_r}))}else if(t.k==="i")this.place(e,t.i,i,s,t.a|0);else if(t.k==="c"){for(let r of e.jobs)this.back(e,r);e.jobs.length=0,e.cur=null}else t.k==="gone"&&(e.on=!1,e.act=!1)}back(t,e){if(e.c){let i=Np(e.L);t.shells=Math.min(60,t.shells+(e.on?i>0?Math.floor(e.c*Math.max(0,1-e.w/i)+.2):0:e.c))}}tap(t,e,i,s){if(s===1){let l=this.thief;l&&l.st<2&&(l.st=3,l.t=0,t.shells=Math.min(60,t.shells+l.got),this.say({k:"chased",p:t.id,x:l.x,z:l.z,v:l.got,from:l.from}));return}let r=.36,a=null;for(let l of this.crabs){if(l.st>3)continue;let o=(l.x-e)*(l.x-e)+(l.z-i)*(l.z-i),c=l.k===2?o*.4:o;c<r&&(r=c,a=l)}if(a){if(this.n-t.tapped<9)return;t.tapped=this.n,this.beat(a,1,t),this.say({k:"tap",x:a.x,z:a.z,c:a,p:t.id});return}for(let l=this.shells.length;l--;){let o=this.shells[l];(o.x-e)*(o.x-e)+(o.z-i)*(o.z-i)<.16&&this.pick(t,l)}}pick(t,e){let i=this.shells.splice(e,1)[0];this.pay(t,i.v),t.score+=6*i.v,this.say({k:"shell",p:t.id,x:i.x,z:i.z,v:i.v})}pay(t,e){t.shells=Math.min(60,t.shells+e),t.found+=e}beat(t,e,i){if(!(t.st>3)&&(t.hp-=e,t.hurt=this.n,!(t.hp>0))){if(t.st=5,t.t=0,i){let s=Gs[t.k].pay;if(t.k===2)for(let r of this.p)r.on&&this.pay(r,s);else this.pay(i,s);i.crabs++,i.score+=20*s}this.say({k:"beaten",x:t.x,z:t.z,c:t,p:i?i.id:-1,v:i?Gs[t.k].pay:0})}}work(t,e){let i=this.s.x;(t.pay+=e)>=Uc&&!this.done&&(t.pay-=Uc,this.pay(t,1),this.say({k:"gift",p:t.id})),t.busy=0,e*=sy;let s=t.jobs[0];if(!s||this.done&&!this.won){t.act=t.team=!1;return}if(this.people>1){let a=!1;if(t.act)for(let l of this.p)l!==t&&l.on&&l.act&&(l.x-t.x)*(l.x-t.x)+(l.z-t.z)*(l.z-t.z)<.72&&(a=!0);a&&!t.team&&this.say({k:"team",p:t.id,x:t.x,z:t.z}),t.team=a,a&&(e*=1.6)}if(!s.on){let[a,l]=s.L[0],o=a-t.x,c=l-t.z,h=Math.sqrt(o*o+c*c),f=(2.6+3*h)*e;if(t.t=s.t,h>f){t.x+=o/h*f,t.z+=c/h*f,t.act=!1;return}t.x=a,t.z=l,s.on=!0,s.w=0,this.say({k:"start",p:t.id,t:s.t})}if(t.act=!0,t.busy=1,s.L.length===1){s.s+=e;let a=Math.sqrt(t.x*t.x+(t.z-Ft)*(t.z-Ft))+1e-6;this.dab(t,s,e,-(t.z-Ft)/a,t.x/a,s.s<.05),s.s>.85&&this.next(t);return}let r=ly[s.t]*e;for(;r>0;){let a=s.L[s.i],l=s.L[s.i+1];if(!l){this.next(t);return}let o=l[0]-t.x,c=l[1]-t.z,h=Math.sqrt(o*o+c*c),f=l[0]-a[0],u=l[1]-a[1],m=Math.sqrt(f*f+u*u)+1e-9;s.dx=f/m,s.dz=u/m,h<=r?(t.x=l[0],t.z=l[1],s.i++,r-=h,s.w+=h):(t.x+=o/h*r,t.z+=c/h*r,s.w+=r,r=0)}this.dab(t,s,e,s.dx,s.dz,!1)}next(t){let e=t.jobs.shift();t.act=!1,this.say({k:"ready",p:t.id,t:e.t})}dab(t,e,i,s,r,a){let l=this.s.x,o=Hn(t.x),c=Vn(t.z),h=t.x-Zt,f=t.z-Ft;for(let u=this.shells.length;u--;){let m=this.shells[u];(m.x-t.x)*(m.x-t.x)+(m.z-t.z)*(m.z-t.z)<.12&&this.pick(t,u)}if(e.t===0){let u=this.parts.filter(d=>d.hp>0&&d.hp<1&&ws(d,h,f)<.13).sort((d,p)=>d.hp-p.hp)[0];if(u){let d=.03*i;u.hp=Math.min(1,u.hp+d*2.4/u.hard),t.score+=d*1400,t.built+=d;return}if(this.parts.some(d=>d.hp>0&&ws(d,h,f)<.05))return;let m=-r,g=s;m*h+g*f<0&&(m=-m,g=-g),l.dig(o+m*7.4,c+g*7.4,3,.017*i,.24);let x=l.pile(o,c,3.3,.034*i,.5);l.pat(o-s*3,c-r*3,3.2,i*1.5),t.built+=x,t.score+=x*1e3,(a||e.w>=(e.nb??.1))&&(e.nb=(e.nb??.1)+.262,this.block(t,t.x,t.z,s,r))}else if(e.t===1){let u=l.dig(o,c,3.4,.052*i,.34);t.score+=u*250;for(let m=this.gems.length;m--;){let g=this.gems[m];(g.x-t.x)*(g.x-t.x)+(g.z-t.z)*(g.z-t.z)<.14&&(g.dug+=u,g.dug>.012&&(this.gems.splice(m,1),this.pay(t,g.v),t.score+=15*g.v,this.say({k:"gem",p:t.id,x:g.x,z:g.z,v:g.v}),this.regem=this.n+1440))}}else if(e.t===2){let u=l.pat(o,c,3.7,i*3.4);t.score+=u*.22;for(let m of this.blocks)(m.x-t.x)*(m.x-t.x)+(m.z-t.z)*(m.z-t.z)<.06&&m.firm<2&&(m.firm=Math.min(2,m.firm+i*4.5),m.firm===2&&this.say({k:"firm",x:m.x,z:m.z,hard:!0}))}else l.pat(o,c,3.4,i*2),(a||e.w>=(e.nb??.05))&&(e.nb=(e.nb??.05)+.15,this.stud(t,t.x,t.z))}block(t,e,i,s,r){if(!this.parts.some(a=>a.hp>0&&ws(a,e-Zt,i-Ft)<.12)){for(let a of this.blocks)if((a.x-e)*(a.x-e)+(a.z-i)*(a.z-i)<.034){a.n=this.n,a.low=0,a.id2=this.no++;return}this.blocks.length>109||(this.blocks.push({id:this.no++,x:e,z:i,dx:s,dz:r,n:this.n,p:t.id,firm:0,low:0,top:0}),this.say({k:"block",p:t.id,x:e,z:i}))}}stud(t,e,i){for(let s of this.peb)if((s.x-e)*(s.x-e)+(s.z-i)*(s.z-i)<.008){s.hp=1,s.n=this.n;return}this.peb.length>139&&this.peb.shift(),this.peb.push({id:this.no++,x:e,z:i,hp:1,n:this.n,p:t.id}),this.held=!0,this.say({k:"stud",p:t.id,x:e,z:i})}hold(){let t=this.s.ar;t.fill(0);let e=(i,s,r,a)=>{for(let l=Math.max(1,Math.floor(Vn(s-r)));l<=Math.min(192,Math.floor(Vn(s+r))+1);l++)for(let o=Math.max(1,Math.floor(Hn(i-r)));o<=Math.min(144,Math.floor(Hn(i+r))+1);o++){let c=-4.5+(o-.5)*.0625-i,h=-8+(l-.5)*.0625-s,f=1-(c*c+h*h)/(r*r);if(f>0){let u=l*146+o;t[u]=Math.max(t[u],a*Math.min(1,f*2.5))}}};for(let i of this.blocks)i.firm>1&&e(i.x,i.z,.23,.55*(i.firm-1));for(let i of this.peb)e(i.x,i.z,.21,.96*Math.min(1,i.hp*1.6));for(let i of this.items)i.gone||(i.k==="net"?e(i.x,i.z,Ss(i.lv),.92*Math.min(1,i.hp*2)):i.k==="reed"&&e(i.x,i.z,.28+.3*i.full+.08*i.lv,.25+.55*i.full));this.held=!1}gem(){let t=this.r;for(let e=0;e<20;e++){let i=-3.6+t()*7.2,s=-1.4+t()*4.4;if(this.parts.some(a=>ws(a,i-Zt,s-Ft)<.45)||this.gems.some(a=>(a.x-i)*(a.x-i)+(a.z-s)*(a.z-s)<.6))continue;let r=t();this.gems.push({id:this.no++,x:i,z:s,v:r<.6?4:r<.9?6:10,dug:0});return}}place(t,e,i,s,r){let a=Se[e];if(!a||this.done)return;let l=this.s,o=l.b[_n(i,s)],c=a.up&&this.over(e,i,s);if(c){let f=uo(c);if(f>t.shells)return;if(t.shells-=f,t.score+=12*f,c.lv++,c.n2=this.n,a.k==="stone")for(let u of c.cells)u[1]*=1.28;else if(a.k==="fence"){c.hp=Math.min(1,c.hp)+.9;for(let u of c.cells)u[1]*=1.12}else a.k==="net"&&(c.hp=1);this.held=!0,this.slow(),this.redo(),this.say({k:"grow",it:c,p:t.id});return}if(a.c>t.shells)return;if(a.k==="bubble"){if(this.dome>0)return;this.dome=9,t.shells-=a.c,t.score+=90;for(let f=1;f<=192;f++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-Zt,g=-8+(f-.5)*.0625-Ft;m*m+g*g<fa*fa&&(l.h[f*146+u]=0)}this.redo(),this.say({k:"dome",p:t.id});return}if(a.k==="ebb"){if(this.ebb>0)return;this.ebb=18,t.shells-=a.c,t.score+=100,this.say({k:"ebb",p:t.id});return}if(a.k==="mend"){let f=0;for(let u of this.parts)u.hp>0&&u.hp<1&&(u.hp=Math.min(1,u.hp+.22),f++);if(!f)return;t.shells-=a.c,t.score+=60,this.say({k:"heal",p:t.id}),this.redo();return}if(a.k==="sun"){if(!this.blocks.length)return;t.shells-=a.c,t.score+=80;for(let f of this.blocks)f.firm=2,l.x.cure(Hn(f.x),Vn(f.z),3.9,.9,1);this.hold(),this.say({k:"sun",p:t.id});return}if(a.tab===5){if(!this.vs||a.k==="mirror"&&this.mirror>0)return;t.shells-=a.c,t.score+=8*a.c,a.k==="mirror"?(this.mirror=cy,this.say({k:"shield",p:t.id})):this.say({k:"send",w:a.k,p:t.id});return}if(a.k==="gull"&&this.items.filter(f=>f.i===e).length>=3||this.items.length>59||!a.free&&!this.free(e,i,s))return;t.shells-=a.c,t.score+=12*a.c;let h={id:this.no++,i:e,k:a.k,x:i,z:s,a:(r%16+16)%16,y:o,p:t.id,hp:1,n:this.n,cells:[],cd:1.2,st:0,t:0,lv:1,full:0};if(a.k==="tower"){for(let f=1;f<=192;f++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-i,g=-8+(f-.5)*.0625-s,x=Math.sqrt(m*m+g*g);if(x>.3)continue;let d=f*146+u,p=ts(An((.265-x)/.09,0,1));p<=0||(l.b[d]=Math.max(l.b[d],o+.5*p),l.k[d]=Math.max(l.k[d],p),l.m[d]=.5,l.r[d]=.12)}t.built+=.07}else if(a.k==="stone")for(let f=1;f<=192;f++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-i,g=-8+(f-.5)*.0625-s,x=(m*m+g*g)/.0484;x<1&&h.cells.push([f*146+u,.36*Math.sqrt(1-x*x)])}else if(a.k==="fence"){let f=yr[h.a],u=yr[(h.a+12)%16],m=.52;for(let g=-m;g<=m;g+=.02)for(let x of[-.022,.022]){let d=_n(i+f*g-u*x,s+u*g+f*x);h.cells.some(p=>p[0]===d)||h.cells.push([d,.46])}}else if(a.k==="tetra")for(let[f,u]of[[0,0],[.15,.04],[-.11,.12],[-.05,-.15]])for(let m=1;m<=192;m++)for(let g=1;g<=144;g++){let x=-4.5+(g-.5)*.0625-i-f,d=-8+(m-.5)*.0625-s-u;(x*x+d*d)/.0064<1&&!h.cells.some(_=>_[0]===m*146+g)&&h.cells.push([m*146+g,f||u?.2:.34])}else if(a.k==="duck")for(let f=1;f<=192;f++)for(let u=1;u<=144;u++){let m=-4.5+(u-.5)*.0625-i,g=-8+(f-.5)*.0625-s;m*m+g*g<.066&&h.cells.push([f*146+u,.22])}else a.k==="gull"?(h.x=Zt,h.z=Ft,h.cd=2):a.k==="pearl"&&(h.cd=6);this.items.push(h),(a.k==="tetra"||a.k==="coral")&&this.slow(),(a.k==="net"||a.k==="reed")&&(this.held=!0),this.redo(),this.say({k:"place",it:h,p:t.id})}free(t,e,i){let s=Se[t];return(s.sea?i>-4.6&&i<-1.9:i>-4.4&&i<3.7)&&!this.parts.some(r=>r.hp>0&&ws(r,e-Zt,i-Ft)<s.r)&&!this.items.some(r=>{if(r.gone||Se[r.i].free||r.k==="net"!=(s.k==="net"))return!1;let a=r.k==="fence"||s.k==="fence"?.12:.55*(Se[r.i].r+s.r);return(r.x-e)*(r.x-e)+(r.z-i)*(r.z-i)<a*a})}over(t,e,i){let s=Math.max(.22,Se[t].r*.9);return this.items.find(r=>r.i===t&&!r.gone&&r.lv<3&&(r.x-e)*(r.x-e)+(r.z-i)*(r.z-i)<s*s)}redo(){let t=this.s.o;t.fill(-9),this.stand();for(let e of this.items)if(!e.gone){for(let[i,s]of e.cells)t[i]=Math.max(t[i],e.y+s);if(e.ice)for(let[i,s]of e.ice)t[i]=Math.max(t[i],s)}if(this.dome>0){let e=this.s.b;for(let i=60;i<=192;i++)for(let s=1;s<=144;s++){let r=-4.5+(s-.5)*.0625-Zt,a=-8+(i-.5)*.0625-Ft,l=Math.sqrt(r*r+a*a);if(l>fa-.07&&l<fa+.07){let o=i*146+s;t[o]=Math.max(t[o],e[o]+1.2)}}}}slow(){let t=this.s.dr;t.fill(0);for(let e of this.items){if(e.gone||e.k!=="coral"&&e.k!=="tetra")continue;let i=e.k==="coral"?.3+.34*e.full+.12*(e.lv-1):.5+.1*(e.lv-1),s=e.k==="coral"?(.1+.55*e.full)*(.7+.3*e.lv):.42*(.7+.3*e.lv);for(let r=Math.max(1,Math.floor(Vn(e.z-i)));r<=Math.min(192,Math.floor(Vn(e.z+i))+1);r++)for(let a=Math.max(1,Math.floor(Hn(e.x-i)));a<=Math.min(144,Math.floor(Hn(e.x+i))+1);a++){let l=-4.5+(a-.5)*.0625-e.x,o=-8+(r-.5)*.0625-e.z,c=1-(l*l+o*o)/(i*i);c>0&&(t[r*146+a]=Math.min(1.4,t[r*146+a]+s*Math.min(1,c*2)))}}}stem(t,e){let i=this.s,s=i.h,r=i.o,a=i.b,l=!1;this.dome>0&&(this.dome=Math.max(0,this.dome-t),this.dome===0&&(l=!0,this.say({k:"burst"}))),this.grown=(this.grown??0)+t;let o=this.grown>1;o&&(this.grown=0);let c=!1;for(let h of this.items){if(h.gone)continue;let f=h.lv,u=_n(h.x,h.z);if(h.k==="coral")h.full<1&&(h.full=Math.min(1,h.full+t/38*(.8+.2*f)),c=!0);else if(h.k==="reed")h.full=Math.min(1,h.full+t/32),s[u]<.02&&(this.n-1)%9===0&&i.x.pile(Hn(h.x),Vn(h.z),4.6+3.4*h.full+f,(4e-4+5e-4*h.full)*(.7+.3*f)*.1,.36);else if(h.k==="sponge"){let m=.055+.045*f;if(s[u]>.006||s[u+3]>.006||s[u-3]>.006||s[u+438]>.006||s[u-438]>.006){if(h.full<m){let g=i.x.suck(Hn(h.x),Vn(h.z),11+2.5*f,(.022+.014*f)*t,.35);h.full+=g,h.drink=g>2e-5?this.n:h.drink??-99}}else h.full=Math.max(0,h.full-t*m/7)}else if(h.k==="duck"){let m=-9;for(let[x]of h.cells){let d=Math.max(s[x+146]>.02?a[x+146]+s[x+146]:-9,s[x-146]>.02?a[x-146]+s[x-146]:-9,s[x+1]>.02?a[x+1]+s[x+1]:-9,s[x-1]>.02?a[x-1]+s[x-1]:-9);d>m&&(m=d)}let g=Math.max(a[u],m>-9?m-.05:-9);h.y+=(g-h.y)*Math.min(1,t*(g>h.y?9:3));for(let x of h.cells)x[1]=.2+.05*f,r[x[0]]=Math.max(a[x[0]],h.y+x[1])}else if(h.k==="penguin"){if(h.st===0)if(h.cd<=0){let m=.62+.14*f,g=0;h.cd=.1;for(let x=0;x<12;x++){let d=_n(h.x+yr[x*4%16]*m*(.5+.04*x),h.z+yr[(x*4+12)%16]*m*(.5+.04*x));s[d]>.05&&g++}g>2&&(h.st=1,h.cd=.45,h.n1=this.n,this.say({k:"breath",it:h}))}else h.cd-=t;else if(h.st===1){if(h.cd-=t,h.cd<=0){let m=.62+.14*f;h.ice=[];for(let g=Math.floor(Vn(h.z-m));g<=Vn(h.z+m)+1;g++)for(let x=Math.floor(Hn(h.x-m));x<=Hn(h.x+m)+1;x++){if(x<1||g<12||x>144||g>192)continue;let d=-4.5+(x-.5)*.0625-h.x,p=-8+(g-.5)*.0625-h.z,_=d*d+p*p,w=g*146+x;_>m*m||_<.03||s[w]<.02||r[w]>a[w]||(h.ice.push([w,a[w]+s[w]+.05+.02*f,s[w]]),s[w]=0)}h.st=2,h.cd=3.6+1.2*f,l=!0,this.say({k:"ice",it:h})}}else if(h.cd-=t,h.cd<=0){for(let[m,,g]of h.ice)s[m]=Math.min(s[m]+g*.8,.8),i.m[m]=1;this.say({k:"thaw",it:h,ice:h.ice.length}),h.ice=null,h.st=0,h.cd=6.5-f,l=!0}}else if(h.k==="whale"){h.cd-=t;let m=a[u]+s[u];h.st===0?h.cd<=0&&m>this.tide+.055&&(h.st=1,h.cd=1.9+.3*f,h.got=0,this.say({k:"gulp",it:h})):h.st===1?(h.got+=i.x.suck(Hn(h.x),Vn(h.z)+3,15+3*f,(.16+.09*f)*t,.2),h.cd<=0&&(h.st=2,h.cd=2.6,h.n1=this.n,this.say({k:"spout",it:h,got:h.got}))):h.cd<=0&&(h.st=0,h.cd=3.2)}}c&&o&&this.slow(),l&&this.redo()}harm(t){let e=this.s,i=0,s=!1,r=!1;for(let l of this.parts){if(l.hp>0){let o=0,c=-9;for(let h of l.ring){let f=e.h[h];f>.012&&(o+=Math.min(f,.26)*(.12+2.7*Math.min(e.sp[h],1)),c=Math.max(c,e.e[h]))}if(o=o/l.ring.length,c>l.wet&&(l.wet=Math.min(c+.05,l.base+l.H)),o>0&&!(this.done&&this.won)&&(l.hp-=o*t*.88/l.hard,l.hurt=1),l.pinch&&(l.hp-=l.pinch/l.hard,l.pinch=0,l.hurt=1),l.hurt===1&&(s=!0),l.hp<=0){l.hp=0;let h=l.H*.16;for(let f of l.in)e.b[f]=Math.max(e.b[f],l.base+h),e.k[f]=.2,e.m[f]=.8,e.r[f]=1;this.say({k:"part",i:l.i,x:Zt+l.x,z:Ft+l.z}),l.k==="keep"&&(r=!0)}}l.hurt=Math.max(0,l.hurt-t),i+=l.w*l.hp}this.hp=i,(r||i<ry)&&!this.done&&(this.done=!0,this.fell=this.t,this.say({k:"over",won:!1}));for(let l of this.items)if(l.k==="fence"&&!l.gone){let o=0;for(let[c]of l.cells){let h=Math.max(e.h[c+146],e.h[c-146],e.h[c+1],e.h[c-1]),f=Math.max(e.sp[c+146],e.sp[c-146],e.sp[c+1],e.sp[c-1]);o+=h*(.25+f)}l.hp-=o/l.cells.length*t*.42,l.hp<=0&&(l.gone=this.n,s=!0,this.say({k:"snap",it:l}))}s&&this.redo();for(let l=this.blocks.length;l--;){let o=this.blocks[l],c=_n(o.x,o.z),h=Math.max(e.b[c],e.b[c+1],e.b[c-1],e.b[c+146],e.b[c-146])-e.b0[c];o.top=Math.max(o.top*(this.n-o.n<60?1:.9995),h),this.n-o.n>70&&h<Math.max(.1,o.top*.5)&&(this.blocks.splice(l,1),this.say({k:"crumble",x:o.x,z:o.z}))}let a=(l,o)=>{let c=_n(l,o),h=e.sp[c];return Math.min(e.h[c],.3)*(.15+h)};for(let l=this.peb.length;l--;){let o=this.peb[l];o.hp-=a(o.x,o.z)*t*.3,o.hp<=0&&(this.peb.splice(l,1),this.held=!0,this.say({k:"shed",x:o.x,z:o.z}))}for(let l of this.items)if(l.k==="net"&&!l.gone){let o=Ss(l.lv)*.6;l.hp-=(a(l.x,l.z)+a(l.x+o,l.z)+a(l.x-o,l.z)+a(l.x,l.z-o))*t*.055/(.7+.3*l.lv),l.hp<=0&&(l.gone=this.n,this.held=!0,this.say({k:"torn",it:l}))}(this.held||(this.n-1)%45===0)&&this.hold();for(let l of this.blocks)e.h[_n(l.x,l.z)]<.02&&l.firm<1&&(l.firm=Math.min(1,l.firm+t/20),l.firm===1&&this.say({k:"firm",x:l.x,z:l.z})),e.x.cure(Hn(l.x),Vn(l.z),3.7,t*.5,.5+.45*Math.min(1,l.firm));this.regem&&this.n>this.regem&&(this.regem=0,this.gems.length<6&&this.gem()),this.items=this.items.filter(l=>!l.gone||this.n-l.gone<270)}life(t,e){let i=this.s,s=this.r;for(let r=0;r<this.W.length;r++){let a=this.W[r];if(a.h0===void 0&&e>a.t-1&&(a.h0=this.hp),!a.left&&e>a.hit+3.6){if(a.left=!0,this.hp>a.h0-(this.vs?.022:.003)&&!this.done){for(let o of this.p)o.on&&(this.pay(o,2),o.score+=40);this.say({k:"kept",i:r,w:a})}else this.done||this.say({k:"leak",i:r});let l=3+Math.round(this.people*1.2)+(r>4?1:0);for(let o=0;o<l;o++)for(let c=0;c<9;c++){let h=-3.3+s()*6.6,f=-1.9+s()*2.5,u=_n(h,f);if(i.h[u]>.05||i.b[u]-i.b0[u]>.12||Math.abs(h)<1.2&&f>.7)continue;let m=s();this.shells.push({id:this.no++,x:h,z:f,v:m<.72?1:m<.93?2:4,a:s(),t:e});break}}}for(let r=this.shells.length;r--;){let a=this.shells[r];e-a.t>1.5&&i.h[_n(a.x,a.z)]>.05&&(this.shells.splice(r,1),this.say({k:"lost",x:a.x,z:a.z}))}}crawl(t,e){let i=this.s,s=this.r;for(;this.spawn.length&&this.spawn[0].t<e;){let r=this.spawn.shift();if(this.done)continue;let a=Gs[r.k],l=r.x!==void 0?r.x:r.a?-r.a*(1.2+2.6*r.r):(r.r-.5)*6.4;this.crabs.push({id:this.no++,k:r.k,x:l,z:-3.1,tx:l,tz:0,st:0,t:0,dug:0,c:0,d:1,foe:r.foe??-1,hp:r.hp?r.hp:r.k===2?a.hp*(.75+.25*this.people)*(.9+.1*this.level):a.hp,max:0,hurt:-999,by:0});let o=this.crabs.at(-1);o.max=o.hp,this.say({k:"crab",c:o})}for(let r=this.crabs.length;r--;){let a=this.crabs[r],l=Gs[a.k],o=_n(a.x,a.z),c=i.h[o];if(a.t+=t,a.st>3){a.t>(a.st===6?1.7:1.1)&&this.crabs.splice(r,1);continue}if(a.st===3){a.by||(a.st=0);continue}if(c>.1&&a.k!==2&&(a.x=An(a.x+.45*t*.5*(i.u[o]+i.u[o-1]),-4.5+.3,-4.5+8.7),a.z=An(a.z+.45*t*.5*(i.v[o]+i.v[o-146]),-4.6,3.4),a.st===2&&(a.st=0)),a.st===0){let x=1e9,d=Zt,p=Ft-.95;for(let _ of this.blocks){let w=(_.x-a.x)*(_.x-a.x)+(_.z-a.z)*(_.z-a.z)*.7+s()*.5;w<x&&(x=w,d=_.x,p=_.z)}if(x>9||s()<.22){let _=1e9;for(let w of this.parts){if(w.hp<=0)continue;let M=w.x1!==void 0?An(a.x-Zt,w.x1,w.x2):w.x,E=w.z1!==void 0?An(a.z-Ft,w.z1,w.z2):w.z,S=(M+Zt-a.x)*(M+Zt-a.x)+(E+Ft-a.z)*(E+Ft-a.z);S<_&&(_=S,d=Zt+M,p=Ft+E)}}if(a.k!==2){for(let _ of this.items)if(_.k==="pit"&&_.st===0&&(_.x-a.x)*(_.x-a.x)+(_.z-a.z)*(_.z-a.z)<11&&s()<.34+.08*_.lv){d=_.x,p=_.z;break}}a.tx=d,a.tz=p,a.st=1,a.t=0}let h=a.tx-a.x,f=a.tz-a.z,u=Math.sqrt(h*h+f*f)+1e-9,m=l.v*t*(c>.05?.6:1);for(let x of this.items)x.k==="lamp"&&(x.x-a.x)*(x.x-a.x)+(x.z-a.z)*(x.z-a.z)<1.1+.4*x.lv&&(m*=.45);this.done&&(m=0);let g=this.parts.find(x=>x.hp>0&&ws(x,a.x+h/u*.1*l.s-Zt,a.z+f/u*.1*l.s-Ft)<.03);if(a.st===1)g?(a.st=2,a.at=g.i,a.t=0):u<.05?(a.st=2,a.at=-1,a.t=0):(a.x+=h/u*Math.min(u,m),a.z+=f/u*Math.min(u,m),a.c=h/u,a.d=f/u,a.t>14&&(a.st=0));else if(a.st===2)if(a.at>=0){let x=this.parts[a.at];if(x.hp<=0){a.st=0;continue}x.pinch=(x.pinch??0)+l.dig*t*1.5,a.t>9&&(a.st=0)}else{let x=i.x.dig(Hn(a.x),Vn(a.z),2.6*(a.k===2?1.6:1),l.dig*t,.1);a.dug+=x,(a.t>6||x<=0)&&(a.st=0,a.dug=0)}}}evil(t){if(this.K.length>24&&(this.K=this.K.filter(s=>s.k!=="foe"||s.t>this.t-12)),this.mirror>0&&(this.mirror=Math.max(0,this.mirror-t)),this.rain>0){this.rain=Math.max(0,this.rain-t),this.s.x.rain(t,Math.min(1,this.rain*1.5));for(let s of this.blocks)s.firm>0&&(s.firm=Math.max(0,s.firm-t/6.5));this.rain===0&&this.say({k:"dry"})}let e=this.thief,i=this.p[this.me];e&&(e.t+=t,e.st===0?e.t>2.2&&(e.st=1,e.t=0,this.say({k:"sits",x:e.x,z:e.z,from:e.from})):e.st===1?e.t>.6&&(e.t-=.6,e.n++,i.shells>0&&e.got<e.max&&(i.shells--,e.got++,this.say({k:"took",x:e.x,z:e.z,p:i.id})),(e.n>7||e.got>=e.max)&&(e.st=2,e.t=0,this.say({k:"stolen",x:e.x,z:e.z,v:e.got,from:e.from}))):e.t>2.4&&(this.thief=null))}foe(t){if(this.done)return 0;if(this.mirror>0&&!t.back&&t.w!=="shells")return this.mirror=0,this.say({k:"mirror",a:t}),-1;let e=this.t,i=this.r;if(t.w==="wave"){let s=Math.max(e+hy,this.foeT+2.8),r=t.n??1,a=s;for(let l=0;l<r;l++,s+=2.7)this.K.push({t:s,H:t.v,w:.92,a:0,s:i()*1e3|0,k:"foe",from:t.from,x:(i()-.5)*1.8});return this.foeT=s-2.7,this.ver++,a+5.2-e}if(t.w==="crabs"){for(let s=0;s<t.v;s++)this.spawn.push({t:e+1.4+.45*s,k:0,a:0,r:i(),foe:t.from});return this.spawn.sort((s,r)=>s.t-r.t),1.6}return t.w==="king"?(this.spawn.push({t:e+1.6,k:2,a:0,r:i(),foe:t.from,hp:t.v}),this.spawn.sort((s,r)=>s.t-r.t),1.8):t.w==="rain"?(this.rain=Math.min(16,this.rain+9),.1):t.w==="thief"?this.thief?0:(this.thief={x:i()<.5?-1.25:1.25,z:Ft-1.05,st:0,t:0,n:0,got:0,max:6,from:t.from},2.2):(t.w==="shells"&&this.pay(this.p[this.me],t.v),0)}guard(t,e){if(this.done)return;let i=this.s,s=this.crabs,r=(a,l,o)=>{let c=l*l,h=null;for(let f of s){if(f.st>2||o&&!o(f))continue;let u=(f.x-a.x)*(f.x-a.x)+(f.z-a.z)*(f.z-a.z);u<c&&(c=u,h=f)}return h};for(let a of this.items){if(a.gone)continue;a.cd-=t;let l=this.p[a.p];if(a.k==="pit")if(a.st===0&&a.cd<=0){let o=r(a,.22+.05*a.lv);o&&(o.k===2?(this.beat(o,4+3*a.lv,l),a.st=2,a.cd=14):(a.st=1,a.c=o.id,a.cd=1.6,o.st=3,o.by=a.id,o.x=a.x,o.z=a.z),this.say({k:"trap",it:a}))}else if(a.st===1&&a.cd<=0){let o=s.find(c=>c.id===a.c);o&&(o.by=0,o.st=1,this.beat(o,99,l)),a.st=2,a.cd=8.5-2*a.lv}else a.st===2&&a.cd<=0&&(a.st=0,a.cd=0);else if(a.k==="clam"){if(a.cd<=0){let o=r(a,1.95+.25*a.lv);if(o&&i.h[_n(a.x,a.z)]<.14){a.cd=1.55-.3*a.lv,a.n1=this.n,a.tx=o.x,a.tz=o.z;let c=Math.sqrt((o.x-a.x)*(o.x-a.x)+(o.z-a.z)*(o.z-a.z))+1e-6,h=o.k===2?.02:.13;o.x+=(o.x-a.x)/c*h,o.z+=(o.z-a.z)/c*h,this.beat(o,1,l),this.say({k:"squirt",it:a,x:o.x,z:o.z})}else a.cd=.15}}else if(a.k==="gull")if(a.t+=t,a.st===0&&a.cd<=0){let o=r({x:Zt,z:Ft-.6},3.6);o?(a.st=1,a.t=0,a.c=o.id,a.cd=1):a.cd=.4}else if(a.st===1&&a.cd<=0){let o=s.find(c=>c.id===a.c&&c.st<4);a.st=2,a.t=0,a.cd=1.7,o?(a.tx=o.x,a.tz=o.z,o.k===2?(this.beat(o,4,l),a.c=-1):(o.by=0,o.st=1,this.beat(o,99,l),o.st=6,o.t=0,o.by=a.id),this.say({k:"swoop",it:a,x:a.tx,z:a.tz})):(a.c=-1,a.tx=a.x,a.tz=a.z)}else a.st===2&&a.cd<=0&&(a.st=0,a.cd=4.6,a.t=0);else if(a.k==="squid"){if(a.st===0&&a.cd<=0){let o=r(a,.95+.12*a.lv);o?(a.st=1,a.c=o.id,a.cd=1.5-.25*a.lv,a.t=0,a.tx=o.x,a.tz=o.z,o.k!==2&&(o.st=3,o.by=a.id),this.say({k:"grab",it:a})):a.cd=.2}else if(a.st===1){a.t+=t;let o=s.find(c=>c.id===a.c);o&&o.k===2&&(this.beat(o,(2+1.3*a.lv)*t,l),a.tx=o.x,a.tz=o.z),(a.cd<=0||!o||o.st>3)&&(o&&o.k!==2&&o.st===3&&(o.by=0,o.st=1,this.beat(o,99,l),this.say({k:"throw",it:a,x:o.x,z:o.z})),a.st=0,a.cd=1.9-.4*a.lv)}}else if(a.k==="turtle"){if(a.st===0){let o=.3,c=null;for(let h of this.blocks){let f=_n(h.x,h.z),u=Math.max(i.b[f],i.b[f+1],i.b[f-1])-i.b0[f],m=Math.sqrt((h.x-a.x)*(h.x-a.x)+(h.z-a.z)*(h.z-a.z)),g=u+.03*m;g<o&&(o=g,c=h)}c&&a.cd<=0?(a.st=1,a.tx=c.x,a.tz=c.z,a.t=0):a.cd<=-2&&(a.cd=0)}if(a.st===1){let o=a.tx-a.x,c=a.tz-a.z,h=Math.sqrt(o*o+c*c);if(a.t+=t,a.c1=o/(h+1e-9),a.c2=c/(h+1e-9),h>.27){let f=(.34+.09*a.lv)*t;a.x+=a.c1*f,a.z+=a.c2*f,a.t>12&&(a.st=0,a.cd=.5)}else a.st=2,a.t=0}else if(a.st===2){a.t+=t;let o=i.x.pile(Hn(a.tx),Vn(a.tz),3.3,(.011+.007*a.lv)*t,.46);i.x.pat(Hn(a.tx),Vn(a.tz),3.3,t*1.6),l.built+=o;for(let c of this.blocks)(c.x-a.tx)*(c.x-a.tx)+(c.z-a.tz)*(c.z-a.tz)<.03&&(c.top=Math.min(c.top,.3));a.t>1.7&&(a.st=0,a.cd=.3)}}else a.k==="pearl"&&a.cd<=0&&(a.cd=6,a.n1=this.n,this.pay(l,a.lv),this.say({k:"pearl",it:a,p:a.p}))}}stop(t){if(!this.done){this.done=this.won=!0,this.first=!!t,this.end=this.t,this.rain=0;for(let e of this.crabs)e.st<3&&this.beat(e,99,null)}}get stars(){return this.won?this.hp>=.8?3:this.hp>=.5?2:1:0}save(){let t=this.s,e=new Float32Array(Nc.length*t.b.length),i={};Nc.forEach((s,r)=>e.set(t[s],r*t.b.length));for(let s of oy)i[s]=this[s];return{a:e.buffer,j:JSON.stringify({...i,regem:this.regem,r:this.rs(),p:this.p.map(({ai:s,...r})=>r),parts:this.parts.map(({hp:s,wet:r,hurt:a,pinch:l=0})=>({hp:s,wet:r,hurt:a,pinch:l})),W:this.W,K:this.K},(s,r)=>s[0]==="_"?void 0:r)}}load({a:t,j:e}){let i=this.s,s=new Float32Array(t),r=JSON.parse(e),a=i.b.length;if(s.length!==Nc.length*a)return;Nc.forEach((f,u)=>i[f].set(s.subarray(u*a,(u+1)*a)));let{p:l,parts:o,r:c,...h}=r;Object.assign(this,h),this.rs(c),l.forEach((f,u)=>Object.assign(this.p[u],f)),o.forEach((f,u)=>Object.assign(this.parts[u],f)),this.q=this.q.filter(f=>f.n>=this.n),i.x.setTide(this.tide),this.held=!1}sum(){let t=this.s.x.sum()>>>0,e=i=>{t=Math.imul(t^Math.floor(i*4096),16777619)>>>0};for(let i of this.p)e(i.x),e(i.z),e(i.shells),e(i.jobs.length);for(let i of this.parts)e(i.hp);e(this.items.length),e(this.shells.length),e(this.blocks.length),e(this.peb.length);for(let i of this.crabs)e(i.x+i.z+i.hp);for(let i of this.items)e(i.x+i.st);return t}get order(){return this.p.filter(t=>t.on||t.score>0).sort((t,e)=>e.score-t.score||t.id-e.id)}},yr=[1,.9238795325112867,.7071067811865476,.3826834323650898,0,-.3826834323650898,-.7071067811865476,-.9238795325112867,-1,-.9238795325112867,-.7071067811865476,-.3826834323650898,0,.3826834323650898,.7071067811865476,.9238795325112867];var Ws=(n=0,t=0,e=0)=>new j(n,t,e),Be=n=>({value:n}),po=(n,t,e)=>n+(t-n)*e,He=(n,t,e)=>n<t?t:n>e?e:n,Es=(n,t,e)=>{let i=He((e-n)/(t-n),0,1);return i*i*(3-2*i)};var is=globalThis.location?.search.includes("test")?"":"?v=4",di=[[.9,.055,.035],[.02,.2,.78],[.96,.52,.015],[.035,.46,.1],[.8,.07,.36],[.015,.5,.58],[.34,.09,.62],[.95,.23,.02]],br=["#ff5a4d","#5aa2ff","#ffcf3a","#5fd97a","#ff7ac0","#3fd9e6","#b58aff","#ff9a4a"],Et={eye:Be(Ws()),sunDir:Be(Ws(0,1,0)),sunC:Be(Ws()),skyC:Be(Ws()),gndC:Be(Ws()),horC:Be(Ws()),zenC:Be(Ws()),glC:Be(Ws()),time:Be(0),tide:Be(0),eve:Be(0),star:Be(0),warm:Be(0),night:Be(0),litK:Be(0),fL:Be(null),fG:Be(null),fA:Be(null),fB:Be(null),fF:Be(null),fW:Be(null),fS:Be(null),fI:Be(null),inT:Be(new ie),gul:Be([new ie,new ie])},Ee=`precision highp float; precision highp sampler2D;
uniform vec3 eye,sunDir,sunC,skyC,gndC,horC,zenC,glC; uniform float time,tide,eve,star,warm,night;
const vec2 F0=vec2(${(-4.5).toFixed(1)},${(-8).toFixed(1)}), FS=vec2(${(144*.0625).toFixed(1)},${(192*.0625).toFixed(1)});
vec2 fuv(vec2 p){ return clamp((p-F0)/FS,.0035,.9965); }
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y); }
float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(k*sqrt(k)); }
/* clear sky; what the air sends from far away is its lowest part */
vec3 clear(vec3 d){ float y=max(d.y,0.), c=dot(d,sunDir), k=1.-exp(-y*4.6); vec3 a=mix(horC,zenC,k)+glC*(hg(c,.55)*.20+hg(c,.86)*.035)*(1.-.55*k); return a; }
vec3 airy(vec3 c,vec3 p){ vec3 r=p-eye; float L=length(r), T=exp(-L*.0011-max(0.,L-60.)*.0010); return c*T+clear(normalize(vec3(r.x,max(r.y,.0),r.z)))*(1.-T); }
vec3 agr(vec3 c){ return c; }`,zc=[[0,40,52,[4.1,3.62,2.95],[.44,.52,.66],[.38,.31,.23],[.74,.82,.92],[.15,.3,.6],[.34,.3,.22]],[.34,32,66,[4.45,3.66,2.66],[.44,.48,.6],[.38,.29,.21],[.88,.84,.82],[.15,.28,.54],[.56,.45,.3]],[.57,21,88,[4.95,3.55,2.1],[.43,.42,.52],[.36,.26,.18],[1.02,.84,.68],[.165,.235,.44],[.84,.58,.32]],[.7,11.5,112,[5.4,3.1,1.36],[.42,.36,.45],[.31,.2,.14],[1.08,.7,.48],[.175,.19,.36],[1.08,.58,.24]],[.79,5.6,131,[5,2.25,.74],[.37,.28,.4],[.25,.145,.11],[.98,.48,.34],[.145,.14,.31],[1.15,.45,.16]],[.835,2.6,140,[1.9,.62,.18],[.27,.225,.37],[.14,.09,.09],[.66,.31,.3],[.085,.092,.24],[.78,.27,.11]],[.865,1.6,145,[0,0,0],[.175,.18,.33],[.075,.065,.08],[.34,.2,.265],[.038,.05,.15],[.36,.14,.09]],[.93,38,-46,[.5,.7,1.16],[.13,.165,.31],[.045,.05,.075],[.135,.15,.265],[.016,.026,.08],[.09,.1,.15]],[1.1,44,-54,[.62,.84,1.36],[.125,.165,.315],[.04,.048,.075],[.095,.13,.25],[.011,.02,.066],[.07,.1,.17]],[3,50,-60,[.64,.88,1.42],[.125,.165,.315],[.04,.048,.075],[.085,.125,.245],[.01,.019,.064],[.07,.1,.17]]],da=(n,t,e,i)=>n.value.set(po(t[0],e[0],i),po(t[1],e[1],i),po(t[2],e[2],i));function Hu(n){let t=0;for(;t<zc.length-2&&zc[t+1][0]<=n;)t++;let e=zc[t],i=zc[t+1],s=He((n-e[0])/(i[0]-e[0]),0,1),r=n>=.865,a=(r&&e[1]<10?i[1]-5*(1-s):po(e[1],i[1],s))*Math.PI/180,l=(r&&e[1]<10?i[2]:po(e[2],i[2],s))*Math.PI/180;Et.sunDir.value.set(Math.sin(l)*Math.cos(a),Math.sin(a),-Math.cos(l)*Math.cos(a)),da(Et.sunC,e[3],i[3],s),da(Et.skyC,e[4],i[4],s),da(Et.gndC,e[5],i[5],s),da(Et.horC,e[6],i[6],s),da(Et.zenC,e[7],i[7],s),da(Et.glC,e[8],i[8],s),Et.eve.value=Es(.4,.78,n)*(1-.6*Es(.84,.93,n)),Et.night.value=Et.star.value=Es(.835,.93,n),Et.warm.value=Es(.74,.87,n)}var uy="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",ss=n=>({value:n}),kp=Pn,pa=64,Xs=256,mo={W:pa,H:Xs,dt:1/14},qs=(n,t,e={})=>{let{mips:i=!1,...s}=e;return new je(n,t,{type:kp,format:tn,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:i,minFilter:i?Kn:Ce,magFilter:Ce,wrapS:ti,wrapT:ti,...s})},go=class{constructor(t,e,i=null,s=4){this.r=t;let r=new Ke;r.setAttribute("position",new Je([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new se(r),this.quad.frustumCulled=!1,this.sc=new ei,this.sc.add(this.quad),this.cam=new ys;let a=(h,f,u={})=>new ve({uniforms:h,vertexShader:uy,fragmentShader:"precision highp float; precision highp sampler2D; varying vec2 u;"+f,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:_i,...u}),l=(h,f)=>{let u=new oi(new Uint16Array(h*f*4),h,f,tn,kp);return u.minFilter=u.magFilter=Ce,u.wrapS=u.wrapT=ti,u.needsUpdate=!0,u};this.A=l(144,192),this.B=l(144,192),this.I=l(pa,Xs),this.I.wrapT=qi,this.line=new Float32Array(146);let o=144*s,c=192*s;this.F=qs(o,c,{count:2});for(let h of this.F.textures)h.minFilter=h.magFilter=Ce;if(this.H=[qs(o,c,{format:Qn}),qs(o,c,{format:Qn}),qs(o,c,{format:Qn})],this.T=qs(o,c,{format:Qn}),this.C=qs(144,192,{format:Qn,mips:!0}),this.soft=a({...Et,tn:ss(e.sandn),rub:ss(e.rub),px:ss(new Wt)},`${Ee} uniform sampler2D fA,fB,tn,rub; layout(location=1) out highp vec4 o2; float ht(vec2 p){ return texture2D(tn,p/3.).b*.0630-.0393; }
			void main(){ vec2 q=u*vec2(${144}.,${192}.)-.5, i=floor(q), f=q-i; vec4 a=vec4(1.-f.x,2.-f.x,1.+f.x,f.x), X=vec4(a.x*a.x*a.x,(4.-6.*f.x*f.x+3.*f.x*f.x*f.x),(4.-6.*(1.-f.x)*(1.-f.x)+3.*(1.-f.x)*(1.-f.x)*(1.-f.x)),f.x*f.x*f.x)/6., Y=vec4((1.-f.y)*(1.-f.y)*(1.-f.y),(4.-6.*f.y*f.y+3.*f.y*f.y*f.y),(4.-6.*(1.-f.y)*(1.-f.y)+3.*(1.-f.y)*(1.-f.y)*(1.-f.y)),f.y*f.y*f.y)/6.;
			vec4 dX=vec4(-.5*(1.-f.x)*(1.-f.x),-2.*f.x+1.5*f.x*f.x,2.*(1.-f.x)-1.5*(1.-f.x)*(1.-f.x),.5*f.x*f.x), dY=vec4(-.5*(1.-f.y)*(1.-f.y),-2.*f.y+1.5*f.y*f.y,2.*(1.-f.y)-1.5*(1.-f.y)*(1.-f.y),.5*f.y*f.y);
			vec3 b=vec3(0.), e=vec3(0.), w=vec3(0.); float fo=0., r=0., k=0., m=0.; for(int y=0;y<4;y++) for(int x=0;x<4;x++){ ivec2 p=clamp(ivec2(i)+ivec2(x-1,y-1),ivec2(0),ivec2(${143},${191})); vec4 s=texelFetch(fA,p,0), t=texelFetch(fB,p,0); float W=X[x]*Y[y]; vec3 g=vec3(W,dX[x]*Y[y],X[x]*dY[y]); b+=s.r*g; float wt=smoothstep(.0008,.004,t.r); e+=(s.r+t.r)*wt*g; w+=wt*g; fo+=t.a*W; r+=s.a*W; k+=max(s.b,0.)*W; m+=s.g*W; }
			vec2 P=F0+u*FS; float fr=1.-smoothstep(.22,.56,k), am=r*(1.-.85*smoothstep(.62,.95,m)), dn=ht(P)*am*(1.-fr*.75)+(texture2D(rub,P*.62).b-.42)*.050*am*fr+(texture2D(rub,P.yx*1.9).b-.42)*.014*am;
			gl_FragColor=vec4(b.x,b.yz/${.0625},b.x+dn); float E=w.x>.004?e.x/w.x:-9.; vec2 s=w.x>.004?(e.yz-E*w.yz)/w.x/${.0625}:vec2(0.); float d=w.x>.004?E-b.x-smoothstep(.35,.0,w.x)*.05:-1.; o2=vec4(d,s,fo); }`.replace(`precision highp float; precision highp sampler2D;
`,`
`),{glslVersion:null}),this.copy=a({t:ss(this.F.textures[0])},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).a,0.,0.,1.); }"),this.none=a({},"void main(){ gl_FragColor=vec4(-9.,0.,0.,1.); }"),this.tone=a({t:ss(null)},"uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).r,0.,0.,1.); }"),this.jump=a({t:ss(null),d:ss(new Wt),k:ss(0),l:ss(0)},"uniform sampler2D t; uniform vec2 d; uniform float k,l; void main(){ vec2 m=texture2D(t,u).xy; for(int j=1;j<4;j++){ float f=float(j); vec2 q=u+d*f; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) break; vec2 a=texture2D(t,q).xy; a.x-=k*f; a.y+=l*f; if(a.x>m.x) m=a; } gl_FragColor=vec4(m,0.,1.); }"),this.other=i,this.L=qs(144,192,{mips:!0}),this.emit=a({...Et},`${Ee} uniform sampler2D fW,fB; void main(){ vec4 B=texture2D(fW,u), V=texture2D(fB,u); float f=clamp(B.w,0.,1.2), s=min(length(V.yz),1.6); gl_FragColor=vec4(vec3(.03,.46,1.)*night*f*(.22+.85*s)*smoothstep(-.02,.01,B.x),1.); }`),!i){let h=new We(2,2),f=this.sg=new Tn;f.index=h.index,f.setAttribute("position",h.attributes.position),this.sa=new ln(new Float32Array(256),4).setUsage(bi),this.sc4=new ln(new Float32Array(256),4).setUsage(bi),f.setAttribute("a",this.sa),f.setAttribute("c",this.sc4),f.instanceCount=0;let u=new se(f,new ve({uniforms:{},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:cn,blending:hn,blendSrc:Fe,blendDst:Fe,vertexShader:`${Ee} attribute vec4 a,c; varying vec2 q; varying vec4 k; void main(){ float R=a.z*5.; q=position.xy*R; k=vec4(c.rgb,a.z); gl_Position=vec4((a.xy+q-F0)/FS*2.-1.,0.,1.); }`,fragmentShader:"precision highp float; varying vec2 q; varying vec4 k; void main(){ float h=k.a, d=dot(q,q)+h*h; gl_FragColor=vec4(k.rgb*h*h*h/(d*sqrt(d))*max(0.,1.-dot(q,q)/(h*h*25.)),1.); }"}));u.frustumCulled=!1,this.ss=new ei,this.ss.add(u)}this.nl=0,this.tops=i?.tops??new ei,this.still=qs(o,c,{format:Qn}),this.old=!0,this.tick=0,this.fresh=!0,Et.fC??=ss(null),this.sh=this.H[0].texture,this.bind(),this.max={blending:hn,blendEquation:Hl,blendSrc:Fe,blendDst:Fe,depthTest:!1,depthWrite:!1,toneMapped:!1,side:cn}}bind(){Et.fA.value=this.A,Et.fB.value=this.B,Et.fF.value=this.F.textures[0],Et.fW.value=this.F.textures[1],Et.fS.value=this.sh,Et.fI.value=this.I,Et.fC.value=this.C.texture,Et.fL.value=this.L.texture}light(t,e,i,s,r,a){if(this.nl>63)return;let l=this.nl++;this.sa.setXYZW(l,t,e,i,0),this.sc4.setXYZW(l,s,r,a,1)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}load(t){let e=t.s;e.x.pack();let i=27648*4;this.A.image.data.set(e.half.subarray(0,i)),this.B.image.data.set(e.half.subarray(i,2*i)),this.A.needsUpdate=this.B.needsUpdate=!0,this.coming(t)}coming(t){let e=t.t,i=Math.floor((e+Xs*mo.dt*.92)/mo.dt),s=t._in??={row:-1,ver:0,d:new Uint16Array(pa*Xs*4)};(s.row<0||s.ver!==t.ver||s.row>i+9)&&(s.ver=t.ver,s.row=Math.floor(e/mo.dt)-8);let r=this.I.image.data!==s.d;if(r&&(this.I.image.data=s.d),s.row<i){let a=this.line,l=t.s.in,o=s.d;a.set(l);let c=0;for(;s.row<i&&c++<300;){s.row++,t.sea(s.row*mo.dt);let h=(s.row%Xs+Xs)%Xs;for(let f=0;f<pa;f++){let u=l[1+Math.round(f/(pa-1)*143)];o[(h*pa+f)*4]=mr.toHalfFloat(u)}}l.set(a),this.I.needsUpdate=!0}else r&&(this.I.needsUpdate=!0);Et.inT.value.set(e,1/(Xs*mo.dt),0,0)}update(){let t=this.r,e=this.other??this,i=this.other?this.other.quick:this.quick,s=t.autoClear;t.autoClear=!1,this.pass(this.soft,this.F),this.old&&(this.old=!1,this.pass(this.none,this.still),t.render(this.tops,this.cam));let[r,a,l]=this.H;this.pass(this.copy,r),this.tone.uniforms.t.value=this.still.texture,Object.assign(this.tone,this.max),this.pass(this.tone,r),this.tone.blending=_i,i?.children.length&&(t.setRenderTarget(r),t.render(i,this.cam)),this.tone.uniforms.t.value=r.texture,this.pass(this.tone,this.C);let o=e.nl>0||Et.night.value>0;if(Et.litK.value=o?1:0,o&&(this.L.texture.generateMipmaps=!e.nl,this.pass(this.emit,this.L)),e.nl&&(e.sg.instanceCount=e.nl,e.sa.needsUpdate=e.sc4.needsUpdate=!0,this.L.texture.generateMipmaps=!0,t.setRenderTarget(this.L),t.render(e.ss,this.cam)),e.nl=0,this.tick++&1&&!this.fresh){t.setRenderTarget(null),t.autoClear=s;return}this.fresh=!1;let c=Et.sunDir.value,h=Math.hypot(c.x,c.z),f=c.y/h,u=this.jump.uniforms,m=144*.0625/r.width*1.15,g=r,x=a,d=m;for(let p=0;p<5;p++)u.t.value=g.texture,u.d.value.set(c.x/h*d/(144*.0625),c.z/h*d/(192*.0625)),u.k.value=f*d,u.l.value=d,this.pass(this.jump,x),g=x,x=x===a?l:a,d*=p===0?3.4:3.6;Et.fS.value=this.sh=g.texture,t.setRenderTarget(null),t.autoClear=s}setFine(t){let e=144*t,i=192*t;if(this.F.width!==e){for(let s of[this.F,...this.H,this.still])s.setSize(e,i);this.old=!0}}},Vu={VS:"varying float hy; vec4 onto(vec3 p){ hy=p.y; return vec4((p.xz-F0)/FS*2.-1.,0.,1.); }",FS:"precision highp float; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"},$s="uniform sampler2D fS,fC,fF,fL; uniform float litK; vec3 lamps(vec2 p){ if(litK<.5) return vec3(0.); vec2 q=(p-F0)/FS, o=max(abs(q-.5)-.5,0.)*FS; return (texture2D(fL,q).rgb+textureLod(fL,q,2.3).rgb*.75+textureLod(fL,q,4.).rgb*.5)*exp(-dot(o,o)*.42-length(o)*.25); } float sunny(vec3 p,float soft){ vec2 d=sunDir.xz/max(length(sunDir.xz),.01), a=(p.xz-F0-FS)/min(d,-.001)*-1., b=(F0-p.xz)/max(d,.001); float t=max(max(max(a.x*step(d.x,0.),a.y*step(d.y,0.)),max(b.x*step(0.,d.x),b.y*step(0.,d.y))),0.); vec2 q=(p.xz+d*(t+.02*step(.0001,t))-F0)/FS; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return 1.; vec2 s=texture2D(fS,q).xy; s.x-=t*sunDir.y/max(length(sunDir.xz),.01); s.y+=t; return 1.-smoothstep(.004,.018+.055*s.y*1.+soft,s.x-p.y); }";var xo=async(n,t=!1,e=2)=>{let i=await createImageBitmap(await(await fetch(n+is)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new Cn(i);return s.flipY=!1,s.wrapS=s.wrapT=qi,s.minFilter=Kn,s.generateMipmaps=!0,s.anisotropy=e,t&&(s.colorSpace=$n),s.needsUpdate=!0,s};function Op(n=512){let t=11,e=()=>(t=t*16807%2147483647)/2147483647,i=new Float32Array(n*n);for(let c=10,h=1;c<200;c*=2,h*=.56){let f=new Float32Array(c*c);for(let x=0;x<c*c;x++){let d=e();f[x]=d*d*(.4+d)}let u=new Float32Array(n),m=new Int32Array(n),g=new Int32Array(n);for(let x=0;x<n;x++){let d=x*c/n,p=Math.floor(d),_=d-p;m[x]=p,g[x]=(p+1)%c,u[x]=_*_*(3-2*_)}for(let x=0,d=0;x<n;x++){let p=m[x]*c,_=g[x]*c,w=u[x];for(let M=0;M<n;M++,d++){let E=u[M],S=m[M],v=g[M];i[d]+=h*((f[p+S]*(1-E)+f[p+v]*E)*(1-w)+(f[_+S]*(1-E)+f[_+v]*E)*w)}}}let s=new Uint8Array(n*n*4),r=n-1,a=(c,h)=>i[(h&r)*n+(c&r)],l=c=>Math.max(0,Math.min(255,c));for(let c=0,h=0;c<n;c++)for(let f=0;f<n;f++)s[h++]=l(127.5+(a(f+1,c)-a(f-1,c))*300),s[h++]=l(127.5+(a(f,c+1)-a(f,c-1))*300),s[h++]=l(a(f,c)*118),s[h++]=255*e();let o=new oi(s,n,n,tn);return o.wrapS=o.wrapT=qi,o.magFilter=Ce,o.minFilter=Kn,o.generateMipmaps=!0,o.anisotropy=2,o.needsUpdate=!0,o}function Bp(n=256){let t=23,e=()=>(t=t*16807%2147483647)/2147483647,i=new Uint8Array(n*n*4),s=new Float32Array(n*n);for(let a=0;a<4;a++){s.fill(0);for(let l=8,o=.62;l<100;l*=2,o*=.45){let c=new Float32Array(l*l);for(let h=0;h<l*l;h++)c[h]=e();for(let h=0,f=0;h<n;h++){let u=h*l/n,m=Math.floor(u),g=u-m,x=g*g*(3-2*g),d=m*l,p=(m+1)%l*l;for(let _=0;_<n;_++,f++){let w=_*l/n,M=Math.floor(w),E=(M+1)%l,S=w-M,v=S*S*(3-2*S);s[f]+=o*((c[d+M]*(1-v)+c[d+E]*v)*(1-x)+(c[p+M]*(1-v)+c[p+E]*v)*x)}}}for(let l=0;l<n*n;l++)i[l*4+a]=Math.max(0,Math.min(255,(s[l]/1.08-.5)*1.35*255+127.5))}let r=new oi(i,n,n,tn);return r.wrapS=r.wrapT=qi,r.magFilter=Ce,r.minFilter=Kn,r.generateMipmaps=!0,r.anisotropy=1,r.needsUpdate=!0,r}async function kc(n,t){let e=await(await fetch(n+is)).blob(),i=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),s=new DataView(i),r=s.getUint32(0,!0),a={},l=4,o=[];for(let h=0;h<r;h++)o.push([s.getUint32(l,!0),s.getUint32(l+4,!0),s.getFloat32(l+8,!0)]),l+=12;let c=()=>{l+=(4-l%4)%4};return o.forEach(([h,f,u],m)=>{let g=new Ke,x=new Int16Array(i,l,h*3);l+=h*6,c();let d=new Int8Array(i,l,h*4);l+=h*4;let p=new Uint8Array(i,l,h);l+=h,c();let _=new Uint16Array(i,l,f*3);l+=f*6,c();let w=new Int8Array(h*4),M=new Uint8Array(h*4),E=new Uint8Array(d.buffer,d.byteOffset,h*4);for(let S=0;S<h;S++)w[S*4]=d[S*4],w[S*4+1]=d[S*4+1],w[S*4+2]=d[S*4+2],M[S*4]=E[S*4+3],M[S*4+1]=p[S];g.setAttribute("position",new Oe(x,3,!0)),g.setAttribute("nor",new Oe(w,4,!0)),g.setAttribute("ak",new Oe(M,4,!1)),g.setIndex(new Oe(_,1)),g.userData.s=u,a[t[m]]=g}),a}var Oc=n=>{let t=a=>a-Math.floor(a),e=t(n[0]*.1031),i=t(n[1]*.1031),s=e,r=e*(i+33.33)+i*(s+33.33)+s*(e+33.33);return e+=r,i+=r,s+=r,t((e+i)*s)},Bc=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=l=>l*l*(3-2*l),r=s(n-e),a=s(t-i);return(Oc([e,i])*(1-r)+Oc([e+1,i])*r)*(1-a)+(Oc([e,i+1])*(1-r)+Oc([e+1,i+1])*r)*a},vo=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},_o=(n,t)=>{let e=Math.hypot(Math.max(0,Math.abs(n)-4.5)/5.4,Math.max(0,t-4)/6.4);return e+(Bc(n*.33+5,t*.33+5)-.5)*.34*vo(0,.35,e)},Ys=(n,t)=>{let e=_o(n,t),i=Math.max(0,t-4);return vo(0,.42,i/6.4)*(.16+.62*Bc(n*.42+3,t*.42+3)+.12*Bc(n*1.3,t*1.3))*(1-vo(.45,.92,e))+(Bc(n*.7,t*.7)-.5)*.1*vo(0,.3,e)-2.3*vo(.46,1.3,e)};var rs=n=>({value:n}),Hp=`uniform sampler2D fI; uniform vec4 inT; const float AL=.055;
float dep(float s){ return .36+tide+.04+AL*min(s,90.); }
/* what the wave looks like s metres before the field: height, slope towards the land */
vec2 swell(float x,float s,float lag){ float D0=dep(0.), dp=dep(s), T=(2./(AL*3.132))*(sqrt(dp)-sqrt(D0)), u=(x+4.5)/9.; float a=smoothstep(16.6,12.,T); vec2 q=vec2(clamp(u,.01,.99),(inT.x+T-lag)*inT.y); float h=texture2D(fI,q).r, g=texture2D(fI,q+vec2(0.,.12*inT.y)).r, k=pow(D0/dp,.25)*a; return vec2(h,-(g-h)/.12/(3.132*sqrt(dp)))*k; }
/* how the ground goes on outside: low dunes, then down into the sea; r: 0 at the field, 1 where the water begins */
uniform sampler2D fG; vec4 island(vec2 p){ return textureLod(fG,(p-vec2(-16.,-8.))/vec2(32.,28.),0.); }
/* how much of the field's own water still counts here */
float own(vec2 p){ return 1.-smoothstep(0.,1.,max(max(0.,abs(p.x)-4.5)/mix(5.,.8,smoothstep(-1.8,.8,p.y)),max(0.,p.y-4.)/.8)); }`;function fy(){let e=new Uint16Array(229376),i=mr.toHalfFloat,s=.06;for(let a=0,l=0;a<224;a++)for(let o=0;o<256;o++){let c=-16+(o+.5)/256*32,h=-8+(a+.5)/224*28,f=Ys(c,h);e[l++]=i(f),e[l++]=i((Ys(c+s,h)-Ys(c-s,h))/(2*s)),e[l++]=i((Ys(c,h+s)-Ys(c,h-s))/(2*s)),e[l++]=i(_o(c,h))}let r=new oi(e,256,224,tn,Pn);return r.magFilter=r.minFilter=Ce,r.needsUpdate=!0,r}function Vp(n,t){Et.fG.value=fy();let e=[],i=[],s=[60,40,28,21,17,14.5];for(let u=13;u>4.6;u-=.42)s.push(u);for(let u of s)e.push(-u);for(let u=0;u<=144;u++)e.push(-4.5+u*.0625);for(let u of s.reverse())e.push(u);for(let u of[4e3,1800,800,420,240,150,105,84,70,60,52,46,41,37,33.6,30.6])i.push(-u);for(let u=28;u>14;u-=.75)i.push(-u);for(let u=14;u>8.05;u-=.3)i.push(-u);for(let u=0;u<=192;u++)i.push(-8+u*.0625);for(let u=4.28;u<14.5;u+=.34)i.push(u);for(let u of[15.5,17,19,22,26,32,40,52,70,95,140,220,400,800,1800,4e3])i.push(u);let r=e.length,a=i.length,l=new Float32Array(r*a*3),o=new Uint32Array((r-1)*(a-1)*6);for(let u=0,m=0;u<a;u++)for(let g=0;g<r;g++)l[m++]=Math.abs(i[u])>60?e[g]*(1+(Math.abs(i[u])-60)/40):e[g],l[m++]=i[u],l[m++]=0;for(let u=0,m=0;u<a-1;u++)for(let g=0;g<r-1;g++){let x=u*r+g,d=x+1,p=x+r,_=p+1;g+u&1?(o[m++]=x,o[m++]=p,o[m++]=d,o[m++]=d,o[m++]=p,o[m++]=_):(o[m++]=x,o[m++]=p,o[m++]=_,o[m++]=x,o[m++]=_,o[m++]=d)}let c=new Ke;c.setAttribute("position",new Oe(l,3)),c.setIndex(new Oe(o,1));let h=new ve({uniforms:{...Et,tn:rs(t.sandn),tc:rs(t.sandc),rub:rs(t.rub),lace:rs(t.foam),rip:rs(t.rip),noi:rs(t.noi),gui:rs(0),br:rs(new ie(0,0,.22,0)),brc:rs(new j(1,1,1))},defines:{FINE:1},vertexShader:`${Ee} uniform sampler2D fF,fW; ${Hp} varying vec3 P; varying float sf; void main(){ vec2 p=position.xy, q=fuv(p); vec4 A=textureLod(fF,q,0.), B=textureLod(fW,q,0.); float s=-8.-p.y, w=smoothstep(-.006,.006,B.x), y; y=mix(A.a,A.r+B.x+B.w*.020*(vn(p*17.+time*3.)-.2),w); float o=own(p); if(o<1.&&s<0.){ float g=A.a+island(p).r, e=tide+.012*sin(p.x*1.1+time*.8)+.010*sin(p.y*.9-time*.6); y=mix(max(g,e),y,o); } sf=y; if(s>0.){ float e=tide+swell(p.x,s,0.).x+(vn(p*.35+vec2(0.,time*.5))-.5)*.05*smoothstep(0.,6.,s); y=mix(e,y,smoothstep(1.1,0.,s)); } P=vec3(p.x,y,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Ee} ${$s} ${Hp} uniform sampler2D fW,fA,fB,tn,tc,rub,lace,rip,noi; uniform float gui; uniform vec4 br,gul[2]; uniform vec3 brc; float wing(vec2 p,vec4 g){ if(g.w<=0.) return 0.; vec2 q=p-g.xy, d=normalize(vec2(1.,g.z)); q=vec2(dot(q,d),dot(q,vec2(-d.y,d.x))); float w=smoothstep(.72,.30,abs(q.y))*smoothstep(.13,.03,abs(q.x+abs(q.y)*.12)-.02), b=smoothstep(.30,.10,abs(q.x))*smoothstep(.10,.03,abs(q.y)); return max(w,b); } varying vec3 P; varying float sf;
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
			gl_FragColor=vec4(airy(c,P),1.); }`}),f=new se(c,h);return f.frustumCulled=!1,n.add(f),{me:f,mat:h}}function Gp(n){let t=new se(new We(2,2),new ve({uniforms:{...Et,inv:rs(new Me)},depthWrite:!1,toneMapped:!1,vertexShader:"uniform mat4 inv; varying vec3 d; void main(){ vec4 a=inv*vec4(position.xy,1.,1.); d=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`${Ee} varying vec3 d; float fb(vec2 p){ float a=0., k=.5; for(int i=0;i<5;i++){ a+=k*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; k*=.5; } return a; }
		void main(){ vec3 v=normalize(d); float y=v.y; vec3 c=clear(vec3(v.x,max(y,0.),v.z)); vec2 q=v.xz/(max(y,0.)+.13); float w=fb(q*vec2(.5,.9)+vec2(time*.004,0.)), a=fb(q*vec2(.8,1.9)+w*1.4+vec2(time*.006,2.)); float cl=smoothstep(.46,.80,a)*smoothstep(.0,.10,y); float s=max(dot(v,sunDir),0.); vec3 lit=sunC*(.21+.22*pow(s,6.)+.16*pow(s,40.))+skyC*.80+horC*.32; float dk=smoothstep(.5,.95,a); c=mix(c,lit*(1.-.38*dk),cl*.80); float cu=smoothstep(.50,.62,fb(vec2(atan(v.x,-v.z)*7.,y*26.)+vec2(time*.004,0.))-.9*abs(y-.055)*7.)*step(0.,y); c=mix(c,(sunC*(.24+.35*pow(s,5.))+skyC*.85+horC*.35)*.98,cu*.80);
			if(y<.17){ float an=atan(v.x,v.z); vec3 hz=clear(normalize(vec3(v.x,.03,v.z))), li=sunC*.055+skyC*.62; float n1=fb(vec2(an*2.1+1.7,4.2)), n2=fb(vec2(an*11.+3.,1.)), h1=.105*smoothstep(.40,.86,n1)*(.72+.5*n2)+.004; c=mix(c,mix(hz,vec3(.62,.50,.52)*li,.40+.22*smoothstep(0.,h1,y)*(1.-n2*.7)),smoothstep(h1+.0016,h1-.0016,y)*step(.42,n1)); float n3=fb(vec2(an*3.7+9.3,7.7)), h2=.052*smoothstep(.50,.80,n3)*(.6+.8*fb(vec2(an*21.,5.))); vec3 gc=mix(vec3(.60,.46,.40),vec3(.20,.27,.15),smoothstep(.35,.7,fb(vec2(an*34.,y*160.))+y*9.-.1)); c=mix(c,mix(hz,gc*li*1.15,.62),smoothstep(h2+.0012,h2-.0012,y)*step(.52,n3)); }
			float dd=dot(v,sunDir); float mo=night*step(.001,sunC.b); c+=sunC*(smoothstep(.99955,.99985,dd)*mix(30.,7.,mo)*(1.-mo*.35*vn(v.xy*260.))+pow(max(dd,0.),1400.)*mix(2.2,.8,mo)+pow(max(dd,0.),120.)*mix(.10,.05,mo))*smoothstep(-.004,.006,y);
			if(star>0.){ vec3 g=v*150., i=floor(g), p=fract(g)-.5; float t=h12(i.xy+i.z*17.3); vec3 of=vec3(h12(i.yz+t),h12(i.zx+t*3.),h12(i.xy+t*5.))-.5; c+=star*vec3(.85,.92,1.1)*smoothstep(.20,.0,length(p-of*.6))*smoothstep(.968,1.,t)*(1.+3.*fract(t*91.))*smoothstep(.04,.35,y)*(.8+.2*sin(time*3.+t*90.))*(1.-cl); }
			gl_FragColor=vec4(c,1.); }`}));return t.frustumCulled=!1,t.renderOrder=5,n.add(t),t}var Wp=[[.8,.76,.68],[.4,.41,.42],[.3,.36,.41],[.45,.31,.21],[.74,.5,.41],[.2,.2,.22],[.66,.6,.5]],qp={x:0,y:0,z:0,w:1},Hc=n=>n-Math.floor(n),Ye=n=>({value:n}),Sr=(n=0,t=0,e=0)=>new j(n,t,e),yo=`${$s} uniform sampler2D fW,fA,tc,rub,noi; const float skip=.075; vec3 skyr(vec3 r){ vec3 c=clear(vec3(r.x,abs(r.y)*.9+.02,r.z)); return mix(vec3(.40,.31,.22)*(sunC*.12+skyC*.8),c,smoothstep(-.12,.10,r.y)); }
vec3 lit(vec3 P,vec3 a,vec3 n,float ao,float gl,float ro,float so){ vec3 v=normalize(P-eye); vec4 A=texture2D(fF,fuv(P.xz)); float nl=dot(n,sunDir); vec3 sd=sunDir/max(length(sunDir.xz),.02); float sh=sunny(P+n*(.006+so)+sd*skip,so); float lo=clamp((P.y-A.a)*3.2+.32,.3,1.); vec3 c=a*(lamps(P.xz)*exp(-max(0.,P.y-A.a)*1.0)*(.55+.30*n.y)*ao*1.4+sunC*sh*max(nl,0.)+(skyC*(.58+.42*n.y)+gndC*(.60-.50*n.y)*(1.-.35*sh*0.))*ao*lo); if(gl>.001){ vec3 h=normalize(sunDir-v); float F=.04+.96*pow(1.-max(dot(n,-v),0.),5.); c=c*(1.-F*gl)+skyr(reflect(v,n))*F*gl*ao+sunC*sh*step(0.,nl)*pow(max(dot(n,h),0.),ro)*(ro+8.)*.040*(.04+.96*pow(1.-max(dot(h,-v),0.),5.))*gl*6.; } return c; }
/* sand on all sides of a thing */
int side(vec3 n){ vec3 a=abs(n); return a.y>max(a.x,a.z)*1.15?1:a.x>a.z?0:2; } vec2 flat2(vec3 p,int s){ return s==1?p.xz:s==0?p.zy:p.xy; }
vec3 grain(vec3 p,vec3 n){ return texture2D(tc,flat2(p,side(n))/2.1).rgb; }
vec3 bump(vec3 p,vec3 n,float s,float k){ int i=side(n); vec2 a=(texture2D(rub,flat2(p,i)*s).xy-.5)*k; return normalize(n-(i==1?vec3(a.x,0.,a.y):i==0?vec3(0.,a.y,a.x):vec3(a.x,a.y,0.))); }`,Gu=`${Ee} attribute vec3 position; attribute vec4 nor,ak; uniform float sc;`,wr=n=>new sa({glslVersion:ro,toneMapped:!1,...n,vertexShader:`#define attribute in
#define varying out
#define texture2D texture
#define textureLod textureLod
uniform mat4 viewMatrix,projectionMatrix;
`+n.vertexShader,fragmentShader:`#define varying in
#define texture2D texture
`+n.fragmentShader.replace("precision highp float; precision highp sampler2D;","precision highp float; precision highp sampler2D; layout(location=0) out highp vec4 oCol;").replaceAll("gl_FragColor","oCol")});function Qp(n,t,e,i){let s={keep:[6,.26,.44,.12,.075,.4],tower:[5,.3,.42,.1,.058,.25],wall:[0,0,0,0,0,0],gate:[0,0,0,0,0,0]},r="uniform vec4 pos,st,sz; vec3 shape(vec3 q,inout vec3 nn,out float e0){ float e=1.-st.x, c=e<.002?0.:vn(q.xz*4.3+st.w)*.62+vn(q.xz*12.+st.w)*.38; e0=e; if(e<.002){ q.y-=st.z; return q; } float k=clamp(e*(.30+1.30*c)-.02*0.,0.,.94), y=max(q.y,0.); q.y=q.y<0.?q.y:y*(1.-k); float mo=smoothstep(.42,.93,e), rr=sz.z>0.?length(q.xz)/sz.z:abs(q.z)/.16; q.y=mix(q.y,min(y,sz.y*(sz.z>0.?.20:.26)*max(0.,1.15-rr*rr*.8)*(.75+.5*c)),q.y<0.?0.:mo); nn=normalize(mix(nn,normalize(vec3(q.x*2.2,.9,q.z*2.2)),mo*.8)); y=max(q.y,0.); float lo=smoothstep(.30,.0,y/sz.y); q.xz+=nn.xz*(e*.11*lo-.055*e*smoothstep(.1,.5,y/sz.y)*(.3+1.4*vn(vec2(atan(q.z,q.x)*3.+st.w,y*9.)))); q.y-=st.z; return q; } vec3 world(vec3 q){ float c=cos(pos.w), s=sin(pos.w); return vec3(q.x*c+q.z*s,q.y,-q.x*s+q.z*c)+pos.xyz; }",a=ku.map((f,u)=>{let m=i[f.k],g=f.k==="wall"&&f.z1!==void 0?f.x<0?-Math.PI/2:Math.PI/2:f.k==="gate"?Math.PI:f.k==="wall"?0:f.k==="tower"?u*1.3:.35,x=f.z1!==void 0?(f.z2-f.z1)/1.2:1,d={...Et,sc:Ye(m.userData.s),pos:Ye(new ie(Zt+f.x,0,Ft+f.z,g)),st:Ye(new ie(1,-9,0,u*3.7)),sz:Ye(new ie(x,f.H,f.r??0,0)),win:Ye(new ie(...s[f.k].slice(0,4))),wi2:Ye(new Wt(...s[f.k].slice(4))),tc:Ye(e.sandc),rub:Ye(e.rub),noi:Ye(e.noi)},p=new se(m,wr({uniforms:d,vertexShader:`${Gu} ${r} varying vec3 Q,P,N; varying vec2 E; void main(){ float e; vec3 a=position*sc; a.x*=sz.x; Q=a; vec3 nn=nor.xyz; vec3 q=shape(a,nn,e); float c=cos(pos.w), s=sin(pos.w); N=vec3(nn.x*c+nn.z*s,nn.y,-nn.x*s+nn.z*c); P=world(q); E=vec2(ak.x/255.,e); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Ee} ${yo} uniform vec4 pos,st,sz,win; uniform vec2 wi2; varying vec3 Q,P,N; varying vec2 E; void main(){ vec3 n=normalize(N); float e=E.y; vec4 M=texture2D(noi,vec2(P.x+P.z*.83,P.y)*.52+st.w*.13); float nz=M.r, er=clamp(e*1.5*(.4+1.2*nz),0.,1.); n=bump(P,n,1.7,.30+1.5*er); n=bump(P+.37,n,6.3,.22+.35*er); vec3 a=grain(P,n); a*=.93+.10*texture2D(noi,vec2((Q.x+Q.z)*.06,P.y*7.2)).g+.12*(M.b-.5); float dry=smoothstep(.35,.95,E.x)*(.55+.45*smoothstep(0.,.5,Q.y/sz.y)); a=mix(pow(a,vec3(1.16))*vec3(.87,.765,.65),a*vec3(1.01,.925,.82),dry);
				float wl=st.y+.055*(M.a-.35), wt=smoothstep(wl+.025,wl-.02,P.y); wt=max(wt,smoothstep(.10,.0,Q.y)*.55); a=mix(a,pow(a,vec3(1.30))*vec3(.62,.58,.545),wt); float ao=E.x*mix(1.,.75,er); vec3 c=lit(P,a,n,ao,wt*.55*smoothstep(-9.,-1.,st.y),38.,.006);
				if(warm>0.&&win.x>0.){ float s=6.28319/win.x, an=atan(Q.z,Q.x)+win.y, r=length(Q.xz); an=mod(an+s*.5,s)-s*.5; float x=r*sin(an), y=Q.y-win.z; float d=y>0.?length(vec2(x,y))-wi2.x*.5:max(abs(x)-wi2.x*.5,-y-win.w); float fl=.86+.14*sin(time*7.+st.w*3.+floor((an+3.)/s))*sin(time*11.3+st.w); c+=vec3(3.4,1.45,.36)*warm*st.x*fl*(smoothstep(.004,-.006,d)*2.2+.10*exp(-max(d,0.)*22.))*step(r,wi2.y); }
				gl_FragColor=vec4(airy(c,P),1.); }`}));p.frustumCulled=!1,p.renderOrder=-2,n.add(p);let _=new se(m,wr({uniforms:d,...t.max,vertexShader:`${Gu} ${r} ${Vu.VS} void main(){ float e; vec3 nn=nor.xyz, a=position*sc; a.x*=sz.x; gl_Position=onto(world(shape(a,nn,e))); }`,fragmentShader:"precision highp float; precision highp sampler2D; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"}));return _.frustumCulled=!1,t.tops.add(_),{m:p,t:_,u:d,sink:0}}),l=new We(1,1,14,5);l.translate(.5,0,0);let o=new se(l,wr({uniforms:{...Et,at:Ye(Sr()),tc:Ye(e.sandc),rub:Ye(e.rub),noi:Ye(e.noi)},side:cn,vertexShader:`${Ee} attribute vec3 position; uniform vec3 at; varying vec3 P,N; varying vec2 k; void main(){ float x=position.x, w=time*5.2-x*7.5; vec3 q=vec3(x*.46,position.y*.24*(1.-x*.86)-.05*x*x,.055*x*sin(w)+.02*x*sin(w*1.7+1.)); vec3 d=normalize(vec3(.86,0.,.42)); P=at+d*q.x+vec3(0.,q.y,0.)+vec3(-d.z,0.,d.x)*q.z; float g=.055*x*cos(w)*-7.5*2.1; N=normalize(vec3(-d.z,0.,d.x)-d*g*.8+vec3(0.,.12,0.)); k=vec2(x,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Ee} ${yo} varying vec3 P,N; varying vec2 k; void main(){ vec3 n=normalize(N), v=normalize(P-eye); if(dot(n,v)>0.) n=-n; vec3 a=vec3(.74,.035,.030); a=mix(a,vec3(.86,.80,.70),smoothstep(.05,.035,abs(k.y/(1.-k.x*.86)*.9)-.02)*0.); a*=.9+.2*vn(k*vec2(90.,60.)); float th=max(dot(-n,sunDir),0.); vec3 c=lit(P,a,n,1.,.12,24.,.02)+a*sunC*th*.42; gl_FragColor=vec4(airy(c,P),1.); }`}));o.frustumCulled=!1,n.add(o);let c=new qa(.0085,.011,.62,7),h=new se(c,wr({uniforms:{...Et,at:Ye(Sr()),tc:Ye(e.sandc),rub:Ye(e.rub),noi:Ye(e.noi)},vertexShader:`${Ee} attribute vec3 position,normal; uniform vec3 at; varying vec3 P,N; void main(){ P=at+position; N=normal; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Ee} ${yo} varying vec3 P,N; void main(){ vec3 c=lit(P,vec3(.50,.36,.21)*(.8+.4*vn(vec2(P.y*70.,P.x*200.))),normalize(N),1.,.2,20.,.02); gl_FragColor=vec4(airy(c,P),1.); }`}));return h.frustumCulled=!1,n.add(h),{P:a,pose(f,u){let m=!1,g=f._c??=a.map(()=>({sink:0})),x=g[0];f.parts.forEach((_,w)=>{let M=a[w],E=M.u.st.value,S=g[w];S.hp=S.hp===void 0||u===0&&!S.on?_.hp:S.hp+(_.hp-S.hp)*Math.min(1,u*5);let v=_.hp<=0;S.sink=v?Math.min(2,S.sink+u*1.4):0;let b=Math.max(v?0:.03,S.hp);(Math.abs(b-E.x)>.0015||M.u.pos.value.y!==_.base-.015||S.sink!==E.z)&&(m=!0,E.x=b),E.y=_.wet,E.z=S.sink,M.u.pos.value.y=_.base-.015,M.m.visible=M.t.visible=S.sink<1.4,S.on=!0}),m&&(t.old=!0);let d={u:a[0].u,sink:x.sink},p=f.parts[0].base+1.45*(1-(1-d.u.st.value.x)*.75)-d.sink;o.material.uniforms.at.value.set(Zt+0,p+.42,Ft+.02),h.material.uniforms.at.value.set(Zt,p+.24,Ft+.02),o.visible=h.visible=d.sink<1.2},fresh(){t.old=!0}}}function jn(n,t,e,i,{bend:s="",look:r,tex:a,shadow:l=!0,more:o={},wet:c=!1,two:h=!1,head:f=""}){let u=new Tn;u.index=e.index;for(let w of["position","nor","ak"])u.setAttribute(w,e.attributes[w]);let m={};for(let[w,M]of[["a",4],["r",4],["c",4]])m[w]=new ln(new Float32Array(i*M),M).setUsage(bi),u.setAttribute(w,m[w]);u.instanceCount=0;let g={...Et,sc:Ye(e.userData.s),tc:Ye(a.sandc),rub:Ye(a.rub),noi:Ye(a.noi),...o},x=`${Gu} ${f} attribute vec4 a,r,c; vec3 turn(vec3 v){ return v+2.*cross(r.xyz,cross(r.xyz,v)+r.w*v); } vec3 form(vec3 q,float k,inout vec3 n){ ${s} return turn(q*abs(a.w))+a.xyz; }`,d=[],p=new se(u,wr({uniforms:g,vertexShader:`${x} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec3 n=nor.xyz; Q=position*sc; M=n; P=form(Q,ak.y,n); N=turn(n); C=c; E=vec2(ak.x/255.,ak.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Ee} ${yo} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec3 n=normalize(N), a=C.rgb, em=vec3(0.); float ao=E.x, gl=.1, ro=30., so=.006; ${h?"if(dot(n,P-eye)>0.) n=-n;":""} ${r} gl_FragColor=vec4(airy(lit(P,a,n,ao,gl,ro,so)+em,P),1.); }`,side:h?cn:Ji}));if(p.frustumCulled=!1,p.renderOrder=-1,n.add(p),c){let w=new se(u,wr({uniforms:g,vertexShader:p.material.vertexShader.replace(/^[^]*?uniform mat4 viewMatrix,projectionMatrix;\n/,""),transparent:!0,depthWrite:!1,depthFunc:Kr,blending:hn,blendSrc:Ja,blendDst:ni,blendSrcAlpha:Jn,blendDstAlpha:Fe,fragmentShader:`${Ee} ${yo} varying vec3 Q,P,N,M; varying vec4 C; varying vec2 E; void main(){ vec4 B=texture2D(fW,fuv(P.xz)); float e=texture2D(fF,fuv(P.xz)).r+B.x; if(B.x<.012||P.y>e) discard; vec3 r=eye-P; for(int i=1;i<4;i++){ vec3 q=P+r*(float(i)*.045); if(texture2D(fF,fuv(q.xz)).r>q.y+.02) discard; } vec3 n=normalize(N), a=C.rgb, em=vec3(0.); float ao=E.x, gl=.1, ro=30., so=.006; ${r} float t=(e-P.y)*(1.+length(r)/max(r.y,.4)); vec3 c=lit(P,a,n,ao,0.,ro,so)*exp(-vec3(3.2,.7,.4)*t)+em; gl_FragColor=vec4(c,exp(-t*1.5)*.80*(1.-smoothstep(.15,.75,B.w))); }`}));w.frustumCulled=!1,w.renderOrder=2,n.add(w),d[0]=w}if(l){let w=new se(u,wr({uniforms:g,...t.max,vertexShader:`${x} ${Vu.VS} void main(){ vec3 n=nor.xyz; gl_Position=onto(form(position*sc,ak.y,n)); if(a.w<0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; precision highp sampler2D; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }"}));w.frustumCulled=!1,(t.quick??=new ei).add(w),d[1]=w}let _=0;return{m:p,begin(){_=0},add(w,M,E,S,v,b,P,T,I=0){if(_>=i)return;let L=_++*4;m.a.array.set([w,M,E,S],L),m.r.array.set([v.x,v.y,v.z,v.w],L),m.c.array.set([b,P,T,I],L)},end(){u.instanceCount=_;let w=_>0;if(p.visible=w,d[0]&&(d[0].visible=w),d[1]&&(d[1].visible=w),w)for(let M in m)m[M].clearUpdateRanges(),m[M].addUpdateRange(0,_*4),m[M].needsUpdate=!0}}}var jp=new Yi,Wu=new Yn,dy=new Yn,Xp=Sr(0,1,0),$p=Sr(),he=(n,t,e,i="YXZ")=>Wu.setFromEuler(jp.set(n,t,e,i)),t0=(n,t,e,i)=>{let s=n.s,r=n.at(t,e),a=(s.b[r+1]-s.b[r-1])/.125,l=(s.b[r+146]-s.b[r-146])/.125;return $p.set(-a,1,-l).normalize(),Wu.setFromUnitVectors(Xp,$p),Wu.multiply(dy.setFromAxisAngle(Xp,i))},Dn=n=>n<=0?0:n>1.6?1:1-Math.exp(-5.2*n)*Math.cos(10.5*n);function e0(n,t,e,i,s,r){let a={..._y(n,t,e,r),stone0:jn(n,t,i.stone0,16,{tex:e,look:Zp}),stone1:jn(n,t,i.stone1,16,{tex:e,look:Zp}),fence:jn(n,t,i.fence,24,{tex:e,look:gy,bend:"if(c.x<1.){ float i=clamp(floor(q.y/.118+.18),0.,4.), f=clamp(c.x*5.5-i,0.,1.); q.y+=(1.-f)*(1.-f)*.75; q.x+=(1.-f)*.14*sin(i*2.); q*=step(.001,f); } if(c.w>0.){ float e=c.w; q.y-=e*.30*(q.y+.2); q.z+=e*(q.y+.2)*.9; }"}),pot:jn(n,t,s.tower,24,{tex:e,bend:"q=vec3(q.x*1.02,q.y*.52,q.z*1.02); q.y*=clamp(c.w,.02,1.); float w=vn(q.xz*9.+a.xz*7.); q.y-=(1.-c.w)*.16*w*smoothstep(.0,.3,q.y); q.xz*=1.+(1.-c.w)*.22;",look:"a=grain(P,n); n=bump(P,n,1.9,.35+1.2*(1.-C.w)); n=bump(P+.37,n,6.3,.22); a=mix(pow(a,vec3(1.18))*vec3(.82,.765,.70),a,.45*smoothstep(.4,1.,E.x)); a=mix(a,pow(a,vec3(1.3))*.60,smoothstep(.14,.02,Q.y*.52)*.8); gl=.05;"}),scallop:jn(n,t,i.scallop,40,{tex:e,look:Jp,shadow:!1}),snail:jn(n,t,i.snail,50,{tex:e,look:Jp,shadow:!1}),star:jn(n,t,i.star,16,{tex:e,look:"a=mix(vec3(.80,.26,.075),vec3(.88,.50,.22),smoothstep(.45,.9,vn(Q.xz*420.)))*(.85+.2*E.x); n=normalize(n+.35*(vec3(vn(Q.xz*600.),.5,vn(Q.zx*600.))-.5)); gl=.25; ro=26.;",shadow:!1}),ice:jn(n,t,r.ice,420,{tex:e,shadow:!1,look:"float f=pow(1.-max(dot(n,-normalize(P-eye)),0.),2.); n=normalize(n+.25*(texture2D(noi,Q.xy*9.+C.x).rgb-.5)); a=mix(vec3(.38,.66,.82),vec3(.86,.95,1.),f*.7+.3*texture2D(noi,Q.xy*5.+C.x).r); gl=1.; ro=150.; em=vec3(.10,.24,.34)*(skyC*1.4+sunC*.05)+vec3(.05,.30,.62)*night*.6; em+=vec3(.8,.95,1.)*sunC*.10*step(.93,texture2D(rub,Q.xy*3.+C.x*7.+floor(time*3.)*.13).a);"}),crab:jn(n,t,i.crab,40,{tex:e,bend:"if(k>1.5){ float i=k-2., sd=i<3.5?-1.:1., j=mod(i,4.), ph=c.w*9.+j*2.2+(sd>0.?1.57:0.); vec3 h=vec3(sd*.05,.044,.018-.020*j); vec3 d=q-h; float o=smoothstep(0.,.05,abs(d.x)); float sw=sin(ph)*.55*o*step(.001,c.w), li=max(0.,cos(ph))*.022*o*step(.001,c.w); float cs=cos(sw*.5), sn=sin(sw*.5); d.xz=vec2(d.x*cs-d.z*sn,d.x*sn+d.z*cs); q=h+d+vec3(0.,li,0.); }",look:"if(E.y>.5&&E.y<1.5){ a=vec3(.012); gl=1.; ro=160.; } else { float s=vn(Q.xz*160.)*.6+vn(Q.xz*60.)*.4; vec3 k0=C.x<.5?vec3(.70,.10,.028):C.x<1.5?vec3(.10,.17,.30):vec3(.36,.022,.045), k1=C.x<.5?vec3(.86,.30,.09):C.x<1.5?vec3(.34,.44,.58):vec3(.78,.16,.10); a=mix(k0,k1,smoothstep(.35,.8,s)); em=vec3(1.,.8,.6)*C.y*.7; a=mix(a,vec3(.93,.72,.50),smoothstep(.2,-.6,M.y)*.75); if(E.y>1.5) a*=vec3(1.02,1.1,1.1); gl=.55; ro=34.; n=normalize(n+.22*(vec3(vn(Q.xz*300.),.5,vn(Q.zx*300.))-.5)); }"}),shovel:jn(n,t,i.shovel,8,{tex:e,look:Kp}),gull:jn(n,t,i.gull,8,{tex:e,bend:"float al=max(0.,abs(q.x)-.04), f=sin(c.w)*c.r, h=sin(c.w-1.)*c.r; q.y+=f*.62*al+h*.9*pow(max(0.,al-.22),1.35)+.10*al; q.x*=1.-.12*abs(f); if(k>1.5) n=normalize(n-vec3(sign(q.x)*(f*.6+.1),0.,0.));",look:"a=vec3(.90,.90,.89); if(E.y>.5&&E.y<1.5) a=vec3(.90,.50,.06); else if(E.y>1.5){ a=mix(a,vec3(.50,.54,.59),smoothstep(-.1,.25,M.y)); a=mix(a,vec3(.045),smoothstep(.45,.50,abs(Q.x)+Q.z*.25)); a=mix(a,vec3(.9),smoothstep(.555,.57,abs(Q.x))*step(abs(Q.x),.59)); } a*=.92+.12*vn(Q.xz*vec2(140.,30.)); gl=.03; so=.05;",shadow:!1}),bucket:jn(n,t,i.bucket,48,{tex:e,look:`if(E.y>.5) a=vec3(.86,.85,.82); ${Kp}`})},l=[],o=M=>{let E=Math.random()<.5?-1:1;l.push({t:M,d:E,z:4.5+4*Math.random(),y:2.3+1.2*Math.random(),v:2.5+.8*Math.random(),b:(Math.random()-.5)*.1,ph:Math.random()*6})},c=5,h=[1,1.24,1.5],f=[[1,.36,.42],[1,.56,.18],[.66,.36,.95]],u=new Set(["palm","grass"]),m=M=>{for(let E in a)u.has(E)||a[E][M]()},g=new Yn,x=my(n),d=null,p=M=>{let E=5,S=()=>(E=E*16807%2147483647)/2147483647,v=M.s,b=(T,I)=>v.b0[M.at(Math.min(4.4,Math.max(-4.4,T)),Math.min(3.9,I))]+Ys(T,I);a.palm.begin(),a.grass.begin();for(let[T,I,L,D]of[[-4.9,6.9,1.05,.4],[-6.1,6.3,.86,2.2],[5.6,7.6,1.12,3.4],[6.7,6.6,.9,5],[2.2,8.6,.95,1.3],[-1.6,9.2,.8,4.1]])a.palm.add(T,b(T,I)-.06,I,L,he(0,D,0),1,1,1,0);let P=0;for(let T=0;T<900&&P<88;T++){let I=(S()-.5)*15,L=4.6+6.5*S(),D=b(I,L),H=_o(I,L);D<.5||H>.85||S()>.25+(D-.5)*1.6||(a.grass.add(I,D-.02,L,.8+.9*S(),he(0,S()*6.3,0),S(),S(),S(),0),P++)}a.palm.end(),a.grass.end()},_=(M,E,S,v,b)=>(M[E]=M[E]===void 0||v===0&&M[E]===void 0?S:M[E]+(S-M[E])*Math.min(1,v*b),M[E]),w=(M,E,S,v,b)=>{if(M[E]===void 0)return M[E]=S;let P=S-M[E];return P-=Math.PI*2*Math.round(P/(Math.PI*2)),M[E]+=P*Math.min(1,v*b)};return{f:a,plant:p,bird:o,dome:x,pose(M,E,S,v,b,P=!1){m("begin");let T=M.s,I=M.t,L=y=>(M.n-y)/90,D=(y,k)=>T.b[M.at(y,k)],H=146,q=(y,k)=>{let U=M.at(y,k),O=T.b;return O[U]*.44+.14*(O[U+1]+O[U-1]+O[U+H]+O[U-H])},Y=Et.night.value,J=.22+.78*Math.max(Y,.55*Et.eve.value),ot=y=>{let k=y.n2?L(y.n2):9,U=h[Math.max(0,y.lv-2)],O=h[y.lv-1];return U+(O-U)*Dn(k*1.7)};for(let y of M.blocks){let k=L(y.n),U=_(y,"_y",q(y.x,y.z),E,9),O=y.top>.05?Math.min(1,(U-T.b0[M.at(y.x,y.z)])/(y.top*.8)):1,V=y._p=Math.max(y._p??0,1),$=y.id2?Dn(k*1.5+.3):Dn(k*1.5),lt=(1-O)*.9;a.block.add(y.x,U-.262-.24*(1-$),y.z,.98*(.7+.3*$),he(.05*Math.sin(y.id*1.9)+lt*Math.sin(y.id),Math.atan2(-y.dz,y.dx),.05*Math.sin(y.id*2.7)+lt*Math.cos(y.id)),_(y,"_f",Math.min(1,y.firm),E,3),Math.max(0,y.firm-1),1,0)}for(let y of M.peb){let k=L(y.n),U=y.x-Zt,O=y.z-Ft,V=Math.hypot(U,O)||1,$=U/V,lt=O/V;for(let st=0;st<8;st++){let xt=y.id*8+st,Lt=Hc(xt*.7549),Dt=Hc(xt*.5698),Gt=Hc(xt*.8191),Kt=st<7?.065+.205*(st+Lt)/7:-.09-.09*Lt,Nt=(Dt-.5)*.19,Qt=y.x+$*Kt-lt*Nt,Ue=y.z+lt*Kt+$*Nt,ce=Math.min(1,Math.max(0,(k-st*.04)/.2));if(ce<=0)continue;let rn=Wp[(xt*5+y.id)%Wp.length];a.peb.add(Qt,q(Qt,Ue)-.002+.45*(1-ce*ce),Ue,(.72+.62*Gt)*Math.min(1,.45+y.hp)*(ce<1?-1:1),he(Lt*6,Dt*6,Gt*6),rn[0],rn[1],rn[2],xt%13)}}let z=(y,k)=>y<.32?k*(1-(y/.32)**2):y<.52?k*.1*Math.sin((y-.32)/.2*Math.PI):0;for(let y of M.items){let k=L(y.n),U=ot(y),O=D(y.x,y.z),V=y.id;if(y.k==="stone")a[V%2?"stone1":"stone0"].add(y.x,y.y+.1*U+z(k,1.1),y.z,(.86+V*37%10*.012)*U*(k<.3?-1:1),he(V*1.7,V*2.3,V),1,.9+V*13%7*.03,1,V%97);else if(y.k==="tetra")a.tetra.add(y.x,O-.03+z(k,1.3),y.z,U*(k<.3?-.98:.98),he(.06*Math.sin(V),V*2.1,.05),1,1,1,V%97);else if(y.k==="fence"){let $=y.gone?L(y.gone):0;if($>2.5)continue;a.fence.add(y.x,y.y+.02-$*.3,y.z,1+.1*(y.lv-1),he($*.6,-Math.acos(yr[y.a])*(y.a>8?-1:1),(1-Math.min(1,y.hp))*.1*(V%2?1:-1)),Math.min(1,k/.9),1,1,y.gone?Math.min(1,$):0)}else if(y.k==="tower"){let $=Math.min(1,Math.max(0,(O-y.y)/.49));if($>.12&&k>.36&&a.pot.add(y.x,y.y-.01,y.z,1,he(0,V*2.1,0),1,1,1,$),k<1.5){let lt=di[y.p],st=k<.36?z(k,1.2):k<.72?-.02*Math.sin((k-.36)*17):(k-.72)**2*1.9,xt=k<1.1?1:1-(k-1.1)/.4;a.bucket.add(y.x,y.y+.53+st,y.z,2.45*xt*(k<.32||k>.8?-1:1),he(Math.PI+(k>.72?(k-.72)*1.2:0),V,0),lt[0],lt[1],lt[2],0)}}else if(y.k==="coral"){let $=f[V%3],lt=(.3+.75*y.full)*U*Dn(k*1.4);a.coral.add(y.x,O-.02,y.z,lt,he(0,V*1.7,0),$[0],$[1],$[2],0),Y>.02&&t.light(y.x,y.z,.22,$[0]*.5*Y,$[1]*.5*Y,$[2]*.5*Y)}else if(y.k==="net"){let $=y.gone?L(y.gone):0,lt=Math.min(1,k/.55);$<2.6&&a.net.add(y.x,O,y.z,(Ss(y.lv)+(y.n2?(Ss(y.lv-1)-Ss(y.lv))*Math.exp(-6*L(y.n2)):0))*(.5+.5*lt)*1.06,qp,y.gone?Math.max(0,.35-$*.3):Math.min(1,.35+y.hp),y.gone?$*.25:(1-lt)*(1-lt),0,V%11)}else if(y.k==="reed"){let $=Math.round(1+4.4*y.full+1.5*y.lv),lt=Dn(k*1.4)*(.55+.45*y.full)*(.92+.1*y.lv);for(let st=0;st<$;st++){let xt=st*2.4+V,Lt=st?.06+.045*st*(.6+.4*y.full):0,Dt=y.x+Math.sin(xt)*Lt,Gt=y.z+Math.cos(xt)*Lt;a.reed.add(Dt,q(Dt,Gt)-.02,Gt,lt*(1-.05*st),he(0,xt*3,0),Hc(st*.618+V*.3),1,1,0)}}else if(y.k==="sponge"){let $=.055+.045*y.lv,lt=L(y.drink??-999)<.2?1:0;a.sponge.add(y.x,O-.02,y.z,.92*U*Dn(k*1.4)*(1+.025*lt*Math.sin(v*17)),he(0,V*1.3,.03*lt*Math.sin(v*11)),1,1,1,_(y,"_f",y.full/$,E,5))}else if(y.k==="duck"){let $=y.y>O+.03?1:0;a.duck.add(y.x,y.y-.02+.012*$*Math.sin(v*3+V),y.z,(.94+.1*y.lv)*Dn(k*1.3),he($*.1*Math.sin(v*2.3+V),Math.PI+.35*Math.sin(V*2.1)+$*.2*Math.sin(v*.8),$*.1*Math.sin(v*2.9+V)),1,1,1,0)}else if(y.k==="penguin"){let $=y.st===1?1:0,lt=_(y,"_u",$,E,12);if(a.penguin.add(y.x,O-.005+Math.abs(Math.sin(v*3.1+V))*.012*(1-lt),y.z,.98*U*Dn(k*1.3),he(0,Math.PI+.5*Math.sin(v*.45+V),.055*Math.sin(v*3.1+V)*(1-lt)),lt,1,1,lt*(.6+.4*Math.sin(v*34))+.06+.05*Math.sin(v*1.7)),y.ice){let st=y.st===2?Math.max(0,Math.min(1,(3.6+1.2*y.lv-y.cd)*5)):0,xt=Math.min(1,y.cd*4),Lt=y.ice,Dt=Math.max(1,Math.round(Lt.length/130));for(let Gt=0;Gt<Lt.length;Gt+=Dt){let[Kt,Nt]=Lt[Gt],Qt=-4.5+(Kt%146-.5)*.0625,Ue=-8+(Math.floor(Kt/146)-.5)*.0625,ce=Gt*7919%97/97;a.ice.add(Qt+(ce-.5)*.05,Nt-.15+.07*ce,Ue,(.85+.75*ce)*st*(.4+.6*xt)*(Dt>1?1.15:.9),he((ce-.5)*.7,ce*40,(Gt*31%89/89-.5)*.7),ce,1,1,1-xt)}t.light(y.x,y.z,.5,.08,.22+.2*Y,.4+.5*Y)}}else if(y.k==="whale"){let $=M.at(y.x,y.z),lt=_(y,"_y",T.b[$]+T.h[$],E,5),st=y.st===1?1:y.st===2?y.cd/2.6:0,xt=_(y,"_u",st,E,4),Lt=(.94+.12*y.lv)*(1+.16*xt);a.whale.add(y.x+.05*Math.sin(v*.5+V),lt-.015+.02*Math.sin(v*1.5+V)-.05*(y.st===1?1:0),y.z,Lt*Dn(k*1.1),he(.1*Math.sin(v*1.2+V)+(y.st===1?.22:0),Math.PI+.45*Math.sin(v*.23+V),.06*Math.sin(v*.9)),1,1,1,v+V)}else if(y.k==="turtle"){let $=y.st===1||y.st===2;y._w=(y._w??0)+E*($?y.st===2?11:7.5:.8),a.turtle.add(y.x,_(y,"_y",q(y.x,y.z),E,9)+(y.st===2?.012*Math.abs(Math.sin(y._w)):0),y.z,.92*U*Dn(k*1.3),Yp(M,y.x,y.z,w(y,"_a",Math.atan2(y.c1??0,y.c2??-1),E,4)),1,1,1,y._w)}else if(y.k==="squid"){let $=V*1.3,lt=(y.tx??y.x)-y.x,st=(y.tz??y.z)-y.z,xt=_(y,"_e",y.st===1?1:0,E,9);a.squid.add(y.x,O-.01,y.z,.96*U*Dn(k*1.3),he(0,$,0),(lt*Math.cos($)-st*Math.sin($))/U,(lt*Math.sin($)+st*Math.cos($))/U,xt,0)}else if(y.k==="pit"){let $=y.st===1?1:y.st===2?Math.min(1,y.cd):0;a.pit.add(y.x,O+.004,y.z,(.92+.1*y.lv)*Dn(k*1.5),Yp(M,y.x,y.z,V),V*7%10/10,1,1,_(y,"_o",$,E,16))}else if(y.k==="clam"){let $=L(y.n1??-999),lt=y.n1?Math.atan2(y.tx-y.x,y.tz-y.z):Math.PI;a.clam.add(y.x,O-.03,y.z,.98*U*Dn(k*1.3)*(1+.1*Math.exp(-$*9)*Math.sin($*30)),he(-.1,w(y,"_a",lt,E,9),0),1,1,1,.05*Math.sin(v*1.7+V)+($<.6?-.34*Math.exp(-$*7):0)),Y>.02&&t.light(y.x,y.z,.24,.05*Y,.3*Y,.75*Y)}else if(y.k==="pearl"){let $=Math.exp(-2.2*L(y.n1??-999));a.pearl.add(y.x,O-.02,y.z,.96*U*Dn(k*1.3),he(-.08,Math.PI+.4*Math.sin(V),0),1,1,1,$),t.light(y.x,y.z,.26,.9*(.12+.6*Y+$),.7*(.12+.6*Y+$),.62*(.12+.6*Y+$))}else if(y.k==="lamp"){let $=J*(.93+.07*Math.sin(v*9+V)*Math.sin(v*5.3+V*2))*Math.min(1,Math.max(0,k*2-.8)),lt=V*2.4,st=U*1;a.lamp.add(y.x,O-.03,y.z,st*Dn(k*1.4),he(.03*Math.sin(V),lt,.03*Math.cos(V)),1,1,1,$),t.light(y.x-.12*st*Math.cos(lt),y.z+.12*st*Math.sin(lt),.42*st,2.9*$,1.42*$,.42*$)}else if(y.k==="gull"){let $=v*.62+V*2.1,lt=Zt+2.1*Math.cos($),st=Ft-.2+1.7*Math.sin($),xt=2.45+.18*Math.sin(v*.9+V),Lt=lt,Dt=xt,Gt=st,Kt=2.6;if(y.st===1){let Le=M.crabs.find(X=>X.id===y.c),pn=Math.min(1,y.t/1);Le&&(Lt=Le.x,Gt=Le.z,Dt=D(Le.x,Le.z)+.28+(1-pn)*1.6,Kt=3+6*pn)}else if(y.st===2){let Le=Math.min(1,y.t/1.7);Lt=y.tx*(1+.5*Le),Gt=y.tz-Le*6.5,Dt=.5+2.4*Le,Kt=6}y._p??=[lt,xt+3,st];let Nt=y._p,Qt=Nt[0],Ue=Nt[2],ce=Math.min(1,E*Kt);if(Nt[0]+=(Lt-Nt[0])*ce,Nt[1]+=(Dt-Nt[1])*ce,Nt[2]+=(Gt-Nt[2])*ce,E>0){let Le=(Nt[0]-Qt)/E,pn=(Nt[2]-Ue)/E;Le*Le+pn*pn>.02&&w(y,"_a",Math.atan2(Le,pn),E,6)}let rn=y.st?1:Math.sin(v*.7+V)>0?.9:.12;y._w=(y._w??0)+E*(6+6*rn),a.gull.add(Nt[0],Nt[1],Nt[2],1.05,he(y.st===1?.5:-.05,y._a??0,.25),rn,1,1,y._w)}}if(b){let y=Math.max(D(b.x,b.z),T.b[M.at(b.x,b.z)]+T.h[M.at(b.x,b.z)])+.14+.02*Math.sin(v*5),k=b.x,U=b.z,O=b.k;if(O==="stone")a.stone0.add(k,y+.1,U,.9,he(1,2,0),1,1,1,1);else if(O==="fence")a.fence.add(k,y,U,1,he(0,-Math.acos(yr[b.a])*(b.a>8?-1:1),0),1,1,1,0);else if(O==="tower")a.pot.add(k,y-.02,U,1,he(0,1,0),1,1,1,1);else if(O==="net")a.net.add(k,D(k,U),U,Ss(1)*1.06,qp,1,.1,0,1);else if(O==="reed")for(let V=0;V<3;V++)a.reed.add(k+Math.sin(V*2.1)*.07,y-.12,U+Math.cos(V*2.1)*.07,.75,he(0,V*2,0),V*.3,1,1,0);else O==="squid"?a.squid.add(k,y,U,.96,he(0,0,0),0,0,0,0):O==="coral"?a.coral.add(k,y,U,.6,he(0,1,0),1,.4,.42,0):O==="lamp"?a.lamp.add(k,y,U,1,he(0,1,0),1,1,1,J):a[O]&&a[O].add(k,y,U,.96,he(0,Math.PI,0),0,1,1,O==="whale"?v:0)}for(let y of M.shells){let k=D(y.x,y.z),U=y.v>2?"star":y.v>1?"snail":"scallop",O=Math.min(1,(I-y.t)*2),V=y.a*6.283,$=y.a*7%1;a[U].add(y.x,k+.012,y.z,(U==="star"?2.3:2.5)*(.92+.18*$)*O*(1+.05*Math.sin(v*3+y.id)),t0(M,y.x,y.z,V),$,y.a*13%1,y.a*29%1,0)}for(let y of M.crabs){let k=M.at(y.x,y.z),U=y.st===1,O=2.9*Gs[y.k].s,V=y.k===2,$=y.x,lt=y.z,st=_(y,"_y",q($,lt)+Math.min(V?.02:.06,T.h[k]),E,10),xt=0,Lt=0,Dt=1;y.w=(y.w??0)+(U?E*(V?.8:1.1):0),w(y,"_a",Math.atan2(y.d,y.c),E,6);let Gt=0;if(y.st===2&&(Gt=Math.sin(v*(V?13:21))*.1,xt=.2+Gt*.5),y.st===3){let Nt=M.items.find(Qt=>Qt.id===y.by);if(Nt?.k==="pit")st-=Math.min(.24,y.t*1.4)*.8,Dt=1-Math.min(.25,y.t*.5),Lt=Math.sin(v*24)*.2;else if(Nt){let Qt=Nt._e??0;$+=(Nt.x-$)*.35*Qt,lt+=(Nt.z-lt)*.35*Qt,st+=.3*Qt,Lt=Math.sin(v*20)*.3}}else if(y.st===5){let Nt=y.t;xt=Math.min(1,Nt*3.2)*Math.PI,st+=.9*Nt*(1.1-Nt)*1.4+.1,$+=(y._vx??=(Math.random()-.5)*.9)*Nt,lt-=.9*Nt,Dt=Nt>.75?1-(Nt-.75)/.35:1}else if(y.st===6){let Nt=M.items.find(Qt=>Qt.id===y.by);Nt?._p&&($=Nt._p[0],st=Nt._p[1]-.3,lt=Nt._p[2]),xt=.6,Lt=Math.sin(v*22)*.35,Dt=y.t>1.3?Math.max(0,1-(y.t-1.3)/.4):1}let Kt=Math.max(0,1-L(y.hurt)*6);if(a.crab.add($,st+.004,lt,O*Dt*(1+.12*Kt),he(xt,-y._a+Math.PI/2*0+Gt,Lt),y.k,Kt,1,U?y.w+.01:y.st===3||y.st===6?v*3:0),y.foe>=0&&y.st<7){let Nt=di[y.foe]??di[0],Qt=y.k===2?2.5:1;a.bucket.add($,st+(.338*Qt+.012*Math.sin((y.w??0)*9))*Dt,lt,.66*Qt*Dt,he(xt+Math.PI+.1,-y._a+Gt,Lt+.08),Nt[0],Nt[1],Nt[2],0)}y.k===1&&y.st<7&&a.snail.add($,st+.13*Dt,lt,6.2*Dt,he(xt-.5,-y._a+1.6,Lt+.2),.3,.6,.9,0)}for(let y of S){let k=D(y.x,y.z),U=di[y.id],O=y.k,V=k,$=0,lt=0;if(y.t===0){let st=.5+.5*Math.sin(O*9);V+=.13+.05*st,$=.95+.42*st,lt=.12}else if(y.t===1){let st=.5+.5*Math.sin(O*10);V+=-.075+.085*st,$=.42+.5*st}else{let st=Math.abs(Math.sin(O*9.5));V+=.035+.16*st,$=1.36-.1*st}y.act||(V=k+.1+.02*Math.sin(v*2+y.id),$=.55,lt=.15),_(y,"lift",V,E,26),_(y,"rx",$,E,24),_(y,"rz",lt,E,12),g.setFromEuler(jp.set(y.rx,y.turn,y.rz,"YXZ")),a.shovel.add(y.x,y.lift,y.z,y.act?1.55:-1.55,g,U[0],U[1],U[2],0)}for(let y of M.K){if(y.k!=="foe"||I<y.t-3.4||I>y.t+14)continue;let k=di[y.from]??di[0],U=y.t-I,O=Math.min(1,(I-y.t+3.4)/.9),V=y.x,$,lt,st=0,xt=O;if(U>0){let Gt=.4+M.tide,Kt=Math.sqrt(Gt)+U*.0861;lt=-8-(Kt*Kt-Gt)/.055,$=M.tide+y.H*.95}else{if(y._z??=Math.min(-1.2,-8+1.4*-U),T.h[M.at(V,y._z)]>.035&&y._st===void 0){let Nt=-9,Qt=y._z;for(let Ue=-.15;Ue<.95;Ue+=.0625){let ce=M.at(V,y._z+Ue);T.h[ce]>.04&&T.b[ce]+T.h[ce]-Ue*.05>Nt&&(Nt=T.b[ce]+T.h[ce]-Ue*.05,Qt=y._z+Ue)}Qt>y._z&&(y._z+=Math.min((Qt-y._z)*Math.min(1,E*7),E*2.6))}else-U>3&&E>0&&(y._st??=I);lt=y._z;let Kt=M.at(V,lt);$=T.b[Kt]+T.h[Kt],y._st!==void 0&&(xt=Math.max(0,1-Math.max(0,I-y._st-2.2)*1.6),st=.3)}if(xt<=0)continue;let Lt=_(y,"_y",$,E,9),Dt=-(_(y,"_v",$,E,3)-Lt);a.boat.add(V+.05*Math.sin(v*1.1+y.s),Lt-.035+.015*Math.sin(v*3+y.s),lt,1.45*xt,he(st+.1*Math.sin(v*2.2+y.s)-Math.min(.5,Math.max(-.5,Dt*2.4)),.35*Math.sin(y.s),.12*Math.sin(v*1.7+y.s)),k[0],k[1],k[2],y.s%7)}let R=M.thief;if(R){let y=Math.max(D(R.x,R.z),T.b[M.at(R.x,R.z)]+T.h[M.at(R.x,R.z)])+.92,k=R.x<0?-1:1,U=R.st===0?Math.min(1,R.t/2.2):R.st===1?1:1-Math.min(1,R.t/2.4),O=1-(1-U)*(1-U),V=R.x+k*3.6*(1-O),$=R.z-6.5*(1-O),lt=y+2.6*(1-O)+.06*Math.sin(v*2.3),st=di[R.from]??di[0],xt=R.st===0?Math.atan2(-k*3.6,6.5):R.st===1?Math.PI:Math.atan2(k*3.6,-6.5);w(R,"_a",xt,E,5),R._w=(R._w??0)+E*(R.st===1?15:11),R.at=[V,lt,$],a.gull.add(V,lt,$,1.3,he(R.st===1?-.42:-.05,R._a,.05*Math.sin(v*3)),1,1,1,R._w),a.bucket.add(V,lt-.4-(R.st===1?.05*Math.abs(Math.sin(v*5.2)):0),$+(R.st===1?-.1:0),.95,he(.12*Math.sin(v*4),v*.6,.12*Math.cos(v*3.3)),st[0],st[1],st[2],0),(R.st>1&&R.got!==0||R.st===1&&R.t<.3)&&a.scallop.add(V,lt-.24,$,2.2,he(.6,v*2,.4),.3,.4,.2,0)}if(M.mirror>0){let y=Math.min(1,(45-M.mirror)*2.5),k=D(Zt,Ft-1.35)+.52+.04*Math.sin(v*1.9),U=4.6*Dn(y)*(M.mirror<4?.85+.15*Math.sin(v*12):1);a.scallop.add(Zt,k,Ft-1.35,U,he(-1.35,Math.PI+.7*Math.sin(v*.9),0),.05,.9,.95,0),t.light(Zt,Ft-1.35,.6,.55,.85,1)}if(M.p.filter(y=>y.on).forEach((y,k)=>{let U=k%2?-1:1,O=U*(2.15+.42*(k>>1)+.1*Math.sin(y.id*5)),V=2.35+.25*Math.sin(y.id*3+1),$=M.at(O,V),lt=T.h[$],st=Math.max(T.b[$],T.b[$]+lt-.05),xt=di[y.id],Lt=lt>.06?1:0;a.bucket.add(O,st-.012,V,1.25,he(Lt*.13*Math.sin(v*1.9+k),y.id*2.2+Lt*.2*Math.sin(v*.7),Lt*.13*Math.sin(v*2.3+k*2)),xt[0],xt[1],xt[2],0)}),Et.warm.value>.01){for(let y of M.parts)if(y.r&&y.hp>.05){let k=Et.warm.value*(.5+.5*y.hp)*(.94+.06*Math.sin(v*7+y.i*3));t.light(Zt+y.x*1.18,Ft+y.z*1.18-.12,.42,1.9*k,.85*k,.22*k)}}x.pose(M.dome>0?Math.min(1,(9-M.dome)*2.2):0,M.dome,v,E,M._d??={left:0});let G=Et.gul.value;G[0].w=G[1].w=0;let nt=0;v>c&&E>0&&!P&&(c=v+14+16*Math.random(),o(v),Math.random()<.4&&(o(v+.7),l.at(-1).d=l.at(-2).d,l.at(-1).z=l.at(-2).z+.9));for(let y=l.length;y--;){let k=l[y],U=v-k.t;if(U<0)continue;if(U*k.v>24){l.splice(y,1);continue}let O=U*k.v-12,V=Math.sin(U*.8+k.ph)>-.15?1:.12,$=k.z+k.b*O*O*.25+.4*Math.sin(U*.7),lt=(k.b*O*.5+.28*Math.cos(U*.7)/k.v)*k.d;_(k,"a",V,E,3),k.w=(k.w??0)+E*(5+5*k.a),a.gull.add(O*k.d,k.y+.12*Math.sin(U*1.1)-.05*Math.sin(k.w)*k.a,$,1,he(-.05,Math.PI/2*k.d-Math.atan(lt)*k.d,Math.atan(lt)*.8),k.a,1,1,k.w)}for(let y of M.items)if(y.k==="gull"&&y._p&&nt<2){let k=Et.sunDir.value,U=(y._p[1]-.1)/Math.max(.12,k.y);G[nt++].set(y._p[0]-k.x*U,y._p[2]-k.z*U,Math.tan((y._a??0)+1.57)||0,1)}m("end")}}}var py=new Yn,Yp=(n,t,e,i)=>py.copy(t0(n,t,e,i));function my(n){let t=new Xa(fa,48,28),e={...Et,k:Ye(0),pop_:Ye(0)},i=new se(t,new ve({uniforms:e,transparent:!0,depthWrite:!1,toneMapped:!1,blending:hn,blendSrc:Fe,blendDst:ni,blendSrcAlpha:Jn,blendDstAlpha:Fe,vertexShader:"uniform float k,time; varying vec3 P,N; void main(){ N=normal; vec3 q=position*(k+.012*sin(position.y*5.+time*4.)*k+.010*sin(position.x*6.-time*3.)); P=q+vec3(0.,.12,1.65); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",fragmentShader:`${Ee} varying vec3 P,N; void main(){ vec3 v=normalize(P-eye), n=normalize(N); float c=abs(dot(n,v)), F=pow(1.-c,2.6), th=n.y*1.4+vn(n.xz*2.6+time*.25)*.9+vn(n.xy*5.-time*.2)*.35+time*.05; vec3 film=.5+.5*cos(6.2832*(vec3(0.,.33,.67)+th)); vec3 r=reflect(v,n); vec3 sk=clear(vec3(r.x,abs(r.y),r.z)); vec3 h=normalize(sunDir-v); float sp=pow(max(dot(n,h),0.),260.)*9.+pow(max(dot(-n,h),0.),200.)*3.; vec3 col=(film*.85+.35)*(sk*1.3+sunC*.10+vec3(.05,.10,.16)*night*3.)*(F*1.15+.045)+sunC*min(sp,1.6)*.35*(1.-.80*night); gl_FragColor=vec4(col,F*.35+.02); }`}));return i.frustumCulled=!1,i.renderOrder=16,i.visible=!1,n.add(i),{m:i,pose(s,r,a,l,o){r>0?(o.left=.22,e.k.value=Dn(s*1)*(r<.4?1+.05*Math.sin(a*40):1),i.visible=!0):o.left>0?(o.left-=l,e.k.value=1+(.22-o.left)*.5,i.visible=o.left>.11):i.visible=!1}}}var Zp="float s=vn(Q.xy*23.+C.w*3.)*.5+vn(Q.yz*47.)*.3+vn(Q.zx*110.)*.2; a=mix(vec3(.20,.195,.19),vec3(.46,.43,.39),s)*vec3(1.,C.g,C.g*.97); a*=mix(.62,1.,smoothstep(.30,.55,vn(Q.xz*14.+C.w))); a=mix(a,vec3(.62,.60,.56),smoothstep(.72,.80,vn(Q.yx*8.+vec2(Q.z*9.,C.w)))*.5); n=bump(Q,n,3.1,.55); n=bump(Q.yzx,n,9.,.30); float wl=smoothstep(.10,.0,P.y-texture2D(fF,fuv(P.xz)).a); a*=mix(1.,.50,wl); gl=.10+.6*wl; ro=30.;",gy="float g=vn(vec2(Q.x*7.,Q.y*160.+Q.z*90.))*.55+vn(vec2(Q.x*19.,Q.y*420.))*.45; a=mix(vec3(.235,.185,.145),vec3(.58,.50,.41),g)*(.82+.36*vn(vec2(floor(Q.y/.118+.18)*7.3,1.))); if(abs(Q.z-.032)<.03&&abs(M.y)<.5&&Q.z>.0165) a*=vec3(.92,.86,.78); if(E.y>.5){ a=vec3(.62,.50,.33)*(.65+.6*vn(vec2(Q.x*150.+Q.y*260.,Q.z*150.))); } n=bump(Q*vec3(.3,2.,1.),n,3.,.55); float wl=smoothstep(.22,.02,P.y-texture2D(fF,fuv(P.xz)).r); a=mix(a,pow(a,vec3(1.35))*.62,wl); gl=.04+.35*wl; ro=22.;",Jp="float r=length(Q.xz+vec2(0.,.040)), b=.5+.5*sin(r*330.+C.r*6.); vec3 t=mix(vec3(.86,.44,.30),vec3(.90,.72,.50),C.g); t=mix(t,vec3(.70,.50,.62),step(.8,C.b)); a=mix(vec3(.93,.88,.80),t,(.30+.45*b)*(.55+.45*C.r)); a*=.80+.25*vn(Q.xz*500.); gl=.5; ro=70.;",Kp="a*=.92+.16*vn(Q.xy*240.); float sd=smoothstep(.13,.03,Q.y)*smoothstep(.35,.62,vn(Q.xy*70.)*.6+vn(Q.xy*24.)*.4); a=mix(a,vec3(.50,.40,.28),sd*.8); gl=1.-.85*sd; ro=95.;";function xy(n=26){let t=new We(2,2,n,n).rotateX(-Math.PI/2),e=t.attributes.position.count,i=new Ke,s=new Float32Array(e*4),r=new Float32Array(e*2);for(let a=0;a<e;a++)s.set([0,1,0,1],a*4),r.set([255,0],a*2);return i.index=t.index,i.setAttribute("position",t.attributes.position),i.setAttribute("nor",new Oe(s,4)),i.setAttribute("ak",new Oe(r,2)),i.userData.s=1,i}function vy(){let n=[-.29,.15,0],t=[.29,.15,0],e=[0,.27,0],i=[-.13,0,0],s=[.13,0,0],r=[];for(let m of[1,-1]){let g=[0,.082,.098*m],x=[0,.03,.03*m];r.push([n,i,g,0,m],[i,s,g,0,m],[s,t,g,0,m],[n,g,x,0,-m],[g,t,x,0,-m],[[-.135,.05,.012*m],[.135,.05,.012*m],e,1,m])}let a=r.length*3,l=new Float32Array(a*3),o=new Float32Array(a*4),c=new Float32Array(a*2),h=Sr(),f=Sr();r.forEach(([m,g,x,d,p],_)=>{h.set(...g).sub(f.set(...m));let w=Sr(...x).sub(f);h.cross(w).normalize(),h.z*p<0&&(h.negate(),[g,x]=[x,g]),[m,g,x].forEach((M,E)=>{l.set(M,(_*3+E)*3),o.set([h.x,h.y,h.z,1],(_*3+E)*4),c.set([255*(M[1]<.06&&d===0?.72:1),d],(_*3+E)*2)})});let u=new Ke;return u.setAttribute("position",new Oe(l,3)),u.setAttribute("nor",new Oe(o,4)),u.setAttribute("ak",new Oe(c,2)),u.setIndex(Array.from({length:a},(m,g)=>g)),u.userData.s=1,u}function _y(n,t,e,i){let s=(c,h,f)=>jn(n,t,i[c],h,{tex:e,...f}),r="vec3 spin(vec3 q,vec3 o,int ax,float w){ q-=o; float s=sin(w), c=cos(w); if(ax==0) q.yz=vec2(c*q.y-s*q.z,s*q.y+c*q.z); else if(ax==1) q.xz=vec2(c*q.x+s*q.z,-s*q.x+c*q.z); else q.xy=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return q+o; }",a=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.yz=vec2(c_*q.y-s_*q.z,s_*q.y+c_*q.z); q+=o_; n.yz=vec2(c_*n.y-s_*n.z,s_*n.y+c_*n.z); }`,l=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.xz=vec2(c_*q.x+s_*q.z,-s_*q.x+c_*q.z); q+=o_; n.xz=vec2(c_*n.x+s_*n.z,-s_*n.x+c_*n.z); }`,o=(c,h)=>`{ vec3 o_=${c}; float w_=${h}, s_=sin(w_), c_=cos(w_); q-=o_; q.xy=vec2(c_*q.x-s_*q.y,s_*q.x+c_*q.y); q+=o_; n.xy=vec2(c_*n.x-s_*n.y,s_*n.x+c_*n.y); }`;return{block:s("block",110,{look:"vec3 g0=grain(P,n); a=g0; n=bump(P,n,1.9,.40); n=bump(P+.37,n,6.3,.22); a=mix(pow(a,vec3(1.16))*vec3(.86,.76,.65),a*vec3(1.0,.92,.82),.6*smoothstep(.35,.95,ao)); float sk=smoothstep(.17,.06,Q.y), dr=1.-smoothstep(.22,.66,texture2D(fA,fuv(P.xz)).g); a=mix(a,mix(pow(g0,vec3(1.27))*vec3(.70,.665,.62),g0*vec3(1.10,1.02,.925),dr),sk); ao=mix(ao,1.,sk*.7); float wl=smoothstep(.05,.0,P.y-texture2D(fF,fuv(P.xz)).r-max(0.,texture2D(fW,fuv(P.xz)).x)); a=mix(a,pow(a,vec3(1.3))*.62,wl*.8*(1.-sk*.8)); a*=mix(vec3(1.),mix(vec3(.76,.73,.70),vec3(1.10,1.08,1.05),C.x),1.-sk); gl=.04+.16*C.y*(1.-sk); ro=18.; so=.02;"}),peb:s("peb",1e3,{look:"float s=texture2D(noi,Q.xz*5.+C.w).r; a*=.70+.55*s; a=mix(a,a*1.5+.05,smoothstep(.62,.68,texture2D(noi,Q.xy*3.3+C.w*1.7).g)*.5); float w=smoothstep(.03,.0,texture2D(fW,fuv(P.xz)).x-.004); gl=mix(.75,.12,w); a*=mix(.62,1.,w); ro=60.; so=.03;"}),net:jn(n,t,xy(),14,{tex:e,shadow:!1,two:!0,head:"uniform sampler2D fF;",bend:"vec2 w=q.xz*abs(a.w)+a.xz; vec4 F0_=textureLod(fF,fuv(w),0.), F1=textureLod(fF,fuv(w+vec2(.06,0.)),0.), F2=textureLod(fF,fuv(w+vec2(0.,.06)),0.); float y=max(F0_.r,F0_.a), dr=c.y*(.75+.25*sin(q.x*5.+q.z*4.+time*9.)); q.y=(y-a.y+dr*.8)/abs(a.w)+.030; n=normalize(vec3(y-max(F1.r,F1.a),.06,y-max(F2.r,F2.a)));",look:"float r=length(Q.xz)+.045*sin(atan(Q.x,Q.z)*5.+C.w*3.); vec2 p=vec2(Q.x+Q.z,Q.x-Q.z)*4.6+C.w*.31, g=abs(fract(p)-.5); float l=min(g.x,g.y), kn=length(g), t=texture2D(noi,Q.xz*1.35+C.w*.37).r+.10*texture2D(noi,Q.xz*6.).g, lf=smoothstep(.66,.69,t), rim=smoothstep(.050,.030,abs(r-.94)), hole=texture2D(noi,Q.xz*.9+C.w*.7).g-(1.-C.x)*.62; if(r>.985||hole<.0||(l>.090&&kn>.17&&lf<.5&&rim<.5)) discard; a=mix(vec3(.22,.225,.09),vec3(.10,.125,.04),smoothstep(.02,.095,l)); vec3 kelp=mix(vec3(.050,.135,.030),vec3(.20,.31,.055),texture2D(noi,Q.xz*5.+.3).g); a=mix(a,kelp,lf); a=mix(a,vec3(.44,.35,.20),rim*(1.-lf)); n=bump(P,n,5.,.35); em=kelp*sunC*.03*lf; gl=mix(.25,.9,lf); ro=34.; so=.03;"}),reed:s("grass",110,{shadow:!1,two:!0,bend:"float w=sin(time*1.6+a.x*1.7+a.z)*.6+sin(time*3.1+a.x*3.)*.3; q.x+=(w*.07+.04)*q.y*q.y*3.;",look:"a=mix(vec3(.075,.17,.035),mix(vec3(.24,.44,.09),vec3(.56,.62,.20),C.x*.6),smoothstep(.3,1.,E.x)); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.30,.44,.08)*sunC*th*.16*E.x; gl=.10;"}),boat:jn(n,t,vy(),8,{tex:e,two:!0,look:"float w=texture2D(noi,Q.xy*3.+C.w).r; a=mix(vec3(.88,.87,.83),vec3(.95,.95,.93),w); float rim=smoothstep(.030,.012,abs(Q.y-(.082+abs(Q.x)*.235))); if(E.y>.5) a=mix(C.rgb,C.rgb*.72,smoothstep(.02,.0,abs(Q.x)-.002)*.6); else a=mix(a,C.rgb,rim); float wl=smoothstep(.05,.0,Q.y); a*=mix(vec3(1.),vec3(.66,.74,.78),wl); gl=.10; ro=20.; so=.05; em=a*sunC*max(dot(-n,sunDir),0.)*.10;"}),tetra:s("tetra",14,{wet:!0,look:"float s=texture2D(noi,Q.xz*1.4+Q.y+C.w).r; a=mix(vec3(.36,.355,.34),vec3(.56,.545,.51),s); a*=.82+.3*texture2D(noi,Q.xy*5.+C.w).g; float y=P.y-texture2D(fF,fuv(P.xz)).r; a=mix(a,vec3(.10,.15,.055),smoothstep(.16,.02,y+.10*(s-.5))*.75); n=bump(Q,n,2.6,.30); gl=.06+.5*smoothstep(.10,.0,y); ro=26.; so=.05;"}),coral:s("coral",14,{wet:!0,bend:"q.xz+=sin(time*1.3+a.x*3.+q.y*5.)*.010*q.y;",look:"float h=smoothstep(.12,.44,Q.y); a=mix(C.rgb*.62,C.rgb*1.05,smoothstep(.3,1.,ao)); a=mix(a,vec3(1.,.90,.84),h*h*.65); if(E.y>1.5) a=mix(vec3(.36,.50,.12),vec3(.78,.80,.32),smoothstep(.4,.9,ao)); n=bump(Q,n,6.,.35); gl=.30; ro=22.; em=C.rgb*night*(.10+.25*h);"}),sponge:s("sponge",14,{bend:"float f=c.w; q.xz*=1.+f*.30*sin(clamp(q.y/.30,0.,1.)*3.14); q.y*=1.+.12*f;",look:"a=mix(vec3(.95,.70,.20),vec3(.70,.42,.075),C.w*.75)*mix(.42,1.05,smoothstep(.2,.9,ao)); a*=.88+.24*texture2D(noi,Q.xy*6.).r; n=bump(Q,n,7.,.35); gl=.10+.45*C.w; ro=24.;"}),duck:s("duck",10,{look:"a=E.y>1.5?vec3(1.,.30,.03):vec3(1.,.74,.045); so=.045; gl=1.; ro=130.; ao=mix(ao,1.,.3); a*=.97+.06*smoothstep(-.2,.6,n.y); vec3 e_=(Q-vec3(sign(Q.x)*.046,.268,.236))/vec3(.0185,.0215,.030); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.010),eg); em=vec3(.85)*eg*smoothstep(.42,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x);"}),penguin:s("penguin",10,{bend:`if(k>1.5&&k<2.5){ float e=sign(q.x); ${o("vec3(e*.105,.27,0.)","e*(.10+c.w*1.25)")} } if(k<2.5&&c.r>.01){ ${a("vec3(0.,.02,0.)","c.r*.34*smoothstep(.05,.35,q.y)")} }`,look:"if(E.y<.5){ float be=smoothstep(.0,.022,Q.z-.030-.9*max(0.,abs(Q.x)-.052)-.10*smoothstep(.28,.42,Q.y)), ck=smoothstep(.028,.012,length((Q-vec3(sign(Q.x)*.060,.318,.036))*vec3(1.,.7,1.))-.012); a=mix(vec3(.022,.028,.045),vec3(.90,.91,.92),be); a=mix(a,vec3(1.,.66,.10),ck); a=mix(a,vec3(1.,.80,.30),be*smoothstep(.20,.29,Q.y)*smoothstep(.34,.28,Q.y)*.55); gl=.22; ro=22.; float fc=smoothstep(.052,.040,length((Q-vec3(sign(Q.x)*.030,.362,.072))*vec3(1.,.88,.9)))*step(.02,Q.z); a=mix(a,vec3(.93,.93,.92),fc); vec3 e_=(Q-vec3(sign(Q.x)*.034,.366,.082))/vec3(.0140,.0165,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.008),eg); em=vec3(.85)*eg*smoothstep(.45,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else if(E.y<1.5){ vec3 e_=(Q-vec3(sign(Q.x)*.034,.366,.082))/vec3(.0140,.0165,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(vec3(.93),vec3(.008),eg); gl=1.; ro=200.; em=vec3(.85)*eg*smoothstep(.45,.30,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else if(E.y<2.5){ a=mix(vec3(.03,.035,.055),vec3(.85),smoothstep(.2,-.4,M.x*sign(Q.x))); gl=.2; } else { a=vec3(1.,.40,.05); gl=.3; } so=.03;"}),whale:s("whale",5,{wet:!0,bend:`if(q.z<-.12){ float w=sin(c.w*2.4)*.30*smoothstep(-.12,-.55,q.z); ${a("vec3(0.,.02,-.12)","w")} } if(k>2.5){ ${o("vec3(sign(q.x)*.19,-.06,.16)","sign(q.x)*sin(c.w*1.7)*.28")} }`,look:"float be=smoothstep(.02,-.05,Q.y+.03*sin(Q.z*7.)); a=mix(vec3(.075,.165,.27),vec3(.13,.27,.40),texture2D(noi,Q.xz*2.).r); a=mix(a,vec3(.86,.90,.92),be); a*=1.-.35*be*smoothstep(.75,.98,sin(Q.x*105.))*smoothstep(.0,.2,Q.z); a=mix(a,vec3(.70,.80,.86),smoothstep(.62,.70,texture2D(noi,Q.zy*3.7+.3).g)*.35*(1.-be)); vec3 e_=(Q-vec3(sign(Q.x)*.202,.035,.300))/vec3(.030,.024,.024); float ey=length(e_), eg=smoothstep(1.10,.98,ey); eg*=step(.15,abs(Q.x)); a=mix(a,vec3(.95),smoothstep(1.45,1.32,ey)*step(.15,abs(Q.x))); a=mix(a,vec3(.008),eg); em=vec3(.9)*eg*smoothstep(.45,.30,length(e_.yz-vec2(.35,.25)))*(.25+sunC.x*.10+skyC.x); so=.045; gl=.95; ro=70.;"}),turtle:s("turtle",8,{bend:`if(k>2.5){ float e=sign(q.x), f=q.z>0.?1.:-1.; ${l("vec3(e*.15,.045,.16*f)","e*sin(c.w+(e*f>0.?0.:3.1))*.42")} q.y+=max(0.,sin(c.w+(e*f>0.?1.57:4.7)))*.035*smoothstep(.12,.3,abs(q.x)); }`,look:"if(E.y<.5){ vec2 h=Q.xz*vec2(8.2,7.4)+vec2(.0,.35); h.x+=.5*mod(floor(h.y),2.); vec2 g=fract(h)-.5; float e=max(abs(g.x)*1.05,abs(g.y)); float ed=smoothstep(.40,.48,e); a=mix(mix(vec3(.30,.22,.085),vec3(.50,.40,.15),smoothstep(.42,.0,e)),vec3(.11,.095,.045),ed); a=mix(a,vec3(.62,.58,.34),smoothstep(.055,.035,Q.y)); n=normalize(n+vec3(g.x,0.,g.y)*ed*.5); gl=.45; ro=40.; } else if(E.y<1.5){ a=vec3(.01); gl=1.; ro=160.; } else { a=mix(vec3(.30,.40,.17),vec3(.62,.66,.38),smoothstep(.45,.62,texture2D(noi,Q.xz*6.).r)); gl=.2; }"}),squid:s("squid",8,{wet:!0,bend:"if(k>2.5){ float i=k-3., w=i*.7854+.39, r=length(q.xz); vec2 d=vec2(sin(w),cos(w)); float L=length(c.xy), m=L>.01?pow(max(0.,dot(d,c.xy/L)),10.)*c.z:0., s=clamp((r-.06)/.36,0.,1.); q.y+=sin(time*2.2+i*1.9+r*9.)*.016*s; q.xz+=vec2(d.y,-d.x)*sin(time*1.6+i*2.3+r*7.)*.030*s; vec2 t=c.xy*s; q=mix(q,vec3(t.x+q.x*.10,.05+.26*sin(s*2.6)*L+.02,t.y+q.z*.10),m); } else { q.y+=.010*sin(time*2.+a.x); q.xz*=1.+.03*sin(time*2.+a.x)*smoothstep(.1,.3,q.y); }",look:"if(E.y>.5&&E.y<1.5){ a=vec3(.96,.93,.84); gl=1.; ro=160.; vec3 e_=(Q-vec3(sign(Q.x)*.068,.176,.146))/vec3(.0165,.0190,.022); float ey=length(e_), eg=smoothstep(1.10,.98,ey); a=mix(a,vec3(.01),eg); em=vec3(.9)*eg*smoothstep(.55,.35,length(e_.xy-vec2(-.25,.35)))*(.25+sunC.x*.10+skyC.x); } else { float s=texture2D(noi,Q.xz*3.+Q.y*2.).r; a=mix(vec3(.62,.12,.13),vec3(.92,.34,.22),s); a=mix(a,vec3(1.,.72,.52),smoothstep(.66,.74,texture2D(noi,Q.xy*7.+Q.z*5.).g)*.6); if(E.y>2.5) a=mix(a,vec3(1.,.74,.62),smoothstep(.1,-.6,M.y)*.9); so=.045; gl=.55; ro=36.; }"}),pit:s("pit",14,{bend:"if(k>1.5){ float r=length(q.xz); q.y-=c.w*max(0.,.275-r)*1.15; q.xz*=1.+c.w*.10*(1.-r*3.); }",look:"if(E.y<.5){ a=grain(P,n)*vec3(.95,.86,.76); n=bump(P,n,3.,.4); } else if(E.y<1.5){ a=vec3(.012,.009,.006); ao=.2; } else { float v=abs(fract(atan(Q.x,Q.z)*1.432+.5)-.5); a=mix(vec3(.16,.22,.055),vec3(.38,.44,.14),smoothstep(.0,.3,v)); a=mix(a,vec3(.44,.32,.14),smoothstep(.4,.7,texture2D(noi,Q.xz*4.+C.x).r)*.7); gl=.12; }",two:!0}),clam:s("clam",14,{bend:`if(k>1.5){ ${a("vec3(0.,.115,-.135)","c.w")} }`,look:"if(E.y>.5&&E.y<1.5){ float s=texture2D(noi,Q.xz*7.).r; a=mix(vec3(.05,.12,.55),vec3(.10,.62,.80),smoothstep(.45,.7,s)); a=mix(a,vec3(.75,.35,.95),smoothstep(.10,.16,length(Q.xz))*.6); gl=.8; ro=60.; em=vec3(.08,.42,1.)*(.05+.65*night)*smoothstep(.5,.8,s); } else { float r=length(Q.xz+vec2(0.,.14)); a=mix(vec3(.80,.66,.55),vec3(.95,.90,.84),.5+.5*sin(r*120.)); a=mix(a,vec3(.86,.45,.42),smoothstep(.55,.9,texture2D(noi,Q.xz*3.+.4).g)*.35); a*=mix(.55,1.,ao); gl=.30; ro=36.; }"}),pearl:s("pearl",12,{bend:`if(k>1.5){ ${a("vec3(0.,.085,-.135)","c.w*.16")} }`,look:"if(E.y>.5&&E.y<1.5){ float f=pow(1.-max(dot(n,-normalize(P-eye)),0.),2.); a=mix(vec3(.95,.90,.88),vec3(.80,.72,.98),f); gl=1.; ro=140.; em=vec3(1.,.82,.70)*(.10+.55*night+.9*C.w*C.w); } else { float in_=smoothstep(.1,-.1,dot(normalize(vec3(Q.x,Q.y-.09,Q.z)),M)); a=mix(vec3(.23,.20,.19)*(.7+.7*texture2D(noi,Q.xz*5.).r),mix(vec3(.86,.80,.84),vec3(.66,.80,.86),texture2D(noi,Q.xz*2.4).g),in_); gl=.2+.6*in_; ro=40.; }"}),lamp:s("lamp",16,{bend:"if(k>.5&&k<2.5) q.x+=sin(time*1.9+a.x*5.)*.10*(q.y-.60);",look:"if(E.y<.5){ a=mix(vec3(.27,.20,.14),vec3(.58,.48,.36),texture2D(noi,vec2(Q.x*6.+Q.z*6.,Q.y*.9)).r); n=bump(Q,n,5.,.4); gl=.05; } else if(E.y<1.5){ float f=pow(max(dot(n,-normalize(P-eye)),0.),1.2); a=vec3(.9,.7,.4); gl=.6; ro=120.; em=vec3(3.6,1.75,.48)*C.w*(.35+.9*f); } else if(E.y<2.5){ a=vec3(.055,.06,.075); gl=.7; ro=50.; } else { a=vec3(.40,.38,.35)*(.7+.6*texture2D(noi,Q.xz*5.).g); }"}),palm:s("palm",8,{shadow:!1,two:!0,bend:"float w=sin(time*1.1+a.x)*.5+sin(time*2.3+a.z)*.25; q.x+=w*.035*q.y*q.y*.3; if(k>.5&&k<1.5){ float r=length(q.xz-vec2(.34,.08)); q.y+=sin(time*2.1+q.x*3.+q.z*4.+a.x)*.045*r; q.x+=w*.05*r; }",look:"if(E.y<.5){ a=mix(vec3(.28,.21,.15),vec3(.50,.40,.30),.5+.5*sin(Q.y*52.)); a*=.8+.4*texture2D(noi,Q.xy*2.).r; } else if(E.y<1.5){ a=mix(vec3(.045,.115,.022),vec3(.20,.31,.060),E.x); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.26,.40,.05)*sunC*th*.16; gl=.18; ro=20.; } else a=vec3(.30,.18,.07);"}),grass:s("grass",90,{shadow:!1,two:!0,bend:"float w=sin(time*1.6+a.x*1.7+a.z)*.6+sin(time*3.1+a.x*3.)*.3; q.x+=(w*.07+.05)*q.y*q.y*3.;",look:"a=mix(vec3(.10,.15,.035),mix(vec3(.30,.38,.10),vec3(.62,.58,.27),C.x),smoothstep(.3,1.,E.x)); float th=pow(max(dot(normalize(P-eye),sunDir),0.),2.); em=vec3(.36,.40,.09)*sunC*th*.14*E.x; gl=.05;"})}}var yy="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Mo=class{constructor(t,e=6){this.r=t;let i=new Ke;i.setAttribute("position",new Je([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new se(i),this.quad.frustumCulled=!1,this.sc=new ei,this.sc.add(this.quad),this.cam=new ys;let s=o=>({value:o}),r=(o,c)=>new ve({uniforms:o,vertexShader:yy,fragmentShader:c,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:_i}),a=Pn;this.rt=new je(4,4,{type:a,samples:4,depthTexture:new Ni(4,4,hi)}),this.b=Array.from({length:e},()=>new je(4,4,{type:a,depthBuffer:!1})),this.h=[0,1].map(()=>new je(4,4,{type:a,depthBuffer:!1})),this.prev=new Me,this.inv=new Me,this.vp=new Me,this.first=!0,this.down=r({t:s(null),px:s(new Wt),k:s(0)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.5+(texture2D(t,u+px*vec2(1.2,1.2)).rgb+texture2D(t,u+px*vec2(-1.2,1.2)).rgb+texture2D(t,u+px*vec2(1.2,-1.2)).rgb+texture2D(t,u-px*1.2).rgb)*.125; if(!(dot(c,vec3(1.))<1e5)) c=vec3(0.); if(k>0.){ c=min(c,vec3(26.)); float m=max(c.r,max(c.g,c.b)); c*=smoothstep(1.8,5.5,m)*.90+.10; } gl_FragColor=vec4(c,1.); }"),this.up=r({t:s(null),px:s(new Wt),k:s(1)},"uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*.25+(texture2D(t,u+px*vec2(1.,0.)).rgb+texture2D(t,u-px*vec2(1.,0.)).rgb+texture2D(t,u+px*vec2(0.,1.)).rgb+texture2D(t,u-px*vec2(0.,1.)).rgb)*.125+(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb)*.0625; gl_FragColor=vec4(c*k,1.); }"),this.up.blending=hn,this.up.blendSrc=this.up.blendDst=Fe,this.up.transparent=!0;let l="uniform vec2 nf; uniform vec4 fo; float coc(float z){ z=2.*nf.x*nf.y/(nf.y+nf.x-(z*2.-1.)*(nf.y-nf.x)); return z<fo.x?-min(1.,(fo.x-z)/fo.x*fo.z):z>fo.y?min(1.,(z-fo.y)/z*fo.w):0.; }";this.foc={nf:s(new Wt(.1,1e3)),fo:s(new ie(6,12,2,2))},this.half=r({t:s(null),d:s(null),px:s(new Wt),...this.foc},`precision highp float; precision highp sampler2D; uniform sampler2D t,d; uniform vec2 px; varying vec2 u; ${l} void main(){ vec3 c=vec3(0.); float w=0., k=coc(texture2D(d,u).r); for(int i=0;i<4;i++){ vec2 q=u+px*(vec2(float(i&1),float(i>>1))-.5); vec3 a=min(texture2D(t,q).rgb,vec3(40.)); float e=1./(1.+max(a.r,max(a.g,a.b))*.35); c+=a*e; w+=e; } gl_FragColor=vec4(c/w,k); }`),this.disc=r({t:s(null),px:s(new Wt),R:s(9)},"precision highp float; precision highp sampler2D; uniform sampler2D t; uniform vec2 px; uniform float R; varying vec2 u; void main(){ vec4 c=texture2D(t,u); float cr=abs(c.a), W=1., N=c.a<0.?-c.a:0.; vec3 s=c.rgb; float ig=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); for(int i=1;i<TAPS;i++){ float f=sqrt(float(i)/float(TAPS)), a=float(i)*2.399963+ig*.12; vec4 q=texture2D(t,u+px*R*f*vec2(cos(a),sin(a))); float qr=abs(q.a); if(q.a>0.) qr=min(qr,max(cr,q.a*.0+cr)); float w=smoothstep(f-.14,f+.05,max(qr,.0))*(1.+dot(q.rgb,vec3(.22))*.55); s+=q.rgb*w; W+=w; N+=q.a<0.?-q.a*w*.12:0.; } gl_FragColor=vec4(s/W,clamp(max(c.a>0.?c.a:0.,min(1.,N)),0.,1.)); }"),this.disc.defines={TAPS:26},this.even=r({t:s(null),px:s(new Wt),R:s(9)},"uniform sampler2D t; uniform vec2 px; uniform float R; varying vec2 u; void main(){ vec4 c=texture2D(t,u); vec2 q=px*(.45+R*.135*min(1.,c.a*1.25)); vec3 s=c.rgb*.20+(texture2D(t,u+q).rgb+texture2D(t,u-q).rgb+texture2D(t,u+q*vec2(1.,-1.)).rgb+texture2D(t,u+q*vec2(-1.,1.)).rgb)*.125+(texture2D(t,u+q*vec2(1.7,0.)).rgb+texture2D(t,u-q*vec2(1.7,0.)).rgb+texture2D(t,u+q*vec2(0.,1.7)).rgb+texture2D(t,u-q*vec2(0.,1.7)).rgb)*.075; gl_FragColor=vec4(s,c.a); }"),this.last=r({hb:s(null),hk:s(0),t:s(null),d:s(null),b:s(null),re:s(new Me),amt:s(0),seed:s(0),flash:s(new j),asp:s(1),ex:s(1),sun:s(new j),eve:s(0),dull:s(0)},`precision highp float; uniform sampler2D t,d,b,hb; uniform mat4 re; uniform float amt,seed,asp,ex,eve,dull,hk; uniform vec3 sun,flash; varying vec2 u;
			vec3 agx(vec3 c){ const mat3 A=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956), I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859), O=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405), B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
				c=I*(A*(c*1.5)); c=clamp((log2(max(c,1e-10))+12.47393)/16.499999,0.,1.); vec3 x=c*c, y=x*x; c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232; c=pow(max(O*c,vec3(0.)),vec3(2.2)); return clamp(B*c,0.,1.); }
			void main(){ vec3 c=texture2D(t,u).rgb; if(!(dot(c,vec3(1.))<1e5)) c=vec3(.1); if(hk>.5){ vec4 hq=texture2D(hb,u); if(hq.a<=1.) c=mix(c,hq.rgb,smoothstep(.03,.30,hq.a)); } float z=texture2D(d,u).r; float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy+seed*7.,vec2(.06711056,.00583715))));
				if(amt>0.){ vec4 q=re*vec4(vec3(u,z)*2.-1.,1.); vec2 v=(u-(q.xy/q.w*.5+.5))*amt; v.x*=asp; float L=length(v), M=.05; v*=min(1.,M/max(L,1e-5)); L=min(L,M); v.x/=asp; if(L>.0016){ vec3 s=c; float w=1.; int n=int(clamp(L*150.,3.,8.)); for(int i=0;i<n;i++){ float f=(float(i)+ig)/float(n)-.5; s+=min(texture2D(t,u+v*f).rgb,vec3(30.)); w+=1.; } c=s/w; } }
				vec2 r=(u-.5)*vec2(min(asp,1.),min(1./asp,1.))*2.; float rr=dot(r,r); c+=texture2D(b,u).rgb*.105; c*=ex; if(sun.z>0.){ vec2 q=(u-sun.xy)*vec2(asp,1.); float a=atan(q.y,q.x), l=length(q); c+=mix(vec3(1.,.90,.74),vec3(1.,.58,.26),eve)*sun.z*(.085/(1.+l*l*22.)+.035*exp(-l*4.)*(.6+.4*sin(a*7.+1.))*(.7+.3*sin(a*13.))); vec2 g=u-.5, h=sun.xy-.5; for(int i=0;i<3;i++){ float f=i==0?-.55:i==1?-.95:.42; vec2 e=(u-(.5+h*f))*vec2(asp,1.); float n=smoothstep(i==1?.085:.045,i==1?.070:.028,length(e)); c+=(i==1?vec3(.10,.15,.20):vec3(.22,.13,.06))*n*sun.z*.055; } }
				c+=flash; float n=max(c.r,max(c.g,c.b)); if(n>1.6) c*=(1.6+(1.-exp(-(n-1.6)/3.4))*3.0)/n; c*=1.-smoothstep(.75,2.8,rr)*.26;
				c=agx(c); c=mix(c*12.92,1.055*pow(max(c,vec3(1e-9)),vec3(1./2.4))-.055,step(.0031308,c)); float l=dot(c,vec3(.2126,.7152,.0722)); c=l+(c-l)*(1.20-.02*eve); c=mix(c,smoothstep(.0,.975,c),.40); float k=smoothstep(.1,.8,l); c*=mix(mix(vec3(.985,1.,1.02),vec3(1.0,.995,1.0),eve),vec3(1.015,1.,.97),k); c=c*.965+mix(vec3(.026,.028,.034),vec3(.036,.024,.032),eve); c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(.92,.96,1.02)*.80,dull);
				float gr=fract(sin(dot(gl_FragCoord.xy+seed*13.7,vec2(12.9898,78.233)))*43758.5453)-.5; c+=gr*.017*(1.-l*.6); gl_FragColor=vec4(c,1.); }`)}size(t,e){if(!(this.rt.width===t&&this.rt.height===e)){this.rt.setSize(t,e),this.b.forEach((i,s)=>i.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1)));for(let i of this.h)i.setSize(Math.max(2,t>>1),Math.max(2,e>>1))}}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}draw(t,e,{blur:i=0,flash:s,sun:r,seed:a=0,ex:l=1,eve:o=0,dull:c=0,focus:h=null,to:f=null}){let u=this.r,m=this.rt;if(this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.inv.copy(this.vp).invert(),u.autoClear=!0,u.setRenderTarget(m),u.render(t,e),u.autoClear=!1,h){let[_,w]=this.h,M=this.half.uniforms,E=this.disc.uniforms;this.foc.nf.value.set(e.near,e.far),this.foc.fo.value.set(...h),M.t.value=m.texture,M.d.value=m.depthTexture,M.px.value.set(1/m.width,1/m.height),this.pass(this.half,_),E.t.value=_.texture,E.px.value.set(1/_.width,1/_.height),E.R.value=Math.min(_.width,_.height)*.034,this.pass(this.disc,w),this.even.uniforms.t.value=w.texture,this.even.uniforms.R.value=E.R.value,this.even.uniforms.px.value.set(1/w.width,1/w.height),this.pass(this.even,_)}let g=m.texture,x=m.width,d=m.height;this.b.forEach((_,w)=>{this.down.uniforms.t.value=g,this.down.uniforms.px.value.set(1/x,1/d),this.down.uniforms.k.value=w?0:1,this.pass(this.down,_),g=_.texture,x=_.width,d=_.height});for(let _=this.b.length-1;_>0;_--){let w=this.b[_];this.up.uniforms.t.value=w.texture,this.up.uniforms.px.value.set(1/w.width,1/w.height),this.pass(this.up,this.b[_-1])}let p=this.last.uniforms;this.first&&(this.prev.copy(this.vp),this.first=!1),p.re.value.multiplyMatrices(this.prev,this.inv),this.prev.copy(this.vp),p.hb.value=this.h[0].texture,p.hk.value=h?1:0,p.t.value=m.texture,p.d.value=m.depthTexture,p.b.value=this.b[0].texture,p.amt.value=i,s?p.flash.value.set(...s):p.flash.value.set(0,0,0),p.ex.value=l,p.seed.value=a,p.asp.value=m.width/m.height,p.eve.value=o,p.dull.value=c,r&&p.sun.value.copy(r),this.pass(this.last,f),u.autoClear=!0}};async function i0(n){let t=await createImageBitmap(await(await fetch(n+is)).blob(),{colorSpaceConversion:"none"}),e=document.createElement("canvas");e.width=2048,e.height=1024;let i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(t,0,0);let s=i.getImageData(0,0,2048,1024).data,r=a=>{let l=new Uint8Array(1048576);for(let c=0;c<512;c++)for(let h=0;h<512;h++)for(let f=0;f<4;f++)l[(c*512+h)*4+f]=s[((a*512+c)*2048+f*512+h)*4];let o=new oi(l,512,512,tn);return o.magFilter=Ce,o.minFilter=Kn,o.generateMipmaps=!0,o.needsUpdate=!0,o};return[r(0),r(1)]}var bo=0,qu=1,Vc=2,n0=3,re=Math.random;function s0(n,[t,e],i=2200){let s=new Float32Array(i*3),r=new Float32Array(i*3),a=new Float32Array(i),l=new Float32Array(i),o=new Float32Array(i),c=new Float32Array(i),h=new Uint8Array(i),f=new Float32Array(i),u=0,m=0,g=new We(2,2),x=new Tn;x.index=g.index,x.setAttribute("position",g.attributes.position);let d=E=>new ln(new Float32Array(i*E),E).setUsage(bi),p=d(4),_=d(4);x.setAttribute("a",p),x.setAttribute("b",_),x.instanceCount=0;let w=new se(x,new ve({uniforms:{...Et,pA:{value:t},pB:{value:e}},transparent:!0,depthWrite:!1,toneMapped:!1,side:cn,blending:hn,blendSrc:Fe,blendDst:ni,blendSrcAlpha:Jn,blendDstAlpha:Fe,vertexShader:`${Ee} ${$s} attribute vec4 a,b; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am; varying float kd,sh; void main(){ u=position.xy; kd=floor(b.w); float sd=fract(b.w); vec4 m=viewMatrix*vec4(a.xyz,1.); float z=-m.z; sh=sunny(a.xyz+vec3(0.,.03,0.),.05); vec3 v=normalize(a.xyz-eye); float ph=dot(v,sunDir);
			if(kd<.5){ vec3 w=mat3(viewMatrix)*vec3(b.y,b.z,0.); vec2 d=w.xy; float l=length(d), R=max(a.w,z*.0011); d=l>.01?d/l:vec2(0.,1.); float st=1.+min(l*.32,2.6); m.xy+=(vec2(-d.y,d.x)*position.x+d*position.y*st)*R; float al=b.x*min(1.,a.w/R); c=vec4(sunC*sh*(.10+hg(ph,.70)*.30)+skyC*1.05,al*.85); }
			else if(kd>1.5&&kd<2.5){ float R=max(a.w,z*.0009); float r=sd*6.28+time*6.*(sd-.5); m.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*R*vec2(1.,.75+.25*sd); c=vec4(vec3(.52,.40,.265)*(.75+.5*sd)*(sunC*sh*.42+skyC*.9),b.x); }
			else { float r=sd*6.2832, cs=cos(r), sn=sin(r); m.xy+=mat2(cs,sn,-sn,cs)*position.xy*a.w; m.z+=a.w*.35; float f=floor(sd*3.999); qv=(position.xy*vec2(.5,-.5)+.5+vec2(mod(f,2.),floor(f/2.)))*.5; vec3 S=mat3(viewMatrix)*sunDir, s=vec3(transpose(mat2(cs,sn,-sn,cs))*S.xy,S.z), w=mat3(viewMatrix)*vec3(0.,1.,0.); w.xy=transpose(mat2(cs,sn,-sn,cs))*w.xy; vec3 p1=max(s,0.), p2=max(-s,0.); l1=vec3(p1.x*p1.x,p1.y*p1.y,p2.z*p2.z*1.15); l2=vec3(p2.x*p2.x,p2.y*p2.y,p1.z*p1.z); am=w; c=vec4(kd<1.5?vec3(.95,.97,1.):vec3(.62,.49,.34),b.x*smoothstep(.1,.8,z)); }
			gl_Position=b.x>.004?projectionMatrix*m:vec4(2.,2.,2.,1.); }`,fragmentShader:`${Ee} uniform sampler2D pA,pB; varying vec2 u,qv; varying vec4 c; varying vec3 l1,l2,am; varying float kd,sh; void main(){ if(kd<.5||kd>1.5&&kd<2.5){ float r=length(u), k=c.a*smoothstep(1.,kd<.5?.25:.7,r); if(k<.004) discard; gl_FragColor=vec4(c.rgb*(kd<.5?.75+.5*(1.-r):.8+.3*u.y)*k,k); return; } vec4 A=texture2D(pA,qv); vec3 B=texture2D(pB,qv).rgb; float a=smoothstep((1.-c.a)*.40,1.05,A.a)*c.a; if(a<.003) discard; float s=dot(A.rgb,l1)+dot(B,l2); vec3 up=max(am,0.), dn=max(-am,0.); float sk=dot(A.rgb,up*up)+dot(B,dn*dn); gl_FragColor=vec4(c.rgb*(sunC*sh*(.62*s+.10)+skyC*(.45+.70*sk)+gndC*.15)*a,a); }`}));w.frustumCulled=!1,w.renderOrder=20,n.add(w);let M=(E,S,v,b,P,T,I,L,D,H)=>{let q=u;u=(u+1)%i;let Y=q*3;s[Y]=S,s[Y+1]=v,s[Y+2]=b,r[Y]=P,r[Y+1]=T,r[Y+2]=I,a[q]=l[q]=L,o[q]=D,c[q]=H,h[q]=E,f[q]=re()};return{mesh:w,add:M,clear(){a.fill(0)},strike(E,S,v,b,P,T){let I=Math.ceil(3+9*T);for(let L=0;L<I;L++){let D=re()*6.28,H=.25+.5*re(),q=re();M(bo,E+(re()-.5)*.1,S+.02,v+(re()-.5)*.1,-b*.18+Math.sin(D)*H*T,(.9+2.3*q*q+.6*re())*Math.sqrt(T),-P*.18+Math.cos(D)*H*T,.45+.45*re(),.007+.02*re()*re(),.95)}re()<.42*T&&M(qu,E,S+.05,v,-b*.1+(re()-.5)*.35,.55+1.1*T*re(),-P*.1+(re()-.5)*.35,.5+.4*re(),.09+.12*T*re(),.16+.18*T)},crumbs(E,S,v,b,P,T){for(let I=0;I<b;I++){let L=re()*6.28,D=T*re();M(Vc,E+Math.sin(L)*.07*re(),S,v+Math.cos(L)*.07*re(),Math.sin(L)*D,P*(.4+.8*re()),Math.cos(L)*D,.5+.4*re(),.004+.012*re()*re(),1)}},dust(E,S,v,b,P,T,I){for(let L=0;L<b;L++){let D=re()*6.28,H=P*Math.sqrt(re());M(n0,E+Math.sin(D)*H,S+.05+.25*re(),v+Math.cos(D)*H,Math.sin(D)*.35,.15+.4*re(),Math.cos(D)*.35,.8+.8*re(),T*(.6+.7*re()),I*(.6+.4*re()))}},burst(E,S,v,b,P,T){for(let I=0;I<b;I++){let L=re()*6.28,D=P*Math.sqrt(re()),H=.3+1.2*re();M(I%3?Vc:bo,E+Math.sin(L)*D,S+re()*.4,v+Math.cos(L)*D,Math.sin(L)*H,T*(.3+re()),Math.cos(L)*H,.6+.7*re(),I%3?.006+.02*re()*re():.004+.009*re(),1)}},sea(E,S,v){let b=E.s,P=b.hit;m^=1;let T=0;for(let I=14;I<=192;I++)for(let L=1+(I+m&1);L<=144;L+=2){let D=I*146+L,H=P[D];if(H<.1||re()>H*S*26)continue;let q=-4.5+(L-.5)*.0625,Y=-8+(I-.5)*.0625;if(T++>26)return;this.strike(q,b.e[D],Y,b.u[D],b.v[D],Math.min(1.25,.35+H*.9))}},update(E,S){let v=0,b=E.s,P=p.array,T=_.array;for(let I=0;I<i;I++){if(a[I]<=0||(a[I]-=S,a[I]<=0))continue;let L=I*3,D=h[I];if(D===bo||D===Vc)r[L+1]-=9.2*S*(D===bo?.72:.9);else{let J=Math.exp(-S*1.6);r[L]*=J,r[L+2]*=J,r[L+1]=r[L+1]*J-(D===qu?.25:.1)*S}if(s[L]+=r[L]*S,s[L+1]+=r[L+1]*S,s[L+2]+=r[L+2]*S,D===bo||D===Vc){let J=E.at(s[L],s[L+2]);if(r[L+1]<0&&s[L+1]<b.b[J]+b.h[J]){a[I]=0;continue}}let H=a[I]/l[I],q=v++*4,Y=D===qu||D===n0;P[q]=s[L],P[q+1]=s[L+1],P[q+2]=s[L+2],P[q+3]=Y?o[I]*(1+1.9*(1-H)):o[I],T[q]=c[I]*(Y?Math.min(1,(1-H)*7)*H:Math.min(1,H*4)),T[q+1]=Math.hypot(r[L],r[L+2])*Math.sign(r[L]||1),T[q+2]=r[L+1],T[q+3]=D+f[I]*.999}return x.instanceCount=v,p.needsUpdate=_.needsUpdate=!0,v}}}var bn=Math.random,r0=()=>{let n=new We(2,2),t=new Tn;return t.index=n.index,t.setAttribute("position",n.attributes.position),t},a0={transparent:!0,depthWrite:!1,toneMapped:!1,blending:hn,blendSrc:Fe,blendDst:Fe,blendSrcAlpha:Jn,blendDstAlpha:Fe};function o0(n,t,e=1500){let s=r0(),r=new Float32Array(600);for(let w=0;w<150;w++)r.set([bn(),bn(),bn(),w/150],w*4);s.setAttribute("a",new ln(r,4)),s.instanceCount=150;let a=new se(s,new ve({uniforms:{...Et},...a0,vertexShader:`${Ee} attribute vec4 a; varying vec2 u; varying vec3 k; void main(){ u=position.xy; float w=a.w, t=time*(.05+.07*a.y); bool sea=w>.62; vec3 p; if(sea) p=vec3(-5.5+11.*fract(a.x+t*.12),.03+tide+.05*sin(time*.7+a.z*40.)+.55*a.z*a.z,-6.6+5.2*a.y); else p=vec3(-4.6+9.2*fract(a.x+.05*sin(t*3.+a.y*9.)),.18+1.9*a.z*a.z+.12*sin(time*.6+a.x*30.),-1.8+7.6*fract(a.y+.03*sin(t*4.+a.x*7.)));
			p.x+=.30*sin(time*.31+a.y*50.)+.10*sin(time*.9+a.z*20.); p.z+=.30*cos(time*.27+a.x*50.); float bl=.5+.5*sin(time*(1.1+1.6*a.y)+a.x*60.); bl*=bl; float day=(1.-night)*(.35+.65*eve); vec3 v=normalize(p-eye); float sc=pow(max(dot(v,sunDir),0.),3.); k=sea?vec3(.10,.62,1.)*night*1.7*bl+sunC*.02*day*bl:vec3(1.,.72,.20)*(night+.45*warm)*2.1*bl*step(w,.40)+(sunC*.055*(.35+2.2*sc)+vec3(1.,.75,.45)*eve*.05)*day; float R=(sea?.016:.018)*(.6+.8*a.x)*(1.+1.2*max(night,warm*.7)); vec4 q=viewMatrix*vec4(p,1.); R=max(R,-q.z*.0016); q.xy+=position.xy*R*2.4; gl_Position=dot(k,k)>.0001?projectionMatrix*q:vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; varying vec2 u; varying vec3 k; void main(){ float r=length(u); gl_FragColor=vec4(k*(smoothstep(.38,.0,r)*1.2+.30*pow(max(0.,1.-r),2.5)),1.); }"}));a.frustumCulled=!1,a.renderOrder=22,n.add(a);let l=r0(),o=()=>{let w=new ln(new Float32Array(e*4),4).setUsage(bi);return w.array.fill(-99),w},c=o(),h=o(),f=o();l.setAttribute("a",c),l.setAttribute("b",h),l.setAttribute("c",f),l.instanceCount=e;let u=0,m=!1,g=[],x=[],d=new se(l,new ve({uniforms:{...Et},...a0,vertexShader:`${Ee} attribute vec4 a,b,c; varying vec2 u; varying vec3 k; varying float st; void main(){ u=position.xy; float t=time-a.w, L=abs(b.w), f=t/L; if(f<0.||f>1.){ gl_Position=vec4(2.,2.,2.,1.); return; } bool big=b.w<0.; float dr=big?1.9:3.2, gr=big?.55:.12; vec3 p=a.xyz+b.xyz*(1.-exp(-dr*t))/dr-vec3(0.,gr*t*t*.5,0.); float fl=.55+.45*sin(t*31.+a.x*99.); float e=big?(1.-f)*(1.-f)*mix(1.,fl,smoothstep(.35,.8,f)):sin(min(1.,f*1.02)*3.1416)*mix(.7,1.,fl); k=c.rgb*e; if(big) k+=vec3(1.)*exp(-t*7.)*2.; st=big?0.:1.; vec4 q=viewMatrix*vec4(p,1.); float R=max(c.w*(big?1.:.55+.45*e),-q.z*.0016); vec2 o=position.xy; if(!big){ float w_=a.x*7.+t*1.2, cs=cos(w_), sn=sin(w_); o=mat2(cs,sn,-sn,cs)*o; } else { vec2 ve=(viewMatrix*vec4(b.xyz*exp(-dr*t)-vec3(0.,gr*t,0.),0.)).xy; float l=length(ve); if(l>.02){ ve/=l; l=min(l*2.6,3.6); o=vec2(-ve.y,ve.x)*position.x+ve*(position.y*(1.+l)-l*.85); } } q.xy+=o*R*2.6; gl_Position=projectionMatrix*q; }`,fragmentShader:"precision highp float; varying vec2 u; varying vec3 k; varying float st; void main(){ float r=length(u); vec2 q=abs(u); float s=max(0.,1.-r)*(.012/(q.x*q.y+.012))*st; gl_FragColor=vec4(k*(smoothstep(.34,.0,r)*1.3+.28*pow(max(0.,1.-r),2.5)+s*.8),1.); }"}));d.frustumCulled=!1,d.renderOrder=23,n.add(d);let p=(w,M,E,S,v,b,P,T,I,L,D,H)=>{let q=u*4;u=(u+1)%e,c.array.set([w,M,E,H],q),h.array.set([S,v,b,P],q),f.array.set([T,I,L,D],q),m=!0},_={sparks:d,spark(w,M,E,S,v,b,P=.028,T=.5,I=.9){let L=Et.time.value;for(let D=0;D<S;D++){let H=bn()*6.283,q=v*Math.sqrt(bn()),Y=.25+.5*bn();p(w+Math.sin(H)*q,M+.1*bn(),E+Math.cos(H)*q,Math.sin(H)*Y,T*(.4+bn()),Math.cos(H)*Y,I*(.6+.8*bn()),b[0],b[1],b[2],P*(.6+.8*bn()),L+.12*bn())}},glint(w,M,E,S=[2.2,1.8,1],v=.05){p(w,M,E,0,.05,0,.9,S[0],S[1],S[2],v,Et.time.value)},rocket(w,M,E,S=0,v=1){let b=[[3.2,.9,.35],[.5,1.6,3.4],[3.2,.5,1.7],[.6,3,1.2],[3,2.1,.6],[1.9,.9,3.4]],P=b[bn()*b.length|0];x.push({x:w,y:M,z:E,t:Et.time.value+S,k:v,c:P,d:b[bn()*b.length|0],up:.9,at:M+2.6*v})},update(w){let M=Et.time.value;for(let E=x.length;E--;){let S=x[E],v=M-S.t;if(v<0)continue;if(v<S.up){let T=v/S.up,I=S.y+(1-(1-T)*(1-T))*2.6*S.k;w>0&&p(S.x+(bn()-.5)*.03,I,S.z,0,-.4,0,.45,2.2,1.3,.5,.02,M),S.at=I;continue}let b=95,P=bn()<.5;for(let T=0;T<b;T++){let I=bn()*2-1,L=bn()*6.283,D=Math.sqrt(1-I*I),H=(P&&T%3===0?1.1:2.3)*S.k*(.86+.2*bn()),q=P&&T%3===0?S.d:S.c;p(S.x,S.at,S.z,D*Math.cos(L)*H,I*H,D*Math.sin(L)*H,-(1.5+.8*bn()),q[0],q[1],q[2],.032*S.k,M)}g.push({x:S.x,z:S.z,y:S.at,c:S.c,t:M}),_.bang?.(S),x.splice(E,1)}for(let E=g.length;E--;){let S=g[E],v=(M-S.t)/1.1;if(v>1){g.splice(E,1);continue}let b=(1-v)*(1-v)*.62;t.light(S.x,S.z,1.9,S.c[0]*b,S.c[1]*b,S.c[2]*b)}m&&(c.needsUpdate=h.needsUpdate=f.needsUpdate=!0,m=!1)},clear(){c.array.fill(-99),x.length=g.length=0,m=!0}};return _}var l0={transparent:!0,depthWrite:!1,toneMapped:!1,blending:hn,blendSrc:Fe,blendDst:ni,blendSrcAlpha:Jn,blendDstAlpha:Fe},My=.262,by=.1;function Xu(n,t=0){let e=[],i=0,s=by;for(let r=0;r+1<n.length;r++){let[a,l]=n[r],[o,c]=n[r+1],h=Math.hypot(o-a,c-l);if(h<1e-5)continue;let f=(o-a)/h,u=(c-l)/h;for(;s<=i+h;){let m=s-i;s>t&&e.push([a+f*m,l+u*m,f,u,s]),s+=My}i+=h}return e}var $u=n=>{let t=0;for(let e=0;e+1<n.length;e++)t+=Math.hypot(n[e+1][0]-n[e][0],n[e+1][1]-n[e][1]);return t};function c0(n,t,e=480,i=90){let s=new We(2,2),r=new Tn;r.index=s.index,r.setAttribute("position",s.attributes.position);let a=p=>new ln(new Float32Array(p*4),4).setUsage(bi),l=a(e),o=a(e),c=a(e);r.setAttribute("a",l),r.setAttribute("b",o),r.setAttribute("c",c),r.instanceCount=0;let h=new se(r,new ve({uniforms:{...Et},...l0,side:cn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`${Ee} ${$s} uniform sampler2D fW; attribute vec4 a,b,c; varying vec2 u; varying vec4 k; varying float w; void main(){ vec2 d=a.zw-a.xy; float L=max(length(d),1e-4); d/=L; w=b.z; float e=position.x*(L*.5+.004)+L*.5; vec2 p=a.xy+d*e+vec2(-d.y,d.x)*position.y*w*1.9; u=vec2(b.x+e,position.y*1.9); k=vec4(c.rgb,b.w); vec4 F=textureLod(fF,fuv(p),0.); float y=max(F.r,F.a)+max(textureLod(fW,fuv(p),0.).x,0.)+.035; gl_Position=projectionMatrix*viewMatrix*vec4(p.x,y,p.y,1.); }`,fragmentShader:"precision highp float; uniform float time; varying vec2 u; varying vec4 k; varying float w; void main(){ float q=fract(u.x*5.2-time*1.1)-.5, r=length(vec2(max(abs(q)/5.2-.055,0.),u.y*w))/w, a=smoothstep(1.,.62,r), h=exp(-r*r*.9)*.34; float s=(a+h*(1.-a))*k.a; gl_FragColor=vec4(k.rgb*(a*3.1+h*1.2)*k.a,s*.95); }".replace("uniform float time;","uniform float time;")}));h.frustumCulled=!1,h.renderOrder=14,n.add(h);let f=new Tn;f.index=t.index;for(let p of["position","nor"])f.setAttribute(p,t.attributes[p]);let u=a(i),m=a(i);f.setAttribute("a",u),f.setAttribute("c",m),f.instanceCount=0;let g=new se(f,new ve({uniforms:{...Et,sc:{value:t.userData.s}},...l0,vertexShader:`${Ee} attribute vec4 nor,a,c; uniform float sc; varying vec3 P,N; varying vec4 k; void main(){ float s=sin(a.w), o=cos(a.w); vec3 q=position*sc, n=nor.xyz; q=vec3(q.x*o+q.z*s,q.y,-q.x*s+q.z*o); N=vec3(n.x*o+n.z*s,n.y,-n.x*s+n.z*o); P=q+a.xyz; k=c; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`${Ee} varying vec3 P,N; varying vec4 k; void main(){ vec3 v=normalize(P-eye); float f=pow(1.-abs(dot(normalize(N),v)),1.6), y=.5+.5*sin(P.y*46.-time*5.); float a=(.27+.50*f+.12*y*y)*k.a; gl_FragColor=vec4(k.rgb*(1.25+1.1*f+.45*y*y)*a*(1.+.7*(1.-night)),a); }`}));g.frustumCulled=!1,g.renderOrder=13,n.add(g);let x=0,d=0;return{meshes:[h,g],begin(){x=d=0},path(p,_,w=1,M=.02,E=0){let S=0;for(let v=0;v+1<p.length&&x<e;v++){let[b,P]=p[v],[T,I]=p[v+1],L=Math.hypot(T-b,I-P);if(L<1e-4)continue;let D=S;if(S+=L,S<=E)continue;if(D<E){let q=(E-D)/L;b+=(T-b)*q,P+=(I-P)*q,D=E}let H=x++*4;l.array.set([b,P,T,I],H),o.array.set([D,S,M,w],H),c.array.set([_[0],_[1],_[2],0],H)}},block(p,_,w,M,E,S,v){if(d>=i)return;let b=d++*4;u.array.set([p,_,w,Math.atan2(-E,M)],b),m.array.set([S[0],S[1],S[2],v],b)},end(){r.instanceCount=x,f.instanceCount=d,h.visible=x>0,g.visible=d>0,x&&(l.needsUpdate=o.needsUpdate=c.needsUpdate=!0),d&&(u.needsUpdate=m.needsUpdate=!0)}}}function h0(n,t=1150){let e=new We(2,2),i=new Tn,s=new Float32Array(t*4);i.index=e.index,i.setAttribute("position",e.attributes.position);for(let l=0;l<t*4;l++)s[l]=Math.random();i.setAttribute("a",new ln(s,4)),i.instanceCount=t;let r={...Et,k:{value:0},wd:{value:.00105}},a=new se(i,new ve({uniforms:r,transparent:!0,depthWrite:!1,toneMapped:!1,blending:hn,blendSrc:Fe,blendDst:ni,blendSrcAlpha:Jn,blendDstAlpha:Fe,vertexShader:`${Ee} attribute vec4 a; uniform float k,wd; varying vec2 u; varying float al; void main(){ u=position.xy; float v=1.25+.45*a.w, f=fract(a.y+time*v), y=4.8*(1.-f)-.1; vec3 p=vec3(-6.+12.*fract(a.x+floor(a.y+time*v)*.37),y,-6.5+11.*fract(a.z+floor(a.y+time*v)*.61)); p.x+=.16*y; vec4 q=viewMatrix*vec4(p,1.); vec3 up=mat3(viewMatrix)*normalize(vec3(.16,1.,0.)); float L=.17+.14*a.w, w=max(.0052,-q.z*wd); vec2 d=normalize(up.xy+vec2(0.,1e-4)); q.xyz+=up*position.y*L; q.xy+=vec2(d.y,-d.x)*position.x*w; al=k*step(a.w*.98,k*1.05)*smoothstep(1.2,3.,-q.z)*(.30+.34*a.w); gl_Position=al>.001?projectionMatrix*q:vec4(2.,2.,2.,1.); }`,fragmentShader:`${Ee} varying vec2 u; varying float al; void main(){ float a=al*max(0.,1.-u.x*u.x)*smoothstep(1.,.3,abs(u.y)); gl_FragColor=vec4((skyC*1.7+horC*.45+sunC*.04)*a,a*.8); }`}));return a.frustumCulled=!1,a.renderOrder=24,a.visible=!1,n.add(a),{mesh:a,set(l,o=!1){r.k.value=o?l*.85:l,r.wd.value=o?.0021:.00105,a.visible=l>.01}}}async function u0(n,t,e){let i=new Ic({canvas:n,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:e});i.toneMapping=yi,i.info.autoReset=!1,i.outputColorSpace=fr;let[s,r,a,l,o,c,h,f,u]=await Promise.all([i0(t+"puff.webp"),zp(t+"sea.wasm"+is),xo(t+"sandn.webp",!1,4),xo(t+"sandc.webp",!0,4),xo(t+"foam.webp"),xo(t+"rip.webp"),kc(t+"castle.bin",["keep","tower","wall","gate"]),kc(t+"props.bin",["stone0","stone1","scallop","snail","star","crab","shovel","bucket","fence","gull"]),kc(t+"pals.bin",["block","tetra","coral","sponge","duck","penguin","whale","turtle","squid","pit","clam","pearl","lamp","palm","grass","peb","ice"])]),m={sandn:a,sandc:l,foam:o,rip:c,rub:Op(),noi:Bp()},g=new ei,x=new On(50,1,.15,6e3),d=new go(i,m),p=Qp(g,d,m,h),_=e0(g,d,m,f,h,u),w=Vp(g,m),M=Gp(g),E=s0(g,s),S=o0(g,d),v=c0(g,u.block),b=h0(g),P=new Mo(i),T=new Me,I=N=>{T.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse).invert(),M.material.uniforms.inv.value.copy(T)},L=new j,D=[0,0,0],H=[],q=0,Y=0,J=null,ot=new ei,z=new se(new We(1,1).translate(.5,.5,0),new ve({uniforms:{t:{value:null},cut:{value:new ie(1,1,0,0)},box:{value:new ie},s:{value:new j},a:{value:new Wt(1,0)}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"uniform vec4 box,cut; varying vec2 u,p; void main(){ u=uv; p=(uv-.5)*cut.xy+.5+cut.zw; gl_Position=vec4(box.xy+uv*box.zw,0.,1.); }",fragmentShader:"uniform sampler2D t; uniform vec3 s; uniform vec2 a; varying vec2 u,p; void main(){ vec3 c=texture2D(t,p).rgb; float l=dot(c,vec3(.3,.6,.1)); c=mix(clamp((l+(c-l)*1.22-.5)*1.14+.52,0.,1.),vec3(l)*.62,a.y); vec2 q=abs(u-.5)*s.xy-s.xy*.5+s.z; float r=length(max(q,0.))-s.z; gl_FragColor=vec4(c,a.x*smoothstep(.6,-.6,r)); }"}));z.frustumCulled=!1,ot.add(z);let R=N=>{let G=Math.min(1,(N??0)*.7)*.75;if(G<=0)return;let nt=y=>{let k=y.x*.3+y.y*.5+y.z*.2;y.x+=(k*.86-y.x)*G,y.y+=(k*.93-y.y)*G,y.z+=(k*1.04-y.z)*G};for(let y of["skyC","horC","zenC"])nt(Et[y].value);Et.horC.value.multiplyScalar(1-.38*G),Et.zenC.value.multiplyScalar(1-.1*G),Et.skyC.value.multiplyScalar(1-.1*G),Et.sunC.value.multiplyScalar(1-.8*G),Et.glC.value.multiplyScalar(1-.85*G)};return{renderer:i,scene:g,cam:x,sea:r,maps:d,spray:E,castle:p,things:_,ground:w,lens:P,flash:D,glow:S,lines:v,get clock(){return q},size(N,G){P.size(N,G)},get pics(){return H},fresh(N){p.fresh(),_.plant(N),E.clear(),S.clear(),N._in&&(N._in.row=-1),D.fill(0)},draw(N,G,nt={}){q+=G,Et.time.value=q,Hu(nt.day??0),R(N.rain),b.set(Math.min(1,N.rain*.7)),Et.tide.value=N.tide;let y=x.position;Et.eye.value.copy(y),x.updateMatrixWorld(),p.pose(N,G),_.pose(N,G,nt.hands??[],q,nt.carry,nt.guest),G>0&&E.sea(N,G,y),E.update(N,G),S.update(G),d.load(N),d.update(),I(x),L.copy(Et.sunDir.value).multiplyScalar(3e3).add(y).project(x);let k=Et.sunC.value,U=L.z<1&&Math.abs(L.x)<1.25&&Math.abs(L.y)<1.25?He(k.x/4,0,1):0;Y+=(U-Y)*Math.min(1,G*9+(G===0?1:0));for(let O=0;O<3;O++)D[O]*=Math.exp(-G*7);i.info.reset(),P.draw(g,x,{blur:nt.blur??0,flash:D,sun:L.set(L.x*.5+.5,L.y*.5+.5,Y),seed:(q*60|0)%97,ex:(nt.ex??1)*(.3+.05*Et.eve.value+.17*Et.night.value),eve:Et.eve.value,dull:nt.dull??0,focus:nt.focus??null})},mini(N,G,nt,y,k,U){J||(J={maps:new go(i,m,d,2),lens:new Mo(i,3),cam:new On(42,4/3,.15,6e3)});let O=J.maps,V=J.cam,$=w.mat.uniforms,lt=$.br.value.w,st=$.gui.value,xt=[E.mesh,S.sparks,...v.meshes,...k.hide??[]],Lt=xt.map(Gt=>Gt.visible),Dt=H[G]??=new je(4,4,{depthBuffer:!1});(Dt.width!==nt||Dt.height!==y)&&Dt.setSize(nt,y),V.aspect=nt/y,V.fov=U.fov,V.position.set(...U.p),V.lookAt(...U.t),V.updateProjectionMatrix(),V.updateMatrixWorld(),O.bind(),Hu(k.day??0),R(N.rain),b.set(Math.min(1,N.rain*.7),!0),Et.tide.value=N.tide,Et.eye.value.copy(V.position),$.br.value.w=$.gui.value=0,xt.forEach(Gt=>{Gt.visible=!1}),d.nl=0,p.pose(N,k.dt??.1),_.pose(N,k.dt??.1,k.hands??[],q,null,!0),O.load(N),O.old=O.fresh=!0,O.update(),I(V),J.lens.size(nt,y),J.lens.first=!0,J.lens.draw(g,V,{ex:.3+.05*Et.eve.value+.17*Et.night.value,eve:Et.eve.value,dull:k.dull??0,to:Dt}),d.bind(),$.br.value.w=lt,$.gui.value=st,xt.forEach((Gt,Kt)=>{Gt.visible=Lt[Kt]}),d.old=!0,d.nl=0},cards(N,G,nt){if(!N.length)return;let y=i.autoClear;i.autoClear=!1,i.setRenderTarget(null);for(let k of N){let U=H[k.i];if(!U)continue;let O=z.material.uniforms;O.t.value=U.texture;let V=k.w/k.h*U.height/U.width;V>1?O.cut.value.set(1,1/V,0,.06*(1-1/V)):O.cut.value.set(V,1,0,0),O.box.value.set(k.x/G*2-1,1-(k.y+k.h)/nt*2,k.w/G*2,k.h/nt*2),O.s.value.set(k.w,k.h,k.r??10),O.a.value.set(k.a??1,k.grey??0),i.render(ot,J.cam)}i.autoClear=y}}}var ma=[];for(let n=0;n<=34;n++){let t=n/34*2-1,e=Math.abs(t),i=t<-.62?-1.8:t>.62?1.8:t/.62*1.8,s=e>.62?Ft-1.52+(e-.62)/.38*2.1:Ft-1.66+(i/1.8)**4*.14;ma.push({x:Zt+i,z:s})}var wy=[["pearl",1.35,2.75],["clam",.75,.42],["coral",-.6,-1.5],["turtle",-1.35,.5],["tetra",.7,-.75],["penguin",.05,-.28],["pit",.1,-1],["net",0,-.05],["clam",-.8,.42],["reed",1.05,.12],["sponge",1.3,.35],["gull"],["whale",.3,-3],["coral",.9,-1.6],["pearl",-1.35,2.75],["squid",1.15,-.62],["net",-1.25,.12],["reed",-.72,.02],["duck",-.55,-.45],["lamp",0,.36],["sponge",-1.3,.9],["tetra",-.9,-.8],["pit",-1.3,-.85],["clam",1.45,.95],["stone",1.2,-.45],["lamp",-1.45,-.2],["squid",-1.2,-.62],["turtle",1.35,1.6],["gull"],["fence",-1,-.5],["tower",1.72,-.2],["tower",-1.72,-.2],["clam",-1.45,.95]];function ga(n,t,e,i){let s=t.ai??={t:0};if(n.t<s.t||n.done)return null;s.t=n.t+(.35+.5*i())*(1.7-e);let r=n.s,a=(_,w)=>({x:Math.round(_*100),z:Math.round(w*100)}),l=_=>{let w=_n(_.x,_.z);return Math.max(r.b[w],r.b[w+146],r.b[w-146],r.b[w+1],r.b[w-1])-r.b0[w]};if(n.blocks.length>13&&t.shells>=13&&i()<.05*e&&n.blocks.filter(_=>_.firm<1.5).length>12)return[{k:"i",p:t.id,i:zi.sun,x:0,z:0,a:0}];let o=n.crabs.filter(_=>_.st<3&&_.z>-2.4);if(o.length&&i()<.15+.5*e){let _=o[Math.floor(i()*o.length)];return[{k:"h",p:t.id,...a(_.x,_.z)}]}if(n.shells.length&&i()<.2+.4*e){let _=n.shells[Math.floor(i()*n.shells.length)];return[{k:"h",p:t.id,...a(_.x,_.z)}]}if(n.hp<.72&&t.shells>=5&&i()<.5)return[{k:"i",p:t.id,i:zi.mend,x:0,z:0,a:0}];if(i()<.3+.5*e){let _={};for(let[w,M,E]of wy){let S=zi[w],v=_[w]=(_[w]??0)+1;if(!(n.items.filter(b=>b.k===w&&!b.gone).length>=v)){if(t.shells<Se[S].c)break;if(M===void 0)return[{k:"i",p:t.id,i:S,x:0,z:0,a:0}];for(let b=0;b<5;b++){let P=M+(i()-.5)*.16*b,T=E+(i()-.5)*.16*b;if(n.free(S,P,T))return[{k:"i",p:t.id,i:S,...a(P,T),a:0}]}}}}if(t.shells>15&&i()<.1+.25*e){let _=n.items.filter(w=>Se[w.i].up&&!w.gone&&w.lv<3&&uo(w)<=t.shells);if(_.length){let w=_[Math.floor(i()*_.length)];return[{k:"i",p:t.id,i:w.i,...a(w.x,w.z),a:0}]}}if(t.jobs.length>0||t.cur)return null;let c=(_,w)=>w.map((M,E)=>({k:"l",p:t.id,t:_,f:E===0?0:E===w.length-1?2:1,...a(M.x+(i()-.5)*.08*(1.3-e),M.z+(i()-.5)*.08*(1.3-e))})),h=n.W[Math.min(n.W.length-1,n.wave+1)],f=.22+.62*(h?.H??.2),u=n.p.filter(_=>_.on).length,m=9,g=0;for(let _=0;_+7<ma.length;_++){let w=0;for(let M=0;M<8;M++)w+=l(ma[_+M])/8;w+=Math.abs(_+3.5-17)*.004+(u>1?.1*Math.abs((_+3.5)/34-(t.id+.5)/u):0)+.02*Math.hypot(ma[_+3].x-t.x,ma[_+3].z-t.z),w<m&&(m=w,g=_)}let x=ma.slice(g,g+8);i()<.5&&x.reverse();let d=n.parts.filter(_=>_.hp>0&&_.hp<.7).sort((_,w)=>_.hp/_.w-w.hp/w.w)[0];if(d&&i()<.25){let _=Zt+d.x,w=Ft+d.z-(d.r??.1)-.02;return c(0,[{x:_-.12,z:w},{x:_+.12,z:w}])}if(m<f)return c(0,x);let p=n.gems.filter(_=>_.dug<.012);if(p.length&&i()<.5*e){let _=p[Math.floor(i()*p.length)];return c(1,[{x:_.x,z:_.z},{x:_.x+.1,z:_.z}])}return c(t.shells>10&&i()<.55&&!n.peb.some(_=>Math.hypot(_.x-x[4].x,_.z-x[4].z)<.35)?3:i()<.5?2:0,x)}var be=n=>document.querySelector(n),Sy=n=>String(n).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),nn={get:n=>{try{return localStorage.getItem(n)}catch{return null}},set:(n,t)=>{try{localStorage.setItem(n,t)}catch{}}};function f0(n){let t={net:null,info:null,at:"off"},e=be("#how"),i=e.textContent,s=!1,r=null,a=t.opt=w=>w.bots&&typeof w.bots=="object"?w.bots:{b:!!w.bots,m:0},l=w=>t.net?.host&&t.net.setBots({...a(t.info),...w}),o=t.note=w=>{be("#mpe").textContent=w},c=t.show=w=>{t.at=w,be("#solo").hidden=w!=="off",be("#mp").hidden=w==="off",be("#mpin").hidden=w!=="in",be("#mprm").hidden=w!=="room",e.textContent=w==="off"?i:n.how,o(""),w==="room"?(f(),h()):(r?.release?.().catch(()=>{}),r=null)};async function h(){try{r??=await navigator.wakeLock?.request("screen"),r?.addEventListener("release",()=>{r=null})}catch{}}document.addEventListener("visibilitychange",()=>{!document.hidden&&t.net&&h()});function f(){let w=t.info;if(!w)return;let M=!!t.net?.host,{b:E,m:S}=a(w);be("#rcode").textContent=w.code,be("#seats").innerHTML=Array.from({length:8},(P,T)=>{let I=w.players[T],L=!I&&E&&T<Math.max(w.players.length+3,0);return`<li class="${I?"":"off"}"><i style="background:${I||L?n.color(T):"transparent"}"></i>${I?Sy(I.name):L?"\uCEF4\uD4E8\uD130":"\uBE48\uC790\uB9AC"}<em>${T===w.you?"\uB098":I?.away?"\uC790\uB9AC \uBE44\uC6C0":T===0?"\uBC29\uC7A5":""}</em></li>`}).join(""),be("#botl").hidden=!M,be("#bots").checked=E,be("#botw").textContent=S===0?"\uCEF4\uD4E8\uD130 \uC0C1\uB300 3\uBA85 \uBD80\uB974\uAE30":"\uCEF4\uD4E8\uD130 \uB3C4\uC6B0\uBBF8 3\uBA85 \uBD80\uB974\uAE30",document.querySelectorAll("#modes button").forEach((P,T)=>{P.classList.toggle("on",T===S),P.setAttribute("aria-checked",T===S),P.disabled=!M});let v=be("#mgo"),b=!E&&w.players.filter(P=>!P.away).length<2;v.disabled=!M||b,v.textContent=M?b?"\uCE5C\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911":"\uAC8C\uC784 \uC2DC\uC791":w.busy?"\uACBD\uAE30 \uC911 \xB7 \uB2E4\uC74C \uD310\uC5D0 \uAC19\uC774 \uD574\uC694":"\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uCD9C\uBC1C\uD574\uC694"}let u={...n.on,room(w){t.info=w,f(),n.on.room?.(w)},joined(w){o(""),n.on.joined?.(w)},wait(){o("\uBC29\uC7A5\uC774 \uB2E4\uB978 \uD654\uBA74\uC744 \uBCF4\uACE0 \uC788\uB098 \uBD10\uC694. \uAC8C\uC784 \uD654\uBA74\uC73C\uB85C \uB3CC\uC544\uC624\uBA74 \uBC14\uB85C \uC5F0\uACB0\uB3FC\uC694. \uAE30\uB2E4\uB9AC\uB294 \uC911\u2026")},away(w,M){!n.racing()&&!t.net?.host&&o(M?"\uBC29\uC7A5\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911\u2026":""),n.on.away?.(w,M)},lost(w){t.net=null,n.on.lost(w)||(c("in"),o(w))}};async function m(w,M,E){if(s)return;s=!0;let S=E.textContent;E.textContent=M,o("");let v=be("#nick").value.trim();nn.set("mp-name",v);try{let b=await import(n.net);t.net=await w(b,{name:v}),n.racing()||c("room"),t.net.host&&t.net.setBots({b:!1,m:+(nn.get("cs-mode")??0)||0})}catch(b){o(b.message||"\uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uD574\uC8FC\uC138\uC694.")}s=!1,E.textContent=S}let g=w=>(String(w??"").match(/\d+/)??[""])[0],x=w=>{let M=n.others.find(E=>E.digits===w.length);return M?(nn.set("mp-name",be("#nick").value.trim()||(nn.get("mp-name")??"")),location.href=`${M.page}?room=${w}&in=1`,!0):!1};be("#nick").value=nn.get("mp-name")??"",be("#mpo").onclick=()=>{t.net||c("in")},be("#mpx").onclick=()=>c("off"),be("#mk").onclick=()=>m((w,M)=>w.host(n.game,M,u),"\uBC29\uC744 \uB9CC\uB4DC\uB294 \uC911\u2026",be("#mk")),be("#jn").onclick=()=>{let w=g(be("#code").value);if(w.length!==n.game.digits){x(w)||o(`\uBC29 \uBC88\uD638 ${n.game.digits}\uC790\uB9AC\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694.`);return}m((M,E)=>M.join(n.game,w,E,u),"\uC5F0\uACB0 \uC911\u2026",be("#jn"))},be("#code").onkeydown=w=>{w.key==="Enter"&&be("#jn").click()};let d=t.quit=()=>{t.net?.close(),t.net=null,t.info=null,c("in"),be("#mk").hidden=!1};be("#lv").onclick=d,be("#mgo").onclick=()=>{t.net?.host&&n.start(t.net,t.info)},be("#bots").onchange=w=>l({b:w.target.checked}),document.querySelectorAll("#modes button").forEach((w,M)=>{w.onclick=()=>{nn.set("cs-mode",M),l({m:M})}}),be("#inv").onclick=async()=>{let w=`${location.origin}${location.pathname}?room=${t.info.code}`,M={title:n.title,text:`\uAC19\uC774 \uD574\uC694! \uBC29 \uBC88\uD638 ${t.info.code}`,url:w};try{navigator.share?await navigator.share(M):(await navigator.clipboard.writeText(`${M.text}
${w}`),o("\uCD08\uB300 \uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694. \uCE5C\uAD6C\uC5D0\uAC8C \uBD99\uC5EC\uB123\uC5B4 \uBCF4\uB0B4\uC138\uC694."))}catch(E){E.name!=="AbortError"&&o(`\uB9C1\uD06C: ${w}`)}};let p=new URLSearchParams(location.search),_=g(p.get("room"));return c("off"),_&&!x(_)&&(c("in"),be("#code").value=_,be("#mk").hidden=!0,p.has("in")&&setTimeout(()=>be("#jn").click(),0)),addEventListener("pagehide",()=>t.net?.close()),t}var Ey="./net.js?v=2",Ty=33,Ay=270,Yu=["\uAF2C\uB9C8\uAC8C","\uAC08\uB9E4\uAE30","\uB3CC\uACE0\uB798","\uC18C\uB77C","\uBD88\uAC00\uC0AC\uB9AC","\uD3AD\uADC4","\uAC70\uBD81\uC774"],m0=["l","h","i","c","gone","g"],d0=n=>n.p|m0.indexOf(n.k)<<3|(n.t??0)<<6|(n.f??0)<<8|(n.i??0)<<10|((n.a??0)&15)<<15,p0=(n,t,e,i)=>({n,k:m0[t>>3&7],p:t&7,t:t>>6&3,f:t>>8&3,i:t>>10&31,a:t>>15&15,x:e,z:i});function g0(n){let t={on:!1,vs:null,me:-1,names:[],id:0,at:0,off:0,bots:new Set,stat:{orders:0,got:0,gaps:0,whole:0,wait:0,lag:0}},e=fo(Math.random()*1e9|0),i=[],s=0,r=0,a=0,l=0,o=0,c=[],h=new Map,f=0,u=6,m=0,g=0,x=0,d=t.room=f0({net:Ey,game:{id:"plankssd-r1-",digits:2,v:5},others:[{digits:5,page:"./plinko-3d.html"},{digits:4,page:"./downhill.html"},{digits:6,page:"./rally.html"},{digits:3,page:"./worm.html"}],title:"\uBAA8\uB798\uC131 \uC9C0\uD0A4\uAE30",color:n.color,racing:()=>t.on,start:(b,P)=>S(b,P),how:"\uCE5C\uAD6C\uB4E4\uACFC \uC11C\uB85C \uD30C\uB3C4\uB97C \uBCF4\uB0B4\uBA70 \uACA8\uB8E8\uAC70\uB098, \uC131 \uD558\uB098\uB97C \uD568\uAED8 \uC9C0\uCF1C\uC694.",modes:2,on:{start:E,joined(b){t.on&&n.say(`${b} \uB4E4\uC5B4\uC654\uC5B4\uC694`)},places(b,P,T){if(!(!t.on||P!==t.id)){if(t.vs)return t.vs.places(b,T);d.net?.host?document.hidden&&t.pump():d.net&&b.length>=2&&M(b[0],b[1],b,2)}},word(b,P,T){if(!t.on||P!==t.id||!b||typeof b!="object")return;if(t.vs)return t.vs.word(b,T);let I=n.game();if(d.net){if(b.k==="e"){if(d.net.host){if(b.p!==T)return;d.net.word(t.id,b,T)}return n.emoji(b)}d.net.host?b.k==="o"?(w(T,b.s,b.d),document.hidden&&t.pump()):b.k==="sum"&&(t.stat.heard=(t.stat.heard??0)+1)&&h.has(b.n)&&h.get(b.n)!==b.v&&(t.stat.whole++,d.net.word(t.id,{k:"whole",to:T,s:I.save(),i:i.length-I.q.length})):b.k==="r"&&Array.isArray(b.d)?M(b.a,b.u,b.d,0):b.k==="whole"&&b.to===t.me&&(t.stat.whole++,I.load(b.s),I.q.length=0,l=b.i,h.clear())}},keep:6e4,patience:()=>t.on&&!t.vs?25e3:6e4,away(b,P){if(!t.on||t.over())return;let T=d.net?.host;if(T||n.wait(P),t.vs)return t.vs.away(b,P);if(!T)return;let I=t.names[b];P?(t.bots.add(b),n.say(`${I} \uC7A0\uAE50 \uB098\uAC14\uC5B4\uC694
\uCEF4\uD4E8\uD130\uAC00 \uB3C4\uC640\uC694`)):(t.bots.delete(b),n.say(`${I} \uB3CC\uC544\uC654\uC5B4\uC694`))},left(b,P){if(t.on){if(t.vs)return t.vs.left(P);t.bots.add(P),n.say(`${b} \uB098\uAC14\uC5B4\uC694
\uCEF4\uD4E8\uD130\uAC00 \uC774\uC5B4\uC11C \uB3C4\uC640\uC694`)}},lobby(){v()},lost(b){if(n.wait(!1),!t.on)return!1;if(t.vs){let T=t.vs.over;return t.vs.lost(),T||n.say(`\uC5F0\uACB0\uC774 \uB04A\uACA8\uC11C
\uC5EC\uAE30\uC11C \uB05D\uB0AC\uC5B4\uC694`,2.4),!0}let P=n.game();P.upTo=1/0;for(let T of P.p)T.on&&T.id!==t.me&&t.bots.add(T.id);return n.say(t.over()?b:`\uC5F0\uACB0\uC774 \uB04A\uACA8 \uB0A8\uC740 \uC2DC\uAC04\uC740
\uCEF4\uD4E8\uD130\uC640 \uD568\uAED8 \uC9C0\uCF1C\uC694`),!0}}});Object.defineProperty(t,"net",{get:()=>d.net});let p=()=>!d.net||d.net.host,_=b=>{let P=n.game();b.n=P.n,P.q.push(b),i.push([b.n,d0(b),b.x??0,b.z??0]),t.stat.orders++},w=(b,P,T)=>{if(!(!(P>(c[b]??-1))||!Array.isArray(T)||T.length>135)){c[b]=P;for(let I=0;I+2<T.length;I+=3){if(!Number.isFinite(T[I]+T[I+1]+T[I+2]))return;let L=p0(0,T[I],Math.round(T[I+1]),Math.round(T[I+2]));if(L.p!==b||!L.k||L.k==="gone")return;_(L)}}},M=(b,P,T,I)=>{let L=n.game(),D=(T.length-I)/4;if(t.stat.got++,b>l){t.stat.gaps++;return}for(let q=l-b;q<D;q++){let Y=I+q*4;L.q.push(p0(T[Y],T[Y+1],T[Y+2],T[Y+3])),l++}P>L.upTo&&(L.upTo=P);let H=P-f;Math.abs(H)>60?f=P:f+=H*.1,u=Math.max(u*.996,Math.min(60,f-P))};t.order=b=>{let P=[].concat(b);if(!t.on||!d.net){let T=n.game();for(let I of P)T.act(I)}else d.net.host?P.forEach(_):d.net.word(t.id,{k:"o",s:++o,d:P.flatMap(T=>[d0(T),T.x??0,T.z??0])})},t.time=b=>(d.net&&(t.off=d.net.host?0:d.net.off),((b??performance.now())+t.off-t.at)/1e3),t.emoji=b=>{let P={k:"e",p:t.me,i:b};d.net&&t.on&&d.net.word(t.id,P),n.emoji(P)};function E(b){if(n.wait(!1),t.on=!0,t.vs=null,t.me=b.me,t.names=b.names.map(String),t.id=b.id,t.at=b.at,t.level=b.level,i=[],s=l=o=0,c=[],h=new Map,f=0,u=6,g=0,m=performance.now(),t.bots=new Set(b.names.map((P,T)=>T).filter(P=>P>=b.humans)),d.show("room"),b.vs){t.vs=n.duel({id:b.id,seed:b.seed,level:b.level,me:b.me,names:t.names,humans:b.humans,net:d.net,time:t.time});return}n.enter({seed:b.seed,humans:b.humans,bots:b.names.length-b.humans,me:b.me,level:b.level}),p()||(n.game().upTo=0)}function S(b=d.net,P=d.info){let T=P.players,{b:I,m:L}=d.opt(P),D=I?Math.max(T.length,Math.min(8,T.length+3)):T.length,H={},q=Array.from({length:D},(J,ot)=>{let z=T[ot]?.name;return z?(H[z]=(H[z]??0)+1,H[z]>1?z.slice(0,5)+H[z]:z):Yu[(ot-1)%7]}),Y={id:1+Math.floor(Math.random()*1e6),seed:Math.floor(Math.random()*1e9),names:q,humans:T.length,vs:L===0?1:0,level:n.level(),at:b.now()+3600};b.start(Y),E({...Y,me:0})}t.steps=b=>{let P=n.game(),T=Math.min(1.5,Math.max(0,(b-m)/1e3));m=b;let I=t.time(b);if(p()){if(d.net===null&&t.on){f+=T*Ui;let q=Math.min(24,Math.floor(f-P.n));return f-P.n>24&&(f=P.n+24),Math.max(0,q)}if(I<0)return f=0,0;f+=T*Ui;let H=Math.floor(f-P.n);return H>90?(f=P.n+90,90):Math.max(0,H)}if(P.upTo<=0)return 0;f+=T*Ui;let L=Math.min(P.upTo,Math.floor(f-u-2)),D=Math.max(0,L-P.n);return t.stat.wait=P.upTo-P.n,t.stat.lag=f-P.n,Math.min(D,30+(D>200?60:0))},t.stepped=()=>{let b=n.game();if(b.n%Ay)return;let P=b.sum();h.set(b.n,P),h.size>8&&h.delete(h.keys().next().value),d.net&&!d.net.host&&b.n>g&&(g=b.n,d.net.word(t.id,{k:"sum",n:b.n,v:P}))},t.help=()=>{if(!t.on||!p())return;let b=n.game();if(!b.done)for(let P of t.bots){let T=b.p[P];if(!T?.on)continue;let I=ga(b,T,.45,e);if(I)for(let L of I)d.net?_(L):b.act(L)}},t.pump=()=>{let b=performance.now(),P=d.net,T=n.game();if(!(!t.on||!P)&&(document.hidden&&n.run?.(),!!P.host)){if(b-a>=Ty-4){a=b;let I=i.length;for(;I>0&&i[I-1][0]>T.n-42&&i.length-I<120;)I--;let L=new Float32Array(2+(i.length-I)*4);L[0]=I,L[1]=T.n;for(let D=I,H=2;D<i.length;D++)for(let q of i[D])L[H++]=q;P.cast(t.id,()=>L)}b-r>220&&(r=b,P.word(t.id,{k:"r",a:s,u:T.n,d:i.slice(s).flat()}),s=i.length)}},t.over=()=>t.vs?t.vs.over:n.game().done;function v(){n.wait(!1),t.on=!1,t.vs=null,t.me=-1,n.exit(),d.show(d.net?"room":"in")}return t.back=()=>{let b=d.net?.host;if(!t.over()&&d.net&&performance.now()-x>2500){x=performance.now(),n.say(b?`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74
\uBAA8\uB450 \uBC29\uC73C\uB85C \uB3CC\uC544\uAC00\uC694`:`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74
\uBC29\uC5D0\uC11C \uB098\uAC00\uC694`,2.4);return}b?(d.net.lobby(),v()):t.over()&&d.net?v():(v(),d.quit())},t.home=()=>{d.net?.host&&d.net.lobby(),v()},t.again=()=>{d.net?.host?S():d.net||v()},t.words=b=>{let P=d.net?.host;return d.net?P?["\uBC29\uC73C\uB85C",b?"\uB2E4\uC74C \uB2E8\uACC4":"\uB2E4\uC2DC \uD558\uAE30",!0]:["\uBC29\uC73C\uB85C","\uBC29\uC7A5\uC774 \uC2DC\uC791\uD558\uBA74 \uACC4\uC18D",!1]:["\uCC98\uC74C\uC73C\uB85C","\uCE5C\uAD6C \uBC29 \uCC3E\uAE30",!0]},t}var ii={back:{n:"\uD295\uAE34 \uD30C\uB3C4",i:33},spit:{n:"\uACE0\uB798 \uD30C\uB3C4",i:11},rage:{n:"\uBCF5\uC218\uC758 \uD30C\uB3C4",i:33},surf:{n:"\uD070 \uD30C\uB3C4",i:33},trio:{n:"\uC5F0\uC18D \uD30C\uB3C4",i:34},gang:{n:"\uAC8C \uB5BC",i:35},king:{n:"\uB300\uC655\uAC8C",i:23},rain:{n:"\uC18C\uB098\uAE30",i:36},ink:{n:"\uBA39\uBB3C",i:37},thief:{n:"\uAC08\uB9E4\uAE30 \uB3C4\uB451",i:38},fairy:{n:"\uC694\uC815 \uD30C\uB3C4",i:33},loot:{n:"\uD6D4\uCE5C \uC870\uAC1C",i:22},gift:{n:"\uC751\uC6D0 \uC870\uAC1C",i:22}},wo=new Set(["back","spit","rage","surf","trio","fairy"]),Wc=5,Zu=n=>.195+.145*Math.min(1.3,Math.max(0,n-20)/225),Gc=class{constructor(t,e){this.id=t.id,this.out=e,this.g=new es({sea:t.sea,seed:t.seed,me:t.id,humans:8,level:t.level,vs:!0}),this.combo=0,this.best=0,this.basket=0,this.falls=0,this.last=-1,this.lastT=-99,this.dead=!1,this.sent=this.got=this.held=0,this.no=0,this.spat=-99}get p(){return this.g.p[this.id]}send(t,e=-1,i=0){let s=this.g.t,r=Zu(s),a={k:"a",f:this.id,t:e,w:t,v:i,n:1,id:this.id*1e3+this.no++%1e3};return t==="surf"?a.v=r*1.16:t==="trio"?(a.v=r*.74,a.n=3):t==="rage"?a.v=r*1.1:t==="fairy"?a.v=r*.62:t==="gang"?a.v||=4:t==="king"?a.v=14:t==="gift"&&(a.v=3),this.post(a),a}post(t){this.sent++,this.out(t)}read(t){let e=[];for(let i of t)switch(i.k){case"kept":{let s=++this.combo;this.best=Math.max(this.best,s),this.held++;let r={k:"a",f:this.id,t:-1,w:"back",v:Math.max(.175,i.w.H*(.86+.09*Math.min(4,s-1))),n:s>3?3:s>1?2:1,id:this.id*1e3+this.no++%1e3};r.n>1&&(r.v*=r.n>2?.88:.94),(i.w.k==="twin"||i.w.k==="three")&&(r.v*=1.1),this.post(r),e.push({k:"back",c:s,a:r});break}case"leak":this.combo=0;break;case"beaten":if(this.g.done||i.p<0)break;i.c.k===2?i.c.foe<0&&e.push({k:"king",a:this.send("king")}):i.c.foe<0&&++this.basket>=Wc&&(this.basket=0,e.push({k:"gang",a:this.send("gang",-1,3)}));break;case"spout":this.g.t-this.spat>18&&(this.spat=this.g.t,e.push({k:"spit",a:this.send("spit",-1,Zu(this.g.t)*(.48+.1*i.it.lv))}));break;case"part":!this.g.done&&i.i>0&&this.falls++<3&&e.push({k:"rage",a:this.send("rage",this.last)});break;case"send":e.push({k:"sent",a:this.send(i.w)});break;case"mirror":{let s={...i.a.raw,f:this.id,t:i.a.from,back:1};this.post(s),e.push({k:"mirror",a:s});break}case"stolen":i.v>0&&this.out({k:"a",f:this.id,t:i.from,w:"loot",v:i.v,n:1,id:this.id*1e3+this.no++%1e3,back:1});break;case"over":!i.won&&!this.dead&&(this.dead=!0,this.out({k:"o",p:this.id,s:Math.round(this.g.t*10)/10}));break}return e}hit(t){let e=t.w,i=wo.has(e)?"wave":e==="gang"?"crabs":e==="loot"||e==="gift"?"shells":e,s=this.g.foe({w:i,v:t.v,n:t.n,from:t.f,back:t.back,raw:t});return s>=0&&i!=="shells"&&(this.got++,this.last=t.f,this.lastT=this.g.t),s}};var Ts=(n,t,e)=>n<t?t:n>e?e:n,Cs=Math.round,Qu=class{constructor(){this.low=0,this.range=4294967295,this.cache=0,this.size=1,this.o=[]}shift(){if(this.low<4278190080||this.low>4294967295){let t=this.low>4294967295?1:0,e=this.cache;do this.o.push(e+t&255),e=255;while(--this.size);this.cache=Math.floor(this.low/16777216)&255}this.size++,this.low=this.low%16777216*256}bit(t,e,i){let s=t[e],r=Math.floor(this.range/2048)*s;for(i?(this.low+=r,this.range-=r,t[e]=s-(s>>5)):(this.range=r,t[e]=s+(2048-s>>5));this.range<16777216;)this.range*=256,this.shift();return i}raw(t,e){for(let i=e-1;i>=0;i--)for(this.range=Math.floor(this.range/2),t>>i&1&&(this.low+=this.range);this.range<16777216;)this.range*=256,this.shift();return t}end(){for(let t=0;t<5;t++)this.shift();return this.o}},ju=class{constructor(t,e){this.b=t,this.i=e+1,this.range=4294967295,this.code=0;for(let i=0;i<4;i++)this.code=this.code*256+(t[this.i++]??0)}more(){for(;this.range<16777216;)this.range*=256,this.code=this.code*256+(this.b[this.i++]??0)}bit(t,e){let i=t[e],s=Math.floor(this.range/2048)*i,r=0;return this.code<s?(this.range=s,t[e]=i+(2048-i>>5)):(this.code-=s,this.range-=s,t[e]=i-(i>>5),r=1),this.more(),r}raw(t,e){let i=0;for(let s=0;s<e;s++){this.range=Math.floor(this.range/2);let r=this.code>=this.range?1:0;r&&(this.code-=this.range),i=i*2+r,this.more()}return i}},Ju=(n,t,e,i,s)=>{let r=Math.abs(s);if(!n.bit(t,e+i,r?1:0))return;n.bit(t,e+3,s<0?1:0);let a=1;for(;a<12;){let l=r>a?1:0;if(n.bit(t,e+3+a,l),!l)return;a++}n.raw(Math.min(255,r-12),8)},Ku=(n,t,e,i)=>{if(!n.bit(t,e+i))return 0;let s=n.bit(t,e+3),r=1;for(;r<12&&n.bit(t,e+3+r);)r++;return r===12&&(r+=n.raw(0,8)),s?-r:r},Rs=72,So=68,tf=57,wi=36,xa=48,os=72,ef=96,x0=.008,v0=.006,ki=-999,Ps=new Int16Array(Rs*So),As=new Int16Array(wi*xa),Cr=new Uint8Array(wi*xa),as=new Uint8Array(os*ef);function _0(n,t){let e=new Uint16Array(120).fill(1024),i=0,s=0;for(let r=0,a=0;r<So;r++)for(let l=0;l<Rs;l++,a++){let o=l?Ps[a-1]:0,c=r?Ps[a-Rs]:0,h=o+c>>1,f=o===0&&c===0?0:Math.abs(o-c)<3?1:2;t?Ju(n,e,f*16,0,Ps[a]-h):Ps[a]=h+Ku(n,e,f*16,0)}for(let r=0,a=0;r<ef;r++)for(let l=0;l<os;l++,a++){let o=50+(l?as[a-1]:1)+2*(r?as[a-os]:1)+4*(r&&l<os-1?as[a-os+1]:1)+8*(r&&l?as[a-os-1]:1);as[a]=t?n.bit(e,o,as[a]):n.bit(e,o)}for(let r=0,a=0;r<xa;r++)for(let l=0;l<wi;l++,a++){let o=0;for(let d=0;d<4;d++)o|=as[(r*2+(d>>1))*os+l*2+(d&1)];if(!o){t||(As[a]=ki,Cr[a]=0);continue}let c=l?As[a-1]:ki,h=r?As[a-wi]:ki,f=l&&r?As[a-wi-1]:ki,u=c>ki&&h>ki?f>ki&&Math.abs(c-f)<6?c+h-f:c+h>>1:c>ki?c:h>ki?h:0;t?Ju(n,e,68,0,As[a]-u):As[a]=u+Ku(n,e,68,0);let m=l?Cr[a-1]:0,g=r?Cr[a-wi]:0,x=m+g>>1;t?Ju(n,e,88,m+g===0?0:m===g?1:2,Cr[a]-x):Cr[a]=x+Ku(n,e,88,m+g===0?0:m===g?1:2)}}var Er=n=>Ts(Cs((n- -4.5)/9*1023),0,1023),Tr=n=>Ts(Cs((n+5)/9*1023),0,1023),Ar=n=>-4.5+n/1023*9,Rr=n=>n/1023*9-5,y0=Math.PI*2;function M0(n,t={}){let e=n.s,i=e.b,s=e.b0,r=e.h,a=e.f,l=new Qu,o=(M,E)=>l.raw(Ts(Cs(M),0,2**E-1),E),c=n.me,h=n.p[c];o(c,3),o(n.done?n.won?2:1:0,2),o(n.n>>16,8),o(n.n&65535,16),o((n.tide+.4)*1e4,14),o(n.dome*28,8),o(n.ebb*14,8),o(n.rain*15,8),o(n.mirror*5,8),o(h.shells,6),o((t.aim??-1)+1,4),o(t.combo??0,4);for(let M of n.parts)o(M.hp*255,8),o((M.wet+.5)*200,8);o(Er(h.x),10),o(Tr(h.z),10),o(h.t,2),o(h.act?1:0,1);let f=n.thief;o(f?1:0,1),f&&(o(Er(f.x),10),o(Tr(f.z),10),o(f.st,2),o(f.t*20,7),o(f.from,3));let u=n.K.filter(M=>M.k==="foe"&&M.t>n.t-8).slice(-7);o(u.length,3);for(let M of u)o(M.t*20,14),o(M.H*120,6),o((M.x+1)*15,5),o(M.from,3);let m=n.blocks;o(m.length,7);for(let M of m)o(M.id&2047,11),o(Er(M.x),10),o(Tr(M.z),10),o((Math.atan2(M.dz,M.dx)/y0+1)%1*64%64,6),o(M.firm*1.5,2),o(M.top*100,6);let g=n.items.filter(M=>!M.gone);o(g.length,6);for(let M of g)o(M.id&2047,11),o(M.i,5),o(Er(M.x),10),o(Tr(M.z),10),o(M.lv,2),o(M.a,4),o(M.k==="sponge"?M.full/(.055+.045*M.lv)*7:M.full*7,3),o(M.st,2),o(M.hp*3.5,3);let x=n.peb;o(x.length,8);for(let M of x)o(M.id&63,6),o(Er(M.x)>>1,9),o(Tr(M.z)>>1,9),o(M.hp*3,2);let d=n.crabs.slice(0,31);o(d.length,5);for(let M of d)o(M.id&2047,11),o(M.k,2),o(Er(M.x),10),o(Tr(M.z),10),o(M.st,3),o(M.foe+1,4),o(M.hp/M.max*7,3);let p=n.shells.slice(-15);o(p.length,4);for(let M of p)o(M.id&63,6),o(Er(M.x)>>2,8),o(Tr(M.z)>>2,8),o(M.v>2?2:M.v-1,2);for(let M=0,E=0;M<So;M++)for(let S=0;S<Rs;S++){let v=(tf+M*2)*146+1+S*2;Ps[E++]=Cs((i[v]-s[v]+i[v+1]-s[v+1]+i[v+146]-s[v+146]+i[v+146+1]-s[v+146+1])/4/x0)}for(let M=0,E=0;M<ef;M++)for(let S=0;S<os;S++){let v=(1+M*2)*146+1+S*2;as[E++]=(r[v]>.004)+(r[v+1]>.004)+(r[v+146]>.004)+(r[v+146+1]>.004)>1?1:0}for(let M=0,E=0;M<xa;M++)for(let S=0;S<wi;S++,E++){let v=0,b=0,P=0,T=(1+M*4)*146+1+S*4;for(let I=0;I<4;I++)for(let L=0;L<4;L++){let D=T+I*146+L;r[D]>.002&&(v+=i[D]+r[D],b++),P+=a[D]}if(As[E]=b?Cs(v/b/v0):ki,Cr[E]=Math.min(9,Cs(P/16*7)),!b){let I=0;for(let L=0;L<4;L++)I|=as[(M*2+(L>>1))*os+S*2+(L&1)];I&&(As[E]=0)}}_0(l,!0);let _=l.end(),w=new Uint8Array(Math.ceil((_.length+1)/4)*4);return w[0]=c,w.set(_,1),w}var qc=class{constructor(t,e,i,s){let r=this.g=new es({sea:t,seed:e,level:i,me:s,humans:8,vs:!0}),a=r.s.b.length;r.quiet=!0,this.id=s,this.h0=new Float32Array(a),this.h1=Float32Array.from(r.s.h),this.b0=Float32Array.from(r.s.b),this.b1=Float32Array.from(r.s.b),this.f0=new Float32Array(a),this.f1=new Float32Array(a),this.t0=this.t1=0,this.at0=this.at1=-1,this.heard=-99,this.aim=-1,this.combo=0,this.run=0,this.hand={id:s,x:0,z:0,t:0,act:!1,k:0,turn:Math.PI+.35},this.tx=0,this.tz=0,r.items=[],r.gems=[],r.spawn=[],this.news=!1}take(t,e){let i=new ju(t,1),s=this.g,r=g=>i.raw(0,g),a=r(3),l=r(2),o=r(8)*65536+r(16);if(a!==this.id||o<this.t1*90-200&&o)return!1;s.done=l>0,s.won=l===2,s.tide=r(14)/1e4-.4,s.dome=r(8)/28,s.ebb=r(8)/14,s.rain=r(8)/15,s.mirror=r(8)/5;let c=s.p[a];c.shells=r(6),this.aim=r(4)-1,this.combo=r(4);let h=0;for(let g of s.parts){let x=r(8)/255;g.hurt=x<g.hp-.002?1:0,g.hp=x,g.wet=r(8)/200-.5,h+=g.w*g.hp}if(s.hp=h,this.tx=Ar(r(10)),this.tz=Rr(r(10)),this.hand.t=r(2),this.hand.act=!!r(1),r(1)){let g=Ar(r(10)),x=Rr(r(10)),d=r(2),p=r(7)/20,_=r(3);s.thief=Object.assign(s.thief??{},{x:g,z:x,st:d,t:p,from:_})}else s.thief=null;let f=[];for(let g=r(3);g>0;g--){let x=r(14)/20,d=r(6)/120,p=r(5)/15-1;f.push({t:x,H:d,x:p,w:.92,a:0,s:7,k:"foe",from:r(3)})}(f.length!==this.foes||f.at(-1)?.t!==this.foeT)&&(this.foes=f.length,this.foeT=f.at(-1)?.t,s.K=s.K.filter(g=>g.k!=="foe").concat(f),s.ver++);let u=(g,x)=>{let d=new Map;for(let p of g)d.set(p[x],p);return d},m=u(s.blocks,"id");if(s.blocks=Array.from({length:r(7)},()=>{let g=r(11),x=Ar(r(10)),d=Rr(r(10)),p=r(6)/64*y0,_=r(2)/1.5,w=r(6)/100,M=m.get(g)??{id:g,n:this.heard<0?-900:o,p:a,low:0};return Object.assign(M,{x,z:d,dx:Math.cos(p),dz:Math.sin(p),firm:_,top:w})}),m=u(s.items,"id"),s.items=Array.from({length:r(6)},()=>{let g=r(11),x=r(5),d=Ar(r(10)),p=Rr(r(10)),_=r(2)||1,w=r(4),M=r(3)/7,E=r(2),S=r(3)/3.5,v=Se[x]??Se[0],b=m.get(g)??{id:g,n:this.heard<0?-900:o,p:a,lv:_,y:s.s.b[_n(d,p)],cells:[],cd:1,t:0};return b.lv!==_&&(b.n2=o),b.st!==E&&(b.n1=o,b.t=0,b.cd=v.k==="whale"?E===2?2.6:1.9:v.k==="penguin"?E===2?3.6+1.2*_:.45:1,b.fresh=!0),Object.assign(b,{i:x,k:v.k,x:d,z:p,lv:_,a:w,full:v.k==="sponge"?M*(.055+.045*_):M,st:E,hp:S})}),m=u(s.peb,"id"),s.peb=Array.from({length:r(8)},()=>{let g=r(6),x=Ar(r(9)*2),d=Rr(r(9)*2),p=Math.max(.2,r(2)/3),_=m.get(g);return _&&Math.abs(_.x-x)+Math.abs(_.z-d)<.05?Object.assign(_,{hp:p}):{id:g,x,z:d,hp:p,n:this.heard<0?-900:o,p:a}}),m=u(s.crabs,"id"),s.crabs=Array.from({length:r(5)},()=>{let g=r(11),x=Math.min(2,r(2)),d=Ar(r(10)),p=Rr(r(10)),_=r(3),w=r(4)-1,M=r(3)/7,E=m.get(g)??{id:g,x:d,z:p,c:0,d:1,hurt:-999,by:0,max:1};_!==E.st&&(E.t=0),M<E.hp-.05&&(E.hurt=o);let S=d-E.x,v=p-E.z,b=Math.hypot(S,v);return b>.03&&(E.c=S/b,E.d=v/b),Object.assign(E,{k:x,x1:d,z1:p,st:_,foe:w,hp:M})}),m=u(s.shells,"id"),s.shells=Array.from({length:r(4)},()=>{let g=r(6),x=Ar(r(8)*4),d=Rr(r(8)*4),p=[1,2,4][r(2)]??1;return m.get(g)??{id:g,x,z:d,v:p,a:g*.618%1,t:o*fi}}),_0(i,!1),this.fill(),this.t0=this.t1,this.t1=o*fi,this.at0=this.at1,this.at1=e,this.heard<0){this.t0=this.t1-.2,this.at0=e-.2,this.h0.set(this.h1),this.b0.set(this.b1),this.f0.set(this.f1),this.hand.x=this.tx,this.hand.z=this.tz;for(let g of s.crabs)g.x=g.x1,g.z=g.z1}return this.heard=e,this.news=!0,!0}fill(){let t=this.g.s,e=t.b0,i=this.b1,s=this.h1,r=this.f1;this.h0.set(t.h),this.b0.set(t.b),this.f0.set(t.f),i.set(e);for(let a=tf;a<=192;a++){let l=Ts((a-tf-.5)/2,0,So-1),o=Math.min(So-2,Math.floor(l)),c=l-o;for(let h=1;h<=144;h++){let f=Ts((h-1.5)/2,0,Rs-1),u=Math.min(Rs-2,Math.floor(f)),m=f-u,g=o*Rs+u,x=(Ps[g]*(1-m)+Ps[g+1]*m)*(1-c)+(Ps[g+Rs]*(1-m)+Ps[g+Rs+1]*m)*c;i[a*146+h]=e[a*146+h]+x*x0}}for(let a=1;a<=192;a++){let l=Ts((a-2.5)/4,0,xa-1),o=Math.min(xa-2,Math.floor(l)),c=l-o,h=a-1>>1;for(let f=1;f<=144;f++){let u=a*146+f,m=as[h*os+(f-1>>1)],g=Ts((f-2.5)/4,0,wi-1),x=Math.min(wi-2,Math.floor(g)),d=g-x,p=o*wi+x,_=[(1-d)*(1-c),d*(1-c),(1-d)*c,d*c],w=[p,p+1,p+wi,p+wi+1],M=0,E=0,S=0;for(let v=0;v<4;v++){let b=As[w[v]];b>ki&&(M+=b*_[v],E+=_[v]),S+=Cr[w[v]]*_[v]}r[u]=S/7,s[u]=m&&E>.01?Math.max(.005,M/E*v0-i[u]):0}}}pose(t,e,i){if(this.heard<0)return;let s=this.g,r=s.s,a=r.b.length,l=Ts(this.at1-this.at0,.05,1.2),o=Ts((t-this.at1)/l,0,1),c=r.h,h=r.b,f=r.m,u=r.f;s.n=Cs((this.t1+Math.min(1.5,t-this.at1)*In)*90);let m=e*In;if(i&&e>0){let w=r.x;if(this.news){this.news=!1;for(let M=0;M<a;M++){let E=this.h1[M];c[M]=E===0?this.run>0&&c[M]>.004?c[M]*.35:0:c[M]+(E-c[M])*(this.run>0?.55:1),u[M]+=(this.f1[M]-u[M])*.6}}this.run<=0&&(r.u.fill(0),r.v.fill(0)),this.run=.5;for(let M=0;M<a;M++)h[M]+=(this.b1[M]-h[M])*Math.min(1,e*5);w.setTide(s.tide),s.sea(s.t);for(let M=Math.min(6,Cs(e*Ui+(this.rest??0)));M-- >0;)w.water(fi);this.rest=e*Ui-Cs(e*Ui),w.froth(e)}else{this.run=0,this.news=!1;for(let w=0;w<a;w++)c[w]=this.h0[w]+(this.h1[w]-this.h0[w])*o,h[w]=this.b0[w]+(this.b1[w]-this.b0[w])*o,u[w]=this.f0[w]+(this.f1[w]-this.f0[w])*o;r.u.fill(0),r.v.fill(0)}let g=1-Math.exp(-e*6),x=1-Math.exp(-e*.05),d=r.b0;for(let w=0;w<a;w++)c[w]>.003?f[w]+=(1-f[w])*g:f[w]+=(.55-f[w])*(f[w]>.55?g*.05:0),h[w]-d[w]>.02&&(r.k[w]=.72);if(s.rain>0)for(let w=0;w<a;w++)f[w]+=(.9-f[w])*Math.min(1,e*.5)*(f[w]<.9);let p=Math.min(1,e*8),_=this.hand;_.x+=(this.tx-_.x)*p,_.z+=(this.tz-_.z)*p,_.k+=_.act?e:0,s.p[this.id].x=_.x,s.p[this.id].z=_.z;for(let w of s.crabs)w.x+=(w.x1-w.x)*p,w.z+=(w.z1-w.z)*p,w.t+=m;s.thief&&(s.thief.t+=m),s.dome>0&&(s.dome=Math.max(0,s.dome-m)),s.rain>0&&(s.rain=Math.max(0,s.rain-m));for(let w of s.items){w.t+=m,w.cd=Math.max(0,w.cd-m);let M=_n(w.x,w.z);if(w.k==="duck"){let E=h[M];for(let S of[3,-3,438,-438])c[M+S]>.02&&(E=Math.max(E,h[M+S]+c[M+S]-.05));w.y+=(E-w.y)*p}else w.k!=="fence"&&w.k!=="stone"&&w.k!=="tower"?w.y=h[M]:w.fresh!==!1&&w.y0===void 0&&(w.y0=1,w.y=w.k==="tower"?h[M]-.48:d[M]+Math.max(0,h[M]-d[M])*.9);if(w.k==="penguin")if(w.st===2&&!w.ice){let E=.62+.14*w.lv;w.ice=[];for(let S=-E;S<E;S+=.0625)for(let v=-E;v<E;v+=.0625){let b=_n(w.x+v,w.z+S);v*v+S*S<E*E&&v*v+S*S>.03&&c[b]>.015&&w.ice.push([b,h[b]+c[b]+.05+.02*w.lv,c[b]])}}else w.st!==2&&(w.ice=null);w.fresh=!1}}};var Ry=[.34,.34,.34,.34,.42,.55,.7,.85,1],Cy=8;function b0(n){let{me:t,names:e,humans:i,net:s,on:r}=n,a=e.length,l=!s||s.host,o=Ry[a],c=e.map((R,N)=>({id:N,name:R,bot:N>=i,alive:!0,left:!1,away:!1,place:0,hp:1,secs:0,sent:0,got:0,ghost:null,aim:-1,foes:0})),h=()=>performance.now()/1e3,f=null,u=0,m=performance.now(),g=0,x=-1,d=-1,p=0,_=!1,w=0,M=0,E=new Gc({sea:n.sea,seed:n.seed,id:t,level:n.level},R=>H(R)),S={seat:E,F:c,me:t,host:l,get over(){return _},get alive(){return c.filter(R=>R.alive).length},get lock(){return x},get aim(){return d},get fairy(){return w},stat:{snaps:0,bytes:0,late:0}},v=E.g.end+.6,b=R=>R>=0&&R!==t&&c[R]?.alive&&!c[R].away,P=()=>{if(b(x))return x;if(b(E.last)&&E.g.t-E.lastT<25)return E.last;let R=-1,N=-1;for(let G of c)if(b(G.id)){let nt=G.hp+(G.id===d?.04:0)+(G.id-t+a)%a*-.001;nt>N&&(N=nt,R=G.id)}return R};S.target=R=>(x=x===R?-1:b(R)?R:x,d=P(),x);let T=[],I=c.map(()=>[]),L=R=>{let N=h();return I[R]=I[R].filter(G=>N-G<10),I[R].length},D=R=>{let N=c.filter(nt=>nt.alive&&!nt.away&&nt.id!==R);if(!N.length)return-1;let G=Math.random();return G<.28&&c[T[R]]?.alive&&!c[T[R]].away&&L(T[R])<2?T[R]:G<.5?N.map(nt=>[nt.hp+.08*Math.random()-.15*L(nt.id),nt.id]).sort((nt,y)=>y[0]-nt[0])[0][1]:N.map(nt=>[Math.random()/(1+1.5*L(nt.id)),nt.id]).sort((nt,y)=>y[0]-nt[0])[0][1]};function H(R){_&&R.k!=="e"||R.k==="a"&&!(R.t>=0&&c[R.t].alive&&!c[R.t].away)&&(R.back||(R.t=R.f===t?P():D(R.f),R.t<0))||(l?q(R,-1):(s.word(n.id,R),R.k!=="o"&&Y(R)))}function q(R,N){if(R.k==="o"){if(!c[R.p]?.alive||_)return;R={...R,place:S.alive},N=-1}s&&s.word(n.id,R,N),Y(R)}function Y(R){if(R.k==="a"){let N=c[R.f],G=c[R.t];if(!N||!G||!ii[R.w])return;if(R.w!=="loot"&&R.w!=="gift"&&(N.sent++,G.got++,T[R.t]=R.f,I[R.t].push(h())),r("fly",R),R.t===t){if(E.dead)return;let nt=E.hit(R);nt>=0&&R.w!=="loot"&&R.w!=="gift"&&(r("warn",{m:R,s:nt/In}),H({k:"h",f:t,t:R.f,id:R.id,w:R.w,s:Math.round(nt/In*10)/10}))}else f&&G.bot&&(f.postMessage({k:"a",m:R}),Math.random()<.13&&setTimeout(()=>{!_&&G.alive&&H({k:"e",p:G.id,i:[1,2,3,4][Math.floor(Math.random()*4)]})},900+1500*Math.random()))}else if(R.k==="h")R.t===t&&r("eta",R);else if(R.k==="e")r("emoji",R);else if(R.k==="w"){let N=c[R.p];N&&N.id!==t&&N.away!==!!R.v&&(N.away=!!R.v,d=P(),N.alive&&r("away",N))}else if(R.k==="o"){let N=c[R.p];if(!N||!N.alive)return;N.alive=!1,N.place=R.place,N.secs=R.s,N.hp=0,N.left=!!R.left,R.p===t&&(w=0),d=P(),r("out",N),l&&S.alive<=1&&(M=h()+(a>2?.8:1.2))}else R.k==="end"&&(R.S?.forEach?.(([N,G],nt)=>{c[nt]&&(c[nt].sent=N,c[nt].got=G)}),ot(R.L))}function J(){c[t].alive&&(c[t].hp=E.g.hp);let N={k:"end",L:c.filter(G=>G.alive).sort((G,nt)=>nt.hp-G.hp).map((G,nt)=>[G.id,nt+1,Math.round(G.hp*100)]),S:c.map(G=>[G.sent,G.got])};s&&s.word(n.id,N),ot(N.L)}function ot(R){if(_)return;for(let[G,nt,y]of R){let k=c[G];k&&(k.place=nt,k.hp=y/100,k.secs=Math.round(E.g.t))}_=!0;let N=c.find(G=>G.place===1)??c[t];S.winner=N.id,E.dead||E.g.stop(N.id===t),f?.postMessage({k:"win",p:N.id}),r("end",N)}S.word=(R,N)=>{if(!(!R||typeof R!="object")){if(!l)return Y(R);(R.k==="a"?R.f!==N||!c[N].alive&&R.w!=="fairy"&&R.w!=="gift":R.k==="h"?R.f!==N:(R.p??-1)!==N)||R.k==="a"&&(!ii[R.w]||!(R.v<60))||R.k==="a"&&!c[R.t]?.alive||q(R,N)}},S.places=(R,N)=>{if(!R.length)return;let G=new Uint8Array(R.buffer,R.byteOffset,R.byteLength),nt=G[0];l&&nt!==N||(l&&s&&s.cast(n.id,y=>y===nt?null:R),z(G))};let z=R=>{let N=c[R[0]];!N||N.id===t||!N.ghost||(S.stat.snaps++,S.stat.bytes+=R.length,N.ghost.take(R,h())&&(N.alive&&!_&&(N.hp=N.ghost.g.hp),N.aim=N.ghost.aim))};if(S.left=R=>{l&&c[R]?.alive&&!_&&q({k:"o",p:R,s:Math.round(E.g.t),left:1},-1)},S.away=(R,N)=>{let G={k:"w",p:R,v:N?1:0};l?q(G,-1):Y(G)},S.lost=()=>{if(_)return;S.cut=!0;let R=c.filter(N=>N.alive).sort((N,G)=>G.hp-N.hp||(G.id===t)-(N.id===t));ot(R.map((N,G)=>[N.id,G+1,Math.round(N.hp*100)]))},S.emoji=R=>H({k:"e",p:t,i:R}),S.magic=(R,N)=>w<1||_||!b(N)?!1:(w=0,E.send(R,N),!0),S.steps=R=>{let N=E.g,G=Math.min(1.5,Math.max(0,(R-m)/1e3)),nt=n.time(R);if(m=R,E.dead&&!_&&(w=Math.min(1,w+G/Cy)),nt<0)return u=0,0;let y=nt*Ui-u;Math.abs(y)>45&&Math.abs(y)<260&&(u+=y*Math.min(1,G)),u+=G*Ui;let k=Math.floor(u-N.n);return k>90?(u=N.n+90,90):Math.max(0,k)},S.read=R=>{let N=E.read(R);for(let G of R)G.k==="over"&&G.won&&l&&!_&&(M=h());return N},S.pump=()=>{let R=h();if(!_&&c[t].alive&&(c[t].hp=E.g.hp),R>p){p=R+.4,d=P();for(let y of c)y.foes=0;for(let y of c)y.alive&&b(y.aim)&&c[y.aim].foes++}l&&!M&&!_&&n.time()*In>v&&(M=R),M&&R>=M&&!_&&J();let N=c.findIndex(y=>y.id!==t&&!y.ghost);if(N>=0&&R>(S.made??0)&&(S.made=R+.12,c[N].ghost=new qc(n.sea,n.seed,n.level,N)),!s||R<g||E.g.n===0||(g=Math.max(R,g+o),E.dead&&E.g.t>E.g.fell+9))return;let G=M0(E.g,{aim:d,combo:E.combo}),nt=new Float32Array(G.buffer);l?s.cast(n.id,()=>nt):s.places(n.id,nt)},S.stop=()=>{_=!0,f?.postMessage({k:"stop"}),f?.terminate(),f=null},l&&i<a){f=new Worker(new URL("./castle/bots.js?v=5",location.href)),f.onmessage=({data:N})=>{if(N.k==="s"){if(z(N.b),s){let G=new Float32Array(N.b.buffer);s.cast(n.id,()=>G)}}else N.k==="m"&&(N.m.k==="a"||N.m.k==="h"||N.m.k==="o")&&H(N.m)},f.onerror=N=>{console.warn("bots",N.message)};let R=n.skills??[.34,.44,.28,.48,.38,.42,.32];f.postMessage({k:"start",sea:new URL(`./castle/sea.wasm${is}`,location.href).href,seats:c.filter(N=>N.bot).map((N,G)=>({id:N.id,skill:Math.min(.9,R[G%7]+.07*(n.level-1))})),seed:n.seed,dice:Math.random()*1e9|0,level:n.level,gap:o,in:-n.time()})}return d=P(),S}var ls=n=>document.querySelector(n),Py=(n,t,e)=>n<t?t:n>e?e:n,nf=n=>n*n*(3-2*n),Zs=(n,t)=>{n.textContent!==t&&(n.textContent=t)},Gn=Math.random,sf=5,Iy=new Set(["surf","trio","gang","king","rain","ink","thief"]),Xc=["\u{1F44F}","\u{1F606}","\u{1F631}","\u{1F62D}","\u{1F624}","\u2764\uFE0F"],Ly='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.500"/><path d="M12 1.500v6M12 16.500v6M1.500 12h6M16.500 12h6"/></svg>',Js=(n,t,e)=>{let i=n.charCodeAt(n.length-1)-44032,s=i>=0&&i<11172?i%28:/[013678lmnr]$/i.test(n)?1:0;return n+(s&&!(t==="\uC73C\uB85C"&&s===8)?t:e)};function w0(n){let t=ls("#foes"),e=ls("#warn"),i=ls("#fly"),s=ls("#ink"),r=s.getContext("2d"),a={on:!1,get peek(){return p}},l=null,o=[],c=1,h=1,f=!0,u=136,m=90,g=160,x=240,d=160,p=null,_=0,w=0,M=[],E=0,S=2,v=0,b=[],P=0,T=0;a.open=z=>{l=z,a.on=!0,o=[],M=[],p=null,b=[],E=0,t.textContent=e.textContent=i.textContent="",r.clearRect(0,0,s.width,s.height),s.style.opacity=0;let R=z.F.length;for(let N=1;N<R;N++){let G=z.F[(z.me+N)%R],nt=document.createElement("button");nt.className="foe",nt.style.setProperty("--c",n.css[G.id]),nt.innerHTML=`<span class="tt"></span><em class="aim">${Ly}</em><span class="nm"></span><b></b><i><u></u></i><strong></strong><div class="bl">${n.icon(37).repeat(3)}</div>`,Zs(nt.children[2],G.name),nt.setAttribute("aria-label",`${G.name} \uB178\uB9AC\uAE30`),nt.onclick=()=>H(G),t.append(nt),o.push({f:G,e:nt,g:0,x:0,y:0,w:1,h:1,due:.2*N,last:0,hp:1,flash:0,shown:-1,face:0})}a.size()},a.close=()=>{a.on=!1,l=null,o=[],M=[],p=null,t.textContent=e.textContent=i.textContent="",s.style.opacity=0,E=0,ls("#duo").hidden=!0},a.size=()=>{({W:c,H:h}=n.page()),s.width=Math.ceil(c/S),s.height=Math.ceil(h/S),I()};function I(){let z=o.length;if(!z)return;f=c<h;let R=Math.max(0,ls("#back").getBoundingClientRect().top-12),N,G;if(f){let nt=R+(c<375?88:96),y=c-66-11,k=z>4?2:1,U=Math.ceil(z/k);N=Math.floor(Math.min([0,96,90,84,72][U],(y-8*(U-1))/U)),G=Math.round(N*(k>1?.52:.64)),o.forEach((O,V)=>{let $=Math.floor(V/U),lt=Math.min(U,z-$*U);O.X=c-11-N-(lt-1-V%U)*(N+8),O.Y=nt+$*(G+9),O.w0=N,O.h0=G}),g=nt+k*(G+9)+2,u=Math.min(136,y*.45)}else{let nt=c-212,y=nt-232,k=z>4?2:1,U=Math.ceil(z/k);N=Math.floor(Math.min(h<460?84:112,y/U-8)),G=Math.round(N*(k>1?.52:.64)),g=R+106,u=Math.min(h<460?130:190,y*.6),o.forEach((O,V)=>{let $=Math.floor(V/U),lt=Math.min(U,z-$*U);O.X=nt-(lt-V%U)*(N+8),O.Y=R+11+$*(G+9),O.w0=N,O.h0=G})}m=Math.round(u*.66),x=Math.max(64,Math.round(u*Math.min(devicePixelRatio,2)*.9/8)*8),d=Math.round(x*.66/8)*8,e.style.top=g+"px"}let L=z=>o.find(R=>R.f.id===z),D=z=>{let R=L(z);return R?[R.x+R.w/2,R.y+R.h/2]:n.castle()};function H(z){if(!l)return;if(n.sound.start(),l.seat.dead||l.over){(z.alive||l.over)&&(n.sound.tap(),n.watch(z.id));return}if(!z.alive)return;n.sound.tap(),n.buzz(10);let R=l.target(z.id);p={i:z.id,t:2.6,w:""},n.say(R===z.id?`\uC774\uC81C ${z.name}\uB9CC \uB178\uB824\uC694
\uB2E4\uC2DC \uB204\uB974\uBA74 \uC790\uB3D9\uC73C\uB85C \uACE8\uB77C\uC694`:"\uC0C1\uB300\uB97C \uC790\uB3D9\uC73C\uB85C \uACE8\uB77C\uC694",1.5),nn.set("cs-aim",1)}a.fly=z=>{if(document.hidden)return;let R=z.f===l.me,N=z.t===l.me,G=R||N,nt=R?[n.castle()[0],f?h*.31:h*.24]:D(z.f),y=N?[c-34,g+16]:D(z.t),k=document.createElement("div");k.className="fl",k.innerHTML=n.icon(ii[z.w].i);let U=G?42:24;k.style.width=U+"px",i.append(k);let O=y[0]-nt[0],V=y[1]-nt[1],$=-Math.min(110,40+Math.hypot(O,V)*.22),lt=[];for(let xt=0;xt<=8;xt++){let Lt=xt/8;lt.push({transform:`translate(${(nt[0]+O*Lt-U/2).toFixed(1)}px,${(nt[1]+V*Lt+$*4*Lt*(1-Lt)-U/2).toFixed(1)}px) rotate(${((R?1:-1)*40*(Lt-.5)).toFixed(0)}deg) scale(${(.6+.6*Math.sin(Lt*Math.PI)+(N?.3*Lt:0)).toFixed(2)})`,opacity:Lt<.1?.2:Lt>.95?.3:G?1:.6})}let st=k.animate(lt,{duration:G?760:900,easing:"cubic-bezier(.4,.05,.55,1)"});st.onfinish=()=>{k.remove();let xt=L(z.t);xt&&(xt.flash=1)},setTimeout(()=>k.remove(),1400)},a.warn=({m:z,s:R})=>{let N=z.w,G=document.createElement("div"),nt=N==="rain"?9/In:N==="ink"?sf:N==="thief"?7.5/In:N==="gang"||N==="king"?3.5/In:R;G.className="wc",G.style.setProperty("--c",n.css[z.f]),G.innerHTML=`${n.icon(ii[N].i)}<span><b></b><small></small></span><u></u>`,Zs(G.querySelector("b"),l.F[z.f].name),(N==="thief"||N==="ink")&&G.classList.add("no"),Zs(G.querySelector("small"),N==="thief"?"\uB3C4\uB451 \uAC08\uB9E4\uAE30!":z.back&&N!=="loot"?`\uB418\uB3CC\uC544\uC628 ${ii[N].n}`:ii[N].n+(z.n>1&&N!=="trio"?` ${z.n}\uAC1C`:""));let y=performance.now();for(y>w?w=y+2600:G.classList.add("sm"),e.prepend(G),M.unshift({e:G,t:nt,w:N,m:z,n:"",wide:1.5});M.length>3;)M.pop().e.remove();N==="ink"&&ot()},a.eta=z=>{if(!(z.w==="loot"||z.w==="gift")){if(z.w==="ink"){let R=L(z.f);R&&(R.ink=sf+.3)}Iy.has(z.w)&&(z.w==="gang"||z.w==="king"?b.push({i:z.f,t:z.s+1,d:2.6,w:z.w}):z.w==="rain"?b.push({i:z.f,t:.4,d:2,w:z.w}):z.w==="thief"?b.push({i:z.f,t:1.4,d:2.6,w:z.w}):z.w==="ink"?b.push({i:z.f,t:.3,d:1.5,w:z.w}):b.push({i:z.f,t:Math.max(0,z.s-.4),d:2.8,w:z.w}))}},a.emoji=z=>{let R=L(z.p),[N,G]=R?[R.x+R.w*.36,R.y+R.h*.42]:n.face(z.p);q(N,G,Xc[z.i]??Xc[0],!!R)};let q=a.face=(z,R,N,G)=>{let nt=document.createElement("div");nt.className="fc",nt.textContent=N,nt.style.left=z+"px",nt.style.top=R+"px",G||(nt.style.fontSize="34px"),i.append(nt),setTimeout(()=>nt.remove(),2100)};a.calm=()=>{E=Math.min(E,.7),b=[],p=null;for(let z of M)z.t=0},a.lost=z=>{let R=L(z.id);R&&(R.flash=1,p={i:z.id,t:3.4,w:"\uBB34\uB108\uC84C\uC5B4\uC694"}),b=b.filter(N=>N.i!==z.id)};let Y=(z,R,N)=>{r.beginPath(),r.arc(z,R,N,0,6.3),r.fill()},J=(z,R,N)=>{Y(z,R,N*.8);let G=9+(Gn()*3|0),nt=Gn()*6;for(let y=0;y<G;y++){let k=nt+y/G*6.283+.3*Gn(),U=N*(.2+.17*Gn()),O=N*(.7+.2*Gn());if(Y(z+Math.cos(k)*O,R+Math.sin(k)*O,U),y%2)continue;let V=N*(1.15+.55*Gn()),$=N*(.05+.04*Gn()),lt=Math.cos(k),st=Math.sin(k);r.beginPath(),r.moveTo(z+lt*O-st*U*.8,R+st*O+lt*U*.8),r.quadraticCurveTo(z+lt*N*1.05,R+st*N*1.05,z+lt*V-st*$*.6,R+st*V+lt*$*.6),r.lineTo(z+lt*V+st*$*.6,R+st*V-lt*$*.6),r.quadraticCurveTo(z+lt*N*1.05,R+st*N*1.05,z+lt*O+st*U*.8,R+st*O-lt*U*.8),r.fill(),Y(z+lt*V,R+st*V,$*1.7)}for(let y=0;y<8;y++){let k=Gn()*6.283,U=N*(1.2+.7*Gn());Y(z+Math.cos(k)*U,R+Math.sin(k)*U,N*(.03+.07*Gn()))}for(let y=0;y<3;y++){let k=z+(y-1+.5*(Gn()-.5))*N*.5,U=N*(.9+.8*Gn()),O=N*(.045+.03*Gn());r.beginPath(),r.moveTo(k-O*3.2,R+N*.55),r.quadraticCurveTo(k-O,R+N*.85,k-O,R+U),r.lineTo(k+O,R+U),r.quadraticCurveTo(k+O,R+N*.85,k+O*3.2,R+N*.55),r.fill(),Y(k,R+U,O*1.6)}};function ot(){E=sf+.4;let z=f?h-250:h-30,R=90;r.setTransform(1,0,0,1,0,0),r.globalCompositeOperation="source-over",r.clearRect(0,0,s.width,s.height),r.scale(1/S,1/S),r.fillStyle="#17102e";let N=[[.24,.34],[.74,.42],[.42,.72],[.8,.84]],G=Math.min(c,z-R);for(let[nt,y]of N){let k=c*(nt+(Gn()-.5)*.1),U=R+(z-R)*(y+(Gn()-.5)*.1),O=G*(.09+.026*Gn());J(k,U,O),r.save(),r.globalCompositeOperation="source-atop";let V=r.createRadialGradient(k-O*.3,U-O*.35,O*.05,k,U,O*1.1);V.addColorStop(0,"rgba(150,130,255,.55)"),V.addColorStop(.22,"rgba(80,62,170,.30)"),V.addColorStop(.7,"rgba(20,14,46,0)"),r.fillStyle=V,r.fillRect(k-O*1.5,U-O*1.5,O*3,O*3),r.fillStyle="rgba(255,255,255,.78)",r.beginPath(),r.ellipse(k-O*.36,U-O*.4,O*.17,O*.08,-.7,0,6.3),r.fill(),r.restore(),r.fillStyle="#17102e"}s.classList.remove("go"),s.offsetWidth,s.classList.add("go"),s.style.opacity=.86}return a.wipe=(z,R,N=z,G=R)=>{E<=0||(r.save(),r.globalCompositeOperation="destination-out",r.lineCap="round",r.lineWidth=58,r.beginPath(),r.moveTo(N,G),r.lineTo(z,R+.1),r.stroke(),r.restore())},Object.defineProperty(a,"inked",{get:()=>E>0}),a.frame=z=>{if(!a.on)return[];let R=l.seat,N=R.g,G=R.dead,nt=[];E>0&&(E-=z,E<1.6&&(s.style.opacity=Math.max(0,E/1.6*.86).toFixed(2)));for(let U=b.length;U--;){let O=b[U];O.t-=z,O.t<=0&&(b.splice(U,1),l.F[O.i].alive&&!G&&_<=0&&(p={i:O.i,t:O.d,w:`${ii[O.w].n} \uB3C4\uCC29!`,hp:l.F[O.i].hp}))}if(_-=z,p&&(p.t-=z)<=0){let U=l.F[p.i],O=Math.round(((p.hp??U.hp)-U.hp)*100),V=L(p.i);if(O>0&&V&&U.alive){let $=document.createElement("b");$.className="pop dmg",$.textContent=`\u2212${O}%`,$.style.left=V.x+V.w-40+"px",$.style.top=V.y+V.h/2+"px",i.append($),setTimeout(()=>$.remove(),1e3)}p=null,_=2.5}let y=o.reduce((U,O)=>O.g>(U?.g??.02)?O:U,null);for(let U of o){let O=U.f,V=p?.i===O.id&&!G?1:0;U.g+=(V-U.g)*Math.min(1,z*9),Math.abs(V-U.g)<.004&&(U.g=V);let $=nf(U.g),lt=U.w0+(u-U.w0)*$,st=U.h0+(m-U.h0)*$;U.w=lt,U.h=st,U.x=Py(U.X+(U.w0-lt)/2,f?63:226,(f?c-11:c-212)-lt),U.y=U.Y+(o[0].Y-U.Y)*$,U.flash=Math.max(0,U.flash-z*2.2);let xt=U.e.style;O.alive&&O.hp<(U.seen??1)-.012?(U.flash=Math.max(U.flash,.8),U.seen=O.hp):O.hp>(U.seen??1)&&(U.seen=O.hp),U.hp+=(O.hp-U.hp)*Math.min(1,z*5);let Dt=`${U.x.toFixed(1)},${U.y.toFixed(1)},${lt.toFixed(1)}`;Dt!==U.key&&(U.key=Dt,xt.transform=`translate(${U.x.toFixed(1)}px,${U.y.toFixed(1)}px)`,xt.width=lt.toFixed(1)+"px",xt.height=st.toFixed(1)+"px",xt.zIndex=U===y?3:1);let Gt=y&&U!==y&&U.x<y.x+y.w&&U.x+U.w>y.x&&U.y<y.y+y.h+6&&U.y+U.h>y.y?1-nf(y.g):1;Gt!==U.cov&&(U.cov=Gt,xt.opacity=Gt.toFixed(2));let Kt="foe"+(!O.alive||O.away?" out":"")+(O.alive&&!l.over&&!G&&l.aim===O.id?l.lock===O.id?" lock":" next":"")+(O.alive&&!G&&O.aim===l.me?" at":"")+(U.flash>.02?" hit":"")+($>.5?" big":"")+(lt<100?lt<82?" tiny mini":" tiny":"")+((U.ink=Math.max(0,(U.ink??0)-z))>0&&U.ink<7&&O.alive?" inky":"")+(G&&n.watched()===O.id?" see":"");Kt!==U.cn&&(U.e.className=U.cn=Kt);let Nt=Math.round(U.hp*100);Nt!==U.v&&(U.v=Nt,Zs(U.e.children[3],O.alive?U.w0<100?String(Nt):Nt+"%":""),U.e.children[4].firstChild.style.transform=`scaleX(${U.hp.toFixed(3)})`,U.e.children[4].className=Nt<40?"bad":Nt<65?"mid":""),Zs(U.e.children[0],$>.5&&p?.w?p.w:""),Zs(U.e.children[5],O.alive?O.away?"\uC790\uB9AC \uBE44\uC6C0":"":O.left?"\uB098\uAC14\uC5B4\uC694":`${O.place}\uB4F1`),nt.push({i:O.id,x:U.x,y:U.y,w:lt,h:st,r:10+4*$,a:O.ghost?.heard>=0&&U.shot?Gt:0,grey:O.alive&&!O.away||l.over&&O.place===1?0:.85})}nt.sort((U,O)=>U.w-O.w);for(let U=M.length;U--;){let O=M[U];if(O.t-=z,O.wide>0&&(O.wide-=z)<=0&&O.e.classList.add("sm"),O.w==="thief"&&!(N.thief&&N.thief.st<2)&&O.t<7.5/In-1&&(O.t=0),O.t<=-.3||G){O.e.remove(),M.splice(U,1);continue}let V=String(Math.max(0,Math.ceil(O.t)));V!==O.n&&(O.n=V,Zs(O.e.lastChild,V),O.e.classList.toggle("soon",O.t<3.2))}let k=ls("#duo");if(k.hidden=G||l.over,!k.hidden){Zs(ls("#cmb"),R.combo>0?`\uC5F0\uC18D \uBC29\uC5B4 ${R.combo}`:""),ls("#cmb").hidden=R.combo<1;let U=R.basket;U!==a.bk&&(a.bk=U,ls("#bsk").innerHTML=n.icon(23)+Array.from({length:Wc},(O,V)=>`<i class="${V<U?"on":""}"></i>`).join(""))}return T-=z,nt},a.shoot=(z,R,N)=>{if(!a.on)return;let G=null,nt=0;for(let V of o){let $=V.f,lt=$.ghost;if(!lt||lt.heard<0||l.seat.dead&&n.watched()===$.id||!$.alive&&z-(V.end??=z)>9&&V.shot)continue;let st=V.g>.3?N?.2:.1:(N?.36:.2)*Math.max(1,o.length),xt=(z-V.last)/st;xt>1&&xt>nt&&(nt=xt,G=V)}if(!G)return;let y=G.f.ghost,k=Math.min(.5,z-G.last),U=G.g>.3;G.last=z,y.pose(z,k,U);let O=1-.5*nf(G.g);n.S.mini(y.g,G.f.id,x,d,{day:n.day(),dt:k,hands:G.f.alive?[y.hand]:[],hide:n.hide},{p:[0,3.05+.5*(1-O),-6.2-1.2*(1-O)],t:[0,.44,.5-.4*(1-O)],fov:33+5*(1-O)}),G.shot=!0,v++},a.tell=(z,R=1.7)=>{let N=performance.now();if(N>=P)P=N+R*800,n.say(z,R,!0);else{let G=P-N;if(G>2600)return;P+=R*800,setTimeout(()=>a.on&&n.say(z,R,!0),G)}},a}function S0(n,t,e,i){let s=n.t;if(n.done||s<(t.next??=34+20*i()))return null;t.next=s+(5+9*i())*(1.6-e);let r=t.p,a=r.id,l=h=>r.shells>=Se[zi[h]].c?[{k:"i",p:a,i:zi[h],x:0,z:0,a:0}]:null;if(n.thief&&n.thief.st<2&&i()<.3+.5*e)return[{k:"h",p:a,i:1,x:0,z:0}];if(n.hp<.5&&i()<.55)return null;if(n.mirror<=0&&s-t.lastT<12&&i()<.18*e)return l("mirror");let o=i(),c=o<.3?"surf":o<.48?"trio":o<.66?"gang":o<.8?"rain":o<.9?"thief":"ink";return l(c)}function E0(n,t,e){let i=document.createElement("canvas"),s=512,r=64;i.width=s,i.height=r*8;let a=i.getContext("2d");a.textAlign="center",a.textBaseline="middle";let l=new Va(i),o=new We(1,1),c=new Tn;l.anisotropy=4,c.index=o.index,c.setAttribute("position",o.attributes.position),c.setAttribute("uv",o.attributes.uv);let h=new ln(new Float32Array(32),4),f=new ln(new Float32Array(32),4);for(let g=0;g<8;g++){let x=new xe(t[g]);f.setXYZW(g,x.r,x.g,x.b,2)}c.setAttribute("p",h),c.setAttribute("c",f),c.instanceCount=8;let u=g=>{a.clearRect(0,0,s,r*8),a.fillStyle="#fff",a.font='800 37px system-ui,"Noto Sans KR",Arial,sans-serif';for(let x=0;x<8;x++){let d=String(g[x]??"");a.fillText(d,s/2,x*r+33),f.setW(x,Math.min(7.6,Math.max(1.7,a.measureText(d).width/r+.7)))}f.needsUpdate=l.needsUpdate=!0};u(e);let m=new se(c,new ve({uniforms:{map:{value:l},k:{value:.03}},transparent:!0,depthWrite:!1,toneMapped:!1,blendSrcAlpha:Jn,blendDstAlpha:ni,blending:hn,vertexShader:"attribute vec4 p,c; uniform float k; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ w=c.w; q=(uv-.5)*vec2(w,1.); u=vec2(.5+q.x/8.,1.-(float(gl_InstanceID)+.5-q.y)/8.); col=c.rgb; float h=step(5.,p.w); a=p.w-h*10.; vec4 m=viewMatrix*vec4(p.xyz,1.); m.xy+=position.xy*vec2(w,1.)*max(.34,-m.z*k)*(1.+.25*h); gl_Position=a>.01?projectionMatrix*m:vec4(2.,2.,2.,1.); }",fragmentShader:"uniform sampler2D map; varying vec2 u,q; varying vec3 col; varying float a,w; void main(){ vec2 d=abs(q)-vec2(w*.5-.44,0.); float r=length(max(d,0.))-.36, f=smoothstep(.03,0.,r), b=smoothstep(.03,0.,abs(r+.02)-.022), t=texture2D(map,u).a; gl_FragColor=vec4(mix(col*.45,vec3(.9),max(b*.8,t)),f*a*.90); }"}));return m.frustumCulled=!1,m.renderOrder=30,n.add(m),{mesh:m,names:u,set(g,x,d,p,_,w){h.setXYZW(g,x,d,p,_>.01&&w?_+10:_)},end(g){h.needsUpdate=!0,m.material.uniforms.k.value=g}}}function T0(){let n=null,t,e={},i=!0,s=0,r=0,a=0,l=(x,d)=>{let p=n.createBuffer(1,n.sampleRate*x,n.sampleRate);return d(p.getChannelData(0)),p},o=(x,d,p,_,w=0)=>{let M=n.createBufferSource();M.buffer=x,M.loop=!0;let E=n.createBiquadFilter();E.type=d,E.frequency.value=p,E.Q.value=_;let S=n.createGain(),v=n.createStereoPanner?.();return S.gain.value=0,M.connect(E).connect(S),v?(v.pan.value=w,S.connect(v).connect(t)):S.connect(t),M.start(0,Math.random()*2),{l:E,g:S,p:v}},c=(x,d,p=.08)=>x.setTargetAtTime(d,n.currentTime,p),h=Math.random;function f(){if(n){n.state!=="running"&&n.resume();return}let x=window.AudioContext||window.webkitAudioContext;if(!x)return;try{n=new x}catch{return}t=n.createGain(),t.gain.value=i?.8:0;let d=n.createDynamicsCompressor();d.threshold.value=-15,d.ratio.value=4;let p=n.createBiquadFilter();p.type="highpass",p.frequency.value=45,t.connect(p).connect(d).connect(n.destination),e.white=l(3,_=>{for(let w=0;w<_.length;w++)_[w]=h()*2-1}),e.pink=l(5,_=>{let w=0,M=0,E=0,S=0;for(let b=0;b<_.length;b++){let P=h()*2-1;w=.997*w+P*.03,M=.963*M+P*.093,E=.57*E+P*.3,_[b]=w+M+E+P*.12,S+=_[b]*_[b]}S=.28/Math.sqrt(S/_.length);let v=5e3;for(let b=0;b<_.length;b++)_[b]*=S;for(let b=0;b<v;b++)_[b]=_[b]*b/v+_[_.length-v+b]*(1-b/v)}),e.brown=l(4,_=>{let w=0;for(let S=0;S<_.length;S++)w=(w+(h()*2-1)*.06)*.996,_[S]=w;let M=0;for(let S of _)M+=S*S;M=.25/Math.sqrt(M/_.length);for(let S=0;S<_.length;S++)_[S]*=M;let E=4e3;for(let S=0;S<E;S++)_[S]=_[S]*S/E+_[_.length-E+S]*(1-S/E)}),e.far=o(e.pink,"lowpass",520,.3),e.wash=o(e.pink,"bandpass",900,.4,.2),e.hiss=o(e.white,"bandpass",4200,.5,-.2),e.deep=o(e.brown,"lowpass",140,.6),e.dig=o(e.white,"bandpass",1500,.8),e.rain=o(e.white,"bandpass",3e3,.35),e.drum=o(e.pink,"lowpass",900,.4)}let u=(x,{t:d=0,len:p=.4,f0:_=800,f1:w=300,q:M=1,g:E=.5,pan:S=0,type:v="bandpass",att:b=.02})=>{if(!n)return;let P=n.currentTime+d,T=n.createBufferSource(),I=n.createBiquadFilter(),L=n.createGain(),D=n.createStereoPanner?.();T.buffer=x,I.type=v,I.Q.value=M,I.frequency.setValueAtTime(_,P),I.frequency.exponentialRampToValueAtTime(w,P+p),L.gain.setValueAtTime(1e-4,P),L.gain.exponentialRampToValueAtTime(Math.max(2e-4,E),P+b),L.gain.exponentialRampToValueAtTime(1e-4,P+p),T.connect(I).connect(L),D?(D.pan.value=S,L.connect(D).connect(t)):L.connect(t),T.start(P,h()*1.4,p+.05)},m=(x,{t:d=0,len:p=.3,g:_=.2,f1:w=x,type:M="sine",att:E=.005})=>{if(!n)return;x=Math.min(x,17e3),w=Math.min(w,17e3);let S=n.currentTime+d,v=n.createOscillator(),b=n.createGain();v.type=M,v.frequency.setValueAtTime(x,S),v.frequency.exponentialRampToValueAtTime(w,S+p),b.gain.setValueAtTime(1e-4,S),b.gain.exponentialRampToValueAtTime(Math.max(2e-4,_),S+E),b.gain.exponentialRampToValueAtTime(1e-4,S+p),v.connect(b).connect(t),v.start(S),v.stop(S+p+.05)},g=(x,d=0,p=.2,_=.5)=>{m(x,{t:d,len:_,g:p,type:"sine",att:.003}),m(x*3.93,{t:d,len:_*.28,g:p*.28,att:.002}),m(x*9.2,{t:d,len:_*.1,g:p*.08,att:.001})};return{start:f,get on(){return i},toggle(){return i=!i,n&&c(t.gain,i?.8:0,.05),i},quiet(){if(n)for(let x of["far","wash","hiss","deep","dig","rain","drum"])c(e[x].g.gain,0,.4)},sea(x,d,p,_){if(!n)return;let w=.8+.2*Math.sin(n.currentTime*.53)+.12*Math.sin(n.currentTime*1.3);c(e.far.g.gain,.3*w+.46*x,.15),c(e.far.l.frequency,900+900*x,.15),c(e.wash.g.gain,.12*w+.95*x+.62*d,.12),c(e.wash.l.frequency,780+900*d+300*x,.12),c(e.hiss.g.gain,.022+.2*d+.2*p+.05*x,.15),c(e.hiss.l.frequency,3400+2600*p,.2),c(e.deep.g.gain,.06+.8*x,.1),e.wash.p&&c(e.wash.p.pan,_*.6,.2)},rain(x){!n||x<=0&&!e.wet||(e.wet=x>0,c(e.rain.g.gain,.15*x,.3),c(e.drum.g.gain,.42*x,.3))},work(x,d,p){if(n){if(a+=p,!d){c(e.dig.g.gain,0,.05);return}if(x>1)c(e.dig.g.gain,0,.03),a>.33&&(a=0,u(e.brown,{len:.12,f0:420,f1:120,q:.8,g:1.5,type:"lowpass",att:.003}),u(e.white,{len:.07,f0:1500,f1:700,q:.8,g:.75,att:.002}));else{let _=x?.62:.7,w=Math.max(0,Math.sin(n.currentTime%_/_*Math.PI));c(e.dig.g.gain,(x?.62:.42)*w*w*(.8+.4*h()),.02),c(e.dig.l.frequency,(x?1150:2300)+900*w,.03)}}},shell(x){let d=performance.now();s=d-r<1200?Math.min(7,s+1):0,r=d;let p=[659,740,831,988,1109,1319,1480,1661][s];g(p,0,.26,.6),g(p*1.5,.07,.2,.7),x>1&&g(p*2,.14,.16,.8)},block(x=0,d=0,p=1){let _=[392,440,494,587,659,784,880,988],w=_[Math.min(7,x%14<8?x%14:14-x%14)];u(e.brown,{len:.12,f0:380,f1:110,q:.8,g:1.5*p,type:"lowpass",att:.003,pan:d}),u(e.white,{len:.05,f0:1900,f1:900,q:.9,g:.4*p,att:.002,pan:d}),g(w,.01,.17*p,.3)},crumble(x){for(let d=0;d<5;d++)u(e.white,{t:d*.05*h(),len:.09,f0:900+900*h(),f1:350,q:1,g:.22,pan:x,att:.004})},stud(x){for(let d=0;d<3;d++){let p=d*.045+.02*h();g(1050+900*h(),p,.11,.06),u(e.white,{t:p,len:.03,f0:3200,f1:1500,q:1.6,g:.36,att:.001,pan:x})}u(e.brown,{t:.05,len:.08,f0:420,f1:150,q:.8,g:.9,type:"lowpass",att:.003,pan:x})},sun(){[523,659,784,988,1175,1568].forEach((x,d)=>{m(x,{t:d*.1,len:1.3-d*.12,g:.09,att:.1}),g(x*2,.05+d*.1,.07,.9)}),u(e.white,{len:1.5,f0:1800,f1:5200,q:.7,g:.16,att:.7})},hit(x){u(e.brown,{len:.09,f0:700,f1:180,q:.9,g:2.4,type:"lowpass",att:.002,pan:x}),u(e.white,{len:.035,f0:3200,f1:1600,q:2,g:.5,att:.001,pan:x}),g(523,0,.13,.12)},gem(x){[659,831,988,1319,1661].slice(0,x>5?5:4).forEach((d,p)=>{g(d,p*.075,.24,.9),m(d*2,{t:p*.075,len:.6,g:.05})})},place(x){let d=(p=1.4)=>u(e.brown,{len:.16,f0:300,f1:90,q:.7,g:p,type:"lowpass",att:.004});if(x==="stone"||x==="tetra")u(e.white,{len:.28,f0:500,f1:1400,q:.8,g:.14,att:.2}),u(e.brown,{t:.29,len:.42,f0:220,f1:50,q:.7,g:3,type:"lowpass",att:.003}),u(e.white,{t:.29,len:.16,f0:900,f1:300,q:.7,g:.45,att:.003});else if(x==="fence")[196,185,208,174,196].forEach((p,_)=>{g(p,.1+_*.15,.42,.22),u(e.white,{t:.1+_*.15,len:.05,f0:1500,f1:600,q:1,g:.3,att:.002})});else if(x==="tower"){u(e.white,{len:.3,f0:700,f1:1900,q:.8,g:.24,att:.1});for(let p of[.34,.5,.66])u(e.brown,{t:p,len:.14,f0:420,f1:110,q:.7,g:2.2,type:"lowpass",att:.003});u(e.white,{t:.78,len:.5,f0:1300,f1:2800,q:.7,g:.2,att:.16}),g(784,1,.18,.5)}else if(x==="coral")[523,622,784,932].forEach((p,_)=>m(p,{t:_*.06,len:.16,g:.16,f1:p*1.35,att:.01}));else if(x==="sponge")u(e.pink,{len:.3,f0:380,f1:900,q:1.6,g:2.3,att:.06}),u(e.pink,{t:.22,len:.2,f0:800,f1:340,q:1.6,g:1.9,att:.03});else if(x==="duck")m(720,{len:.12,g:.2,f1:1150,type:"triangle"}),m(1150,{t:.13,len:.16,g:.16,f1:640,type:"triangle"}),d();else if(x==="penguin"){for(let[p,_]of[[0,520],[.16,590]])m(_,{t:p,len:.13,g:.1,f1:_*.82,type:"sawtooth",att:.012}),m(_*1.5,{t:p,len:.11,g:.05,f1:_*1.2,type:"square",att:.012});d()}else if(x==="whale")m(210,{len:1.1,g:.3,f1:330,att:.18}),m(422,{t:.05,len:.9,g:.07,f1:655,att:.2}),m(330,{t:1,len:.9,g:.24,f1:180,att:.12}),u(e.white,{len:.5,f0:900,f1:400,q:.6,g:.4,att:.02});else if(x==="turtle")g(294,0,.3,.3),g(262,.14,.3,.35),d();else if(x==="squid")[300,380,330].forEach((p,_)=>m(p,{t:_*.09,len:.12,g:.2,f1:p*1.6,att:.02}));else if(x==="pit"){for(let p=0;p<6;p++)u(e.white,{t:p*.05,len:.07,f0:2200+900*h(),f1:900,q:1.2,g:.28,att:.004});d(1.8)}else if(x==="net")u(e.pink,{len:.34,f0:900,f1:300,q:.9,g:1.5,att:.1}),u(e.brown,{t:.3,len:.2,f0:380,f1:120,q:.7,g:2,type:"lowpass",att:.006});else if(x==="reed"){for(let p=0;p<7;p++)u(e.white,{t:p*.05,len:.09,f0:3200+1500*h(),f1:1800,q:1.4,g:.26,att:.012});g(659,.08,.16,.4),d(1)}else x==="lamp"?(g(1047,.05,.16,.9),g(1568,.16,.13,1.1),d(1)):(g(622,0,.24,.3),g(932,.08,.2,.6),d(1))},grow(x){(x>2?[523,659,784,1047,1319]:[523,659,784,1047]).forEach((p,_)=>{g(p,_*.07,.24,.7),m(p,{t:_*.07,len:.35,g:.06,type:"triangle"})}),u(e.white,{len:.5,f0:700,f1:3e3,q:1,g:.16,att:.2})},heal(){[523,659,784,1047].forEach((x,d)=>g(x,d*.07,.24,.8)),u(e.white,{len:.7,f0:900,f1:3e3,q:.9,g:.22,att:.2})},dome(){[440,554,659,880,1109].forEach((x,d)=>m(x,{t:d*.05,len:1.5-d*.1,g:.1,f1:x*1.02,att:.12})),m(180,{len:.7,g:.24,f1:520,att:.05})},burst(){u(e.white,{len:.1,f0:3400,f1:1600,q:.8,g:.6,att:.001}),m(1300,{len:.12,g:.12,f1:420});for(let x=0;x<6;x++)g(1200+900*h(),.06+.4*h(),.06,.3)},ebb(){u(e.pink,{len:3.2,f0:1500,f1:260,q:.6,g:1,att:.5}),[880,784,659,587,494].forEach((x,d)=>m(x,{t:.1+d*.16,len:.9,g:.08,att:.03}))},trap(x){for(let d=0;d<5;d++)u(e.white,{t:d*.03,len:.06,f0:2400,f1:900,q:1.2,g:.32,att:.003,pan:x});m(520,{len:.3,g:.16,f1:130,type:"triangle"}),u(e.brown,{t:.26,len:.16,f0:260,f1:80,q:.7,g:1.9,type:"lowpass",att:.003,pan:x})},squirt(x){u(e.white,{len:.24,f0:1500,f1:3800,q:1.4,g:.95,att:.02,pan:x}),u(e.white,{t:.26,len:.14,f0:2600,f1:900,q:.8,g:.75,att:.004,pan:x}),m(420,{len:.1,g:.1,f1:900})},grab(x){m(240,{len:.16,g:.24,f1:560,att:.02}),u(e.pink,{len:.16,f0:500,f1:1100,q:2,g:.7,att:.02,pan:x})},throw_(x){u(e.white,{len:.34,f0:600,f1:2400,q:1.2,g:.66,att:.12,pan:x}),m(560,{len:.3,g:.14,f1:1200,type:"triangle"}),u(e.white,{t:.55,len:.3,f0:1500,f1:500,q:.6,g:.4,att:.01,pan:x})},pearl(){g(1319,0,.13,.7),g(1976,.07,.1,.8)},breath(x){u(e.white,{len:.55,f0:2600,f1:5200,q:.8,g:.66,att:.2,pan:x})},ice(x){for(let d=0;d<9;d++)g(1568+1400*h(),d*.035,.09,.5);u(e.white,{len:.22,f0:5200,f1:2600,q:1.5,g:.34,att:.003,pan:x})},crack(x){for(let d=0;d<7;d++)u(e.white,{t:.25*h(),len:.04,f0:3600+1500*h(),f1:2e3,q:2.5,g:.42,att:.001,pan:x});g(1245,.05,.1,.3),u(e.white,{t:.2,len:.35,f0:1500,f1:600,q:.6,g:.35,att:.02,pan:x})},gulp(x){m(130,{len:.9,g:.38,f1:320,att:.1}),u(e.pink,{len:1.6,f0:300,f1:900,q:.9,g:1.1,att:.4,pan:x})},spout(x){u(e.white,{len:1.9,f0:1400,f1:3e3,q:.6,g:.62,att:.08,pan:x}),m(260,{len:.8,g:.2,f1:420,att:.08})},bang(x,d=1){u(e.brown,{t:.05,len:.9,f0:260,f1:45,q:.6,g:2.4*d,type:"lowpass",att:.004,pan:x});for(let p=0;p<14;p++)u(e.white,{t:.3+.9*h(),len:.03,f0:3e3+2500*h(),f1:2e3,q:2,g:.16,att:.001,pan:x})},send(x){if(x==="rain"){u(e.white,{len:.7,f0:1200,f1:4200,q:.8,g:.34,att:.25}),[784,659,523].forEach((d,p)=>g(d,p*.07,.16,.4));return}if(x==="ink"){u(e.pink,{len:.22,f0:300,f1:900,q:1.4,g:2.1,att:.03}),m(300,{len:.22,g:.26,f1:760,type:"triangle"}),[523,440].forEach((d,p)=>g(d,.1+p*.07,.16,.4));return}u(e.white,{len:.55,f0:500,f1:2600,q:.8,g:.66,att:.22}),u(e.brown,{len:.5,f0:120,f1:320,q:.6,g:1.5,type:"lowpass",att:.2}),[392,523,784].forEach((d,p)=>g(d,.06+p*.07,.2,.5))},warn(x){if([[659,494],[587,440],[523,392],[698,523]][x].forEach((d,p)=>{m(d,{t:p*.15,len:.24,g:.3,type:"triangle",att:.01}),m(d,{t:.34+p*.15,len:.24,g:.26,type:"triangle",att:.01})}),x===1)for(let d=0;d<26;d++)u(e.white,{t:.3+2.4*h(),len:.05,f0:2600+2200*h(),f1:1500,q:1.4,g:.2,att:.002,pan:h()*1.6-.8});x===2&&(u(e.pink,{t:.1,len:.28,f0:900,f1:180,q:.9,g:2.6,att:.004}),m(420,{t:.1,len:.25,g:.2,f1:120})),x===0&&u(e.brown,{len:1.6,f0:60,f1:170,q:.6,g:1.7,type:"lowpass",att:.9})},shield(){[784,988,1319,1568].forEach((x,d)=>{m(x,{t:d*.06,len:1,g:.08,att:.02}),g(x,d*.06,.12,.8)})},mirror(){u(e.white,{len:.14,f0:5200,f1:3e3,q:1.2,g:.6,att:.001}),[1568,2093,2637].forEach((x,d)=>m(x,{t:d*.03,len:1.2,g:.09,att:.003})),u(e.white,{t:.1,len:.6,f0:700,f1:3200,q:.8,g:.6,att:.2})},took(){g(523,0,.26,.16),g(415,.05,.26,.2)},pop(){m(620,{len:.13,g:.24,f1:1100,att:.004})},team(){[659,831,988].forEach((x,d)=>g(x,d*.05,.18,.5))},kept(){[784,988,1175].forEach((x,d)=>g(x,d*.08,.26,.7))},no(){g(233,0,.3,.2),g(208,.09,.3,.2)},tap(){g(880,0,.12,.12)},crab(x=0){for(let d=0;d<7;d++)u(e.white,{t:d*.055+.02*h(),len:.03,f0:2600+800*h(),f1:1700,q:3,g:.5,pan:x,att:.002})},shoo(x){if(x){u(e.brown,{len:.7,f0:300,f1:50,q:.6,g:3,type:"lowpass",att:.004}),[523,784,1047,1319].forEach((d,p)=>g(d,.12+p*.08,.26,.9));return}for(let d=0;d<9;d++)u(e.white,{t:d*.032,len:.025,f0:3e3,f1:1800,q:3,g:.42,att:.002});g(784,.05,.22),g(1175,.13,.22)},wave(x){x?([147,147,196].forEach((d,p)=>{m(d,{t:p*.34,len:.9,g:.34,type:"triangle",att:.03}),m(d*2.01,{t:p*.34,len:.6,g:.1,type:"sawtooth",att:.03})}),u(e.brown,{len:2.4,f0:60,f1:190,q:.6,g:2.4,type:"lowpass",att:1.2})):(g(392,0,.26,.9),g(523,.16,.26,1))},splash(x,d){u(e.white,{len:.35+.4*x,f0:1800,f1:600,q:.5,g:.85*x,pan:d,att:.02}),u(e.brown,{len:.4,f0:240,f1:60,q:.6,g:1.7*x,type:"lowpass",att:.01,pan:d})},fall(x){u(e.brown,{len:1.5,f0:260,f1:38,q:.5,g:3.2*x,type:"lowpass",att:.02});for(let d=0;d<22;d++)u(e.white,{t:.02+1.1*h()*h(),len:.05+.1*h(),f0:600+1900*h(),f1:300,q:1.2,g:.42*x,pan:h()*1.4-.7,att:.004})},snap(){for(let x of[0,.05,.13])u(e.white,{t:x,len:.06,f0:2200,f1:700,q:1.6,g:.9,att:.001}),g(150+60*h(),x,.4,.14)},gull(x=1,d=0){if(!n)return;let p=n.currentTime,_=2+(h()*3|0),w=1150+250*h();for(let M=0;M<_;M++){let E=p+M*(.3+.05*h()),S=n.createOscillator(),v=n.createOscillator(),b=n.createGain(),P=n.createBiquadFilter(),T=n.createGain(),I=n.createStereoPanner?.(),L=.2+.07*h(),D=w*(1-.03*M);S.type="sawtooth",S.frequency.setValueAtTime(D*.78,E),S.frequency.exponentialRampToValueAtTime(D*1.12,E+.05),S.frequency.exponentialRampToValueAtTime(D*.7,E+L),v.frequency.value=62,b.gain.value=60,v.connect(b).connect(S.frequency),P.type="bandpass",P.frequency.value=D*2.1,P.Q.value=1.7,T.gain.setValueAtTime(1e-4,E),T.gain.exponentialRampToValueAtTime(.36*x,E+.03),T.gain.exponentialRampToValueAtTime(1e-4,E+L+.03),S.connect(P).connect(T),I?(I.pan.value=d,T.connect(I).connect(t)):T.connect(t),S.start(E),v.start(E),S.stop(E+L+.08),v.stop(E+L+.08)}},beep(x){g(x?1047:523,0,.34,x?.9:.25)},tick(){g(988,0,.18,.1)},win(){[392,523,659,784,659,784,1047].forEach((x,d)=>{g(x,d*.13,.34,1.1),m(x/2,{t:d*.13,len:.5,g:.07,type:"triangle"})}),[523,659,784].forEach(x=>m(x,{t:.95,len:2.4,g:.07,type:"triangle",att:.1}))},lose(){[392,370,330,247].forEach((x,d)=>g(x,d*.26,.34,1)),m(98,{t:.8,len:1.8,g:.2,type:"triangle",att:.1})}}}var A0="cs-box",R0={E:"\uC624\uB958",G:"\uD654\uBA74 \uAEBC\uC9D0",L:"\uBA48\uCDA4",N:"\uC5F0\uACB0 \uB04A\uAE40"};function C0(n){let t=[],e=0,i=()=>nn.set(A0,JSON.stringify(t));return{note(s,r=""){if(++e>200)return;let a=Math.round(n());t.length&&t.at(-1)[0]===s&&t.at(-1)[1]===String(r)||(t.push([s,String(r).slice(0,90),a]),t.length>14&&t.splice(1,1),i())},fresh(){t=[],e=0,i()},last(){let s;try{s=JSON.parse(nn.get(A0)??"[]")}catch{s=[]}if(!Array.isArray(s))return"";let r=s.filter(a=>R0[a[0]]);return r.length?`\uC9C0\uB09C \uD310 ${[...new Set(r.map(a=>R0[a[0]]))].join(", ")} \uAE30\uB85D: ${s.slice(-4).map(a=>`${a[0]}${a[1]?" "+a[1]:""} @${a[2]}`).join(" / ")}`:""}}}var ut=n=>document.querySelector(n),Ai=/[?&]test/.test(location.search),Dy=Ai||location.hostname==="localhost",fs=(n=0,t=0,e=0)=>new j(n,t,e),Ot=Math.random,Sn=await u0(ut("#c"),"./castle/",Ai),{cam:Qe,renderer:eh,lens:nh,maps:hs,spray:pe,ground:Fy,glow:Ne,lines:$c}=Sn,mt=T0(),Lo=Math.min(devicePixelRatio,2),dn=1,Fn=1,mi=Lo,Ma=4;function Sa(n){n&&nh.rt.setSize(4,4),dn=innerWidth,Fn=innerHeight,eh.setPixelRatio(mi),eh.setSize(dn,Fn,!1),Sn.size(Math.round(dn*mi),Math.round(Fn*mi)),Qe.aspect=dn/Fn,Qe.updateProjectionMatrix(),gt.first=!0}var fh=["\uB098",...Yu],Bi=fh,ct=null,ae="lobby",Ro=0,ff=0,qn=1,Is=Math.max(1,+(nn.get("cs-best")??1)||1),ih=E0(Sn.scene,br,Bi),tr=n=>n===ct.me,Rn=()=>ct.p[ct.me],_e=(n,t)=>{n.textContent!==t&&(n.textContent=t)},Ie=n=>{Ai||navigator.vibrate?.(n)},us=ut("#c"),sn=new Map,Z={tab:0,tool:0,item:-1,id:null,x:Zt,z:0,L:null,ghost:!1,sent:null,seen:!1},rf=new Ya,P0=new Wt,Z0=fs(),af=fs(),Si=null,Ls=1,At=null,Xe=-1,dh=()=>{let n=Xe>=0?At?.F[Xe]?.ghost:null;return n&&n.heard>=0?n:null},er=()=>dh()?.g??ct;function Ny(n,t,e=Z0){P0.set(n/dn*2-1,1-t/Fn*2),rf.setFromCamera(P0,Qe);let i=rf.ray.origin,s=rf.ray.direction,r=ct.s;if(s.y>-.03)return null;let a=.2;for(let l=0;l<7;l++){let o=(a-i.y)/s.y,c=i.x+s.x*o,h=i.z+s.z*o,f=ct.at(c,h);a+=(Math.max(r.b[f],0)-a)*.7,e.set(c,a,h)}return e}var Uy=58,sh=(n,t)=>Ny(n.clientX,n.clientY-(t&&n.pointerType==="touch"?Uy:0)),js=(n,t,e)=>(af.set(n,t,e).project(Qe),[(af.x*.5+.5)*dn,(.5-af.y*.5)*Fn]),I0=(n,t,e,i,s=.08)=>{let r=i*i,a=null;for(let l of n){let[o,c]=js(l.x,ct.s.b[ct.at(l.x,l.z)]+s,l.z),h=l.k===2?.35:1,f=((o-t)**2+(c-e)**2)*h;f<r&&(r=f,a=l)}return a},Ei=n=>{if(!At)return ue.order(n);if(!ct.done)for(let t of[].concat(n))ct.act(t)},Ti=n=>Math.round(n*100),rh=n=>{Z.x=He(n.x,-4.5+.25,-4.5+8.75),Z.z=He(n.z,Z.item>=0&&Se[Z.item].sea?-4.55:-4.2,3.7)},Ea=()=>Z.item>=0?Se[Z.item]:null,ph=()=>Z.item>=0&&Se[Z.item].up?ct.over(Z.item,Z.x,Z.z):null,Po=()=>{let n=ph();return n?uo(n):Ea()?.c??0},ah=()=>{let n=Ea();return!!n&&!n.free&&Rn().shells>=Po()&&(!!ph()||ct.free(Z.item,Z.x,Z.z))},J0=()=>{let n=Math.atan2(Z.z-Ft,Z.x-Zt)+Math.PI/2;return(Math.round(n/(Math.PI/8))%16+16)%16},Lr=new Map,Eo=n=>{n.lies=!0,Lr.set(n.id,n),sn.delete(n.id),Z.id===n.id&&(Z.L=null,Z.ghost=Z.wait=!1,Z.id=null)},K0=()=>{Q0(!1);let[n,t]=[...sn.values()];Si={d:Math.hypot(n.x-t.x,n.y-t.y),x:(n.x+t.x)/2,y:(n.y+t.y)/2,far:Ls,vx:gt.x,vz:gt.z}};us.addEventListener("pointerdown",n=>{if(mt.start(),ae!=="play"||gt.end||Xe>=0)return;ut("#faces").hidden=!0;let t=performance.now(),e={id:n.pointerId,type:n.pointerType,x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t,far:0};try{us.setPointerCapture(n.pointerId)}catch{}if(n.isPrimary)for(let l of[...sn.values(),...Lr.values()])l.type===e.type&&(Eo(l),Lr.delete(l.id));if(e.type==="pen")for(let l of[...sn.values()])Eo(l);else if([...sn.values()].some(l=>l.type==="pen")){Eo(e);return}if(Z.id!==null&&sn.has(Z.id)&&Math.min(n.clientX,dn-n.clientX)<18&&(Z.way>.25||Z.ghost)){Eo(e);return}for(let l of[...sn.values()])t-l.t>450&&l.far<12&&Eo(l);if(sn.size||(Si=null),sn.set(n.pointerId,e),Pe.wipe(n.clientX,n.clientY),sn.size===2){K0();return}if(sn.size>2||Z.id!==null)return;Z.id=n.pointerId,Z.x0=n.clientX,Z.y0=n.clientY,Z.wait=!1;let i=n.pointerType==="touch"?40:28,s=ct.thief;if(s&&s.st<2){let[l,o]=js(...s.at??[s.x,Oi(s.x,s.z)+.92,s.z]);if(Math.hypot(l-n.clientX,o+8-n.clientY)<i+26){Ei({k:"h",p:ct.me,i:1,x:0,z:0}),Z.wait=!0,Ie([10,30,20]);return}}let r=I0(ct.crabs.filter(l=>l.st<4),n.clientX,n.clientY,i),a=r?null:I0(ct.shells,n.clientX,n.clientY,i*.8,.03);if(r||a){let l=r??a;Ei({k:"h",p:ct.me,x:Ti(l.x),z:Ti(l.z)}),Z.wait=!0,Ie(8);return}df(n)});function df(n){if(Z.item>=0){if(Ea().free)return;let e=sh(n,!0);if(!e)return;rh(e),Z.ghost=!0;return}let t=sh(n);t&&(rh(t),Z.L=[[Z.x,Z.z]],Z.way=0,Ie(6))}us.addEventListener("pointermove",n=>{let t=Lr.get(n.pointerId);if(t){if(Math.hypot(n.clientX-t.x0,n.clientY-t.y0)<(Math.min(t.x0,dn-t.x0)<44?90:20)||[...sn.values()].some(s=>s.type==="pen"))return;Lr.delete(t.id),t.far=99,t.x=n.clientX,t.y=n.clientY,sn.set(t.id,t),sn.size===2?K0():sn.size===1&&Z.id===null&&(Z.id=t.id,Z.wait=!1,df({clientX:t.x0,clientY:t.y0,pointerType:n.pointerType}));return}let e=sn.get(n.pointerId);if(!e){if(n.pointerType==="mouse"&&ae==="play"&&!gt.end){Z.mouse=!0;let s=sh(n);s&&rh(s)}return}if(Pe.wipe(n.clientX,n.clientY,e.x,e.y),e.x=n.clientX,e.y=n.clientY,e.far=Math.max(e.far,Math.hypot(e.x-e.x0,e.y-e.y0)),Si&&sn.size>=2){let[s,r]=[...sn.values()],a=Math.hypot(s.x-r.x,s.y-r.y),l=2*Math.tan(gt.fov*Math.PI/360)*gt.d/Fn,o=gt.mode===2?1:-1;Ls=He(Si.far*Si.d/Math.max(40,a),.36,1.25),gt.x=He(Si.vx-o*((s.x+r.x)/2-Si.x)*l,-3.2,3.2),gt.z=He(Si.vz-o*((s.y+r.y)/2-Si.y)*l*1.3,-3.2,3.2);return}if(n.pointerId!==Z.id)return;if(Z.wait){if(Math.hypot(n.clientX-Z.x0,n.clientY-Z.y0)<20)return;Z.wait=!1,df({clientX:Z.x0,clientY:Z.y0,pointerType:n.pointerType})}let i=sh(n,Z.item>=0);if(i&&(rh(i),Z.L)){let s=Z.L.at(-1),r=Math.hypot(Z.x-s[0],Z.z-s[1]);r>.05&&Z.way<5&&(Z.L.push([Z.x,Z.z]),Z.way+=r)}});function pf(n){let t=n;for(let l=0;l<2&&t.length>3;l++)t=t.map((o,c)=>c&&c<t.length-1?[(t[c-1][0]+2*o[0]+t[c+1][0])/4,(t[c-1][1]+2*o[1]+t[c+1][1])/4]:o);let e=$u(t),i=Math.round(He(e/.14,1,38)),s=[t[0]],r=0,a=0;for(let l=1;l<=i;l++){let o=e*l/i;for(;r+2<t.length&&a+Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1])<o;)a+=Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1]),r++;let c=Math.hypot(t[r+1][0]-t[r][0],t[r+1][1]-t[r][1])||1,h=He((o-a)/c,0,1);s.push([t[r][0]+(t[r+1][0]-t[r][0])*h,t[r][1]+(t[r+1][1]-t[r][1])*h])}return s}function Q0(n){try{zy(n)}finally{Z.L=null,Z.ghost=!1,Z.id=null}}function zy(n){let t=Z.L;Z.L=null;let e=t&&n&&Z.tool===3?Mr(t.length>1?pf(t):t)-Rn().shells:0;if(e>0)mt.no(),Ie([12,40,12]),ee(`\uC870\uAC1C\uAC00 ${e}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);else if(t&&n){let i=$u(t),s=i<.12?[t[0]]:pf(t),r=Z.tool,a=s.map(([l,o],c)=>({k:"l",p:ct.me,t:r,f:c===0?0:c===s.length-1?2:1,x:Ti(l),z:Ti(o)}));s.length===1&&a.push({...a[0],f:2}),Ei(a),Z.sent={P:s,t:r,at:performance.now(),n:Rn().jobs.length},Z.seen=!0,mt.tap(),Ie(12),xf=0}if(Z.ghost&&n){let i=Ea(),s=Po(),r=Rn();ah()?(Ei({k:"i",p:ct.me,i:Z.item,x:Ti(Z.x),z:Ti(Z.z),a:i.k==="fence"?J0():0}),Z.put=(Z.put??0)+1,r.shells-(ue.on&&!ue.net?.host?s:0)<i.c&&setTimeout(()=>{Z.item>=0&&ae==="play"&&Rn().shells<Se[Z.item].c&&ba(0)},700)):(mt.no(),Ie([12,40,12]),r.shells<s?ee(`\uC870\uAC1C\uAC00 ${s-r.shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2):i.sea?ee("\uBC14\uB2E4 \uC704\uC5D0 \uB193\uC544 \uC8FC\uC138\uC694",1.2):ee("\uC5EC\uAE30\uB294 \uC790\uB9AC\uAC00 \uC5C6\uC5B4\uC694",1.1))}Z.ghost=!1,Z.id=null}var j0=n=>{if(!(Lr.delete(n.pointerId)||!sn.delete(n.pointerId))){if(Si){sn.size||(Si=null);return}n.pointerId===Z.id&&(Z.wait?(Z.wait=!1,Z.id=null):Q0(n.type==="pointerup"))}};us.addEventListener("pointerup",j0);us.addEventListener("pointercancel",j0);us.addEventListener("contextmenu",n=>n.preventDefault());us.addEventListener("wheel",n=>{ae==="play"&&(n.preventDefault(),Ls=He(Ls*Math.exp(n.deltaY*.0012),.36,1.25))},{passive:!1});var oh=!1,of=0,tm=()=>{if(!(oh||Ai))try{history.pushState({cs:1},""),oh=!0}catch{}};addEventListener("popstate",()=>{if(!oh)return;if(oh=!1,ae!=="play"){history.back();return}tm();let n=performance.now();n-of<2600?(of=0,ue.on?ue.home():Fr()):(of=n,nr(),ee(`\uD55C \uBC88 \uB354 \uB4A4\uB85C \uAC00\uBA74
\uAC8C\uC784\uC5D0\uC11C \uB098\uAC00\uC694`,2.2,!0))});var nr=()=>{sn.clear(),Lr.clear(),Si=null,Z.ghost=!1,Z.L=null,Z.wait=!1,Z.id=null};addEventListener("blur",nr);var em=["\uBAA8\uB798","\uBB3C\uB9C9\uC774","\uB3D9\uBB3C","\uB3C4\uAD6C","\uB9C8\uBC95","\uACF5\uACA9"],L0=()=>At?6:5,Kc=[["\uC313\uAE30","\uAE0B\uACE0 \uB5BC\uBA74 \uADF8 \uC790\uB9AC\uC5D0 \uBCBD\uC774 \uC313\uC5EC\uC694","\uAE4E\uC778 \uC131\uBCBD\uC5D0 \uADF8\uC73C\uBA74 \uB2E4\uC2DC \uACE0\uCCD0\uC694"],["\uD30C\uAE30","\uBAA8\uB798\uB97C \uD30C\uC694. \uBC18\uC9DD\uC774\uB294 \uACF3\uC5D4 \uC870\uAC1C\uAC00 \uC788\uC5B4\uC694","\uBCBD \uC55E\uC744 \uD30C\uBA74 \uBB3C\uC774 \uB35C \uC62C\uB77C\uC640\uC694"],["\uB2E4\uC9C0\uAE30","\uBCBD\uC744 \uB450\uB4DC\uB824\uC11C \uC544\uC8FC \uB2E8\uB2E8\uD558\uAC8C \uB9CC\uB4E4\uC5B4\uC694","\uADF8\uB0E5 \uB46C\uB3C4 \uBCBD\uC740 30\uCD08\uCBE4 \uC9C0\uB098\uBA74 \uAD73\uC5B4\uC694"],["\uC870\uC57D\uB3CC","\uBCBD\uC5D0 \uBD99\uC774\uBA74 \uD30C\uB3C4\uB97C \uB300\uC2E0 \uB9DE\uC544 \uC918\uC694","\uBCBD\uC744 \uB530\uB77C \uADF8\uC5B4\uC694 \xB7 50cm\uC5D0 \uC870\uAC1C 1\uAC1C",29]],ky={net:30,reed:31,sun:32,surf:33,trio:34,gang:35,rain:36,ink:37,thief:38,mirror:39},Uo=n=>`<i class="ic" style="--x:${(n%8*100/7).toFixed(2)}%;--y:${((n>>3)*100/5).toFixed(2)}%"></i>`,mf=ut("#info"),lf=ut("#ops"),Do=[];ut("#tabs").innerHTML=em.map((n,t)=>`<button class="tab" aria-label="${n}">${Uo(t>4?40:24+t)}<span>${n}</span></button>`).join("");ut("#purse").insertAdjacentHTML("afterbegin",Uo(22));var nm=[...document.querySelectorAll(".tab")];document.querySelectorAll("[data-ic]").forEach(n=>{n.outerHTML=Uo(+n.dataset.ic)});function ba(n,t){Z.tab=n;let e=Se.map((i,s)=>({...i,i:s,ic:ky[i.k]??s+3})).filter(i=>i.tab===n);n||e.unshift(...Kc.map(([i,,,s],r)=>({n:i,i:r,sand:!0,ic:s??r,c:s?1:0}))),lf.innerHTML=e.map(i=>`<button class="op" aria-label="${i.n}${i.c?`, \uC870\uAC1C ${i.c}\uAC1C`:""}">${Uo(i.ic)}${i.c?`<u>${i.c}</u>`:`<em>${i.n}</em>`}</button>`).join(""),Do=[...lf.children].map((i,s)=>{let r=e[s];return i.onclick=()=>ae==="play"&&(r.sand?gf(r.i):im(r.i)),{e:i,q:r}}),lf.style.setProperty("--n",e.length),nm.forEach((i,s)=>i.classList.toggle("on",s===n)),t||(mt.start(),mt.tap()),n===0?gf(Z.tool,!0):(Z.item=-1,bf())}nm.forEach((n,t)=>{n.onclick=()=>ae==="play"&&ba(t)});function gf(n,t){t||(mt.start(),mt.tap()),Z.tool=n,Z.item=-1,bf()}var D0=0;function im(n){mt.start();let t=Se[n],e=Rn();if(t.free&&Z.item===n){if(e.shells<t.c){mt.no(),ee(`\uC870\uAC1C\uAC00 ${t.c-e.shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);return}if(t.k==="mend"&&!ct.parts.some(i=>i.hp>0&&i.hp<1)){ee("\uC131\uC774 \uC544\uC9C1 \uBA40\uCA61\uD574\uC694",1.2),mt.no();return}if(t.k==="gull"&&ct.items.filter(i=>i.i===n).length>2){ee("\uAC08\uB9E4\uAE30\uB294 \uC138 \uB9C8\uB9AC\uAE4C\uC9C0\uC608\uC694",1.2),mt.no();return}if(t.k==="sun"&&!ct.blocks.length){ee("\uBA3C\uC800 \uBCBD\uC744 \uC313\uC544 \uC8FC\uC138\uC694",1.2),mt.no();return}if(t.k==="mirror"&&ct.mirror>0){ee("\uAC70\uC6B8\uC774 \uC774\uBBF8 \uC11C \uC788\uC5B4\uC694",1.2),mt.no();return}if(t.k==="ebb"&&ct.ebb>0||t.k==="bubble"&&ct.dome>0){ee("\uC544\uC9C1 \uD798\uC774 \uB0A8\uC544 \uC788\uC5B4\uC694",1.2),mt.no();return}Ei({k:"i",p:ct.me,i:n,x:0,z:0,a:0}),Z.put=(Z.put??0)+1,Ie(18);return}mt.tap(),Z.item=n,bf()}function bf(){let n=-1;Do.forEach(({e:r,q:a},l)=>{let o=a.sand?Z.item<0&&Z.tab===0&&Z.tool===a.i:Z.item===a.i;r.classList.toggle("on",o),r.setAttribute("aria-pressed",o),o&&(n=l)});let t=Do[n]?.q,[e,i,s]=mf.children;t?t.sand?(_e(e,Kc[t.i][0]),_e(i,Kc[t.i][1]),_e(s,Kc[t.i][2])):(_e(e,t.n),_e(i,t.w),_e(s,t.tab===5&&t.k!=="mirror"?sm():t.free?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uBC14\uB85C \uC368\uC694":t.sea?"\uBC14\uB2E4 \uC704\uC5D0 \uB193\uC544\uC694 \xB7 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uCEE4\uC838\uC694":t.up?"\uC6D0\uD558\uB294 \uACF3\uC744 \uB20C\uB7EC \uB193\uC544\uC694 \xB7 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uCEE4\uC838\uC694":"\uC6D0\uD558\uB294 \uACF3\uC744 \uB20C\uB7EC \uB193\uC544\uC694")):(_e(e,em[Z.tab]),_e(i,"\uBB34\uC5C7\uC744 \uB193\uC744\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694"),_e(s,"")),D0=0}var sm=()=>{let n=At?.F[At.aim];return n?`\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 ${n.name}\uC5D0\uAC8C \uBCF4\uB0B4\uC694`:""};addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||ae!=="play"||n.repeat)return;let t=n.code;/^(Digit|Numpad)[1-9]$/.test(t)?Do[+t.at(-1)-1]?.e.click():t==="Tab"?(n.preventDefault(),ba((Z.tab+(n.shiftKey?L0()-1:1))%L0())):t==="KeyV"?Af(gt.mode+1):t==="KeyZ"||t==="Backspace"?rm():t==="Escape"&&(Z.L||Z.ghost?nr():ba(0))});var rm=()=>{!Rn().jobs.length&&!Z.sent||(Ei({k:"c",p:ct.me,x:0,z:0}),Z.sent=null,mt.tap())};ut("#undo").onclick=rm;ut("#play").addEventListener("pointerup",n=>{if(n.pointerType!=="touch")return;let t=n.target.closest?.("button");if(!t||t.disabled)return;let e=t.getBoundingClientRect();n.clientX<e.left-8||n.clientX>e.right+8||n.clientY<e.top-8||n.clientY>e.bottom+8||(t.up=performance.now(),t.click())});document.addEventListener("click",n=>{let t=n.target.closest?.("button");t?.up&&n.isTrusted&&(performance.now()-t.up<700&&(n.stopImmediatePropagation(),n.preventDefault()),t.up=0)},!0);var gt={mode:0,first:!0,x:0,z:0,d:10,fov:58,shake:0,end:0,ease:0},fn=fs(),un=fs(),wf=fs(),Sf=fs(),Ef=fs(),Tf=fs(),am=matchMedia("(prefers-reduced-motion: reduce)").matches?.15:1,Yc=n=>Math.sin(n*13.1)*.5+Math.sin(n*23.7+1)*.3+Math.sin(n*41.3+2)*.2,Oy=["\uAE30\uBCF8 \uC2DC\uC810","\uC704\uC5D0\uC11C \uBCF4\uAE30","\uC12C\uC5D0\uC11C \uBCF4\uAE30"],Wn={x:0,y:0},om=fs(),To=[6,14,2,1.4],lh=null,Ta=()=>{gt.ease=1,wf.copy(Ef),Sf.copy(Tf)},lm=()=>{Ls=1,gt.x=0,gt.z=0},By=(n,t,e)=>Z0.set(n,t,e).sub(fn).dot(om);function Af(n,t){t||(Ta(),ee(Oy[(n+3)%3],1)),gt.mode=(n+3)%3,lm()}var Hy=(n,t,e,i)=>{To[0]=Math.max(.4,n),To[1]=t,To[2]=e,To[3]=i,lh=To};function Rf(n){if(Ai&&window.EYE){let a=window.EYE;Qe.position.set(...a.p),Qe.lookAt(...a.t),Qe.fov=a.f??60,lh=a.fo??null,Qe.view?.enabled&&Qe.clearViewOffset(),Qe.updateProjectionMatrix(),Qe.updateMatrixWorld();return}let t=dn<Fn,e,i=0;if(Wn.x=Wn.y=0,ae==="lobby"){let a=ff,l=Math.floor(a/13)%3,o=a%13/13;if(l!==gt.shot&&(gt.shot=l,gt.first=!0),l===0){let c=-.5+.34*o;fn.set(Math.sin(c)*6.4,2+.5*o,Ft-Math.cos(c)*6.6),un.set(0,.55,Ft-.5),e=t?60:44,i=[1.9,1.5]}else if(l===1){let c=.16-.3*o;fn.set(Math.sin(c)*10.4,4.9-.4*o,Ft-Math.cos(c)*11.6),un.set(0,.8,Ft-.6),e=t?58:40,i=[3,2.2]}else{let c=.62-.3*o;fn.set(Math.sin(c)*4.3,1.05+.2*o,Ft-Math.cos(c)*4.4),un.set(.05,.42,Ft-.9),e=t?58:42,i=[1.2,1.5]}t?Wn.y=.21:Wn.x=-.22}else if(gt.end>0){gt.end+=n;let a=gt.end;if(At?At.over:ct.won){let l=-.42+a*.02,o=6.9-.7*Es(0,20,a);fn.set(Math.sin(l)*o,1.75+.01*a,Ft-Math.cos(l)*o),un.set(0,1.12,Ft),e=t?60:46,i=[2.4,3.4,2.4,.12]}else{let l=-.3+a*.018;fn.set(Math.sin(l)*8.4,4.4+.05*a,Ft-Math.cos(l)*8.4),un.set(0,.35,Ft-.4),e=t?58:44,i=[2.6,2.4]}t?Wn.y=.17:Wn.x=.16}else if(gt.mode===2){let a=1.2*(.45+.55*Ls);fn.set(gt.x*.9+1.2*a,1.35+1.55*a,Ft+4.3*a+gt.z*.4),un.set(gt.x,.25,Ft-2+gt.z*.5),e=t?66:50,i=[2.6,5],t?Wn.y=.09:Wn.x=.1}else if(gt.mode===1){let a=78*Math.PI/180,l=gt.z-.15;gt.d=(t?11.4:9.6)*Ls,e=t?60:46,fn.set(gt.x,gt.d*Math.sin(a),l-gt.d*Math.cos(a)),un.set(gt.x,.05,l),t?Wn.y=.085:Wn.x=.1}else{let a=gt.z,l=Ls,o=Es(1,.45,Ls)*0;e=t?58:42,un.set(gt.x,.62-.35*(1-Math.min(1,l)),(t?.3:.2)+a+o),fn.set(gt.x*.96,un.y+(t?4.25:3.55)*l,un.z-(t?9.35:8)*l),i=[2.75*Math.max(.55,l),2.3],t?Wn.y=.075:Wn.x=.115}if(gt.d=fn.distanceTo(un),ae!=="lobby"){let a=er(),l=a.at(fn.x,fn.z);fn.y=Math.max(fn.y,a.s.b[l]+a.s.h[l]+.4)}if(gt.first&&(gt.ease=0),gt.ease>0){gt.ease=Math.max(0,gt.ease-n/(gt.end?2.6:.9));let a=gt.ease*gt.ease*(3-2*gt.ease);fn.lerp(wf,a),un.lerp(Sf,a)}if(Ef.copy(fn),Tf.copy(un),om.copy(un).sub(fn).normalize(),i){let a=By(un.x,un.y,un.z);Hy(a-i[0],a+i[1],i[2]??2.9,i[3]??1.35)}else lh=null;gt.shake=Math.max(0,gt.shake-n*1.8);let s=gt.shake*gt.shake*am*.045,r=ff*1.3;fn.x+=Yc(r)*s,fn.y+=Yc(r+9)*s,un.x+=Yc(r+31)*s*1.3,un.y+=Yc(r+47)*s*1.3,Qe.position.copy(fn),Qe.lookAt(un),gt.fov+=(e-gt.fov)*(gt.first?1:1-Math.exp(-n*4)),Qe.fov=gt.fov,Wn.x||Wn.y?Qe.setViewOffset(dn,Fn,dn*Wn.x,Fn*Wn.y,dn,Fn):Qe.view?.enabled&&Qe.clearViewOffset(),Qe.updateProjectionMatrix(),Qe.updateMatrixWorld(),gt.first&&(nh.first=!0),gt.first=!1}var cm=[[1,.9,.62],[.6,.88,1],[.76,1,.7],[1,.72,.52]],Vy=[.62,1,.62],Gy=[1,.34,.24],zo=Array.from({length:zu},(n,t)=>({id:t,x:0,z:0,t:0,act:!1,k:0,turn:0}));function hm(n){let t=dh();if(t)return[t.hand];let e=[],i=ae==="play",s=ct.s;for(let r of ct.p){if(!r.on||i&&gt.end>2)continue;let a=zo[r.id];if(a.x+=(r.x-a.x)*Math.min(1,n*18||1),a.z+=(r.z-a.z)*Math.min(1,n*18||1),a.t=r.t,a.act=r.act,a.k+=r.act?n:0,r.team&&n>0&&Ot()<n*7&&Ne.spark(a.x,s.b[ct.at(a.x,a.z)]+.25,a.z,2,.12,[1.4,2.8,1.6],.045,.9,.7),a.turn=Math.PI+.35+r.id%4*.12,e.push(a),!r.act||n<=0)continue;let l=ct.at(a.x,a.z),o=s.b[l]+s.h[l];(a.t<2||a.t===3)&&Ot()<n*(a.t?20:30)&&pe.crumbs(a.x,o+(a.t?.06:.24),a.z,a.t?4:5,a.t?1.3:.2,a.t?.7:.25),a.t<2&&s.h[l]<.02&&s.m[l]<.3&&Ot()<n*5&&pe.dust(a.x,o,a.z,1,.1,.1,.22),a.t>1&&Math.abs(Math.sin(a.k*9.5))<.1&&Ot()<.6&&pe.crumbs(a.x,o+.03,a.z,4,.7,.6)}return e}function Wy(){let n=ct.s,t=ae==="play",e=(i,s,r,a,l)=>{let o=di[r],c=[o[0]*.55+.45,o[1]*.55+.45,o[2]*.55+.45],h=tr(r)||l,f=h?cm[s]:c,u=l?1:h?.72:.42;if(s===0)for(let[m,g,x,d]of Xu(i,a)){if(ct.parts.some(_=>_.hp>0&&ws(_,m-Zt,g-Ft)<.12))continue;let p=ct.at(m,g);$c.block(m,Math.max(n.b[p]-.02-Math.min(.12,(n.b[p]-n.b0[p])*.5),n.b[p]+n.h[p]-.1),g,x,d,f,u)}$c.path(i,f,u,l?.021:.015,a)};if($c.begin(),t&&!gt.end&&Xe<0){for(let i of ct.p)i.on&&i.jobs.forEach((s,r)=>{s.L.length>1&&e(s.L,s.t,i.id,r?0:s.w??0,!1)});Z.sent&&(performance.now()-Z.sent.at>900||Rn().jobs.length>Z.sent.n||Rn().act&&Z.sent.n===0?Z.sent=null:Z.sent.P.length>1&&e(Z.sent.P,Z.sent.t,ct.me,0,!1)),Z.L&&Z.L.length>1&&e(pf([...Z.L,[Z.x,Z.z]]),Z.tool,ct.me,0,!0)}$c.end()}var F0=0;function qy(n){let t=er(),e=t.s;if(!(n<=0)){if(t.rain>0){for(let i=0;i<7;i++)if(Ot()<Math.min(1,t.rain)*n*55){let s=(Ot()-.5)*7.5,r=-3.2+6.6*Ot(),a=t.at(s,r);for(let l=0;l<3;l++)pe.add(0,s,Math.max(e.b[a],t.s.o[a])+e.h[a]+.02,r,(Ot()-.5)*.7,.5+.7*Ot(),(Ot()-.5)*.7,.28,.006+.006*Ot(),.8)}}if(t.mirror>0&&Ot()<n*9&&Ne.glint(Zt+(Ot()-.5)*.7,Oi(Zt,Ft-1.35)+.4+.5*Ot(),Ft-1.45,[1.2,2.2,2.9],.06),jc>0){jc-=n;let i=1-jc/1.7,s=Math.sin(Math.min(1,i)*Math.PI)*5.5;if(s>0)for(let r of[-1.2,0,1.2])hs.light(-3.2+6.4*i+r,.2,1.4,1.5*s,1.1*s,.55*s)}for(let i of t.items)if(!i.gone){if(i.k==="whale"&&i.st===2){let s=e.b[ct.at(i.x,i.z)]+e.h[ct.at(i.x,i.z)]+.2*(.94+.12*i.lv),r=.7+.25*i.lv;for(let a=0;a<5;a++)Ot()<n*48&&pe.add(0,i.x+(Ot()-.5)*.04,s,i.z-.1,(Ot()-.5)*.9*r,(3+.8*Ot())*r,(Ot()-.5)*.9*r,.9+.3*Ot(),.01+.015*Ot(),.95);Ot()<n*16&&pe.add(1,i.x,s+.75*r,i.z-.1,(Ot()-.5)*.4,.4,(Ot()-.5)*.4,.7,.1,.2)}else if(i.k==="whale"&&i.st===1&&Ot()<n*26)pe.add(0,i.x+(Ot()-.5)*.7,e.b[ct.at(i.x,i.z)]+e.h[ct.at(i.x,i.z)]+.03,i.z+.2+(Ot()-.5)*.5,0,.6+.6*Ot(),-.6,.4,.008,.9);else if(i.k==="penguin"&&i.st===1){for(let s=0;s<3;s++)if(Ot()<n*50){let r=Ot()*6.28;pe.add(1,i.x+Math.sin(r)*.1,e.b[ct.at(i.x,i.z)]+.36,i.z+Math.cos(r)*.1,Math.sin(r)*1.7,-.15,Math.cos(r)*1.7,.45,.07,.3)}}else if(i.k==="penguin"&&i.st===2&&Ot()<n*5){let s=i.ice?.[Ot()*i.ice.length|0];s&&Ne.glint(-4.5+(s[0]%146-.5)*.0625,s[1]+.04,-8+(Math.floor(s[0]/146)-.5)*.0625,[1.2,2,2.6],.045)}}if((F0-=n)<0){F0=.28;for(let i of t.gems)Ot()<.16&&e.h[ct.at(i.x,i.z)]<.02&&Ne.glint(i.x+(Ot()-.5)*.12,e.b[ct.at(i.x,i.z)]+.03,i.z+(Ot()-.5)*.12,i.v>9?[2.6,1.3,2.4]:[2.8,2.2,1],.055)}(At?At.over:ct.won)&&gt.end>.5&&gt.end<24&&Ot()<n*1.5&&Ne.rocket((Ot()-.5)*6.5,.6,3.2+3.5*Ot(),0,.85+.4*Ot())}}function wa(n){let t=ct.W[9].hit,e=Math.max(0,ct.t),i=At?At.over:ct.won,s=Math.min(1,Qc/t),r=er(),a=dh();if(ch=i?s+(1.235-s)*Es(0,13,e-Qc):ae==="lobby"?He(.4+.62*e/80,0,1.05):He(e/t,0,1),i||(Qc=e),Rf(n),a&&a.pose(performance.now()/1e3,n,!0),At&&performance.now()>N0)try{Pe.shoot(performance.now()/1e3,n,mi<Lo*.8)}catch(g){N0=performance.now()+4e3,ya(g,"small")}let l=ae==="play",o=hm(n),c=Fy.mat.uniforms,h=Ea(),f=h?ph():null,u=Z.mouse&&Z.id===null&&!Z.wait,m=l&&!gt.end&&Xe<0&&!window.EYE&&!h?.free&&(Z.L||Z.ghost||u);c.br.value.set(f?f.x:Z.x,f?f.z:Z.z,h?h.k==="fence"?.52:h.k==="whale"?.5:h.k==="net"?Ss(f?f.lv+1:1):h.r+.06:.17,m?1:0),c.brc.value.set(...h?ah()?Vy:Gy:cm[Z.tool]),c.gui.value+=((l&&si===0&&!Cf&&!gt.end?1:0)-c.gui.value)*Math.min(1,n*3),Sn.carry=Z.ghost&&h&&!f?{k:h.k,x:Z.x,z:Z.z,a:J0()}:null;for(let g of ct.p){let x=zo[g.id],d=ct.at(x.x,x.z),p=ct.s.b[d],_=!g.on||!l||tr(g.id)||gt.end>0||Xe>=0;ih.set(g.id,x.x,p+.86,x.z,_?0:1,ue.on&&g.human&&!ue.bots.has(g.id))}ih.end(dn<Fn?.03:.022),Wy(),qy(n),Sn.draw(r,n,{guest:r!==ct,day:ch,hands:o,carry:Sn.carry,focus:lh,blur:n>0&&gt.ease>0?.7*am:0,dull:l&&Xe<0&&ct.done&&!ct.won?Es(0,3,e-ct.fell)*.38:0}),Dr.length&&Sn.cards(Dr,dn,Fn)}var ch=0,Qc=0,Dr=[],N0=0,Fo=0,xf=0,jc=0,U0=0,hh=!1,Xy=(n,t,e)=>{let i=performance.now();if(!e&&i<Fo)return;Fo=e?i+t*750:0;let s=ut("#news"),[r,a]=String(n).split(`
`);s.innerHTML="<b></b><i></i>",s.firstChild.textContent=r,s.lastChild.textContent=a??"",s.classList.add("on"),document.body.classList.add("told"),clearTimeout(U0),U0=setTimeout(um,t*1e3+250)},um=()=>{ut("#news").classList.remove("on"),document.body.classList.remove("told")},ee=(n,t=1.6,e=!1)=>ae==="play"&&!gt.end?Xy(n,t,e):fm(n,t,e),fm=(n,t=1.6,e=!1)=>{let i=performance.now();if(!e&&i<Fo)return;Fo=e?i+t*750:0;let s=ut("#say");s.innerHTML="";for(let[r,a]of String(n).split(`
`).entries()){let l=document.createElement(r?"small":"b");l.textContent=a,s.append(l)}s.style.animationDuration=t+"s",s.classList.remove("on"),s.offsetWidth,s.classList.add("on")},qe=n=>{let t=ut("#hint"),e=hh&&ae==="play";e&&(n="\uC5F0\uACB0\uC744 \uB2E4\uC2DC \uC787\uB294 \uC911\uC774\uC5D0\uC694\u2026"),n&&_e(t,n),t.classList.toggle("off",!n),t.classList.toggle("wait",e)},$y=["\uAC00\uC6B4\uB370 \uD070 \uD0D1","\uC624\uB978\uCABD \uC55E \uD0D1","\uC67C\uCABD \uC55E \uD0D1","\uC624\uB978\uCABD \uB4A4 \uD0D1","\uC67C\uCABD \uB4A4 \uD0D1","\uC131\uBB38","\uC624\uB978\uCABD \uC131\uBCBD","\uC67C\uCABD \uC131\uBCBD","\uB4A4\uCABD \uC131\uBCBD"],dm=n=>He((Qe.position.x-n)/5*(gt.mode===2?-1:1),-.8,.8),Yy=n=>{let t=n.charCodeAt(n.length-1)-44032;return n+(t>=0&&t<11172&&t%28?"\uC774":"\uAC00")},Oi=(n,t)=>{let e=er();return e.s.b[e.at(n,t)]},z0=Oi,cs=[2.8,2,.8],cf=[.9,1.9,2.8],k0=[.4,1.5,2.6],O0=[2.6,1.2,1.9];function pm(){let n=ae==="play";if(Xe>=0){ct.events.length=0;return}for(let t of ct.events){let e=n&&t.p===ct.me,i=t.it,s=t.x??i?.x,r=t.z??i?.z,a=s!==void 0?Oi(s,r):0,l=s!==void 0?dm(s):0;switch(t.k){case"wave":if(n){let o=t.w.k==="king";if(mt.wave(o),At&&!o){t.i===10&&Pe.tell(`\uC5F0\uC7A5\uC804\uC774\uC5D0\uC694!
\uBC14\uB2E4\uAC00 \uC810\uC810 \uB192\uC544\uC838\uC694`,2);break}o?fm("\uC655\uD30C\uB3C4\uAC00 \uC640\uC694!",1.9,!0):ee(`${t.i+1}\uBC88\uC9F8 \uD30C\uB3C4
${Ou[t.w.k]}`,1.7,!0),o&&Ie([60,60,60,60,140])}break;case"part":pe.dust(s,a+.2,r,22,.35,.26,.5),pe.burst(s,a+.2,r,90,.3,2),n&&(mt.fall(1),gt.shake=1.5,Ie([70,40,90]),(!At||t.i===0)&&ee(`${Yy($y[t.i])} \uBB34\uB108\uC84C\uC5B4\uC694!`,2,!0));break;case"kept":n&&(mt.kept(),At||ee(`\uC644\uBCBD\uD558\uAC8C \uB9C9\uC558\uC5B4\uC694!
\uC870\uAC1C +2`,1.7,!0),Ie([15,40,15]));for(let o of ct.parts)o.r&&Ne.spark(Zt+o.x,o.base+o.H,Ft+o.z,7,.2,cs,.05,.7);break;case"block":xf++,pe.crumbs(s,a+.06,r,10,.7,.7),pe.dust(s,a,r,1,.1,.1,.2),n&&mt.block(e?xf:0,l,e?1:.35);break;case"stud":n&&mt.stud(l);break;case"shed":for(let o=0;o<3;o++)pe.crumbs(s,a+.05,r,4,.9,.7);break;case"torn":pe.burst(s,a+.05,r,26,.5,.9),n&&(mt.snap(),ee("\uD574\uCD08 \uADF8\uBB3C\uC774 \uB04A\uC5B4\uC84C\uC5B4\uC694",1.3));break;case"poor":e&&(mt.no(),ee("\uC870\uAC1C\uAC00 \uBAA8\uC790\uB77C\uC694",1.2));break;case"firm":Ne.spark(s,a+.1,r,t.hard?5:2,.1,cs,.034,.35,.8);break;case"sun":{let o=[...ct.blocks].sort((h,f)=>h.x-f.x),c=ct;o.forEach((h,f)=>setTimeout(()=>{ct===c&&Ne.spark(h.x,Oi(h.x,h.z)+.1,h.z,7,.1,f%3?cs:[3,2.6,1.6],.055,.8,1.1)},26*f)),jc=1.7,n&&(mt.sun(),ee(`\uBCBD\uC774 \uB2E8\uB2E8\uD574\uC84C\uC5B4\uC694!
\uB530\uB73B\uD55C \uD587\uC0B4 \uB355\uBD84\uC774\uC5D0\uC694`,1.8,!0));break}case"crumble":pe.crumbs(s,a+.12,r,18,.8,.8),n&&mt.crumble(l);break;case"gift":e&&(ut("#purse").classList.remove("hop"),ut("#purse").offsetWidth,ut("#purse").classList.add("hop"));break;case"shell":e&&(mt.shell(t.v),Ie(10),Pr(s,a+.2,r,"+"+t.v,"sh")),pe.crumbs(s,a+.02,r,7,.9,.5),Ne.spark(s,a+.05,r,5,.05,cs,.03);break;case"gem":Ne.spark(s,a+.08,r,26,.1,t.v>9?O0:cs,.055,1.1,1.1),pe.crumbs(s,a+.03,r,22,1.3,.8),e&&(mt.gem(t.v),Ie([15,30,25]),Pr(s,a+.3,r,"+"+t.v,"sh big"),ee(`\uBAA8\uB798 \uC18D \uBCF4\uBB3C!
\uC870\uAC1C +${t.v}`,1.4));break;case"tap":pe.crumbs(s,a+.06,r,9,1,.8),Ne.spark(s,a+.1,r,4,.05,[2.6,1.8,1],.035,.4,.4),n&&mt.hit(l);break;case"beaten":Ne.spark(s,a+.12,r,t.c.k===2?50:10,t.c.k===2?.4:.08,cs,t.c.k===2?.08:.04,.9),n&&(mt.shoo(t.c.k===2),t.c.k===2&&((!At||t.c.foe>=0)&&ee(At?`\uB300\uC655\uAC8C\uB97C \uBB3C\uB9AC\uCCE4\uC5B4\uC694!
\uC870\uAC1C +8`:`\uB300\uC655\uAC8C\uB97C \uBB3C\uB9AC\uCCE4\uC5B4\uC694!
\uBAA8\uB450\uC5D0\uAC8C \uC870\uAC1C +8`,2,!0),gt.shake=.8),(e||t.c.k===2)&&t.v&&Pr(s,a+.3,r,"+"+t.v,"sh"));break;case"crab":n&&(mt.crab(l),t.c.k===2&&(ee(At&&t.c.foe>=0?`${At.F[t.c.foe].name}\uC758 \uB300\uC655\uAC8C!
\uC5EC\uB7EC \uBC88 \uB20C\uB7EC \uBB3C\uB9AC\uCCD0\uC694`:`\uB300\uC655\uAC8C\uAC00 \uC62C\uB77C\uC640\uC694!
\uC5EC\uB7EC \uBC88 \uB20C\uB7EC \uBB3C\uB9AC\uCCD0\uC694`,2.4,!0),Ie([90,60,90]),gt.shake=1)),pe.burst(s,a+.1,r,t.c.k===2?60:12,.15*(t.c.k+1),1.4);break;case"place":{let o=i.k;o==="stone"||o==="tetra"?setTimeout(()=>{pe.burst(s,a,r,34,.22,1.2),pe.dust(s,a,r,6,.25,.18,.35),n&&(gt.shake=Math.max(gt.shake,.45))},300):o==="tower"?setTimeout(()=>{pe.dust(s,a+.1,r,8,.28,.18,.34),pe.crumbs(s,a+.4,r,24,.6,.8)},700):(pe.crumbs(s,a+.08,r,20,.9,1),Ne.spark(s,a+.15,r,12,.15,cs,.042,.7)),n&&(mt.place(o),e&&(Pr(s,a+.5,r,"\u2212"+Se[i.i].c,"pay"),Ie(20)));break}case"grow":Ne.spark(s,a+.2,r,30,.22,cs,.055,1.1,1.2),pe.dust(s,a,r,5,.25,.15,.25),n&&(mt.grow(i.lv),e&&(ee(`${Se[i.i].n} ${"\u2605".repeat(i.lv)}
\uB354 \uD06C\uACE0 \uC138\uC84C\uC5B4\uC694`,1.4),Ie([12,25,12,25,30])));break;case"heal":for(let o of ct.parts)o.hp>0&&(Ne.spark(Zt+o.x,o.base+o.H*.35,Ft+o.z,12,o.r??.3,[1.1,2.7,1.3],.05,1.2,1.1),pe.dust(Zt+o.x,o.base+o.H*.5,Ft+o.z,3,.3,.2,.25));n&&(mt.heal(),ee("\uC131\uC774 \uB2E4\uC2DC \uD2BC\uD2BC\uD574\uC84C\uC5B4\uC694",1.4));break;case"dome":for(let o=0;o<40;o++){let c=Ot()*6.28,h=Ot();Ne.spark(Zt+Math.sin(c)*1.5*Math.sqrt(1-h*h),.2+1.5*h,Ft+Math.cos(c)*1.5*Math.sqrt(1-h*h),1,.02,o%2?O0:cf,.05,.4,1.3)}n&&(mt.dome(),ee(`\uBE44\uB217\uBC29\uC6B8\uC774 \uC131\uC744 \uAC10\uC2F8\uC694
13\uCD08 \uB3D9\uC548 \uC548\uC804\uD574\uC694`,1.8,!0));break;case"burst":for(let o=0;o<46;o++){let c=Ot()*6.28,h=Ot(),f=Math.sqrt(1-h*h);pe.add(0,Zt+Math.sin(c)*1.5*f,.25+1.45*h,Ft+Math.cos(c)*1.5*f,Math.sin(c)*f*.7,.3,Math.cos(c)*f*.7,.7,.012,.8)}n&&mt.burst();break;case"ebb":for(let o=0;o<30;o++)Ne.spark((Ot()-.5)*7,.08,-3.4+1.6*Ot(),1,.1,k0,.07,.6,1.5);n&&(mt.ebb(),ee(`\uBC14\uB2F7\uBB3C\uC774 \uBB3C\uB7EC\uB098\uC694
25\uCD08 \uB3D9\uC548 \uC595\uC544\uC838\uC694`,1.8,!0));break;case"trap":pe.burst(s,a,r,18,.2,1.1),n&&mt.trap(l);break;case"squirt":{let o=Math.hypot(t.x-i.x,t.z-i.z),c=Oi(i.x,i.z)+.2,h=.22+o*.1;for(let f=0;f<26;f++){let u=.9+.18*Ot();pe.add(0,i.x,c,i.z,(t.x-i.x)/h*u+(Ot()-.5)*.25,3.3*h+(a+.05-c)/h+.2*Ot(),(t.z-i.z)/h*u+(Ot()-.5)*.25,.7,.008+.012*Ot(),.95)}setTimeout(()=>{pe.burst(t.x,a+.05,t.z,14,.06,.9)},h*1e3),n&&mt.squirt(l);break}case"swoop":pe.crumbs(s,a+.05,r,20,1.2,.9),n&&mt.gull(.8,l);break;case"grab":n&&mt.grab(l);break;case"throw":pe.burst(s,a+.1,r,16,.1,1.2),n&&mt.throw_(l);break;case"pearl":Ne.spark(s,a+.14,r,7,.04,[2.4,2,2.2],.045,.9,1),e&&(mt.pearl(l),Pr(s,a+.35,r,"+"+i.lv,"sh"));break;case"breath":n&&mt.breath(l);break;case"ice":Ne.spark(s,a+.2,r,34,.6,cf,.055,.6,1.2),n&&mt.ice(l);break;case"thaw":for(let o=0;o<24;o++){let c=Ot()*6.28,h=.6*Math.sqrt(Ot());pe.add(0,s+Math.sin(c)*h,a+.2,r+Math.cos(c)*h,(Ot()-.5)*.7,.5+.7*Ot(),(Ot()-.5)*.7,.6,.012,.9)}n&&mt.crack(l);break;case"gulp":n&&mt.gulp(l);break;case"spout":Ne.spark(s,a+.5,r,10,.1,k0,.05,1.8,1),n&&mt.spout(l);break;case"snap":pe.burst(s,i.y+.3,r,30,.4,1.4),n&&(mt.snap(),ee("\uB098\uBB34\uD310\uC774 \uBD80\uB7EC\uC84C\uC5B4\uC694",1.3));break;case"over":n&&!(At&&t.won)&&xm();break;case"shield":n&&(mt.shield(),ee(`\uAC70\uC6B8\uC870\uAC1C\uAC00 \uC9C0\uCF1C \uC918\uC694
\uB2E4\uC74C \uACF5\uACA9\uC744 \uB3CC\uB824\uBCF4\uB0B4\uC694`,1.7,!0)),Ne.spark(Zt,z0(Zt,Ft-1.35)+.5,Ft-1.4,26,.3,cf,.06,.9,1.1);break;case"mirror":n&&(mt.mirror(),gt.shake=Math.max(gt.shake,.5),Ie([20,40,60])),Ne.spark(Zt,z0(Zt,Ft-1.35)+.55,Ft-1.5,60,.35,[1.6,2.6,3],.075,1.2,1.1);break;case"sits":n&&mt.gull(1,l);break;case"took":if(n){mt.took(),ut("#purse").classList.remove("hop"),ut("#purse").offsetWidth,ut("#purse").classList.add("hop");let o=ut("#purse").getBoundingClientRect();mm(o.left+33,o.top-6,"\u22121","pay")}break;case"chased":n&&(mt.gull(1,l),mt.hit(l),ee(t.v?`\uB3C4\uB451\uC744 \uCAD3\uC558\uC5B4\uC694!
\uC870\uAC1C ${t.v}\uAC1C\uB97C \uB418\uCC3E\uC558\uC5B4\uC694`:"\uB3C4\uB451\uC744 \uCAD3\uC558\uC5B4\uC694!",1.5)),pe.crumbs(s,a+1.1,r,14,.8,.8),Ne.spark(s,a+1.1,r,14,.2,cs,.05,.6);break;case"stolen":n&&t.v&&ee(`${At?.F[t.from]?.name??""}\uC5D0\uAC8C
\uC870\uAC1C ${t.v}\uAC1C\uB97C \uBE7C\uC557\uACBC\uC5B4\uC694`,1.6);break;case"dry":n&&ee(`\uBE44\uAC00 \uADF8\uCCE4\uC5B4\uC694
\uBCBD\uC740 \uB2E4\uC2DC \uAD73\uC5B4\uC694`,1.4);break;case"gave":if(n){let o=t.to===ct.me,c=zo[t.to];Ne.spark(c.x,Oi(c.x,c.z)+.3,c.z,14,.12,cs,.05,.9),Pr(c.x,Oi(c.x,c.z)+.5,c.z,"+"+t.v,"sh"),o?(mt.shell(2),Ie([10,30,10]),ee(`${Js(Bi[t.p],"\uC774","\uAC00")} \uC870\uAC1C\uB97C \uC92C\uC5B4\uC694
\uC870\uAC1C +${t.v}`,1.5,!0)):e&&(mt.shell(1),ee(`${Bi[t.to]}\uC5D0\uAC8C \uC870\uAC1C ${t.v}\uAC1C\uB97C \uC92C\uC5B4\uC694`,1.3))}break;case"team":Ne.spark(s,a+.25,r,18,.2,[1.4,2.8,1.6],.05,1,.9),n&&(e||ct.p.some(o=>tr(o.id)&&o.team))&&(mt.team(),Pr(s,a+.5,r,"\uD798 \uD569\uCE58\uAE30!","team"));break}}ct.events.length=0}Ne.bang=n=>{ae==="play"&&mt.bang(dm(n.x),n.k)};var Pr=(n,t,e,i,s="")=>{let[r,a]=js(n,t,e);mm(r,a,i,s)},mm=(n,t,e,i="")=>{let s=document.createElement("b");s.className="pop "+i,s.textContent=e,s.style.left=n+"px",s.style.top=t+"px",ut("#pops").append(s),setTimeout(()=>s.remove(),1e3)},uh=fo(77);function B0(){if(ae==="lobby"){for(let n of ct.p)if(n.on){let t=ga(ct,n,.8,uh);if(t)for(let e of t)ct.act(e)}}return ct.step()}function mh(n,t){if(At){let i=At.steps(t);for(let s=0;s<i&&ct.step();s++);oM(At.read(ct.events));return}if(ue.on){ue.help();let i=ue.steps(t);for(let s=0;s<i&&B0();s++)ue.stepped();return}Ro+=n*In;let e=0;for(;Ro>=fi&&e++<14;)Ro-=fi,B0();e>=14&&(Ro=0)}var Te={pc:ut("#pc"),bar:ut("#hpb"),nx:ut("#nx"),nk:ut("#nk"),nh:ut("#nh"),ns:ut("#ns"),dir:ut("#dir"),sh:ut("#shn"),list:ut("#ranks"),ring:ut("#pay"),sun:ut("#sun"),dial:ut("#dial"),next:ut("#next"),undo:ut("#undo"),len:ut("#len"),king:ut("#king")},Zy=Array.from({length:9},()=>{let n=document.createElement("i");return n.className="hp",n.style.display="none",n.innerHTML="<u></u>",ut("#hps").append(n),n}),Qs=document.createElement("i");Qs.className="hp kb";Qs.style.display="none";Qs.innerHTML="<u></u>";ut("#hps").append(Qs);var H0=0,V0=0,Co=99,Ir=1,si=0,wn=0,Cf=!1,Zc=0,hf=0,vf=0;ut("#dots").innerHTML=Array.from({length:10},(n,t)=>{let e=(-90+36*t)*Math.PI/180;return`<circle cx="${(44+35.5*Math.cos(e)).toFixed(1)}" cy="${(44+35.5*Math.sin(e)).toFixed(1)}" r="3.6"/>`}).join("");var Jy=[...ut("#dots").children],uf=[];function Ky(){let n=ct.order,t=ct.people>1;if(Te.list.hidden=!t,!!t){for(;uf.length<n.length;){let e=document.createElement("li");e.innerHTML="<i></i><span></span><b></b>",e.onclick=()=>Qy(e.who),Te.list.append(e),uf.push(e)}uf.forEach((e,i)=>{let s=n[i];e.hidden=!s,s&&(e.who=s.id,e.className=tr(s.id)?"me":"",e.firstChild.style.background=br[s.id],_e(e.children[1],Bi[s.id]),_e(e.children[2],String(Math.round(s.score))))})}}function Qy(n){if(!(n===void 0||tr(n)||!ue.on||ct.done)){if(mt.start(),Rn().shells<_r){mt.no(),ee(`\uC870\uAC1C\uAC00 ${_r-Rn().shells}\uAC1C \uB354 \uD544\uC694\uD574\uC694`,1.2);return}ct.p[n]?.on&&(Ei({k:"g",p:ct.me,i:n,x:0,z:0}),Ie(14),nn.set("cs-gift",1))}}var jy={left:"M20 20 6 6M6 15V6h9",right:"M4 20 18 6M9 6h9v9",cross:"M3 19l7-7M4 12h6v6M21 19l-7-7M20 12h-6v6",twin:"M12 21V9M6 14l6-6 6 6M7 6l5-4 5 4",three:"M6 15l6-5 6 5M6 9.500l6-5 6 5M6 20.500l6-5 6 5",king:"M12 22V4M4 12l8-9 8 9"},G0="M12 21V5M5 12l7-7 7 7";function tM(n){let t=ct,e=Rn(),i=t.t,s=t.W;if(Ir+=(t.hp-Ir)*Math.min(1,n*6),(H0-=n)<0){H0=.1;let a=Math.round(Ir*100);_e(Te.pc,String(a)),Te.bar.style.transform=`scaleX(${Ir.toFixed(3)})`,Te.pc.parentNode.className="st"+(Ir<.4?" bad":Ir<.62?" mid":"");let l=s.findIndex(o=>o.hit>i);if(Jy.forEach((o,c)=>o.setAttribute("class",l<0||c<l?"did":c===l?"now":"")),Ky(),Te.sun.style.transform=`rotate(${(He(i/s[9].hit,0,1)*324).toFixed(1)}deg)`,Te.dial.classList.toggle("night",i>s[9].hit*.86),At&&(_e(ut("#lvn"),`${At.alive}\uBA85 \uB0A8\uC74C`),Z.item>=0&&Se[Z.item].tab===5&&Se[Z.item].k!=="mirror"&&_e(mf.children[2],sm())),l<0)_e(Te.nx,"\uB9C8\uC9C0\uB9C9 \uD30C\uB3C4\uC608\uC694"),_e(Te.nk,"\uB05D\uAE4C\uC9C0 \uBC84\uD168\uC694"),_e(Te.nh,""),_e(Te.ns,""),Te.dir.setAttribute("d",G0);else{let o=s[l],c=Math.max(0,Math.ceil((o.hit-i)/In));_e(Te.nx,l>9?"\uC5F0\uC7A5\uC804":`${l+1}\uBC88\uC9F8 \uD30C\uB3C4`),_e(Te.nk,Ou[o.k]),_e(Te.nh,Up[o.k]),_e(Te.ns,String(c)),Te.dir.setAttribute("d",jy[o.k]??G0),Te.next.classList.toggle("soon",c<=5),Te.next.classList.toggle("king",o.k==="king")}_e(Te.sh,String(e.shells)),Do.forEach(({e:o,q:c})=>{c.c&&o.classList.toggle("no",e.shells<c.c)}),Te.undo.hidden=!e.jobs.length,Z.item>=0&&mf.classList.toggle("poor",e.shells<Se[Z.item].c),eM(.1)}Te.ring.style.strokeDasharray=`${(He(e.pay/Uc,0,1)*100).toFixed(1)} 100`,t.parts.forEach((a,l)=>{let o=Zy[l],c=a.hp>0&&a.hp<.9&&a.hurt>0;if(a.show=Math.max(0,Math.min(1.6,(a.show??0)+(c?n*8:-n))),a.show<=0){o.style.display="none";return}let[h,f]=js(Zt+a.x,a.base+a.H*(.35+.65*a.hp)+.12,Ft+a.z);o.style.display="",o.style.opacity=Math.min(1,a.show),o.style.transform=`translate(${h.toFixed(1)}px,${f.toFixed(1)}px)`,o.firstChild.style.transform=`scaleX(${a.hp.toFixed(2)})`,o.className="hp"+(a.hp<.4?" bad":"")});let r=t.crabs.find(a=>a.k===2&&a.st<5);if(r){let[a,l]=js(r.x,Oi(r.x,r.z)+.62,r.z);Qs.style.display="",Qs.style.transform=`translate(${a.toFixed(1)}px,${l.toFixed(1)}px)`,Qs.firstChild.style.transform=`scaleX(${He(r.hp/r.max,0,1).toFixed(3)})`}else Qs.style.display="none";if(Z.L&&Z.way>.08||Z.ghost){let[a,l]=js(Z.x,Oi(Z.x,Z.z)+.1,Z.z),o=Z.ghost?ph():null;Te.len.hidden=!1,Te.len.style.transform=`translate(${He(a,84,dn-84).toFixed(0)}px,${Math.max(110,l-(Z.ghost?74:58)).toFixed(0)}px) translate(-50%,-50%)`;let c=Z.L?`${Z.way.toFixed(1)} m`:o?`${Se[Z.item].n} ${"\u2605".repeat(o.lv+1)}`:Se[Z.item].n,h=Z.L?Z.tool===3?e.shells<Mr(Z.L)?`\uC870\uAC1C ${Mr(Z.L)-e.shells}\uAC1C \uBD80\uC871`:`\uC190\uC744 \uB5BC\uBA74 \uBD99\uC5EC\uC694 \xB7 \uC870\uAC1C ${Mr(Z.L)}`:["\uC190\uC744 \uB5BC\uBA74 \uC313\uC544\uC694","\uC190\uC744 \uB5BC\uBA74 \uD30C\uC694","\uC190\uC744 \uB5BC\uBA74 \uB2E4\uC838\uC694"][Z.tool]:e.shells<Po()?`\uC870\uAC1C ${Po()-e.shells}\uAC1C \uBD80\uC871`:ah()?o?`\uC190\uC744 \uB5BC\uBA74 \uD0A4\uC6CC\uC694 \xB7 \uC870\uAC1C ${Po()}`:"\uC190\uC744 \uB5BC\uBA74 \uB193\uC544\uC694":Se[Z.item].sea?"\uBC14\uB2E4 \uC704\uB85C \uC62E\uACA8\uC694":"\uB2E4\uB978 \uC790\uB9AC\uB85C \uC62E\uACA8\uC694";_e(Te.len.firstChild,c),_e(Te.len.lastChild,h),Te.len.classList.toggle("no",Z.ghost?!ah():Z.tool===3&&e.shells<Mr(Z.L))}else Te.len.hidden=!0;if(i<0||(ue.on||At)&&t.n===0){let a=Math.ceil(-(At?At.time():ue.on?ue.time():i));a!==Co&&a>0&&a<4&&(Co=a,ut("#cd").hidden=!1,_e(ut("#cd"),String(a)),mt.beep(!1))}else Co<99&&(Co=99,ut("#cd").hidden=!0,mt.beep(!0))}function eM(n){if(At)return uM(n);let t=ct,e=Rn(),i=t.wave<0||t.t>t.W[t.wave].hit+1.5;if(wn+=n,t.crabs.some(a=>a.st===2)&&e.crabs<3){qe("\uAC8C\uB97C \uD1A1\uD1A1 \uB20C\uB7EC \uCAD3\uC544\uB0B4\uC138\uC694!");return}if(ue.on&&!nn.get("cs-gift")&&t.t>37&&t.t<58){qe(t.t<47?"\uCE5C\uAD6C\uC640 \uBD99\uC5B4\uC11C \uC313\uC73C\uBA74 \uB354 \uBE68\uB77C\uC694":"\uC21C\uC704\uC5D0\uC11C \uC774\uB984\uC744 \uB204\uB974\uBA74 \uC870\uAC1C\uB97C \uC120\uBB3C\uD574\uC694");return}if(Cf){qe("");return}let r=()=>{si++,wn=0,vf=Z.put??0};if(si===0)qe(Z.L?"\uC190\uC744 \uB5BC\uBA74 \uBCBD\uC774 \uC313\uC5EC\uC694":"\uC810\uC120\uC744 \uB530\uB77C \uC190\uAC00\uB77D\uC73C\uB85C \uADF8\uC5B4 \uBCF4\uC138\uC694"),(e.built>.05||e.jobs.length||wn>24)&&r();else if(si===1&&wn<5)qe(e.jobs.length?"":wn>1?"\uC313\uC740 \uBCBD\uC740 \uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC810\uC810 \uB2E8\uB2E8\uD574\uC838\uC694":"");else if(si===1)qe(wn>5.4?Z.tab===0?"\uC870\uAC1C\uB85C \u2018\uBB3C\uB9C9\uC774\u2019\uC5D0\uC11C \uD558\uB098 \uACE8\uB77C \uBCF4\uC138\uC694":Z.item<0?"\uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uAC78 \uD558\uB098 \uB204\uB974\uC138\uC694":Ea().free?"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uC368\uC694":"\uB193\uACE0 \uC2F6\uC740 \uACF3\uC744 \uB204\uB974\uC138\uC694":""),((Z.put??0)>vf||wn>31)&&r();else if(si===2)qe(i&&wn>1.5?t.shells.length&&wn>6?"\uB5A0\uBC00\uB824 \uC628 \uC870\uAC1C\uB294 \uB20C\uB7EC\uC11C \uC8FC\uC6B0\uC138\uC694":"\uC870\uAC1C\uB294 \uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74 \uC800\uC808\uB85C \uBAA8\uC5EC\uC694":""),wn>11&&r();else if(si===3)qe(i&&wn>2?"\uBC18\uC9DD\uC774\uB294 \uBAA8\uB798\uB97C \u2018\uD30C\uAE30\u2019\uB85C \uD30C\uBA74 \uC870\uAC1C\uAC00 \uB098\uC640\uC694":""),wn>12&&r();else if(si===4)qe(i&&wn>5?"\uAC19\uC740 \uAC78 \uACB9\uCCD0 \uB193\uC73C\uBA74 \uB354 \uD06C\uACE0 \uC138\uC838\uC694":""),wn>13&&r();else if(si===5){let a=t.parts.some(l=>l.hp>0&&l.hp<.8);qe(a?"\uAE4E\uC778 \uC131\uBCBD\uC5D0 \uC120\uC744 \uADF8\uC73C\uBA74 \uB2E4\uC2DC \uACE0\uCCD0\uC838\uC694":""),a?wn>7&&(r(),nn.set("cs-ok2",1)):wn=0}else qe("")}function nM(n){let t=er(),e=t.s,i=ae==="play";if((V0-=n)>0)return;V0=.07;let s=0,r=0,a=0,l=0,o=0;for(let h=60;h<176;h+=5)for(let f=4;f<142;f+=6){let u=h*146+f,m=e.h[u];if(m<.004)continue;let g=.5*(e.v[u]+e.v[u-146]),x=Math.min(m,.2)*Math.abs(g);g>.25?(r+=x,l-=x*(f-72)/72,o+=x):g<-.2&&(a+=x),s+=e.hit[u]}r=He(r/9,0,1),a=He(a/9,0,1);let c=0;for(let h of t.K){let f=(t.t-h.t-3.6)/(h.w+.7);c=Math.max(c,h.H/.32*Math.exp(-f*f))}if(Zc+=(He(c,0,1)-Zc)*.3,ae==="play"&&(mt.sea(Zc*.85,r,a,o>0?l/o:0),mt.rain(Math.min(1,t.rain))),hf-=.07,i&&s>.9&&hf<0){hf=.5+.4*Ot();let h=He(s/7,.15,1);mt.splash(h,o>0?l/o:0),gt.shake=Math.max(gt.shake,.3+.62*h*(.5+Zc))}}function Pf(n){mt.start(),Nr.fresh(),Nf(!0),tm(),!yf&&!Ks&&mi<Lo&&Mf(Math.min(Lo,mi*1.25),Ma),Xe=-1,Dr=[],ct=At?At.seat.g:new es({sea:Sn.sea,...n}),ae="play",document.body.className="play"+(At?" vs":ue.on?" team":""),ut("#faces").hidden=!0,Cf=!Ai&&!!nn.get("cs-ok2"),gm(),iM(),Sa(),gt.first=!1}var iM=()=>{gt.first=!0,Rf(0);let n=Ef.clone(),t=Tf.clone();wf.set(n.x+1.8,n.y*.55,n.z+3.4),Sf.set(t.x,t.y+.2,t.z+.8),gt.ease=1};function gm(){Sn.fresh(ct),ih.names(Bi),Ro=0,gt.first=!0,gt.end=gt.shake=0,lm(),Z.tool=0,Z.ghost=!1,Z.L=Z.sent=null,Z.put=vf=0,Z.x=.4,Z.z=.1,ba(0,!0),Co=99,si=wn=0,Ir=ct.hp,ut("#cd").hidden=!0,ut("#end").hidden=!0,ut("#say").classList.remove("on"),Fo=0,um(),ut("#pops").textContent="";for(let n of zo){n.lift=void 0;let t=ct.p[n.id];n.x=t.x,n.z=t.z}ut("#lvn").textContent=At?`${At.alive}\uBA85 \uB0A8\uC74C`:`${ct.level}\uB2E8\uACC4`,Qc=0,nr()}function If(){Bi=fh,Pf({seed:Ai?window.SEED??5:Ot()*1e9|0,me:0,humans:1,level:qn})}function Fr(){At?.stop(),At=null,Xe=-1,Dr=[],Pe.close(),Bi=fh,ct=new es({sea:Sn.sea,seed:Ai?3:Ot()*1e9|0,me:-1,humans:3,level:1}),sM(ct),ct.n=Math.round(16.8/fi),ae="lobby",document.body.className="lobby",gm(),mt.quiet(),gt.shot=-1,Ff(),!ue?.on&&!ue?.net&&Nf(!1);let n=Nr.last();ut("#diary").hidden=!n,_e(ut("#diary"),n)}function sM(n){let t=n.s.x,e=(r,a)=>[(r- -4.5)*16+.5,(a+8)*16+.5],i=[];for(let r=0;r<=64;r++){let a=r/64*2-1,l=Math.abs(a);i.push([l>.62?Math.sign(a)*(1.72+.1*Math.sin((l-.62)*6)):a/.62*1.72,l>.62?Ft-1.66+(l-.62)/.38*1.6:Ft-1.86+(a/.62)**4*.2])}for(let r=0;r<3;r++)for(let[a,l]of i){let[o,c]=e(a,l);t.pile(o,c,3.3,.0062,.4),r===2&&t.pat(o,c,3.6,.35)}for(let[r,a,l,o]of Xu(i)){let c=n.at(r,a);n.blocks.push({id:n.no++,x:r,z:a,dx:l,dz:o,n:-900,p:0,firm:1,low:0,top:n.s.b[c]-n.s.b0[c]})}n.n=5400;let s=n.p[0];for(let[r,a,l]of[["penguin",.18,-.02],["lamp",-1.36,-.02],["lamp",1.3,.02],["squid",-.75,.1],["pearl",.98,.22],["duck",.98,-.95],["tetra",-.52,-.92],["tetra",.3,-1.02],["coral",-1.45,-1.25],["coral",1.72,-1.15],["turtle",-2.05,.9],["whale",-.6,-2.9],["clam",1.62,.95],["net",.62,-.32],["reed",-1.02,-.22]])s.shells=60,n.act({k:"i",p:0,i:zi[r],x:Ti(a),z:Ti(l),a:0});for(let r of n.items)r.n=-900,(r.k==="coral"||r.k==="reed")&&(r.full=.95);i.forEach(([r,a],l)=>{l>4&&l<20&&l%2===0&&n.peb.push({id:n.no++,x:r,z:a,hp:1,n:-900,p:0})});for(let r of n.blocks)r.firm=1;n.held=!0,n.slow();for(let r of n.p)r.on&&(r.shells=9);n.events.length=0}function xm(){if(At)return cM();let n=ct;nr(),Ta(),gt.end=.001,qe(""),Te.len.hidden=!0,document.body.classList.add("over"),n.won?(mt.win(),ee("\uC131\uC744 \uC9C0\uCF1C \uB0C8\uC5B4\uC694!",2.4,!0),Ie([40,60,40,60,120]),n.level+1>Is&&n.level<=30&&(Is=n.level+1,nn.set("cs-best",Is)),qn=Math.min(Is,n.level+1)):(mt.lose(),mt.fall(1),gt.shake=1.4,ee("\uD30C\uB3C4\uAC00 \uC131\uC744 \uC0BC\uCF30\uC5B4\uC694",2.6,!0),Ie([140,60,200]),qn=n.level),setTimeout(()=>{ct!==n||ae!=="play"||(ut("#end").hidden=!1,Lf())},3200)}function Lf(){if(At)return fM();let n=ct,t=Rn(),e=n.order,i=n.people>1,s=c=>`\uBCBD ${(c.built*13).toFixed(1)} m`;ut("#et").textContent=n.won?"\uC131\uC744 \uC9C0\uCF1C \uB0C8\uC5B4\uC694!":`${n.wave+1}\uBC88\uC9F8 \uD30C\uB3C4\uC5D0 \uBB34\uB108\uC84C\uC5B4\uC694`,ut("#stars").hidden=!n.won,[...ut("#stars").children].forEach((c,h)=>c.classList.toggle("on",h<n.stars)),ut("#es").textContent=n.won?`${n.level}\uB2E8\uACC4 \xB7 \uC131 ${Math.round(n.hp*100)}% \uB0A8\uC74C`:`${n.level}\uB2E8\uACC4 \xB7 \uC655\uD30C\uB3C4\uAE4C\uC9C0 ${10-n.wave-1||"\uD55C \uAC78\uC74C"}${10-n.wave-1?"\uBC88 \uB0A8\uC558\uC5B4\uC694":" \uB0A8\uC558\uC5B4\uC694"}`,ut("#list").hidden=!i,ut("#facts").hidden=i,ut("#facts").innerHTML=[["\uC313\uC740 \uBCBD",`${(t.built*13).toFixed(1)} m`],["\uBAA8\uC740 \uC870\uAC1C",`${t.found}\uAC1C`],["\uBB3C\uB9AC\uCE5C \uAC8C",`${t.crabs}\uB9C8\uB9AC`]].map(([c,h])=>`<li><b>${h}</b>${c}</li>`).join(""),i&&ut("#list").replaceChildren(...e.map((c,h)=>{let f=document.createElement("li");tr(c.id)&&(f.className="me");let u=document.createElement("b"),m=document.createElement("i"),g=document.createElement("span"),x=document.createElement("small"),d=document.createElement("u");return u.textContent=h+1,m.style.background=br[c.id],g.textContent=Bi[c.id]+(tr(c.id)&&ue.on?" (\uB098)":""),x.textContent=s(c),d.textContent=Math.round(c.score)+"\uC810",f.append(u,m,g,x,d),f}));let[r,a,l]=ue.on?ue.words(n.won):["\uAC8C\uC784 \uACE0\uB974\uAE30",n.won?"\uB2E4\uC74C \uB2E8\uACC4":"\uB2E4\uC2DC \uD558\uAE30",!0],o=ut("#again");_e(ut("#home"),r),_e(o,a),o.disabled=!l}function vm(n){return At?.stop(),Bi=n.names,qn=n.level,Xe=-1,At=b0({sea:Sn.sea,...n,on:(t,e)=>lM[t]?.(e)}),At.time=n.time,Pf({}),Pe.open(At),Pe.size(),aM=_m=0,Io=!1,At}function Df(){mt.start();let n=performance.now()+3600;vm({id:0,seed:Ai?window.SEED??5:Ot()*1e9|0,level:qn,me:0,names:fh.slice(0,Ai?window.FOES??4:4),humans:1,net:null,time:t=>((t??performance.now())-n)/1e3})}var pi=n=>At.F[n]?.name??"",rM={back:n=>n.a.n>1?`\uC5F0\uC18D \uBC29\uC5B4 ${n.c}\uBC88!
\uD30C\uB3C4 ${n.a.n}\uAC1C\uAC00 ${pi(n.a.t)}\uC5D0\uAC8C`:n.c>1?`\uC5F0\uC18D \uBC29\uC5B4 ${n.c}\uBC88!
\uC13C \uD30C\uB3C4\uAC00 ${pi(n.a.t)}\uC5D0\uAC8C`:`\uC644\uBCBD \uBC29\uC5B4!
\uD30C\uB3C4\uAC00 ${pi(n.a.t)}\uC5D0\uAC8C \uD295\uACA8 \uAC00\uC694`,gang:n=>`\uAC8C 5\uB9C8\uB9AC!
\uAC8C \uB5BC\uB97C ${pi(n.a.t)}\uC5D0\uAC8C \uB358\uC838\uC694`,king:n=>`\uB300\uC655\uAC8C\uB97C \uC774\uACBC\uC5B4\uC694!
${pi(n.a.t)}\uC5D0\uAC8C \uBCF4\uB0B4\uC694`,spit:n=>`\uACE0\uB798\uAC00 \uBFDC\uC740 \uD30C\uB3C4\uAC00
${pi(n.a.t)}\uC5D0\uAC8C \uAC00\uC694`,rage:n=>`\uBCF5\uC218\uC758 \uD30C\uB3C4\uAC00
${pi(n.a.t)}\uC5D0\uAC8C \uAC00\uC694`,sent:n=>`${pi(n.a.t)}\uC5D0\uAC8C
${ii[n.a.w].n}!`,mirror:n=>`\uAC70\uC6B8\uC774 \uD295\uACA8 \uB0C8\uC5B4\uC694!
${ii[n.a.w].n}, ${pi(n.a.t)}\uC5D0\uAC8C`},Io=!1,aM=0,_m=0;function oM(n){if(!(ae!=="play"||!At))for(let t of n)t.a.t<0||t.a.t===ct.me||(t.k==="sent"&&(Io=!0),Pe.tell(rM[t.k](t),t.k==="sent"?1.1:1.8),t.k==="back"&&t.c>2&&Ie([15,30,15,30,50]))}var lM={fly(n){Pe.fly(n);let t=n.f===ct.me,e=n.t===ct.me;t&&n.w!=="loot"&&mt.send(n.w),e&&n.w==="loot"?setTimeout(()=>{mt.shell(3),ee(`\uAC08\uB9E4\uAE30\uAC00 \uD6D4\uCCD0 \uC654\uC5B4\uC694!
\uC870\uAC1C +${n.v}`,1.5,!0)},700):e&&n.w==="gift"&&setTimeout(()=>{mt.shell(3),ee(`${Js(pi(n.f),"\uC774","\uAC00")} \uC751\uC6D0 \uC870\uAC1C\uB97C \uC92C\uC5B4\uC694
\uC870\uAC1C +${n.v}`,1.6,!0)},700)},warn(n){let t=n.m.w;ae!=="play"||ct.done||(Pe.warn(n),mt.warn(wo.has(t)?0:t==="rain"?1:t==="ink"?2:3),Ie(t==="ink"?[40,30,40]:[30,40,30]),t==="ink"?Pe.tell(`${pi(n.m.f)}\uC758 \uBA39\uBB3C!
\uBB38\uC9C0\uB974\uBA74 \uC9C0\uC6CC\uC838\uC694`,1.6):t==="rain"?Pe.tell(`${pi(n.m.f)}\uC758 \uC18C\uB098\uAE30!
\uBCBD\uC774 \uBB3C\uB7EC\uC838\uC694`,1.5):t==="thief"?Pe.tell(`${pi(n.m.f)}\uC758 \uB3C4\uB451 \uAC08\uB9E4\uAE30!
\uB204\uB974\uBA74 \uCAD3\uC544\uC694`,1.7):n.m.back&&Pe.tell(`\uAC70\uC6B8\uC5D0 \uD295\uACA8
${Js(ii[t].n,"\uC774","\uAC00")} \uB418\uB3CC\uC544\uC640\uC694`,1.5))},eta(n){Pe.eta(n)},emoji(n){ae==="play"&&(Pe.emoji(n),mt.pop())},away(n){ae==="play"&&!At.over&&!hh&&Pe.tell(n.away?`${Js(n.name,"\uC774","\uAC00")} \uC7A0\uAE50 \uB098\uAC14\uC5B4\uC694`:`${Js(n.name,"\uC774","\uAC00")} \uB3CC\uC544\uC654\uC5B4\uC694`,1.4)},out(n){n.id===ct.me||ae!=="play"||(Pe.lost(n),mt.fall(.5),At.over||Pe.tell(n.left?`${Js(n.name,"\uC774","\uAC00")} \uB098\uAC14\uC5B4\uC694
${At.alive}\uBA85 \uB0A8\uC558\uC5B4\uC694`:`${n.name}\uC758 \uC131\uC774 \uBB34\uB108\uC84C\uC5B4\uC694!
${At.alive}\uBA85 \uB0A8\uC74C`,1.8),Xe===n.id&&setTimeout(()=>{At&&Xe===n.id&&!At.over&&ym()},3200))},end(n){if(ae!=="play")return;let t=At,e=n.id===ct.me,i=()=>{At!==t||ae!=="play"||(nr(),Pe.calm(),qe(""),Te.len.hidden=!0,document.body.classList.remove("elf"),ut("#fairy").hidden=!0,document.body.classList.add("over"),Xe=e?-1:n.id,dh()||(Xe=-1),Sn.fresh(er()),Ta(),gt.end=.001,t.cut?mt.lose():e?(mt.win(),ee("\uC6B0\uC2B9\uD588\uC5B4\uC694!",2.6,!0),Ie([40,60,40,60,120])):(mt.lose(),ee(`${Js(n.name,"\uC774","\uAC00")} \uC774\uACBC\uC5B4\uC694!`,2.6,!0)),setTimeout(()=>{At!==t||ae!=="play"||(ut("#end").hidden=!1,Lf())},3e3))};e||t.F.length>2&&ct.t>ct.fell+3?i():setTimeout(i,1900)}};function cM(){let n=At;nr(),Pe.calm(),Ta(),gt.end=.001,qe(""),Te.len.hidden=!0,document.body.classList.add("over"),mt.lose(),mt.fall(1),gt.shake=1.4,Ie([140,60,200]),ee("\uB0B4 \uC131\uC774 \uBB34\uB108\uC84C\uC5B4\uC694",2.4,!0),n.F.length>2&&setTimeout(()=>{At!==n||ae!=="play"||n.over||(gt.end=0,document.body.classList.remove("over"),document.body.classList.add("elf"),ut("#fairy").hidden=!1,ym(),Pe.tell(`\uD30C\uB3C4 \uC694\uC815\uC774 \uB410\uC5B4\uC694!
\uB2E4\uB978 \uC131\uC744 \uAD6C\uACBD\uD574\uC694`,2.2))},3600)}var ym=()=>{let n=-1,t=-1;for(let e of At.F)e.alive&&e.hp>t&&e.ghost?.heard>=0&&(t=e.hp,n=e.id);n>=0&&(Xe=n,Sn.fresh(er()),Ta())};function hM(n){if(ut("#fairy").hidden)return;let e=At.F[Xe],i=At.fairy,s=i>=1&&e?.alive;ut("#fb").firstChild.style.transform=`scaleX(${i.toFixed(3)})`,_e(ut("#fyt"),e?`${e.name}\uC758 \uC131`:"\uD30C\uB3C4 \uC694\uC815"),_e(ut("#fys"),i<1?"\uC694\uC815\uC758 \uD798\uC744 \uBAA8\uC73C\uB294 \uC911\uC774\uC5D0\uC694":"\uBC29\uD574\uD560\uAE4C\uC694, \uB3C4\uC640\uC904\uAE4C\uC694?"),ut("#fw").disabled=ut("#fg").disabled=!s}ut("#fw").onclick=()=>{At?.magic("fairy",Xe)&&(mt.send("fairy"),Ie(18))};ut("#fg").onclick=()=>{At?.magic("gift",Xe)&&(mt.shell(2),Ie(18))};function uM(n){let t=ct,e=Rn(),i=t.t;if(wn+=n,si===0&&(e.built>.05||e.jobs.length||i>20)&&(si=1),t.thief&&t.thief.st<2)return qe("\uAC08\uB9E4\uAE30\uB97C \uB20C\uB7EC\uC11C \uCAD3\uC73C\uC138\uC694!");if(t.crabs.some(s=>s.st===2)&&e.crabs<3)return qe("\uAC8C\uB97C \uD1A1\uD1A1 \uB20C\uB7EC \uCAD3\uC544\uB0B4\uC138\uC694!");if(nn.get("cs-vs"))return qe("");i<14?qe(e.built>.05||e.jobs.length?"":"\uC810\uC120\uC744 \uB530\uB77C \uADF8\uC5B4\uC11C \uBCBD\uC744 \uC313\uC73C\uC138\uC694"):i<21?qe("\uD30C\uB3C4\uB97C \uC644\uBCBD\uD558\uAC8C \uB9C9\uC73C\uBA74 \uC0C1\uB300\uC5D0\uAC8C \uD295\uACA8 \uAC00\uC694"):i>33&&!Io&&i<95?qe(Z.tab===5?Z.item<0?"\uBCF4\uB0BC \uACF5\uACA9\uC744 \uACE0\uB974\uC138\uC694":"\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uBCF4\uB0B4\uC694":e.shells>6?"\u2018\uACF5\uACA9\u2019\uC744 \uB20C\uB7EC \uC0C1\uB300\uB97C \uACF5\uACA9\uD574 \uBCF4\uC138\uC694":""):i>40&&Io&&!nn.get("cs-aim")&&(_m+=n)<9?qe("\uC0C1\uB300 \uC131\uC744 \uB204\uB974\uBA74 \uADF8 \uC0AC\uB78C\uB9CC \uB178\uB824\uC694"):(qe(""),i>60&&Io&&nn.set("cs-vs",1))}function fM(){let n=At,t=[...n.F].sort((o,c)=>(o.place||99)-(c.place||99)),e=n.F[n.me],i=o=>o>=60?`${Math.floor(o/60)}\uBD84 ${o%60|0}\uCD08`:`${o|0}\uCD08`;ut("#et").textContent=n.cut?"\uC5EC\uAE30\uC11C \uB05D\uB0AC\uC5B4\uC694":e.place===1?"\uC6B0\uC2B9\uD588\uC5B4\uC694!":`${e.place}\uB4F1\uC774\uC5D0\uC694`,ut("#stars").hidden=!0,ut("#es").textContent=n.cut?"\uBC29\uC7A5\uACFC \uC5F0\uACB0\uC774 \uB04A\uACBC\uC5B4\uC694. \uC9C0\uAE08\uAE4C\uC9C0\uC758 \uC21C\uC704\uC608\uC694.":`\uB0B4 \uACF5\uACA9 ${e.sent}\uBC88 \xB7 \uBC1B\uC740 \uACF5\uACA9 ${e.got}\uBC88 \xB7 \uAC00\uC7A5 \uAE34 \uC5F0\uC18D \uBC29\uC5B4 ${n.seat.best}\uBC88`,ut("#facts").hidden=!0,ut("#list").hidden=!1,ut("#list").replaceChildren(...t.map(o=>{let c=document.createElement("li");o.id===n.me&&(c.className="me");let h=document.createElement("b"),f=document.createElement("i"),u=document.createElement("span"),m=document.createElement("small"),g=document.createElement("u");return h.textContent=o.place===1?"\u{1F451}":o.place||"-",f.style.background=br[o.id],u.textContent=o.name+(o.id===n.me&&ue.on?" (\uB098)":""),m.textContent=`\uACF5\uACA9 ${o.sent}\uBC88`,g.textContent=o.left?"\uB098\uAC10":o.place===1||o.alive?`\uC131 ${Math.round(o.hp*100)}%`:i(o.secs/In),c.append(h,f,u,m,g),c}));let[s,r,a]=ue.on?ue.words(!1):["\uAC8C\uC784 \uACE0\uB974\uAE30","\uD55C \uD310 \uB354",!0],l=ut("#again");_e(ut("#home"),s),_e(l,r),l.disabled=!a}ut("#faces").innerHTML=Xc.map((n,t)=>`<button aria-label="\uD45C\uC815 ${t+1}">${n}</button>`).join("");var W0=0;[...ut("#faces").children].forEach((n,t)=>{n.onclick=()=>{let e=performance.now();e<W0||(W0=e+900,ut("#faces").hidden=!0,At?At.emoji(t):ue.emoji(t))}});ut("#smile").onclick=()=>{mt.start(),mt.tap(),ut("#faces").hidden=!ut("#faces").hidden};var Ff=()=>{qn=He(qn,1,Is),ut("#lvt").textContent=`${qn}\uB2E8\uACC4`,ut("#lvd").disabled=qn<=1,ut("#lvu").disabled=qn>=Is,ut("#lvl").hidden=Is<2};ut("#lvd").onclick=()=>{qn--,Ff(),mt.start(),mt.tap()};ut("#lvu").onclick=()=>{qn++,Ff(),mt.start(),mt.tap()};ut("#go").onclick=If;ut("#again").onclick=()=>ue.on?ue.again():At?Df():If();ut("#vs").onclick=Df;ut("#back").onclick=()=>ue.on?ue.back():Fr();ut("#home").onclick=()=>ue.on?ue.home():Fr();ut("#eye").onclick=()=>{mt.start(),mt.tap(),Af(gt.mode+1)};ut("#snd").onclick=()=>{mt.start();let n=mt.toggle();ut("#snd").classList.toggle("mute",!n),ut("#snd").setAttribute("aria-label",n?"\uC18C\uB9AC \uB044\uAE30":"\uC18C\uB9AC \uCF1C\uAE30")};ut("#photo").onclick=async()=>{wa(0);let n=await new Promise(i=>us.toBlob(i,"image/jpeg",.93));if(!n)return;let t=new File([n],"\uB0B4 \uBAA8\uB798\uC131.jpg",{type:"image/jpeg"});try{if(navigator.canShare?.({files:[t]})){await navigator.share({files:[t],title:"\uBAA8\uB798\uC131 \uC9C0\uD0A4\uAE30"});return}}catch(i){if(i.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(n),e.download="\uB0B4 \uBAA8\uB798\uC131.jpg",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),9e3)};var ue=g0({game:()=>ct,say:(n,t=2)=>ee(n,t,!0),color:n=>br[n],level:()=>qn,exit:Fr,run:()=>{mh(0,performance.now())},enter(n){At?.stop(),At=null,Pe.close(),Bi=ue.names,qn=n.level,Pf(n)},duel:n=>vm(n),emoji:n=>Pe.emoji(n),wait(n){hh!==n&&(hh=n,qe(""))}}),_a=0,q0=0,X0=6,_f=0,$0=[0,0],Nr=C0(()=>ae==="play"?ct.t:-1),Ao=null,Nf=async n=>{try{if(n)Ao??=await navigator.wakeLock?.request("screen"),Ao?.addEventListener("release",()=>{Ao=null});else{let t=Ao;Ao=null,await t?.release()}}catch{}};document.addEventListener("visibilitychange",()=>{document.hidden?(_f=performance.now(),mt.quiet(),nr()):(ae==="play"&&(Nr.note("H",((performance.now()-_f)/1e3).toFixed(0)+"s"),Nf(!0)),_a=performance.now())});setInterval(()=>{if(document.hidden&&(ue.on||At))try{mh(0,performance.now()),ct.events=ct.events.filter(n=>n.k==="over"||n.k==="part"),pm(),At?At.pump():ue.pump()}catch(n){ya(n,"hidden")}},250);function ya(n,t){Nr.note("E",`${t} ${n?.message??n} ${String(n?.stack??"").match(/game\.js[^:]*:(\d+:\d+)/)?.[1]??""}`),console.warn(t,n),ct&&(ct.events.length=0)}var No=0;us.addEventListener("webglcontextlost",n=>{n.preventDefault(),No=performance.now(),Nr.note("G"),ut("#dark").hidden=!1,ut("#anew").hidden=!0,setTimeout(()=>{No&&(ut("#anew").hidden=!1)},7e3)});us.addEventListener("webglcontextrestored",()=>{Nr.note("g",((performance.now()-No)/1e3).toFixed(1)+"s"),setTimeout(()=>{No=0,ut("#dark").hidden=!0;try{Sa(!0),Mm(),hs.old=!0}catch(n){ya(n,"again")}},60)});ut("#anew").onclick=()=>location.reload();var th=(n,t)=>{if(ff+=n,mh(n,t),pm(),At&&(At.pump(),Dr=Pe.frame(n),gt.end>0&&(Dr=[]),hM(n)),ae==="play")if(nM(n),gt.end)mt.work(0,!1,n),!ut("#end").hidden&&ue.on&&(q0-=n)<0&&(q0=.6,Lf());else{tM(n);let e=Rn();mt.work(e.t,e.act,n),(X0-=n)<0&&(X0=14+18*Ot(),mt.gull(.4+.4*Ot(),Ot()*1.6-.8))}else(ct.done&&ct.t>(ct.won?ct.end+6:ct.fell+5)||ae==="lobby"&&ct.t>190)&&Fr()},dM=10.5;function Uf(n){if(requestAnimationFrame(Uf),n>_a&&n-_a<dM)return;let t=(n-_a)/1e3;_a=n;let e=t>0&&t<.5?Math.min(t,.05):.016,i=performance.now();ae==="play"&&t>1.2&&i-_f>t*1e3+1500&&Nr.note("L",`${t.toFixed(1)}s ${$0.join("+")} q${mi.toFixed(1)}`);try{th(e,n)}catch(r){ya(r,"flow")}let s=performance.now();if(!No)try{wa(e)}catch(r){ya(r,"draw")}if(!At)try{ue.pump()}catch(r){ya(r,"pump")}$0=[Math.round(s-i),Math.round(performance.now()-s)],pM(t)}var va=0,Jc=.016,Ks=null,yf=!1,Mf=(n,t)=>{mi=n,t!==Ma&&hs.setFine(Ma=t),Sa(),va=0};function pM(n){if(!(yf||n>1)){if(Jc+=(n-Jc)*.05,Ks){if(++Ks.n<60)return;Jc>Ks.pace*.94&&(Mf(Ks.pr,Ks.fine),yf=!0),Ks=null,va=0;return}if(va=n>.0225?va+1:Math.max(0,va-.6),va>45&&mi>.7){Ks={pr:mi,fine:Ma,pace:Jc,n:0};let t=Math.max(.7,mi*.78);Mf(t,Math.min(Ma,t<.95?2:t<Lo*.8?3:4))}}}function Mm(){let n=[];for(let t of[Sn.scene,hs.quick,hs.tops])t?.traverse(e=>{let i=e.geometry;if(!i)return;let s=e.visible,r=e.frustumCulled,a=i.isInstancedBufferGeometry?i.instanceCount:-1;n.push(()=>{e.visible=s,e.frustumCulled=r,a>=0&&(i.instanceCount=a)}),e.visible=!0,e.frustumCulled=!1,a===0&&(i.instanceCount=1)});hs.old=!0,hs.update(),nh.draw(Sn.scene,Qe,{sun:fs(),focus:[1,9,1,1]}),n.forEach(t=>t()),hs.old=!0,nh.first=!0}var Pe=w0({S:Sn,css:br,icon:Uo,say:ee,sound:mt,buzz:Ie,castle:()=>[dn/2+dn*(dn<Fn?0:-.1),Fn*.46],face:n=>{if(At||gt.end){let e=ut("#smile").getBoundingClientRect();return[e.left+76,e.top+21]}let t=zo[n];return js(t.x,Oi(t.x,t.z)+1.15,t.z)},day:()=>ch,page:()=>({W:dn,H:Fn}),hide:[ih.mesh],watch:n=>{Xe!==n&&(Xe=n===ct.me?-1:n,Sn.fresh(er()),Ta())},watched:()=>Xe});Fr();Sa();var Y0=0;addEventListener("resize",()=>{clearTimeout(Y0),Y0=setTimeout(()=>{innerWidth===dn&&innerHeight===Fn||(Sa(),Pe.size())},160)});!Ai&&eh.extensions.has("KHR_parallel_shader_compile")&&await Promise.race([Promise.all([Sn.scene,hs.quick,hs.tops].map(n=>eh.compileAsync(n,Qe))),new Promise(n=>setTimeout(n,12e3))]).catch(()=>{});wa(0);Mm();wa(0);ut("#load").classList.add("off");var mM=(n=.7)=>{let t=Rn();if(ae!=="play"||!t?.on||gt.end)return;let e=ga(ct,t,n,uh)??(At?S0(ct,At.seat,n,uh):null);e&&Ei(e)};Dy&&(window.T={auto:mM,alone:Df,arena:Pe,get duel(){return At},get watch(){return Xe},set watch(n){Xe=n},get cards(){return Dr},get day(){return ch},S:Sn,U:Et,MP:ue,Game:es,SHOP:Se,KIND_OF:zi,hand:Z,view:gt,look:Af,sound:mt,tab:ba,tool:gf,take:im,order:Ei,HUES:di,say:ee,tip:qe,get game(){return ct},get page(){return ae},get names(){return Bi},get fine(){return Ma},get pr(){return mi},set pr(n){mi=n,Sa()},get level(){return qn},set level(n){qn=n,Is=Math.max(Is,n)},get lesson(){return si},set lesson(n){si=n,wn=0},start:If,lobby:Fr,step:mh,flow:th,draw:wa,finish:xm,buy(n,t=0,e=0,i=0){Rn().shells=60,Ei({k:"i",p:ct.me,i:zi[n],x:Ti(t),z:Ti(e),a:i})},line(n,t){Ei(t.map(([e,i],s)=>({k:"l",p:ct.me,t:n,f:s===0?0:s===t.length-1?2:1,x:Ti(e),z:Ti(i)})))},spot:js,run(n,t=1/60,e=0){for(let i=0;i<n;i+=t){if(e&&ae==="play"){for(let s of ct.p)if(s.on&&(!ue.on||tr(s.id))){let r=ga(ct,s,e,uh);r&&Ei(r)}}th(t,performance.now()),Rf(t),hm(t),pe.sea(ct,t),pe.update(ct,t)}},shot(n=1/60){th(n,performance.now()),wa(n)},frame:Uf});Ai||requestAnimationFrame(n=>{_a=n,requestAnimationFrame(Uf)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
